/**
 * Assignment Helper Functies (Opdrachten-architectuur)
 *
 * Unified systeem voor het activeren van opdrachten (templates en praatplaten)
 * per klas. Leerlingen voeren klascode in → systeem bepaalt actieve opdracht.
 *
 * - getActiveAssignment: publiek, voor leerlingen (via RPC)
 * - activateAssignment / deactivateAssignment: voor docenten (via RPC)
 * - fetchClassAssignment: voor docenten dashboard (direct table)
 */

import { getSupabase } from './supabase';
import { localizePraatplaatName } from './builtinLessonText';
import { localizeOpdrachtTitle } from '../opdrachten';
import { withTimeout, TimeoutError } from '../utils/withTimeout';
import { ERR_RATE_LIMIT, matchesError, isMissingDatabaseObject } from './supabaseErrors';
import { sanitizeError } from '../utils/errorSanitize';
import { logger } from '../utils/logger';
import { parseCompositionData } from '../utils/schemas';
import { findStoryboardById, getThemeSummary, getThemeCoverImage } from '../data/themes';
import i18n from '../i18n';
import type { Template, TemplateLockOptions, OpdrachtkaartContent } from '../types';
import { DEFAULT_LOCK_OPTIONS } from '../types';

// --- Types ---

/** Assignment type discriminator */
export type AssignmentType = 'template' | 'praatplaat' | 'storyboard' | 'free';

/** Storyboard-opdracht info (registry-content, opgelost uit storyboard_ref) */
export interface AssignmentStoryboard {
  /** Registry-id van het storyboard */
  ref: string;
  /** i18n-key voor de naam (component vertaalt) */
  nameKey: string;
  /** Cover-afbeelding voor preview */
  coverImage: string;
  /** Aantal scènes/afbeeldingen */
  imageCount: number;
  /** Thema dat impliciet volgt uit het storyboard */
  themeId: string;
}

/** Peer-review-instelling van een opdracht (migratie 027/028) */
export interface PeerReviewConfig {
  /** Titel van de gekozen feedbackkaart */
  cardTitle: string;
  /** Criteria van de feedbackkaart (leerlingen geven 1-3 sterren per criterium) */
  chips: string[];
  /** Automatische sluittijd van de feedbackronde (null = geen timer) */
  closesAt?: string | null;
}

/** Active assignment info returned by get_active_assignment RPC */
export interface ActiveAssignment {
  type: AssignmentType;
  classId: string;
  className: string;
  /** Vorm-onafhankelijke opdrachtkaart (null → toon per-type default) */
  card: OpdrachtkaartContent | null;
  /** Peer-review ("klasgenoten luisteren") — null als uitgeschakeld */
  peerReview: PeerReviewConfig | null;
  /** Optionele tijdsduur-vermelding van de docent (migratie 033), bijv. "2 lessen" */
  durationLabel: string | null;
  /** Mogen leerlingen zelf een titel typen? (migratie 037, standaard ja) */
  studentsTypeTitle: boolean;
  /** Praatplaat: staan de gekozen plekken op de plaat? (migratie 047, standaard ja).
   *  Nee = raad-de-plek: de leerling ziet bij klasgenoten geen plek. */
  showSpots: boolean;
  /** Nummer van deze les (class_assignments-rij, migratie 052); null op oudere databases */
  lessonId?: string | null;
  // Template fields (present when type = 'template')
  template?: Template;
  // Praatplaat fields (present when type = 'praatplaat')
  praatplaat?: {
    id: string;
    name: string;
    imageUrl: string;
    themeId: string;
    locationId: string;
  };
  // Storyboard fields (present when type = 'storyboard')
  storyboard?: AssignmentStoryboard;
  // Free-composition fields (present when type = 'free')
  free?: {
    /** Theme-registry-id waarin de leerling vrij componeert */
    themeId: string;
    /** Leesbare themanaam (vertaald) */
    themeName: string;
    /** Titel, als dit een compositieopdracht uit Lesideeën is */
    title?: string;
  };
}

/** Los een thema-registry-id op naar een leesbare naam (via i18n-key). */
function themeDisplayName(themeId: string | null | undefined): string {
  if (!themeId) return 'Vrije compositie';
  const theme = getThemeSummary(themeId);
  return theme ? i18n.t(theme.name) : themeId;
}

