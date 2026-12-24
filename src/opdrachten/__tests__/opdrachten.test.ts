/**
 * Keurt elke compositieopdracht in src/opdrachten. Een nieuwe map wordt vanzelf
 * meegenomen; klopt er iets niet, dan zegt de foutmelding in welke opdracht.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import i18n from '../../i18n';
import { findStoryboardById } from '../../data/themes';
import { localizeCard, localizePraatplaatName } from '../../lib/builtinLessonText';
import { getSubmissionShape } from '../../lib/submissionDisplay';
import { lesSchema, opdrachtSchema, type OpdrachtLes } from '../schema';
import {
  findOpdrachtForSession, getOpdracht, loadOpdrachtLes, localizeOpdrachtCard, localizeOpdrachtTitle, opdrachtCard, opdrachten,
  opdrachtLessonKey, opdrachtStoryboardRef, opdrachtTitle, opdrachtWays,
} from '..';

const root = resolve(__dirname, '..');
const publicDir = resolve(__dirname, '../../../public');
const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const folders = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== '__tests__').map((d) => d.name);

interface Manifest { maps: unknown }
const manifest = (themeId: string): Manifest => read(resolve(publicDir, 'themes', themeId, 'manifest.json'));

/** Vorm van een object: sleutels en lijstlengtes, zonder de teksten zelf. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  return typeof value === 'number' ? value : typeof value;
}

/** Alle `id`-waarden ergens in een manifest */
function collectIds(value: unknown, ids = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((v) => collectIds(v, ids));
  else if (value && typeof value === 'object') {
    for (const [key, v] of Object.entries(value)) {
      if (key === 'id' && typeof v === 'string') ids.add(v);
      else collectIds(v, ids);
    }
  }
  return ids;
}

it('elke map staat in het register', () => {
  expect(opdrachten.map((o) => o.id).sort()).toEqual([...folders].sort());
});

describe.each(folders)('opdracht %s', (id) => {
  const opdracht = opdrachtSchema.parse(read(resolve(root, id, 'opdracht.json')));
  const les = {
    nl: lesSchema.parse(read(resolve(root, id, 'les.nl.json'))),
    en: lesSchema.parse(read(resolve(root, id, 'les.en.json'))),
  };

  it('id is de mapnaam en het advies bestaat in elk thema', () => {
    expect(opdracht.id).toBe(id);
    for (const theme of opdracht.themes) expect(opdrachtWays(opdracht, theme)[0]).toBe(opdracht.advice);
  });

  it('Nederlands en Engels hebben dezelfde opbouw', () => {
    // De twee talen mogen een verschillend aantal woorden voor de klas hebben
    const strip = (l: OpdrachtLes) => shape({ ...l, subject: { ...l.subject, words: [] } });
    expect(strip(les.en)).toEqual(strip(les.nl));
  });

  it('elke werkwijze heeft lestekst en de minuten kloppen', () => {
    expect(Object.keys(les.nl.ways).sort()).toEqual(Object.keys(opdracht.ways).sort());
    expect(les.nl.before.minutes + les.nl.make.minutes + les.nl.review.minutes).toBe(opdracht.minutes);
    expect(les.nl.make.phases.reduce((sum, p) => sum + p.minutes, 0)).toBe(les.nl.make.minutes);
  });

  it.each(opdracht.themes)('thema $themeId: locatie, geluiden en beelden bestaan', (theme) => {
    const ids = collectIds(manifest(theme.themeId));
    expect(ids).toContain(theme.locationId);
    for (const [group, sounds] of Object.entries(theme.sounds)) {
      expect(Object.keys(les.nl.make.sounds)).toContain(group);
      for (const sound of sounds) expect(ids).toContain(sound);
    }
    const found = findStoryboardById(opdrachtStoryboardRef(id, theme.themeId));
    expect(found?.themeId).toBe(theme.themeId);
    for (const image of found?.storyboard.images ?? []) expect(existsSync(resolve(publicDir, `.${image.url}`))).toBe(true);
  });

  it('leerlingkaarten zijn compleet en herkenbaar in beide talen', () => {
    for (const theme of opdracht.themes) {
      for (const way of opdrachtWays(opdracht, theme)) {
        const nl = opdrachtCard(opdracht, theme, way, 'nl');
        const en = opdrachtCard(opdracht, theme, way, 'en');
        for (const card of [nl, en]) {
          expect(card.bullets.join(' ')).not.toMatch(/[{}]/);
          expect(card.bullets.length).toBeGreaterThan(0);
        }
        expect(nl.bullets).toHaveLength(en.bullets.length);
        expect(localizeOpdrachtCard(nl, 'en')).toEqual(en);
        expect(localizeOpdrachtCard(en, 'nl')).toEqual(nl);
        expect(localizeOpdrachtTitle(nl.title, 'en')).toBe(en.title);
      }
    }
  });
});

