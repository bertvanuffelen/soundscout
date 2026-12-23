// Testsuite migratie 052 (lessen met dezelfde bron gescheiden) — PGlite-replica
// van productie + 036 t/m 049 + 052, en daarna de rollback en opnieuw 052.
// Draaien: npm run test:db. Zie ../036/README.md voor wat de replica nabootst.
import { readFileSync, readdirSync } from 'node:fs';
import { buildDb } from '../036/harness.mjs';

const R = new URL('../../', import.meta.url).pathname.replace(/\/$/, '');
const sql = (f) => readFileSync(`${R}/${f}`, 'utf8');
const MIG = sql('migrations/052_separate_lessons.sql');
const ROLLBACK = sql('rollbacks/052_separate_lessons_rollback.sql');
const BEFORE = readdirSync(`${R}/migrations`).filter((f) => /^(03[6-9]|04[0-2]|04[5-9])_.*\.sql$/.test(f)).sort();

const OWNER = 'aaaaaaaa-0000-4000-8000-0000000000a1';
const OTHER = 'bbbbbbbb-0000-4000-8000-0000000000b2';
const CLASS = 'cccccccc-0000-4000-8000-0000000000c3';
const TPL = 'eeeeeeee-0000-4000-8000-0000000000e5';
const lit = (v) => (v === null || v === undefined ? 'NULL' : `'${String(v).replace(/'/g, "''")}'`);

const T = [];
const test = (id, label, fn) => T.push({ id, label, fn });
function check(cond, msg) { if (!cond) throw new Error(msg); }

async function as(db, who, query) {
  const claims = who === 'anon' ? { role: 'anon' } : { role: 'authenticated', sub: who };
  try {
    const res = await db.exec(`begin; set local role ${claims.role}; set local request.jwt.claims = ${lit(JSON.stringify(claims))}; ${query}; commit;`);
    return res[res.length - 2]?.rows ?? [];
  } catch (e) {
    try { await db.exec('rollback'); } catch { /* al teruggedraaid */ }
    throw e;
  }
}
const refused = async (p) => { try { await p; return false; } catch { return true; } };

// --- Eén klas met per soort twee leskaarten op dezelfde bron ---
const SOURCES = {
  praatplaat: { cols: 'praatplaat_ref, pp_theme_id, pp_location_id, pp_image_url', vals: `'x','basis','loc','/x.jpg'`, own: `activate_praatplaat_from_catalog(p_class_id=>'${CLASS}', p_name=>'Zelf', p_theme_id=>'basis', p_location_id=>'loc', p_image_url=>'/x.jpg', p_card_id=>null` },
  storyboard: { cols: 'storyboard_ref', vals: `'verhaal'`, own: `activate_assignment(p_class_id=>'${CLASS}', p_storyboard_ref=>'verhaal', p_card_id=>null` },
  free: { cols: 'free_theme_id', vals: `'basis'`, own: `activate_assignment(p_class_id=>'${CLASS}', p_free_theme_id=>'basis', p_card_id=>null` },
  template: { cols: 'template_id', vals: `'${TPL}'`, own: `activate_assignment(p_class_id=>'${CLASS}', p_template_id=>'${TPL}', p_card_id=>null` },
};
const TYPES = Object.keys(SOURCES);
const cardId = (type, n) => `dddddddd-000${n}-4000-8000-00000000000${TYPES.indexOf(type)}`;