/**
 * Leesbare naam van een opdracht. Storyboards en thema's staan in de app zelf;
 * de naam van een template of praatplaat komt van de server.
 */
export function assignmentDisplayName(type: AssignmentType, ref: string, serverName?: string | null): string {
  if (type === 'storyboard') return storyboardDisplayName(ref);
  if (type === 'free') return themeDisplayName(ref);
  return serverName ?? '';
}

/** Naam van de opdracht die nu voor de klas klaarstaat */
export function activeAssignmentName(assignment: ActiveAssignment): string {
  return assignment.storyboard
    ? i18n.t(assignment.storyboard.nameKey)
    : assignment.free?.title ?? assignment.free?.themeName ?? assignment.template?.name ?? assignment.praatplaat?.name ?? '';
}

/** Class assignment row for teacher dashboard */
export interface ClassAssignmentRow {
  id: string;
  classId: string;
  teacherId: string;
  type: AssignmentType;
  templateId: string | null;
  praatplaatId: string | null;
  storyboardRef: string | null;
  freeThemeId: string | null;
  isActive: boolean;
  activatedAt: string;
  /** Optionele tijdsduur-vermelding voor leerlingen (migratie 033) */
  durationLabel: string | null;
  /** Gekoppelde opdrachtkaart (migratie 016), null = per-type default. */
  cardId: string | null;
  /** Thema-geluidenpalet van de praatplaat (alleen bij type praatplaat). */
  praatplaatThemeId: string | null;
  // Joined / resolved names
  assignmentName: string;
  /** Preview-afbeelding: praatplaat-image (join), storyboard-cover of thema-map (registry); null bij template. */
  imageUrl: string | null;
}

/**
 * Los een storyboard-registry-ref op naar de velden die de opdracht-UI nodig heeft.
 * Retourneert null als de ref onbekend is (bv. storyboard verwijderd uit de registry).
 */
function resolveStoryboardRef(ref: string | null | undefined): AssignmentStoryboard | null {
  if (!ref) return null;
  const found = findStoryboardById(ref);
  if (!found) {
    logger.warn('Onbekende storyboard-ref in opdracht:', ref);
    return null;
  }
  return {
    ref,
    nameKey: found.storyboard.name,
    coverImage: found.storyboard.coverImage,
    imageCount: found.storyboard.images.length,
    themeId: found.themeId,
  };
}

/**
 * Titel van een compositieopdracht bij de vormen vrij en praatplaat. Die
 * bewaren zelf geen titel (vrij) of de naam van een eerdere les met dezelfde
 * plaat (praatplaat), dus de leerlingkaart vertelt welke opdracht het is.
 */
function opdrachtTitleFromCard(cardTitle: string | null | undefined): string | null {
  return localizeOpdrachtTitle(cardTitle, i18n.language);
}

/** Vertaal een storyboard-ref naar een leesbare naam (docent-dashboard). */
function storyboardDisplayName(ref: string | null | undefined): string {
  const resolved = resolveStoryboardRef(ref);
  return resolved ? i18n.t(resolved.nameKey) : 'Storyboard';
}

/** Valideer en normaliseer de opdrachtkaart uit een RPC-payload. */
function parseCard(raw: unknown): OpdrachtkaartContent | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as { title?: unknown; bullets?: unknown };
  const title = typeof obj.title === 'string' ? obj.title : '';
  const bullets = Array.isArray(obj.bullets)
    ? obj.bullets.filter((b): b is string => typeof b === 'string').slice(0, 10)
    : [];
  if (!title && bullets.length === 0) return null;
  return { title, bullets };
}

/** Shape of Supabase joined relation select `template_id ( name )` / `praatplaat_id ( name, image_url )`.
 *  Supabase types FK joins as arrays, but `.maybeSingle()` returns a single object at runtime. */
interface JoinedName {
  name: string;
  image_url?: string | null;
  theme_id?: string | null;
}

/** Safely extract name from a Supabase FK join (typed as array, returned as object) */
function getJoinedName(data: JoinedName | JoinedName[] | null, fallback: string): string {
  if (!data) return fallback;
  if (Array.isArray(data)) return data[0]?.name || fallback;
  return data.name || fallback;
}

/** Safely extract image_url from a Supabase FK join (typed as array, returned as object) */
function getJoinedImage(data: JoinedName | JoinedName[] | null): string | null {
  if (!data) return null;
  if (Array.isArray(data)) return data[0]?.image_url ?? null;
  return data.image_url ?? null;
}

