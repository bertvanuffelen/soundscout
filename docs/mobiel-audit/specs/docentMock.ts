/**
 * Nep-Supabase voor de docentschermen van de mobiele audit.
 *
 * Alle verzoeken naar /__e2e-supabase/ worden onderschept (zie
 * playwright.audit.config.ts). Inloggen gaat via het echte formulier; het
 * token-verzoek krijgt een nepsessie terug. Er is geen echte backend, geen
 * echt wachtwoord en alle namen zijn verzonnen.
 *
 * De tabellen zijn een eenvoudige in-memory opslag met de PostgREST-filters
 * die de app gebruikt (eq, in, is, neq). Schrijfacties (POST/PATCH/DELETE)
 * werken op die opslag, zodat de schermen na een actie blijven kloppen.
 */
import type { Page, Route } from '@playwright/test';
import { samples as basisSamples } from '../../../src/data/themes/basis/samples';

export const TEACHER_ID = 'docent-1';
type Row = Record<string, any>;

const b64url = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');

function fakeSession(userId: string) {
  const now = Math.floor(Date.now() / 1000);
  const user = {
    id: userId, aud: 'authenticated', role: 'authenticated', email: 'docent@example.test',
    app_metadata: {}, user_metadata: { name: 'Juf Robin' }, created_at: '2026-01-01T00:00:00Z',
  };
  const accessToken = [
    b64url({ alg: 'HS256', typ: 'JWT' }),
    b64url({ sub: userId, role: 'authenticated', aud: 'authenticated', exp: now + 3600, iat: now }),
    'e2e-signature',
  ].join('.');
  return {
    access_token: accessToken, token_type: 'bearer', expires_in: 3600, expires_at: now + 3600,
    refresh_token: `refresh-${userId}`, user,
  };
}

// --- Verzonnen gegevens ---

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
const days = (n: number) => ago(n * 24 * 60);

function composition(count: number, extra: Row = {}): Row {
  const samples = basisSamples.slice(0, count);
  return {
    bpm: 120,
    totalBeats: 64,
    isLooping: false,
    samples,
    tracks: Array.from({ length: 8 }, (_, i) => ({
      id: `track-${i}`,
      clips: samples[i]
        ? [
            { id: `clip-${i}-a`, sampleId: samples[i].id, startBeat: i * 4, trimStart: 0, trimEnd: Math.min(4, samples[i].duration) },
            { id: `clip-${i}-b`, sampleId: samples[i].id, startBeat: 24 + i * 6, trimStart: 0, trimEnd: Math.min(3, samples[i].duration) },
          ]
        : [],
    })),
    ...extra,
  };
}

const PP_IMAGE = '/images/praatplaten/robotfabriek.jpg';

export interface Db {
  teachers: Row[];
  classes: Row[];
  class_assignments: Row[];
  praatplaten: Row[];
  submissions: Row[];
  templates: Row[];
  assignment_cards: Row[];
  lesson_cards: Row[];
  feedback_cards: Row[];
  peer_feedback: Row[];
  members: Row[];
  [table: string]: Row[];
}

