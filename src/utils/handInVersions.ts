/**
 * Versies van een soundscape (fase 2.8): wat is er het laatst ingeleverd
 * of online bewaard, en is er sindsdien iets veranderd?
 *
 * We bewaren per inzending (of bewaarcode) een vingerafdruk van de inhoud.
 * Wijkt de huidige soundscape af, dan toont het podium "Lever versie N in"
 * of "Bewaar je wijzigingen". De server kent geen versies: elke keer
 * inleveren werkt dezelfde inzending bij.
 */

import type { CompositionData } from '../types';
import { DEFAULT_BPM } from '../constants/config';

const KEY = 'soundscout:versions';
// Ruim boven het maximum van Mijn soundscapes (40): valt een versie weg, dan
// weet de app niet meer dat dat werk ook online staat (localCompositionLimit)
const MAX_ENTRIES = 100;

export interface VersionInfo {
  version: number;
  /** ISO-tijdstip van de laatste keer inleveren/bewaren */
  at: string;
  fingerprint: string;
}

type VersionMap = Record<string, VersionInfo>;

/**
 * Vingerafdruk van alles wat de docent hoort en ziet: tijdlijn, secties,
 * patronen, praatplaat-plek en titel. Snelle 32-bit hash (FNV-1a), geen
 * beveiliging: alleen "is dit nog hetzelfde?".
 */
type FingerprintData = Pick<CompositionData,
  'tracks' | 'bpm' | 'totalBeats' | 'sections' | 'sequences' | 'effectSounds' | 'praatplaatPosition'>;

export function compositionFingerprint(data: FingerprintData, title: string): string {
  const parts: unknown[] = [
    data.tracks,
    data.totalBeats,
    data.sections ?? [],
    data.sequences ?? [],
    data.praatplaatPosition ?? null,
    title.trim(),
  ];
  // Geluidseffecten (nov 2026): alleen meetellen als ze er zijn, zodat de
  // vingerafdruk van bestaand werk gelijk blijft.
  if (data.effectSounds?.length) parts.push(data.effectSounds);
  // Tempo (V2 Fase 4): een ander tempo is een andere versie. Alleen
  // toegevoegd als het niet 120 is, zodat bestaande vingerafdrukken gelijk blijven.
  if (data.bpm !== DEFAULT_BPM) parts.push(data.bpm);
  const relevant = JSON.stringify(parts);
  let hash = 0x811c9dc5;
  for (let i = 0; i < relevant.length; i++) {
    hash ^= relevant.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

function readAll(): VersionMap {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed as VersionMap : {};
  } catch {
    return {};
  }
}

function writeAll(map: VersionMap): void {
  try {
    // Alleen de recentste inzendingen bewaren
    const entries = Object.entries(map)
      .sort(([, a], [, b]) => b.at.localeCompare(a.at))
      .slice(0, MAX_ENTRIES);
    localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Opslag vol of geblokkeerd: versies zijn een hulpmiddel, geen data
  }
}

export function getVersion(key: string | null): VersionInfo | null {
  if (!key) return null;
  return readAll()[key] ?? null;
}

/** Leg een nieuwe versie vast (na geslaagd inleveren of bewaren) */
export function recordVersion(key: string, fingerprint: string): VersionInfo {
  const map = readAll();
  const previous = map[key];
  const info: VersionInfo = {
    // Zelfde inhoud nog eens versturen telt niet als nieuwe versie
    version: previous ? (previous.fingerprint === fingerprint ? previous.version : previous.version + 1) : 1,
    at: new Date().toISOString(),
    fingerprint,
  };
  map[key] = info;
  writeAll(map);
  return info;
}

/**
 * Vergeet alle versies behalve die van de genoemde inzendingen en bewaarcodes.
 * De sleutel kan zelf een bewaarcode zijn; die mag na "Klaar, ik stop" niet
 * leesbaar op een gedeeld apparaat achterblijven.
 */
export function keepOnlyVersions(keys: Iterable<string>): void {
  const keep = new Set(keys);
  const map = readAll();
  const kept = Object.entries(map).filter(([key]) => keep.has(key));
  if (kept.length < Object.keys(map).length) writeAll(Object.fromEntries(kept));
}
