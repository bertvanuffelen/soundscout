/**
 * Schema's van de compositieopdrachten in Lesideeën.
 *
 * Een opdracht is een map `src/opdrachten/<id>/`:
 *  - `opdracht.json` — klein; zit in de bundel. Nodig voor het overzicht én op
 *    het apparaat van de leerling (titel, beeld, leerlingkaart).
 *  - `les.nl.json` + `les.en.json` — de lestekst voor de docent; wordt pas
 *    geladen als de docent de opdracht opent.
 *
 * Een opdracht erbij = een map erbij; code hoeft niet mee. De test naast dit
 * bestand keurt elke map. Handleiding: docs/OPDRACHTEN.md.
 */

import { z } from 'zod';

const text = z.string().trim().min(1);
/** Tekst in beide talen */
const localized = z.strictObject({ nl: text, en: text });
/** Regels van de leerlingkaart; `{naam}` wordt vervangen door `themes[].lines.naam` */
const cardLines = z.array(text.max(200)).min(1).max(5);

export const OPDRACHT_ANGLES = ['contrast', 'vorm', 'ritme', 'lagen', 'klankkleur', 'sfeer'] as const;
export const OPDRACHT_WAYS = ['storyboard', 'praatplaat', 'free', 'template'] as const;

const way = z.strictObject({
  /** Titel die in elk thema gelijk is; zonder dit veld geldt de titel van het thema */
  title: localized.optional(),
  card: z.strictObject({ nl: cardLines, en: cardLines }),
  /** Praatplaat: plekken op de plaat tonen (standaard ja; nee = raad de plek) */
  showSpots: z.boolean().optional(),
});

/**
 * Luisterspiegel: de podiumstap waarin leerlingen terugluisteren en één ding
 * veranderen. Zonder dit veld heeft de opdracht die stap niet.
 */
const mirror = z.strictObject({
  /** Na het luisteren */
  question: localized,
  /** Wat je kunt veranderen */
  choices: z.array(localized).min(2).max(4),
  /** Na het luisteren naar versie 2 */
  after: localized,
});

const theme = z.strictObject({
  themeId: text,
  /** Locatie waarvan het beeld bij de opdracht hoort */
  locationId: text,
  title: localized,
  /** Regels die per thema verschillen, voor `{naam}` in de leerlingkaart */
  lines: z.record(z.string(), localized).default({}),
  /** Geluid-ids uit het thema, per groep; de namen van de groepen staan in les.*.json */
  sounds: z.record(z.string(), z.array(text).min(1)).default({}),
  /** Storyboard met eigen beelden (op volgorde) in plaats van het locatiebeeld */
  images: z.array(z.strictObject({ id: text, url: text.startsWith('/images/'), label: localized })).min(1).optional(),
  /** `builtin_key` van het beginstuk in de database, voor de werkwijze template */
  templateKey: text.optional(),
});

export const opdrachtSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+$/, 'alleen kleine letters en cijfers'),
  /** Volgorde in het overzicht (laag = vooraan) */
  order: z.number(),
  groups: z.array(z.enum(['g12', 'g34', 'g56', 'g78'])).min(1),
  angle: z.enum(OPDRACHT_ANGLES),
  minutes: z.number().int().positive(),
  /** Duur zoals leerlingen hem zien */
  duration: localized,
  /** De werkwijze die we aanraden */
  advice: z.enum(OPDRACHT_WAYS),
  idea: localized,
  themes: z.array(theme).min(1),
  ways: z.partialRecord(z.enum(OPDRACHT_WAYS), way),
  mirror: mirror.optional(),
  /** Voorbeeldtijdlijn, alleen voor de docent */
  example: z.strictObject({
    bars: z.number().int().positive(),
    rows: z.number().int().positive(),
    clips: z.array(z.strictObject({
      row: z.number().int().positive(),
      bar: z.number().int().positive(),
      length: z.number().int().positive(),
      sound: z.number().int().min(1).max(4),
    })),
    silence: z.strictObject({ bar: z.number().int().positive(), length: z.number().int().positive() }).optional(),
  }).optional(),
});

const picratRow = z.strictObject({ replaces: text.optional(), amplifies: text.optional(), transforms: text.optional() });

export const lesSchema = z.strictObject({
  grouping: text,
  goals: z.array(text).min(1),
  subject: z.strictObject({ text, words: z.array(text), background: text }),
  story: text,
  ways: z.partialRecord(z.enum(OPDRACHT_WAYS), z.strictObject({ when: text, how: text })),
  before: z.strictObject({ minutes: z.number(), title: text, steps: z.array(text).min(1) }),
  make: z.strictObject({
    minutes: z.number(),
    phases: z.array(z.strictObject({ name: text, minutes: z.number(), pupils: text, teacher: text })).min(1),
    /** Naam per groep geluiden uit `themes[].sounds` */
    sounds: z.record(z.string(), text),
    soundsNote: text.optional(),
    easier: text,
    harder: text,
  }),
  example: z.strictObject({ label: text, parts: z.array(z.strictObject({ name: text, bars: z.number() })) }).optional(),
  review: z.strictObject({
    minutes: z.number(),
    steps: z.array(text).min(1),
    rubric: z.array(z.strictObject({ name: text, levels: z.tuple([text, text, text]) })),
  }),
  teacherDoes: z.array(z.strictObject({ when: text, what: text })),
  background: z.strictObject({
    picrat: z.strictObject({ creative: picratRow.optional(), interactive: picratRow.optional(), passive: picratRow.optional() }),
    notes: z.array(text),
  }),
});

export type Opdracht = z.infer<typeof opdrachtSchema>;
export type OpdrachtTheme = Opdracht['themes'][number];
export type OpdrachtAngle = Opdracht['angle'];
export type OpdrachtMirror = z.infer<typeof mirror>;
export type OpdrachtLes = z.infer<typeof lesSchema>;
export type LocalizedText = z.infer<typeof localized>;