export function seed(opts: { empty?: boolean } = {}): Db {
  if (opts.empty) {
    return {
      teachers: [{ id: TEACHER_ID, max_classes: 8 }], classes: [], class_assignments: [], praatplaten: [],
      submissions: [], templates: [], assignment_cards: [], lesson_cards: builtinLessonCards(), feedback_cards: builtinFeedbackCards(),
      peer_feedback: [], members: [],
    };
  }
  const sub = (id: string, classId: string, name: string, title: string, minutesAgo: number, more: Row = {}): Row => ({
    id, class_id: classId, student_name: name, composition_name: title,
    composition_data: composition(3 + (id.charCodeAt(id.length - 1) % 3), { storyboardId: 'verspringen' }),
    created_at: ago(minutesAgo + 30), last_updated_at: ago(minutesAgo), save_code: `SV${id.toUpperCase().padEnd(4, 'X').slice(0, 4)}`,
    assignment_id: null, assignment_ref: 'verspringen', assignment_type: 'storyboard', praatplaat_id: null,
    submitted_at: ago(minutesAgo), feedback_sticker: null, feedback_level: null, feedback_text: null, feedback_at: null,
    teacher_seen_at: null, position_x: null, position_y: null, member_id: null, share_code: null,
    ...more,
  });
  const ppSub = (id: string, name: string, title: string, x: number, y: number, minutesAgo: number, more: Row = {}): Row =>
    sub(id, 'klas-2', name, title, minutesAgo, {
      assignment_ref: null, assignment_type: 'praatplaat', praatplaat_id: 'pp-2', assignment_id: 'pp-2', position_x: x, position_y: y,
      composition_data: composition(3, { praatplaatPosition: { x, y } }),
      ...more,
    });

  return {
    teachers: [{ id: TEACHER_ID, max_classes: 8 }],
    classes: [
      { id: 'klas-1', name: 'Groep 6A', code: '4821', created_at: days(40), is_active: true, teacher_id: TEACHER_ID },
      { id: 'klas-2', name: 'Groep 7B — muziekles donderdag', code: '3907', created_at: days(25), is_active: true, teacher_id: TEACHER_ID },
      { id: 'klas-3', name: 'Groep 5', code: '1264', created_at: days(2), is_active: true, teacher_id: TEACHER_ID },
    ],
    class_assignments: [
      {
        id: 'ca-1', class_id: 'klas-1', teacher_id: TEACHER_ID, assignment_type: 'storyboard', template_id: null, praatplaat_id: null,
        storyboard_ref: 'verspringen', free_theme_id: null, is_active: true, activated_at: ago(90), duration_label: '2 lessen',
        card_id: 'kaart-1', students_type_title: true, show_spots: true, peer_review_enabled: true, feedback_card_id: 'fc-standaard',
        peer_review_closes_at: null, share_code: null, share_expires_at: null, share_view_count: 0,
      },
      {
        id: 'ca-2', class_id: 'klas-1', teacher_id: TEACHER_ID, assignment_type: 'free', template_id: null, praatplaat_id: null,
        storyboard_ref: null, free_theme_id: 'basis', is_active: false, activated_at: days(14), duration_label: null,
        card_id: null, students_type_title: true, show_spots: true, peer_review_enabled: false, feedback_card_id: null,
        peer_review_closes_at: null, share_code: 'ALBM2345', share_expires_at: new Date(Date.now() + 20 * 864e5).toISOString(), share_view_count: 12,
      },
      {
        id: 'ca-3', class_id: 'klas-1', teacher_id: TEACHER_ID, assignment_type: 'praatplaat', template_id: null, praatplaat_id: 'pp-1',
        storyboard_ref: null, free_theme_id: null, is_active: false, activated_at: days(28), duration_label: null,
        card_id: null, students_type_title: true, show_spots: true, peer_review_enabled: false, feedback_card_id: null,
        peer_review_closes_at: null, share_code: null, share_expires_at: null, share_view_count: 0,
      },
      {
        id: 'ca-4', class_id: 'klas-2', teacher_id: TEACHER_ID, assignment_type: 'praatplaat', template_id: null, praatplaat_id: 'pp-2',
        storyboard_ref: null, free_theme_id: null, is_active: true, activated_at: days(1), duration_label: '1 les',
        card_id: null, students_type_title: true, show_spots: true, peer_review_enabled: false, feedback_card_id: null,
        peer_review_closes_at: null, share_code: null, share_expires_at: null, share_view_count: 0,
      },
    ],
    praatplaten: [
      { id: 'pp-1', class_id: 'klas-1', teacher_id: TEACHER_ID, name: 'Robotfabriek', theme_id: 'basis', location_id: 'pp-robotfabriek', image_url: PP_IMAGE, is_active: false, created_at: days(28), share_code: null, share_expires_at: null, share_view_count: 0 },
      { id: 'pp-2', class_id: 'klas-2', teacher_id: TEACHER_ID, name: 'Robotfabriek', theme_id: 'basis', location_id: 'pp-robotfabriek', image_url: PP_IMAGE, is_active: true, created_at: days(1), share_code: null, share_expires_at: null, share_view_count: 0 },
    ],
    submissions: [
      sub('s1', 'klas-1', 'Robin', 'De grote sprong', 12),
      sub('s2', 'klas-1', 'Sam', 'Aanloop met trommels', 18, { teacher_seen_at: ago(10) }),
      sub('s3', 'klas-1', 'Noor', 'Zandbak-soundscape met een heel lange titel', 25, {
        feedback_sticker: 'rhythm', feedback_level: 3, feedback_text: 'Mooi hoe je het ritme opbouwt naar de sprong toe!', feedback_at: ago(8), teacher_seen_at: ago(9),
      }),
      sub('s4', 'klas-1', 'Mila', 'Sprongetje', 31, {
        feedback_sticker: 'star', feedback_level: 2, feedback_text: null, feedback_at: ago(6), teacher_seen_at: ago(7),
      }),
      sub('s5', 'klas-1', 'Daan', 'Landing!', 40),
      sub('s6', 'klas-1', 'Yara', 'Nog bezig', 5, { submitted_at: null }),
      sub('s7', 'klas-1', 'Finn', 'Versie 2', 3, { submitted_at: null }),
      sub('s8', 'klas-1', 'Lotte', 'Vrij werk', 60 * 24 * 14, { assignment_ref: 'basis', assignment_type: 'free', composition_data: composition(4) }),
      ppSub('p1', 'Robin', 'Lopende band', 0.22, 0.35, 50),
      ppSub('p2', 'Sam', 'Stoomfluit', 0.68, 0.58, 45),
      ppSub('p3', 'Noor', 'Tandwielen', 0.71, 0.61, 38, { teacher_seen_at: ago(20) }),
      ppSub('p4', 'Mila', 'Robotarm', 0.45, 0.78, 20),
    ],
    templates: [
      { id: 'tpl-1', teacher_id: TEACHER_ID, name: 'Drumbeat aanvullen', description: 'Een beat staat klaar; de leerlingen maken er muziek omheen.', code: 'TPLAB234', instructions: 'Voeg minstens drie eigen geluiden toe.', clips_locked: true, lock_options: null, is_active: true, created_at: days(12), composition_data: composition(3) },
      { id: 'tpl-2', teacher_id: TEACHER_ID, name: 'Begin – midden – einde', description: null, code: 'TPLCD567', instructions: null, clips_locked: false, lock_options: null, is_active: true, created_at: days(30), composition_data: composition(2) },
    ],
    assignment_cards: [
      { id: 'kaart-1', teacher_id: TEACHER_ID, title: 'Maak muziek bij de sprong', bullets: ['Bekijk eerst alle drie de plaatjes.', 'Verzamel geluiden die bij de aanloop passen.', 'Laat de spanning groeien tot de sprong.', 'Sluit rustig af bij de landing.'], is_active: true, is_derived: false, created_at: days(10) },
      { id: 'kaart-2', teacher_id: TEACHER_ID, title: 'Hard en zacht', bullets: ['Gebruik minstens één heel zacht geluid.', 'Gebruik minstens één hard geluid.', 'Wissel ze af.'], is_active: true, is_derived: false, created_at: days(20) },
    ],
    lesson_cards: [
      ...builtinLessonCards(),
      {
        id: 'lk-eigen-1', teacher_id: TEACHER_ID, builtin_key: null, assignment_type: 'free', template_id: null, praatplaat_ref: null,
        pp_theme_id: null, pp_location_id: null, pp_image_url: null, storyboard_ref: null, free_theme_id: 'basis', card_id: 'kaart-2',
        card_inline: null, show_spots: null, duration_label: '1 les', title: 'Hard en zacht in de stad', level: 'g56',
        lesson_goal: 'Leerlingen ervaren het verschil tussen hard en zacht en zetten dat bewust in.',
        phases: [{ name: 'Oriëntatie', text: 'Luister samen naar twee voorbeelden.' }, { name: 'Maken', text: 'Leerlingen verzamelen geluiden en bouwen hun soundscape.' }, { name: 'Presenteren', text: 'Bekijk drie soundscapes op het digibord.' }],
        cover_image: null, pdf_url: null, created_at: days(6),
      },
      {
        id: 'lk-eigen-2', teacher_id: TEACHER_ID, builtin_key: null, assignment_type: 'template', template_id: 'tpl-1', praatplaat_ref: null,
        pp_theme_id: null, pp_location_id: null, pp_image_url: null, storyboard_ref: null, free_theme_id: null, card_id: null,
        card_inline: { title: 'Zo werkt het', bullets: ['Luister naar de beat.', 'Voeg je eigen geluiden toe.'] }, show_spots: null, duration_label: null,
        title: 'Beat aanvullen (eigen les)', level: 'g78', lesson_goal: null, phases: [], cover_image: null, pdf_url: null, created_at: days(3),
      },
    ],
    feedback_cards: [
      ...builtinFeedbackCards(),
      { id: 'fc-eigen', teacher_id: TEACHER_ID, builtin_key: null, title: 'Onze klasafspraken', chips: ['Goed geluisterd!', 'Duidelijk begin!', 'Durf!'], created_at: days(5) },
    ],
    peer_feedback: [
      { id: 'pf-1', submission_id: 's1', from_submission_id: 's2', chips: [], ratings: { 'Lekker ritme!': 3, 'Mooie opbouw!': 2, 'Verrassend geluid!': 3, 'Knap gecombineerd!': 2 }, created_at: ago(9) },
      { id: 'pf-2', submission_id: 's1', from_submission_id: 's3', chips: [], ratings: { 'Lekker ritme!': 2, 'Mooie opbouw!': 3, 'Verrassend geluid!': 3, 'Knap gecombineerd!': 3 }, created_at: ago(8) },
      { id: 'pf-3', submission_id: 's2', from_submission_id: 's1', chips: [], ratings: { 'Lekker ritme!': 3, 'Mooie opbouw!': 1, 'Verrassend geluid!': 2, 'Knap gecombineerd!': 2 }, created_at: ago(7) },
      { id: 'pf-4', submission_id: 's3', from_submission_id: 's1', chips: [], ratings: { 'Lekker ritme!': 3, 'Mooie opbouw!': 3, 'Verrassend geluid!': 3, 'Knap gecombineerd!': 3 }, created_at: ago(6) },
      { id: 'pf-5', submission_id: 's3', from_submission_id: 's4', chips: [], ratings: { 'Lekker ritme!': 2, 'Mooie opbouw!': 3, 'Verrassend geluid!': 2, 'Knap gecombineerd!': 3 }, created_at: ago(5) },
      { id: 'pf-6', submission_id: 's4', from_submission_id: 's5', chips: [], ratings: { 'Lekker ritme!': 1, 'Mooie opbouw!': 2, 'Verrassend geluid!': 2, 'Knap gecombineerd!': 1 }, created_at: ago(4) },
    ],
    members: ['Vrolijke Vos', 'Snelle Specht', 'Dappere Das', 'Slimme Uil', 'Stille Egel', 'Blije Bever', 'Zachte Zwaan', 'Stoere Otter'].map((pseudonym, i) => ({
      id: `lid-${i + 1}`, class_id: 'klas-1', member_code: `${'ABCDEFGH'[i]}${'KLMNPQRS'[i]}${'TVWXYZAB'[i]}${1000 + i * 137}`, pseudonym,
      expires_at: new Date(Date.now() + 200 * 864e5).toISOString(), is_active: i !== 6, created_at: days(30),
      last_activity: i < 5 ? ago(10 + i * 7) : null, submission_count: i < 5 ? 1 + (i % 2) : 0,
    })),
  };
}

