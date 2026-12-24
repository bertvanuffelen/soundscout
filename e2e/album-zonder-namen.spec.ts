/**
 * Klasalbum en luisterpagina zonder namen (migratie 054) — tegen een nep-Supabase.
 *
 * Getest: de keuze bij het delen (nieuw album uit, aanzetten wordt
 * opgeslagen, database zonder de migratie) en hoe het album eruitziet zonder
 * namen, ook als klikbaar bord. Dat de database de namen echt weglaat, wordt
 * getest in supabase/tests/054/. Alle namen zijn verzonnen.
 */
import { test, expect, type Page, type Route } from '@playwright/test';
import { prepare } from './helpers';

const b64url = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');

function fakeSession() {
  const now = Math.floor(Date.now() / 1000);
  const user = {
    id: 'teacher-a', aud: 'authenticated', role: 'authenticated', email: 'docent@example.test',
    app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z',
  };
  const token = [
    b64url({ alg: 'HS256', typ: 'JWT' }),
    b64url({ sub: user.id, role: 'authenticated', aud: 'authenticated', exp: now + 3600, iat: now }),
    'e2e-signature',
  ].join('.');
  return { access_token: token, token_type: 'bearer', expires_in: 3600, expires_at: now + 3600, refresh_token: 'r', user };
}

const NAMES = ['Fien', 'Joep'];

const SOUNDSCAPE = {
  tracks: [{ id: 't1', clips: [{ id: 'c1', sampleId: 'boerderij-lach', startBeat: 0 }] }],
  bpm: 120, totalBeats: 128, isLooping: false,
  samples: [{
    id: 'boerderij-lach', name: 'samples.boerderij-lach', locationId: 'boerderij', duration: 7,
    audioUrl: '/audio/themes/basis/boerderij/robot_lach.mp3', icon: 'Smile', color: '#FFC107',
  }],
};

/** `migrated: false` = database zonder 054: de kolom bestaat niet en namen komen altijd mee. */
async function mockBackend(page: Page, { migrated = true, board = false } = {}): Promise<unknown[]> {
  const updates: unknown[] = [];
  let showNames = false;
  const json = (route: Route, body: unknown, status = 200) =>
    route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
  const lesson = {
    id: 'les-1', class_id: 'k1', teacher_id: 'teacher-a', assignment_type: board ? 'praatplaat' : 'free', template_id: null,
    praatplaat_id: board ? 'pp1' : null, storyboard_ref: null, free_theme_id: board ? null : 'basis', card_id: null, is_active: false, activated_at: '2026-11-26T08:00:00Z',
    duration_label: null, templates: null,
    praatplaten: board ? { id: 'pp1', name: 'Robotfabriek', image_url: '/images/praatplaten/robotfabriek.jpg', theme_id: 'basis', location_id: '' } : null,
  };
  const work = NAMES.map((student, i) => ({
    id: `s${i}`, class_id: 'k1', student_name: student, composition_name: `Regenbui ${i + 1}`,
    composition_data: SOUNDSCAPE,
    created_at: '2026-11-26T09:00:00Z', submitted_at: '2026-11-26T09:00:00Z', assignment_type: board ? 'praatplaat' : 'free',
    assignment_id: board ? 'pp1' : null, assignment_ref: board ? null : 'basis', praatplaat_id: board ? 'pp1' : null, class_assignment_id: 'les-1',
    position_x: board ? 0.3 + i * 0.4 : null, position_y: board ? 0.5 : null,
  }));

  await page.route(/\/__e2e-supabase\//, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname.replace(/^.*\/__e2e-supabase/, '');
    if (path === '/auth/v1/token') return json(route, fakeSession());
    if (path === '/auth/v1/user') return json(route, fakeSession().user);
    if (path === '/rest/v1/rpc/share_class_album') return json(route, 'ABCD2345');
    if (path === '/rest/v1/rpc/get_shared_class_album') {
      return json(route, {
        class_name: 'Testgroep', assignment_type: board ? 'praatplaat' : 'free', assignment_name: board ? 'Robotfabriek' : null,
        image_url: board ? '/images/praatplaten/robotfabriek.jpg' : null, storyboard_ref: null,
        free_theme_id: board ? null : 'basis', show_spots: true, ...(migrated ? { show_names: false } : {}),
        submissions: work.map((s) => ({ ...s, student_name: migrated ? '' : s.student_name })),
      });
    }
    if (path === '/rest/v1/rpc/share_praatplaat') return json(route, 'PPSHARE1');
    if (path === '/rest/v1/rpc/get_shared_praatplaat') {
      return json(route, {
        praatplaat: { id: 'pp1', name: 'Robotfabriek', image_url: '/images/praatplaten/robotfabriek.jpg', theme_id: 'basis', location_id: '' },
        show_spots: true, show_names: false, submissions: work.map((s) => ({ ...s, student_name: '' })),
      });
    }
    if (path.startsWith('/rest/v1/rpc/')) return json(route, []);
    if (path === '/rest/v1/teachers') return json(route, { max_classes: 8 });
    if (path === '/rest/v1/classes') {
      return json(route, [{ id: 'k1', name: 'Testgroep', code: '4827', created_at: '2026-11-01T09:00:00Z', is_active: true, teacher_id: 'teacher-a', submissions: [{ count: 2 }] }]);
    }
    if (path === '/rest/v1/class_assignments' || (path === '/rest/v1/praatplaten' && url.searchParams.get('select') === 'share_show_names')) {
      if ((url.searchParams.get('select') ?? '') === 'share_show_names') {
        if (!migrated) return json(route, { code: '42703', message: 'column class_assignments.share_show_names does not exist' }, 400);
        if (request.method() === 'PATCH') {
          updates.push(request.postDataJSON());
          showNames = (request.postDataJSON() as { share_show_names: boolean }).share_show_names;
        }
        return json(route, { share_show_names: showNames });
      }
      if ((request.headers().accept ?? '').includes('vnd.pgrst.object')) return json(route, null);
      return json(route, url.searchParams.get('is_active') === 'eq.true' ? [] : [lesson]);
    }
    if (path === '/rest/v1/submissions') return json(route, work);
    return json(route, []);
  });
  return updates;
}

