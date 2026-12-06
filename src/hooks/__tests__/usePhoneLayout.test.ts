import { describe, it, expect, afterEach, vi } from 'vitest';
import { isPhoneLayout } from '../usePhoneLayout';

/** Bootst een scherm na: beantwoordt de mediaquery's van usePhoneLayout. */
function screen(width: number, height: number) {
  vi.stubGlobal('matchMedia', (query: string) => {
    const landscape = width > height;
    let matches = true;
    for (const part of query.split(' and ')) {
      const p = part.trim();
      if (p === '(orientation: landscape)') matches &&= landscape;
      else if (p === '(orientation: portrait)') matches &&= !landscape;
      else if (p.startsWith('(max-height:')) matches &&= height <= parseInt(p.slice(12), 10);
      else if (p.startsWith('(max-width:')) matches &&= width <= parseInt(p.slice(11), 10);
      else throw new Error(`onbekende query: ${p}`);
    }
    return { matches, addEventListener() {}, removeEventListener() {} };
  });
}

describe('usePhoneLayout — wat telt als telefoon', () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    ['iPhone staand', 390, 844, 'portrait'],
    ['kleine Android staand', 360, 740, 'portrait'],
    ['iPhone liggend', 844, 390, 'landscape'],
    ['grootste telefoon liggend', 932, 430, 'landscape'],
    ['kleine telefoon liggend', 568, 320, 'landscape'],
  ] as const)('%s (%i×%i) → %s', (_n, w, h, expected) => {
    screen(w, h);
    expect(isPhoneLayout()).toBe(expected);
  });

  it.each([
    ['iPad mini staand', 744, 1133],
    ['iPad staand', 768, 1024],
    ['iPad liggend', 1024, 768],
    ['iPad Air liggend', 1180, 820],
    ['Chromebook', 1366, 768],
    ['Chromebook op 125% zoom (laag en breed)', 1093, 526],
    ['laag desktopvenster', 1280, 500],
    ['tablet liggend met toetsenbord open', 1280, 380],
    ['digibord', 1920, 1080],
  ] as const)('%s (%i×%i) → geen telefoon', (_n, w, h) => {
    screen(w, h);
    expect(isPhoneLayout()).toBeNull();
  });
});