function builtinFeedbackCards(): Row[] {
  return [
    { id: 'fc-standaard', teacher_id: null, builtin_key: 'standaard', title: 'Standaard complimenten', chips: ['Lekker ritme!', 'Mooie opbouw!', 'Verrassend geluid!', 'Knap gecombineerd!'], created_at: '2026-01-01T00:00:00Z' },
    { id: 'fc-ritme', teacher_id: null, builtin_key: 'ritme-puls', title: 'Ritme & puls', chips: ['Lekker ritme!', 'Strakke puls!', 'Fijne herhaling!', 'Goed getimed!'], created_at: '2026-01-01T00:00:01Z' },
    { id: 'fc-opbouw', teacher_id: null, builtin_key: 'opbouw-vorm', title: 'Opbouw & vorm', chips: ['Spannend begin!', 'Mooie opbouw!', 'Sterk einde!', 'Duidelijke delen!'], created_at: '2026-01-01T00:00:02Z' },
  ];
}

function builtinLessonCards(): Row[] {
  const base = {
    teacher_id: null, template_id: null, praatplaat_ref: null, pp_theme_id: null, pp_location_id: null, pp_image_url: null,
    storyboard_ref: null, free_theme_id: null, card_id: null, show_spots: null, duration_label: null, pdf_url: null, created_at: '2026-01-01T00:00:00Z',
  };
  const inline = (bullets: string[]) => ({ title: 'Zo werkt deze opdracht', bullets });
  return [
    {
      ...base, id: 'lk-robotfabriek', builtin_key: 'robotfabriek', assignment_type: 'praatplaat', praatplaat_ref: 'pp-robotfabriek',
      pp_theme_id: 'basis', pp_location_id: 'pp-robotfabriek', pp_image_url: PP_IMAGE,
      card_inline: inline(['Je kiest straks een plek op de afbeelding.', 'Verzamel geluiden op de kaart.', 'Maak muziek die bij jouw plek past.', 'Klaar? Sla je compositie op.']),
      title: 'Robotfabriek', level: 'Groep 6–7',
      lesson_goal: 'Leerlingen verklanken samen een element uit één beeld en ervaren hoe herhaling, laagopbouw en vorm een sfeer maken.',
      phases: [{ name: 'Oriëntatie', text: 'Bekijk de praatplaat samen op het digibord.' }, { name: 'Maken', text: 'Iedere leerling kiest een plek en maakt er muziek bij.' }, { name: 'Presenteren', text: 'Klik de plekken één voor één aan.' }],
      cover_image: PP_IMAGE,
    },
    {
      ...base, id: 'lk-verspringen', builtin_key: 'verspringen', assignment_type: 'storyboard', storyboard_ref: 'verspringen',
      card_inline: inline(['Bekijk de scènes van het verhaal.', 'Verzamel geluiden op de kaart.', 'Maak muziek die bij elke scène past.', 'Klaar? Sla je compositie op.']),
      title: 'Verspringen', level: 'Groep 5–8',
      lesson_goal: 'Leerlingen maken een soundtrack per scène en ervaren hoe muziek een verhaal in beeld ondersteunt.',
      phases: [], cover_image: '/images/storyboards/verspringen/verspringen-2.jpg',
    },
    {
      ...base, id: 'lk-vrij-basis', builtin_key: 'vrij-basis', assignment_type: 'free', free_theme_id: 'basis',
      card_inline: inline(['Verzamel geluiden op de kaart.', 'Maak je eigen soundscape.', 'Klaar? Sla je compositie op.']),
      title: 'Vrij componeren', level: 'Groep 3–8', lesson_goal: 'Leerlingen verkennen klanken en bouwen vrij een eigen soundscape.',
      phases: [], cover_image: '/images/themes/basis/plattegrond.jpg',
    },
    {
      ...base, id: 'lk-drumbeat', builtin_key: 'drumbeat', assignment_type: 'template', template_id: 'tpl-systeem',
      card_inline: inline(['Luister naar de beat.', 'Voeg je eigen geluiden toe.', 'Klaar? Sla je compositie op.']),
      title: 'Drumbeat', level: 'Groep 5–8', lesson_goal: 'Leerlingen bouwen voort op een bestaande beat.', phases: [], cover_image: null,
    },
  ];
}

