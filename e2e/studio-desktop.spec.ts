/**
 * Vangnet: bediening van de studio op desktop en tablet (muis).
 *
 * Geschreven bij de telefoonindeling (dec 2026) en eerst op `main` gedraaid:
 * dit legt vast hoe de gewone app werkt, zodat telefoonwerk hem niet stil kan
 * breken. Controleert via de stores, niet via pixels:
 *   slepen uit de bibliotheek → clip · clip verplaatsen · kiezen → bewerkbalk ·
 *   loopgreep · dupliceren · ongedaan maken · vervormen · inkorten · afspelen.
 */
import { test, expect, type Page } from '@playwright/test';
import { prepare } from './helpers';

const SIZES = [
  { id: 'chromebook-1366x768', width: 1366, height: 768 },
  { id: 'ipad-landscape-1024x768', width: 1024, height: 768 },
  { id: 'ipad-portrait-768x1024', width: 768, height: 1024 },
] as const;

interface ClipState { id: string; startBeat: number; loop?: boolean; loopDurationBeats?: number; effects?: Record<string, unknown>; trimStart?: number; trimEnd?: number }

async function clips(page: Page): Promise<ClipState[][]> {
  return page.evaluate(async () => {
    const { useTimelineStore } = await import('/src/stores/timelineStore.ts');
    return useTimelineStore.getState().tracks.map((t: { clips: ClipState[] }) => t.clips.map((c) => ({ ...c })));
  });
}

async function drag(page: Page, from: { x: number; y: number }, to: { x: number; y: number }): Promise<void> {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(from.x + 12, from.y + 4, { steps: 3 });
  await page.mouse.move(to.x, to.y, { steps: 12 });
  await page.waitForTimeout(120);
  await page.mouse.up();
  await page.waitForTimeout(350);
}

/** Slepen laat de sporenlijst soms meescrollen; zet hem terug bovenaan. */
async function tracksToTop(page: Page): Promise<void> {
  await page.evaluate(() => {
    let el: HTMLElement | null = document.querySelector('[role="list"]');
    while (el) { if (el.scrollTop > 0) el.scrollTop = 0; el = el.parentElement; }
  });
  await page.waitForTimeout(150);
}

const center = async (page: Page, selector: string, nth = 0) => {
  const box = await page.locator(selector).nth(nth).boundingBox();
  if (!box) throw new Error(`niet gevonden: ${selector}`);
  return { x: box.x + box.width / 2, y: box.y + box.height / 2, box };
};

