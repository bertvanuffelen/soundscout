/**
 * Lessen met dezelfde bron gescheiden (migratie 052) — tegen een nep-Supabase.
 *
 * Getest: "Opnieuw gebruiken" bij een les met ingeleverd werk vraagt eerst
 * "Nieuwe les" of "Verder met de vorige", en stuurt die keuze door; en zonder
 * de migratie werkt alles zoals daarvoor. De database zelf wordt getest in
 * supabase/tests/052/.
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

const MORE = 'Meer acties';

interface Call { name: string; body: Record<string, unknown> }

/** Eén klas met een afgeronde vrije les en twee ingeleverde soundscapes. */
async function mockBackend(page: Page, migrated: boolean): Promise<Call[]> {
  const calls: Call[] = [];
  const json = (route: Route, body: unknown, status = 200) =>
    route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
  const lesson = {
    id: 'les-1', class_id: 'k1', teacher_id: 'teacher-a', assignment_type: 'free', template_id: null, praatplaat_id: null,
    storyboard_ref: null, free_theme_id: 'basis', card_id: null, is_active: false, activated_at: '2026-11-26T08:00:00Z',
    duration_label: null, templates: null, praatplaten: null,
  };
  const work = ['Robin', 'Sam'].map((student, i) => ({
    id: `s${i}`, class_id: 'k1', student_name: student, composition_name: `Soundscape ${i + 1}`,
    composition_data: { tracks: [], bpm: 120, totalBeats: 128 }, created_at: '2026-11-26T09:00:00Z',
    submitted_at: '2026-11-26T09:00:00Z', assignment_type: 'free', assignment_id: null, assignment_ref: 'basis', praatplaat_id: null,
    ...(migrated ? { class_assignment_id: 'les-1' } : {}),
  }));

  await page.route(/\/__e2e-supabase\//, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname.replace(/^.*\/__e2e-supabase/, '');
    if (path === '/auth/v1/token') return json(route, fakeSession());
    if (path === '/auth/v1/user') return json(route, fakeSession().user);
    if (path.startsWith('/rest/v1/rpc/')) {
      const name = path.replace('/rest/v1/rpc/', '');
      calls.push({ name, body: (request.postDataJSON() ?? {}) as Record<string, unknown> });
      if (!migrated && ['reuse_assignment', 'get_previous_lesson'].includes(name)) {
        return json(route, { code: 'PGRST202', message: `Could not find the function public.${name}` }, 404);
      }
      return json(route, name === 'reuse_assignment' || name === 'activate_assignment' ? 'les-2' : []);
    }
    if (path === '/rest/v1/teachers') return json(route, { max_classes: 8 });
    if (path === '/rest/v1/classes') {
      return json(route, [{ id: 'k1', name: 'Groep 6', code: '4827', created_at: '2026-11-01T09:00:00Z', is_active: true, teacher_id: 'teacher-a', submissions: [{ count: 2 }] }]);
    }
    if (path === '/rest/v1/class_assignments') {
      const activeOnly = url.searchParams.get('is_active') === 'eq.true';
      const single = (request.headers().accept ?? '').includes('vnd.pgrst.object');
      if (single) return json(route, null);
      return json(route, activeOnly ? [] : [lesson]);
    }
    if (path === '/rest/v1/submissions') {
      // De oude database kent de kolom niet
      if (!migrated && (url.searchParams.get('select') ?? '').includes('class_assignment_id')) {
        return json(route, { code: '42703', message: 'column submissions.class_assignment_id does not exist' }, 400);
      }
      return json(route, work);
    }
    return json(route, []);
  });
  return calls;
}

async function openReview(page: Page): Promise<void> {
  await page.goto('/docent');
  await page.getByLabel('E-mailadres').fill('docent@example.test');
  await page.getByLabel('Wachtwoord').fill('e2e-wachtwoord');
  await page.getByRole('button', { name: 'Inloggen', exact: true }).click();
  await page.getByRole('button', { name: /Open klas/ }).first().click();
  await page.getByRole('tab', { name: /Terugkijken/ }).or(page.getByRole('button', { name: /Terugkijken/ })).first().click();
}

async function clickReuse(page: Page): Promise<void> {
  await page.getByRole('button', { name: MORE }).first().click();
  await page.getByText('Opnieuw gebruiken').click();
}

for (const [label, newLesson] of [['Nieuwe les', true], ['Verder met de vorige', false]] as const) {
  test(`opnieuw gebruiken met werk: "${label}"`, async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await prepare(page);
    const calls = await mockBackend(page, true);
    await openReview(page);
    await clickReuse(page);

    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText(/Er zijn 2 soundscapes ingeleverd/)).toBeVisible();
    expect(calls.some((c) => c.name === 'reuse_assignment')).toBe(false);
    await dialog.getByRole('button', { name: new RegExp(label) }).click();
    await expect.poll(() => calls.find((c) => c.name === 'reuse_assignment')?.body)
      .toEqual({ p_assignment_id: 'les-1', p_new_lesson: newLesson });
    expect(calls.some((c) => c.name === 'activate_assignment')).toBe(false);
  });
}

test('zonder de migratie: geen vraag, opnieuw gebruiken werkt zoals altijd', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await prepare(page);
  const calls = await mockBackend(page, false);
  await openReview(page);
  await clickReuse(page);
  await expect.poll(() => calls.find((c) => c.name === 'activate_assignment')?.body).toMatchObject({ p_free_theme_id: 'basis' });
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect('p_new_lesson' in calls.find((c) => c.name === 'activate_assignment')!.body).toBe(false);
});
