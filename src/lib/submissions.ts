/**
 * Submissions Helper Functies
 *
 * Functies voor het versturen van composities naar docenten,
 * het genereren/ophalen van publieke luisterlinks,
 * en het online bewaren/laden van composities (#52).
 * (Werkt zonder login - voor leerlingen)
 */

import { getSupabase } from './supabase';
import { ERR_RATE_LIMIT, ERR_CLASS_NOT_FOUND, ERR_NOT_ACTIVE, ERR_INVALID_SAVE_CODE, ERR_SUBMISSION_FORBIDDEN, matchesError } from './supabaseErrors';
import { withTimeout } from '../utils/withTimeout';
import { generateRandomName } from '../utils/randomNames';
import { sanitizeError } from '../utils/errorSanitize';
import { parseCompositionData, CompositionDataSchema } from '../utils/schemas';
import { logger } from '../utils/logger';
import i18n from '../i18n';
import type { CompositionData } from '../types';
import type { AssignmentType } from './assignments';
import { logUsageEvent } from '../utils/usageStats';

interface SubmitCompositionParams {
  classCode: string;
  studentName?: string;
  compositionName: string;
  compositionData: CompositionData;
}

interface SubmitCompositionResult {
  id: string;
  studentName: string;
}

/**
 * Valideer een klas-code en haal klas info op
 *
 * @param code - 4-cijferige klas-code
 * @returns Klas info of null als niet gevonden
 */
export async function validateClassCode(code: string): Promise<{
  id: string;
  name: string;
  teacher_name: string;
} | null> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase.rpc('get_class_by_code', {
      p_code: code,
    }),
    15_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('Fout bij valideren klas-code:', sanitizeError(error));
    throw new Error(i18n.t('submissions.validateClassCodeError'));
  }

  // data is een array, we willen het eerste resultaat
  if (!data || data.length === 0) {
    return null;
  }

  return data[0];
}

/**
 * Verstuur een compositie naar een docent
 *
 * @param params - Compositie gegevens
 * @returns ID van de submission en de gebruikte leerling naam
 */
export async function submitComposition(
  params: SubmitCompositionParams
): Promise<SubmitCompositionResult> {
  const { classCode, studentName, compositionName, compositionData } = params;

  const supabase = await getSupabase();

  // Gebruik grappige naam als geen naam opgegeven
  const finalStudentName = studentName?.trim() || generateRandomName(i18n.language);

  const { data, error } = await withTimeout(
    supabase.rpc('submit_composition', {
      p_class_code: classCode,
      p_student_name: finalStudentName,
      p_composition_name: compositionName,
      p_composition_data: compositionData,
    }),
    20_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('Fout bij versturen compositie:', sanitizeError(error));

    // Vertaal bekende fouten
    if (matchesError(error, ERR_RATE_LIMIT)) {
      throw new Error(i18n.t('submissions.rateLimitError'));
    }
    if (matchesError(error, ERR_CLASS_NOT_FOUND)) {
      throw new Error(i18n.t('submissions.classCodeNotFound'));
    }

    throw new Error(i18n.t('submissions.submitError'));
  }

  return {
    id: data as string,
    studentName: finalStudentName,
  };
}

// --- Universele klascode-submit (UPSERT) ---

interface SubmitOrUpdateParams {
  classCode: string;
  studentName?: string;
  compositionName: string;
  compositionData: CompositionData;
  /** Client-generated UUID for idempotent UPSERT (reuse across retries) */
  clientId?: string;
  /** Geheim uit de eerste inlevering; vereist om een bestaande inzending bij te werken (migratie 036) */
  saveSecret?: string | null;
  /** Identifier of the assignment: template_id/praatplaat_id (UUID), storyboard-registry-id or theme-id (TEXT) */
  assignmentId?: string;
  /** Type of assignment */
  assignmentType?: 'template' | 'praatplaat' | 'storyboard' | 'free';
  /** Nummer van de les (migratie 052) */
  lessonId?: string | null;
  /** Praatplaat position (only for praatplaat assignments) */
  praatplaatPositionX?: number;
  praatplaatPositionY?: number;
}

export interface SubmitOrUpdateResult {
  id: string;
  /** Automatisch geminte bewaarcode (v2) */
  saveCode: string | null;
  /** Geheim voor latere updates — alleen bij een nieuwe inzending, anders null */
  saveSecret: string | null;
}

/**
 * De server weigert een update van een bestaande inzending: geen of een fout
 * geheim (bijv. een compositie van vóór migratie 036, of een bewaarcode die op
 * een ander apparaat is geclaimd). De aanroeper kan dan een nieuwe inzending
 * starten.
 */
