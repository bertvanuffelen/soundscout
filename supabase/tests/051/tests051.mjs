// Testsuite migratie 051 (bewaarcode geeft de opdracht terug) — PGlite-replica
// van productie + 036 + 041 + 051, plus 051 en 052 in beide volgordes. Draaien: npm run test:db.
import { readFileSync, readdirSync } from 'node:fs';
import { buildDb } from '../036/harness.mjs';

const M = (f) => new URL(`../../migrations/${f}`, import.meta.url).pathname;
const MIG = M('051_saved_composition_assignment.sql');
const OWNER = 'aaaaaaaa-0000-4000-8000-0000000000a1';
const CLASS = 'cccccccc-0000-4000-8000-0000000000c3';
const TPL = 'dddddddd-0000-4000-8000-0000000000d4';
const PP = 'eeeeeeee-0000-4000-8000-0000000000e5';

async function load(db, role, code) {
  try {
    const res = await db.exec(`begin; set local role ${role}; select * from load_saved_composition('${code}'); commit;`);
    return { row: res[res.length - 2]?.rows[0] ?? null, error: null };
  } catch (e) {
    try { await db.exec('rollback'); } catch { /* al teruggedraaid */ }
    return { row: null, error: e.message };
  }
}

const db = await buildDb({ migrations: ['036_security_hardening.sql', '041_client_proposed_secret.sql'].map(M) });
await db.exec(`
  insert into auth.users(id,email) values ('${OWNER}','audit-eigenaar@example.test');
  insert into teachers(id,email,display_name) values ('${OWNER}','audit-eigenaar@example.test','Eigenaar') on conflict (id) do nothing;
  insert into classes(id, teacher_id, name, code) values ('${CLASS}','${OWNER}','AUDIT-groep 6','4827');
  insert into templates(id, teacher_id, name, code, composition_data) values ('${TPL}','${OWNER}','AUDIT-Drumbeat','AUDITTPL','{}');
  insert into praatplaten(id, teacher_id, class_id, name, theme_id, location_id, image_url) values ('${PP}','${OWNER}','${CLASS}','AUDIT-Haven','basis','x','/images/x.jpg');
  insert into submissions(class_id, student_name, composition_name, composition_data, save_code, save_secret, last_updated_at, assignment_type, assignment_id, assignment_ref, praatplaat_id) values
    ('${CLASS}','A','Story','{}','STORY1','s',now(),'storyboard',null,'schattenjacht',null),
    ('${CLASS}','A','Tpl','{}','TPLTP1','s',now(),'template','${TPL}',null,null),
    ('${CLASS}','A','Plaat','{}','PLAAT1','s',now(),'praatplaat','${PP}',null,'${PP}'),
    ('${CLASS}','A','Oude plaat','{}','PLAAT0','s',now(),null,null,null,'${PP}'),
    (null,'A','Los','{}','LOSLO1','s',now(),null,null,null,null),
    (null,'A','Verlopen','{}','OUDOU1','s',now()-interval '61 days',null,null,null,null);
`);
const before = (await load(db, 'anon', 'STORY1')).row;
await db.exec(readFileSync(MIG, 'utf8'));
await db.exec(readFileSync(MIG, 'utf8')); // herhaalbaar

const results = [];
const check = (id, label, pass, msg = '') => results.push({ id, label, pass: !!pass, msg });
const pick = ({ row, error }) => (error ? error : row && [row.assignment_type, row.assignment_id, row.assignment_ref, row.assignment_name].join('|'));
const eq = (id, label, got, want) => check(id, label, got === want, got === want ? '' : String(got));

