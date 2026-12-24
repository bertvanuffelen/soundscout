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

/** Exporteert een echte video en leest duur en beeld per seconde terug */
async function exportVideo(page: Page, times: number[], startBeats: number[]) {
  return page.evaluate(async ({ times, startBeats }) => {
    const { exportToVideo } = await import('/src/utils/videoExport.ts' as string);
    const { useTimelineStore } = await import('/src/stores/timelineStore.ts' as string);
    const { useLibraryStore } = await import('/src/stores/libraryStore.ts' as string);
    const { useAppStore } = await import('/src/stores/appStore.ts' as string);
    const { generateClipEvents, playbackEndBeat } = await import('/src/services/audioEvents.ts' as string);
    const samples = useLibraryStore.getState().librarySamples;
    startBeats.forEach((startBeat, i) => useTimelineStore.getState().addClip(
      1, { id: `extra-${i}`, sampleId: samples[0].id, startBeat, trimStart: 0, trimEnd: 1 }, samples,
    ));
    const { tracks, totalBeats, sections, bpm } = useTimelineStore.getState();
    const storyboard = useAppStore.getState().activeStoryboard;
    const result = await exportToVideo(storyboard, tracks, samples, totalBeats, sections, { width: 320, height: 180, fps: 10, bpm });

    const video = document.createElement('video');
    video.muted = true;
    video.src = URL.createObjectURL(result.blob);
    await new Promise((ok, no) => { video.onloadeddata = ok; video.onerror = no; });
    // Een opgenomen webm kent zijn duur pas na een sprong naar het einde
    if (video.duration === Infinity) {
      await new Promise((ok) => { video.ondurationchange = ok; video.currentTime = 1e9; });
    }
    const sound = await new AudioContext().decodeAudioData(await result.blob.arrayBuffer());
    const loudest = sound.getChannelData(0).reduce((max: number, v: number) => Math.max(max, Math.abs(v)), 0);
    const g = Object.assign(document.createElement('canvas'), { width: 32, height: 18 }).getContext('2d', { willReadFrequently: true })!;
    const pixels = (source: CanvasImageSource) => { g.drawImage(source, 0, 0, 32, 18); return g.getImageData(0, 0, 32, 18).data; };
    const refs: Uint8ClampedArray[] = [];
    for (const { url } of storyboard.images) {
      const image = new Image();
      image.src = url;
      await image.decode();
      refs.push(pixels(image));
    }
    const images: number[] = [];
    const musicEnd = (playbackEndBeat(generateClipEvents(tracks, samples, { bpm })) / bpm) * 60;
    for (const t of times) {
      await new Promise((ok) => { video.onseeked = ok; video.currentTime = t < 0 ? musicEnd - t : t; });
      const frame = pixels(video);
      const diffs = refs.map((ref) => ref.reduce((sum, value, i) => sum + Math.abs(value - frame[i]), 0));
      images.push(diffs.indexOf(Math.min(...diffs)) + 1);
    }
    return { extension: result.extension, type: result.blob.type, loudest, duration: video.duration, musicEnd, storyEnd: (totalBeats / bpm) * 60, images };
  }, { times, startBeats });
}

test('video: korte muziek duurt even lang als het podium', async ({ page }) => {
  await shortMusicOnStage(page);
  // Negatief = zoveel seconden na het einde van de muziek
  const video = await exportVideo(page, [0.3, -1, -4, -7], []);
  expect(video.images).toEqual([1, 2, 3, 4]);
  expect(Math.abs(video.duration - (video.musicEnd + 9))).toBeLessThan(0.3);
});

test('video: muziek tot het eind houdt elk beeld zijn volle tijd', async ({ page }) => {
  test.setTimeout(120_000);
  await shortMusicOnStage(page);
  const video = await exportVideo(page, [1, 20, 40, 60], [126]);
  expect(video.images).toEqual([1, 2, 3, 4]);
  expect(video.musicEnd).toBeGreaterThanOrEqual(video.storyEnd);
  expect(Math.abs(video.duration - (video.musicEnd + 0.5))).toBeLessThan(0.3);
});

test('video: zonder AAC-encoder komt er een webm met beeld en geluid', async ({ page }) => {
  await page.addInitScript(() => {
    const original = AudioEncoder.isConfigSupported.bind(AudioEncoder);
    AudioEncoder.isConfigSupported = async (config) =>
      config.codec.startsWith('mp4a') ? { supported: false, config } : original(config);
  });
  await shortMusicOnStage(page);
  const video = await exportVideo(page, [0.5, -1.5, -4.5, -7.5], []);
  expect(video.extension).toBe('webm');
  expect(video.type).toContain('video/webm');
  expect(video.loudest).toBeGreaterThan(0.05);
  expect(video.images).toEqual([1, 2, 3, 4]);
  expect(Math.abs(video.duration - (video.musicEnd + 9))).toBeLessThan(0.7);
});
