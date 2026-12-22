/**
 * landingLessons — welke ingebouwde leskaarten staan op de publieke
 * docentenpagina (/teacher), en wanneer.
 *
 * Curatie (testronde 2, wens Bert): er zijn meer leskaarten dan er hier hoeven
 * te staan; het dashboard toont altijd alles. Volgorde hier = volgorde op de
 * pagina.
 *
 * Een les met een `themeId` volgt het seizoen van dat thema (het seizoen staat
 * in het themamanifest, nergens anders): buiten het seizoen verdwijnt hij
 * vanzelf van de pagina en het jaar erna komt hij vanzelf terug, zonder nieuwe
 * upload. Een thema zonder seizoen is het hele jaar zichtbaar.
 */

import { getThemeSeasonInfo } from '../data/themes';

interface LandingLesson {
  /** `builtin_key` van de leskaart (seed-migraties 020/023/048/049) */
  key: string;
  /** Thema waarvan de les het seizoen volgt; weglaten = altijd zichtbaar */
  themeId?: string;
}

export const LANDING_LESSONS: readonly LandingLesson[] = [
  { key: 'kerst', themeId: 'kerst' },
  { key: 'sinterklaas', themeId: 'sinterklaas' },
  { key: 'robotfabriek' },
  { key: 'verspringen' },
  { key: 'vrij-basis' },
  { key: 'drumbeat' },
];

/** De leskaarten die op deze datum op de docentenpagina horen, in volgorde. */
export function getLandingLessonKeys(date: Date = new Date()): string[] {
  return LANDING_LESSONS
    .filter(({ themeId }) => !themeId || getThemeSeasonInfo(themeId, date).inSeason)
    .map(({ key }) => key);
}