const story = await load(db, 'anon', 'story1');
eq('B1', 'storyboard: soort en ref (anon, kleine letters)', pick(story), 'storyboard||schattenjacht|');
check('B2', 'alle bestaande velden zijn gelijk gebleven', before && story.row && Object.keys(before).every((k) => JSON.stringify(before[k]) === JSON.stringify(story.row[k])));
eq('B3', 'template: id en naam', pick(await load(db, 'anon', 'TPLTP1')), `template|${TPL}||AUDIT-Drumbeat`);
eq('B4', 'praatplaat: id en naam', pick(await load(db, 'authenticated', 'PLAAT1')), `praatplaat|${PP}||AUDIT-Haven`);
eq('B5', 'oud praatplaat-werk zonder assignment_type', pick(await load(db, 'anon', 'PLAAT0')), `praatplaat|${PP}||AUDIT-Haven`);
eq('B6', 'werk zonder klas: geen opdracht', pick(await load(db, 'anon', 'LOSLO1')), '|||');
check('B7', 'verlopen code (61 dagen) geeft niets', (await load(db, 'anon', 'OUDOU1')).row === null);
check('B8', 'geheim en e-mailadres komen niet mee', !('save_secret' in story.row) && story.row.student_email === null);
let limited = null;
for (let i = 0; i < 31 && !limited; i++) limited = (await load(db, 'anon', 'LIMIET')).error;
check('B9', 'limiet van 30 per minuut per code staat nog', /rate/i.test(limited ?? ''), limited ?? 'geen limiet');
const cfg = (await db.query(`select prosecdef, proconfig from pg_proc where proname='load_saved_composition'`)).rows;
check('B10', 'één versie, SECURITY DEFINER met vast search_path', cfg.length === 1 && cfg[0].prosecdef && String(cfg[0].proconfig).includes('search_path=public'), JSON.stringify(cfg));
await db.close();

// --- 051 en 052 raken elkaar niet: elke volgorde geeft dezelfde database ---
const BASE = readdirSync(new URL('../../migrations/', import.meta.url).pathname)
  .filter((f) => /^(03[6-9]|04[0-2]|04[5-9])_.*\.sql$/.test(f)).sort();
const MIG52 = '052_separate_lessons.sql';
async function inOrder(last) {
  const d = await buildDb({ migrations: [...BASE, ...last].map(M) });
  await d.exec(`
    insert into auth.users(id,email) values ('${OWNER}','audit-eigenaar@example.test');
    insert into teachers(id,email,display_name) values ('${OWNER}','audit-eigenaar@example.test','Eigenaar') on conflict (id) do nothing;
    insert into classes(id, teacher_id, name, code) values ('${CLASS}','${OWNER}','AUDIT-groep 6','4827');
    insert into class_assignments(class_id, teacher_id, assignment_type, storyboard_ref, is_active) values ('${CLASS}','${OWNER}','storyboard','schattenjacht',true);
    insert into submissions(class_id, student_name, composition_name, composition_data, save_code, save_secret, last_updated_at, assignment_type, assignment_ref)
      values ('${CLASS}','A','Story','{}','STORY1','s',now(),'storyboard','schattenjacht');`);
  const saved = pick(await load(d, 'anon', 'STORY1'));
  const linked = (await d.query(`select s.class_assignment_id = ca.id as ok from submissions s, class_assignments ca where s.save_code='STORY1'`)).rows[0]?.ok;
  const defs = (await d.query(`select p.oid::regprocedure::text as f, pg_get_functiondef(p.oid) as def, p.proacl::text as acl
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname='public' and p.prokind='f' order by 1`)).rows;
  await d.exec(readFileSync(new URL('../../rollbacks/052_separate_lessons_rollback.sql', import.meta.url), 'utf8'));
  const afterRollback = pick(await load(d, 'anon', 'STORY1'));
  await d.close();
  return { saved, linked, defs: JSON.stringify(defs), afterRollback };
}
const [first51, first52] = await Promise.all([
  inOrder(['051_saved_composition_assignment.sql', MIG52]),
  inOrder([MIG52, '051_saved_composition_assignment.sql']),
]);
for (const [id, label, r] of [['B11', '051 dan 052', first51], ['B12', '052 dan 051', first52]]) {
  check(id, `${label}: bewaarcode geeft de opdracht, werk hangt aan de les`, r.saved === 'storyboard||schattenjacht|' && r.linked === true, `${r.saved} ${r.linked}`);
}
check('B13', 'beide volgordes geven dezelfde functies en rechten', first51.defs === first52.defs);
check('B14', '052 terugdraaien laat 051 heel', [first51, first52].every((r) => r.afterRollback === 'storyboard||schattenjacht|'), first51.afterRollback);

console.log('\n| ID | Controle (051) | Resultaat |\n|---|---|---|');
for (const r of results) console.log(`| ${r.id} | ${r.label} | ${r.pass ? '✅' : '❌'} ${r.msg} |`);
const failed = results.filter((r) => !r.pass).map((r) => r.id);
console.log('\n051 niet groen:', failed.length ? failed.join(', ') : 'geen');
if (failed.length) process.exitCode = 1;