/** Safely extract theme_id from a Supabase FK join (typed as array, returned as object) */
function getJoinedTheme(data: JoinedName | JoinedName[] | null): string | null {
  if (!data) return null;
  if (Array.isArray(data)) return data[0]?.theme_id ?? null;
  return data.theme_id ?? null;
}

// --- Lock options parsing (shared with templates.ts) ---

function parseLockOptions(lockOptions: TemplateLockOptions | null | undefined): TemplateLockOptions {
  if (lockOptions && typeof lockOptions === 'object') {
    return {
      clipsLocked: lockOptions.clipsLocked ?? DEFAULT_LOCK_OPTIONS.clipsLocked,
      sectionsLocked: lockOptions.sectionsLocked ?? DEFAULT_LOCK_OPTIONS.sectionsLocked,
      libraryLocked: lockOptions.libraryLocked ?? DEFAULT_LOCK_OPTIONS.libraryLocked,
      allowNewClips: lockOptions.allowNewClips ?? DEFAULT_LOCK_OPTIONS.allowNewClips,
    };
  }
  return { ...DEFAULT_LOCK_OPTIONS };
}

// --- Public (leerling) ---

/**
 * Het ophalen van de opdracht is mislukt (te druk of geen verbinding) — iets
 * anders dan "deze klas heeft geen opdracht" (AUD-07). `busy` = rate limit.
 */
export class AssignmentLookupError extends Error {
  readonly kind: 'busy' | 'error';

  constructor(kind: 'busy' | 'error') {
    super(`Opdracht ophalen mislukt (${kind})`);
    this.name = 'AssignmentLookupError';
    this.kind = kind;
  }
}

/**
 * Haal de actieve opdracht op voor een klascode.
 * Retourneert null als er geen actieve opdracht is (of de klascode niet
 * bestaat). Gooit AssignmentLookupError als het ophalen zelf mislukt.
 */
