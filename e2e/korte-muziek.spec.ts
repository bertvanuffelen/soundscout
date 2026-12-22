/**
 * Muziek korter dan het verhaal: op het podium komen de overige beelden elk
 * 3 seconden in stilte, pas daarna stopt het afspelen.
 */
import { expect, test, type Page } from '@playwright/test';
import { prepare } from './helpers';

async function shortMusicOnStage(page: Page) {
  await prepare(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Nieuwe soundscape' }).waitFor();
  await page.evaluate(async () => {
    const { findStoryboard } = await import('/src/data/storyboards.ts' as string);
    const { initializeCompositionFromStoryboard } = await import('/src/utils/compositionInit.ts' as string);
    await initializeCompositionFromStoryboard(findStoryboard('schattenjacht'));
    const { samples } = await import('/src/data/themes/basis/samples.ts' as string);
    const list = samples.slice(0, 1);
    const { useLibraryStore } = await import('/src/stores/libraryStore.ts' as string);
    useLibraryStore.getState().loadLibrary(list);
    const { useTimelineStore } = await import('/src/stores/timelineStore.ts' as string);
    useTimelineStore.getState().addClip(0, { id: 'c1', sampleId: list[0].id, startBeat: 0, trimStart: 0, trimEnd: 1 }, list);
    const { useAppStore } = await import('/src/stores/appStore.ts' as string);
    useAppStore.getState().goToStage();
  });
}

test('podium: na korte muziek komen beeld 2, 3 en 4 in stilte', async ({ page }) => {
  await shortMusicOnStage(page);
  const active = page.locator('button[aria-current="true"] img');
  await expect(active).toHaveAttribute('src', /schattenjacht-1/);
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Afspelen', exact: true }).click();
  const seen: { image: string; at: number }[] = [];
  const stop = page.getByRole('button', { name: 'Stop', exact: true });
  await stop.waitFor();
  while (await stop.count()) {
    const image = (await active.getAttribute('src'))!.match(/(\d)\.jpg/)![1];
    if (seen.at(-1)?.image !== image) seen.push({ image, at: Date.now() });
    await page.waitForTimeout(50);
  }
  const end = Date.now();
  expect(seen.map((s) => s.image).slice(0, 4)).toEqual(['1', '2', '3', '4']);
  for (const duration of [seen[2].at - seen[1].at, seen[3].at - seen[2].at, end - seen[3].at]) {
    expect(duration).toBeGreaterThan(2400);
    expect(duration).toBeLessThan(3800);
  }
});