// --- PostgREST-achtige afhandeling ---

const RESERVED = new Set(['select', 'order', 'limit', 'offset', 'on_conflict', 'columns']);

function applyFilters(rows: Row[], params: URLSearchParams): Row[] {
  let out = rows;
  for (const [key, raw] of params) {
    if (RESERVED.has(key)) continue;
    const [op, ...rest] = raw.split('.');
    const value = rest.join('.');
    const cast = (row: Row) => (row[key] === null || row[key] === undefined ? null : String(row[key]));
    if (op === 'eq') out = out.filter((r) => cast(r) === value);
    else if (op === 'neq') out = out.filter((r) => cast(r) !== value);
    else if (op === 'in') {
      const list = value.replace(/^\(|\)$/g, '').split(',').map((v) => v.replace(/^"|"$/g, ''));
      out = out.filter((r) => list.includes(cast(r) ?? ''));
    } else if (op === 'is') out = out.filter((r) => (value === 'null' ? r[key] == null : String(r[key]) === value));
    else if (op === 'not') {
      if (value === 'is.null') out = out.filter((r) => r[key] != null);
    }
  }
  const order = params.get('order');
  if (order) {
    const parts = order.split(',').map((p) => p.split('.'));
    out = [...out].sort((a, b) => {
      for (const [col, dir] of parts) {
        const av = a[col] ?? '', bv = b[col] ?? '';
        if (av === bv) continue;
        const cmp = av < bv ? -1 : 1;
        return dir === 'desc' ? -cmp : cmp;
      }
      return 0;
    });
  }
  return out;
}

