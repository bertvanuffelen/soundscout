/** Mobiele audit — leerling: startkeuzes, vrije reis (kaart → locatie → studio → podium). */
import { test, type Page } from '@playwright/test';
import { Audit, VIEWPORTS, prepare, closeDialog, dismiss } from './audit';
import { mockRpc } from './mock';

const btn = (page: Page, name: string | RegExp) => page.getByRole('button', { name });

/** Kies wereld → locatie → verzamel n geluiden. */
async function collect(page: Page, world: RegExp, locationTitle: string | null, n: number): Promise<void> {
  await btn(page, /Kies een wereld/).first().click();
  await btn(page, world).click();
  await page.waitForURL(/\/kaart/);
  await page.waitForTimeout(800);
  if (locationTitle) await page.getByTitle(locationTitle).click();
  else await page.locator('[title]').filter({ has: page.locator('img, svg') }).first().click();
  await page.locator('button.hotspot').first().waitFor({ timeout: 20000 });
  for (let i = 0; i < n; i++) {
    await page.locator('button.hotspot:not([disabled])').first().click({ force: true, timeout: 8000 });
    await page.waitForTimeout(350);
  }
}

/** Telefoon staand: maakknoppen zitten in de geluidenla — eerst openen. */
async function openSoundSheet(page: Page): Promise<void> {
  const closeClip = page.getByTestId('clip-bar-close');
  if (await closeClip.isVisible().catch(() => false)) await closeClip.click();
  const open = page.getByTestId('open-sound-sheet');
  if (await open.isVisible().catch(() => false)) {
    await open.click();
    await page.getByTestId('sound-sheet').waitFor();
  }
}

async function addClips(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const { useTimelineStore } = await import('/src/stores/timelineStore.ts');
    const { useLibraryStore } = await import('/src/stores/libraryStore.ts');
    const s = useLibraryStore.getState().librarySamples;
    s.slice(0, 4).forEach((x: { id: string }, i: number) => {
      useTimelineStore.getState().addClip(i, { id: `e${i}`, sampleId: x.id, startBeat: i * 3 }, s);
      useTimelineStore.getState().addClip(i, { id: `f${i}`, sampleId: x.id, startBeat: 12 + i * 2 }, s);
    });
  });
  await page.locator('[role="listitem"]').first().waitFor();
}