export async function getActiveAssignment(classCode: string): Promise<ActiveAssignment | null> {
  try {
    const supabase = await getSupabase();
    const { data, error } = await withTimeout(
      supabase.rpc('get_active_assignment', {
        p_class_code: classCode.trim().toUpperCase(),
      }),
      15_000,
      'errors.networkTimeout'
    );

    if (error) {
      logger.error('get_active_assignment error:', sanitizeError(error));
      throw new AssignmentLookupError(matchesError(error, ERR_RATE_LIMIT) ? 'busy' : 'error');
    }

    if (!data || data.length === 0) return null;

    // Nieuwe type-stabiele RPC-vorm: { assignment_type, payload, card, class_id, class_name, peer_review }
    const row = data[0] as {
      assignment_type: AssignmentType;
      payload: Record<string, unknown> | null;
      card: unknown;
      class_id: string;
      class_name: string;
      peer_review?: { enabled?: boolean; card_title?: string; chips?: unknown; closes_at?: string | null } | null;
    };
    const payload = row.payload ?? {};
    const card = parseCard(row.card);
    // Tijdsduur-vermelding (migratie 033) — ontbreekt op oudere databases
    const durationLabel = typeof payload.duration_label === 'string' && payload.duration_label.trim()
      ? payload.duration_label
      : null;
    // Titelinstelling (migratie 037) — ontbreekt op oudere databases → aan
    const studentsTypeTitle = payload.students_type_title !== false;
    // Plekken tonen (migratie 047) — ontbreekt op oudere databases → tonen
    const showSpots = payload.show_spots !== false;
    // Lesnummer (migratie 052) — ontbreekt op oudere databases
    const lessonId = typeof payload.lesson_id === 'string' ? payload.lesson_id : null;
    // Peer-review (migratie 027/028) — kolom ontbreekt op oudere databases
    const peerReview: PeerReviewConfig | null =
      row.peer_review?.enabled && Array.isArray(row.peer_review.chips)
        ? {
            cardTitle: String(row.peer_review.card_title ?? ''),
            chips: (row.peer_review.chips as unknown[]).map(String).filter(Boolean),
            closesAt: row.peer_review.closes_at ?? null,
          }
        : null;

    if (row.assignment_type === 'template') {
      // Behoud runtime Zod-validatie op de template-compositie (sharpening #1)
      const compositionData = parseCompositionData(payload.composition_data);
      if (!compositionData) {
        logger.warn('Invalid composition_data in assignment template');
        return null;
      }

      return {
        type: 'template',
        classId: row.class_id,
        className: row.class_name,
        card,
        peerReview,
        durationLabel,
        studentsTypeTitle,
        showSpots,
        lessonId,
        template: {
          id: String(payload.template_id ?? ''),
          name: (payload.name as string) || '',
          description: (payload.description as string) || undefined,
          teacherName: (payload.teacher_name as string) || '',
          compositionData,
          instructions: (payload.instructions as string) || undefined,
          lockOptions: parseLockOptions(payload.lock_options as TemplateLockOptions | null),
          createdAt: '',
        },
      };
    }

    if (row.assignment_type === 'praatplaat') {
      return {
        type: 'praatplaat',
        classId: row.class_id,
        className: row.class_name,
        card,
        peerReview,
        durationLabel,
        studentsTypeTitle,
        showSpots,
        lessonId,
        praatplaat: {
          id: String(payload.praatplaat_id ?? ''),
          name: opdrachtTitleFromCard(card?.title) ?? localizePraatplaatName(i18n.t, (payload.name as string) || ''),
          imageUrl: (payload.image_url as string) || '',
          themeId: (payload.theme_id as string) || '',
          locationId: (payload.location_id as string) || '',
        },
      };
    }

    if (row.assignment_type === 'storyboard') {
      const storyboard = resolveStoryboardRef(payload.storyboard_ref as string);
      if (!storyboard) return null;
      return {
        type: 'storyboard',
        classId: row.class_id,
        className: row.class_name,
        card,
        peerReview,
        durationLabel,
        studentsTypeTitle,
        showSpots,
        lessonId,
        storyboard,
      };
    }

    if (row.assignment_type === 'free') {
      const themeId = String(payload.free_theme_id ?? '');
      if (!themeId) return null;
      return {
        type: 'free',
        classId: row.class_id,
        className: row.class_name,
        card,
        peerReview,
        durationLabel,
        studentsTypeTitle,
        showSpots,
        lessonId,
        free: { themeId, themeName: themeDisplayName(themeId), title: opdrachtTitleFromCard(card?.title) ?? undefined },
      };
    }

    return null;
  } catch (err) {
    if (err instanceof AssignmentLookupError) throw err;
    if (err instanceof TimeoutError) throw new AssignmentLookupError('error');
    logger.error('getActiveAssignment failed:', err);
    return null;
  }
}

// --- Docent ---

/**
 * Zet een les klaar mét zijn kenmerk (`lesson_key`, migratie 052), zodat twee
 * lessen met dezelfde bron uit elkaar blijven. Kent de database dat nog niet,
 * dan zonder: precies zoals het vóór 052 ging.
 */
export async function withLessonKey<R extends { error: { code?: string; message: string } | null }>(
  lessonKey: string | undefined,
  run: (args: { p_lesson_key?: string }) => PromiseLike<R>,
): Promise<R> {
  if (!lessonKey) return run({});
  const result = await run({ p_lesson_key: lessonKey });
  return isMissingDatabaseObject(result.error) ? run({}) : result;
}

/**
 * Activeer een opdracht voor een klas.
 * Deactiveert automatisch de huidige opdracht (via DB trigger).
 */
export async function activateAssignment(
  classId: string,
  opts: { templateId?: string; praatplaatId?: string; storyboardRef?: string; freeThemeId?: string; cardId?: string | null; newLesson?: boolean; lessonKey?: string },
): Promise<string> {
  const supabase = await getSupabase();
  const { data, error } = await withLessonKey(opts.lessonKey, (lessonKey) => withTimeout(
    supabase.rpc('activate_assignment', {
      p_class_id: classId,
      p_template_id: opts.templateId || null,
      p_praatplaat_id: opts.praatplaatId || null,
      p_storyboard_ref: opts.storyboardRef || null,
      p_card_id: opts.cardId || null,
      p_free_theme_id: opts.freeThemeId || null,
      // Alleen meesturen als het nodig is: vóór migratie 052 bestaat de parameter niet
      ...(opts.newLesson ? { p_new_lesson: true } : {}),
      ...lessonKey,
    }),
    20_000,
    'errors.networkTimeout'
  ));

  if (error) {
    logger.error('activate_assignment error:', sanitizeError(error));
    throw new Error(i18n.t('errors.assignments.activate'));
  }

  return data as string;
}