export class SubmissionForbiddenError extends Error {
  constructor() {
    super(i18n.t('submissions.submitError'));
    this.name = 'SubmissionForbiddenError';
  }
}

/**
 * Submit or update a composition via klascode (idempotent UPSERT).
 *
 * First call (clientId = new UUID): creates a submission and returns its
 * secret. Subsequent calls (same clientId + that secret): update it.
 *
 * Gebruikt de v2-RPC (migratie 026/036) die automatisch een bewaarcode mint,
 * zodat de leerling later docent-feedback kan terugzien. Sinds migratie 036
 * mag een bestaande inzending alleen met het geheim worden bijgewerkt; zonder
 * geldig geheim gooit deze functie SubmissionForbiddenError.
 *
 * @returns Submission-UUID + bewaarcode + (bij een nieuwe inzending) het geheim
 */
export async function submitOrUpdateComposition(
  params: SubmitOrUpdateParams
): Promise<SubmitOrUpdateResult> {
  const {
    classCode, studentName, compositionName, compositionData,
    clientId, saveSecret, assignmentId, assignmentType, lessonId,
    praatplaatPositionX, praatplaatPositionY,
  } = params;

  const supabase = await getSupabase();
  const finalStudentName = studentName?.trim() || generateRandomName(i18n.language);

  const rpcParams: Record<string, unknown> = {
    p_class_code: classCode.trim(),
    p_student_name: finalStudentName,
    p_composition_name: compositionName,
    // Het lesnummer reist mee in de data: een trigger (052) legt het vast en haalt
    // het er weer uit. Zo hoeft de RPC niet te veranderen.
    p_composition_data: lessonId ? { ...compositionData, lessonId } : compositionData,
  };

  // Only include optional params when they have a value (avoids PostgREST ambiguity)
  if (clientId) rpcParams.p_client_id = clientId;
  if (saveSecret) rpcParams.p_save_secret = saveSecret;
  if (assignmentType) rpcParams.p_assignment_type = assignmentType;
  // Storyboard-ref (registry-id) en free (thema-id) zijn tekst, geen UUID → naar
  // p_assignment_ref; template/praatplaat leveren een UUID → naar p_assignment_id.
  if (assignmentId) {
    if (assignmentType === 'storyboard' || assignmentType === 'free') {
      rpcParams.p_assignment_ref = assignmentId;
    } else {
      rpcParams.p_assignment_id = assignmentId;
    }
  }
  if (praatplaatPositionX != null) rpcParams.p_praatplaat_position_x = praatplaatPositionX;
  if (praatplaatPositionY != null) rpcParams.p_praatplaat_position_y = praatplaatPositionY;

  const { data, error } = await withTimeout(
    supabase.rpc('submit_or_update_composition_v2', rpcParams),
    20_000,
    'errors.networkTimeout'
  );

  if (error) {
    if (matchesError(error, ERR_SUBMISSION_FORBIDDEN)) {
      logger.warn('Bijwerken inzending geweigerd (geen geldig geheim)');
      throw new SubmissionForbiddenError();
    }
    throw translateSubmitError(error);
  }

  // v2 geeft één rij terug: { submission_id, save_code, save_secret }
  const row = Array.isArray(data) ? data[0] : data;
  return {
    id: row?.submission_id as string,
    saveCode: (row?.save_code as string | undefined) ?? null,
    saveSecret: (row?.save_secret as string | undefined) ?? null,
  };
}

function translateSubmitError(error: { message: string }): Error {
  logger.error('Fout bij submit_or_update_composition:', sanitizeError(error));

  if (matchesError(error, ERR_RATE_LIMIT)) {
    return new Error(i18n.t('submissions.rateLimitError'));
  }
  if (matchesError(error, ERR_CLASS_NOT_FOUND) || matchesError(error, ERR_NOT_ACTIVE)) {
    return new Error(i18n.t('submissions.classCodeNotFound'));
  }
  return new Error(i18n.t('submissions.submitError'));
}

// --- Docent-feedback op inzendingen (migratie 026) ---

export type FeedbackSticker = 'star' | 'rhythm' | 'build' | 'teamwork' | 'surprise' | 'target';

export interface SubmissionFeedback {
  sticker: FeedbackSticker | null;
  level: number | null;
  text: string | null;
  at: string | null;
}

/**
 * Zet (of wis) docent-feedback op een inzending.
 * Server controleert dat de inzending bij een klas van de docent hoort.
 */
