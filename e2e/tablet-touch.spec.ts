/**
 * Aanraakbediening op een tablet (iPad). De maten zijn die van een breed
 * scherm (`sm:`), maar er is geen muis: niets mag dan alleen bij aanwijzen
 * verschijnen, en grepen moeten breed genoeg zijn voor een vinger.
 *
 * Chromium met aanraking aan (hover: none, pointer: coarse); geen echte iPad.
 */
import { test, expect, type Page } from '@playwright/test';
import { prepare } from './helpers';

const SIZES = [
  { id: 'ipad-liggend-1024x768', width: 1024, height: 768 },
  { id: 'ipad-staand-768x1024', width: 768, height: 1024 },
] as const;

/** Studio met één geluid op spoor 1, via de stores: slepen zit in studio-desktop.spec. */
async function studioWithClip(page: Page): Promise<void> {
  await prepare(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Nieuwe soundscape' }).waitFor();
  await page.evaluate(async () => {
    const { useAppStore } = await import('/src/stores/appStore.ts');
    const { useLibraryStore } = await import('/src/stores/libraryStore.ts');
    const { useTimelineStore } = await import('/src/stores/timelineStore.ts');
    const { getTheme } = await import('/src/data/themes/index.ts');
    const samples = getTheme('basis')!.samples.slice(0, 2);
    useLibraryStore.getState().loadLibrary(samples);
    useTimelineStore.getState().addClip(0, { id: 'c1', sampleId: samples[0].id, startBeat: 0 }, samples);
    useAppStore.getState().goToStudio();
  });
  await page.waitForURL(/\/studio/);
}

async function openCompositions(page: Page): Promise<void> {
  await prepare(page);
  await page.addInitScript((seed) => localStorage.setItem('soundscout:compositions', seed), JSON.stringify([{
    id: 'c-1', name: 'Mijn werk', createdAt: '2026-12-01T09:00:00.000Z', updatedAt: '2026-12-01T09:00:00.000Z',
    timeline: { tracks: Array.from({ length: 8 }, (_, i) => ({ id: `track-${i}`, clips: [] })), bpm: 120, totalBeats: 128, isLooping: false },
    samples: [], metadata: { duration: 0, trackCount: 0, clipCount: 0, locations: [] },
  }]));
  await page.goto('/composities');
  await expect(page.getByText('Mijn werk')).toBeVisible();
}

for (const vp of SIZES) {
  test.describe(`tablet met aanraking · ${vp.id}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height }, hasTouch: true, isMobile: true });

    test('herhaalgreep is breed genoeg en werkt met een vinger', async ({ page }) => {
      await studioWithClip(page);
      const clip = page.locator('[role="list"] [role="listitem"]').first();
      await clip.tap();
      const grip = clip.locator('.cursor-ew-resize');
      await expect(grip).toBeVisible();
      const g = (await grip.boundingBox())!;
      const c = (await clip.boundingBox())!;
      expect(g.width).toBeGreaterThanOrEqual(20);
      expect(g.width, 'er blijft clip over om te verslepen').toBeLessThanOrEqual(c.width * 0.4);

      const cdp = await page.context().newCDPSession(page);
      const y = g.y + g.height / 2;
      const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x?: number) =>
        cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] });
      const from = g.x + 3; // binnenrand van de greep: viel vroeger buiten de 8 pixels
      await touch('touchStart', from);
      for (let i = 1; i <= 10; i++) await touch('touchMove', from + i * 10);
      await touch('touchEnd');
      await page.waitForTimeout(300);
      const state = await page.evaluate(async () => {
        const { useTimelineStore } = await import('/src/stores/timelineStore.ts');
        const { loop, startBeat } = useTimelineStore.getState().tracks[0].clips[0];
        return { loop, startBeat };
      });
      expect(state).toEqual({ loop: true, startBeat: 0 });
    });

    test('Afspelen en Verwijderen staan in beeld bij Mijn soundscapes', async ({ page }) => {
      await openCompositions(page);
      for (const name of ['Afspelen', 'Verwijderen']) {
        await expect(page.getByRole('button', { name }).locator('..')).toHaveCSS('opacity', '1');
      }
    });
  });
}

test.describe('telefoon houdt zijn eigen greep', () => {
  for (const viewport of [{ width: 844, height: 390 }, { width: 390, height: 844 }]) {
    test.describe(`${viewport.width}x${viewport.height}`, () => {
      test.use({ viewport, hasTouch: true, isMobile: true });
      test('20 pixels, zonder maximum', async ({ page }) => {
        await studioWithClip(page);
        const clip = page.locator('[role="list"] [role="listitem"]').first();
        await clip.tap();
        const grip = clip.locator('.cursor-ew-resize');
        await expect(grip).toHaveCSS('width', '20px');
        await expect(grip).toHaveCSS('max-width', 'none');
      });
    });
  }
});

test('met een muis verschijnen de knoppen pas bij aanwijzen', async ({ page }) => {
  await openCompositions(page);
  const play = page.getByRole('button', { name: 'Afspelen' }).locator('..');
  await page.mouse.move(0, 0);
  await expect(play).toHaveCSS('opacity', '0');
  await page.getByText('Mijn werk').hover();
  await expect(play).toHaveCSS('opacity', '1');
});