/**
 * Hervat een eerdere opdracht, of begin er een nieuwe les mee (migratie 052).
 * Retourneert false als de database dit nog niet kent; de aanroeper activeert
 * dan op de oude manier.
 */
export async function reuseAssignment(assignmentId: string, newLesson: boolean): Promise<boolean> {
  const supabase = await getSupabase();
  const { error } = await withTimeout(
    supabase.rpc('reuse_assignment', { p_assignment_id: assignmentId, p_new_lesson: newLesson }),
    20_000,
    'errors.networkTimeout'
  );
  if (!error) return true;
  if (isMissingDatabaseObject(error)) return false;
  logger.error('reuse_assignment error:', sanitizeError(error));
  throw new Error(i18n.t('errors.assignments.activate'));
}

/** Een eerdere keer dat deze les in deze klas is gedaan (migratie 052). */
export interface PreviousLesson {
  activatedAt: string;
  submissionCount: number;
}

/** De bron van een les: een leskaart, of precies één van de losse bronnen. */
export interface LessonSource {
  lessonCardId?: string;
  templateId?: string;
  imageUrl?: string;
  storyboardRef?: string;
  freeThemeId?: string;
}

/**
 * Is deze les in deze klas al eens gedaan, mét ingeleverd werk? Dan vraagt de
 * wizard of de docent verder wil of een nieuwe les begint. `null` = nee, of de
 * database kent migratie 052 nog niet. Andere fouten gaan door naar de
 * aanroeper: stil doorgaan zou werk van twee lessen kunnen mengen.
 */
export async function fetchPreviousLesson(classId: string, source: LessonSource): Promise<PreviousLesson | null> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase.rpc('get_previous_lesson', {
      p_class_id: classId,
      p_lesson_card_id: source.lessonCardId ?? null,
      p_template_id: source.templateId ?? null,
      p_image_url: source.imageUrl ?? null,
      p_storyboard_ref: source.storyboardRef ?? null,
      p_free_theme_id: source.freeThemeId ?? null,
    }),
    15_000,
    'errors.networkTimeout'
  );
  if (error) {
    if (isMissingDatabaseObject(error)) return null;
    logger.error('get_previous_lesson error:', sanitizeError(error));
    throw new Error(i18n.t('errors.assignments.activate'));
  }
  const row = (data as Array<{ activated_at: string; submission_count: number }> | null)?.[0];
  return row && row.submission_count > 0
    ? { activatedAt: row.activated_at, submissionCount: row.submission_count }
    : null;
}

/**
 * Zelfde vraag als `fetchPreviousLesson`, voor een les met een eigen kenmerk
 * (compositieopdrachten). `null` ook als de database migratie 052 nog niet heeft.
 */
export async function fetchPreviousLessonByKey(classId: string, lessonKey: string): Promise<PreviousLesson | null> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase
      .from('class_assignments')
      .select('id, activated_at')
      .eq('class_id', classId)
      .eq('lesson_key', lessonKey)
      .order('activated_at', { ascending: false })
      .limit(1),
    15_000,
    'errors.networkTimeout'
  );
  if (error) {
    if (isMissingDatabaseObject(error)) return null;
    logger.error('fetchPreviousLessonByKey error:', sanitizeError(error));
    throw new Error(i18n.t('errors.assignments.activate'));
  }
  const row = (data as Array<{ id: string; activated_at: string }> | null)?.[0];
  if (!row) return null;
  const { count, error: countError } = await withTimeout(
    supabase
      .from('submissions')
      .select('id', { count: 'exact', head: true })
      .eq('class_assignment_id', row.id)
      .not('submitted_at', 'is', null),
    15_000,
    'errors.networkTimeout'
  );
  if (countError) {
    logger.error('fetchPreviousLessonByKey error:', sanitizeError(countError));
    throw new Error(i18n.t('errors.assignments.activate'));
  }
  return count ? { activatedAt: row.activated_at, submissionCount: count } : null;
}

/**
 * Deactiveer de actieve opdracht voor een klas.
 */
export async function deactivateAssignment(classId: string): Promise<void> {
  const supabase = await getSupabase();
  const { error } = await withTimeout(
    supabase.rpc('deactivate_class_assignment', {
      p_class_id: classId,
    }),
    20_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('deactivate_class_assignment error:', sanitizeError(error));
    throw new Error(i18n.t('errors.assignments.deactivate'));
  }
}

