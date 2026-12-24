/**
 * Luisterspiegel per les: de hele ronde op het podium (luisteren, vraag, één
 * ding kiezen, studio, versie 2) en dat hij wegblijft buiten zo'n opdracht.
 */
import { test, expect, type Page } from '@playwright/test';
import { prepare } from './helpers';

interface Seed { assignmentId: string; lang?: 'nl' | 'en' }

/** Podium met een kleine soundscape: geluid, een stilte, geluid. */
async function openStage(page: Page, seed: Seed): Promise<void> {
  await prepare(page);
  await page.route('**/__e2e-supabase/**', (route) => route.abort());
  await page.goto('/');
  await page.waitForFunction(() => document.querySelector('button'));
  await page.evaluate(async ({ assignmentId, lang }) => {
    const { useAppStore } = await import('/src/stores/appStore.ts' as string);
    const { useTimelineStore } = await import('/src/stores/timelineStore.ts' as string);
    const { useLibraryStore } = await import('/src/stores/libraryStore.ts' as string);
    const themes = await import('/src/data/themes/index.ts' as string);
    const { initializeNewComposition, hydrateCompositionContext } = await import('/src/utils/compositionInit.ts' as string);
    const i18n = (await import('/src/i18n/index.ts' as string)).default;
    if (lang) await i18n.changeLanguage(lang);
    await initializeNewComposition({ themeId: 'winterspelen' });
    hydrateCompositionContext({ storyboardId: assignmentId });
    const samples = themes.getTheme('winterspelen').samples;
    const pick = (id: string) => samples.find((s: { id: string }) => s.id === id);
    useLibraryStore.setState({ librarySamples: ['skipiste-robot-beeps', 'skipiste-schans'].map(pick) });
    const tracks = useTimelineStore.getState().tracks;
    useTimelineStore.setState({
      tracks: tracks.map((tr: object, i: number) => i > 1 ? tr : {
        ...tr, clips: [{ id: `c${i}`, sampleId: ['skipiste-robot-beeps', 'skipiste-schans'][i], startBeat: i * 16 }],
      }),
    });
    useAppStore.getState().setClassSession({
      classCode: '0000', classId: 'k1', className: 'Groep 6', assignmentType: 'storyboard', assignmentId, assignmentName: 'Les',
    });
    useAppStore.getState().setCompositionTitle('Boven op de schans');
    useAppStore.getState().goToStage();
  }, seed);
  await expect(page.getByRole('heading', { name: seed.lang === 'en' ? 'Your soundscape' : 'Jouw soundscape' })).toBeVisible();
}

const SIZES = [
  { name: 'laptop', width: 1366, height: 768 },
  { name: 'telefoon staand', width: 390, height: 844 },
  { name: 'telefoon liggend', width: 844, height: 390 },
];

for (const size of SIZES) {
  test(`${size.name}: luisteren, kiezen, veranderen, versie 2`, async ({ page }) => {
    await page.setViewportSize(size);
    await openStage(page, { assignmentId: 'opdracht-stilte-winterspelen' });
    const sent: string[] = [];
    page.on('request', (r) => { if (r.method() !== 'GET') sent.push(r.postData() ?? ''); });

    const step = page.getByRole('listitem').filter({ hasText: 'Luisterspiegel' });
    await step.getByRole('button', { name: /Luisterspiegel/ }).click();
    await expect(step.getByText('Luister met je ogen dicht.')).toBeVisible();
    await expect(step.getByText(/houdt de luisteraar/)).toHaveCount(0);

    await step.getByRole('button', { name: 'Luister', exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Sluiten' }).first().click();
    await expect(step.getByText(/Waar houdt de luisteraar de adem in/)).toBeVisible();
    await step.getByRole('button', { name: 'Hoe lang de stilte duurt' }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await step.getByRole('button', { name: 'Terug naar de studio' }).click();
    await expect(page).toHaveURL(/\/studio/);
    await expect(page.getByRole('heading', { name: 'Jouw soundscape' })).toHaveCount(0);

    await page.evaluate(async () => {
      const { useTimelineStore } = await import('/src/stores/timelineStore.ts' as string);
      const { useLibraryStore } = await import('/src/stores/libraryStore.ts' as string);
      const { useAppStore } = await import('/src/stores/appStore.ts' as string);
      useTimelineStore.getState().moveClip(1, 1, 'c1', 24, useLibraryStore.getState().librarySamples);
      const clip = useTimelineStore.getState().tracks[1].clips[0];
      if (clip.startBeat !== 24) throw new Error(`clip niet verplaatst: ${clip.startBeat}`);
      useAppStore.getState().goToStage();
    });

    // De stap staat vanzelf weer open, met de keuze erbij
    await expect(step.getByText('Luister naar je nieuwe versie.')).toBeVisible();
    await expect(step.getByText('Hoe lang de stilte duurt')).toBeVisible();
    await step.getByRole('button', { name: 'Luister', exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Sluiten' }).first().click();
    await expect(step.getByText('Is de stilte nu spannender?')).toBeVisible();
    await step.getByRole('button', { name: 'Klaar', exact: true }).click();
    await expect(step.getByText('Gedaan')).toBeVisible();

    const stored = await page.evaluate(() => JSON.stringify({ ...localStorage }));
    expect(stored).toContain('Boven op de schans');
    for (const text of [stored, ...sent]) expect(text).not.toMatch(/mirrorProgress|chosenAt|Hoe lang de stilte/);
  });
}

test('overslaan houdt niets tegen; in het Engels', async ({ page }) => {
  await page.setViewportSize(SIZES[0]);
  await openStage(page, { assignmentId: 'opdracht-stilte-winterspelen', lang: 'en' });
  const step = page.getByRole('listitem').filter({ hasText: 'Listening mirror' });
  await step.getByRole('button', { name: /Listening mirror/ }).click();
  await step.getByRole('button', { name: 'Skip' }).click();
  await expect(step.getByText('Skipped')).toBeVisible();
});

test('buiten zo\'n opdracht is er geen Luisterspiegel', async ({ page }) => {
  await page.setViewportSize(SIZES[0]);
  await openStage(page, { assignmentId: 'verspringen' });
  await expect(page.getByRole('listitem').first()).toBeVisible();
  await expect(page.getByText('Luisterspiegel')).toHaveCount(0);
});
