/**
 * Welke soundscape maakt plaats als "Mijn soundscapes" vol is?
 *
 * Eerst werk dat ook online staat (ingeleverd of met een bewaarcode), de
 * oudste het eerst. Pas als dat er niet is, de oudste die alleen hier staat.
 *
 * "Staat ook online" is bewust streng: de versie op dit apparaat moet precies
 * de versie zijn die het laatst is verstuurd, en de online kopie mag volgens
 * de bewaartermijn nog niet zijn opgeruimd. Bij twijfel telt werk als
 * "alleen hier" en blijft het langer staan.
 */

import type { SavedComposition } from '../types';
import { RETENTION_BEWAARCODE_DAYS, RETENTION_SUBMISSION_DAYS } from '../lib/retention';
import { compositionFingerprint, getVersion } from './handInVersions';

const DAY_MS = 24 * 60 * 60 * 1000;

function isSent(composition: SavedComposition, key: string | undefined, days: number, now: number): boolean {
  const version = key ? getVersion(key) : null;
  if (!version) return false;
  const age = now - Date.parse(version.at);
  if (!(age < days * DAY_MS)) return false;
  const { timeline, praatplaatPosition, name } = composition;
  return version.fingerprint === compositionFingerprint({ ...timeline, praatplaatPosition }, name);
}

/** Staat precies deze versie ook online? */
export function isAlsoOnline(composition: SavedComposition, now: number = Date.now()): boolean {
  return isSent(composition, composition.submissionId, RETENTION_SUBMISSION_DAYS, now)
    || isSent(composition, composition.saveCode, RETENTION_BEWAARCODE_DAYS, now);
}

export function pickCompositionToRemove(
  compositions: SavedComposition[],
  now: number = Date.now(),
): SavedComposition | null {
  const oldestFirst = [...compositions].sort((a, b) => Date.parse(a.updatedAt) - Date.parse(b.updatedAt));
  return oldestFirst.find((c) => isAlsoOnline(c, now)) ?? oldestFirst[0] ?? null;
}
