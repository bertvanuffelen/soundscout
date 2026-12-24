/** Migratie 055 maakt velden leeg die een openbare link niet nodig heeft; de app moet zo'n soundscape blijven tonen. */
import { describe, it, expect } from 'vitest';
import { parseCompositionData } from '../schemas';

const base = { tracks: [], bpm: 120, totalBeats: 128, isLooping: false, samples: [] };
const praatplaat = { id: 'p1', name: 'Fabriek', imageUrl: '/x.jpg', themeId: 'basis', locationId: 'loc' };

describe('soundscape uit een openbare link', () => {
  it('blijft geldig met lege klasvelden', () => {
    const data = { ...base, praatplaat: { ...praatplaat, classId: '', classCode: '' } };
    expect(parseCompositionData(data)?.praatplaat?.imageUrl).toBe('/x.jpg');
  });
  it('zou zonder die velden worden afgekeurd: daarom leeg en niet weg', () => {
    expect(parseCompositionData({ ...base, praatplaat })).toBeNull();
  });
});
