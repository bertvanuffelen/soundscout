// Testsuite migratie 054 (gedeelde links standaard zonder namen) — PGlite-replica
// van productie + 036 t/m 052 + 054, daarna de rollback en opnieuw 054.
// Draaien: npm run test:db. Alle namen zijn verzonnen.
import { readFileSync, readdirSync } from 'node:fs';
import { buildDb } from '../036/harness.mjs';

const R = new URL('../../', import.meta.url).pathname.replace(/\/$/, '');
const sql = (f) => readFileSync(`${R}/${f}`, 'utf8');
const M052 = sql('migrations/052_separate_lessons.sql');
const RB052 = sql('rollbacks/052_separate_lessons_rollback.sql');
const MIG = sql('migrations/054_album_without_names.sql');
const ROLLBACK = sql('rollbacks/054_album_without_names_rollback.sql');
const BEFORE = readdirSync(`${R}/migrations`).filter((f) => /^(03[6-9]|04[0-2]|04[5-9])_.*\.sql$/.test(f)).sort();

const OWNER = 'aaaaaaaa-0000-4000-8000-0000000000a1';
const OTHER = 'bbbbbbbb-0000-4000-8000-0000000000b2';
const CLASS = 'cccccccc-0000-4000-8000-0000000000c3';
const LES = (n) => `dddddddd-0000-4000-8000-00000000000${n}`;

const T = [];
const test = (id, label, fn) => T.push({ id, label, fn });
function check(cond, msg) { if (!cond) throw new Error(msg); }
const refused = async (p) => { try { await p; return false; } catch { return true; } };

async function as(db, who, query) {
  const claims = who === 'anon' ? { role: 'anon' } : { role: 'authenticated', sub: who };
  try {
    const res = await db.exec(`begin; set local role ${claims.role}; set local request.jwt.claims = '${JSON.stringify(claims)}'; ${query}; commit;`);
    return res[res.length - 2]?.rows ?? [];
  } catch (e) {
    try { await db.exec('rollback'); } catch { /* al teruggedraaid */ }
    throw e;
  }
}

// Drie lessen met elk werk van "Fien" en "Joep"; les 1 en 3 zijn vóór 054 al gedeeld (3 is verlopen)
async function freshDb({ migrate = true } = {}) {
  const db = await buildDb();
  await db.exec(`create schema extensions; grant usage on schema extensions to public;
    create function extensions.gen_random_bytes(n int) returns bytea language sql volatile as
    $$ select substr(decode(replace(gen_random_uuid()::text||gen_random_uuid()::text,'-',''),'hex'),1,n) $$;`);
  for (const f of BEFORE) await db.exec(sql(`migrations/${f}`));
  await db.exec(M052);
  await db.exec(`
    insert into auth.users(id,email) values ('${OWNER}','eigenaar@example.test'),('${OTHER}','ander@example.test');
    insert into teachers(id,email,display_name) values ('${OWNER}','eigenaar@example.test','Eigenaar'),('${OTHER}','ander@example.test','Ander') on conflict (id) do nothing;
    insert into classes(id,teacher_id,name,code) values ('${CLASS}','${OWNER}','Testgroep','4827');`);
  for (const n of [1, 2, 3]) {
    await db.exec(`insert into class_assignments(id,class_id,teacher_id,assignment_type,free_theme_id,is_active) values ('${LES(n)}','${CLASS}','${OWNER}','free','thema${n}',false);`);
    for (const who of ['Fien', 'Joep']) {
      await db.exec(`insert into submissions(class_id,student_name,composition_name,composition_data,submitted_at,assignment_type,assignment_ref)
        values ('${CLASS}','${who}','Regen ${n}','{"tracks":[],"samples":[]}',now(),'free','thema${n}')`);
    }
  }
  await share(db, 1); await share(db, 3);
  await db.exec(`update class_assignments set share_expires_at = now() - interval '1 hour' where id='${LES(3)}'`);
  if (migrate) await db.exec(MIG);
  return db;
}
const share = async (db, n, who = OWNER) => (await as(db, who, `select share_class_album('${LES(n)}') v`))[0].v;
const album = async (db, code) => (await as(db, 'anon', `select get_shared_class_album('${code}') v`))[0].v;
const setNames = (db, n, v, who = OWNER) => as(db, who, `update class_assignments set share_show_names=${v} where id='${LES(n)}' returning share_show_names`);
const hasNames = (a) => /Fien|Joep/.test(JSON.stringify(a));
const codeOf = async (db, n) => (await db.query(`select share_code c from class_assignments where id='${LES(n)}'`)).rows[0].c;