async function freshDb({ migrate = true } = {}) {
  const db = await buildDb();
  // pgcrypto zit niet in PGlite: nabootsen voor generate_save_secret (041)
  await db.exec(`create schema extensions; grant usage on schema extensions to public;
    create function extensions.gen_random_bytes(n int) returns bytea language sql volatile as
    $$ select substr(decode(replace(gen_random_uuid()::text||gen_random_uuid()::text,'-',''),'hex'),1,n) $$;`);
  for (const f of BEFORE) await db.exec(sql(`migrations/${f}`));
  await db.exec(`
    insert into auth.users(id,email) values ('${OWNER}','audit-eigenaar@example.test'),('${OTHER}','audit-ander@example.test');
    insert into teachers(id,email,display_name) values ('${OWNER}','audit-eigenaar@example.test','Eigenaar'),('${OTHER}','audit-ander@example.test','Ander') on conflict (id) do nothing;
    insert into classes(id,teacher_id,name,code) values ('${CLASS}','${OWNER}','AUDIT-groep 6','4827');
    insert into templates(id,teacher_id,name,composition_data,code) values ('${TPL}','${OWNER}','AUDIT-template','{}','AUDITTPL');`);
  for (const type of TYPES) for (const n of [1, 2]) {
    await db.exec(`insert into lesson_cards(id, teacher_id, assignment_type, title, duration_label, card_inline, ${SOURCES[type].cols})
      values ('${cardId(type, n)}','${OWNER}','${type}','${type} ${n}','${n} lessen','{"title":"${type} ${n}","bullets":["stap ${n}"]}',${SOURCES[type].vals})`);
  }
  if (migrate) await db.exec(MIG);
  return db;
}

const activate = async (db, type, n, isNew) => (await as(db, OWNER, `select activate_lesson_card('${cardId(type, n)}','${CLASS}'${isNew ? ', p_new_lesson=>true' : ''}) v`))[0].v;
const compose = async (db, type, isNew) => (await as(db, OWNER, `select ${SOURCES[type].own}${isNew ? ', p_new_lesson=>true' : ''}) v`))[0].v;
const current = async (db) => (await as(db, 'anon', `select * from get_active_assignment('4827')`))[0];
async function submit(db, name, a, { lessonId = true, id = null, secret = null } = {}) {
  const p = a.payload;
  const data = { tracks: [], ...(lessonId === true ? { lessonId: p.lesson_id } : lessonId ? { lessonId } : {}) };
  const uuid = p.praatplaat_id ?? p.template_id;
  const ref = p.storyboard_ref ?? p.free_theme_id;
  return (await as(db, 'anon', `select * from submit_or_update_composition_v2(p_class_code=>'4827', p_student_name=>${lit(name)},
    p_composition_name=>'Soundscape', p_composition_data=>${lit(JSON.stringify(data))}::jsonb, p_client_id=>${id ? lit(id) : 'gen_random_uuid()'},
    p_assignment_type=>${lit(a.assignment_type)}, p_assignment_id=>${lit(uuid)}, p_assignment_ref=>${lit(ref)}, p_save_secret=>${lit(secret)})`))[0];
}
const names = async (db, row) => (await db.query(`select student_name n from submissions where class_assignment_id='${row}' order by 1`)).rows.map((r) => r.n).join(',');
const share = async (db, row) => { await as(db, OWNER, `select * from share_class_album('${row}')`); return (await db.query(`select share_code c from class_assignments where id='${row}'`)).rows[0].c; };
const album = async (db, code) => (await as(db, 'anon', `select get_shared_class_album('${code}') v`))[0].v.submissions.map((s) => s.student_name).sort().join(',');
const previous = async (db, args) => (await as(db, OWNER, `select * from get_previous_lesson(p_class_id=>'${CLASS}', ${args})`))[0] ?? null;

// Compositieopdrachten (src/opdrachten): zelfde functies, met een eigen kenmerk en
// een leerlingkaart die de app als docent aanmaakt (ensureDerivedCard).
test('C1', 'compositieopdracht: eigen les naast een zelf samengestelde met dezelfde bron, hervat op kenmerk', async () => {
  const db = await freshDb();
  const key = 'op:stilte:basis:free';
  const card = (await as(db, OWNER, `insert into assignment_cards(teacher_id, title, bullets, is_derived)
    values ('${OWNER}', 'De stilte', '["Kies vier geluiden."]', true) returning id`))[0].id;
  const own = await compose(db, 'free'); await submit(db, 'Een', await current(db));
  const start = async (extra = '') => (await as(db, OWNER,
    `select activate_assignment(p_class_id=>'${CLASS}', p_free_theme_id=>'basis', p_card_id=>'${card}', p_lesson_key=>'${key}'${extra}) v`))[0].v;
  const les = await start(); const a = await current(db);
  check(les !== own, 'deelt de rij van de eigen les');
  check(a.card.title === 'De stilte', JSON.stringify(a.card));
  await submit(db, 'Twee', a);
  check(await names(db, own) === 'Een' && await names(db, les) === 'Twee', 'werk door elkaar');
  const found = await as(db, OWNER, `select ca.id, (select count(*) from submissions s where s.class_assignment_id = ca.id and s.submitted_at is not null) n
    from class_assignments ca where ca.class_id='${CLASS}' and ca.lesson_key='${key}'`);
  check(found.length === 1 && found[0].id === les && Number(found[0].n) === 1, JSON.stringify(found));
  check((await as(db, OTHER, `select id from class_assignments where lesson_key='${key}'`)).length === 0, 'ander ziet de les');
  check(await start() === les, 'niet hervat');
  check(await start(', p_new_lesson=>true') !== les, 'nieuwe les hergebruikt de rij');
});

