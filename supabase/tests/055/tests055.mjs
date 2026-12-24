// Testsuite migratie 055 (gedeelde links sturen alleen mee wat nodig is) —
// PGlite-replica van productie + 036 t/m 054 + 055, daarna de rollback.
// Draaien: npm run test:db. Alle namen en codes zijn verzonnen.
import { readFileSync, readdirSync } from 'node:fs';
import { buildDb } from '../036/harness.mjs';

const R = new URL('../../', import.meta.url).pathname.replace(/\/$/, '');
const sql = (f) => readFileSync(`${R}/${f}`, 'utf8');
const MIG = sql('migrations/055_shared_links_minimal_data.sql');
const ROLLBACK = sql('rollbacks/055_shared_links_minimal_data_rollback.sql');
const RB054 = sql('rollbacks/054_album_without_names_rollback.sql');
const BEFORE = readdirSync(`${R}/migrations`).filter((f) => /^(03[6-9]|04[0-2]|04[5-9]|052|054)_.*\.sql$/.test(f)).sort();

const OWNER = 'aaaaaaaa-0000-4000-8000-0000000000a1';
const CLASS = 'cccccccc-0000-4000-8000-0000000000c3';
const PP = 'eeeeeeee-0000-4000-8000-0000000000e5';
const LES = 'dddddddd-0000-4000-8000-000000000001';
const CODE = '4827';
const DATA = {
  tracks: [{ id: 't1', clips: [] }], bpm: 120, totalBeats: 128, isLooping: false, samples: [],
  praatplaat: { id: PP, name: 'Fabriek', imageUrl: '/x.jpg', classId: CLASS, classCode: CODE, themeId: 'basis', locationId: 'loc' },
  praatplaatPosition: { x: 0.2, y: 0.7 },
};

const T = [];
const test = (id, label, fn) => T.push({ id, label, fn });
function check(cond, msg) { if (!cond) throw new Error(msg); }
const refused = async (p) => { try { await p; return false; } catch { return true; } };

async function anon(db, query) {
  try {
    const res = await db.exec(`begin; set local role anon; set local request.jwt.claims = '{"role":"anon"}'; ${query}; commit;`);
    return res[res.length - 2]?.rows ?? [];
  } catch (e) {
    try { await db.exec('rollback'); } catch { /* al teruggedraaid */ }
    throw e;
  }
}

async function freshDb({ migrate = true } = {}) {
  const db = await buildDb();
  await db.exec(`create schema extensions; grant usage on schema extensions to public;
    create function extensions.gen_random_bytes(n int) returns bytea language sql volatile as
    $$ select substr(decode(replace(gen_random_uuid()::text||gen_random_uuid()::text,'-',''),'hex'),1,n) $$;`);
  for (const f of BEFORE) await db.exec(sql(`migrations/${f}`));
  await db.exec(`
    insert into auth.users(id,email) values ('${OWNER}','eigenaar@example.test');
    insert into teachers(id,email,display_name) values ('${OWNER}','eigenaar@example.test','Eigenaar') on conflict (id) do nothing;
    insert into classes(id,teacher_id,name,code) values ('${CLASS}','${OWNER}','Testgroep','${CODE}');
    insert into praatplaten(id,class_id,teacher_id,name,theme_id,location_id,image_url,share_code,share_expires_at)
      values ('${PP}','${CLASS}','${OWNER}','Fabriek','basis','loc','/x.jpg','PPSHARE1',now()+interval '1 day');
    insert into class_assignments(id,class_id,teacher_id,assignment_type,praatplaat_id,is_active,share_code,share_expires_at)
      values ('${LES}','${CLASS}','${OWNER}','praatplaat','${PP}',true,'ALBSHAR1',now()+interval '1 day');
    insert into submissions(class_id,praatplaat_id,assignment_id,assignment_type,student_name,composition_name,composition_data,position_x,position_y,submitted_at)
      values ('${CLASS}','${PP}','${PP}','praatplaat','Fien','Regen','${JSON.stringify(DATA)}',0.2,0.7,now());
    insert into submissions(student_name,composition_name,composition_data,share_code,expires_at)
      values ('Joep','Wind','${JSON.stringify(DATA)}','LUISTER1',now()+interval '1 day'),
             ('Joep','Zon','{"tracks":[],"samples":[]}','LUISTER2',now()+interval '1 day');`);
  if (migrate) await db.exec(MIG);
  return db;
}
const album = async (db) => (await anon(db, `select get_shared_class_album('ALBSHAR1') v`))[0].v;
const board = async (db) => (await anon(db, `select get_shared_praatplaat('PPSHARE1') v`))[0].v;
const listen = async (db, code = 'LUISTER1') => (await anon(db, `select * from get_shared_composition('${code}')`))[0];
const internal = (v) => JSON.stringify(v).includes(`"${CODE}"`) || JSON.stringify(v).includes(CLASS);