for (const vp of VIEWPORTS) {
  test.describe(`leerling · ${vp.id}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('startkeuzes en modals', async ({ page }) => {
      const a = new Audit(page, vp, 'Leerling · start', 'leerling-start');
      try {
        await prepare(page);
        await mockRpc(page);
        await page.goto('/');
        await btn(page, 'Nieuwe soundscape').waitFor();

        await a.step({ id: 'l-01-wizard-vorm', name: 'Nieuwe soundscape · stap 1: hoe wil je componeren?', route: '/ → Nieuwe soundscape', component: 'NewCompositionWizard · ComposeModeScreen' }, async (p) => {
          await btn(p, 'Nieuwe soundscape').click();
          await p.getByText('Hoe wil je componeren?').waitFor();
        });
        await a.step({ id: 'l-02-wizard-wereld', name: 'Nieuwe soundscape · stap 2: kies je wereld (vrij)', route: '/ → Volgende', component: 'ThemePicker' }, async (p) => {
          await btn(p, 'Volgende').click();
          await p.getByText('Kies je wereld').waitFor();
          await p.waitForTimeout(600);
        });
        await btn(page, 'Terug').click();
        await a.step({ id: 'l-03-wizard-afbeelding', name: 'Nieuwe soundscape · bij een afbeelding', route: '/ → Bij een afbeelding → Volgende', component: 'NewCompositionWizard' }, async (p) => {
          await btn(p, /Bij een afbeelding/).click();
          await btn(p, 'Volgende').click();
          await p.getByText('Kies een afbeelding').waitFor();
          await p.waitForTimeout(600);
        });
        await btn(page, 'Terug').click();
        await a.step({ id: 'l-04-wizard-storyboard', name: 'Nieuwe soundscape · bij een storyboard', route: '/ → Bij een storyboard → Volgende', component: 'StoryboardPicker' }, async (p) => {
          await btn(p, /Bij een storyboard/).click();
          await btn(p, 'Volgende').click();
          await p.getByText('Kies een storyboard').waitFor();
          await p.waitForTimeout(600);
        });
        await a.step({ id: 'l-05-storyboard-lightbox', name: 'Storyboard-afbeeldingen bekijken', route: '/ → Bekijk afbeeldingen', component: 'StoryboardLightbox' }, async (p) => {
          await btn(p, 'Bekijk afbeeldingen').first().click();
          await p.waitForTimeout(900);
        });
        await closeDialog(page);
        await closeDialog(page);
        await page.goto('/');
        await a.step({ id: 'l-06-code-modal', name: '"Ik heb een code"', route: '/ → Ik heb een code', component: 'ShareCodeModal · ShareCodeInput' }, async (p) => {
          await btn(p, /Ik heb een code/).first().click();
          await p.getByText('Typ je code').waitFor();
        });
        await a.step({ id: 'l-07-code-onbekend', name: 'Code niet gevonden (foutmelding)', route: '/ → code 123456', component: 'ShareCodeInput' }, async (p) => {
          await p.getByPlaceholder(/code/i).fill('ZZZZ99');
          await btn(p, 'Open').click();
          await p.waitForTimeout(1500);
        });
        await closeDialog(page);
        await a.step({ id: 'l-08-wereldkiezer', name: '"Kies een wereld"', route: '/ → Kies een wereld', component: 'ThemePicker' }, async (p) => {
          await btn(p, /Kies een wereld/).first().click();
          await p.getByText('Kies je wereld').waitFor();
          await p.waitForTimeout(600);
        });
      } finally {
        a.finish();
      }
    });

    test('vrije reis: kaart, locatie, studio', async ({ page }) => {
      const a = new Audit(page, vp, 'Leerling · kaart, locatie en studio', 'leerling-studio');
      try {
        await prepare(page);
        await mockRpc(page);
        await page.goto('/');
        await a.step({ id: 'l-10-kaart-stad', name: 'Kaart (De Stad)', route: '/kaart', component: 'MapView' }, async (p) => {
          await btn(p, /Kies een wereld/).first().click();
          await btn(p, /De Stad/).click();
          await p.getByTitle('De Kinderboerderij').waitFor();
          await p.waitForTimeout(800);
        });
        await a.step({ id: 'l-11-locatie', name: 'Locatie met hotspots', route: '/locatie/boerderij', component: 'LocationScene · Hotspot · RecorderBar' }, async (p) => {
          await p.getByTitle('De Kinderboerderij').click();
          await p.locator('button.hotspot').first().waitFor({ timeout: 20000 });
          await p.waitForTimeout(900);
        });
        await a.step({ id: 'l-12-locatie-verzameld', name: 'Locatie met 4 verzamelde geluiden in de recorder', route: '/locatie/boerderij', component: 'RecorderBar' }, async (p) => {
          for (let i = 0; i < 4; i++) {
            await p.locator('button.hotspot:not([disabled])').first().click({ force: true });
            await p.waitForTimeout(350);
          }
        });
        await a.step({ id: 'l-13-recorder-vol', name: 'Recorder vol (7e geluid)', route: '/locatie/… → 7 geluiden', component: 'RecorderFullModal' }, async (p) => {
          await btn(p, 'Terug').first().click();
          await p.getByTitle('De Speeltuin').click();
          await p.locator('button.hotspot').first().waitFor({ timeout: 20000 });
          for (let i = 0; i < 3; i++) {
            await p.locator('button.hotspot:not([disabled])').first().click({ force: true });
            await p.waitForTimeout(400);
          }
          await p.locator('[role="dialog"]').first().waitFor({ timeout: 4000 });
        });
        await closeDialog(page);

        await a.step({ id: 'l-14-studio-leeg', name: 'Studio, lege tijdlijn', route: '/studio', component: 'StudioView · SampleLibrary · Timeline' }, async (p) => {
          await btn(p, 'Naar Studio').click();
          await p.getByRole('heading', { name: 'Studio' }).waitFor();
          await p.waitForTimeout(900);
        });
        await a.step({ id: 'l-15-studio-gevuld', name: 'Studio, gevulde tijdlijn', route: '/studio', component: 'Timeline · Track · Clip' }, async (p) => { await addClips(p); });
        await a.step({ id: 'l-16-studio-clip-geselecteerd', name: 'Clip geselecteerd (bewerkbalk)', route: '/studio', component: 'EditToolbar' }, async (p) => {
          await p.locator('[role="listitem"]').first().click();
          await btn(p, 'Vervormen').waitFor();
        });
        await a.step({ id: 'l-17-vervormen', name: 'Vervormen (effecten)', route: '/studio → Vervormen', component: 'EffectsModal' }, async (p) => {
          await btn(p, 'Vervormen').click();
          await p.getByRole('heading', { name: 'Vervormen' }).waitFor();
          await p.waitForTimeout(700);
        });
        await btn(page, 'Annuleren').click().catch(() => closeDialog(page));
        await page.waitForTimeout(300);
        await a.step({ id: 'l-18-inkorten', name: 'Inkorten', route: '/studio → Inkorten', component: 'TrimModal' }, async (p) => {
          if (!(await btn(p, 'Inkorten').isVisible())) await p.locator('[role="listitem"]').first().click();
          await btn(p, 'Inkorten').click();
          await p.locator('[role="dialog"]').first().waitFor();
          await p.waitForTimeout(600);
        });
        await closeDialog(page);
        await a.step({ id: 'l-19-clipvolume', name: 'Clipvolume', route: '/studio → Clip volume', component: 'VolumePopover' }, async (p) => {
          // Telefoon: clip-actiebalk met "Volume" (icoon + woord)
          const vol = btn(p, /^(Clip volume|Volume)$/).first();
          if (!(await vol.isVisible())) await p.locator('[role="listitem"]').first().click();
          await vol.click();
          await p.waitForTimeout(500);
        });
        await dismiss(page);
        await a.step({ id: 'l-20-spoorvolume', name: 'Spoorvolume, solo en kleur', route: '/studio → Volume spoor 1', component: 'VolumePopover' }, async (p) => {
          await btn(p, 'Volume spoor 1').click();
          await p.waitForTimeout(500);
        });
        await dismiss(page);
        await a.step({ id: 'l-21-tempo', name: 'Tempokeuze', route: '/studio → Tempo', component: 'TempoPicker' }, async (p) => {
          await btn(p, /^Tempo/).click();
          await p.getByRole('menuitemradio', { name: /Traag/ }).waitFor();
        });
        await dismiss(page);
        await a.step({ id: 'l-22-herhalen', name: 'Herhalen-keuze', route: '/studio → Herhalen', component: 'TransportControls' }, async (p) => {
          await btn(p, 'Herhalen').click();
          await p.getByRole('menuitem', { name: 'Hele soundscape' }).waitFor();
        });
        await dismiss(page);
        await a.step({ id: 'l-23-geluidseffect', name: 'Geluidseffect maken: kies een geluid', route: '/studio → + Geluidseffect', component: 'SamplePickerModal' }, async (p) => {
          await openSoundSheet(p);
          await btn(p, '+ Geluidseffect').click({ position: { x: 30, y: 10 } });
          await p.getByText('Van welk geluid maak je een effect?').waitFor();
        });
        await closeDialog(page);
        await a.step({ id: 'l-24-sequence-keuze', name: 'Sequence: ritme of melodie', route: '/studio → + Sequence', component: 'SequenceKindChooser' }, async (p) => {
          await openSoundSheet(p);
          await btn(p, '+ Sequence').click({ position: { x: 30, y: 10 } });
          await p.getByText('Wat wil je maken?').waitFor();
        });
        await a.step({ id: 'l-25-sequencer-ritme', name: 'Sequencer-paneel (ritme)', route: '/studio → Ritme', component: 'StudioSequencerPanel · SequencerGrid' }, async (p) => {
          await btn(p, /^Ritme/).click();
          await btn(p, 'Stap 1').first().waitFor();
          await btn(p, 'Stap 1').first().click();
          await btn(p, 'Stap 5').first().click();
          // Staande telefoon toont 8 tellen per keer: Stap 9 staat dan op pagina 2
          await btn(p, 'Stap 9').first().click({ timeout: 1500 }).catch(() => undefined);
        });
        await a.step({ id: 'l-26-sequencer-geluid-kiezen', name: 'Sequencer: geluid kiezen voor een spoor', route: '/studio → Kies een geluid', component: 'SamplePickerModal' }, async (p) => {
          await btn(p, 'Kies een geluid').first().click();
          await p.locator('[role="dialog"]').first().waitFor();
        });
        await closeDialog(page);
        await btn(page, 'Klaar').click().catch(() => undefined);
        await page.waitForTimeout(400);
        await a.step({ id: 'l-27-sequencer-melodie', name: 'Sequencer-paneel (melodie)', route: '/studio → + Sequence → Melodie', component: 'MelodyEditor' }, async (p) => {
          await openSoundSheet(p);
          await btn(p, '+ Sequence').click({ position: { x: 30, y: 10 } });
          await btn(p, /^Melodie/).click();
          await p.waitForTimeout(900);
        });
        await btn(page, 'Klaar').click().catch(() => undefined);
        await page.waitForTimeout(400);
        await a.step({ id: 'l-28-studio-met-sequence', name: 'Studio met sequences in de bibliotheek', route: '/studio', component: 'SampleLibrary' }, async (p) => {
          await btn(p, 'Sequencer sluiten').click().catch(() => undefined);
          await p.waitForTimeout(500);
        });
      } finally {
        a.finish();
      }
    });

    test('vrije reis: podium', async ({ page }) => {
      const a = new Audit(page, vp, 'Leerling · podium (zonder klas)', 'leerling-podium');
      try {
        await prepare(page);
        await mockRpc(page, {
          save_composition_online: [{ save_code: 'KX7P2M', save_secret: 'e2e-geheim-0123456789abcdef012345' }],
          share_composition: [{ share_code: 'AB12CD34', expires_at: '2027-01-05T00:00:00Z' }],
        });
        await page.goto('/');
        await collect(page, /De Stad/, 'De Kinderboerderij', 4);
        await btn(page, 'Naar Studio').click();
        await page.getByRole('heading', { name: 'Studio' }).waitFor();
        await addClips(page);

        await a.step({ id: 'l-30-podium', name: 'Podium (stappen)', route: '/podium', component: 'StageView · StageMission' }, async (p) => {
          await btn(p, 'Naar Podium').click();
          await p.waitForURL(/\/podium/);
          await p.waitForTimeout(1500);
        });
        await a.step({ id: 'l-31-podium-luisteren', name: 'Podium: luisteren op volledig scherm', route: '/podium → Luister', component: 'PresentationSurface (snapshot)' }, async (p) => {
          await p.getByRole('button', { name: 'Luister', exact: true }).click();
          await p.waitForTimeout(1500);
        });
        await page.getByLabel('Presentatiemodus').getByRole('button', { name: 'Sluiten' }).click().catch(() => closeDialog(page));
        await page.waitForTimeout(500);
        await a.step({ id: 'l-32-podium-titel', name: 'Podium: titel geven', route: '/podium → stap 2', component: 'StageMission' }, async (p) => {
          const ts = btn(p, /Geef je soundscape een titel/).first();
          if (!(await p.getByPlaceholder('Typ een titel…').isVisible()) && (await ts.getAttribute('aria-expanded')) !== 'true') await ts.click();
          await p.getByPlaceholder('Typ een titel…').waitFor();
        });
        await page.getByPlaceholder('Typ een titel…').fill('Ochtend op de boerderij');
        await btn(page, 'Dit is mijn titel').click({ timeout: 3000 }).catch(() => undefined);
        await a.step({ id: 'l-33-podium-bewaren', name: 'Podium: bewaren-stap', route: '/podium → Bewaar je soundscape', component: 'StageMission' }, async (p) => {
          const step = btn(p, /Bewaar je soundscape/);
          if ((await step.getAttribute('aria-expanded')) !== 'true') await step.click();
          await p.getByRole('button', { name: 'Bewaar', exact: true }).waitFor();
        });
        await a.step({ id: 'l-34-podium-bewaard', name: 'Podium: bewaard, code + muziekkaart', route: '/podium → Bewaar', component: 'StageMission · SaveCodeTakeHome' }, async (p) => {
          await p.getByRole('button', { name: 'Bewaar', exact: true }).click();
          await p.waitForTimeout(1500);
        });
        await closeDialog(page);
        await a.step({ id: 'l-36-podium-exporteren', name: 'Podium: exporteren', route: '/podium → Exporteer', component: 'StageMission' }, async (p) => {
          const step = btn(p, /Exporteer jouw soundscape/);
          if ((await step.getAttribute('aria-expanded')) !== 'true') await step.click();
          await p.getByText('luisterlink').waitFor();
        });
        await a.step({ id: 'l-35-muziekkaart', name: 'Muziekkaart (code + QR)', route: '/podium → Muziekkaart', component: 'MusicCardModal' }, async (p) => {
          await p.getByText('thuis verder').first().click();
          await p.locator('[role="dialog"]').first().waitFor();
          await p.waitForTimeout(600);
        });
        await closeDialog(page);
        await a.step({ id: 'l-37-delen', name: 'Deellink maken', route: '/podium → Delen', component: 'ShareLinkModal' }, async (p) => {
          await p.getByText('luisterlink').click();
          await p.locator('[role="dialog"]').first().waitFor();
          await p.waitForTimeout(800);
        });
        await closeDialog(page);
        await a.step({ id: 'l-38-klas-meedoen', name: '"Heb je een klascode?" (inleveren zonder klas)', route: '/podium → Heb je een klascode?', component: 'JoinClassModal' }, async (p) => {
          const step = btn(p, /Bewaar je soundscape/);
          if ((await step.getAttribute('aria-expanded')) !== 'true') await step.click();
          await btn(p, /Heb je een klascode/).click();
          await p.locator('[role="dialog"]').first().waitFor();
        });
        await closeDialog(page);
        await a.step({ id: 'l-39-composities-gevuld', name: 'Mijn soundscapes (met werk)', route: '/composities', component: 'CompositionsView · CompositionCard' }, async (p) => {
          await p.evaluate(async () => { const { useAppStore } = await import('/src/stores/appStore.ts'); useAppStore.getState().goToCompositions(); });
          await p.waitForURL(/composities/);
          await p.waitForTimeout(800);
        });
        await a.step({ id: 'l-40-start-met-werk', name: 'Startscherm met werk ("Ga verder")', route: '/', component: 'StartScreen' }, async (p) => {
          await p.evaluate(async () => { const { useAppStore } = await import('/src/stores/appStore.ts'); useAppStore.getState().goToStart(); });
          await p.waitForTimeout(900);
        });
      } finally {
        a.finish();
      }
    });

    test('sinterklaas-thema', async ({ page }) => {
      const a = new Audit(page, vp, 'Leerling · thema Sinterklaas', 'leerling-sint');
      try {
        await prepare(page);
        await mockRpc(page);
        await page.goto('/');
        await a.step({ id: 'l-50-kaart-sinterklaas', name: 'Kaart (Sinterklaas)', route: '/kaart?theme=sinterklaas', component: 'MapView' }, async (p) => {
          await btn(p, /Kies een wereld/).first().click();
          await btn(p, /^Sinterklaas/).click();
          await p.waitForURL(/\/kaart/);
          await p.waitForTimeout(1500);
        });
        await a.step({ id: 'l-51-locatie-sinterklaas', name: 'Locatie (Sinterklaas)', route: '/locatie/…', component: 'LocationScene' }, async (p) => {
          const marker = p.locator('button[title]').filter({ hasNotText: /Terug|Studio/ }).nth(0);
          await marker.click();
          await p.locator('button.hotspot').first().waitFor({ timeout: 20000 });
          await p.waitForTimeout(900);
        });
      } finally {
        a.finish();
      }
    });
  });
}
