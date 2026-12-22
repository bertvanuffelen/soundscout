import { beforeEach, describe, expect, it } from 'vitest';
import type { SavedComposition } from '../../types';
import { compositionFingerprint, recordVersion } from '../handInVersions';
import { isAlsoOnline, pickCompositionToRemove } from '../localCompositionLimit';

const DAY = 24 * 60 * 60 * 1000;

function comp(day: number, extra: Partial<SavedComposition> = {}): SavedComposition {
  const stamp = new Date(Date.UTC(2026, 0, day)).toISOString();
  return {
    id: `c${day}`, name: `Nummer ${day}`, createdAt: stamp, updatedAt: stamp, samples: [],
    timeline: { tracks: [], bpm: 120, totalBeats: 128, isLooping: false },
    metadata: { duration: 0, trackCount: 0, clipCount: 0, locations: [] },
    ...extra,
  };
}

/** Leg vast dat precies deze versie is verstuurd */
function send(c: SavedComposition, key: string) {
  recordVersion(key, compositionFingerprint({ ...c.timeline, praatplaatPosition: c.praatplaatPosition }, c.name));
}

describe('localCompositionLimit', () => {
  beforeEach(() => localStorage.clear());

  it('kiest ingeleverd werk vóór ouder werk dat alleen hier staat', () => {
    const handedIn = comp(3, { submissionId: 'sub-3' });
    send(handedIn, 'sub-3');
    expect(pickCompositionToRemove([comp(1), comp(2), handedIn])?.id).toBe('c3');
  });

  it('kiest van het online werk het oudste, ook met een bewaarcode', () => {
    const code = comp(2, { saveCode: 'ABC234', praatplaatPosition: { x: 0.2, y: 0.4 } });
    const handedIn = comp(3, { submissionId: 'sub-3' });
    send(code, 'ABC234');
    send(handedIn, 'sub-3');
    expect(pickCompositionToRemove([handedIn, comp(1), code])?.id).toBe('c2');
  });

  it('zonder online werk maakt de oudste plaats', () => {
    expect(pickCompositionToRemove([comp(2), comp(1), comp(3)])?.id).toBe('c1');
    expect(pickCompositionToRemove([])).toBeNull();
  });

  it('werk dat na het inleveren is veranderd telt als alleen hier', () => {
    const sent = comp(1, { submissionId: 'sub-1' });
    send(sent, 'sub-1');
    expect(isAlsoOnline(sent)).toBe(true);
    expect(isAlsoOnline({ ...sent, timeline: { ...sent.timeline, totalBeats: 160 } })).toBe(false);
  });

  it('een code of inzending zonder bekende versie telt als alleen hier', () => {
    expect(isAlsoOnline(comp(1, { submissionId: 'onbekend', saveCode: 'XYZ789' }))).toBe(false);
  });

  it('na de bewaartermijn telt de online kopie niet meer mee', () => {
    const code = comp(1, { saveCode: 'ABC234' });
    const handedIn = comp(2, { submissionId: 'sub-2' });
    send(code, 'ABC234');
    send(handedIn, 'sub-2');
    expect(isAlsoOnline(code, Date.now() + 59 * DAY)).toBe(true);
    expect(isAlsoOnline(code, Date.now() + 61 * DAY)).toBe(false);
    expect(isAlsoOnline(handedIn, Date.now() + 61 * DAY)).toBe(true);
    expect(isAlsoOnline(handedIn, Date.now() + 366 * DAY)).toBe(false);
  });
});