for (const vp of SIZES) {
  test.describe(`studio-bediening · ${vp.id}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('slepen, bewerken, loopen en afspelen', async ({ page }) => {
      await prepare(page);
      await page.goto('/');
      await page.getByRole('button', { name: 'Nieuwe soundscape' }).click();
      await page.getByRole('button', { name: 'Volgende' }).click();
      await page.getByRole('button', { name: /De Stad/ }).click();
      await page.getByTitle('De Kinderboerderij').click();
      await page.locator('button.hotspot').first().waitFor({ timeout: 20000 });
      for (let i = 0; i < 4; i++) {
        await page.locator('button.hotspot:not([disabled])').first().click({ force: true });
        await page.waitForTimeout(350);
      }
      await page.getByRole('button', { name: 'Naar Studio' }).click();
      await page.waitForURL(/\/studio/);
      const library = page.getByRole('listbox', { name: 'Bibliotheek' });
      await library.waitFor();
      await page.waitForTimeout(800);

      // 1. Slepen uit de bibliotheek naar spoor 1 en spoor 2
      const chip = '[role="listbox"][aria-label="Bibliotheek"] [aria-roledescription="draggable"]';
      const track = '[role="list"]';
      const t0 = await center(page, track, 0);
      await drag(page, await center(page, chip, 0), { x: t0.box.x + t0.box.width * 0.1, y: t0.y });
      await tracksToTop(page);
      const t1 = await center(page, track, 1);
      await drag(page, await center(page, chip, 1), { x: t1.box.x + t1.box.width * 0.2, y: t1.y });
      const total = (s: ClipState[][]) => s.reduce((n, t) => n + t.length, 0);
      // Het eerste en het tweede clipje in schermvolgorde (het spoor waar de
      // tweede sleep landt hangt af van de sleep-overlay, dus niet vastgepind).
      const first = (s: ClipState[][]) => s.flat()[0];
      const second = (s: ClipState[][]) => s.flat()[1];
      let state = await clips(page);
      expect(state[0], 'sleep naar spoor 1').toHaveLength(1);
      expect(total(state), 'tweede sleep geeft een tweede clip').toBe(2);
      expect(state[0], 'tweede clip op een ander spoor').toHaveLength(1);

      // 2. Clip verplaatsen op hetzelfde spoor
      await tracksToTop(page);
      const before = state[0][0].startBeat;
      const c0 = await center(page, `${track} [role="listitem"]`, 0);
      await drag(page, c0, { x: c0.x + 160, y: c0.y });
      state = await clips(page);
      expect(state[0][0].startBeat, 'clip verplaatst naar rechts').toBeGreaterThan(before);

      await tracksToTop(page);

      // 3. Kiezen → bewerkbalk in de tijdlijnkop
      await page.locator(`${track} [role="listitem"]`).first().click();
      for (const name of ['Inkorten', 'Dupliceren', 'Vervormen', 'Verwijderen']) {
        await expect(page.getByRole('button', { name, exact: true }).first(), `knop ${name}`).toBeVisible();
      }

      // 4. Loopgreep: rechterrand van de gekozen clip naar rechts slepen
      const sel = (await page.locator(`${track} [role="listitem"]`).first().boundingBox())!;
      const startBeat = (await clips(page))[0][0].startBeat;
      await page.mouse.move(sel.x + sel.width - 3, sel.y + sel.height / 2);
      await page.mouse.down();
      await page.mouse.move(sel.x + sel.width + 80, sel.y + sel.height / 2, { steps: 10 });
      await page.mouse.up();
      await page.waitForTimeout(300);
      state = await clips(page);
      expect(state[0][0].loop, 'loop aan').toBe(true);
      expect(state[0][0].startBeat, 'clip bleef staan bij loopen').toBe(startBeat);

      // 5. Dupliceren en ongedaan maken
      await page.getByRole('button', { name: 'Dupliceren', exact: true }).first().click();
      await page.waitForTimeout(300);
      expect(total(await clips(page)), 'na dupliceren').toBe(3);
      await page.getByRole('button', { name: 'Ongedaan maken' }).click();
      await page.waitForTimeout(300);
      expect(total(await clips(page)), 'na ongedaan maken').toBe(2);

      // 6. Vervormen: venster opent, snelheid kiezen, toepassen
      await page.locator(`${track} [role="listitem"]`).nth(1).click();
      await page.getByRole('button', { name: 'Vervormen', exact: true }).first().click();
      const fx = page.getByRole('dialog');
      await fx.waitFor();
      await fx.getByRole('button', { name: /2×|2x/ }).first().click();
      await fx.getByRole('button', { name: 'Toepassen' }).click();
      await page.waitForTimeout(400);
      state = await clips(page);
      expect(JSON.stringify(second(state).effects ?? {}), 'effect opgeslagen').toContain('2');

      // 7. Inkorten: venster opent en sluit weer
      await page.locator(`${track} [role="listitem"]`).nth(1).click();
      await page.getByRole('button', { name: 'Inkorten', exact: true }).first().click();
      await expect(page.getByRole('dialog').getByText('Geluid inkorten').first()).toBeVisible();
      await page.getByRole('dialog').getByRole('button', { name: 'Annuleren' }).click();

      // 8. Afspelen en pauzeren
      await page.getByRole('button', { name: 'Afspelen' }).first().click();
      const audio = () => page.evaluate(async () => {
        const { useAudioStore } = await import('/src/stores/audioStore.ts');
        const { audioService } = await import('/src/services/AudioService.ts');
        return { isPlaying: useAudioStore.getState().isPlaying, beat: audioService.getCurrentBeat() };
      });
      await expect.poll(async () => (await audio()).isPlaying, { message: 'speelt af', timeout: 8000 }).toBe(true);
      await expect.poll(async () => (await audio()).beat, { message: 'afspeellijn loopt', timeout: 8000 }).toBeGreaterThan(0);
      await page.getByRole('button', { name: 'Pauze' }).first().click();
    });
  });
}
