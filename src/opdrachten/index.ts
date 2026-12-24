/**
 * Compositieopdrachten — register en alles wat de rest van de app ervan nodig
 * heeft. De inhoud staat in de mappen hiernaast (zie schema.ts).
 *
 * Een klaargezette opdracht heeft geen eigen tabel. Hij gebruikt de bestaande
 * opdrachtvormen en is terug te herkennen:
 *  - storyboard: `storyboard_ref` = `opdracht-<id>-<thema>` (hieronder opgelost
 *    door `findOpdrachtStoryboard`). Deze verwijzing staat in opdrachten,
 *    bewaarde composities en deellinks: hernoem of verwijder een id of thema
 *    dat al gebruikt is dus nooit.
 *  - praatplaat en vrij: de titel van de leerlingkaart.
 */

import i18n from '../i18n';
import type { AssignmentType } from '../lib/assignments';
import type { ClassSession, OpdrachtkaartContent } from '../types';
import type { LocalizedText, Opdracht, OpdrachtLes, OpdrachtTheme } from './schema';

export type { Opdracht, OpdrachtAngle, OpdrachtLes, OpdrachtMirror, OpdrachtTheme } from './schema';
export { OPDRACHT_ANGLES } from './schema';

const LANGS = ['nl', 'en'] as const;
type Lang = (typeof LANGS)[number];

const modules = import.meta.glob<Opdracht>('./*/opdracht.json', { eager: true, import: 'default' });
const lesModules = import.meta.glob<OpdrachtLes>('./*/les.*.json', { import: 'default' });

export const opdrachten: readonly Opdracht[] = Object.values(modules).sort((a, b) => a.order - b.order);

/** Een opdracht met de keuzes van de docent. */
export interface OpdrachtChoice {
  opdrachtId: string;
  themeId: string;
  way: AssignmentType;
}

export function getOpdracht(id: string): Opdracht | undefined {
  return opdrachten.find((o) => o.id === id);
}

export function getOpdrachtTheme(opdracht: Opdracht, themeId: string): OpdrachtTheme | undefined {
  return opdracht.themes.find((th) => th.themeId === themeId);
}

/** Lestekst voor de docent, in de gevraagde taal (anders Nederlands). */
export async function loadOpdrachtLes(id: string, language: string): Promise<OpdrachtLes> {
  const load = lesModules[`./${id}/les.${language}.json`] ?? lesModules[`./${id}/les.nl.json`];
  if (!load) throw new Error(`Geen lestekst voor opdracht ${id}`);
  return load();
}

// --- Teksten ---

export function pickLang(text: LocalizedText, language: string): string {
  return language === 'en' ? text.en : text.nl;
}

/** Werkwijzen van een opdracht in dit thema; het advies staat vooraan. */
export function opdrachtWays(opdracht: Opdracht, theme: OpdrachtTheme): AssignmentType[] {
  const ways = (Object.keys(opdracht.ways) as AssignmentType[])
    // Een template kan alleen als er voor dit thema een beginstuk klaarstaat
    .filter((way) => way !== 'template' || !!theme.templateKey);
  return ways.sort((a, b) => Number(b === opdracht.advice) - Number(a === opdracht.advice));
}

/** Titel: hoort bij het thema, of is in elk thema gelijk als de werkwijze een eigen titel heeft. */
export function opdrachtTitle(opdracht: Opdracht, theme: OpdrachtTheme, way: AssignmentType, language: string): string {
  return pickLang(opdracht.ways[way]?.title ?? theme.title, language);
}

/** De leerlingkaart voor dit thema en deze werkwijze. */
export function opdrachtCard(opdracht: Opdracht, theme: OpdrachtTheme, way: AssignmentType, language: string): OpdrachtkaartContent {
  const lines = opdracht.ways[way]?.card[language === 'en' ? 'en' : 'nl'] ?? [];
  return {
    title: opdrachtTitle(opdracht, theme, way, language),
    bullets: lines.map((line) => line.replace(/\{(\w+)\}/g, (whole, key: string) => {
      const value = theme.lines[key];
      return value ? pickLang(value, language) : whole;
    })),
  };
}

