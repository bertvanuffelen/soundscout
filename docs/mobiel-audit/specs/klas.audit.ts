/** Mobiele audit — leerling met klascode: vier opdrachttypen, studio met beeld, podium in de klas, peer review. */
import { test, type Page } from '@playwright/test';
import { Audit, VIEWPORTS, prepare, closeDialog } from './audit';
import { mockRpc, assignmentRow, buildComposition } from './mock';

const btn = (page: Page, name: string | RegExp) => page.getByRole('button', { name });

async function enterCode(page: Page, code = '4821'): Promise<void> {
  await page.goto('/');
  await btn(page, /Ik heb een code/).first().click();
  await page.getByPlaceholder(/code/i).fill(code);
  await btn(page, 'Open').click();
  await page.waitForURL(/\/opdracht/, { timeout: 10000 });
  await page.waitForTimeout(800);
}

async function collectOnMap(page: Page, n: number): Promise<void> {
  await page.waitForURL(/\/kaart/);
  await page.waitForTimeout(800);
  await page.locator('button[title]').filter({ hasNotText: /Terug|Studio/ }).first().click();
  await page.locator('button.hotspot').first().waitFor({ timeout: 20000 });
  for (let i = 0; i < n; i++) {
    await page.locator('button.hotspot:not([disabled])').first().click({ force: true });
    await page.waitForTimeout(350);
  }
  await btn(page, 'Naar Studio').click();
  await page.getByRole('heading', { name: 'Studio' }).waitFor();
  await page.waitForTimeout(800);
}

async function addClips(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const { useTimelineStore } = await import('/src/stores/timelineStore.ts');
    const { useLibraryStore } = await import('/src/stores/libraryStore.ts');
    const s = useLibraryStore.getState().librarySamples;
    s.slice(0, 4).forEach((x: { id: string }, i: number) => {
      useTimelineStore.getState().addClip(i, { id: `k${i}`, sampleId: x.id, startBeat: i * 3 }, s);
    });
  });
}

const CLASS = [{ id: '00000000-0000-0000-0000-000000000001', name: 'Groep 6a', teacher_name: 'Juf Sanne' }];

