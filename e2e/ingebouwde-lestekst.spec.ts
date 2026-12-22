/**
 * Een ingebouwde les staat in het Nederlands in de database; de leerling ziet
 * de tekst in de eigen taal. De opdracht komt uit een nep-Supabase
 * (zie playwright.config.ts), met precies de rij die activate_lesson_card maakt.
 */
import { test, expect, type Page } from '@playwright/test';

const kaart = (bullets: string[]) => ({ title: 'Zo werkt deze opdracht', bullets });
const klas = { class_id: '00000000-0000-0000-0000-000000000001', class_name: 'Groep 6a' };

const KERST = {
  assignment_type: 'praatplaat',
  payload: {
    praatplaat_id: 'p1', name: 'Kerst: hoe klinkt het huis van de kerstman?',
    image_url: '/images/praatplaten/kersthuis.jpg', theme_id: 'kerst', location_id: 'pp-kersthuis',
    duration_label: '1 les', show_spots: false,
  },
  card: kaart(['Kies één kamer op de plaat.', 'Verzamel zes geluiden.', 'Begin rustig en bouw op.', 'Lever in. De klas raadt jouw kamer.']),
  ...klas,
};
const VRIJ = {
  assignment_type: 'free',
  payload: { free_theme_id: 'basis' },
  card: kaart(['Verzamel geluiden op de kaart.', 'Experimenteer met de klanken.', 'Maak je eigen compositie.', 'Klaar? Sla je compositie op.']),
  ...klas,
};

async function openOpdracht(page: Page, lang: 'nl' | 'en', row: unknown) {
  await page.addInitScript((l) => localStorage.setItem('soundscout-lang', l), lang);
  await page.route(/\/__e2e-supabase\//, (route) =>
    route.fulfill({ json: route.request().url().includes('get_active_assignment') ? [row] : [] }));
  await page.goto('/?pp=0042');
  await expect(page.getByText('Groep 6a')).toBeVisible();
}

test('Engels: titel, uitleg en tijdsduur van de Kerstles', async ({ page }) => {
  await openOpdracht(page, 'en', KERST);
  await expect(page.getByRole('heading', { name: "Christmas: what does Santa's house sound like?" })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'How this assignment works' })).toBeVisible();
  await expect(page.getByText('Hand it in. The class guesses your room.')).toBeVisible();
  await expect(page.getByText('Duration: 1 lesson')).toBeVisible();
  await expect(page.getByText('Verzamel zes geluiden.')).toHaveCount(0);
});

test('Nederlands: de Kerstles blijft zoals hij was', async ({ page }) => {
  await openOpdracht(page, 'nl', KERST);
  await expect(page.getByRole('heading', { name: 'Kerst: hoe klinkt het huis van de kerstman?' })).toBeVisible();
  await expect(page.getByText('Lever in. De klas raadt jouw kamer.')).toBeVisible();
});

test('Nederlands: een oudere les toont de nieuwe uitleg', async ({ page }) => {
  await openOpdracht(page, 'nl', VRIJ);
  await expect(page.getByText('Klaar? Lever je soundscape in.')).toBeVisible();
  await expect(page.getByText('Klaar? Sla je compositie op.')).toHaveCount(0);
});

test('een eigen kaart van de docent blijft letterlijk staan', async ({ page }) => {
  await openOpdracht(page, 'en', { ...VRIJ, card: { title: 'Onze opdracht', bullets: ['Klaar? Sla je compositie op.'] } });
  await expect(page.getByText('Onze opdracht')).toBeVisible();
  await expect(page.getByText('Klaar? Sla je compositie op.')).toBeVisible();
});