export async function setSubmissionFeedback(
  submissionId: string,
  feedback: { sticker: FeedbackSticker | null; level: number | null; text: string | null }
): Promise<void> {
  const supabase = await getSupabase();
  const { error } = await withTimeout(
    supabase.rpc('set_submission_feedback', {
      p_submission_id: submissionId,
      p_sticker: feedback.sticker,
      p_level: feedback.level,
      p_text: feedback.text,
    }),
    15_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('Fout bij opslaan feedback:', sanitizeError(error));
    if (matchesError(error, ERR_RATE_LIMIT)) {
      throw new Error(i18n.t('submissions.rateLimitError'));
    }
    throw new Error(i18n.t('teacher.feedback.saveError'));
  }
}

/**
 * Markeer een inzending als gezien door de docent (eerste keer openen).
 * Fire-and-forget: fouten worden gelogd maar breken de flow niet.
 */
export async function markSubmissionSeen(submissionId: string): Promise<void> {
  try {
    const supabase = await getSupabase();
    const { error } = await supabase.rpc('mark_submission_seen', {
      p_submission_id: submissionId,
    });
    if (error) logger.warn('mark_submission_seen mislukt:', sanitizeError(error));
  } catch (err) {
    logger.warn('mark_submission_seen mislukt:', sanitizeError(err));
  }
}

// --- Publieke luisterlinks ---

interface ShareCompositionParams {
  studentName?: string;
  compositionName: string;
  compositionData: CompositionData;
}

interface SharedComposition {
  composition_name: string;
  student_name: string;
  composition_data: CompositionData;
  created_at: string;
  view_count: number;
}

/**
 * Genereer een publieke luisterlink voor een compositie
 *
 * @param params - Compositie gegevens
 * @returns 8-karakter share code
 */
export async function shareComposition(
  params: ShareCompositionParams
): Promise<string> {
  const { studentName, compositionName, compositionData } = params;
  const supabase = await getSupabase();

  const finalStudentName = studentName?.trim() || generateRandomName(i18n.language);

  const { data, error } = await withTimeout(
    supabase.rpc('share_composition', {
      p_student_name: finalStudentName,
      p_composition_name: compositionName,
      p_composition_data: compositionData,
    }),
    20_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('Fout bij delen compositie:', sanitizeError(error));
    if (matchesError(error, ERR_RATE_LIMIT)) {
      throw new Error(i18n.t('submissions.rateLimitError'));
    }
    throw new Error(i18n.t('submissions.shareLinkError'));
  }

  logUsageEvent('share_link_created');
  return data as string;
}

/**
 * Haal een gedeelde compositie op via share code
 *
 * @param code - 8-karakter share code
 * @returns Compositie data of null als niet gevonden/verlopen
 */
export async function getSharedComposition(
  code: string
): Promise<SharedComposition | null> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase.rpc('get_shared_composition', {
      p_code: code.toUpperCase().trim(),
    }),
    15_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('Fout bij ophalen gedeelde compositie:', sanitizeError(error));
    if (matchesError(error, ERR_RATE_LIMIT)) {
      throw new Error(i18n.t('submissions.rateLimitError'));
    }
    throw new Error(i18n.t('submissions.loadError'));
  }

  if (!data || data.length === 0) {
    return null;
  }

  const row = data[0];

  // Validate composition_data via Zod (TP5-5)
  const compositionData = parseCompositionData(row.composition_data);
  if (!compositionData) {
    logger.warn('Shared composition data validation failed', { code });
    return null;
  }

  return { ...row, composition_data: compositionData } as SharedComposition;
}

// --- Online bewaren (#52) ---

interface SaveCompositionOnlineParams {
  studentName: string;
  compositionName: string;
  compositionData: CompositionData;
  classCode?: string;
}

export interface SaveCompositionOnlineResult {
  saveCode: string;
  saveSecret: string;
}

export interface SavedOnlineComposition {
  id: string;
  student_name: string;
  composition_name: string;
  composition_data: CompositionData;
  last_updated_at: string;
  student_email: string | null;
  // Docent-feedback (migratie 026) — null zolang er geen feedback is,
  // undefined als de migratie nog niet is uitgevoerd (oude RPC-shape)
  feedback_sticker?: FeedbackSticker | null;
  feedback_level?: number | null;
  feedback_text?: string | null;
  feedback_at?: string | null;
  /** Klascode van de klas waarbij deze inzending hoort (migratie 028) —
   *  hiermee kan de bewaarcode de klas-sessie herstellen */
  class_code?: string | null;
  /** Opdracht waarbij dit werk is ingeleverd (migratie 051) — undefined zolang
   *  die migratie niet gedraaid is, null als het werk geen opdracht heeft */
  assignment_type?: AssignmentType | null;
  /** template-/praatplaat-id */
  assignment_id?: string | null;
  /** storyboard-registry-id of thema-id */
  assignment_ref?: string | null;
  /** Naam van de template of praatplaat; null als die is verwijderd */
  assignment_name?: string | null;
}

