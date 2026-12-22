/**
 * Mobiele audit — sequencer als volledig telefoonscherm (voorstel 7).
 * Opent de sequencer rechtstreeks via de store, zodat dit niet afhangt van
 * hoe de studio-bibliotheek op de telefoon de "+ Sequence"-knop toont.
 */
import { test, type Page } from '@playwright/test';
import { Audit, VIEWPORTS, prepare, closeDialog } from './audit';
import { mockRpc } from './mock';

const btn = (page: Page, name: string | RegExp) => page.getByRole('button', { name });

async function toStudio(page: Page): Promise<void> {
  await btn(page, /Kies een wereld/).first().click();
  await btn(page, /De Stad/).click();
  await page.getByTitle('De Kinderboerderij').click();
  await page.locator('button.hotspot').first().waitFor({ timeout: 20000 });
  for (let i = 0; i < 4; i++) {
    await page.locator('button.hotspot:not([disabled])').first().click({ force: true });
    await page.waitForTimeout(350);
  }
  await btn(page, 'Naar Studio').click();
  await page.waitForURL(/\/studio/);
  await page.waitForTimeout(900);
}

async function openSequence(page: Page, kind: 'rhythm' | 'melody'): Promise<void> {
  await page.evaluate(async (k) => {
    const { useSequencerStore } = await import('/src/stores/sequencerStore.ts');
    const { useLibraryStore } = await import('/src/stores/libraryStore.ts');
    const store = useSequencerStore.getState();
    store.createSequence(k === 'melody' ? 'Melodie 1' : 'Ritme 1', k);
    const id = useSequencerStore.getState().activeSequenceId as string;
    if (k === 'rhythm') {
      const samples = useLibraryStore.getState().librarySamples as Array<{ id: string }>;
      const patterns = [[0, 4, 8, 12], [2, 6, 10, 14], [3, 7, 11, 15], [0, 9]];
      while (useSequencerStore.getState().activeSequence()!.tracks.length < 4) useSequencerStore.getState().addTrack();
      useSequencerStore.getState().activeSequence()!.tracks.slice(0, 4).forEach((tr: { id: string }, i: number) => {
        if (samples[i]) useSequencerStore.getState().setTrackSample(tr.id, samples[i].id);
        for (const step of patterns[i]) useSequencerStore.getState().toggleStep(tr.id, step);
      });
    }
    useSequencerStore.getState().setOpenSequenceId(id);
  }, kind);
  await page.waitForTimeout(700);
  // Eenmalige uitleg wegklikken als die er staat
  await closeDialog(page).catch(() => undefined);
}

for (const vp of VIEWPORTS) {
  test.describe(`seqfx · ${vp.id}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('sequencer telefoonscherm', async ({ page }) => {
      const a = new Audit(page, vp, 'Sequencer op de telefoon', 'seqfx');
      try {
        await prepare(page);
        await mockRpc(page);
        await page.goto('/');
        await toStudio(page);
        await a.step({ id: 's-01-ritme', name: 'Sequencer ritme (volledig scherm)', route: '/studio → sequence', component: 'PhoneSequencerScreen' }, async (p) => {
          await openSequence(p, 'rhythm');
          await btn(p, 'Stap 1').first().waitFor();
        });
        await a.step({ id: 's-02-spoorinstellingen', name: 'Spoorinstellingen achter de naam', route: '→ tik op naam', component: 'TrackSettingsPanel' }, async (p) => {
          await p.locator('[role="region"] button[title^="Instellingen voor"]').first().click();
          await p.getByRole('dialog').waitFor();
        });
        await a.step({ id: 's-03-inkorten', name: 'Sequencer inkorten (volledig scherm)', route: '→ Geluid knippen', component: 'SequencerTrimModal' }, async (p) => {
          await btn(p, 'Geluid knippen').click();
          await p.getByText('Sleep de handvatten').waitFor();
          await p.waitForTimeout(600);
        });
        await btn(page, 'Annuleren').click().catch(() => closeDialog(page));
        await page.waitForTimeout(300);
        await a.step({ id: 's-04-tellen-9-16', name: 'Tel 9–16 (staand)', route: '→ Tel 9–16', component: 'StepPager' }, async (p) => {
          const b = btn(p, /Tel 9/);
          if (await b.isVisible().catch(() => false)) await b.click();
        });
        await a.step({ id: 's-05-menu', name: 'Meer-menu', route: '→ ⋯', component: 'PhoneSequencerScreen' }, async (p) => {
          await p.getByRole('region', { name: 'Sequencer Lab' }).getByRole('button', { name: 'Meer', exact: true }).click();
          await p.getByRole('menu').waitFor();
        });
        await page.keyboard.press('Escape');
        await page.mouse.click(5, vp.height - 5);
        await btn(page, 'Klaar').first().click();
        await page.waitForTimeout(500);
        await a.step({ id: 's-06-melodie', name: 'Sequencer melodie (volledig scherm)', route: '/studio → melodie', component: 'MelodyEditor' }, async (p) => {
          await openSequence(p, 'melody');
          await p.waitForTimeout(600);
        });
      } finally {
        a.finish();
      }
    });
  });
}
