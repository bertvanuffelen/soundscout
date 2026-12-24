/**
 * shareNames - Namen van leerlingen in een gedeelde link (migratie 054, docent)
 *
 * Geldt voor het klasalbum (rij in class_assignments) en de luisterpagina van
 * een praatplaat (rij in praatplaten). Standaard gaan er geen namen mee; de
 * database laat ze dan weg. Eigendom loopt via de UPDATE-policies (005/006/036).
 */

import { getSupabase } from './supabase';
import { withTimeout } from '../utils/withTimeout';
import { isMissingDatabaseObject } from './supabaseErrors';
import { sanitizeError } from '../utils/errorSanitize';
import { logger } from '../utils/logger';
import i18n from '../i18n';

export type ShareNamesTable = 'class_assignments' | 'praatplaten';

/**
 * Geeft deze link de namen van leerlingen mee?
 * null = de kolom bestaat nog niet; dan staan de namen er altijd bij.
 */
export async function fetchShareNames(table: ShareNamesTable, id: string): Promise<boolean | null> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase.from(table).select('share_show_names').eq('id', id).single(),
    15_000,
    'errors.networkTimeout'
  );
  if (error) {
    if (isMissingDatabaseObject(error)) return null;
    logger.error('Fout bij ophalen namenkeuze:', sanitizeError(error));
    throw new Error(i18n.t(table === 'praatplaten' ? 'teacher.praatplaat.shareError' : 'album.shareError'));
  }
  return (data as { share_show_names: boolean }).share_show_names;
}

/**
 * Zet namen in deze link aan of uit. Geeft terug wat de database heeft
 * vastgelegd, zodat het scherm nooit "zonder namen" belooft terwijl dat niet
 * zo is.
 */
export async function updateShareNames(table: ShareNamesTable, id: string, value: boolean): Promise<boolean> {
  const supabase = await getSupabase();
  const { data, error } = await withTimeout(
    supabase.from(table).update({ share_show_names: value }).eq('id', id)
      .select('share_show_names').single(),
    15_000,
    'errors.networkTimeout'
  );
  if (error) {
    logger.error('Fout bij opslaan namenkeuze:', sanitizeError(error));
    throw new Error(i18n.t('album.namesError'));
  }
  return (data as { share_show_names: boolean }).share_show_names;
}
