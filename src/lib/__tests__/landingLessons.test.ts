import { describe, it, expect } from 'vitest';
import { getThemeSummary } from '../../data/themes';
import { LANDING_LESSONS, getLandingLessonKeys } from '../landingLessons';
import lesPages from '../../../scripts/les-pages-data.json';

const VASTE_LESSEN = ['robotfabriek', 'verspringen', 'vrij-basis', 'drumbeat'];

/** Lokale datum, zoals de browser van de bezoeker hem ziet. */
const op = (jaar: number, maand: number, dag: number, uur = 12) => new Date(jaar, maand - 1, dag, uur);

describe('leskaarten op de docentenpagina volgen het seizoen', () => {
  it.each([
    ['9 november: nog geen Sinterklaas', op(2027, 11, 9), VASTE_LESSEN],
    ['10 november: Sinterklaas erbij', op(2027, 11, 10), ['sinterklaas', ...VASTE_LESSEN]],
    ['6 december: laatste dag Sinterklaas', op(2026, 12, 6, 23), ['sinterklaas', ...VASTE_LESSEN]],
    ['7 december: Kerst in plaats van Sinterklaas', op(2026, 12, 7, 0), ['kerst', ...VASTE_LESSEN]],
    ['31 december', op(2026, 12, 31), ['kerst', ...VASTE_LESSEN]],
    ['1 januari: over de jaargrens', op(2027, 1, 1), ['kerst', ...VASTE_LESSEN]],
    ['6 januari: laatste dag Kerst', op(2027, 1, 6, 23), ['kerst', ...VASTE_LESSEN]],
    ['7 januari: alleen de vaste lessen', op(2027, 1, 7, 0), VASTE_LESSEN],
    ['volgend jaar komt Kerst vanzelf terug', op(2027, 12, 7), ['kerst', ...VASTE_LESSEN]],
  ])('%s', (_naam, datum, verwacht) => {
    expect(getLandingLessonKeys(datum)).toEqual(verwacht);
  });

  it('elke themales verwijst naar een bestaand thema (anders bleef hij altijd staan)', () => {
    for (const { themeId } of LANDING_LESSONS) {
      if (themeId) expect(getThemeSummary(themeId), themeId).toBeDefined();
    }
  });

  it('elke les heeft een eigen lespagina (/les/<key>)', () => {
    const pages = lesPages.keys.map((k) => k.key);
    for (const { key } of LANDING_LESSONS) expect(pages).toContain(key);
  });
});
