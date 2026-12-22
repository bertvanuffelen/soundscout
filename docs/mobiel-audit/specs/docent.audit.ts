/**
 * Mobiele audit — docentschermen (alleen navigeren, fotograferen, meten).
 *
 * Tegen een nep-Supabase (docentMock.ts): inloggen via het echte formulier
 * met nepgegevens; er is geen echte backend en geen echt wachtwoord.
 *
 *   CI=1 AUDIT_PORT=5198 npx playwright test -c playwright.audit.config.ts docent --workers=1
 */
import { test, type Page } from '@playwright/test';
import { Audit, VIEWPORTS, prepare, closeDialog, type Viewport } from './audit';
import { seed, mockTeacherBackend, login, type Db } from './docentMock';

const T = 6000;
const btn = (p: Page, name: string | RegExp, nth = 0) =>
  p.getByRole('button', { name, exact: typeof name === 'string' }).nth(nth);
const tab = (p: Page, name: RegExp) => p.getByRole('tab', { name }).first();
const dialog = (p: Page) => p.locator('[role="dialog"]').last();

async function openDashboard(page: Page, db: Db = seed()): Promise<Db> {
  await prepare(page);
  await mockTeacherBackend(page, db);
  await page.goto('/docent');
  await login(page);
  await tab(page, /Mijn klassen/).waitFor({ timeout: 15000 });
  return db;
}

/** Open de klaspagina van een klas vanuit het dashboard (op naam). */
async function openClass(page: Page, name: string): Promise<void> {
  const hero = page.getByRole('heading', { name: new RegExp(`^${name}`) });
  if (await hero.count()) {
    await btn(page, 'Open klas', 0).click({ timeout: T });
  } else {
    await page.locator('li, article, section, div').filter({ hasText: name }).filter({ has: btn(page, 'Open klas') }).last()
      .getByRole('button', { name: 'Open klas', exact: true }).click({ timeout: T });
  }
  await tab(page, /1 · Klaarzetten/).waitFor({ timeout: 10000 });
}

async function run(page: Page, vp: Viewport, flow: string, fileKey: string, body: (a: Audit) => Promise<void>) {
  const audit = new Audit(page, vp, flow, fileKey);
  try {
    await body(audit);
  } finally {
    audit.finish();
  }
}

