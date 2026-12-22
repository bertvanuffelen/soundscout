// Lokale nep-server voor het naspelen: de ECHTE databasefuncties (productieschema
// + migraties 036 t/m 049) in PGlite, bereikbaar op /__e2e-supabase. Geen netwerk.
import { readdirSync } from 'node:fs';
import { buildDb } from '../../supabase/tests/036/harness.mjs';

export const OWNER = 'aaaaaaaa-0000-4000-8000-0000000000a1';
export const CLASS = 'cccccccc-0000-4000-8000-0000000000c3';
const M = new URL('../../supabase/migrations/', import.meta.url).pathname;
const lit = (v) => (v === null || v === undefined ? 'NULL' : `'${(typeof v === 'object' ? JSON.stringify(v) : String(v)).replace(/'/g, "''")}'`);

export async function startServer() {
  const db = await buildDb();
  await db.exec(`create schema if not exists extensions; grant usage on schema extensions to public;
    do $$ begin
      if to_regprocedure('extensions.gen_random_bytes(integer)') is null then
        create function extensions.gen_random_bytes(n integer) returns bytea language sql volatile as
          $f$ select substring(decode(string_agg(md5(random()::text||g::text),''),'hex') from 1 for n) from generate_series(1, n/16+1) g $f$;
      end if; end $$;`);
  const skipped = [];
  const { readFileSync } = await import('node:fs');
  for (const f of readdirSync(M).filter((x) => /^0(3[6-9]|4\d)_.*\.sql$/.test(x)).sort()) {
    try { await db.exec(readFileSync(M + f, 'utf8')); } catch (e) { try { await db.exec('rollback'); } catch { /**/ } skipped.push(`${f}: ${e.message}`); }
  }
  await db.exec(`insert into auth.users(id,email) values ('${OWNER}','docent@example.test');
    insert into teachers(id,email,display_name) values ('${OWNER}','docent@example.test','Proefdocent') on conflict (id) do nothing;
    insert into classes(id, teacher_id, name, code) values ('${CLASS}','${OWNER}','PROEF groep 6','4827');`);

  let queue = Promise.resolve();
  const as = (who, sql) => (queue = queue.then(async () => {
    const claims = who === 'anon' ? { role: 'anon' } : { role: 'authenticated', sub: who };
    try {
      const res = await db.exec(`begin; set local role ${who === 'anon' ? 'anon' : 'authenticated'}; set local request.jwt.claims = ${lit(claims)}; ${sql}; commit;`);
      return { rows: res[res.length - 2]?.rows ?? [], error: null };
    } catch (e) { try { await db.exec('rollback'); } catch { /**/ } return { rows: [], error: e.message }; }
  }));
  const activate = async (type, ref) => {
    const r = await as(OWNER, type === 'storyboard'
      ? `select activate_assignment(p_class_id := '${CLASS}', p_storyboard_ref := '${ref}')`
      : `select activate_assignment(p_class_id := '${CLASS}', p_free_theme_id := '${ref}')`);
    if (r.error) throw new Error(r.error);
  };
  const log = [];
  const rpc = async (who, fn, args) => {
    const params = Object.entries(args ?? {}).map(([k, v]) => `${k} := ${lit(v)}`).join(', ');
    const meta = (await as(OWNER, `select proretset, prorettype::regtype::text t from pg_proc where proname = ${lit(fn)} limit 1`)).rows[0];
    const r = await as(who, `select * from public.${fn}(${params})`);
    log.push({ fn, args, error: r.error });
    if (r.error) return { status: 400, body: { message: r.error, code: 'P0001' } };
    if (meta?.proretset) return { status: 200, body: r.rows };
    const row = r.rows[0]; const keys = row ? Object.keys(row) : [];
    return { status: 200, body: keys.length === 1 && keys[0] === fn ? row[fn] : row ?? null };
  };
  const submissions = async () => (await as(OWNER, `select id, composition_name, student_name, assignment_type, assignment_ref, submitted_at, last_updated_at,
    composition_data->>'storyboardId' storyboard, save_code from submissions order by created_at`)).rows;

  const session = () => {
    const b = (v) => Buffer.from(JSON.stringify(v)).toString('base64url'); const now = Math.floor(Date.now() / 1000);
    const user = { id: OWNER, aud: 'authenticated', role: 'authenticated', email: 'docent@example.test', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' };
    return { access_token: `${b({ alg: 'HS256', typ: 'JWT' })}.${b({ sub: OWNER, role: 'authenticated', aud: 'authenticated', exp: now + 3600, iat: now })}.x`, token_type: 'bearer', expires_in: 3600, expires_at: now + 3600, refresh_token: 'r', user };
  };

  const attach = (page) => page.route(/\/__e2e-supabase\//, async (route) => {
    const req = route.request(); const url = new URL(req.url());
    const path = url.pathname.replace(/^.*\/__e2e-supabase/, '');
    const send = (body, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
    const who = (req.headers().authorization ?? '').includes('.x') ? OWNER : 'anon';
    const single = (req.headers().accept ?? '').includes('vnd.pgrst.object');
    if (path === '/auth/v1/token') return send(session());
    if (path === '/auth/v1/user') return send(session().user);
    if (path.startsWith('/auth/')) return send({});
    const fn = path.match(/\/rpc\/([a-z_0-9]+)/)?.[1];
    if (fn) { const r = await rpc(who, fn, req.postDataJSON()); return send(r.body, r.status); }
    if (req.method() !== 'GET') return send([]);
    // Tabellen: alleen wat het docentportaal nodig heeft, met RLS als de docent
    const eq = (k) => url.searchParams.get(k)?.match(/^(?:eq|is)\.(.*)$/)?.[1];
    if (path === '/rest/v1/teachers') return send(single ? { max_classes: 8 } : [{ max_classes: 8 }]);
    if (path === '/rest/v1/classes') { const r = await as(who, `select c.*, (select json_agg(json_build_object('count', n)) from (select count(*) n from submissions s where s.class_id=c.id) x) submissions from classes c`); return send(single ? r.rows[0] : r.rows); }
    if (path === '/rest/v1/submissions') return send((await as(who, 'select * from submissions order by created_at desc')).rows);
    if (path === '/rest/v1/class_assignments') {
      const act = eq('is_active');
      const r = await as(who, `select *, null templates, null praatplaten from class_assignments ${act ? `where is_active = ${act}` : ''} order by activated_at desc`);
      return send(single ? r.rows[0] ?? null : r.rows);
    }
    return send(single ? null : []);
  });
  return { db, skipped, log, as, activate, submissions, attach, close: () => db.close() };
}