test('A1', 'nieuw album: geen enkele naam in het antwoord, titels blijven', async () => {
  const db = await freshDb();
  const a = await album(db, await share(db, 2));
  check(a.submissions.length === 2, 'werk ontbreekt');
  check(!hasNames(a), JSON.stringify(a));
  check(a.show_names === false && a.submissions.every((s) => s.student_name === '' && s.composition_name === 'Regen 2'), JSON.stringify(a));
});
test('A2', 'docent zet namen aan en weer uit; de link blijft gelijk, ook na verlengen', async () => {
  const db = await freshDb();
  const code = await share(db, 2);
  check((await setNames(db, 2, true))[0].share_show_names === true, 'niet opgeslagen');
  check(hasNames(await album(db, code)), 'namen ontbreken');
  check(await share(db, 2) === code && hasNames(await album(db, code)), 'verlengen verandert de keuze');
  await setNames(db, 2, false);
  check(!hasNames(await album(db, code)), 'namen nog zichtbaar');
  check(await share(db, 2) === code && !hasNames(await album(db, code)), 'verlengen zet namen aan');
});
test('A3', 'een album van vóór 054: link blijft werken, namen weg; de docent kan ze weer aanzetten', async () => {
  const db = await freshDb({ migrate: false });
  const code = await codeOf(db, 1);
  check(hasNames(await album(db, code)), 'opzet: vóór 054 horen er namen in te staan');
  await db.exec(MIG);
  const a = await album(db, code);
  check(a.submissions.length === 2 && !hasNames(a), JSON.stringify(a));
  check(await share(db, 1) === code && !hasNames(await album(db, code)), 'verlengen zet namen terug');
  await setNames(db, 1, true);
  check(hasNames(await album(db, code)), 'docent kan namen niet aanzetten');
});
test('A5', 'een verlopen of gewist album begint opnieuw zonder namen', async () => {
  const db = await freshDb();
  check(!hasNames(await album(db, await share(db, 3))), 'verlopen vóór 054: toch namen');
  await setNames(db, 1, true);
  await db.exec(`update class_assignments set share_expires_at = now() - interval '1 hour' where id='${LES(1)}'`);
  check(!hasNames(await album(db, await share(db, 1))), 'verlopen na 054: toch namen');
  // Door de nachtelijke opruiming gewist
  await setNames(db, 1, true);
  await db.exec(`update class_assignments set share_expires_at = now() - interval '1 hour' where id='${LES(1)}'; select cleanup_expired_data();`);
  check(await codeOf(db, 1) === null, 'code niet gewist');
  check(!hasNames(await album(db, await share(db, 1))), 'gewist album: toch namen');
});
test('A4', 'alleen de eigen docent kan de keuze omzetten', async () => {
  const db = await freshDb();
  const code = await share(db, 2);
  for (const who of [OTHER, 'anon']) {
    try { check((await setNames(db, 2, true, who)).length === 0, `${who} kon het`); } catch (e) { check(/permission|policy/.test(e.message), e.message); }
  }
  check(!hasNames(await album(db, code)), 'keuze veranderd');
  check(await refused(share(db, 2, OTHER)), 'ander kon delen');
});
test('A6', '054 nog eens draaien verandert geen keuze', async () => {
  const db = await freshDb();
  const one = await codeOf(db, 1); const two = await share(db, 2);
  await setNames(db, 1, true);
  await db.exec(MIG);
  check(hasNames(await album(db, one)) && !hasNames(await album(db, two)), 'keuze teruggezet');
});
// --- Luisterpagina van een praatplaat ---
const PP = 'eeeeeeee-0000-4000-8000-0000000000e5';
async function boardDb({ migrate = true } = {}) {
  const db = await freshDb({ migrate: false });
  await db.exec(`
    insert into praatplaten(id,class_id,teacher_id,name,theme_id,location_id,image_url) values ('${PP}','${CLASS}','${OWNER}','Fabriek','basis','loc','/x.jpg');
    insert into submissions(class_id,praatplaat_id,student_name,composition_name,composition_data,position_x,position_y,submitted_at)
      values ('${CLASS}','${PP}','Fien','Regen','{"tracks":[],"samples":[]}',0.2,0.7,now());`);
  const code = await shareBoard(db);
  if (migrate) await db.exec(MIG);
  return { db, code };
}
const shareBoard = async (db, who = OWNER) => (await as(db, who, `select share_praatplaat('${PP}') v`))[0].v;
const board = async (db, code) => (await as(db, 'anon', `select get_shared_praatplaat('${code}') v`))[0].v;
const setBoardNames = (db, v, who = OWNER) => as(db, who, `update praatplaten set share_show_names=${v} where id='${PP}' returning share_show_names`);

