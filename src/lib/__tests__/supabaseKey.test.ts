import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { supabaseKeyKind } from '../../../scripts/deployEnvPlugin';
import { publicKeyHeaders } from '../supabaseKey';

const jwt = (role: string) => `eyJhbGciOiJIUzI1NiJ9.${btoa(JSON.stringify({ role })).replace(/=+$/, '')}.handtekening`;
const OLD_KEY = jwt('anon');
const NEW_KEY = 'sb_publishable_test';
const USER_TOKEN = jwt('authenticated');
const URL = 'https://project.supabase.co';

const fetchMock = vi.fn();
/** De headers van de laatste aanroep, zoals ze de browser verlaten */
const lastHeaders = () => {
  const [input, init] = fetchMock.mock.calls.at(-1) as [RequestInfo, RequestInit | undefined];
  return new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
};

async function client(key: string) {
  vi.resetModules();
  vi.stubEnv('VITE_SUPABASE_URL', URL);
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', key);
  return (await import('../supabase')).getSupabase();
}

beforeEach(() => {
  localStorage.clear();
  fetchMock.mockReset().mockImplementation(async () => new Response('[]', { status: 200, headers: { 'Content-Type': 'application/json' } }));
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe('Supabase-client met de oude en de nieuwe sleutel', () => {
  const calls = {
    'klascode (rpc)': (c: Awaited<ReturnType<typeof client>>) => c.rpc('get_active_assignment', { p_class_code: '1234' }),
    'tabel': (c: Awaited<ReturnType<typeof client>>) => c.from('classes').select('id'),
    'inloggen': (c: Awaited<ReturnType<typeof client>>) => c.auth.signInWithPassword({ email: 'a@b.nl', password: 'x' }),
    'opslag': (c: Awaited<ReturnType<typeof client>>) => c.storage.from('themes').list(),
  };

  it.each(Object.entries(calls))('%s: nieuwe sleutel alleen in apikey', async (_name, call) => {
    await call(await client(NEW_KEY));
    expect(lastHeaders().get('apikey')).toBe(NEW_KEY);
    expect(lastHeaders().get('Authorization')).toBeNull();
  });

  it.each(Object.entries(calls))('%s: oude sleutel zoals altijd', async (_name, call) => {
    await call(await client(OLD_KEY));
    expect(lastHeaders().get('apikey')).toBe(OLD_KEY);
    expect(lastHeaders().get('Authorization')).toBe(`Bearer ${OLD_KEY}`);
  });

  it('een ingelogde docent blijft ingelogd na de wissel van sleutel', async () => {
    localStorage.setItem('sb-project-auth-token', JSON.stringify({
      access_token: USER_TOKEN, refresh_token: 'r', token_type: 'bearer', expires_in: 3600,
      expires_at: Math.floor(Date.now() / 1000) + 3600, user: { id: 'docent' },
    }));
    await (await client(NEW_KEY)).from('classes').select('id');
    expect(lastHeaders().get('apikey')).toBe(NEW_KEY);
    expect(lastHeaders().get('Authorization')).toBe(`Bearer ${USER_TOKEN}`);
  });
});

describe('eigen aanroepen zonder client', () => {
  it('oude sleutel ook als Bearer, nieuwe niet', () => {
    expect(publicKeyHeaders(OLD_KEY)).toEqual({ apikey: OLD_KEY, Authorization: `Bearer ${OLD_KEY}` });
    expect(publicKeyHeaders(NEW_KEY)).toEqual({ apikey: NEW_KEY });
  });
});

describe('controle bij het bouwen', () => {
  it('herkent elke soort, en een geheime sleutel altijd', () => {
    expect(supabaseKeyKind(NEW_KEY)).toBe('new');
    expect(supabaseKeyKind(OLD_KEY)).toBe('legacy');
    expect(supabaseKeyKind('sb_secret_test')).toBe('secret');
    expect(supabaseKeyKind(jwt('service_role'))).toBe('secret');
    expect(supabaseKeyKind('e2e-anon-key')).toBe('unknown');
    expect(supabaseKeyKind('eyJkapot')).toBe('unknown');
  });
});
