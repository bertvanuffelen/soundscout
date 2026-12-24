/** Luisterspiegel: de klankkaart (waar klinkt iets, waar is het stil). */
import { describe, it, expect } from 'vitest';
import { soundMap } from '../luisterspiegel';
import { createSequenceSample, withSequenceSamples } from '../sequencer';
import type { Clip, Sample, Track } from '../../types';
import type { SequencerSequence } from '../../types/sequencer';

// 120 BPM: 1 tel = 0,5 s. Een sample van 2 s is dus 4 tellen lang.
const sample = (id: string, duration = 2): Sample => ({
  id, name: `samples.${id}`, locationId: 'park', audioUrl: `/${id}.mp3`, duration, icon: 'Bird', color: '#3B82F6',
});
const SAMPLES = ['a', 'b', 'c'].map((id) => sample(id));

let counter = 0;
const clip = (sampleId: string, startBeat: number, extra: Partial<Clip> = {}): Clip => ({
  id: `clip-${++counter}`, sampleId, startBeat, ...extra,
});
const track = (clips: Clip[], extra: Partial<Track> = {}): Track => ({ id: `track-${++counter}`, clips, ...extra });

describe('soundMap', () => {
  it('leeg: geen blokken en nooit nul breed', () => {
    expect(soundMap([track([])], SAMPLES)).toEqual({ blocks: [], trackIndexes: [], totalBeats: 1 });
  });

  it('een korte stilte blijft op schaal zichtbaar', () => {
    // 0-4 klinkt, 4-8 is stil, 8-12 klinkt
    const map = soundMap([track([clip('a', 0), clip('b', 8)])], SAMPLES);
    expect(map.blocks.map((b) => [b.startBeat, b.lengthBeats])).toEqual([[0, 4], [8, 4]]);
    expect(map.totalBeats).toBe(12);
  });

  it('gedempte sporen en onbekende geluiden tellen niet mee', () => {
    const map = soundMap([
      track([clip('a', 0), clip('onbekend', 8)]),
      track([clip('b', 40)], { mute: true }),
    ], SAMPLES);
    expect(map.blocks).toHaveLength(1);
    expect(map.totalBeats).toBe(4);
  });

  it('trim en loop: zo lang als je hoort', () => {
    const map = soundMap([
      track([clip('long', 0, { trimStart: 1, trimEnd: 3 })]),
      track([clip('a', 0, { loop: true, loopDurationBeats: 16 })]),
    ], [...SAMPLES, sample('long', 8)]);
    expect(map.blocks.map((b) => b.lengthBeats)).toEqual([4, 16]);
  });

  it('een sequence is één blok in zijn eigen kleur; het spoor blijft bekend', () => {
    const sequence = {
      id: 's1', name: 'Mijn ritme', bpm: 120, lengthSteps: 16, color: '#F59E0B', tracks: [],
    } as unknown as SequencerSequence;
    const map = soundMap(
      [track([]), track([clip(createSequenceSample(sequence).id, 0)])],
      withSequenceSamples(SAMPLES, [sequence]),
    );
    expect(map.blocks).toMatchObject([{ lengthBeats: 16, color: '#F59E0B' }]);
    expect(map.trackIndexes).toEqual([1]);
  });
});