for (const [id, name, read, data] of [
  ['L1', 'klasalbum', album, (v) => v.submissions[0].composition_data],
  ['L2', 'praatplaat-link', board, (v) => v.submissions[0].composition_data],
  ['L3', 'luisterlink', listen, (v) => v.composition_data],
]) {
  test(id, `${name}: geen klasgegevens, de rest van de soundscape is gelijk`, async () => {
    const db = await freshDb();
    const v = await read(db);
    check(!internal(v), JSON.stringify(v));
    const want = { ...DATA, praatplaat: { ...DATA.praatplaat, classId: '', classCode: '' } };
    const sorted = (o) => JSON.stringify(o, (_, x) => (x && typeof x === 'object' && !Array.isArray(x)
      ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a.localeCompare(b))) : x));
    check(sorted(data(v)) === sorted(want), JSON.stringify(data(v)));
  });
}
test('L4', 'plekken uit: ook dan geen klasgegevens, en geen plek', async () => {
  const db = await freshDb();
  await db.exec(`update class_assignments set show_spots=false`);
  for (const v of [await album(db), await board(db)]) {
    check(!internal(v) && !('praatplaatPosition' in v.submissions[0].composition_data), JSON.stringify(v));
  }
});
test('L5', 'een soundscape zonder praatplaat blijft precies gelijk', async () => {
  const db = await freshDb();
  const d = (await listen(db, 'LUISTER2')).composition_data;
  check(Object.keys(d).sort().join() === 'samples,tracks' && !d.tracks.length && !d.samples.length, JSON.stringify(d));
});
test('L6', 'opgeslagen werk is niet aangeraakt; de hulpfunctie is niet openbaar', async () => {
  const db = await freshDb();
  const rows = (await db.query(`select composition_data->'praatplaat'->>'classCode' c from submissions where composition_name in ('Regen','Wind')`)).rows;
  check(rows.length === 2 && rows.every((r) => r.c === CODE), JSON.stringify(rows));
  check(await refused(anon(db, `select public_composition_data('{}'::jsonb)`)), 'openbaar aan te roepen');
});
test('L7', 'namen in het album blijven weg (054)', async () => {
  const db = await freshDb({ migrate: false });
  await db.exec(`update class_assignments set share_show_names=false`);
  await db.exec(MIG); await db.exec(MIG);
  check(!JSON.stringify(await album(db)).includes('Fien'), 'naam terug');
});
// --- Nummers in een link ---
const WERK = [1, 2, 3].map((n) => `ffffffff-0000-4000-8000-00000000000${n}`);
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
async function numbersDb({ migrate = true } = {}) {
  const db = await freshDb({ migrate: false });
  await db.exec(`delete from submissions; update class_assignments set peer_review_enabled=true;`);
  for (const [i, id] of WERK.entries()) {
    await db.exec(`insert into submissions(id,class_id,praatplaat_id,assignment_id,assignment_type,student_name,composition_name,composition_data,position_x,position_y,submitted_at,created_at,share_code,expires_at)
      values ('${id}','${CLASS}','${PP}','${PP}','praatplaat','Leerling ${i}','Regen ${i}','{"tracks":[],"samples":[]}',0.2,0.7,now(),now()+interval '${i} minutes','NUMMER0${i}',now()+interval '1 day')`);
  }
  if (migrate) await db.exec(MIG);
  return db;
}
const ids = (v) => v.submissions.map((x) => x.id);
const realId = (v) => WERK.some((id) => JSON.stringify(v).includes(id));

