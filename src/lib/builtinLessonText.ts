/**
 * builtinLessonText — vaste teksten van de ingebouwde lessen, in de taal van
 * wie kijkt.
 *
 * `activate_lesson_card` kopieert de Nederlandse tekst van een ingebouwde les
 * naar de klas (opdrachtkaart, naam van de praatplaat, tijdsduur). Bij het
 * tonen is daardoor niet meer te zien dat het om een ingebouwde les gaat.
 * Daarom herkennen we de tekst zelf: is die letterlijk gelijk aan de seed, dan
 * komt de tekst uit de app (`lessonCards.builtin.<key>.card`, NL + EN). Zo
 * werken ook lessen die al klaarstonden, zonder migratie. Elke andere tekst is
 * van een docent en blijft precies zoals hij is.
 *
 * Hetzelfde geldt voor de compositieopdrachten (src/opdrachten): hun kaart wordt
 * opgeslagen in de taal van de docent die hem klaarzet.
 *
 * SEED_BULLETS is een kopie van wat er in de database staat en hoort dus NIET
 * mee te veranderen met nieuwe teksten: pas daarvoor de i18n-bestanden aan.
 * Verandert een nieuwe migratie de seed, voeg die versie dan TOE; al
 * klaargezette opdrachten houden de oude. De test naast dit bestand vergelijkt
 * de lijst met de migraties.
 */

import type { TFunction } from 'i18next';
import type { OpdrachtkaartContent } from '../types';
import i18n from '../i18n';
import { localizeOpdrachtCard, localizeOpdrachtDuration, localizeOpdrachtTitle } from '../opdrachten';

/** Titel die alle ingebouwde lessen in de database hebben. */
export const SEED_CARD_TITLE = 'Zo werkt deze opdracht';

/** Punten per ingebouwde les, zoals geseed in migraties 020, 023, 048 en 049. */
export const SEED_BULLETS: ReadonlyArray<{ key: string; bullets: readonly string[] }> = [
  {
    key: 'robotfabriek',
    bullets: [
      'Je kiest straks een plek op de afbeelding.',
      'Verzamel geluiden op de kaart.',
      'Maak muziek die bij jouw plek past.',
      'Klaar? Sla je compositie op.',
    ],
  },
  {
    key: 'verspringen',
    bullets: [
      'Bekijk de scènes van het verhaal.',
      'Verzamel geluiden op de kaart.',
      'Maak muziek die bij elke scène past.',
      'Klaar? Sla je compositie op.',
    ],
  },
  {
    key: 'vrij-basis',
    bullets: [
      'Verzamel geluiden op de kaart.',
      'Experimenteer met de klanken.',
      'Maak je eigen compositie.',
      'Klaar? Sla je compositie op.',
    ],
  },
  {
    key: 'drumbeat',
    bullets: [
      'Je docent heeft alvast een ritme klaargezet.',
      'Luister goed en bouw erop verder.',
      'Sleep geluiden op de tijdlijn.',
      'Klaar? Sla je compositie op.',
    ],
  },
  {
    key: 'sinterklaas',
    bullets: [
      'Kies één plek op de plaat.',
      'Verzamel zes geluiden.',
      'Begin zacht en bouw op.',
      'Lever in. De klas raadt jouw plek.',
    ],
  },
  {
    key: 'kerst',
    bullets: [
      'Kies één kamer op de plaat.',
      'Verzamel zes geluiden.',
      'Begin rustig en bouw op.',
      'Lever in. De klas raadt jouw kamer.',
    ],
  },
];

/**
 * Titels van ingebouwde praatplaat-lessen: `activate_lesson_card` geeft de
 * praatplaat de titel van de les als naam. (Verhaal en vrij hebben geen
 * gekopieerde naam; die komt al vertaald uit de app.)
 */
export const SEED_PRAATPLAAT_NAMES: Readonly<Record<string, string>> = {
  'Robotfabriek': 'robotfabriek',
  'Sinterklaas: hoe klinkt pakjesavond?': 'sinterklaas',
  'Kerst: hoe klinkt het huis van de kerstman?': 'kerst',
};

/** De tijdsduur die ingebouwde lessen meegeven, in beide talen. */
const ONE_LESSON = ['1 les', '1 lesson'];

function sameBullets(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((text, i) => text.trim() === b[i]);
}

/** Opdrachtkaart in de taal van wie kijkt; een eigen kaart van een docent blijft ongewijzigd. */
export function localizeCard(t: TFunction, card: OpdrachtkaartContent): OpdrachtkaartContent {
  if (card.title.trim() !== SEED_CARD_TITLE) return localizeOpdrachtCard(card, i18n.language) ?? card;
  const match = SEED_BULLETS.find((seed) => sameBullets(card.bullets, seed.bullets));
  if (!match) return card;
  const base = `lessonCards.builtin.${match.key}.card`;
  const bullets = t(`${base}.bullets`, { returnObjects: true, defaultValue: card.bullets }) as unknown;
  return {
    title: t(`${base}.title`, { defaultValue: card.title }),
    bullets: Array.isArray(bullets) ? bullets.map(String) : card.bullets,
  };
}

/** Naam van een praatplaat; alleen de titel van een ingebouwde les wordt vertaald. */
export function localizePraatplaatName(t: TFunction, name: string): string {
  const key = Object.hasOwn(SEED_PRAATPLAAT_NAMES, name) ? SEED_PRAATPLAAT_NAMES[name] : null;
  return key
    ? t(`lessonCards.builtin.${key}.title`, { defaultValue: name })
    : localizeOpdrachtTitle(name, i18n.language) ?? name;
}

/** Tijdsduur; alleen "1 les" (van de ingebouwde lessen) wordt vertaald. */
export function localizeDuration(t: TFunction, label: string): string {
  return ONE_LESSON.includes(label.trim())
    ? t('lessonCards.oneLesson')
    : localizeOpdrachtDuration(label, i18n.language) ?? label;
}