/**
 * Haal de actieve opdracht op voor een klas (docent-zijde, via direct table query).
 * Retourneert null als er geen actieve opdracht is.
 */
export async function fetchClassAssignment(classId: string): Promise<ClassAssignmentRow | null> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase
      .from('class_assignments')
      .select(`
        id,
        class_id,
        teacher_id,
        assignment_type,
        template_id,
        praatplaat_id,
        storyboard_ref,
        free_theme_id,
        is_active,
        activated_at,
        duration_label,
        card_id,
        assignment_cards:card_id ( title ),
        templates:template_id ( name ),
        praatplaten:praatplaat_id ( name, image_url, theme_id )
      `)
      .eq('class_id', classId)
      .eq('is_active', true)
      .maybeSingle(),
    15_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('fetchClassAssignment error:', sanitizeError(error));
    return null;
  }

  if (!data) return null;

  return mapAssignmentRow(data as RawAssignmentRow);
}

/**
 * Actieve opdrachten voor meerdere klassen in één query (dashboard "Vandaag").
 * RLS beperkt de rijen tot de eigen klassen van de docent.
 */
export async function fetchActiveAssignmentsForClasses(classIds: string[]): Promise<Map<string, ClassAssignmentRow>> {
  const result = new Map<string, ClassAssignmentRow>();
  if (classIds.length === 0) return result;
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase
      .from('class_assignments')
      .select(`
        id,
        class_id,
        teacher_id,
        assignment_type,
        template_id,
        praatplaat_id,
        storyboard_ref,
        free_theme_id,
        is_active,
        activated_at,
        duration_label,
        card_id,
        assignment_cards:card_id ( title ),
        templates:template_id ( name ),
        praatplaten:praatplaat_id ( name, image_url, theme_id )
      `)
      .in('class_id', classIds)
      .eq('is_active', true),
    15_000,
    'errors.networkTimeout'
  );
  if (error) {
    logger.error('fetchActiveAssignmentsForClasses error:', sanitizeError(error));
    return result;
  }
  for (const raw of (data ?? []) as RawAssignmentRow[]) {
    const row = mapAssignmentRow(raw);
    result.set(row.classId, row);
  }
  return result;
}

/** Raw shape of a class_assignments select (met FK-joins). */
interface RawAssignmentRow {
  id: string;
  class_id: string;
  teacher_id: string;
  assignment_type: AssignmentType;
  template_id: string | null;
  praatplaat_id: string | null;
  storyboard_ref: string | null;
  free_theme_id: string | null;
  is_active: boolean;
  activated_at: string;
  duration_label?: string | null;
  card_id?: string | null;
  assignment_cards?: { title: string } | Array<{ title: string }> | null;
  templates: JoinedName | JoinedName[] | null;
  praatplaten: JoinedName | JoinedName[] | null;
}

/** Map een class_assignments-rij naar ClassAssignmentRow (type-geleide naam-resolutie). */
function mapAssignmentRow(row: RawAssignmentRow): ClassAssignmentRow {
  const type = row.assignment_type;
  let assignmentName: string;
  let imageUrl: string | null = null;
  const card = Array.isArray(row.assignment_cards) ? row.assignment_cards[0] : row.assignment_cards;
  const opdrachtTitle = opdrachtTitleFromCard(card?.title);
  if (type === 'template') {
    assignmentName = getJoinedName(row.templates, 'Template');
    // Template-preview vergt composition_data (niet in deze metadata-fetch) → geen image.
  } else if (type === 'praatplaat') {
    assignmentName = opdrachtTitle ?? localizePraatplaatName(i18n.t, getJoinedName(row.praatplaten, 'Praatplaat'));
    imageUrl = getJoinedImage(row.praatplaten);
  } else if (type === 'storyboard') {
    assignmentName = storyboardDisplayName(row.storyboard_ref);
    imageUrl = resolveStoryboardRef(row.storyboard_ref)?.coverImage ?? null;
  } else {
    // free: naam + preview volgen uit het thema (app-content)
    assignmentName = opdrachtTitle ?? themeDisplayName(row.free_theme_id);
    const vrijThema = getThemeSummary(row.free_theme_id);
    imageUrl = vrijThema ? getThemeCoverImage(vrijThema, i18n.language) : null;
  }

  return {
    id: row.id,
    classId: row.class_id,
    teacherId: row.teacher_id,
    type,
    templateId: row.template_id,
    praatplaatId: row.praatplaat_id,
    storyboardRef: row.storyboard_ref,
    freeThemeId: row.free_theme_id,
    isActive: row.is_active,
    activatedAt: row.activated_at,
    durationLabel: row.duration_label ?? null,
    cardId: row.card_id ?? null,
    praatplaatThemeId: type === 'praatplaat' ? getJoinedTheme(row.praatplaten) : null,
    assignmentName,
    imageUrl,
  };
}