for (const type of TYPES) {
  test(`L-${type}`, `${type}: twee lessen met dezelfde bron blijven gescheiden`, async () => {
    const db = await freshDb();
    const l1 = await activate(db, type, 1); const a1 = await current(db);
    await submit(db, 'Een', a1);
    const code = await share(db, l1);
    const l2 = await activate(db, type, 2); const a2 = await current(db);
    check(l1 !== l2, 'zelfde rij');
    const two = await submit(db, 'Twee', a2);
    await submit(db, 'Laat', a1); // tabblad van les 1 stond nog open
    check(await names(db, l1) === 'Een,Laat', `les 1: ${await names(db, l1)}`);
    check(await names(db, l2) === 'Twee', `les 2: ${await names(db, l2)}`);
    check(await album(db, code) === 'Een,Laat', `album: ${await album(db, code)}`);
    const rows = (await db.query(`select ca.duration_label d, ac.title t from class_assignments ca join assignment_cards ac on ac.id=ca.card_id order by d`)).rows;
    check(rows[0].d === '1 lessen' && rows[0].t === `${type} 1` && rows[1].t === `${type} 2`, JSON.stringify(rows));
    await as(db, OWNER, `select set_assignment_peer_review('${l2}', true, null, null)`);
    await submit(db, 'Drie', a2);
    const peers = await as(db, 'anon', `select s.student_name n from get_peer_review_batch('4827','${two.submission_id}',3) b join lateral (select 'x' student_name) s on true`);
    check(peers.length === 1, `klasgenoten: ${peers.length}`);
    check(await activate(db, type, 1) === l1, 'les 1 niet hervat');
  });
  test(`N-${type}`, `${type}: zelf samenstellen hervat, "nieuwe les" begint schoon, en het voorstel klopt`, async () => {
    const db = await freshDb();
    const arg = { praatplaat: `p_image_url=>'/x.jpg'`, storyboard: `p_storyboard_ref=>'verhaal'`, free: `p_free_theme_id=>'basis'`, template: `p_template_id=>'${TPL}'` }[type];
    check(await previous(db, arg) === null, 'voorstel zonder eerdere les');
    const o1 = await compose(db, type); await submit(db, 'Een', await current(db));
    const p = await previous(db, arg);
    check(p?.assignment_id === o1 && p.submission_count === 1, JSON.stringify(p));
    check(await previous(db, `p_lesson_card_id=>'${cardId(type, 1)}'`) === null, 'leskaart ziet eigen opdracht als vorige');
    check(await compose(db, type) === o1, 'niet hervat');
    const o2 = await compose(db, type, true);
    check(o2 !== o1, 'nieuwe les hergebruikt de rij');
    await submit(db, 'Twee', await current(db));
    check(await names(db, o1) === 'Een' && await names(db, o2) === 'Twee', 'werk gemengd');
    check((await previous(db, arg)).assignment_id === o2, 'vorige is niet de laatste');
    const n1 = await activate(db, type, 1); const n2 = await activate(db, type, 1, true);
    check(n1 !== n2, 'leskaart: nieuwe les hergebruikt de rij');
    // "Opnieuw gebruiken" pakt precies de gekozen rij
    check((await as(db, OWNER, `select reuse_assignment('${o1}') v`))[0].v === o1, 'reuse verder');
    check((await current(db)).payload.lesson_id === o1, 'reuse niet actief');
    const r = (await as(db, OWNER, `select reuse_assignment('${n1}', true) v`))[0].v;
    const copy = (await db.query(`select a.card_id = b.card_id c, a.duration_label = b.duration_label d, a.lesson_key = b.lesson_key k, a.praatplaat_id is distinct from b.praatplaat_id p, a.share_code from class_assignments a, class_assignments b where a.id='${r}' and b.id='${n1}'`)).rows[0];
    check(copy.c && copy.d && copy.k && (type !== 'praatplaat' || copy.p) && !copy.share_code, JSON.stringify(copy));
  });
  test(`O-${type}`, `${type}: werk en albumlink van vóór 052 blijven; daarna komt er niets vreemds bij`, async () => {
    const db = await freshDb({ migrate: false });
    const l1 = await activate(db, type, 1); const a1 = await current(db);
    check(!('lesson_id' in a1.payload), 'lesson_id vóór 052');
    await submit(db, 'Oud', a1, { lessonId: false });
    const code = await share(db, l1);
    await db.exec(MIG);
    check(await album(db, code) === 'Oud', `album direct na 052: ${await album(db, code)}`);
    // Oude app: zonder lesnummer, oude aanroepvorm
    await submit(db, 'Oudeapp', a1, { lessonId: false });
    check(await names(db, l1) === 'Oud,Oudeapp', await names(db, l1));
    // Dezelfde leskaart herkent zijn rij van vóór 052; een andere niet
    check((await previous(db, `p_lesson_card_id=>'${cardId(type, 1)}'`))?.assignment_id === l1, 'oude rij niet herkend');
    check(await activate(db, type, 1) === l1, 'oude rij niet hervat');
    check(await activate(db, type, 2) !== l1, 'andere les pakt oude rij');
    await submit(db, 'Nieuw', await current(db));
    check(await album(db, code) === 'Oud,Oudeapp', `album: ${await album(db, code)}`);
    await db.exec(MIG); // herhaalbaar
    check(await names(db, l1) === 'Oud,Oudeapp', 'herhalen verandert koppelingen');
  });
}