test('N1', 'album, praatplaat en luisterlink: geen intern nummer, wel een geldig nummer', async () => {
  const db = await numbersDb();
  const [a, b, l] = [await album(db), await board(db), await listen(db, 'NUMMER00')];
  for (const v of [a, b, l]) check(!realId(v), JSON.stringify(v));
  check([...ids(a), ...ids(b), l.id].every((id) => UUID.test(id)), 'geen uuid');
});
test('N2', 'nummers zijn uniek binnen een link, vast per link en anders in een andere link', async () => {
  const db = await numbersDb();
  const [a, b] = [ids(await album(db)), ids(await board(db))];
  check(new Set([...a, ...b, (await listen(db, 'NUMMER00')).id]).size === 7, 'dubbel nummer');
  check(ids(await album(db)).join() === a.join() && ids(await board(db)).join() === b.join(), 'nummer verandert');
  check((await listen(db, 'NUMMER00')).id === (await listen(db, ' nummer00 ')).id, 'luisterlink hangt af van hoofdletters');
});
test('N3', 'verder is het antwoord gelijk aan dat van 054', async () => {
  const db = await numbersDb({ migrate: false });
  const strip = (v) => JSON.stringify(v, (k, x) => (k === 'view_count' ? undefined : x))
    .replace(/"id":"[0-9a-f-]{36}"/g, '"id":"x"');
  const read = async () => [strip(await album(db)), strip(await board(db)), strip(await listen(db, 'NUMMER00'))].join('|');
  check(realId(await album(db)), 'opzet: vóór 055 hoort het interne nummer erin');
  const before = await read();
  await db.exec(MIG);
  check(await read() === before, 'antwoord verschilt');
});
test('N4', 'een sterrenronde werkt gewoon door', async () => {
  const db = await numbersDb();
  const batch = await anon(db, `select * from get_peer_review_batch('${CODE}','${WERK[0]}',3)`);
  check(batch.length === 2, `klasgenoten: ${batch.length}`);
  const target = Object.values(batch[0]).find((v) => WERK.includes(v));
  await anon(db, `select submit_peer_feedback_v2('${WERK[0]}','${target}','{"k1":3}'::jsonb)`);
  check((await db.query('select 1 from peer_feedback')).rows.length === 1, 'sterren niet bewaard');
});
test('N5', 'een nummer uit een link hoort bij geen enkele inzending', async () => {
  const db = await numbersDb();
  const [from, to] = ids(await album(db));
  check((await db.query(`select 1 from submissions where id in ('${from}','${to}')`)).rows.length === 0, 'nummer bestaat');
  check(await refused(anon(db, `select public_link_id('${WERK[0]}','ALBSHAR1')`)), 'hulpfunctie is openbaar');
});
test('R1', 'zonder 054 weigert 055; terugdraaien kan, in de juiste volgorde', async () => {
  const bare = await buildDb();
  check(await refused(bare.exec(MIG)), '055 draaide zonder 054');
  const db = await freshDb();
  check(await refused(db.exec(RB054)), '054 terugdraaien kon vóór 055');
  await db.exec('rollback');
  await db.exec(ROLLBACK); await db.exec(ROLLBACK);
  for (const read of [album, board, listen]) check(await read(db), 'link kapot na terugdraaien');
  await db.exec(MIG);
  for (const read of [album, board, listen]) check(!internal(await read(db)), 'opnieuw 055 werkt niet');
});

let failed = 0;
for (const { id, label, fn } of T) {
  try { await fn(); console.log(`✅ ${id} ${label}`); }
  catch (e) { failed++; console.log(`❌ ${id} ${label}\n   ${e.message}`); }
}
console.log(`\n${T.length - failed}/${T.length} geslaagd`);
process.exit(failed ? 1 : 0);
