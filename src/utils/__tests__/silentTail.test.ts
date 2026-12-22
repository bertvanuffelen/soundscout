import { describe, expect, it } from 'vitest';
import {
  buildSilentTail, engineToStoryBeat, getActiveImageIndex, imageStartBeats, silentTailEnd, storyToEngineBeat,
} from '../storytelling';

const SECTIONS = [32, 64, 96, 128].map((endBeat) => ({ endBeat }));
// 3 seconden op 120 bpm = 6 tellen
const tailAt = (end: number) => buildSilentTail(imageStartBeats(128, 4, SECTIONS), end, 6);

describe('imageStartBeats', () => {
  it('is de omgekeerde van getActiveImageIndex, met en zonder secties', () => {
    for (let count = 2; count <= 12; count++) {
      for (const total of [64, 96, 128, 160, 256]) {
        imageStartBeats(total, count, []).forEach((b, i) => expect(getActiveImageIndex(b, total, count, [])).toBe(i));
      }
    }
    expect(imageStartBeats(128, 4, SECTIONS)).toEqual([0, 32, 64, 96]);
    expect(imageStartBeats(128, 4, SECTIONS.slice(0, 3))).toEqual([0, 32, 64, 96]);
    expect(imageStartBeats(128, 1, [])).toEqual([]);
  });
});

describe('stille staart', () => {
  it('muziek stopt in beeld 2: beeld 3 en 4 komen elk 6 tellen', () => {
    const tail = tailAt(42);
    expect(tail?.starts).toEqual([64, 96]);
    expect(silentTailEnd(tail!)).toBe(54);
    const image = (beat: number) => getActiveImageIndex(engineToStoryBeat(beat, tail), 128, 4, SECTIONS) + 1;
    expect([0, 31, 32, 41.9, 42, 47.9, 48, 53.9, 60].map(image)).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 4]);
  });

  it('geen staart als het laatste beeld al aan de beurt was, of zonder muziek', () => {
    expect(tailAt(100)).toBeNull();
    expect(tailAt(0)).toBeNull();
    expect(buildSilentTail([], 42, 6)).toBeNull();
    expect(engineToStoryBeat(200, null)).toBe(200);
    expect(storyToEngineBeat(96, null)).toBe(96);
  });

  it('eindigt de muziek precies op een beeldwissel, dan komt dat beeld ook', () => {
    expect(tailAt(64)?.starts).toEqual([64, 96]);
  });

  it('klik op een stil beeld, of hervatten na pauze, begint bij dat beeld', () => {
    const tail = tailAt(42);
    expect(storyToEngineBeat(10, tail)).toBe(10);
    expect(storyToEngineBeat(50, tail)).toBe(42);
    expect(storyToEngineBeat(64, tail)).toBe(42);
    expect(storyToEngineBeat(96, tail)).toBe(48);
    for (const start of tail!.starts) expect(engineToStoryBeat(storyToEngineBeat(start, tail), tail)).toBe(start);
  });
});