/**
 * Bewaar een compositie online en krijg een 6-karakter bewaarcode.
 * Optioneel: koppel aan een klas. Een e-mailadres gaat bewust niet naar de
 * server (AUD-11); de leerling kan de code zelf naar zichzelf mailen.
 */
export async function saveCompositionOnline(
  params: SaveCompositionOnlineParams
): Promise<SaveCompositionOnlineResult> {
  const { studentName, compositionName, compositionData, classCode } = params;
  const supabase = await getSupabase();

  const { data, error } = await withTimeout(
    supabase.rpc('save_composition_online', {
      p_student_name: studentName.trim(),
      p_composition_name: compositionName,
      p_composition_data: compositionData,
      p_class_code: classCode?.trim() || null,
    }),
    20_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('Fout bij online bewaren:', sanitizeError(error));
    if (matchesError(error, ERR_RATE_LIMIT)) {
      throw new Error(i18n.t('submissions.rateLimitError'));
    }
    throw new Error(i18n.t('saveOnline.saveError'));
  }

  if (!data || data.length === 0) {
    throw new Error(i18n.t('saveOnline.saveError'));
  }

  const result = data[0] as { save_code: string; save_secret: string };
  logUsageEvent('save_code_created');
  return {
    saveCode: result.save_code,
    saveSecret: result.save_secret,
  };
}

/**
 * Werk een online bewaarde compositie bij via bewaarcode + secret.
 * Reset de 60-dagen vervaltermijn.
 */
export async function updateSavedComposition(
  saveCode: string,
  saveSecret: string,
  compositionData: CompositionData,
  compositionName?: string,
): Promise<boolean> {
  const supabase = await getSupabase();
  const { error } = await withTimeout(
    supabase.rpc('update_saved_composition', {
      p_save_code: saveCode.toUpperCase().trim(),
      p_save_secret: saveSecret,
      p_composition_data: compositionData,
      p_composition_name: compositionName || null,
    }),
    20_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('Fout bij bijwerken bewaarde compositie:', sanitizeError(error));
    if (matchesError(error, ERR_RATE_LIMIT)) {
      throw new Error(i18n.t('submissions.rateLimitError'));
    }
    if (matchesError(error, ERR_INVALID_SAVE_CODE)) {
      throw new Error(i18n.t('saveOnline.invalidSecret'));
    }
    throw new Error(i18n.t('saveOnline.updateError'));
  }

  return true;
}

/**
 * Laad een online bewaarde compositie via bewaarcode.
 * Geen secret nodig (read-only). Verlopen na 60 dagen inactiviteit.
 */
export async function loadSavedComposition(
  saveCode: string
): Promise<SavedOnlineComposition | null> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase.rpc('load_saved_composition', {
      p_save_code: saveCode.toUpperCase().trim(),
    }),
    15_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('Fout bij laden bewaarde compositie:', sanitizeError(error));
    if (matchesError(error, ERR_RATE_LIMIT)) {
      throw new Error(i18n.t('submissions.rateLimitError'));
    }
    throw new Error(i18n.t('submissions.loadError'));
  }

  if (!data || data.length === 0) {
    return null;
  }

  const row = data[0];

  // Validate composition_data via Zod (TP5-5). Een parse-fout is GEEN
  // "code niet gevonden" (de rij bestaat!) — gooi een eigen, eerlijke fout
  // en log de eerste Zod-issues zodat de oorzaak diagnosticeerbaar is.
  const parsed = CompositionDataSchema.safeParse(row.composition_data);
  if (!parsed.success) {
    logger.warn('Saved composition data validation failed', {
      saveCode,
      issues: parsed.error.issues.slice(0, 5),
    });
    throw new Error(i18n.t('submissions.dataInvalid'));
  }

  return { ...row, composition_data: parsed.data } as SavedOnlineComposition;
}

/**
 * Claim een bewaarde compositie op een nieuw apparaat.
 * Genereert een nieuwe save_secret (oude wordt overschreven).
 */
export async function claimSavedComposition(
  saveCode: string,
  studentName: string,
): Promise<string> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase.rpc('claim_saved_composition', {
      p_save_code: saveCode.toUpperCase().trim(),
      p_student_name: studentName.trim(),
    }),
    20_000,
    'errors.networkTimeout'
  );

  if (error) {
    logger.error('Fout bij claimen compositie:', sanitizeError(error));
    if (matchesError(error, ERR_RATE_LIMIT)) {
      throw new Error(i18n.t('submissions.rateLimitError'));
    }
    if (matchesError(error, ERR_CLASS_NOT_FOUND)) {
      throw new Error(i18n.t('saveOnline.codeNotFound'));
    }
    throw new Error(i18n.t('saveOnline.claimError'));
  }

  return data as string;
}
