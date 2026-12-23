/**
 * Lesideeën — tegen een nep-Supabase: een compositieopdracht zoeken, thema en
 * werkwijze kiezen, klaarzetten voor een klas, en hem als leerling openen.
 * Ook: de bestaande leskaarten en de link van /teacher werken nog.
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

const LESSON_CARD = {
  id: 'kaart-drum', teacher_id: null, builtin_key: 'verspringen', assignment_type: 'storyboard', storyboard_ref: 'verspringen',
  title: 'Verspringen', level: 'g56', lesson_goal: 'Doel', phases: [], cover_image: null, pdf_url: null,
  template_id: null, praatplaat_ref: null, free_theme_id: null, card_id: null, card_inline: null, created_at: '2026-01-01T00:00:00Z',
};

type Row = Record<string, unknown>;
interface Backend { calls: Array<{ name: string; body: Row }>; active: Row | null }

async function mockBackend(page: Page, migrated = true): Promise<Backend> {
  const state: Backend = { calls: [], active: null };
  const cards: Row[] = [];
  const json = (route: Route, body: unknown, status = 200) =>
    route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
  const cardOf = (id: unknown) => cards.find((c) => c.id === id) ?? null;

  await page.route(/\/__e2e-supabase\//, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname.replace(/^.*\/__e2e-supabase/, '');
    const single = (request.headers().accept ?? '').includes('vnd.pgrst.object');
    if (path === '/auth/v1/token') return json(route, fakeSession());
    if (path === '/auth/v1/user') return json(route, fakeSession().user);
    if (path.startsWith('/rest/v1/rpc/')) {
      const name = path.replace('/rest/v1/rpc/', '');
      const body = (request.postDataJSON() ?? {}) as Row;
      state.calls.push({ name, body });
      if (!migrated && 'p_lesson_key' in body) return json(route, { code: 'PGRST202', message: `Could not find the function public.${name}` }, 404);
      if (name === 'activate_assignment' || name === 'activate_praatplaat_from_catalog') {
        const plate = name === 'activate_praatplaat_from_catalog';
        state.active = {
          id: 'les-1', class_id: 'k1', teacher_id: 'teacher-a', is_active: true, activated_at: '2026-12-23T08:00:00Z', duration_label: null,
          assignment_type: plate ? 'praatplaat' : body.p_storyboard_ref ? 'storyboard' : 'free',
          template_id: null, praatplaat_id: plate ? 'p1' : null, storyboard_ref: body.p_storyboard_ref ?? null, free_theme_id: body.p_free_theme_id ?? null,
          card_id: body.p_card_id, assignment_cards: cardOf(body.p_card_id), templates: null,
          praatplaten: plate ? { name: body.p_name, image_url: body.p_image_url, theme_id: body.p_theme_id } : null,
        };
        return json(route, 'les-1');
      }
      if (name === 'get_active_assignment' && state.active) {
        const a = state.active;
        const plate = a.praatplaten as Row | null;
        const card = cardOf(a.card_id);
        return json(route, [{
          assignment_type: a.assignment_type, class_id: 'k1', class_name: 'Groep 6', peer_review: null,
          card: card && { title: card.title, bullets: card.bullets },
          payload: {
            storyboard_ref: a.storyboard_ref, free_theme_id: a.free_theme_id, duration_label: a.duration_label,
            ...(plate ? { praatplaat_id: 'p1', name: plate.name, image_url: plate.image_url, theme_id: plate.theme_id, location_id: 'skipiste' } : {}),
          },
        }]);
      }
      return json(route, []);
    }
    if (path === '/rest/v1/teachers') return json(route, { max_classes: 8 });
    if (path === '/rest/v1/classes') {
      return json(route, [{ id: 'k1', name: 'Groep 6', code: '4827', created_at: '2026-11-01T09:00:00Z', is_active: true, teacher_id: 'teacher-a', submissions: [{ count: 0 }] }]);
    }
    if (path === '/rest/v1/lesson_cards') return json(route, [LESSON_CARD]);
    if (path === '/rest/v1/assignment_cards') {
      if (request.method() === 'POST') {
        cards.push({ id: `kaart-${cards.length + 1}`, ...(request.postDataJSON() as Row) });
        return json(route, cards.at(-1), 201);
      }
      return json(route, url.searchParams.has('is_derived') ? cards : []);
    }
    if (path === '/rest/v1/class_assignments') {
      if (request.method() === 'PATCH' && state.active) {
        Object.assign(state.active, request.postDataJSON());
        return json(route, [state.active]);
      }
      if (url.searchParams.has('lesson_key')) {
        return migrated ? json(route, []) : json(route, { code: '42703', message: 'column class_assignments.lesson_key does not exist' }, 400);
      }
      if (single) return json(route, state.active);
      return json(route, state.active ? [state.active] : []);
    }
    return json(route, []);
  });
  return state;
}

async function login(page: Page, path = '/docent'): Promise<void> {
  await page.goto(path);
  await page.getByLabel('E-mailadres').fill('docent@example.test');
  await page.getByLabel('Wachtwoord').fill('e2e-wachtwoord');
  await page.getByRole('button', { name: 'Inloggen', exact: true }).click();
}

async function openOpdracht(page: Page): Promise<void> {
  await page.getByRole('tab', { name: 'Lesideeën' }).click();
  await page.getByRole('button', { name: /De stilte voor de val|De stilte voor de sprong/ }).click();
  await expect(page.getByText('Dit leren je leerlingen')).toBeVisible();
}

async function putOnBoard(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Zet klaar voor een klas' }).filter({ visible: true }).first().click();
  const dialog = page.getByRole('dialog');
  const pick = dialog.getByRole('button', { name: /Groep 6/ }).or(dialog.getByRole('radio', { name: /Groep 6/ }));
  if (await pick.count()) await pick.first().click();
  await dialog.getByRole('button', { name: /code op het bord/ }).click();
  await expect(page.getByText('4827').first()).toBeVisible();
}

async function openAsStudent(page: Page): Promise<void> {
  await page.goto('/?pp=4827');
}

for (const size of [{ name: 'laptop', width: 1366, height: 768 }, { name: 'telefoon', width: 390, height: 844 }]) {
  test(`${size.name}: zoeken, thema kiezen, klaarzetten en als leerling openen`, async ({ page }) => {
    await page.setViewportSize(size);
    await prepare(page);
    const backend = await mockBackend(page);
    await login(page);

    await page.getByRole('tab', { name: 'Lesideeën' }).click();
    await expect(page.getByText('Verspringen')).toBeVisible();
    await page.getByRole('searchbox').fill('xyz');
    await expect(page.getByText(/Niets gevonden/)).toBeVisible();
    await page.getByRole('searchbox').fill('contrast');
    await expect(page.getByText('Verspringen')).toHaveCount(0);

    await openOpdracht(page);
    await page.getByRole('button', { name: /Winterspelen/ }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('De stilte voor de sprong');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    for (const tab of ['Vooraf', 'Maken', 'Nabespreken']) {
      await page.getByRole('tab', { name: new RegExp(tab) }).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }

    await putOnBoard(page);
    expect(backend.calls.find((c) => c.name === 'activate_assignment')?.body).toMatchObject({
      p_class_id: 'k1', p_storyboard_ref: 'opdracht-stilte-winterspelen', p_card_id: 'kaart-1', p_lesson_key: 'op:stilte:winterspelen:storyboard',
    });
    expect(backend.active?.duration_label).toBe('1 les');

    await openAsStudent(page);
    await expect(page.getByText('Laat de sprong horen.')).toBeVisible();
    await page.getByRole('button', { name: /Start/ }).click();
    await expect(page).toHaveURL(/\/kaart/);
    // De geluiden horen bij het gekozen thema
    await expect(page.locator('img[src*="winterspelen"]').first()).toBeVisible();
  });
}

for (const [label, type] of [['Vrije compositie', 'free'], ['Praatplaat', 'praatplaat']] as const) {
  test(`werkwijze ${label}: eigen titel, ook bij de leerling`, async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await prepare(page);
    const backend = await mockBackend(page);
    await login(page);
    await openOpdracht(page);
    await page.getByRole('button', { name: new RegExp(`^${label}`, 'i') }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('De stilte voordat het gebeurt');
    await putOnBoard(page);
    expect(backend.active?.assignment_type).toBe(type);
    await openAsStudent(page);
    await expect(page.getByRole('heading', { name: 'De stilte voordat het gebeurt' }).first()).toBeVisible();
  });
}

test('Engels: opdracht, leerlingkaart en code', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await prepare(page);
  const backend = await mockBackend(page);
  await login(page);
  await openOpdracht(page);
  await page.getByRole('button', { name: /^EN$|NL.*EN/ }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/The silence before the/);
  await expect(page.getByText('What your students learn')).toBeVisible();
  await expect(page.getByText(/lessonIdeas\./)).toHaveCount(0);
  await page.getByRole('button', { name: 'Set up for a class' }).filter({ visible: true }).first().click();
  await page.getByRole('dialog').getByRole('button', { name: /code on the board/i }).click();
  await expect(page.getByText('4827').first()).toBeVisible();
  expect((backend.active?.assignment_cards as Row).title).toMatch(/^The silence before the/);
  expect(backend.active?.duration_label).toBe('1 lesson');
});

test('vóór migratie 052 lukt klaarzetten ook', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await prepare(page);
  const backend = await mockBackend(page, false);
  await login(page);
  await openOpdracht(page);
  await putOnBoard(page);
  const sent = backend.calls.filter((c) => c.name === 'activate_assignment');
  expect(sent).toHaveLength(2);
  expect('p_lesson_key' in sent[1].body).toBe(false);
});

test('eerst aanpassen: annuleren brengt je terug bij de opdracht met je keuzes', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await prepare(page);
  await mockBackend(page);
  await login(page);
  await openOpdracht(page);
  await page.getByRole('button', { name: /^Kerst/ }).click();
  await page.getByRole('button', { name: 'Zet klaar voor een klas' }).filter({ visible: true }).first().click();
  await page.getByRole('dialog').getByRole('button', { name: /Eerst aanpassen/ }).click();
  await expect(page.getByText('Twee robots trekken aan een knalbonbon.')).toBeVisible();
  await page.getByRole('button', { name: /Wijzig/ }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('De stilte voor de knal');
});

test('link van de docentenpagina opent de pagina van die leskaart', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await prepare(page);
  await mockBackend(page);
  await page.goto('/?screen=teacher&lesson=verspringen');
  await page.getByLabel('E-mailadres').fill('docent@example.test');
  await page.getByLabel('Wachtwoord').fill('e2e-wachtwoord');
  await page.getByRole('button', { name: 'Inloggen', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Verspringen');
  await page.getByRole('button', { name: 'Lesideeën' }).first().click();
  await expect(page.getByRole('searchbox')).toBeVisible();
});
