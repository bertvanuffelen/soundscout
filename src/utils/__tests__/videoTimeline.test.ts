import { describe, expect, it } from 'vitest';
import { computeImageTimeline } from '../canvasFrameRenderer';
import { beatsToSeconds } from '../audio';
import { buildSilentTail, engineToStoryBeat, getActiveImageIndex, imageStartBeats, silentTailEnd } from '../storytelling';

const URLS = ['1', '2', '3', '4'];
const SECTIONS = [32, 64, 96, 128].map((endBeat) => ({ endBeat }));
const tailAt = (end: number, bpm = 120, sections = SECTIONS) =>
  buildSilentTail(imageStartBeats(128, 4, sections), end, (3 / 60) * bpm);

describe('computeImageTimeline', () => {
  it('zonder stille staart: elk beeld zijn eigen sectie', () => {
    const expected = [[0, 16], [16, 32], [32, 48], [48, 64]];
    for (const sections of [SECTIONS, SECTIONS.slice(0, 3), []]) {
      expect(computeImageTimeline(URLS, 128, sections, 120).map((s) => [s.startTime, s.endTime])).toEqual(expected);
    }
    expect(computeImageTimeline(['1'], 128, [], 120)).toEqual([{ url: '1', startTime: 0, endTime: 64 }]);
    expect(computeImageTimeline([], 128, [], 120)).toEqual([]);
  });

  it('muziek stopt in beeld 2: beeld 3 en 4 volgen direct, elk 3 seconden', () => {
    expect(computeImageTimeline(URLS, 128, SECTIONS, 120, tailAt(42)).map((s) => [s.startTime, s.endTime]))
      .toEqual([[0, 16], [16, 21], [21, 24], [24, 27]]);
  });

  it('toont op elk moment hetzelfde beeld als het podium', () => {
    for (const bpm of [60, 120, 150]) {
      for (const sections of [SECTIONS, []]) {
        for (const end of [5, 32, 42, 64, 95]) {
          const tail = tailAt(end, bpm, sections)!;
          const segments = computeImageTimeline(URLS, 128, sections, bpm, tail);
          for (let beat = 0.25; beat < silentTailEnd(tail); beat += 0.5) {
            const time = beatsToSeconds(beat, bpm);
            const video = segments.findIndex((s) => time < s.endTime);
            expect(video).toBe(getActiveImageIndex(engineToStoryBeat(beat, tail), 128, 4, sections));
          }
        }
      }
    }
  });
});
