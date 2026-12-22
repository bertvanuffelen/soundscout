/* Naspelen van drie fouten (22-12-2026). Beschrijft wat de app NU doet. */
import { test, type Page } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { prepare } from '../helpers';
import { startServer } from './localServer.mjs';

const OUT = process.env.NASPEEL_OUT ?? 'e2e/.results-naspelen/shots';
mkdirSync(OUT, { recursive: true });
const shot = (page: Page, n: string) => page.screenshot({ path: `${OUT}/${n}.png` });
const say = (...a: unknown[]) => console.log('>>', ...a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))));

/** Zet geluiden van het basisthema op de tijdlijn (1 clip van `len` s op tel 0, en evt. meer) */
async function fill(page: Page, starts = [0, 4]) {
  await page.evaluate(async (st) => {
    const { samples } = await import('/src/data/themes/basis/samples.ts');
    const { useLibraryStore } = await import('/src/stores/libraryStore.ts');
    const { useTimelineStore } = await import('/src/stores/timelineStore.ts');
    const list = samples.slice(0, 2);
    useLibraryStore.getState().loadLibrary(list);
    st.forEach((b: number, i: number) => useTimelineStore.getState().addClip(i, { id: `c${Date.now()}${i}`, sampleId: list[i % 2].id, startBeat: b, trimStart: 0, trimEnd: 1 }, list));
  }, starts);
}
const goStage = (page: Page) => page.evaluate(async () => (await import('/src/stores/appStore.ts')).useAppStore.getState().goToStage());
const goStart = (page: Page) => page.evaluate(async () => (await import('/src/stores/appStore.ts')).useAppStore.getState().goToStart());
const state = (page: Page) => page.evaluate(async () => {
  const s = (await import('/src/stores/appStore.ts')).useAppStore.getState();
  return { screen: s.currentScreen, session: s.classSession && [s.classSession.assignmentType, s.classSession.assignmentId], sub: s.submissionId?.slice(0, 6) ?? null, title: s.compositionTitle, storyboard: s.activeStoryboard?.id ?? null };
});
const notices = async (page: Page) => (await page.locator('aside [role=status], aside [role=alert]').allTextContents()).map((s) => s.trim());

async function enterCode(page: Page, code: string) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ik heb een code' }).first().click();
  await page.locator('input').first().fill(code);
  await page.waitForTimeout(400);
}
async function startAssignment(page: Page) {
  await enterCode(page, '4827');
  const start = page.getByRole('button', { name: 'Starten' });
  if (!(await start.isVisible().catch(() => false))) await page.keyboard.press('Enter');
  await start.click();
  await page.waitForTimeout(1200);
}
async function openHand(page: Page, name: RegExp = /Lever in bij/) {
  const btn = page.getByRole('button', { name: /^(Lever in|Lever versie \d+ in)$/ });
  if (!(await btn.isVisible().catch(() => false))) await page.getByRole('button', { name }).first().click();
  return btn;
}
const setTitle = (page: Page, t: string) => page.getByLabel('Titel van je soundscape').first().fill(t);

test.beforeEach(async ({ page }) => { await prepare(page); page.on('dialog', (d) => d.accept()); });

async function teacherView(page: Page, prefix: string) {
  await page.goto('/?screen=teacher');
  await page.getByLabel('E-mailadres').fill('docent@example.test');
  await page.getByLabel('Wachtwoord').fill('e2e-wachtwoord');
  await page.getByRole('button', { name: 'Inloggen', exact: true }).click();
  await page.waitForTimeout(2500);
  await shot(page, `${prefix}-dashboard`);
  await page.getByRole('button', { name: 'Open klas' }).first().click();
  await page.waitForTimeout(1500);
  await shot(page, `${prefix}-klas`);
  await page.getByRole('button', { name: /Terugkijken/ }).or(page.getByRole('tab', { name: /Terugkijken/ })).first().click(); await page.waitForTimeout(600);
  await shot(page, `${prefix}-terugkijken`);
  say('docent, Terugkijken:', (await page.locator('body').innerText()).replace(/\n+/g, ' | ').slice(0, 1200));
}

