/**
 * De herkenning werkt alleen als de lijst letterlijk gelijk is aan wat de
 * migraties in de database zetten. Deze test leest daarom de SQL zelf.
 */
import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import i18next, { type TFunction } from 'i18next';
import nl from '../../i18n/locales/nl.json';
import en from '../../i18n/locales/en.json';
import {
  SEED_BULLETS, SEED_CARD_TITLE, SEED_PRAATPLAAT_NAMES,
  localizeCard, localizeDuration, localizePraatplaatName,
} from '../builtinLessonText';

const dir = resolve(__dirname, '../../../supabase/migrations');
const inserts = readdirSync(dir)
  .flatMap((file) => readFileSync(resolve(dir, file), 'utf8').split(/INSERT INTO (?:public\.)?lesson_cards/).slice(1))
  .filter((sql) => /builtin_key/.test(sql.slice(0, 200)));

const seeds = inserts.map((sql) => {
  const values = sql.slice(sql.indexOf('VALUES'));
  const strings = (s: string) => [...s.matchAll(/'((?:[^']|'')*)'/g)].map((m) => m[1].replaceAll("''", "'"));
  const [key, type] = strings(values);
  const bulletsSql = /'bullets',\s*jsonb_build_array\(([\s\S]*?)\n\s*\)/.exec(values)![1];
  const afterCard = values.slice(values.indexOf(bulletsSql) + bulletsSql.length);
  return {
    key, type,
    cardTitle: /'title',\s*'([^']+)'/.exec(values)![1],
    bullets: strings(bulletsSql),
    title: strings(afterCard)[0],
  };
});

let tNl: TFunction;
let tEn: TFunction;
beforeAll(async () => {
  const i18n = i18next.createInstance();
  await i18n.init({ resources: { nl: { translation: nl }, en: { translation: en } }, lng: 'nl', fallbackLng: 'nl' });
  tNl = i18n.getFixedT('nl');
  tEn = i18n.getFixedT('en');
});

describe('ingebouwde lessen in de database worden herkend', () => {
  it('elke geseede les staat in de lijst, met precies dezelfde tekst', () => {
    expect(seeds.length).toBeGreaterThanOrEqual(6);
    for (const seed of seeds) {
      expect(seed.cardTitle, seed.key).toBe(SEED_CARD_TITLE);
      expect(SEED_BULLETS).toContainEqual({ key: seed.key, bullets: seed.bullets });
      if (seed.type === 'praatplaat') expect(SEED_PRAATPLAAT_NAMES[seed.title]).toBe(seed.key);
    }
  });

  it('elke les heeft een titel en vier punten in NL en EN', () => {
    for (const { key } of SEED_BULLETS) {
      for (const locale of [nl, en]) {
        const { card } = locale.lessonCards.builtin[key as keyof typeof nl.lessonCards.builtin];
        expect(card.title, key).toBeTruthy();
        expect(card.bullets, key).toHaveLength(4);
      }
    }
  });
});

describe('localizeCard', () => {
  it('toont elke ingebouwde les in de taal van wie kijkt', () => {
    for (const { key, bullets } of SEED_BULLETS) {
      const stored = { title: SEED_CARD_TITLE, bullets: [...bullets] };
      const builtin = key as keyof typeof nl.lessonCards.builtin;
      expect(localizeCard(tEn, stored)).toEqual(en.lessonCards.builtin[builtin].card);
      expect(localizeCard(tNl, stored)).toEqual(nl.lessonCards.builtin[builtin].card);
    }
  });

  it('laat een eigen of aangepaste kaart van een docent ongemoeid', () => {
    const bullets = [...SEED_BULLETS[0].bullets];
    for (const card of [
      { title: 'Mijn opdracht', bullets },
      { title: SEED_CARD_TITLE, bullets: bullets.slice(0, 3) },
      { title: SEED_CARD_TITLE, bullets: [...bullets.slice(0, 3), 'Klaar? Steek je vinger op.'] },
      { title: '', bullets: [] },
    ]) {
      expect(localizeCard(tEn, card)).toBe(card);
    }
  });
});

describe('naam en tijdsduur', () => {
  it('vertaalt de titel van een ingebouwde praatplaat-les, niet een eigen naam', () => {
    expect(localizePraatplaatName(tEn, 'Kerst: hoe klinkt het huis van de kerstman?')).toBe(en.lessonCards.builtin.kerst.title);
    for (const [name, key] of Object.entries(SEED_PRAATPLAAT_NAMES)) {
      expect(nl.lessonCards.builtin[key as keyof typeof nl.lessonCards.builtin].title).toBe(name);
      expect(localizePraatplaatName(tNl, name)).toBe(name);
    }
    expect(localizePraatplaatName(tEn, 'Onze schoolplaat')).toBe('Onze schoolplaat');
    expect(localizePraatplaatName(tEn, 'constructor')).toBe('constructor');
  });

  it('vertaalt alleen "1 les", in beide richtingen', () => {
    expect(localizeDuration(tEn, '1 les')).toBe('1 lesson');
    expect(localizeDuration(tNl, '1 lesson')).toBe('1 les');
    expect(localizeDuration(tEn, 'tot vrijdag')).toBe('tot vrijdag');
    expect(localizeDuration(tEn, '')).toBe('');
  });
});
