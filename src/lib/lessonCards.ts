/**
 * Leskaart Helper Functies (lesson_cards)
 *
 * Een leskaart is een herbruikbaar "pakket": opdracht-type + resource
 * (template/praatplaat/storyboard/vrij-thema) + optionele opdrachtkaart +
 * presentatie-metadata. Bij activeren delegeert de `activate_lesson_card`-RPC
 * naar de bestaande activatie-RPC's (dunne preset — zie migratie 019).
 *
 * Docent-CRUD loopt via directe tabel-access onder RLS (zoals templates).
 * Ingebouwde leskaarten (teacher_id NULL) zijn read-only en worden meegeleverd.
 */

import type { TFunction } from 'i18next';
import { getSupabase } from './supabase';
import { withTimeout } from '../utils/withTimeout';
import { sanitizeError } from '../utils/errorSanitize';
import { logger } from '../utils/logger';
import type { AssignmentType } from './assignments';
import type { OpdrachtkaartContent } from '../types';
import { findStoryboardById } from '../data/themes';
import i18n from '../i18n';

/** Eén fase van het creatief proces op een leskaart. */
export interface LessonPhase {
  name: string;
  text: string;
}

/** Een leskaart zoals de client die gebruikt (genormaliseerd uit de DB-rij). */
export interface LessonCard {
  id: string;
  /** true = ingebouwd (teacher_id NULL), read-only. */
  isBuiltin: boolean;
  builtinKey: string | null;
  assignmentType: AssignmentType;
  // Resource (precies één set gevuld, passend bij het type)
  templateId: string | null;
  praatplaatRef: string | null;
  ppThemeId: string | null;
  ppLocationId: string | null;
  ppImageUrl: string | null;
  storyboardRef: string | null;
  freeThemeId: string | null;
  // Opdrachtkaart (verwijzing OF inline)
  cardId: string | null;
  cardInline: OpdrachtkaartContent | null;
  // Opdracht-instellingen die de leskaart meegeeft bij activeren (migratie 047)
  /** Praatplaat: plekken op de plaat? null = standaard (tonen). */
  showSpots: boolean | null;
  /** Tijdsduur voor leerlingen, bijv. "1 les". null = niet instellen. */
  durationLabel: string | null;
  // Presentatie-metadata (letterlijke tekst)
  title: string;
  level: string | null;
  lessonGoal: string | null;
  phases: LessonPhase[];
  coverImage: string | null;
  pdfUrl: string | null;
  createdAt: string;
}

/** Presentatie-velden die per taal kunnen verschillen (ingebouwde leskaarten). */
export interface LocalizedLessonFields {
  title: string;
  level: string | null;
  lessonGoal: string | null;
  phases: LessonPhase[];
}

/**
 * Thema-herkomst van een leskaart, afgeleid uit de inhoud waarnaar hij
 * verwijst (opdrachten-model 17-7: thema is een kenmerk, geen opgeslagen
 * veld — geen migratie nodig). null = niet thema-gebonden ("algemeen",
 * bv. een template-leskaart).
 */
export function getLessonCardThemeId(card: LessonCard): string | null {
  if (card.ppThemeId) return card.ppThemeId;
  if (card.freeThemeId) return card.freeThemeId;
  if (card.storyboardRef) return findStoryboardById(card.storyboardRef)?.themeId ?? null;
  return null;
}

/**
 * Vertaal de presentatie-velden van een leskaart.
 *
 * Docent-eigen kaarten (geen builtin_key) tonen hun letterlijke tekst.
 * Ingebouwde kaarten overlayen een vertaling uit `lessonCards.builtin.<key>.*`
 * (in nl én en gedefinieerd), met de DB-tekst als fallback voor kaarten zonder
 * i18n-entry. Zo blijft de DB de bron voor docent-content en zijn built-ins
 * tweetalig zonder de tabel te dupliceren.
 */
export function localizeLessonCard(
  t: TFunction,
  card: { builtinKey: string | null; title: string; level: string | null; lessonGoal: string | null; phases: LessonPhase[] },
): LocalizedLessonFields {
  if (!card.builtinKey) {
    return { title: card.title, level: card.level, lessonGoal: card.lessonGoal, phases: card.phases };
  }
  const base = `lessonCards.builtin.${card.builtinKey}`;
  const rawPhases = t(`${base}.phases`, { returnObjects: true, defaultValue: card.phases }) as unknown;
  const phases: LessonPhase[] = Array.isArray(rawPhases)
    ? rawPhases
        .filter((p): p is { name?: unknown; text?: unknown } => !!p && typeof p === 'object')
        .map((p) => ({ name: typeof p.name === 'string' ? p.name : '', text: typeof p.text === 'string' ? p.text : '' }))
    : card.phases;
  const level = t(`${base}.level`, { defaultValue: card.level ?? '' });
  const goal = t(`${base}.goal`, { defaultValue: card.lessonGoal ?? '' });
  return {
    title: t(`${base}.title`, { defaultValue: card.title }),
    level: level || null,
    lessonGoal: goal || null,
    phases,
  };
}