for (const variant of ['al-ingeleverd', 'nog-niet-ingeleverd', 'via-bewaarcode'] as const) {
  test(`1 ${variant}`, async ({ page, browser }) => {
    const srv = await startServer(); say('overgeslagen migraties', srv.skipped);
    await srv.attach(page);
    await srv.activate('storyboard', 'schattenjacht');
    await startAssignment(page); say('na Starten', await state(page));
    await fill(page); await goStage(page); await page.waitForTimeout(800);
    await setTitle(page, 'Werk bij schattenjacht');
    if (variant !== 'nog-niet-ingeleverd') { await (await openHand(page)).click(); await page.waitForTimeout(1200); }
    else await page.evaluate(async () => (await import('/src/utils/unsavedWork.ts')).saveWorkLocally());
    say('meldingen eerste keer', await notices(page), 'rijen', await srv.submissions());

    await srv.activate('storyboard', 'kraken');
    await page.waitForTimeout(3500);
    if (variant === 'via-bewaarcode') {
      const code = (await srv.submissions())[0].save_code as string;
      await enterCode(page, code);
      await page.waitForTimeout(800); await shot(page, `1-${variant}-keuze`);
      const dlg = page.getByRole('dialog');
      await dlg.getByRole('button', { name: 'Open' }).click(); await page.waitForTimeout(1500);
      say('keuze', (await dlg.allInnerTexts()).join(' ').replace(/\n+/g, ' | ')); await shot(page, `1-${variant}-keuze`);
      await dlg.getByRole('button', { name: /podium|presentatie|feedback/i }).first().click({ timeout: 5000 });
    } else {
      await page.goto('/'); await page.waitForTimeout(600);
      await goStart(page);
      await page.getByRole('button', { name: /Mijn soundscapes/ }).first().click();
      const card = page.getByText('Werk bij schattenjacht').first();
      await card.click(); await page.waitForTimeout(800);
      const weg = page.getByRole('button', { name: /Weggooien|Bewaren/ }).first();
      if (await weg.isVisible().catch(() => false)) { say('vraag over onbewaard werk verscheen'); await weg.click(); }
      await page.waitForTimeout(600); await goStage(page);
    }
    await page.waitForTimeout(1500);
    say('heropend', await state(page), 'meldingen', await notices(page));
    await setTitle(page, 'Werk bij schattenjacht 2');
    await shot(page, `1-${variant}-voor-inleveren`);
    const b = await openHand(page); say('knop', await b.textContent());
    await b.click(); await page.waitForTimeout(900);
    say('NA INLEVEREN meldingen', await notices(page)); await shot(page, `1-${variant}-na-inleveren`);
    say('RIJEN', await srv.submissions(), 'actief', (await srv.as('aaaaaaaa-0000-4000-8000-0000000000a1', 'select storyboard_ref, is_active from class_assignments')).rows);
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, baseURL: 'http://localhost:5199', locale: 'nl-NL', serviceWorkers: 'block' });
    const tp = await ctx.newPage(); await prepare(tp); await srv.attach(tp);
    await teacherView(tp, `1-${variant}-docent`).catch((e) => say('docentscherm mislukt', String(e).slice(0, 300)));
    await ctx.close(); await srv.close();
  });
}

test('1 omgekeerd: vrij werk naar storyboard', async ({ page }) => {
  const srv = await startServer(); await srv.attach(page);
  await srv.activate('storyboard', 'kraken');
  await page.goto('/'); await page.getByRole('button', { name: 'Nieuwe soundscape' }).waitFor();
  await fill(page); await goStage(page); await page.waitForTimeout(800);
  await setTitle(page, 'Vrij werk'); say('voor', await state(page));
  const have = page.getByRole('button', { name: /Heb je een klascode/ });
  if (!(await have.isVisible().catch(() => false))) await page.getByRole('button', { name: /Bewaar je soundscape/ }).click();
  await have.click();
  await page.getByPlaceholder('0000').fill('4827'); await page.waitForTimeout(800);
  say('venster', (await page.getByRole('dialog').innerText()).replace(/\n+/g, ' | ')); await shot(page, '1-omgekeerd-venster');
  await page.getByRole('dialog').getByRole('button', { name: 'Lever in' }).click(); await page.waitForTimeout(1200);
  say('NA', await state(page), await notices(page), 'RIJEN', await srv.submissions()); await shot(page, '1-omgekeerd-na');
  await srv.close();
});

