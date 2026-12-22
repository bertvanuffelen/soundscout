/**
 * Docentenpagina volgt het seizoen: de leskaart van een seizoensthema staat er
 * alleen in het seizoen van dat thema. De datum van de browser wordt vastgezet;
 * de leskaarten komen uit een nep-Supabase (zie playwright.config.ts).
 */
import { test, expect, type Page } from '@playwright/test';

const KEYS = ['robotfabriek', 'verspringen', 'vrij-basis', 'drumbeat', 'sinterklaas', 'kerst'];
const KERST = /^Kerst: hoe klinkt/;
const SINT = /^Sinterklaas: hoe klinkt/;

async function openLessen(page: Page, datum: string) {
  await page.clock.setFixedTime(new Date(datum));
  await page.route(/\/__e2e-supabase\/rest\/v1\/rpc\/get_builtin_lesson_cards/, (route) =>
    route.fulfill({
      json: KEYS.map((key) => ({
        id: key, builtin_key: key, assignment_type: 'praatplaat', title: key,
        level: null, lesson_goal: null, phases: [], cover_image: null, pdf_url: null,
      })),
    }));
  await page.goto('/teacher');
  await expect(page.getByRole('button', { name: /^Robotfabriek/ })).toBeVisible();
}

for (const [datum, sint, kerst] of [
  ['2026-12-06T23:30:00+01:00', 1, 0],
  ['2026-12-07T00:30:00+01:00', 0, 1],
  ['2027-01-06T23:30:00+01:00', 0, 1],
  ['2027-01-07T00:30:00+01:00', 0, 0],
] as const) {
  test(`leskaarten op ${datum.slice(0, 10)}`, async ({ page }) => {
    await openLessen(page, datum);
    await expect(page.getByRole('button', { name: SINT })).toHaveCount(sint);
    await expect(page.getByRole('button', { name: KERST })).toHaveCount(kerst);
  });
}