/**
 * Zet of wis de tijdsduur-vermelding op een opdracht (migratie 033).
 * Docent-eigendom wordt afgedwongen door de UPDATE-RLS-policy (006).
 */
export async function updateAssignmentDuration(
  assignmentId: string,
  durationLabel: string | null,
): Promise<void> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('class_assignments')
    .update({ duration_label: durationLabel?.trim() || null })
    .eq('id', assignmentId);
  if (error) {
    logger.error('updateAssignmentDuration error:', sanitizeError(error));
    throw new Error(i18n.t('errors.assignments.duration'));
  }
}

/**
 * Lees de titelinstelling van een opdracht (migratie 037). Geeft `null` als
 * de kolom nog niet bestaat (migratie niet gedraaid): dan toont de app geen
 * schakelaar en typen leerlingen gewoon zelf een titel.
 */
export async function fetchStudentsTypeTitle(assignmentId: string): Promise<boolean | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('class_assignments')
    .select('students_type_title')
    .eq('id', assignmentId)
    .maybeSingle();
  if (error || !data) return null;
  const value = (data as { students_type_title?: unknown }).students_type_title;
  return typeof value === 'boolean' ? value : null;
}

/**
 * Zet de titelinstelling (migratie 037). Docent-eigendom via de UPDATE-RLS-
 * policy (006), net als de tijdsduur.
 */
export async function updateStudentsTypeTitle(assignmentId: string, value: boolean): Promise<void> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('class_assignments')
    .update({ students_type_title: value })
    .eq('id', assignmentId);
  if (error) {
    logger.error('updateStudentsTypeTitle error:', sanitizeError(error));
    throw new Error(i18n.t('errors.assignments.titleSetting'));
  }
}

/** Plekken-instelling van één praatplaat-opdracht (migratie 047). */
export interface SpotSetting {
  assignmentId: string;
  praatplaatId: string;
  showSpots: boolean;
}

/**
 * Lees "Plekken tonen" voor alle praatplaat-opdrachten van een klas (actief
 * én historie). Geeft `null` als de kolom nog niet bestaat (migratie 047 niet
 * gedraaid): dan toont de app geen schakelaar en staan de plekken gewoon op
 * de plaat, zoals altijd.
 */
export async function fetchSpotSettings(classId: string): Promise<SpotSetting[] | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('class_assignments')
    .select('id, praatplaat_id, show_spots')
    .eq('class_id', classId)
    .eq('assignment_type', 'praatplaat');
  if (error || !data) return null;
  return (data as Array<{ id: string; praatplaat_id: string | null; show_spots?: unknown }>)
    .filter((row) => !!row.praatplaat_id)
    .map((row) => ({
      assignmentId: row.id,
      praatplaatId: row.praatplaat_id as string,
      showSpots: row.show_spots !== false,
    }));
}

/**
 * Lees "Plekken tonen" van één opdracht (migratie 047). `null` als de kolom
 * nog niet bestaat: dan toont de app geen schakelaar.
 */
export async function fetchShowSpots(assignmentId: string): Promise<boolean | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from('class_assignments')
    .select('show_spots')
    .eq('id', assignmentId)
    .maybeSingle();
  if (error || !data) return null;
  const value = (data as { show_spots?: unknown }).show_spots;
  return typeof value === 'boolean' ? value : null;
}

/**
 * Zet "Plekken tonen" (migratie 047). Docent-eigendom via de UPDATE-RLS-
 * policy (006/036), net als de tijdsduur en de titelinstelling.
 */
export async function updateShowSpots(assignmentId: string, value: boolean): Promise<void> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('class_assignments')
    .update({ show_spots: value })
    .eq('id', assignmentId);
  if (error) {
    logger.error('updateShowSpots error:', sanitizeError(error));
    throw new Error(i18n.t('errors.assignments.showSpots'));
  }
}