/** Publieke (marketing) weergave van een ingebouwde leskaart — landingspagina. */
export interface PublicLessonCard {
  id: string;
  builtinKey: string;
  assignmentType: AssignmentType;
  title: string;
  level: string | null;
  lessonGoal: string | null;
  phases: LessonPhase[];
  coverImage: string | null;
  pdfUrl: string | null;
}

/** Invoer voor het aanmaken/bijwerken van een docent-eigen leskaart. */
export interface LessonCardInput {
  assignmentType: AssignmentType;
  templateId?: string | null;
  praatplaatRef?: string | null;
  ppThemeId?: string | null;
  ppLocationId?: string | null;
  ppImageUrl?: string | null;
  storyboardRef?: string | null;
  freeThemeId?: string | null;
  cardId?: string | null;
  cardInline?: OpdrachtkaartContent | null;
  /** Alleen meesturen als de waarde gezet is (kolommen uit migratie 047) */
  showSpots?: boolean | null;
  durationLabel?: string | null;
  title: string;
  level?: string | null;
  lessonGoal?: string | null;
  phases?: LessonPhase[];
  coverImage?: string | null;
  pdfUrl?: string | null;
}

// '*' i.p.v. een kolomlijst: de preset-kolommen show_spots/duration_label
// (migratie 047) bestaan op een oudere database nog niet; met een vaste lijst
// zou dan de hele leskaartenlijst falen.
const SELECT_COLS = '*';

interface RawLessonCard {
  id: string;
  teacher_id: string | null;
  builtin_key: string | null;
  assignment_type: AssignmentType;
  template_id: string | null;
  praatplaat_ref: string | null;
  pp_theme_id: string | null;
  pp_location_id: string | null;
  pp_image_url: string | null;
  storyboard_ref: string | null;
  free_theme_id: string | null;
  card_id: string | null;
  card_inline: unknown;
  show_spots?: boolean | null;
  duration_label?: string | null;
  title: string;
  level: string | null;
  lesson_goal: string | null;
  phases: unknown;
  cover_image: string | null;
  pdf_url: string | null;
  created_at: string;
}

/** Valideer een JSONB opdrachtkaart-inline. */
function parseCardInline(raw: unknown): OpdrachtkaartContent | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as { title?: unknown; bullets?: unknown };
  const title = typeof obj.title === 'string' ? obj.title : '';
  const bullets = Array.isArray(obj.bullets)
    ? obj.bullets.filter((b): b is string => typeof b === 'string').slice(0, 10)
    : [];
  if (!title && bullets.length === 0) return null;
  return { title, bullets };
}

/** Valideer een JSONB fasen-array. */
function parsePhases(raw: unknown): LessonPhase[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((p): p is { name?: unknown; text?: unknown } => !!p && typeof p === 'object')
    .map((p) => ({
      name: typeof p.name === 'string' ? p.name : '',
      text: typeof p.text === 'string' ? p.text : '',
    }))
    .filter((p) => p.name || p.text)
    .slice(0, 12);
}

function mapRow(row: RawLessonCard): LessonCard {
  return {
    id: row.id,
    isBuiltin: row.teacher_id === null,
    builtinKey: row.builtin_key,
    assignmentType: row.assignment_type,
    templateId: row.template_id,
    praatplaatRef: row.praatplaat_ref,
    ppThemeId: row.pp_theme_id,
    ppLocationId: row.pp_location_id,
    ppImageUrl: row.pp_image_url,
    storyboardRef: row.storyboard_ref,
    freeThemeId: row.free_theme_id,
    cardId: row.card_id,
    cardInline: parseCardInline(row.card_inline),
    showSpots: typeof row.show_spots === 'boolean' ? row.show_spots : null,
    durationLabel: row.duration_label?.trim() || null,
    title: row.title,
    level: row.level,
    lessonGoal: row.lesson_goal,
    phases: parsePhases(row.phases),
    coverImage: row.cover_image,
    pdfUrl: row.pdf_url,
    createdAt: row.created_at,
  };
}