test('B1', 'al gedeelde praatplaat: link blijft werken, namen weg, titel en plek blijven', async () => {
  const { db, code } = await boardDb({ migrate: false });
  check(hasNames(await board(db, code)), 'opzet: vóór 054 horen er namen in te staan');
  await db.exec(MIG);
  const b = await board(db, code);
  check(!hasNames(b) && b.show_names === false, JSON.stringify(b));
  check(b.submissions.length === 1 && b.submissions[0].student_name === '' && b.submissions[0].composition_name === 'Regen' && b.submissions[0].position_x != null, JSON.stringify(b));
});
test('B2', 'docent zet namen per praatplaat aan; verlengen houdt de keuze, een verlopen link begint zonder', async () => {
  const { db, code } = await boardDb();
  await setBoardNames(db, true);
  check(await shareBoard(db) === code && hasNames(await board(db, code)), 'verlengen verandert de keuze');
  await db.exec(`update praatplaten set share_expires_at = now() - interval '1 hour'`);
  check(!hasNames(await board(db, await shareBoard(db))), 'verlopen: toch namen');
});
test('B3', 'alleen de eigen docent kan de keuze omzetten; het digibord houdt de namen', async () => {
  const { db, code } = await boardDb();
  for (const who of [OTHER, 'anon']) {
    try { check((await setBoardNames(db, true, who)).length === 0, `${who} kon het`); } catch (e) { check(/permission|policy/.test(e.message), e.message); }
  }
  check(!hasNames(await board(db, code)), 'keuze veranderd');
  check(hasNames(await as(db, OWNER, `select student_name from submissions where praatplaat_id='${PP}'`)), 'docent ziet geen namen meer');
});
test('B4', 'terugdraaien: link zonder namen stopt, link met namen blijft', async () => {
  const off = await boardDb();
  await off.db.exec(ROLLBACK);
  check(await refused(board(off.db, off.code)), 'link zonder namen werkt nog');
  check(hasNames(await board(off.db, await shareBoard(off.db))), 'opnieuw delen werkt niet');
  const on = await boardDb();
  await setBoardNames(on.db, true);
  await on.db.exec(ROLLBACK);
  check(hasNames(await board(on.db, on.code)), 'link met namen kapot');
});
test('O1', 'zonder 052 weigert 054, en laat alles staan', async () => {
  const db = await buildDb();
  check(await refused(db.exec(MIG)), '054 draaide zonder 052');
  await db.exec('rollback');
  check((await db.query(`select 1 from information_schema.columns where column_name='share_show_names'`)).rows.length === 0, 'kolom toch gemaakt');
});
test('R1', 'terugdraaien: link zonder namen stopt, link met namen blijft, 054 kan opnieuw', async () => {
  const db = await freshDb();
  const one = await codeOf(db, 1); const two = await share(db, 2);
  await setNames(db, 1, true);
  check(await refused(db.exec(RB052)), '052 terugdraaien kon vóór 054');
  await db.exec('rollback');
  await db.exec(ROLLBACK); await db.exec(ROLLBACK);
  check(await refused(album(db, two)), 'link zonder namen werkt nog');
  check(hasNames(await album(db, one)), 'link met namen kapot');
  check(await share(db, 2) !== two, 'oude link komt terug');
  await db.exec(MIG);
  check(!hasNames(await album(db, one)), 'opnieuw 054: toch namen');
  await setNames(db, 1, true); await db.exec(ROLLBACK); await db.exec(RB052);
  check(hasNames(await album(db, one)), 'na beide rollbacks werkt het album niet');
});

let failed = 0;
for (const { id, label, fn } of T) {
  try { await fn(); console.log(`✅ ${id} ${label}`); }
  catch (e) { failed++; console.log(`❌ ${id} ${label}\n   ${e.message}`); }
}
console.log(`\n${T.length - failed}/${T.length} geslaagd`);
process.exit(failed ? 1 : 0);