it('elke titel hoort bij één opdracht, in beide talen', () => {
  const owner = new Map<string, string>();
  for (const o of opdrachten) {
    for (const theme of o.themes) {
      for (const way of opdrachtWays(o, theme)) {
        for (const lang of ['nl', 'en']) {
          const title = opdrachtTitle(o, theme, way, lang);
          expect(owner.get(title) ?? o.id).toBe(o.id);
          owner.set(title, o.id);
        }
      }
    }
  }
});

describe('in de rest van de app', () => {
  afterEach(() => i18n.changeLanguage('nl'));
  const stilte = getOpdracht('stilte')!;

  it('titel per thema, behalve waar de werkwijze een eigen titel heeft', () => {
    const [winter, stad] = stilte.themes;
    expect(opdrachtTitle(stilte, winter, 'storyboard', 'nl')).toBe('De stilte voor de sprong');
    expect(opdrachtTitle(stilte, stad, 'storyboard', 'nl')).toBe('De stilte voor de val');
    expect(opdrachtTitle(stilte, winter, 'free', 'nl')).toBe(opdrachtTitle(stilte, stad, 'praatplaat', 'nl'));
  });

  it('het beeld heeft een vertaalde naam en telt als één afbeelding', async () => {
    const ref = opdrachtStoryboardRef('stilte', 'winterspelen');
    const { storyboard } = findStoryboardById(ref)!;
    expect(i18n.t(storyboard.name)).toBe('De stilte voor de sprong');
    await i18n.changeLanguage('en');
    expect(i18n.t(storyboard.name)).toBe('The silence before the jump');
    expect(getSubmissionShape({ assignment_type: 'storyboard', composition_data: { storyboardId: ref } })).toBe('image');
  });

  it('een kaart van een docent blijft zoals hij is', async () => {
    await i18n.changeLanguage('en');
    const own = { title: 'Mijn eigen kaart', bullets: ['Doe iets.'] };
    expect(localizeCard(i18n.t, own)).toEqual(own);
    const card = opdrachtCard(stilte, stilte.themes[0], 'storyboard', 'nl');
    expect(localizeCard(i18n.t, { ...card, bullets: ['Aangepast door de docent.'] }).bullets).toEqual(['Aangepast door de docent.']);
    expect(localizeCard(i18n.t, card).title).toBe('The silence before the jump');
    expect(localizePraatplaatName(i18n.t, 'Mijn plaat')).toBe('Mijn plaat');
  });

  it('de opdracht van een leerling: op verwijzing, of op de titel van de kaart', () => {
    const free = opdrachtCard(stilte, stilte.themes[0], 'free', 'en');
    expect(findOpdrachtForSession({ assignmentType: 'storyboard', assignmentId: 'opdracht-stilte-kerst' })?.id).toBe('stilte');
    expect(findOpdrachtForSession({ assignmentType: 'free', assignmentId: 'winterspelen', card: free })?.id).toBe('stilte');
    expect(findOpdrachtForSession({ assignmentType: 'praatplaat', assignmentId: 'uuid', card: free })?.id).toBe('stilte');
    // Eigen les van een docent, ook met een beeld of thema dat wij ook gebruiken
    expect(findOpdrachtForSession({ assignmentType: 'storyboard', assignmentId: 'verspringen', card: free })).toBeNull();
    expect(findOpdrachtForSession({ assignmentType: 'free', assignmentId: 'winterspelen', card: { title: 'Eigen les', bullets: [] } })).toBeNull();
    expect(findOpdrachtForSession({ assignmentType: 'free', assignmentId: 'winterspelen', card: null })).toBeNull();
    expect(findOpdrachtForSession(null)).toBeNull();
  });

  it('onbekende verwijzingen en kenmerken', async () => {
    expect(findStoryboardById('opdracht-bestaat-niet')).toBeUndefined();
    expect(opdrachtLessonKey({ opdrachtId: 'stilte', themeId: 'kerst', way: 'free' })).toBe('op:stilte:kerst:free');
    expect((await loadOpdrachtLes('stilte', 'fr')).goals).toEqual((await loadOpdrachtLes('stilte', 'nl')).goals);
  });
});