/** Snake-case payload voor insert/update (alleen relevante resource-velden). */
function toRow(input: LessonCardInput): Record<string, unknown> {
  return {
    // Preset-kolommen (047) alleen meesturen als ze gezet zijn: zo blijft
    // opslaan werken op een database zonder die kolommen.
    ...(input.showSpots != null ? { show_spots: input.showSpots } : {}),
    ...(input.durationLabel ? { duration_label: input.durationLabel.trim().slice(0, 60) } : {}),
    assignment_type: input.assignmentType,
    template_id: input.templateId ?? null,
    praatplaat_ref: input.praatplaatRef ?? null,
    pp_theme_id: input.ppThemeId ?? null,
    pp_location_id: input.ppLocationId ?? null,
    pp_image_url: input.ppImageUrl ?? null,
    storyboard_ref: input.storyboardRef ?? null,
    free_theme_id: input.freeThemeId ?? null,
    card_id: input.cardId ?? null,
    card_inline: input.cardInline ?? null,
    title: input.title.trim(),
    level: input.level?.trim() || null,
    lesson_goal: input.lessonGoal?.trim() || null,
    phases: input.phases ?? [],
    cover_image: input.coverImage ?? null,
    pdf_url: input.pdfUrl?.trim() || null,
  };
}

/**
 * Haal alle leskaarten op die de docent mag zien: eigen + ingebouwd (RLS).
 * Sortering: ingebouwde eerst, daarna eigen (nieuwste eerst).
 */
export async function fetchLessonCards(): Promise<LessonCard[]> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase
      .from('lesson_cards')
      .select(SELECT_COLS)
      .order('created_at', { ascending: false }),
    15_000,
    'errors.networkTimeout',
  );

  if (error) {
    logger.error('Fout bij ophalen leskaarten:', sanitizeError(error));
    throw new Error(i18n.t('errors.lessonCards.load'));
  }

  const cards = (data as RawLessonCard[] | null ?? []).map(mapRow);
  // Ingebouwde bovenaan, daarna eigen (behoud created_at-volgorde per groep)
  return cards.sort((a, b) => Number(b.isBuiltin) - Number(a.isBuiltin));
}

/** Maak een nieuwe docent-eigen leskaart aan. */
export async function createLessonCard(input: LessonCardInput): Promise<LessonCard> {
  const supabase = await getSupabase();
  const { data: { user } } = await withTimeout(
    supabase.auth.getUser(),
    15_000,
    'errors.networkTimeout',
  );
  if (!user) throw new Error(i18n.t('errors.notLoggedIn'));

  const { data, error } = await withTimeout(
    supabase
      .from('lesson_cards')
      .insert({ teacher_id: user.id, ...toRow(input) })
      .select(SELECT_COLS)
      .single(),
    20_000,
    'errors.networkTimeout',
  );

  if (error) {
    logger.error('Leskaart aanmaken mislukt:', sanitizeError(error));
    throw new Error(i18n.t('errors.lessonCards.create'));
  }

  return mapRow(data as RawLessonCard);
}

/** Werk een bestaande docent-eigen leskaart bij. */
export async function updateLessonCard(id: string, input: LessonCardInput): Promise<LessonCard> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase
      .from('lesson_cards')
      .update(toRow(input))
      .eq('id', id)
      .select(SELECT_COLS)
      .single(),
    20_000,
    'errors.networkTimeout',
  );

  if (error) {
    logger.error('Leskaart bijwerken mislukt:', sanitizeError(error));
    throw new Error(i18n.t('errors.lessonCards.update'));
  }

  return mapRow(data as RawLessonCard);
}

/** Verwijder een docent-eigen leskaart. */
export async function deleteLessonCard(id: string): Promise<void> {
  const supabase = await getSupabase();
  const { error } = await withTimeout(
    supabase.from('lesson_cards').delete().eq('id', id),
    20_000,
    'errors.networkTimeout',
  );

  if (error) {
    logger.error('Leskaart verwijderen mislukt:', sanitizeError(error));
    throw new Error(i18n.t('errors.lessonCards.delete'));
  }
}

/**
 * Haal de ingebouwde leskaarten op voor de publieke landingspagina (geen login).
 * Gebruikt een SECURITY DEFINER-RPC zodat de tabel dicht blijft.
 */