test('2 elfde soundscape', async ({ page }) => {
  const srv = await startServer(); await srv.attach(page);
  await srv.activate('free', 'basis');
  const names = () => page.evaluate(async () => (await import('/src/services/StorageService.ts')).storageService.getCompositions().map((c) => `${c.name}${c.submissionId ? ' (ingeleverd)' : ''}`).sort());
  for (let i = 1; i <= 11; i++) {
    const n = String(i).padStart(2, '0');
    await page.goto('/'); await page.getByRole('button', { name: 'Nieuwe soundscape' }).waitFor();
    // Nieuw kind op hetzelfde apparaat: schone lei, eerste twee zonder klas (alleen lokaal)
    await page.evaluate(async () => {
      const { useAppStore } = await import('/src/stores/appStore.ts'); useAppStore.getState().resetCompositionContext();
      (await import('/src/stores/timelineStore.ts')).useTimelineStore.getState().resetTimeline();
      (await import('/src/services/StorageService.ts')).storageService.clearSaveOnlineInfo();
    });
    await fill(page); await goStage(page); await page.waitForTimeout(500);
    await setTitle(page, `Kind ${n}`);
    if (i === 11) { say('VOOR elfde', await names()); await shot(page, '2-voor'); }
    if (i === 1) {
      // Alleen lokaal: via de vraag "Hier staat nog een soundscape" → Ik ben iemand anders
      await page.evaluate(async () => (await import('/src/utils/finishSession.ts')).setWorkAside());
    } else {
      const save = page.getByRole('button', { name: 'Bewaar', exact: true });
      if (!(await save.isVisible().catch(() => false))) await page.getByRole('button', { name: /Bewaar je soundscape/ }).click();
      await save.click(); await page.waitForTimeout(700);
    }
    if (i === 11) { say('NA elfde', await names(), 'meldingen', await notices(page), 'dialogen', await page.getByRole('dialog').count()); await shot(page, '2-na'); }
  }
  await page.waitForTimeout(500); await page.reload(); await page.waitForTimeout(1200);
  say('na herladen', await names());
  await goStart(page); await page.getByRole('button', { name: /Mijn soundscapes/ }).first().click(); await page.waitForTimeout(500);
  say('Mijn soundscapes toont Kind 01:', await page.getByText('Kind 01').count()); await shot(page, '2-lijst');
  await page.locator('main').evaluate((m) => m.ownerDocument.scrollingElement!.scrollTo(0, 9999)); await shot(page, '2-lijst-onder');
  await srv.close();
});

for (const mode of ['podium', 'volledig-scherm', 'docent-digibord'] as const) {
  test(`3 korte muziek: ${mode}`, async ({ page }) => {
    const srv = await startServer(); await srv.attach(page);
    await page.goto('/'); await page.getByRole('button', { name: 'Nieuwe soundscape' }).waitFor();
    await page.evaluate(async () => {
      const { findStoryboard } = await import('/src/data/storyboards.ts');
      const { initializeCompositionFromStoryboard } = await import('/src/utils/compositionInit.ts');
      await initializeCompositionFromStoryboard(findStoryboard('schattenjacht')!);
    });
    await fill(page, [0, 40]);
    say('tijdlijn', await page.evaluate(async () => { const s = (await import('/src/stores/timelineStore.ts')).useTimelineStore.getState(); return { totalBeats: s.totalBeats, bpm: s.bpm, sections: s.sections.map((x) => x.endBeat) }; }));
    if (mode === 'docent-digibord') {
      await page.evaluate(async () => (await import('/e2e/naspelen/boardHarness.tsx')).mountBoard());
    } else {
      await goStage(page); await page.waitForTimeout(1200);
      if (mode === 'volledig-scherm') await page.getByRole('button', { name: 'Luister', exact: true }).click();
    }
    await page.waitForTimeout(2500); await shot(page, `3-${mode}-begin`);
    const seen = async () => page.evaluate(() => [...new Set([...document.querySelectorAll('img')].filter((i) => { const r = i.getBoundingClientRect(); return r.width > 300 && getComputedStyle(i).opacity !== '0' && Number(getComputedStyle(i.parentElement!).opacity) > 0.5; }).map((i) => i.src.split('/').pop()))]);
    const play = page.getByRole('button', { name: /^(Afspelen|Speel af|Speel|Play|Start)/ }).last();
    say('playknoppen', await page.getByRole('button').evaluateAll((b) => b.map((x) => x.getAttribute('aria-label') || x.textContent?.trim()).filter(Boolean)));
    await play.click(); await page.waitForTimeout(500);
    say('knoppen tijdens spelen', await page.getByRole('button').evaluateAll((b) => b.map((x) => x.getAttribute('aria-label')).filter(Boolean)));
    const track: string[] = []; const t0 = Date.now(); let stopAt = 0;
    while (Date.now() - t0 < 40000) {
      const s = (await seen()).join('+');
      if (track[track.length - 1]?.split('@')[0] !== s) track.push(`${s}@${((Date.now() - t0) / 1000).toFixed(1)}s`);
      const playing = (await page.getByRole('button', { name: /^(Stop|Stoppen|Pauze|Pauzeren)$/ }).count()) > 0 ? 'started' : 'stopped';
      if (playing !== 'started' && !stopAt && Date.now() - t0 > 1500) { stopAt = (Date.now() - t0) / 1000; say('gestopt na', stopAt, 's'); await page.waitForTimeout(600); await shot(page, `3-${mode}-einde`); track.push(`${(await seen()).join('+')}@einde`); break; }
      await page.waitForTimeout(100);
    }
    say('BEELDEN', track, 'meldingen', await notices(page));
    await srv.close();
  });
}
