// Testsuite migratie 053 (rem op het hulp- en foutformulier) — PGlite-replica.
// Draaien: npm run test:db
import { buildDb } from '../036/harness.mjs';

const MIG = new URL('../../migrations/053_form_message_limit.sql', import.meta.url).pathname;
const db = await buildDb({ migrations: [MIG, MIG] }); // twee keer: herhaalbaar

async function take(network, role = 'service_role') {
  try {
    const res = await db.exec(`begin; set local role ${role}; select take_form_message_slot('${network}') ok; commit;`);
    return res[res.length - 2].rows[0].ok;
  } catch (e) {
    await db.exec('rollback').catch(() => {});
    return e.message;
  }
}
const reset = () => db.exec('delete from rate_limits');
/** n oude tellingen van verschillende netwerken */
const seed = (n, age) => db.exec(`insert into rate_limits(action, identifier, created_at)
  select 'form_message', 'net:oud' || i, now() - interval '${age}' from generate_series(1, ${n}) i`);

let failed = 0;
function check(label, pass, info = '') {
  if (!pass) failed += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${label}${pass ? '' : `  ${info}`}`);
}

for (const role of ['anon', 'authenticated']) {
  const r = await take('a', role);
  check(`${role} mag de functie niet aanroepen`, /permission denied/.test(String(r)), r);
}

await reset();
const ten = [];
for (let i = 0; i < 10; i += 1) ten.push(await take('school'));
check('10 berichten van één netwerk mogen', ten.every((r) => r === true), ten);
check('het 11e niet', (await take('school')) === false);
check('een ander netwerk nog wel', (await take('thuis')) === true);
await db.exec(`update rate_limits set created_at = now() - interval '11 minutes'`);
check('na 10 minuten mag het weer', (await take('school')) === true);

await reset();
await seed(30, '30 minutes');
check('30 per uur samen is de grens', (await take('nieuw')) === false);

await reset();
await seed(99, '5 hours');
check('het 100e bericht van de dag mag', (await take('nieuw')) === true);
check('het 101e niet', (await take('nieuw2')) === false);

await reset();
await seed(100, '25 hours');
check('gisteren telt niet mee', (await take('nieuw')) === true);

const n = (await db.query('select count(*)::int n from rate_limits')).rows[0].n;
await db.exec(`insert into rate_limits(action, identifier) select 'iets_anders', 'x' from generate_series(1, 200)`);
check('tellingen van andere functies tellen niet mee', (await take('nieuw3')) === true, n);

console.log(failed ? `${failed} gefaald` : 'Alles groen');
process.exit(failed ? 1 : 0);
