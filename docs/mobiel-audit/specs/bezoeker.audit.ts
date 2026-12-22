/** Mobiele audit — bezoeker: startscherm, taal, privacy, publieke pagina's. */
import { test } from '@playwright/test';
import { Audit, VIEWPORTS, prepare, closeDialog } from './audit';
import { mockRpc } from './mock';

for (const vp of VIEWPORTS) {
  test.describe(`bezoeker · ${vp.id}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('startscherm en publieke pagina\'s', async ({ page }) => {
      const a = new Audit(page, vp, 'Bezoeker', 'bezoeker');
      const btn = (name: string | RegExp) => page.getByRole('button', { name });
      try {
        await prepare(page);
        await mockRpc(page);

        await a.step({ id: 'b-01-start', name: 'Startscherm', route: '/', component: 'StartScreen' }, async (p) => {
          await p.goto('/');
          await btn('Nieuwe soundscape').waitFor();
        });
        await a.step({ id: 'b-02-start-engels', name: 'Startscherm na taalwissel (Engels)', route: '/ → English', component: 'StartHeader · LanguageSwitcher' }, async () => {
          await btn('English').click();
          await btn('New soundscape').waitFor();
        });
        await btn('Nederlands').click();
        await btn('Nieuwe soundscape').waitFor();

        await a.step({ id: 'b-03-privacy-modal', name: 'Privacy-venster', route: '/ → Privacy', component: 'PrivacyModal' }, async () => {
          await btn('Privacy').click();
          await page.getByText('Privacy & gegevens').first().waitFor();
        });
        await closeDialog(page);
        await a.step({ id: 'b-04-hulp-modal', name: 'Hulp / bug melden', route: '/ → Hulp nodig of bug melden?', component: 'FeedbackModal' }, async () => {
          await btn('Hulp nodig of bug melden?').click();
          await page.getByText('Hulp nodig?').first().waitFor();
        });
        await closeDialog(page);

        await a.step({ id: 'b-05-uitleg', name: 'Uitleg & video\'s', route: '/uitleg', component: 'TutorialScreen' }, async (p) => {
          await btn('Hoe werkt het?').click();
          await p.getByText('In 4 stappen aan de slag').waitFor();
          await p.waitForTimeout(1500);
        });

        await a.step({ id: 'b-06-docentenpagina', name: 'Publieke docentenpagina', route: '/teacher', component: 'TeacherLandingPage' }, async (p) => {
          await p.goto('/teacher');
          await p.locator('h1').first().waitFor();
          await p.waitForTimeout(1200);
        }, { settleMs: 1200 });
        await a.step({ id: 'b-07-over', name: 'Over SoundScout', route: '/over', component: 'AboutPage' }, async (p) => {
          await p.goto('/over');
          await p.locator('h1').first().waitFor();
        }, { settleMs: 900 });
        for (const [i, key] of ['drumbeat', 'sinterklaas'].entries()) {
          await a.step({ id: `b-0${8 + i}-les-${key}`, name: `Leskaart-pagina (${key})`, route: `/les/${key}/`, component: 'statische HTML (generate-les-pages)' }, async (p) => {
            await p.goto(`/les/${key}/index.html`);
            await p.locator('h1').first().waitFor();
          });
        }
        await a.step({ id: 'b-10-privacy-pagina', name: 'Privacypagina', route: '/privacy/', component: 'statische HTML' }, async (p) => {
          await p.goto('/privacy/index.html');
          await p.locator('h1').first().waitFor();
        });
        await a.step({ id: 'b-11-privacy-pagina-en', name: 'Privacypagina (Engels)', route: '/privacy/en/', component: 'statische HTML' }, async (p) => {
          await p.goto('/privacy/en/index.html');
          await p.locator('h1').first().waitFor();
        });
        await a.step({ id: 'b-12-composities-leeg', name: 'Mijn soundscapes (leeg)', route: '/composities', component: 'CompositionsView' }, async (p) => {
          await p.goto('/composities');
          await p.waitForTimeout(800);
        });
      } finally {
        a.finish();
      }
    });

    test('eerste bezoek: introductie', async ({ page }) => {
      const a = new Audit(page, vp, 'Bezoeker', 'bezoeker-intro');
      try {
        await prepare(page, { keepTips: true });
        await mockRpc(page);
        await a.step({ id: 'b-13-eerste-keer-intro', name: 'Eerste keer: "In 4 stappen"-introductie', route: '/ → Nieuwe soundscape (eerste keer)', component: 'OnboardingAnimation' }, async (p) => {
          await p.goto('/');
          await p.getByRole('button', { name: 'Nieuwe soundscape' }).click();
          await p.waitForTimeout(2500);
        });
      } finally {
        a.finish();
      }
    });
  });
}