export async function fetchBuiltinLessonCards(): Promise<PublicLessonCard[]> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase.rpc('get_builtin_lesson_cards'),
    15_000,
    'errors.networkTimeout',
  );

  if (error) {
    logger.error('get_builtin_lesson_cards error:', sanitizeError(error));
    return [];
  }

  return (data as Array<{
    id: string;
    builtin_key: string;
    assignment_type: AssignmentType;
    title: string;
    level: string | null;
    lesson_goal: string | null;
    phases: unknown;
    cover_image: string | null;
    pdf_url: string | null;
  }> | null ?? []).map((row) => ({
    id: row.id,
    builtinKey: row.builtin_key,
    assignmentType: row.assignment_type,
    title: row.title,
    level: row.level,
    lessonGoal: row.lesson_goal,
    phases: parsePhases(row.phases),
    coverImage: row.cover_image,
    pdfUrl: row.pdf_url,
  }));
}

/**
 * Activeer een leskaart voor een klas. Delegeert server-side naar de juiste
 * activatie-RPC (template/praatplaat/storyboard/vrij) + opdrachtkaart.
 * @returns het class_assignments-id van de geactiveerde opdracht.
 */
export async function activateLessonCard(lessonCardId: string, classId: string, newLesson?: boolean): Promise<string> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase.rpc('activate_lesson_card', {
      p_lesson_card_id: lessonCardId,
      p_class_id: classId,
      // Alleen als het nodig is: vóór migratie 052 bestaat de parameter niet
      ...(newLesson ? { p_new_lesson: true } : {}),
    }),
    20_000,
    'errors.networkTimeout',
  );

  if (error) {
    logger.error('activate_lesson_card error:', sanitizeError(error));
    throw new Error(i18n.t('errors.lessonCards.activate'));
  }

  return data as string;
}

// --- Niveau-buckets (G3, besluit Bert 18-7) -------------------------------
// Vier vaste bouwen + "alle groepen". Eén datamodel; per taal het juiste
// label (NL: groepen, EN: leeftijden) via lessonCards.levels.{bucket}.
// `level` in de database blijft TEXT: nieuwe/bewerkte kaarten slaan de
// bucket-sleutel op ('g12'…'all'); bestaande vrije teksten ("Groep 6–7")
// worden hier genormaliseerd zodat filters en labels blijven werken.

export const LEVEL_BUCKETS = ['all', 'g12', 'g34', 'g56', 'g78'] as const;
export type LevelBucket = (typeof LEVEL_BUCKETS)[number];

const BUCKET_RANGES: Record<Exclude<LevelBucket, 'all'>, [number, number]> = {
  g12: [1, 2],
  g34: [3, 4],
  g56: [5, 6],
  g78: [7, 8],
};

/** Normaliseert een level-waarde (bucket-key óf vrije tekst) naar buckets. */
export function normalizeLevelToBuckets(level: string | null | undefined): LevelBucket[] {
  if (!level) return ['all'];
  const trimmed = level.trim().toLowerCase();
  if ((LEVEL_BUCKETS as readonly string[]).includes(trimmed)) return [trimmed as LevelBucket];
  if (/alle groepen|all groups|all ages/.test(trimmed)) return ['all'];

  // Vrije tekst: haal groepsnummers eruit ("Groep 6–7" → 6..7) en map op
  // alle bouwen die de range raakt
  const nums = (trimmed.match(/\d+/g) ?? []).map(Number).filter((n) => n >= 1 && n <= 8);
  if (nums.length === 0) return ['all'];
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const buckets = (Object.keys(BUCKET_RANGES) as Array<Exclude<LevelBucket, 'all'>>)
    .filter((b) => BUCKET_RANGES[b][1] >= min && BUCKET_RANGES[b][0] <= max);
  return buckets.length > 0 ? buckets : ['all'];
}

/**
 * Gelokaliseerd label voor een level-waarde. Eén template dekt alles:
 * NL "Groep {{from}}-{{to}}" (groepen), EN "Ages {{from}}-{{to}}"
 * (leeftijden: groep g ~ leeftijd g+3 t/m g+4).
 */
export function formatLevel(
  t: (key: string, opts?: Record<string, unknown>) => string,
  level: string | null | undefined,
): string {
  const buckets = normalizeLevelToBuckets(level);
  if (buckets.includes('all')) return t('lessonCards.levels.all');
  const groups = buckets.flatMap((b) => (b === 'all' ? [] : BUCKET_RANGES[b]));
  const minG = Math.min(...groups);
  const maxG = Math.max(...groups);
  return t('lessonCards.levels.range', {
    from: minG, to: maxG,
    fromAge: minG + 3, toAge: maxG + 4,
  });
}