function* allCards(): Generator<{ opdracht: Opdracht; theme: OpdrachtTheme; way: AssignmentType; lang: Lang }> {
  for (const opdracht of opdrachten) {
    for (const theme of opdracht.themes) {
      for (const way of Object.keys(opdracht.ways) as AssignmentType[]) {
        for (const lang of LANGS) yield { opdracht, theme, way, lang };
      }
    }
  }
}

/** Is dit een leerlingkaart van ons, in welke taal dan ook? Dan de kaart in de taal van wie kijkt. */
export function localizeOpdrachtCard(card: OpdrachtkaartContent, language: string): OpdrachtkaartContent | null {
  for (const { opdracht, theme, way, lang } of allCards()) {
    const known = opdrachtCard(opdracht, theme, way, lang);
    if (known.title === card.title
      && known.bullets.length === card.bullets.length
      && known.bullets.every((line, i) => line === card.bullets[i])) {
      return opdrachtCard(opdracht, theme, way, language);
    }
  }
  return null;
}

/** Is dit de titel van een opdracht? Dan de titel in de taal van wie kijkt. */
export function localizeOpdrachtTitle(title: string | null | undefined, language: string): string | null {
  if (!title) return null;
  for (const { opdracht, theme, way, lang } of allCards()) {
    if (opdrachtTitle(opdracht, theme, way, lang) === title) return opdrachtTitle(opdracht, theme, way, language);
  }
  return null;
}

/** De tijdsduur van een opdracht in de taal van wie kijkt; null = niet van ons. */
export function localizeOpdrachtDuration(label: string, language: string): string | null {
  const match = opdrachten.find((o) => LANGS.some((lang) => o.duration[lang] === label.trim()));
  return match ? pickLang(match.duration, language) : null;
}

// --- Klaarzetten ---

/** Kenmerk van de les (`class_assignments.lesson_key`, migratie 052). */
export function opdrachtLessonKey({ opdrachtId, themeId, way }: OpdrachtChoice): string {
  return `op:${opdrachtId}:${themeId}:${way}`;
}

export function opdrachtStoryboardRef(opdrachtId: string, themeId: string): string {
  return `opdracht-${opdrachtId}-${themeId}`;
}

/** Hoort deze storyboard-verwijzing bij een opdracht? */
export function findOpdrachtStoryboard(ref: string): { opdracht: Opdracht; theme: OpdrachtTheme; nameKey: string } | null {
  if (!ref.startsWith('opdracht-')) return null;
  for (const opdracht of opdrachten) {
    const theme = opdracht.themes.find((th) => opdrachtStoryboardRef(opdracht.id, th.themeId) === ref);
    if (theme) return { opdracht, theme, nameKey: `${textKey(opdracht.id, theme.themeId)}.title` };
  }
  return null;
}

/**
 * De opdracht waar een leerling aan werkt; null = geen compositieopdracht.
 * Een storyboard is te herkennen aan zijn verwijzing, praatplaat en vrij alleen
 * aan de titel van de leerlingkaart. Heeft de docent die titel veranderd, dan
 * vinden we de opdracht dus niet.
 */
export function findOpdrachtForSession(
  session: Pick<ClassSession, 'assignmentType' | 'assignmentId' | 'card'> | null,
): Opdracht | null {
  if (!session) return null;
  if (session.assignmentType === 'storyboard') {
    return findOpdrachtStoryboard(session.assignmentId ?? '')?.opdracht ?? null;
  }
  const title = session.card?.title;
  if (!title) return null;
  for (const { opdracht, theme, way, lang } of allCards()) {
    if (way === session.assignmentType && opdrachtTitle(opdracht, theme, way, lang) === title) return opdracht;
  }
  return null;
}

// Storyboards worden overal met een i18n-sleutel benoemd: registreer de titels
// en de namen van eigen beelden, zoals het themaregister dat ook doet.
export function textKey(opdrachtId: string, themeId: string): string {
  return `opdrachten.${opdrachtId}.${themeId}`;
}

for (const lang of LANGS) {
  const flat: Record<string, string> = {};
  for (const opdracht of opdrachten) {
    for (const theme of opdracht.themes) {
      const base = textKey(opdracht.id, theme.themeId);
      flat[`${base}.title`] = opdrachtTitle(opdracht, theme, 'storyboard', lang);
      for (const image of theme.images ?? []) flat[`${base}.images.${image.id}`] = pickLang(image.label, lang);
    }
  }
  i18n.addResources(lang, 'translation', flat);
}