for (const vp of VIEWPORTS) {
  test.describe(`docent · ${vp.id}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    // --- Inloggen ---
    test('inloggen', async ({ page }) => {
      await run(page, vp, 'Docent · inloggen', 'docent-inloggen', async (a) => {
        await prepare(page);
        await mockTeacherBackend(page, seed());
        await a.step({ id: 'd-01-login', name: 'Inloggen', route: '/docent', component: 'TeacherLogin' }, async (p) => {
          await p.goto('/docent');
          await p.getByLabel('E-mailadres').waitFor();
        });
        await a.step({ id: 'd-02-login-ingevuld', name: 'Inloggen — ingevuld, toetsenbordfocus', route: '/docent', component: 'TeacherLogin' }, async (p) => {
          await p.getByLabel('E-mailadres').fill('docent@example.test');
          await p.getByLabel('Wachtwoord').fill('e2e-wachtwoord');
        });
        await a.step({ id: 'd-03-registreren', name: 'Registreren', route: '/docent → Registreer hier', component: 'TeacherRegister' }, async (p) => {
          await btn(p, 'Registreer hier').click({ timeout: T });
          await p.getByLabel(/Naam|naam/).first().waitFor({ timeout: T });
        });
        await a.step({ id: 'd-04-wachtwoord-vergeten', name: 'Wachtwoord vergeten', route: '/docent → Wachtwoord vergeten?', component: 'TeacherForgotPassword' }, async (p) => {
          await p.goto('/docent');
          await btn(p, 'Wachtwoord vergeten?').click({ timeout: T });
          await p.getByLabel('E-mailadres').waitFor({ timeout: T });
        });
      });
    });

    // --- Dashboard ---
    test('dashboard', async ({ page }) => {
      await run(page, vp, 'Docent · dashboard', 'docent-dashboard', async (a) => {
        await a.step({ id: 'd-10-dashboard-leeg', name: 'Dashboard — nieuwe docent, nog geen klassen', route: '/docent', component: 'TeacherDashboard' }, async (p) => {
          await openDashboard(p, seed({ empty: true }));
        });
        await a.step({ id: 'd-11-nieuwe-klas-modal', name: 'Nieuwe klas (modal)', route: '/docent → Nieuwe klas', component: 'CreateClassModal' }, async (p) => {
          await p.getByRole('button', { name: /Nieuwe klas|Maak je eerste klas|Eerste klas/ }).first().click({ timeout: T });
          await p.getByLabel('Klasnaam').waitFor({ timeout: T });
          await p.getByLabel('Klasnaam').fill('Groep 6A');
        });
        await closeDialog(page);

        // Gevuld dashboard: opnieuw inloggen met de volle gegevens
        await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
        await page.unroute(/\/__e2e-supabase\//);
        await a.step({ id: 'd-12-dashboard-klassen', name: 'Dashboard — Mijn klassen (3 klassen)', route: '/docent', component: 'TeacherDashboard · ClassesToday' }, async (p) => {
          await mockTeacherBackend(p, seed());
          await p.goto('/docent');
          await login(p);
          await p.getByText('Groep 6A').first().waitFor({ timeout: 15000 });
        });
        await a.step({ id: 'd-13-codebord-dashboard', name: 'Code op het bord (vanaf dashboard)', route: '/docent → Code op het bord', component: 'ClassCodeBoard' }, async (p) => {
          await btn(p, 'Code op het bord').click({ timeout: T });
          await btn(p, 'Naar de klas').waitFor({ timeout: T });
        });
        await a.step({ id: 'd-14-codebord-instellingen', name: 'Codebord — Instellingen (modal)', route: '/docent → Code op het bord → Instellingen', component: 'LiveAssignmentSettings · PeerReviewSettings' }, async (p) => {
          await btn(p, 'Instellingen').click({ timeout: T });
          await p.getByRole('heading', { name: 'Instellingen' }).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await page.goto('/docent');
        await tab(page, /Mijn klassen/).waitFor({ timeout: 15000 });

        await a.step({ id: 'd-15-dashboard-eigen-materiaal', name: 'Dashboard — Eigen materiaal', route: '/docent → tab Eigen materiaal', component: 'TeacherDashboard · TemplateCard' }, async (p) => {
          await tab(p, /Eigen materiaal/).click({ timeout: T });
          await p.getByText('Mijn templates').waitFor({ timeout: T });
          await p.evaluate(() => window.scrollTo(0, 0));
          await p.waitForTimeout(300);
        });
        await a.step({ id: 'd-16-opdrachtkaart-editor', name: 'Nieuwe opdrachtkaart (modal)', route: '/docent → Eigen materiaal → Nieuwe opdrachtkaart', component: 'AssignmentCardEditorModal' }, async (p) => {
          await btn(p, 'Nieuwe opdrachtkaart').click({ timeout: T });
          await p.getByRole('heading', { name: 'Nieuwe opdrachtkaart' }).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await a.step({ id: 'd-17-opdrachtkaart-bewerken', name: 'Opdrachtkaart bewerken (modal, gevuld)', route: '/docent → Eigen materiaal → Bewerken', component: 'AssignmentCardEditorModal' }, async (p) => {
          await btn(p, 'Bewerken', 0).click({ timeout: T });
          await dialog(p).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await a.step({ id: 'd-18-template-uitleg', name: 'Nieuwe template — uitleg (modal)', route: '/docent → Eigen materiaal → Nieuwe template', component: 'TeacherDashboard' }, async (p) => {
          await btn(p, 'Nieuwe template').click({ timeout: T });
          await p.getByRole('heading', { name: 'Template maken' }).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await a.step({ id: 'd-19-materiaal-verwijderen', name: 'Eigen materiaal verwijderen — bevestiging', route: '/docent → Eigen materiaal → prullenbak', component: 'Eigen materiaal · Modal' }, async (p) => {
          await p.getByRole('button', { name: /[Vv]erwijder/ }).last().click({ timeout: T });
          await dialog(p).waitFor({ timeout: T });
        });
        await closeDialog(page);
      });
    });

    // --- Opdracht-wizard ---
    test('opdracht-wizard', async ({ page }) => {
      await run(page, vp, 'Docent · opdracht-wizard', 'docent-wizard', async (a) => {
        await openDashboard(page);
        await a.step({ id: 'd-20-wizard-stap1', name: 'Wizard stap 1 — zelf samenstellen', route: '/docent → Opdracht kiezen', component: 'AssignmentWizard' }, async (p) => {
          await btn(p, 'Opdracht kiezen').click({ timeout: T });
          await p.getByText('Wat gaan je leerlingen doen?').waitFor({ timeout: T });
        });
        await a.step({ id: 'd-21-wizard-stap1-lessen', name: 'Wizard stap 1 — kant-en-klare les', route: 'wizard → tab Kant-en-klare les', component: 'AssignmentWizard' }, async (p) => {
          await tab(p, /Kant-en-klare/).click({ timeout: T });
          await p.getByRole('button', { name: /^Robotfabriek/ }).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-22-wizard-bron-praatplaat', name: 'Wizard stap 1 — bron kiezen (praatplaat)', route: 'wizard → Samen één plaat verklanken', component: 'AssignmentWizard · SourceGrid' }, async (p) => {
          await tab(p, /Zelf samenstellen/).click({ timeout: T });
          await p.getByRole('button', { name: /Samen één plaat verklanken/ }).click({ timeout: T });
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'd-23-wizard-bron-vrij', name: 'Wizard stap 1 — bron kiezen (vrij componeren)', route: 'wizard → Vrij componeren', component: 'AssignmentWizard · SourceGrid' }, async (p) => {
          await p.getByRole('button', { name: /^Vrij componeren/ }).click({ timeout: T });
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'd-24-wizard-bron-template', name: 'Wizard stap 1 — bron kiezen (template)', route: 'wizard → Een begin afmaken', component: 'AssignmentWizard · SourceGrid' }, async (p) => {
          await p.getByRole('button', { name: /Een begin afmaken/ }).click({ timeout: T });
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'd-25-wizard-bron-storyboard', name: 'Wizard stap 1 — bron gekozen (storyboard)', route: 'wizard → Een verhaal op muziek zetten', component: 'AssignmentWizard · SourceGrid' }, async (p) => {
          await p.getByRole('button', { name: /Een verhaal op muziek zetten/ }).click({ timeout: T });
          await p.getByRole('button', { name: /^Verspringen/ }).click({ timeout: T });
          await p.waitForTimeout(400);
        });
        await a.step({ id: 'd-26-wizard-stap2', name: 'Wizard stap 2 — instellingen + leerlingvoorbeeld', route: 'wizard → Volgende', component: 'AssignmentWizard · AssignmentSettingsFields · StudentPreview' }, async (p) => {
          await btn(p, 'Volgende', 0).click({ timeout: T });
          await btn(p, 'Zet klaar').waitFor({ timeout: T });
        });
        await a.step({ id: 'd-27-wizard-stap3-codebord', name: 'Wizard stap 3 — code op het bord', route: 'wizard → Zet klaar', component: 'ClassCodeBoard' }, async (p) => {
          await btn(p, 'Zet klaar').click({ timeout: T });
          await btn(p, 'Naar de klas').waitFor({ timeout: 10000 });
        });
        await a.step({ id: 'd-28-wizard-naar-klas', name: 'Na de wizard — klaspagina (tijdens de les)', route: 'wizard → Naar de klas', component: 'ClassDetail · ClassLiveTab' }, async (p) => {
          await btn(p, 'Naar de klas').click({ timeout: T });
          await tab(p, /2 · Tijdens de les/).waitFor({ timeout: T });
        });
      });
    });

    // --- Klaspagina ---
    test('klaspagina', async ({ page }) => {
      await run(page, vp, 'Docent · klaspagina', 'docent-klas', async (a) => {
        await openDashboard(page);
        await a.step({ id: 'd-30-klas-live', name: 'Klaspagina — 2 · Tijdens de les (ingeleverd)', route: '/docent → Open klas', component: 'ClassDetail · ClassLiveTab' }, async (p) => {
          await openClass(p, 'Groep 6A');
          await p.getByRole('button', { name: /^Robin/ }).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-31-klas-live-bezig', name: 'Klaspagina — Tijdens de les (nog bezig)', route: 'klas → tab nog bezig', component: 'ClassLiveTab' }, async (p) => {
          await tab(p, /nog bezig/).click({ timeout: T });
          await p.getByRole('button', { name: /^Yara/ }).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-32-inzending-speler', name: 'Inzending bekijken (in bewerking) — teacher-review', route: 'klas → nog bezig → Yara', component: 'SubmissionPlayer · PresentationSurface (teacher-review)' }, async (p) => {
          await p.getByRole('button', { name: /^Yara/ }).click({ timeout: T });
          await btn(p, 'Sluiten').waitFor({ timeout: 10000 });
          await p.waitForTimeout(1500);
        });
        await btn(page, 'Sluiten').click({ timeout: T }).catch(() => undefined);
        await a.step({ id: 'd-33-les-afronden', name: 'Les afronden — bevestiging', route: 'klas → Les afronden', component: 'ClassLiveTab · Modal' }, async (p) => {
          await tab(p, /ingeleverd/).click({ timeout: T }).catch(() => undefined);
          await btn(p, 'Les afronden').click({ timeout: T });
          await p.getByRole('heading', { name: 'Les afronden?' }).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await a.step({ id: 'd-34-klas-klaarzetten', name: 'Klaspagina — 1 · Klaarzetten (opdracht + leerlingcodes)', route: 'klas → tab 1 · Klaarzetten', component: 'ClassPrepareTab · ClassMembersPanel' }, async (p) => {
          await tab(p, /1 · Klaarzetten/).click({ timeout: T });
          await p.getByRole('heading', { name: 'Leerlingcodes' }).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-35-klas-meer-opties', name: 'Klaarzetten — Meer opties open (instellingen + peer review)', route: 'klas → Klaarzetten → Meer opties', component: 'LiveAssignmentSettings · PeerReviewSettings' }, async (p) => {
          await btn(p, 'Meer opties').click({ timeout: T });
          await btn(p, 'Klas verwijderen…').waitFor({ timeout: T });
          await btn(p, 'Meer opties').scrollIntoViewIfNeeded();
        });
        await a.step({ id: 'd-36-klas-verwijderen', name: 'Klas verwijderen — bevestiging', route: 'klas → Meer opties → Klas verwijderen…', component: 'Modal' }, async (p) => {
          await btn(p, 'Klas verwijderen…').click({ timeout: T });
          await p.getByRole('heading', { name: /verwijderen\?/ }).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await a.step({ id: 'd-37-zoals-leerlingen', name: 'Zoals leerlingen het zien (modal)', route: 'klas → Klaarzetten → Zoals leerlingen het zien', component: 'StudentViewModal' }, async (p) => {
          await btn(p, 'Zoals leerlingen het zien').click({ timeout: T });
          await p.getByRole('heading', { name: 'Zoals leerlingen het zien' }).waitFor({ timeout: T });
          await p.waitForTimeout(800);
        });
        await closeDialog(page);
        await a.step({ id: 'd-38-opdracht-stoppen', name: 'Opdracht stoppen — bevestiging', route: 'klas → Klaarzetten → Opdracht stoppen…', component: 'Modal' }, async (p) => {
          await btn(p, 'Opdracht stoppen…').click({ timeout: T });
          await p.getByRole('heading', { name: 'Opdracht stoppen?' }).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await a.step({ id: 'd-39-codebord-klas', name: 'Op het bord (vanaf klaspagina)', route: 'klas → Op het bord', component: 'ClassCodeBoard' }, async (p) => {
          await btn(p, 'Op het bord').click({ timeout: T });
          await btn(p, 'Naar de klas').waitFor({ timeout: T });
        });
        await btn(page, 'Naar de klas').click({ timeout: T }).catch(() => undefined);

        await a.step({ id: 'd-40-klas-terugkijken', name: 'Klaspagina — 3 · Terugkijken (eerdere opdrachten)', route: 'klas → tab 3 · Terugkijken', component: 'ClassReviewTab · PeerFeedbackOverview' }, async (p) => {
          await tab(p, /3 · Terugkijken/).click({ timeout: T });
          await btn(p, 'Bekijk alles').waitFor({ timeout: T });
        });
        await a.step({ id: 'd-41-meer-acties-menu', name: 'Terugkijken — Meer acties (menu)', route: 'klas → Terugkijken → Meer acties', component: 'ClassReviewTab' }, async (p) => {
          await btn(p, 'Meer acties', 1).click({ timeout: T });
          await p.getByRole('menuitem', { name: /Delen/ }).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-42-album-delen', name: 'Klas-album delen (modal)', route: 'klas → Meer acties → Delen met ouders', component: 'ShareAlbumModal' }, async (p) => {
          await p.getByRole('menuitem', { name: /Delen/ }).click({ timeout: T });
          await p.getByRole('heading', { name: 'Klas-album delen' }).waitFor({ timeout: T });
          await btn(p, 'Toon QR-code').waitFor({ timeout: T });
        });
        await a.step({ id: 'd-43-album-delen-qr', name: 'Klas-album delen — met QR-code', route: 'album delen → Toon QR-code', component: 'ShareAlbumModal' }, async (p) => {
          await btn(p, 'Toon QR-code').click({ timeout: T });
          await p.waitForTimeout(600);
        });
        await closeDialog(page);
        await a.step({ id: 'd-44-praatplaat-delen-keuze', name: 'Praatplaat delen — wat wil je delen? (modal)', route: 'klas → Meer acties (praatplaat) → Delen', component: 'ClassDetail · Modal' }, async (p) => {
          await btn(p, 'Meer acties', 2).click({ timeout: T });
          await p.getByRole('menuitem', { name: /Delen/ }).click({ timeout: T });
          await p.getByRole('heading', { name: 'Wat wil je delen?' }).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-45-praatplaat-delen', name: 'Praatplaat delen — het bord (modal)', route: 'Wat wil je delen? → Het bord', component: 'SharePraatplaatModal' }, async (p) => {
          await p.getByRole('button', { name: /^Het bord/ }).click({ timeout: T });
          await p.waitForTimeout(1200);
          await dialog(p).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await closeDialog(page);
        await a.step({ id: 'd-46-opdracht-uit-lijst', name: 'Opdracht uit de lijst halen — bevestiging', route: 'klas → Meer acties → Uit de lijst halen', component: 'Modal' }, async (p) => {
          await btn(p, 'Meer acties', 1).click({ timeout: T });
          await p.getByRole('menuitem', { name: /Uit de lijst/ }).click({ timeout: T });
          await p.getByRole('heading', { name: /uit je overzicht halen/ }).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await a.step({ id: 'd-47-peer-overzicht', name: 'Wat klasgenoten ervan vonden (modal)', route: 'klas → Terugkijken → Bekijk alles', component: 'PeerFeedbackOverview' }, async (p) => {
          await btn(p, 'Bekijk alles').click({ timeout: T });
          await btn(p, 'Presenteer top 3').waitFor({ timeout: T });
        });
        await a.step({ id: 'd-48-peer-overzicht-gegeven', name: 'Wat klasgenoten ervan vonden — Gegeven', route: 'peer-overzicht → Gegeven', component: 'PeerFeedbackOverview' }, async (p) => {
          await btn(p, 'Gegeven').click({ timeout: T });
          await p.waitForTimeout(400);
        });
        await closeDialog(page);

        await a.step({ id: 'd-49-presenteren-keuze', name: 'Presenteren — wat wil je presenteren? (modal)', route: 'klas → Presenteren', component: 'ClassDetail · Modal' }, async (p) => {
          await p.getByRole('button', { name: /^Presenteren/ }).first().click({ timeout: T });
          await p.getByRole('heading', { name: 'Wat wil je presenteren?' }).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-50-presenteren', name: 'Presenteren — teacher-present (storyboard, zijpaneel standaard)', route: 'Presenteren → Actieve opdracht', component: 'ClassPresentationView · PresentationSurface (teacher-present)' }, async (p) => {
          await p.getByRole('button', { name: /^Actieve opdracht/ }).click({ timeout: T });
          await btn(p, 'Afspelen').waitFor({ timeout: 15000 });
          await p.waitForTimeout(1500);
        });
        await a.step({ id: 'd-51-presenteren-feedback', name: 'Presenteren — feedbackrij open', route: 'presenteren → Feedback geven', component: 'PresentationSurface · FeedbackPanel' }, async (p) => {
          await btn(p, 'Feedback geven').click({ timeout: T });
          await btn(p, 'Feedback versturen').waitFor({ timeout: T });
        });
        await a.step({ id: 'd-52-presenteren-montage', name: 'Presenteren — montagelijn open', route: 'presenteren → Open montage', component: 'PresentationSurface' }, async (p) => {
          await btn(p, 'Feedback geven').click({ timeout: T }).catch(() => undefined);
          await btn(p, 'Open montage').click({ timeout: T });
          await p.waitForTimeout(800);
        });
        await btn(page, 'Sluiten').click({ timeout: T }).catch(() => undefined);
      });
    });

    // --- Klaspagina: lege klas + praatplaat-klas ---
    test('klaspagina-overig', async ({ page }) => {
      await run(page, vp, 'Docent · klaspagina', 'docent-klas-overig', async (a) => {
        await openDashboard(page);
        await a.step({ id: 'd-55-klas-leeg', name: 'Klaspagina — nog niets klaargezet', route: '/docent → Open klas (Groep 5)', component: 'ClassDetail · ClassPrepareTab' }, async (p) => {
          await openClass(p, 'Groep 5');
          await p.getByText(/Er staat nog niets klaar/).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-56-klascode-overlay', name: 'Klascode groot (overlay, zonder opdracht)', route: 'lege klas → Op het bord', component: 'ClassCodeOverlay' }, async (p) => {
          await btn(p, 'Op het bord').click({ timeout: T });
          await p.getByRole('heading', { name: 'Klascode' }).waitFor({ timeout: T });
        });
        await btn(page, 'Sluiten').click({ timeout: 3000 }).catch(() => undefined);
        // Liggend ligt de knop Sluiten onder de regel "Druk op ESC…": dan sluit Escape
        if (await page.getByRole('heading', { name: 'Klascode' }).isVisible().catch(() => false)) await page.keyboard.press('Escape');
        await page.getByRole('heading', { name: 'Klascode' }).waitFor({ state: 'hidden', timeout: T }).catch(() => undefined);
        await a.step({ id: 'd-57-leerlingcodes-maken', name: 'Leerlingcodes — net aangemaakt', route: 'lege klas → Maak codes', component: 'ClassMembersPanel' }, async (p) => {
          await btn(p, 'Maak codes').click({ timeout: T });
          await btn(p, 'Print kaartjes').waitFor({ timeout: T });
          await btn(p, 'Print kaartjes').scrollIntoViewIfNeeded();
        });
        await btn(page, 'Overzicht').click({ timeout: T }).catch(() => undefined);
        await tab(page, /Mijn klassen/).waitFor({ timeout: T }).catch(() => undefined);

        await a.step({ id: 'd-58-klas-praatplaat-live', name: 'Klaspagina — praatplaat-opdracht (tijdens de les, lange klasnaam)', route: '/docent → Open klas (Groep 7B)', component: 'ClassDetail · ClassLiveTab' }, async (p) => {
          await openClass(p, 'Groep 7B');
          await p.getByRole('button', { name: /^Robin/ }).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-59-klas-praatplaat-klaarzetten', name: 'Klaspagina — praatplaat klaarzetten (thema + plekken tonen)', route: 'klas (praatplaat) → tab 1 · Klaarzetten → Meer opties', component: 'ClassPrepareTab · LiveAssignmentSettings' }, async (p) => {
          await tab(p, /1 · Klaarzetten/).click({ timeout: T });
          await btn(p, 'Meer opties').click({ timeout: T });
          await p.waitForTimeout(500);
        });
        await a.step({ id: 'd-60-praatplaat-bord', name: 'Praatplaat presenteren — het bord (teacher-present)', route: 'klas (praatplaat) → Presenteren', component: 'PraatplaatViewer · PresentationSurface (interactiveBoard)' }, async (p) => {
          await p.getByRole('button', { name: /^Presenteren/ }).first().click({ timeout: T });
          const choice = p.getByRole('button', { name: /^Actieve opdracht/ });
          if (await choice.count()) await choice.click({ timeout: T });
          await btn(p, 'Sluiten').waitFor({ timeout: 15000 });
          await p.waitForTimeout(2000);
        });
        await btn(page, 'Sluiten').click({ timeout: T }).catch(() => undefined);
        await a.step({ id: 'd-61-praatplaat-terugkijken', name: 'Klaspagina — praatplaat terugkijken', route: 'klas (praatplaat) → tab 3 · Terugkijken', component: 'ClassReviewTab' }, async (p) => {
          await tab(p, /3 · Terugkijken/).click({ timeout: T });
          await btn(p, 'Meer acties', 0).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-62-praatplaat-bekijken', name: 'Praatplaat bekijken vanuit terugkijken', route: 'klas (praatplaat) → Terugkijken → Bekijk', component: 'PraatplaatViewer' }, async (p) => {
          await btn(p, 'Bekijk', 0).click({ timeout: T });
          await btn(p, 'Sluiten').waitFor({ timeout: 15000 });
          await p.waitForTimeout(2000);
        });
      });
    });

    // --- Feedback ---
    test('feedback', async ({ page }) => {
      await run(page, vp, 'Docent · feedback', 'docent-feedback', async (a) => {
        await openDashboard(page);
        await openClass(page, 'Groep 6A');
        await a.step({ id: 'd-65-feedback-werklijst', name: 'Feedback geven — werklijst', route: 'klas → Feedback geven', component: 'FeedbackWorklist' }, async (p) => {
          await p.getByRole('button', { name: /^Feedback geven/ }).first().click({ timeout: T });
          await p.getByRole('heading', { name: 'Feedback geven' }).waitFor({ timeout: T });
          await p.getByRole('button', { name: /^Robin/ }).first().waitFor({ timeout: T });
          await p.waitForTimeout(1200);
        });
        await a.step({ id: 'd-66-feedback-formulier', name: 'Feedback geven — formulier ingevuld', route: 'werklijst → compliment + niveau + tip', component: 'FeedbackWorklist · QuickStickers' }, async (p) => {
          // Op telefoonformaat is de werklijst een uitklaplijst: eerst een leerling openen
          if (!(await btn(p, 'Opslaan & volgende').isVisible().catch(() => false))) {
            await p.getByRole('button', { name: /^Robin/ }).first().click({ timeout: T });
          }
          await btn(p, 'Opslaan & volgende').waitFor({ timeout: T });
          await p.getByRole('radio', { name: 'Lekker ritme!' }).click({ timeout: T });
          await p.getByRole('button', { name: 'Begin rustig en bouw op.' }).click({ timeout: T });
          await btn(p, 'Opslaan & volgende').scrollIntoViewIfNeeded();
        });
        await a.step({ id: 'd-67-feedback-alles', name: 'Feedback geven — filter Alles', route: 'werklijst → Alles (5)', component: 'FeedbackWorklist' }, async (p) => {
          await p.getByRole('button', { name: /^Alles/ }).click({ timeout: T });
          await p.getByRole('button', { name: /^Noor/ }).scrollIntoViewIfNeeded();
          await p.getByRole('button', { name: /^Noor/ }).click({ timeout: T });
          await p.waitForTimeout(800);
        });
        await a.step({ id: 'd-68-feedback-tijdlijn-ingezoomd', name: 'Feedback geven — tijdlijn ingezoomd', route: 'werklijst → Inzoomen', component: 'FeedbackWorklist · Timeline (readOnly)' }, async (p) => {
          await btn(p, 'Inzoomen').click({ timeout: T });
          await btn(p, 'Inzoomen').click({ timeout: T }).catch(() => undefined);
          await btn(p, 'Inzoomen').scrollIntoViewIfNeeded();
          await p.waitForTimeout(800);
        });
        await a.step({ id: 'd-69-inzending-verwijderen', name: 'Inzending verwijderen — bevestiging', route: 'werklijst → Inzending verwijderen', component: 'Modal' }, async (p) => {
          await closeDialog(p);
          await btn(p, 'Inzending verwijderen').click({ timeout: T });
          await dialog(p).waitFor({ timeout: T });
        });
        await closeDialog(page);
      });
    });

    // --- Leskaarten ---
    test('leskaarten', async ({ page }) => {
      await run(page, vp, 'Docent · leskaarten', 'docent-leskaarten', async (a) => {
        await openDashboard(page);
        await a.step({ id: 'd-70-leskaarten', name: 'Lesideeën — lijst + detail (Robotfabriek)', route: '/docent → tab Lesideeën', component: 'LessonCardsTab' }, async (p) => {
          await tab(p, /Lesideeën/).click({ timeout: T });
          await btn(p, 'Nieuwe leskaart').waitFor({ timeout: T });
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'd-71-leskaarten-uitleg-dicht', name: 'Lesideeën — uitlegblok ingeklapt', route: 'Lesideeën → Zo werk je met lesideeën', component: 'HowItWorksSteps' }, async (p) => {
          await btn(p, 'Zo werk je met lesideeën').click({ timeout: T });
          await p.evaluate(() => window.scrollTo(0, 0));
          await p.waitForTimeout(500);
        });
        await a.step({ id: 'd-72-leskaart-detail-eigen', name: 'Lesideeën — eigen leskaart gekozen (met fasen)', route: 'Lesideeën → Hard en zacht in de stad', component: 'LessonCardsTab' }, async (p) => {
          await p.getByRole('button', { name: /^Hard en zacht in de stad/ }).click({ timeout: T });
          await p.getByRole('heading', { name: 'Hard en zacht in de stad' }).waitFor({ timeout: T });
          await p.getByRole('heading', { name: 'Hard en zacht in de stad' }).scrollIntoViewIfNeeded();
        });
        await a.step({ id: 'd-73-leskaart-filter', name: 'Lesideeën — filter Groep 7-8', route: 'Lesideeën → Groep 7-8', component: 'LessonCardsTab' }, async (p) => {
          await btn(p, 'Groep 7-8').click({ timeout: T });
          await p.waitForTimeout(400);
          await btn(p, 'Groep 7-8').scrollIntoViewIfNeeded();
        });
        await btn(page, 'Alle').click({ timeout: T }).catch(() => undefined);
        await a.step({ id: 'd-74-leskaart-activeren', name: 'Leskaart klaarzetten — voor welke klas? (modal)', route: 'Lesideeën → Zet klaar voor een klas', component: 'ActivateLessonCardModal' }, async (p) => {
          await p.getByRole('button', { name: /^Verspringen/ }).click({ timeout: T });
          await btn(p, 'Zet klaar voor een klas').click({ timeout: T });
          await p.getByRole('heading', { name: 'Voor welke klas?' }).waitFor({ timeout: T });
        });
        await closeDialog(page);
        await a.step({ id: 'd-75-leskaart-editor', name: 'Nieuwe leskaart (modal) — bovenkant', route: 'Lesideeën → Nieuwe leskaart', component: 'LessonCardEditorModal' }, async (p) => {
          await btn(p, 'Nieuwe leskaart').click({ timeout: T });
          await p.getByRole('heading', { name: 'Nieuwe leskaart' }).waitFor({ timeout: T });
        });
        await a.step({ id: 'd-76-leskaart-editor-bron', name: 'Nieuwe leskaart — bron kiezen (platen met afbeelding)', route: 'Nieuwe leskaart → Kies een bron', component: 'LessonCardEditorModal · SourceGrid' }, async (p) => {
          await p.getByRole('button', { name: /^Kies een bron/ }).click({ timeout: T });
          await p.waitForTimeout(800);
        });
        await a.step({ id: 'd-77-leskaart-editor-ingevuld', name: 'Nieuwe leskaart — ingevuld (storyboard, eigen uitleg, fase)', route: 'Nieuwe leskaart → invullen', component: 'LessonCardEditorModal' }, async (p) => {
          await p.keyboard.press('Escape').catch(() => undefined);
          await p.getByRole('heading', { name: 'Nieuwe leskaart' }).waitFor({ timeout: T });
          await p.getByRole('button', { name: /^Een verhaal op muziek zetten/ }).click({ timeout: T });
          await p.getByPlaceholder('Bijv. Robotfabriek').fill('Verspringen met groep 6');
          await p.getByPlaceholder('Wat leren de leerlingen?').fill('Leerlingen bouwen spanning op naar de sprong.');
          await btn(p, 'Fase toevoegen').click({ timeout: T });
          await btn(p, 'Zelf maken').click({ timeout: T });
          await p.waitForTimeout(400);
        });
        await a.step({ id: 'd-78-leskaart-editor-leerling', name: 'Nieuwe leskaart — voorbeeld Leerling', route: 'Nieuwe leskaart → tab Leerling', component: 'LessonCardEditorModal · StudentPreview' }, async (p) => {
          await tab(p, /^Leerling/).click({ timeout: T });
          await p.waitForTimeout(500);
        });
        await closeDialog(page);
        await a.step({ id: 'd-79-leskaarten-uitleg-handleiding', name: 'Lesideeën — Uitleg openen (handleiding over de dashboardtab)', route: 'Lesideeën → Uitleg openen', component: 'TeacherGuideScreen (vanuit dashboard)' }, async (p) => {
          await p.goto('/docent');
          await tab(p, /Lesideeën/).click({ timeout: 15000 });
          if (!(await btn(p, 'Uitleg openen').isVisible().catch(() => false))) await btn(p, 'Zo werk je met lesideeën').click({ timeout: T });
          await btn(p, 'Uitleg openen', 0).click({ timeout: T });
          await p.locator('button[aria-expanded="true"]').first().waitFor({ timeout: T });
          await p.waitForTimeout(600);
        });
      });
    });

    // --- Handleiding ---
    test('handleiding', async ({ page }) => {
      await run(page, vp, 'Docent · handleiding', 'docent-handleiding', async (a) => {
        await prepare(page);
        await mockTeacherBackend(page, seed());
        await a.step({ id: 'd-80-handleiding', name: 'Handleiding — overzicht', route: '/handleiding', component: 'TeacherGuideScreen' }, async (p) => {
          await p.goto('/handleiding');
          await p.locator('button[aria-expanded]').first().waitFor({ timeout: 15000 });
        });
        await a.step({ id: 'd-81-handleiding-sectie', name: 'Handleiding — tweede sectie open', route: '/handleiding → tweede sectie', component: 'TeacherGuideScreen' }, async (p) => {
          const second = p.locator('button[aria-expanded]').nth(1);
          await second.click({ timeout: T });
          await second.scrollIntoViewIfNeeded();
          await p.waitForTimeout(500);
        });
        await a.step({ id: 'd-82-handleiding-sequencer', name: 'Handleiding — sectie met animatie (De sequencer)', route: '/handleiding?section=sequencer', component: 'TeacherGuideScreen · SoundScoutAnimation' }, async (p) => {
          await p.goto('/?screen=teacher-guide&section=sequencer');
          await p.locator('button[aria-expanded="true"]').first().waitFor({ timeout: 15000 });
          await p.locator('button[aria-expanded="true"]').first().scrollIntoViewIfNeeded();
          await p.locator('iframe').first().scrollIntoViewIfNeeded({ timeout: T }).catch(() => undefined);
          await p.waitForTimeout(1500);
        });
      });
    });
  });
}