for (const vp of VIEWPORTS) {
  test.describe(`klas · ${vp.id}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('vrije opdracht + podium in de klas + peer review', async ({ page }) => {
      const a = new Audit(page, vp, 'Leerling · klascode: vrije opdracht en podium', 'klas-vrij');
      try {
        await prepare(page);
        await page.goto('/');
        const peerComp = await buildComposition(page, { clips: 3 });
        await mockRpc(page, {
          get_active_assignment: assignmentRow('free'),
          get_class_by_code: CLASS,
          submit_or_update_composition_v2: [{ submission_id: 'sub-1', save_code: 'QW8RT3', save_secret: 'e2e-geheim-0123456789abcdef012345' }],
          submit_or_update_composition: [{ submission_id: 'sub-1', save_code: 'QW8RT3', save_secret: 'e2e-geheim-0123456789abcdef012345' }],
          get_peer_review_batch: [
            { submission_id: 'p1', composition_name: 'Storm in de stad', composition_data: peerComp },
            { submission_id: 'p2', composition_name: 'Dieren feest', composition_data: peerComp },
            { submission_id: 'p3', composition_name: 'Stille nacht', composition_data: peerComp },
          ],
          submit_peer_feedback_v2: [{ ok: true }],
          get_peer_compliments: [],
        });
        await a.step({ id: 'k-01-landing-vrij', name: 'Opdracht-landing: vrije opdracht', route: '/opdracht (klascode)', component: 'AssignmentLandingScreen · OpdrachtkaartCard' }, async (p) => {
          await enterCode(p);
          await btn(p, 'Starten').waitFor();
        });
        await a.step({ id: 'k-02-kaart-in-klas', name: 'Kaart in de klas (klasbadge)', route: '/kaart', component: 'MapView · ClassSessionBadge' }, async (p) => {
          await btn(p, 'Starten').click();
          await p.waitForURL(/\/kaart/);
          await p.waitForTimeout(900);
        });
        await collectOnMap(page, 4);
        await addClips(page);
        await a.step({ id: 'k-03-studio-in-klas', name: 'Studio in de klas', route: '/studio', component: 'StudioView' }, async () => { await page.waitForTimeout(300); });
        await a.step({ id: 'k-04-podium-in-klas', name: 'Podium in de klas (opdrachtkaart + stappen)', route: '/podium', component: 'StageMission · OpdrachtCard' }, async (p) => {
          await btn(p, 'Naar Podium').click();
          await p.waitForURL(/\/podium/);
          await p.waitForTimeout(1500);
        });
        await btn(page, /Geef je soundscape een titel/).click();
        await page.getByPlaceholder('Typ een titel…').fill('Drukke ochtend');
        await btn(page, 'Dit is mijn titel').click();
        await a.step({ id: 'k-05-podium-inleveren', name: 'Podium: inleveren-stap', route: '/podium → Lever in', component: 'StageMission' }, async (p) => {
          const step = btn(p, /Lever in bij Groep 6a/);
          if ((await step.getAttribute('aria-expanded')) !== 'true') await step.click();
          await p.getByRole('button', { name: 'Lever in', exact: true }).waitFor();
        });
        await a.step({ id: 'k-06-ingeleverd', name: 'Ingeleverd (felicitatie)', route: '/podium → Lever in', component: 'HandInCelebration' }, async (p) => {
          await p.getByRole('button', { name: 'Lever in', exact: true }).click();
          await p.waitForTimeout(1800);
        });
        await closeDialog(page);
        await a.step({ id: 'k-07-podium-na-inleveren', name: 'Podium na inleveren (peer-stap open)', route: '/podium', component: 'StageMission' }, async (p) => { await p.waitForTimeout(400); });
        await a.step({ id: 'k-08-peer-review', name: 'Peer review: luisteren en sterren geven', route: '/podium → Start feedback', component: 'PeerReviewModal · PresentationSurface (peer)' }, async (p) => {
          const step = btn(p, /Feedback klasgenoten/);
          if ((await step.getAttribute('aria-expanded')) !== 'true') await step.click();
          await btn(p, /Start feedback/).click();
          await p.waitForTimeout(2500);
        });
        await a.step({ id: 'k-09-peer-review-sterren', name: 'Peer review: onderdeel na scrollen/sterren', route: '/podium → peer', component: 'PeerReviewModal' }, async (p) => {
          const star = p.getByRole('radio', { name: /2 van 3 sterren/ }).first();
          await star.scrollIntoViewIfNeeded({ timeout: 4000 });
          await star.click();
        });
        await closeDialog(page);
        await a.step({ id: 'k-10-klaar-stoppen', name: '"Klaar, ik stop"-bevestiging', route: '/podium → Klaar, ik stop', component: 'StageView (finish-modal)' }, async (p) => {
          const step = btn(p, /Lever in bij Groep 6a/);
          if ((await step.getAttribute('aria-expanded')) !== 'true') await step.click();
          await btn(p, 'Klaar, ik stop').first().click();
          await p.locator('[role="dialog"]').first().waitFor();
        });
      } finally {
        a.finish();
      }
    });

    test('praatplaat-opdracht', async ({ page }) => {
      const a = new Audit(page, vp, 'Leerling · klascode: praatplaat', 'klas-praatplaat');
      try {
        await prepare(page);
        await mockRpc(page, { get_active_assignment: assignmentRow('praatplaat'), get_class_by_code: CLASS });
        await a.step({ id: 'k-20-landing-praatplaat', name: 'Opdracht-landing: praatplaat', route: '/opdracht', component: 'AssignmentLandingScreen' }, async (p) => {
          await enterCode(p);
          await btn(p, 'Starten').waitFor();
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'k-21-praatplaat-plek', name: 'Praatplaat: kies je plek', route: '/praatplaat/plek', component: 'PraatplaatSelectScreen' }, async (p) => {
          await btn(p, 'Starten').click();
          await p.waitForURL(/praatplaat\/plek/);
          await p.waitForTimeout(1200);
        });
        await a.step({ id: 'k-22-praatplaat-plek-gekozen', name: 'Praatplaat: plek gekozen', route: '/praatplaat/plek', component: 'PraatplaatSelectScreen' }, async (p) => {
          const box = await p.locator('img').first().boundingBox();
          await p.mouse.click((box?.x ?? 0) + (box?.width ?? 200) * 0.45, (box?.y ?? 0) + (box?.height ?? 200) * 0.55);
          await btn(p, 'Ga verder').waitFor();
        });
        await btn(page, 'Ga verder').click();
        await page.waitForTimeout(800);
        await a.step({ id: 'k-23-praatplaat-na-plek', name: 'Na plekkeuze (kaart of locatie)', route: 'na Ga verder', component: 'MapView' }, async () => { await page.waitForTimeout(500); });
        if (/kaart/.test(page.url())) await collectOnMap(page, 4);
        await addClips(page);
        await a.step({ id: 'k-24-studio-praatplaat-beeld', name: 'Studio met praatplaat (tab Beeld, ingezoomd)', route: '/studio → Beeld', component: 'StorytellingPanel' }, async (p) => {
          const tab = btn(p, /^Beeld$/);
          if (await tab.isVisible()) await tab.click();
          await p.waitForTimeout(1000);
        });
        await a.step({ id: 'k-25-studio-praatplaat-geluiden', name: 'Studio met praatplaat (tab Geluiden)', route: '/studio → Geluiden', component: 'StudioView' }, async (p) => {
          const tab = btn(p, /^Geluiden$/);
          if (await tab.isVisible()) await tab.click();
          await p.waitForTimeout(500);
        });
        await a.step({ id: 'k-26-podium-praatplaat', name: 'Podium bij praatplaat', route: '/podium', component: 'StageView · StageVisual' }, async (p) => {
          await btn(p, 'Naar Podium').click();
          await p.waitForURL(/\/podium/);
          await p.waitForTimeout(1500);
        });
      } finally {
        a.finish();
      }
    });

    test('storyboard-opdracht', async ({ page }) => {
      const a = new Audit(page, vp, 'Leerling · klascode: storyboard', 'klas-storyboard');
      try {
        await prepare(page);
        await mockRpc(page, { get_active_assignment: assignmentRow('storyboard'), get_class_by_code: CLASS });
        await a.step({ id: 'k-30-landing-storyboard', name: 'Opdracht-landing: storyboard', route: '/opdracht', component: 'AssignmentLandingScreen' }, async (p) => {
          await enterCode(p);
          await btn(p, 'Starten').waitFor();
          await p.waitForTimeout(600);
        });
        await btn(page, 'Starten').click();
        await collectOnMap(page, 4);
        await addClips(page);
        await a.step({ id: 'k-31-studio-storyboard-beeld', name: 'Studio met storyboard (tab Beeld)', route: '/studio → Beeld', component: 'StorytellingPanel · StorytellingFilmstrip' }, async (p) => {
          const tab = btn(p, /^Beeld$/);
          if (await tab.isVisible()) await tab.click();
          await p.waitForTimeout(1000);
        });
        await a.step({ id: 'k-32-studio-storyboard-geluiden', name: 'Studio met storyboard (tab Geluiden)', route: '/studio → Geluiden', component: 'StudioView' }, async (p) => {
          const tab = btn(p, /^Geluiden$/);
          if (await tab.isVisible()) await tab.click();
          await p.waitForTimeout(500);
        });
        await a.step({ id: 'k-33-podium-storyboard', name: 'Podium bij storyboard', route: '/podium', component: 'StageView · StageVisual' }, async (p) => {
          await btn(p, 'Naar Podium').click();
          await p.waitForURL(/\/podium/);
          await p.waitForTimeout(1500);
        });
      } finally {
        a.finish();
      }
    });

    test('template-opdracht en geen opdracht', async ({ page }) => {
      const a = new Audit(page, vp, 'Leerling · klascode: template', 'klas-template');
      try {
        await prepare(page);
        await page.goto('/');
        const comp = await buildComposition(page, { clips: 3 });
        const rpc = await mockRpc(page, { get_active_assignment: assignmentRow('template', {}, comp), get_class_by_code: CLASS });
        await a.step({ id: 'k-40-landing-template', name: 'Opdracht-landing: template', route: '/opdracht', component: 'AssignmentLandingScreen' }, async (p) => {
          await enterCode(p);
          await btn(p, 'Starten').waitFor();
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'k-41-studio-template', name: 'Studio met template (vergrendelde clips + banner)', route: '/studio', component: 'StudioView' }, async (p) => {
          await btn(p, 'Starten').click();
          await p.waitForURL(/\/studio/);
          await p.waitForTimeout(1500);
        });
        rpc.set({ get_active_assignment: [] });
        await a.step({ id: 'k-42-landing-geen-opdracht', name: 'Klas zonder opdracht ("Nog geen opdracht klaar")', route: '/opdracht', component: 'AssignmentLandingScreen' }, async (p) => {
          await p.evaluate(async () => { const { useAppStore } = await import('/src/stores/appStore.ts'); useAppStore.getState().goToStart(); });
          await p.waitForTimeout(500);
          await enterCode(p, '1234');
          await p.getByText('Nog geen opdracht klaar').waitFor();
        });
      } finally {
        a.finish();
      }
    });
  });
}