test('S1', 'het lesnummer staat niet in de bewaarde soundscape, ook niet na bijwerken; bijwerken verhuist niet', async () => {
  const db = await freshDb();
  const l1 = await activate(db, 'free', 1); const a1 = await current(db);
  const s = await submit(db, 'Een', a1);
  await activate(db, 'free', 2); const a2 = await current(db);
  // Via de bewaarcode geopend: de sessie hoort dan bij de les van nu
  await submit(db, 'Een', a2, { id: s.submission_id, secret: s.save_secret });
  const row = (await db.query(`select class_assignment_id c, composition_data d from submissions where id='${s.submission_id}'`)).rows[0];
  check(row.c === l1 && !('lessonId' in row.d), JSON.stringify(row));
});
test('S2', 'een vreemd of onzinnig lesnummer koppelt niet aan die les', async () => {
  const db = await freshDb();
  const l1 = await activate(db, 'free', 1); await activate(db, 'storyboard', 1); const a = await current(db);
  await submit(db, 'Fout', a, { lessonId: l1 });
  await submit(db, 'Onzin', a, { lessonId: "x' or 1=1" });
  check((await db.query(`select count(*)::int n from submissions where class_assignment_id is not null`)).rows[0].n === 0, 'gekoppeld');
});
test('S3', 'rechten: alleen de eigenaar; interne functies zijn dicht', async () => {
  const db = await freshDb();
  const l1 = await activate(db, 'free', 1);
  for (const who of ['anon', OTHER]) {
    for (const q of [`get_previous_lesson('${CLASS}', p_free_theme_id=>'basis')`, `reuse_assignment('${l1}')`, `reuse_assignment('${l1}', true)`,
      `activate_assignment('${CLASS}', p_free_theme_id=>'basis', p_new_lesson=>true)`, `activate_lesson_card('${cardId('free', 1)}','${CLASS}', true)`,
      `find_lesson_row('${CLASS}','free','basis',null,null)`, `next_lesson_time('${CLASS}')`]) {
      check(await refused(as(db, who, `select ${q}`)), `${who === 'anon' ? 'anon' : 'ander'} mag ${q}`);
    }
  }
  check(await refused(as(db, OWNER, `select find_lesson_row('${CLASS}','free','basis',null,null)`)), 'intern bereikbaar');
  check(await refused(as(db, OWNER, `select next_lesson_time('${CLASS}')`)), 'intern tijdstip bereikbaar');
});
test('S4', 'uit de lijst gehaald: werk blijft, maar duikt niet op in een nieuwe les', async () => {
  const db = await freshDb();
  for (const type of ['praatplaat', 'free']) {
    const o1 = await compose(db, type); await submit(db, `Weg-${type}`, await current(db));
    await as(db, OWNER, `select deactivate_class_assignment('${CLASS}')`);
    await as(db, OWNER, `delete from class_assignments where id='${o1}'`);
    const o2 = await compose(db, type);
    check(await names(db, o2) === '', `${type}: oud werk in nieuwe les`);
    check((await db.query(`select 1 from submissions where student_name='Weg-${type}'`)).rows.length === 1, 'werk weg');
    if (type === 'praatplaat') check((await db.query(`select 1 from submissions s join class_assignments ca on ca.praatplaat_id=s.praatplaat_id where ca.id='${o2}'`)).rows.length === 0, 'oud werk op het nieuwe bord');
  }
});
test('S5', 'de laatst klaargezette les is altijd de laatste, ook bij gelijke of vooruitlopende tijdstippen', async () => {
  const db = await freshDb();
  const last = async () => (await db.query(`select id from class_assignments order by activated_at desc limit 1`)).rows[0].id;
  const unique = async () => (await db.query(`select count(*) = count(distinct activated_at) u from class_assignments`)).rows[0].u;
  for (const type of TYPES) {
    // Alles in één transactie: NOW() staat dan stil
    const own = SOURCES[type].own;
    const [ids] = await as(db, OWNER, `select ${own}) a, ${own}, p_new_lesson=>true) b, ${own}, p_new_lesson=>true) c`);
    check(await last() === ids.c && await unique(), `${type}: gelijk tijdstip`);
    // Een andere les met een later tijdstip, zoals na wachten op het slot
    await db.exec(`update class_assignments set activated_at = now() + interval '5 seconds' where id = '${ids.a}'`);
    const steps = {
      nieuw: () => compose(db, type, true),
      leskaart: () => activate(db, type, 1),
      hervat: () => activate(db, type, 1),
      opnieuw: async () => (await as(db, OWNER, `select reuse_assignment('${ids.b}') v`))[0].v,
      'opnieuw als nieuwe les': async () => (await as(db, OWNER, `select reuse_assignment('${ids.b}', true) v`))[0].v,
    };
    for (const [name, step] of Object.entries(steps)) {
      const id = await step();
      check(await last() === id && await unique(), `${type}: ${name} is niet de laatste`);
    }
  }
});
test('R1', 'rollback: oude functies werken weer, koppelingen bewaard, 052 kan opnieuw', async () => {
  const db = await freshDb();
  const l1 = await activate(db, 'free', 1); const a1 = await current(db); await submit(db, 'Een', a1);
  const l2 = await activate(db, 'free', 2); await submit(db, 'Twee', await current(db));
  await db.exec(ROLLBACK);
  await db.exec(ROLLBACK);
  const a = await current(db);
  check(!('lesson_id' in a.payload), 'payload nog nieuw');
  for (const type of TYPES) { await activate(db, type, 1); await compose(db, type); await submit(db, `Tussen-${type}`, await current(db), { lessonId: false }); }
  check((await as(db, 'anon', `select get_shared_class_album('${await share(db, l1)}') v`))[0].v.submissions.length === 3, 'album oude werking');
  check(await refused(as(db, OWNER, `select get_previous_lesson('${CLASS}', p_free_theme_id=>'basis')`)), 'nieuwe functie bestaat nog');
  await db.exec(MIG);
  check((await names(db, l1)).includes('Een') && !(await names(db, l1)).includes('Twee') && (await names(db, l2)).includes('Twee'), 'koppelingen kwijt');
});

let failed = 0;
for (const { id, label, fn } of T) {
  try { await fn(); console.log(`✅ ${id} ${label}`); }
  catch (e) { failed++; console.log(`❌ ${id} ${label}\n   ${e.message}`); }
}
console.log(`\n${T.length - failed}/${T.length} geslaagd`);
process.exit(failed ? 1 : 0);
