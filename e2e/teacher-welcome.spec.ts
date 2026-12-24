/**
 * De weg naar binnen voor een nieuwe docent, tegen een nep-Supabase.
 * Niet getest: de echte mail, de echte mailtekst en de echte bevestiging.
 */
import { test, expect, type Page } from '@playwright/test';
import { prepare } from './helpers';

const b64url = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');
const now = Math.floor(Date.now() / 1000);
const user = {
  id: 'docent-nieuw', aud: 'authenticated', role: 'authenticated', email: 'nieuw@example.test',
  app_metadata: {}, user_metadata: { display_name: 'Juf Test' }, created_at: '2026-01-01T00:00:00Z',
};
const accessToken = [
  b64url({ alg: 'HS256', typ: 'JWT' }),
  b64url({ sub: user.id, role: 'authenticated', aud: 'authenticated', exp: now + 3600, iat: now }),
  'e2e-signature',
].join('.');
const session = {
  access_token: accessToken, token_type: 'bearer', expires_in: 3600, expires_at: now + 3600, refresh_token: 'r', user,
};

interface Calls { path: string; url: string; body: Record<string, unknown> | null }

async function mockAuth(page: Page, verify: 'ok' | 'expired' = 'ok'): Promise<Calls[]> {
  const calls: Calls[] = [];
  await page.route(/\/__e2e-supabase\//, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname.replace(/^.*\/__e2e-supabase/, '');
    const json = (body: unknown, status = 200) =>
      route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
    if (path.startsWith('/auth/')) calls.push({ path, url: request.url(), body: request.postDataJSON() });
    if (path === '/auth/v1/verify') {
      return verify === 'ok' ? json(session) : json({ code: 'otp_expired', error_code: 'otp_expired', msg: 'Email link is invalid or has expired' }, 403);
    }
    if (path === '/auth/v1/signup') return json(user);
    if (path === '/auth/v1/user') return json(user);
    if (path.startsWith('/auth/')) return json({});
    if (path === '/rest/v1/teachers') return json({ max_classes: 8 });
    return json([]);
  });
  return calls;
}

test.beforeEach(async ({ page }) => { await prepare(page); });

test('nieuwe mail: pas de knop bevestigt, daarna het portaal met het welkom', async ({ page }) => {
  const calls = await mockAuth(page);
  await page.goto('/?screen=confirm-email#token_hash=abc123&type=email');
  const button = page.getByRole('button', { name: 'Bevestig en ga verder' });
  await expect(button).toBeVisible();
  // Een mailscanner die de pagina alleen opent, verbruikt niets
  expect(calls.filter((c) => c.path === '/auth/v1/verify')).toHaveLength(0);
  await button.click();
  await expect(page.getByRole('heading', { name: 'Welkom, Juf Test!' })).toBeVisible();
  expect(calls.find((c) => c.path === '/auth/v1/verify')?.body).toMatchObject({ token_hash: 'abc123', type: 'email' });
  expect(new URL(page.url()).pathname).toBe('/docent');
  expect(page.url()).not.toContain('token_hash');

  await page.getByRole('button', { name: 'Hulp', exact: true }).click();
  await expect(page.getByRole('dialog').getByRole('link', { name: 'hello@soundscout.nl' })).toBeVisible();
});

test('de les van vóór het aanmelden staat na de knop klaar', async ({ page }) => {
  await mockAuth(page);
  await page.goto('/?screen=confirm-email&lesson=drumbeat#token_hash=abc123&type=email');
  await page.getByRole('button', { name: 'Bevestig en ga verder' }).click();
  await expect(page.getByRole('tab', { name: /Lesideeën/ }).or(page.getByRole('button', { name: /Lesideeën/ })).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Welkom, Juf Test!' })).toBeHidden();
});

for (const address of ['/', '/?screen=confirm-email']) {
  test(`al verstuurde link (oude mailtekst) logt in: ${address}`, async ({ page }) => {
    await mockAuth(page);
    await page.goto(`${address}#access_token=${accessToken}&refresh_token=r&expires_in=3600&expires_at=${now + 3600}&token_type=bearer&type=signup`);
    await expect(page.getByRole('heading', { name: 'Welkom, Juf Test!' })).toBeVisible();
    expect(new URL(page.url()).pathname).toBe('/docent');
  });
}

test('verlopen link: uitleg en een nieuwe mail', async ({ page }) => {
  const calls = await mockAuth(page);
  await page.goto('/#error=access_denied&error_code=otp_expired&error_description=expired');
  await expect(page.getByRole('heading', { name: 'Link verlopen' })).toBeVisible();
  await page.getByLabel('Nog niet bevestigd? Vraag een nieuwe mail aan.').fill('nieuw@example.test');
  await page.getByRole('button', { name: 'Bevestigingsmail opnieuw sturen' }).click();
  await expect(page.getByText('Verstuurd!')).toBeVisible();
  expect(calls.find((c) => c.path === '/auth/v1/resend')?.body).toMatchObject({ email: 'nieuw@example.test', type: 'signup' });
  await page.getByRole('button', { name: 'Inloggen', exact: true }).click();
  await expect(page.getByLabel('Wachtwoord')).toBeVisible();
});

test('de knop bij een gebruikte link legt het uit', async ({ page }) => {
  await mockAuth(page, 'expired');
  await page.goto('/?screen=confirm-email#token_hash=oud&type=email');
  await page.getByRole('button', { name: 'Bevestig en ga verder' }).click();
  await expect(page.getByRole('heading', { name: 'Link verlopen' })).toBeVisible();
});

test('aanmelden: "Bijna klaar!" met afzender, opnieuw sturen en inloggen', async ({ page }) => {
  const calls = await mockAuth(page);
  await page.goto('/?screen=teacher&lesson=drumbeat');
  await page.getByRole('button', { name: 'Registreer hier' }).click();
  await expect(page.getByPlaceholder('Minimaal 8 tekens, met letters en cijfers')).toBeVisible();
  await page.getByLabel('Naam', { exact: true }).fill('Juf Test');
  await page.getByLabel('E-mailadres').fill('nieuw@example.test');
  await page.getByLabel('Wachtwoord', { exact: true }).fill('wachtwoord1');
  await page.getByLabel('Bevestig wachtwoord').fill('wachtwoord1');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Account aanmaken' }).click();
  await expect(page.getByRole('heading', { name: 'Bijna klaar!' })).toBeVisible();
  await expect(page.getByText('hello@soundscout.nl')).toBeVisible();
  await expect(page.getByRole('button', { name: /Opnieuw sturen kan over/ })).toBeDisabled();
  const signup = calls.find((c) => c.path === '/auth/v1/signup')!;
  expect(signup.body).toMatchObject({ data: { display_name: 'Juf Test', lang: 'nl' } });
  expect(new URL(signup.url).searchParams.get('redirect_to')).toMatch(/\/\?screen=confirm-email&lesson=drumbeat$/);
});
