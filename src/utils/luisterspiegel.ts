/**
 * Klankkaart van de Luisterspiegel: waar op de montagelijn iets klinkt.
 *
 * - lengte van een clip = wat je hoort (trim en loop tellen mee);
 * - gedempte sporen tellen niet mee (het podium speelt ze ook niet);
 * - een sequence-clip (`seq:<id>`) is één blok: geef de sample-lijst mee die
 *   met `withSequenceSamples` is aangevuld;
 * - de kaart loopt van tel 0 tot het einde van de laatste clip.
 */

import type { Sample, Track } from '../types';
import { DEFAULT_BPM } from '../constants/config';
import { getEffectiveClipDurationBeats } from './audio';

export interface SoundBlock {
  clipId: string;
  /** Index van het spoor op de montagelijn */
  trackIndex: number;
  color: string;
  startBeat: number;
  lengthBeats: number;
}

export interface SoundMap {
  blocks: SoundBlock[];
  /** Sporen met hoorbare clips, van boven naar beneden */
  trackIndexes: number[];
  /** Einde van de laatste clip (minimaal 1) */
  totalBeats: number;
}

export function soundMap(tracks: Track[], samples: Sample[], bpm: number = DEFAULT_BPM): SoundMap {
  const sampleById = new Map(samples.map((s) => [s.id, s]));
  const blocks: SoundBlock[] = [];
  tracks.forEach((track, trackIndex) => {
    if (track.mute) return;
    for (const clip of track.clips) {
      const sample = sampleById.get(clip.sampleId);
      if (!sample) continue;
      const lengthBeats = getEffectiveClipDurationBeats(clip, sample, bpm);
      if (!(lengthBeats > 0)) continue;
      blocks.push({ clipId: clip.id, trackIndex, color: sample.color, startBeat: clip.startBeat, lengthBeats });
    }
  });
  return {
    blocks,
    trackIndexes: [...new Set(blocks.map((b) => b.trackIndex))].sort((a, b) => a - b),
    totalBeats: Math.max(1, ...blocks.map((b) => b.startBeat + b.lengthBeats)),
  };
}