async function openShareMenu(page: Page) {
  await page.goto('/docent');
  await page.getByLabel('E-mailadres').fill('docent@example.test');
  await page.getByLabel('Wachtwoord').fill('e2e-wachtwoord');
  await page.getByRole('button', { name: 'Inloggen', exact: true }).click();
  await page.getByRole('button', { name: /Open klas/ }).first().click();
  await page.getByRole('tab', { name: /Terugkijken/ }).or(page.getByRole('button', { name: /Terugkijken/ })).first().click();
  await page.getByRole('button', { name: 'Meer acties' }).first().click();
  await page.getByText('Delen met ouders (link)').click();
}

async function openShare(page: Page) {
  await openShareMenu(page);
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('ABCD2345', { exact: true })).toBeVisible();
  return dialog;
}

for (const [label, size] of [['laptop', { width: 1366, height: 768 }], ['telefoon', { width: 390, height: 844 }]] as const) {
  test(`delen op ${label}: namen staan uit; aanzetten wordt opgeslagen`, async ({ page }, info) => {
    await page.setViewportSize(size);
    await prepare(page);
    const updates = await mockBackend(page);
    const dialog = await openShare(page);
    const toggle = dialog.getByRole('switch', { name: 'Namen van leerlingen tonen' });
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await page.screenshot({ path: info.outputPath('delen.png') });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(updates).toEqual([{ share_show_names: true }]);
  });

  test(`album zonder namen op ${label}: alleen titels`, async ({ page }, info) => {
    await page.setViewportSize(size);
    await prepare(page);
    await mockBackend(page);
    await page.goto('/?album=ABCD2345');
    await page.getByRole('button', { name: 'Open het album' }).click();
    await expect(page.getByText('Regenbui 1').first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Afspelen' }).first()).toBeEnabled();
    await page.screenshot({ path: info.outputPath('album.png') });
    for (const name of NAMES) await expect(page.getByText(name)).toHaveCount(0);
    await expect(page.getByText(/— door/)).toHaveCount(0);
  });
}

test('database zonder de migratie: delen werkt, met de melding dat namen erbij staan', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await prepare(page);
  await mockBackend(page, { migrated: false });
  const dialog = await openShare(page);
  await expect(dialog.getByText(/Delen zonder namen kan nu nog niet/)).toBeVisible();
  await expect(dialog.getByRole('switch')).toHaveCount(0);
});

test('bord zonder namen: een plek heet naar de titel', async ({ page }, info) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await prepare(page);
  await mockBackend(page, { board: true });
  await page.goto('/?album=ABCD2345');
  await page.getByRole('button', { name: 'Open het album' }).click();
  const spot = page.locator('button[aria-label="Regenbui 2"]');
  await expect(spot).toBeVisible();
  await spot.hover();
  await expect(spot.locator('..').getByText('Regenbui 2')).toBeVisible();
  await page.screenshot({ path: info.outputPath('bord.png') });
});

for (const [label, size] of [['laptop', { width: 1366, height: 768 }], ['telefoon', { width: 390, height: 844 }]] as const) {
  test(`luisterpagina van een praatplaat delen op ${label}: namen staan uit; aanzetten wordt opgeslagen`, async ({ page }, info) => {
    await page.setViewportSize(size);
    await prepare(page);
    const updates = await mockBackend(page, { board: true });
    await openShareMenu(page);
    await page.getByRole('dialog').getByText('Het bord', { exact: true }).click();
    await page.getByRole('button', { name: 'Maak luisterpagina aan' }).click();
    const toggle = page.getByRole('switch', { name: 'Namen van leerlingen tonen' });
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await toggle.scrollIntoViewIfNeeded();
    await page.screenshot({ path: info.outputPath('delen-praatplaat.png') });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(updates).toEqual([{ share_show_names: true }]);
  });
}

test('luisterpagina zonder namen: een plek heet naar de titel', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await prepare(page);
  await mockBackend(page, { board: true });
  await page.goto('/?pp-share=PPSHARE1');
  await page.getByRole('button', { name: 'Luister naar de praatplaat' }).click();
  await expect(page.locator('button[aria-label="Regenbui 2"]')).toBeVisible();
  for (const name of NAMES) await expect(page.getByText(name)).toHaveCount(0);
});