export interface MockLog { calls: string[]; unknown: string[] }

export async function mockTeacherBackend(page: Page, db: Db): Promise<MockLog> {
  const log: MockLog = { calls: [], unknown: [] };
  let counter = 0;
  const json = (route: Route, body: unknown, status = 200) =>
    route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });

  /** Voeg de joins toe die de app in zijn selects opvraagt. */
  const decorate = (table: string, row: Row): Row => {
    if (table === 'classes') {
      return { ...row, submissions: [{ count: db.submissions.filter((s) => s.class_id === row.id).length }] };
    }
    if (table === 'class_assignments') {
      const tpl = db.templates.find((t) => t.id === row.template_id);
      const pp = db.praatplaten.find((p) => p.id === row.praatplaat_id);
      return {
        ...row,
        templates: tpl ? { name: tpl.name } : null,
        praatplaten: pp ? { name: pp.name, image_url: pp.image_url, theme_id: pp.theme_id } : null,
      };
    }
    return row;
  };

  await page.route(/\/__e2e-supabase\//, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname.replace(/^.*\/__e2e-supabase/, '');
    const method = request.method();
    log.calls.push(`${method} ${path}${url.search ? '?' + decodeURIComponent(url.search.slice(1)).slice(0, 160) : ''}`);

    // --- Auth ---
    if (path === '/auth/v1/token') return json(route, fakeSession(TEACHER_ID));
    if (path === '/auth/v1/user') {
      const hasToken = /^Bearer .+\..+\./.test(request.headers().authorization ?? '');
      return hasToken ? json(route, fakeSession(TEACHER_ID).user) : json(route, { message: 'no session' }, 401);
    }
    if (path === '/auth/v1/logout') return route.fulfill({ status: 204, body: '' });
    if (path === '/auth/v1/signup') return json(route, { user: fakeSession('nieuw').user, session: null });
    if (path === '/auth/v1/recover') return json(route, {});

    // --- RPC's ---
    if (path.startsWith('/rest/v1/rpc/')) {
      const fn = path.split('/').pop() as string;
      let body: Row = {};
      try { body = (request.postDataJSON() as Row) ?? {}; } catch { /* geen body */ }
      switch (fn) {
        case 'generate_class_code': return json(route, String(5000 + (++counter) * 173).slice(0, 4));
        case 'generate_template_code': return json(route, 'TPLNEW99');
        case 'member_codes_version': return json(route, 2);
        case 'is_admin': return json(route, false);
        case 'get_class_members': return json(route, db.members.filter((m) => m.class_id === body.p_class_id));
        case 'generate_class_members': {
          const names: string[] = body.p_pseudonyms ?? [];
          names.forEach((pseudonym, i) => db.members.push({
            id: `lid-n${++counter}`, class_id: body.p_class_id, member_code: `QRS${2000 + counter * 7 + i}`, pseudonym,
            expires_at: new Date(Date.now() + 365 * 864e5).toISOString(), is_active: true, created_at: new Date().toISOString(), last_activity: null, submission_count: 0,
          }));
          return json(route, names.length);
        }
        case 'extend_class_members': case 'set_class_member_active': return json(route, null);
        case 'replace_class_member_code': return json(route, 'NWC4321');
        case 'get_peer_stars_for_class': {
          const ids = new Set(db.submissions.filter((s) => s.class_id === body.p_class_id).map((s) => s.id));
          const totals = new Map<string, number>();
          for (const pf of db.peer_feedback) {
            if (!ids.has(pf.submission_id)) continue;
            const sum = Object.values(pf.ratings as Record<string, number>).reduce((a, b) => a + b, 0);
            totals.set(pf.submission_id, (totals.get(pf.submission_id) ?? 0) + sum);
          }
          return json(route, [...totals].map(([submission_id, total_stars]) => ({ submission_id, total_stars })));
        }
        case 'set_submission_feedback': {
          const s = db.submissions.find((r) => r.id === body.p_submission_id);
          if (s) Object.assign(s, { feedback_sticker: body.p_sticker ?? null, feedback_level: body.p_level ?? null, feedback_text: body.p_text ?? null, feedback_at: new Date().toISOString() });
          return json(route, null);
        }
        case 'mark_submission_seen': {
          const s = db.submissions.find((r) => r.id === body.p_submission_id);
          if (s && !s.teacher_seen_at) s.teacher_seen_at = new Date().toISOString();
          return json(route, null);
        }
        case 'set_assignment_peer_review': {
          const a = db.class_assignments.find((r) => r.id === body.p_assignment_id);
          if (a) Object.assign(a, { peer_review_enabled: !!body.p_enabled, feedback_card_id: body.p_feedback_card_id ?? null });
          return json(route, null);
        }
        case 'activate_assignment': case 'activate_lesson_card': case 'activate_praatplaat_from_catalog': {
          const classId = body.p_class_id;
          db.class_assignments.forEach((a) => { if (a.class_id === classId) a.is_active = false; });
          const id = `ca-n${++counter}`;
          let extra: Row = { assignment_type: 'free', free_theme_id: 'basis' };
          if (fn === 'activate_lesson_card') {
            const card = db.lesson_cards.find((c) => c.id === body.p_lesson_card_id);
            if (card?.assignment_type === 'storyboard') extra = { assignment_type: 'storyboard', storyboard_ref: card.storyboard_ref };
            else if (card?.assignment_type === 'praatplaat') extra = { assignment_type: 'praatplaat', praatplaat_id: 'pp-nieuw' };
            else if (card?.assignment_type === 'template') extra = { assignment_type: 'template', template_id: card.template_id };
            else if (card) extra = { assignment_type: 'free', free_theme_id: card.free_theme_id ?? 'basis' };
          } else if (fn === 'activate_praatplaat_from_catalog') {
            extra = { assignment_type: 'praatplaat', praatplaat_id: 'pp-nieuw' };
          } else if (body.p_template_id) extra = { assignment_type: 'template', template_id: body.p_template_id };
          else if (body.p_praatplaat_id) extra = { assignment_type: 'praatplaat', praatplaat_id: body.p_praatplaat_id };
          else if (body.p_storyboard_ref) extra = { assignment_type: 'storyboard', storyboard_ref: body.p_storyboard_ref };
          else if (body.p_free_theme_id) extra = { assignment_type: 'free', free_theme_id: body.p_free_theme_id };
          if (extra.praatplaat_id === 'pp-nieuw' && !db.praatplaten.some((p) => p.id === 'pp-nieuw')) {
            db.praatplaten.push({ id: 'pp-nieuw', class_id: classId, teacher_id: TEACHER_ID, name: body.p_name ?? 'Robotfabriek', theme_id: body.p_theme_id ?? 'basis', location_id: body.p_location_id ?? 'pp-robotfabriek', image_url: body.p_image_url ?? PP_IMAGE, is_active: true, created_at: new Date().toISOString(), share_code: null, share_expires_at: null, share_view_count: 0 });
          }
          db.class_assignments.push({
            id, class_id: classId, teacher_id: TEACHER_ID, template_id: null, praatplaat_id: null, storyboard_ref: null, free_theme_id: null,
            is_active: true, activated_at: new Date().toISOString(), duration_label: null, card_id: body.p_card_id ?? null, students_type_title: true,
            show_spots: true, peer_review_enabled: false, feedback_card_id: null, peer_review_closes_at: null, share_code: null, share_expires_at: null, share_view_count: 0,
            ...extra,
          });
          return json(route, id);
        }
        case 'deactivate_class_assignment':
          db.class_assignments.forEach((a) => { if (a.class_id === body.p_class_id) a.is_active = false; });
          return json(route, null);
        case 'end_lesson': return json(route, new Date().toISOString());
        case 'get_lesson_state': return json(route, null);
        case 'get_active_assignment': {
          const cls = db.classes.find((c) => c.code === String(body.p_class_code).trim());
          const a = cls && db.class_assignments.find((r) => r.class_id === cls.id && r.is_active);
          if (!cls || !a) return json(route, []);
          const card = db.assignment_cards.find((c) => c.id === a.card_id);
          const pp = db.praatplaten.find((p) => p.id === a.praatplaat_id);
          const tpl = db.templates.find((t) => t.id === a.template_id);
          const payload: Row = { duration_label: a.duration_label, students_type_title: a.students_type_title, show_spots: a.show_spots };
          if (a.assignment_type === 'storyboard') payload.storyboard_ref = a.storyboard_ref;
          if (a.assignment_type === 'free') payload.free_theme_id = a.free_theme_id;
          if (a.assignment_type === 'praatplaat' && pp) Object.assign(payload, { praatplaat_id: pp.id, name: pp.name, image_url: pp.image_url, theme_id: pp.theme_id, location_id: pp.location_id });
          if (a.assignment_type === 'template' && tpl) Object.assign(payload, { template_id: tpl.id, name: tpl.name, description: tpl.description, teacher_name: 'Juf Robin', composition_data: tpl.composition_data, instructions: tpl.instructions, lock_options: tpl.lock_options });
          return json(route, [{
            assignment_type: a.assignment_type, payload, card: card ? { title: card.title, bullets: card.bullets } : null,
            class_id: cls.id, class_name: cls.name, peer_review: { enabled: !!a.peer_review_enabled, card_title: 'Standaard complimenten', chips: ['Lekker ritme!', 'Mooie opbouw!'], closes_at: null },
          }]);
        }
        case 'share_class_album': {
          const a = db.class_assignments.find((r) => r.id === body.p_assignment_id);
          const expires = new Date(Date.now() + 30 * 864e5).toISOString();
          if (a) Object.assign(a, { share_code: a.share_code ?? 'ALBM7KQ2', share_expires_at: expires });
          return json(route, a?.share_code ?? 'ALBM7KQ2');
        }
        case 'share_praatplaat': {
          return json(route, 'PPSH4K7M');
        }
        case 'get_praatplaat_submissions':
          return json(route, db.submissions.filter((s) => s.praatplaat_id === body.p_praatplaat_id));
        case 'get_builtin_lesson_cards': return json(route, db.lesson_cards.filter((c) => c.teacher_id === null));
        default:
          log.unknown.push(`rpc ${fn} ${JSON.stringify(body).slice(0, 120)}`);
          return json(route, []);
      }
    }

    // --- Tabellen ---
    if (path.startsWith('/rest/v1/')) {
      const table = path.replace('/rest/v1/', '');
      const rows = db[table];
      const wantsObject = (request.headers().accept ?? '').includes('vnd.pgrst.object');
      if (!rows) {
        log.unknown.push(`${method} ${table}${url.search}`);
        return wantsObject ? json(route, null) : json(route, []);
      }
      if (method === 'GET' || method === 'HEAD') {
        const found = applyFilters(rows, url.searchParams).map((r) => decorate(table, r));
        if (wantsObject) {
          if (found.length === 0) return json(route, { code: 'PGRST116', message: 'no rows', details: 'The result contains 0 rows', hint: null }, 406);
          return json(route, found[0]);
        }
        return json(route, found);
      }
      if (method === 'POST') {
        const body = request.postDataJSON() as Row | Row[];
        const created = (Array.isArray(body) ? body : [body]).map((b) => {
          const row: Row = { id: `${table}-n${++counter}`, created_at: new Date().toISOString(), is_active: true, is_derived: false, ...b };
          rows.unshift(row);
          return row;
        });
        return json(route, wantsObject ? created[0] : created, 201);
      }
      if (method === 'PATCH') {
        const body = request.postDataJSON() as Row;
        const found = applyFilters(rows, url.searchParams);
        found.forEach((r) => Object.assign(r, body));
        return json(route, wantsObject ? (found[0] ?? null) : found);
      }
      if (method === 'DELETE') {
        const found = new Set(applyFilters(rows, url.searchParams));
        db[table] = rows.filter((r) => !found.has(r));
        return route.fulfill({ status: 204, body: '' });
      }
    }

    log.unknown.push(`${method} ${path}`);
    return json(route, []);
  });
  return log;
}

/** Inloggen via het echte formulier (nepgegevens, nep-backend). */
export async function login(page: Page): Promise<void> {
  await page.getByLabel('E-mailadres').fill('docent@example.test');
  await page.getByLabel('Wachtwoord').fill('e2e-wachtwoord');
  await page.getByRole('button', { name: 'Inloggen', exact: true }).click();
}