/**
 * Koppel of ontkoppel een opdrachtkaart op een actieve opdracht (migratie 016).
 * `null` = geen kaart → de leerling ziet de per-type default. Docent-eigendom
 * wordt afgedwongen door de UPDATE-RLS-policy (006). Testronde 5 (TR5#2).
 */
export async function updateAssignmentCard(
  assignmentId: string,
  cardId: string | null,
): Promise<void> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('class_assignments')
    .update({ card_id: cardId })
    .eq('id', assignmentId);
  if (error) {
    logger.error('updateAssignmentCard error:', sanitizeError(error));
    throw new Error(i18n.t('errors.assignments.card'));
  }
}

/**
 * Haal een afgeronde opdracht uit de historie van een klas.
 *
 * Verwijdert alléén de class_assignments-regel: het leerlingwerk blijft staan
 * (submissions hangen aan de klas, niet aan deze rij) en blijft zichtbaar bij
 * de inzendingen. Bewust niet-destructief — opruimen van je overzicht en
 * leerlingwerk weggooien horen twee verschillende dingen te zijn.
 *
 * De is_active-klem maakt het onmogelijk om via deze weg de lopende opdracht
 * te wissen; de historie toont sowieso alleen inactieve rijen.
 */
export async function deleteAssignmentFromHistory(assignmentId: string): Promise<void> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from('class_assignments')
    .delete()
    .eq('id', assignmentId)
    .eq('is_active', false);
  if (error) {
    logger.error('deleteAssignmentFromHistory error:', sanitizeError(error));
    throw new Error(i18n.t('errors.assignments.delete'));
  }
}

/**
 * Haal eerdere (gedeactiveerde) opdrachten op voor een klas.
 * Gesorteerd op activated_at (nieuwste eerst).
 */
export async function fetchPastAssignments(classId: string): Promise<ClassAssignmentRow[]> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase
      .from('class_assignments')
      .select(`
        id,
        class_id,
        teacher_id,
        assignment_type,
        template_id,
        praatplaat_id,
        storyboard_ref,
        free_theme_id,
        is_active,
        activated_at,
        assignment_cards:card_id ( title ),
        templates:template_id ( name ),
        praatplaten:praatplaat_id ( name, image_url )
      `)
      .eq('class_id', classId)
      .eq('is_active', false)
      .order('activated_at', { ascending: false }),
    15_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('fetchPastAssignments error:', sanitizeError(error));
    return [];
  }

  if (!data) return [];

  return (data as RawAssignmentRow[]).map(mapAssignmentRow);
}

/**
 * Hoort een inzending bij deze opdracht(-rij)? (I5/I8, testronde 4)
 *
 * Match per type op de bijbehorende koppeling die submit_composition wegschrijft:
 * template/praatplaat via UUID (assignment_id; praatplaat legacy ook praatplaat_id),
 * storyboard/free via tekst-ref (assignment_ref, migratie 015/018).
 *
 * Sinds migratie 052 onthoudt een inzending haar les (`class_assignment_id`) en
 * is dat het enige dat telt: twee lessen kunnen dezelfde bron hebben. `null` =
 * de les is uit de lijst gehaald. Ontbreekt het veld (oudere database), dan
 * geldt de bron.
 */
export function submissionMatchesAssignment(
  submission: {
    assignment_id?: string | null;
    assignment_ref?: string | null;
    praatplaat_id?: string | null;
    class_assignment_id?: string | null;
  },
  assignment: Pick<ClassAssignmentRow, 'id' | 'type' | 'templateId' | 'praatplaatId' | 'storyboardRef' | 'freeThemeId'>
): boolean {
  if (submission.class_assignment_id !== undefined) {
    return submission.class_assignment_id === assignment.id;
  }
  switch (assignment.type) {
    case 'template':
      return !!assignment.templateId && submission.assignment_id === assignment.templateId;
    case 'praatplaat':
      return !!assignment.praatplaatId
        && (submission.praatplaat_id === assignment.praatplaatId
          || submission.assignment_id === assignment.praatplaatId);
    case 'storyboard':
      return !!assignment.storyboardRef && submission.assignment_ref === assignment.storyboardRef;
    case 'free':
      return !!assignment.freeThemeId && submission.assignment_ref === assignment.freeThemeId;
  }
}
