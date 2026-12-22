/** Mobiele audit — presenteren en gedeelde schermen. */
import { test, type Page } from '@playwright/test';
import { Audit, VIEWPORTS, prepare } from './audit';
import { mockRpc, buildComposition } from './mock';

const btn = (page: Page, name: string | RegExp) => page.getByRole('button', { name });

async function mount(page: Page, opts: Record<string, unknown>): Promise<void> {
  await page.goto('/uitleg');
  await page.waitForTimeout(400);
  await page.evaluate(async (o) => {
    const m = await import('/docs/mobiel-audit/specs/harness.tsx');
    m.mountAudit(o as never);
  }, opts);
  await page.getByLabel('Presentatiemodus').first().waitFor({ timeout: 10000 });
  await page.waitForTimeout(1500);
}

for (const vp of VIEWPORTS) {
  test.describe(`presenteren · ${vp.id}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('presentatiescherm in alle modi', async ({ page }) => {
      const a = new Audit(page, vp, 'Presenteren · presentatiescherm', 'presenteren-surface');
      try {
        await prepare(page);
        await mockRpc(page);
        const r = 'PresentationSurface';
        await a.step({ id: 'p-01-public-een', name: 'Publiek, één soundscape (deellink)', route: 'mode=public', component: r }, (p) => mount(p, { mode: 'public', kind: 'free', count: 1 }));
        await a.step({ id: 'p-02-public-album', name: 'Publiek, album met 5 soundscapes', route: 'mode=public', component: r }, (p) => mount(p, { mode: 'public', kind: 'free', count: 5 }));
        await a.step({ id: 'p-03-public-album-zijpaneel', name: 'Publiek album, afspeellijst open', route: 'mode=public → Afspeellijst', component: r }, async (p) => {
          await btn(p, /Afspeellijst (openen|tonen)/).first().click();
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'p-04-public-storyboard', name: 'Publiek, storyboard (montagelijn dicht)', route: 'mode=public', component: r }, (p) => mount(p, { mode: 'public', kind: 'storyboard', count: 1 }));
        await a.step({ id: 'p-05-public-storyboard-montage', name: 'Publiek, storyboard met montagelijn open', route: 'mode=public → Montagelijn', component: r }, async (p) => {
          await btn(p, /Montagelijn tonen\/verbergen|Open montage/).first().click();
          await p.waitForTimeout(800);
        });
        await a.step({ id: 'p-06-peer', name: 'Peer (anoniem, beoordelen)', route: 'mode=peer', component: r }, (p) => mount(p, { mode: 'peer', kind: 'free', count: 1, peer: true }));
        await a.step({ id: 'p-07-docent-presenteren', name: 'Docent presenteert (6 inzendingen)', route: 'mode=teacher-present', component: r }, (p) => mount(p, { mode: 'teacher-present', kind: 'free', count: 6 }));
        await a.step({ id: 'p-08-docent-presenteren-zijpaneel', name: 'Docent presenteert, afspeellijst open', route: 'mode=teacher-present → Afspeellijst', component: r }, async (p) => {
          await btn(p, /Afspeellijst (openen|tonen)/).first().click();
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'p-09-docent-presenteren-storyboard', name: 'Docent presenteert storyboard, montagelijn open', route: 'mode=teacher-present', component: r }, async (p) => {
          await mount(p, { mode: 'teacher-present', kind: 'storyboard', count: 4 });
          await btn(p, /Montagelijn tonen\/verbergen|Open montage/).first().click();
          await p.waitForTimeout(800);
        });
        await a.step({ id: 'p-10-docent-presenteren-praatplaat', name: 'Docent presenteert praatplaat (bord met plekken)', route: 'mode=teacher-present + interactiveBoard', component: r }, (p) => mount(p, { mode: 'teacher-present', kind: 'praatplaat', count: 5 }));
        await a.step({ id: 'p-11-docent-nakijken', name: 'Docent bekijkt één inzending (montagelijn open)', route: 'mode=teacher-review', component: 'PresentationSurface · FeedbackPanel' }, async (p) => { await mount(p, { mode: 'teacher-review', kind: 'storyboard', count: 1 }); await btn(p, 'Feedback geven').first().waitFor(); await p.waitForTimeout(1200); });
        await a.step({ id: 'p-12-docent-nakijken-montage-dicht', name: 'Docent bekijkt één inzending (montagelijn dicht)', route: 'mode=teacher-review → Montagelijn', component: r }, async (p) => {
          await btn(p, 'Sluit montage').first().click();
          await p.waitForTimeout(700);
        });
        await a.step({ id: 'p-13-docent-nakijken-vrij', name: 'Docent bekijkt vrije soundscape (tijdlijn is het beeld)', route: 'mode=teacher-review', component: r }, (p) => mount(p, { mode: 'teacher-review', kind: 'free', count: 1 }));
      } finally {
        a.finish();
      }
    });

    test('gedeelde schermen via code', async ({ page }) => {
      const a = new Audit(page, vp, 'Presenteren · gedeelde links', 'presenteren-gedeeld');
      try {
        await prepare(page);
        await page.goto('/uitleg');
        const comp = await buildComposition(page, { clips: 4 });
        const sb = { ...comp, storyboardId: 'verspringen' };
        const subs = (data: unknown, pos = false) => ['Robin', 'Sam', 'Noor', 'Daan'].map((n, i) => ({
          id: `s${i}`, student_name: n, composition_name: ['Ochtend', 'Storm', 'Feest', 'Nacht'][i], composition_data: data,
          position_x: pos ? 0.2 + i * 0.18 : null, position_y: pos ? 0.35 + (i % 2) * 0.2 : null, created_at: '2026-12-01T10:00:00Z',
        }));
        await mockRpc(page, {
          get_shared_composition: (b: { p_code?: string }) => b?.p_code === 'NIETBEST' ? [] : [{ id: 'x', composition_name: 'Ochtend op de boerderij', student_name: 'Robin', composition_data: comp, share_code: 'AB12CD34', created_at: '2026-12-01T10:00:00Z' }],
          get_shared_class_album: { class_name: 'Groep 6a', assignment_type: 'storyboard', assignment_name: null, image_url: null, storyboard_ref: 'verspringen', free_theme_id: null, submissions: subs(sb) },
          get_shared_praatplaat: { praatplaat: { id: 'pp-1', name: 'Koningsdag', image_url: '/images/praatplaten/koningsdag.jpg', theme_id: 'basis', location_id: '' }, submissions: subs(comp, true) },
        });
        await a.step({ id: 'p-20-gedeeld-wachten', name: 'Gedeelde soundscape: tik om te luisteren', route: '/gedeeld/AB12CD34', component: 'SharedPlayer' }, async (p) => {
          await p.goto('/gedeeld/AB12CD34');
          await p.waitForTimeout(1800);
        });
        await a.step({ id: 'p-21-gedeeld-speler', name: 'Gedeelde soundscape: speler', route: '/gedeeld/AB12CD34', component: 'SharedPlayer → PresentationSurface (public)' }, async (p) => {
          await p.getByRole('button').filter({ hasText: /Luister|Speel|Open|Start/ }).first().click();
          await p.getByLabel('Presentatiemodus').first().waitFor({ timeout: 10000 });
          await p.waitForTimeout(1500);
        });
        await a.step({ id: 'p-22-gedeeld-niet-gevonden', name: 'Gedeelde soundscape: niet gevonden', route: '/gedeeld/NIETBEST', component: 'SharedPlayer' }, async (p) => {
          await p.goto('/gedeeld/NIETBEST');
          await p.getByText('Soundscape niet gevonden').first().waitFor();
        });
        await a.step({ id: 'p-23-album-wachten', name: 'Klasalbum: openingsscherm', route: '/album/ALBUM002', component: 'SharedAlbumViewer' }, async (p) => {
          await p.goto('/album/ALBUM002');
          await p.getByText('Groep 6a').first().waitFor();
          await p.waitForTimeout(800);
        });
        await a.step({ id: 'p-24-album-speler', name: 'Klasalbum: afspelen', route: '/album/ALBUM002', component: 'SharedAlbumViewer → PresentationSurface (public)' }, async (p) => {
          await btn(p, /Open het album/).click();
          await p.getByLabel('Presentatiemodus').first().waitFor({ timeout: 10000 });
          await p.waitForTimeout(1500);
        });
        await a.step({ id: 'p-25-praatplaat-wachten', name: 'Gedeelde praatplaat: openingsscherm', route: '/praatplaat/gedeeld/PPSHARE2', component: 'SharedPraatplaatViewer' }, async (p) => {
          await p.goto('/praatplaat/gedeeld/PPSHARE2');
          await btn(p, 'Luister naar de praatplaat').waitFor();
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'p-26-praatplaat-bord', name: 'Gedeelde praatplaat: bord met plekken', route: '/praatplaat/gedeeld/PPSHARE2', component: 'SharedPraatplaatViewer → PresentationSurface (public, interactiveBoard)' }, async (p) => {
          await btn(p, 'Luister naar de praatplaat').click();
          await p.getByLabel('Presentatiemodus').first().waitFor({ timeout: 10000 });
          await p.waitForTimeout(1500);
        });
      } finally {
        a.finish();
      }
    });
  });
}
