# SoundScout — Todo's

**Laatst bijgewerkt**: 2026-12-22 (nagelopen tegen `main` op `30d6b41`)

Dit is de enige plek voor bouwwerk. Wat Bert zelf doet (testen, opnemen, besluiten)
staat in zijn eigen takenlijst. Een Z-nummer verwijst naar een taak die daar stond
of staat. Deze repo is openbaar: schrijf hier geen persoonsgegevens, en noem bij
beveiligingspunten alleen dat er iets moet gebeuren, niet hoe je het zou misbruiken.

---

## Stand 22-12-2026: wat nu open staat

> Live op soundscout.nl: V2 met het Kerstthema en de telefoonindeling. `main` loopt
> daarop voor. Alles hieronder gaat in één gezamenlijke upload mee, vóór 6 januari 2027.
> Dit blok is de samenvatting; oudere punten met uitleg staan verderop onder hun eigen naam.

**Klaar in `main`, nog niet live (wacht op de upload)**
- [x] De app start in de juiste taal (AUD-24, PR 37).
- [x] Het grootste programmabestand gaat verkleind over de lijn (AUD-14, PR 37). Na de upload meten of Strato dat echt doet; de verborgen `.htaccess` moet mee.
- [x] Afspelen en Verwijderen zijn zichtbaar op een tablet in Mijn soundscapes (ET-E17, PR 37). Nagebootst getest; nog bekijken op een echte iPad.
- [x] De greep om een clip te herhalen is breder op een aanraakscherm (TOUCH-GRIP, PR 37). Nagebootst getest; nog bekijken op een echte iPad.
- [x] **ICOON-BOUTEN** — 25 geluiden toonden een vraagteken in plaats van een icoon, niet alleen "Bouten" (PR 37).
- [x] **DOCENTENPAGINA-SEIZOEN** — de docentenpagina volgt het seizoen (PR 38).
- [x] **LESKAART-ENGELS** — de uitleg van ingebouwde lessen staat in de taal van de lezer; ook de Nederlandse tekst is bijgewerkt (PR 39).
- [x] **THEMA-TITELBEELD** — titelbeeld bij het kiezen van een thema, zonder themanaam in het beeld (PR 40). De beelden zelf komen uit het themaproject.

**In een open PR (nog niet in `main`)**
- [ ] Mijn soundscapes bewaart er 40 in plaats van 10; werk dat ook online staat maakt het eerst plaats (AUD-08, PR 41).
- [ ] Workshopblok op de docentenpagina, voor je klas en voor je team (WORKSHOPS-LINK, PR 43). Een portretfoto volgt.
- [ ] Hulp- en foutformulier stuurt minder mee en heeft geen mailveld voor leerlingen (AUD-52 stap 1, PR 45). Eerst samenvoegen, daarna PR 44.
- [ ] Privacyverklaring aangevuld (PR 44). In dezelfde upload als PR 45.
- [ ] **LESSEN-GESCHEIDEN** — twee lessen met hetzelfde beeld in één klas lopen niet meer door elkaar (PR 46, migratie 052).

**In aanbouw (besloten op 22-12, nog geen PR)**
- [ ] Oud werk inleveren noemt de opdracht waar het bij blijft (ET-M4, migratie 051). Vrij werk bij een storyboardopdracht vraagt eerst "Toch inleveren" (ET-E6).
- [ ] Is de muziek korter dan het storyboard, dan komen de overige beelden elk 3 seconden in stilte langs (ET-E8). De video-export houdt de volle tijd aan; of dat gelijk moet worden, is nog niet besloten.
- [ ] **GEBRUIK-OVERZICHT** — eerst een nulmeting, daarna elke maand het gebruik bekijken (migratie 050).

> Migraties 050, 051 en 052 zijn vergeven. De eerstvolgende vrije is 053.

**Besloten op 22-12, nog te bouwen**
- [ ] **FORMULIER-EIGEN-SERVER** — het hulp- en foutformulier via Supabase en het Strato-postvak versturen in plaats van EmailJS (AUD-52 stap 2). Eerst een proef; Brevo is de reserve. Daarna de EmailJS-regel in de privacyverklaring aanpassen.
- [ ] **DOCENT-ONBOARDING** — een nieuwe docent komt na het bevestigen van het account op een goede eerste plek terecht en krijgt automatisch een welkomstmail. Neem AUTH-SIGNUP-REDIRECT (Z-0289) mee.
- [ ] **OPDRACHTEN-VERZAMELING** — meer compositieopdrachten en een sterker dashboard om ze te vinden, met de opdrachtkaarten (Z-0178) en een leskaart voor de sequencer (Z-0204). Eerst literatuuronderzoek; de opbouw is nog niet gekozen.
- [ ] **SOUNDSCOUT-PAGINA-LINK** — de docentenpagina laten verwijzen naar bertvanuffelen.nl/soundscout zodra die pagina bestaat.
- [ ] **DEMOVIDEO-CONTROLE** — na de upload nakijken of de demovideo's nog kloppen met de huidige versie (Z-0142).

**Fout die nog openstaat (gemeten op soundscout.nl)**
- [ ] **PRAATPLAAT-SWIPE** (P3, Z-0280) — in de presentatie van een praatplaat schuift de tijdlijn op een staande telefoon niet mee met een veeg; de afspeellijn wel. De inhoud is daar breder dan het scherm. Gemeten met nagebootste aanraking.

**Kleine punten en onderhoud**
- [ ] **ANIMATIE-SKILL-FONT** (P3, Z-0309) — de skill `soundscout-animatie` gebruikt nog Google Fonts; vervangen door `/fonts/nunito.css`.
- [ ] **WOORDENLIJST-AF** (P3, Z-0226) — `docs/WOORDENLIJST.md` aanvullen en definitief maken.
- [ ] **TERUGDRAAIEN-OEFENEN** — het terugdraaien van een versie is nooit geoefend (`docs/v2/sw-kill-switch.js`), en de testronde op de testserver is nooit vastgelegd.
- [ ] **TESTPLAN-AFSLUITEN** — `docs/TESTPLAN-LANCERING.md` afsluiten met een verwijzing naar `docs/v2/STAGING-RUNBOOK.md`.
- [ ] **TODO-OPSCHONEN** — de oude blokken hieronder inkorten. Op 22-12 zijn alleen de punten afgevinkt die in de code zijn nagekeken.

**Ideeën, niet ingepland**
- Samen één verhaal: klassikaal storyboard met scèneverdeling (Z-0229), `docs/ONTWERP-SAMEN-EEN-VERHAAL.md`.
- Groepjes en samenwerken (Z-0230), `docs/ONTWERP-GROEPJES-SAMENWERKEN.md`.
- Beheerwerkruimte uitbreiden (Z-0231). `/beheer` met statistieken bestaat al.
- Partituurfunctie (Z-0228, zie #68), escaperoom (Z-0232) en volgorde van locaties (Z-0233, zie Inbox).

---

## Inbox (handmatig toegevoegd)

> Plaats hier ideeën, bugs of verzoeken. Claude verwerkt ze later naar de juiste prioriteit.

**Toekomstideeën (24-7, van Bert — nog ideeën, niet ingepland):**

- ~~**[Idee] Sequencer-modal**~~ → ✅ **GEBOUWD (30-7)**, zie `#SEQUENCER` onder P2. Werd geen modal maar een volwaardig paneel in de studio.
- **[Idee] Conditionele/lineaire locatie-volgorde** — locaties in een bepaalde volgorde of onder voorwaarden ontgrendelen. *Prioritering-advies: goedkoopst en contained (kaart/locatie-state + unlock-regels); mooie scaffolding/differentiatie voor de docent, maar meer gamification dan muzikaal → secundair.*
- **[Idee] Muzikale escape room in locaties** — per locatie een puzzel/uitdaging waarbij je geluiden vrijspeelt of verder mag. *Prioritering-advies: hoogste wow/engagement, maar grootste bouw en een héle nieuwe modus i.p.v. uitbreiding; ontwerp-eerst, niet vóór het kernproduct geland is.*
- Volgorde-advies: eerst de sequencer (muzikale kern), locatie-unlock als goedkope engagement-win ernaast, escape room als grotere ontwerp-gedreven gok later. Ook in Notion To Do (P3, App - SoundScout).

---

## Restpunten van de lancering (blok van 06-10, V1)

> Gecontroleerd op 06-10 tegen `main` (cac69b0) en de database. Bert's eigen
> handelingen (testen, mails, demo aanmaken) staan in zijn `taken.md`, niet hier;
> de korte testlijst staat in `docs/TESTPLAN-LANCERING.md` § Stand 07-10.
> **Live (gecontroleerd 07-10):** soundscout.nl draait de build van 07-10 (= `main` 952da05) met actieve CSP.

**Leerling-workflow / podium (21-10):** bouwplan in [`PLAN-PODIUM-LEERLING.md`](PLAN-PODIUM-LEERLING.md). Fase 0–5 zijn gebouwd (PR #5 fase 0, #6 fase 1–5, #7 wachtwoordeisen) en migraties 037–042 staan in Supabase. Live sinds de V2-release van 02-12. De restpunten uit de eindtest staan onder § *Leerlingflow na de eindtest*. Status per stap staat alleen in het bouwplan.

**Vóór 27-10 (klein, lanceer-polish):**
- [x] **PRAATPLAAT-MOBIEL** — *opgelost 07-10:* nieuw `FittedImage` (contain-fit via ResizeObserver + `utils/fitContain.ts`) zodat spots en markers precies over het beeld liggen; zijpaneel start dicht onder 640 px, schuift er als overlay overheen en sluit na een keuze. Geverifieerd op 375×812, 812×375, 1280×800 (ook met montagelijn) en 3440×1440. Oorspronkelijke melding: gevonden 06-10 bij het testen van SSDEMO (`soundscout.nl/?pp-share=SSDEMO`) op 375 px: (1) het zijpaneel *Inzendingen* staat in de publieke weergave standaard open en knijpt de plaat samen tot een strookje; (2) óók met het paneel dicht staan de spots naast het plaatje — de `interactiveBoard`-weergave in `PresentationSurface` positioneert de spots over het hele (hoge) kader in plaats van over het plaatje zelf (wrapper niet shrink-wrapped op portret). Desktop is goed. Iedereen die de uitnodiging op de telefoon opent, ziet dit.
- [x] **PIRATEN-VERBORGEN** — besluit Bert 06-10: `isPublic: false` + nieuwe helper `isThemeVisible()`; afbeeldingen-, storyboard- en praatplaatkiezers slaan verborgen thema's over (`themes/index.ts`, `praatplaatCatalog.ts`, test `themes/__tests__/visibility.test.ts`). Lopende opdrachten (1 actieve Schattenjacht), bewaarcodes en `?theme=piraten` blijven werken. **Live sinds 06-10** (upload Bert).
- [ ] **WORKSHOPS-LINK** — `TeacherLandingPage.tsx:1045` `href` → `https://bertvanuffelen.nl/workshops` (staat sinds kort live, met leerlingenworkshop *Geluidenjagers*) en `teacherLanding.workshops.text` (NL+EN) aanvullen met leerlingen. ~10 min. *(Z-0200.)* *Stand 22-12: vervangen door een blok met twee kaarten in PR 43, nog niet samengevoegd.*
- [ ] **AUTH-SIGNUP-REDIRECT** (P2) — `signUpTeacher` geeft geen `emailRedirectTo` mee (`src/lib/auth.ts:41-49`); de bevestigingslink valt terug op de Supabase Site URL. Op soundscout.nl klopt dat, maar voeg `emailRedirectTo: window.location.origin` toe zodat ss-dev en elk ander domein ook werken. *(Z-0289.)*

**Na de lancering:**
- [ ] **PIRATEN-AF** — 9 dummy-sfx (kroezen, lach, papegaai, kraan, kraaiennest, apen, slang, fluister, raaf) + 3 dummy-loops (accordeon, zeemanslied, jungletrommels) vervangen; daarna `isPublic: true`, `BRONNEN.md` + `src/data/credits.ts` bijwerken en de verouderde commentaarregels (`piraten/index.ts` kop, `samples.ts:3`, laatste regel `BRONNEN.md`) opschonen. Optioneel: de 11 extra kandidaten van de luisterpagina (vergt sample-entries, hotspots, NL/EN-teksten). Hotspots `schip-kraaiennest` (60,14) en `voodoohut-fluister` (14,44) nog even in de editor nalopen — ze hebben ronde startwaarden. *(de geluiden zelf: Z-0089 en Z-0096, themaproject.)*
- [x] **TOUCH-GRIP** (P2, = UX-LOOP / testplan O5) — clip-resizegreep schakelt op schermbreedte (`Clip.tsx:258`, `w-4 sm:w-2`) i.p.v. op pointer-type; tablets en Chromebooks krijgen de smalle 8px-variant. Fix: `pointer: coarse`. *Opgelost in PR 37 (22-12), nog niet live.*
- [ ] **CODE-6-TEKENS** (P3) — een 6-tekencode zoekt in `ShareCodeInput.tsx:82-105` alleen naar een bewaarcode. Terugvallen op `get_shared_praatplaat` maakt de handmatige demo-code SSDEMO ook typbaar (nu alleen via `?pp-share=SSDEMO`).
- [ ] **EN-LANDING + HREFLANG** (P3) — geen `hreflang`, geen `/en`-route; `index.html`/`teacher.html`/`over.html` zijn `lang="nl"`, sitemap is NL-only. Engels bestaat alleen via browserdetectie. i18n is wél compleet (nl 1723 = en 1723 sleutels, 06-10). *(Z-0094.)*
- [ ] **RETENTIE-MAIL** (P3) — e-mailwaarschuwing 30 d vóór verwijdering; nu alleen de banner op de klaspagina (`ClassDetail.tsx:331,871`). Vergt edge function + mailprovider. *(Z-0202.)*
- [ ] **ONBOARDING-NATIVE** (P4) — onboarding-animatie (en inmiddels ook de sequencer-uitleg) draait als iframe (`OnboardingAnimation.tsx:76`); native React-versie is Berts lange-termijnvoorkeur. *(Z-0203.)*
- [ ] **BRONVERMELDING-BASIS-WINTER** (P4) — alleen piraten heeft `BRONNEN.md` en `THEME_CREDITS` (`credits.ts:66-68`). *(Z-0234.)* *Stand 22-12: piraten, sinterklaas en kerst hebben een bronvermelding; basis en winterspelen niet.*
- [ ] **LESKAART-PDF's** — alle vier ingebouwde leskaarten hebben `pdf: null` (`scripts/les-pages-data.json`); de kolom `pdf_url` bestaat. Bert maakt de PDF's; daarna hier koppelen. *(de PDF's zelf: Z-0091, Z-0098 en Z-0101.)* *Stand 22-12: het zijn nu zes leskaarten, alle zes zonder PDF.*
- [ ] **TEACHER-HERO-MOBIEL** (P3, gevonden bij Tier 1 #4, 08-10) — op 375 × 812 staat *Bekijk de demo* nét onder de vouw (top 817 px): de onboarding-animatie staat op mobiel bóven de hero-tekst (`src/pages/TeacherLandingPage.tsx`). Overweeg op mobiel tekst + knop eerst, animatie eronder. Geen fout; de knop werkt.
- [ ] **TEACHER-STAPPEN-TEKST** (P3, gevonden bij Tier 1 #4, 08-10) — "Zo zet je een klas op", stap 2: *Activeer een praatplaat, storyboard of template* noemt vrij componeren niet, terwijl dat een van de vier opdrachttypes is (NL + EN in `teacherLanding.*`). *Nagekeken 22-12: staat er nog.*

---

## Docentenportaal-ombouw (14/15-10) — vervolg

> Gebouwd op branch `claude/docentenportaal-ombouw` (worktree
> `praatplaat-leerling-visibility-f004ea`), in november 2026 samengevoegd in V2 (branch `claude/portaal-v2-integratie`, PR naar de V2-branch), geen migraties.
> Logboek: `docs/WERKDOCUMENT-DOCENTENPORTAAL.md`. Verslag voor Bert:
> `Kennis/1_ZZP/soundscout/bronnen/2026-10-14-ombouw-docentenportaal.md`.
> Berts eigen handelingen (testen met echt account, besluiten) staan daar, niet hier.

**Na Berts test en akkoord:**
- [x] **PORTAAL-MERGE** — besluit 16-11: niet naar `main`, maar één keer in V2 (`claude/portaal-v2-integratie`, PR naar de V2-branch); gaat live met de V2-release in december. Daarna `npm run build`, `dist/` aanleveren (inclusief `dist/les/`) en een logboekregel in het dossier. Kopie van ervóór: tag `backup/voor-docentenportaal-ombouw-2026-10-14`. *Klaar, nagekeken in de code op 22-12: samengevoegd in V2 en live sinds 02-12.*
- [ ] **PORTAAL-BEVINDINGEN** — wat Bert vindt bij de test met een echt account. Let vooral op deze punten:
  - de wizard per type (template, praatplaat, storyboard, vrij en leskaart), inclusief de vervangmelding;
  - *Opslaan & volgende*;
  - *Opdracht stoppen*;
  - *Klas verwijderen*;
  - het verwijderen van een feedbackkaart;
  - "Wat klasgenoten zeiden" met echte peer-data.

**Opruimen (klein, geen besluit nodig):**
- [ ] **I18N-DODE-SLEUTELS** — sleutels die alleen de verwijderde componenten gebruikten (`ActivateAssignmentModal`, `LessonCardPickerModal`, `AssignmentTypeCards`, `ClassCard`, `SubmissionCard`). Voorbeelden: `teacher.classDetail.startChoice*`, `assignments.types.*.tag/pickTitle`, `assignments.chooseDescription`, `teacher.dashboard.newClass`, `teacher.dashboard.setup.*`, `classDetail.instruction`. Eerst per sleutel grep'en: er bestaan dynamische sleutels (`t(\`…${type}…\`)`). Daarna `npm run teksten:export`.
- [ ] **WORKTREE-ENV** — in de worktree is `.env.local` een symlink naar die van de hoofdrepo (voor de dev-server). Na de merge de worktree opruimen.

**Wacht op een besluit van Bert:**
- [ ] **TEACHER-LANDING-TEKSTEN** (P3) — op `/teacher` (`teacherLanding.*`, NL+EN) staat nog "Activeer een praatplaat…" en "in één klik". De pagina is verder bevroren. Samen oppakken met TEACHER-STAPPEN-TEKST hierboven. *De tag "Verhaal in scènes" is op 15-10 met Berts akkoord vervangen door "Scène voor scène".* *(besluit: Z-0302.)*
- ~~**STERREN-WOORDEN**~~ — *opgelost 15-10 (besluit Bert):* overal *op weg · goed · top* (EN *getting there · good · great*), via één gedeelde sleutel `common.starLevels.{1,2,3}`. Geldt voor het docentfeedbackscherm, de feedbackrij bij Presenteren, het klasgenotenscherm en de feedbackbanner van de leerling (Podium en startscherm, nu met het woord naast de sterren).
- [ ] **EIGEN-TIPZINNEN** (P4, idee) — docenten eigen tipzinnen laten toevoegen. Nu staan er 5 vaste zinnen in `teacher.feedbackScreen.tips`. *(besluit: Z-0303.)*
- ~~**LIVE-NAMEN-CODESCHERM**~~ — *besluit Bert 15-10: niet bouwen.* Het codescherm toont alleen namen van opgeslagen werk: de naam die de leerling zelf invulde, of de verzonnen systeemnaam (`utils/randomNames.ts`, bijvoorbeeld "Vrolijke Papegaai"). Dat doet het al. Er komt geen "begonnen"-signaal.
- ~~**KLAS-ROOSTER**~~ — *besluit Bert 15-10: nu niet nodig.* De kaart "Nu" blijft de laatst geopende klas tonen.
- ~~**PRESENTEREN-NAMEN**~~ — een schakelaar *Namen tonen* in `PresentationSurface`. *Afgewezen op 16-10.*
- [ ] **PORTAAL-OPTIONEEL** (P4) — uit het UX-onderzoek: een QR-code op het codescherm, een eigen accountpagina (naam en wachtwoord) en een rondleiding voor de eerste keer. *(besluit: Z-0303.)*

## Leerlingflow na de eindtest (21-10)

> Bron: `eindtest-leerling.md` in het kennisdossier (tweede AI, testklas), nagelopen in de code. De kritieke en hoge punten (E1–E5, E7, E11, H2, H3, K2 en M1–M3) zijn gebouwd in fase 5. Dit zijn de restpunten. Volgorde binnen een blok = voorkeur.

**Eerst na de lancering (gedrag dat een kind of docent raakt)**
- [ ] **ET-E6 vrij werk bij een storyboard-opdracht** (middel-hoog) — `JoinClassModal.tsx` blokkeert alleen praatplaat. Bij een andere vorm dan de opdracht (vrij werk, storyboard-opdracht) een korte keuze: "Toch inleveren" / "Begin aan de opdracht", of de vorm meesturen zodat de docent het ziet. *Besloten 22-12: vragen met "Toch inleveren". In aanbouw.*
- [ ] **ET-E8 storyboard langer dan de muziek** (middel) — scène 2–4 komen nooit in beeld en inleveren kan gewoon. Op het podium een regel "Je soundscape duurt 0:07, het verhaal 1:04", met "Naar de Studio"; het podium laten doorlopen tot het einde van het storyboard (zoals de video-export). *Besloten 22-12: de overige beelden elk 3 seconden in stilte tonen. In aanbouw.*
- [ ] **ET-E9 klassessie bewaren zonder clips** (middel) — `workInProgress` bewaart alleen met clips; herladen vóór de eerste clip wist de klassessie. Ook bewaren als `classSession` gezet is.
- [ ] **ET-E10 één code per soundscape** (middel) — na "Bewaar" en daarna inleveren staan er twee codes en verdwijnt de eerste uit `save-online`. De muziekkaart opnieuw tonen met de nieuwe code, of de eerste blijven bijwerken (`compositionInit.ts` ~r.647, `useStageSave.ts`).
- [ ] **ET-M4 "Verder met laatste" onder een andere opdracht** (middel) — `AssignmentLandingScreen.handleContinueLatest` hangt oud werk onder de nu actieve opdracht. Of de sessie van het oude werk gebruiken, of waarschuwen. *Nagespeeld 22-12: komt echt voor. Besloten: de app noemt de opdracht waar het werk bij blijft. In aanbouw, migratie 051.*
- [ ] **ET-E13 uitgeschakelde "Naar Podium"** (laag-middel) — in de studio zonder clips ziet de knop eruit als aan. Grijs maken en een regel "Sleep eerst een geluid naar de tijdlijn".
- [ ] **ET-E15 "Geluisterd" te vroeg** (laag) — telt al na openen en sluiten van de presentatie. Pas afvinken na een paar seconden afspelen.
- [ ] **ET-M8 koppelen aan leerlingcode is fire-and-forget** (middel) — `linkSubmissionToMember` faalt alleen in de log; bij mislukken een melding of een nieuwe poging.
- [ ] **ET-M6 onthouden werk bij een volle opslag** (middel) — `workInProgress.ts`: een quotafout laat een oudere snapshot staan; één sleutel voor alle tabbladen.
- [ ] **ET-L3 ontvangen feedback wissen** (laag) — `receivedFeedback` blijft staan bij een nieuwe plek of soundscape (`StageView.tsx`, `compositionInit.ts`).
- [ ] **ET-L4 titel-uit na het typen** (laag) — zet de docent de titelinstelling uit nadat het kind al typte, dan blijft die titel staan; de server dwingt het niet af.
- [ ] **ET-L5 audio-init op het podium** (laag, vermoeden) — `StageVisual` wacht `initAudio`/`loadSamples` niet af vóór de eerste play na openen via een code.
- [ ] **ET-L6 dnd-kit-meldingen voor schermlezers** (laag) — Engels en technisch ("Draggable item … was dropped over droppable area track-4"); vertalen via de `accessibility.announcements`-optie.

**Toegankelijkheid en telefoon**
- [ ] **ET-A11Y-44 knopmaten onder 44 px** (middel) — studio-werkbalk 32×32 (28 op de telefoon), spoorvolume 23×16, "Sequencer sluiten" 11×11, "Verwijder" in de recorder, "Terug" in wizard en opdrachtscherm, voettekst-icoontjes, "Terug naar Studio" op het podium (telefoon) 34×36.
- [ ] **ET-A11Y-NAAM knoppen zonder naam** (middel) — voorbeeldknoppen in de bibliotheek, sluitknoppen van het effect- en inkortvenster, schermvullend-knop in de presentatie, kaartpins op de telefoon; voettekst-iconen alleen `title`; taalknop "NL EN" zonder label of `aria-pressed`.
- [ ] **ET-A11Y-CONTRAST** (middel) — witte tekst op gele clips (Skateboard) ver onder 3:1: donkere tekst op lichte clipkleuren. Klaspil van de testklas wit op grijs. De presentatiedialoog maakt de achtergrond niet inert (twee "Afspelen"-knoppen in de toegankelijkheidsboom).
- [ ] **ET-E12 locatienamen op de telefoon** (middel) — de pins op de kaart hebben alleen "0/6" en geen `aria-label`; de draai-melding bedekt de kop en heeft een sluitknop van 20×20 px (valt samen met AUD-25). `LocationMarker.tsx`: naam als `aria-label` en een korte naam onder de pin.
- [ ] **ET-TOUCH slepen met een echte vinger** (test) — de eindtest gebruikte muisevents in een touch-emulatie; de TouchSensor (150 ms) van dnd-kit is niet echt getest. Eén korte controle op een iPad en een Chromebook met touchscherm.

**Tekst en uitleg**
- [ ] **ET-TEKST-WOORDEN** (laag) — "Studio-tip: Tip!" + "Tip: klik op een blok…" (kies één woord: blok / clip / geluid); kaartkop "geluiden op te nemen" tegenover de tip "verzamelen"; "je soundscape" en "jouw soundscape" door elkaar; "To a picture" naast "a single image" (EN); "last name" → "surname" (VK). Bewust zo gelaten: "Muziek · MP3" op de exporttegel (goedgekeurde mockup) en "kan je" (Berts formulering).
- [ ] **ET-ONBOARDING-ÉÉN-VENSTER** (laag) — de klasroute toont twee vensters na elkaar (uitleg + kaarttip); voor jonge leerlingen kan dat één zijn. Op het startscherm na herladen in de klas staan vier grote knoppen: "Naar het podium" is een tweede "Ga verder" — alleen "Ga verder" laten, met studio of podium als keuze erna.
- [ ] **ET-E17 Mijn soundscapes** (laag) — Afspelen en Verwijderen zijn onzichtbaar tot hover (op telefoon of tablet niet te vinden); de waarschuwing "worden opgeslagen in deze browser" botst met de code erboven. Knoppen altijd tonen. *Stand 22-12: de knoppen zijn opgelost in PR 37, nog niet live. De waarschuwingstekst staat nog open.*

**Database en beveiliging**
- [ ] **ET-DB-SEARCHPATH** (laag) — oudere databasefuncties gelijktrekken met de nieuwere (Supabase-advies); één migratie in de stijl van 036/040.
- [ ] **ET-L2 meldingen bij leerlingcodes** (laag) — bewust zo gelaten, zodat een kind weet dat het de docent om een nieuwe code moet vragen. Heroverwegen als scholen erom vragen.
- [ ] **ET-PW-LEAKED** (P3) — *leaked password protection* kan alleen op het Pro-abonnement. Nu: minimaal 8 tekens met letters en cijfers (PR #7). Overweeg Pro als er veel docenten komen (ook voor back-ups).
- [x] **ET-BACKUPS** (P3) — de privacyverklaring noemt back-ups; controleer wat het huidige Supabase-abonnement daaraan biedt en pas de tekst aan als dat afwijkt. *Gedaan 24-10 (Z-0305):* organisatie op het gratis abonnement; Supabase maakt daar nu tot 7 dagelijkse back-ups (niet zichtbaar in het dashboard), Pro bewaart er 7. Tekst wordt "maximaal 7 dagen" (NL + EN). Bij PITR of het Team-plan (14/28 dagen) de tekst aanpassen.

**Tests (direct na de lancering)**
- [ ] **ET-TEST-SUBMIT** — `submitToClass`: retry na time-out, terugval na een geweigerd geheim; de race met een nieuwe soundscape is gedekt in `useStageSaveRace.test.ts`.
- [ ] **ET-TEST-CODEINPUT** — `ShareCodeInput`: route leerlingcode (ok, verlopen, rem, fout), bewaarcode, templatecode; `handleContinueLatest`.
- [ ] **ET-TEST-WIP** — `workInProgress`: quota, vervaldatum is gedekt; gedeeld apparaat in `finishSession.test.ts`.
- [ ] **ET-TEST-SQL** — de PGlite-testscripts voor 037–042 (nu in de kladmap van de sessie) opnemen als vaste SQL-tests in de repo, naast de migraties.

---

## Audit oktober 2026 — blok B (eerste weken na 27-10)

> Uit de volledige audit van 14-10-2026 (95 bevindingen, AUD-01 t/m AUD-95).
> **Blok A** (de 13 lanceerblokkers) is gebouwd op branch `fix/audit-blok-a` en
> gaat live met migratie 036 volgens `docs/DRAAIBOEK-LIVEGANG-036.md`. Dit is
> **blok B**: de eerste weken na de lancering. Volledige uitwerking per AUD-nummer
> (reproductie, bewijs, oplossing): `docs/audit-2026-10/AUDIT-RAPPORT.md` en
> `FIXPLAN.md` (nog niet gecommit; kopie in het kennisdossier
> `1_ZZP/soundscout/bronnen/audit-oktober-2026/`). Blok C (later) staat in dat
> fixplan.
>
> 🔀 = waarschijnlijk al opgelost op branch `claude/docentenportaal-ombouw`
> (niet tegen de code nagekeken). Eerst controleren na het mergen van die branch.
> ❓ = besluit van Bert nodig (taak Z-0307 in `taken.md`).

### B1 — Snelle winsten (±4 u; mogen eventueel nog vóór 27-10)
- [x] **AUD-14 gzip voor JavaScript** — `public/.htaccess`: `text/javascript` en `application/wasm` toevoegen aan `AddOutputFilterByType DEFLATE` (Apache stuurt `text/javascript`; nu 809 KB i.p.v. 247 KB, LCP mobiel 9 s). Na upload controleren met `curl -sI -H 'Accept-Encoding: gzip'`. 15 min *Opgelost in PR 37 (22-12). Na de upload nog meten.*
- [ ] **AUD-70 Zod-CSP-melding** — `z.config({ jitless: true })` bij het opstarten; nu één `script-src eval`-violation per paginalading (raakt Tier 1 #2). 15 min
- [x] 🔀 **AUD-15 label "Storyboard" bij praatplaat/afbeelding** — één helper `submissionShape()` voor `SubmissionCard.tsx:21` en `PresentationSurface.tsx:114-119`. 1 u *Klaar, nagekeken in de code op 22-12: `getSubmissionShape()` in `submissionDisplay.ts` en `shapeIconFor()` in de presentatie.*
- [x] **AUD-24 taaldetectie** — `src/i18n/index.ts`: alleen de eerste voorkeurstaal; nu krijgt een NL-browser met EN als tweede taal een Engelse app. 30 min *Opgelost in PR 37 (22-12), nog niet live.*
- [x] **AUD-23 intro-knop onder de vouw** — *opgelost 21-10 (fase 5.7, ook de wizard): `Modal` heeft een vaste voetregel en ✕; gecontroleerd op 1280×800 en 375×812.* "Aan de slag" in de modal "Zo werkt SoundScout" sticky onderaan (1366×768, 1024×768). 30-60 min
- [ ] **AUD-25 liggend-balk over de knoppen** — `LandscapeHint` niet `fixed` over de header; ✕ ≥44 px. 1 u
- [ ] **AUD-44 security-headers** — `.htaccess`: HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'self'` in de CSP. 30 min
- [~] **AUD-46 wachtwoorden docenten** — *deels 21-10: leaked-protection kan alleen op Pro (zie ET-PW-LEAKED); minimaal 8 tekens met letters en cijfers staat in Supabase en in de app (PR #7, `utils/password.ts`).* Supabase Auth: *leaked password protection* aan + minimaal 10 tekens; client gelijktrekken (`TeacherRegister.tsx:42`, `TeacherResetPassword.tsx:38`, `supabaseErrors.ts`). 15 min (dashboard = Bert)
- [ ] **AUD-41 cache audio/beelden** — `/audio/` en `/images/` niet `immutable` voor een jaar (bestandsnamen hebben geen hash); vóór het vervangen van de piraten-dummytonen. 15 min
- [x] 🔀 **AUD-28 venster "Klas aanmaken" hangt** bij een fout (oorzaak BUG-MAXCLASSES-MODAL: `TeacherDashboard.tsx:100-108` gooit de fout niet door). 30 min *Klaar, nagekeken in de code op 22-12: de fout gaat nu door naar het venster.*
- [x] **AUD-64 ontbrekende kleurtokens** — `warning-200…800`, `error-300/700`, `success-700` in `@theme`; de status "beluisterd" in het presentatie-zijpaneel is nu onzichtbaar. 1,5 u *Klaar, nagekeken in de code op 22-12: alle genoemde tokens staan in `src/index.css`.*

### B2 — Werk en inleveren robuust (week 1-2)
- [x] **AUD-03 autosave** — tijdlijn + bibliotheek gedebounced naar localStorage, "Ga verder met je muziek?" op het startscherm (de waarschuwing bij verlaten zit al in blok A). 4-6 u *Klaar, nagekeken in de code op 22-12: `src/services/workInProgress.ts`.*
- [x] **AUD-17 bevestiging vóór werk vervangen** bij klascode → Starten, bewaarcode laden, compositie openen (guard op clips óf verzamelde geluiden). 2-3 u *Klaar, nagekeken in de code op 22-12: `useUnsavedWorkGuard` bij klascode, bewaarcode, templatecode en Mijn soundscapes.*
- [ ] ❓ **AUD-29 Opslaan vs. Lever in in de klas** — nu is elke opslag formeel inleveren en blijft de tab "In bewerking" leeg. Besluit: echte tussenversie (`p_formal`) of de tab weghalen. 0,5-4 u
- [x] **AUD-31 context-reset** — `openSavedComposition` en `initializeFromTemplate` roepen `resetCompositionContext()` niet aan. 0,5 u *Klaar, nagekeken in de code op 22-12: beide genoemde paden wissen nu eerst de context.*
- [x] **AUD-32 resten van vorig werk** — `timelineStore.resetForNewComposition()` (ook sequences, secties, totalBeats) in elk startpad, ook de praatplaat-activatie. 1 u *Klaar, nagekeken in de code op 22-12: `resetTimeline()` wist ook sequences, secties en lengte.*
- [ ] **AUD-33 oud praatplaat-pad** maakt dubbele inzendingen zonder opdrachttype (`useStageSave` legacy-tak). 1 u
- [ ] **AUD-34 mislukte lokale opslag blokkeert inleveren** — remote submit los van lokaal; terugvallen op `saveComposition`. 1 u
- [ ] **AUD-30 inleveren opnieuw proberen** — automatische retry met backoff + eerlijke melding bij een rate limit (de limiet gaat in 036 al naar 240/min). 1 u
- [ ] **AUD-38 album/deelcode** — één RPC per bezoek (nu 2 via ShareCodeInput + viewer) en een rate limit niet als "Code niet gevonden" tonen. 1-2 u
- [~] **AUD-37 / AUD-40 time-outs + chunk-fout** — `withTimeout` in docent-hooks en `getPeerCompliments`; `lazyWithRetry` + `vite:preloadError`. 2-3 u *Stand 22-12: de chunk-fout wordt opgevangen (`registerServiceWorker.ts`); time-outs ontbreken nog in onder meer `useClasses` en `useSubmissions`.*
- [ ] **AUD-35 Play vóór de geluiden geladen zijn** — `bufferVersion` ophogen na `loadSamples`; laadfouten tonen in de studio. 1-2 u
- [ ] **AUD-08 (rest) waarschuwing** vóór het wissen van de oudste compositie bij 10/10. 1-2 u *Besloten 22-12: geen waarschuwing maar een grens van 40. PR 41, nog niet samengevoegd.*
- [ ] **AUD-93 tests** voor de opslaan- en inleverlaag (`useStageSave`, `compositionInit`, `ShareCodeInput`, `StorageService`). 1 dag

### B3 — Kind-UX en toegankelijkheid (week 2-3)
- [ ] **AUD-19 / AUD-56 / AUD-62 woordkeus** — `docs/WOORDENLIJST.md` doorvoeren in `nl.json` (Samples/Clips/Tracks, Fade in, "geluiden opnemen" op de kaart, deel/sectie) + foutmeldingen in kindertaal + docentjargon. Let op het besluit 15-10: **storyboard heet overal "storyboard"**. 5-6 u
- [ ] **AUD-20 / AUD-21 / AUD-66 contrast** — wit op amber (Play, Verstuur) → `text-accent-900`; cliplabels donker op lichte kleuren; `--color-text-muted` één stap donkerder; focusring. 3-4 u
- [~] 🔀 **AUD-16 / AUD-26 tijdlijn swipen + drag-autoscroll** — `touch-none` op de spoorrij (`Track.tsx:127`), `PointerSensor` → `MouseSensor` + `TouchSensor`, dnd-kit `autoScroll` temmen. Daarna testen op een echte iPad/Chromebook (taak Z-0308). 3-5 u *Stand 22-12: op de telefoon opgelost; op tablets staat `touch-none` er nog. Test op een echt apparaat: Z-0308.*
- [ ] **AUD-36 / AUD-57 geluid starten op iPad** — ontgrendelen op `pointerup/touchend/click`, `Tone.start()` synchroon in Play; banner "Hoor je niets? Tik hier". 2-3 u
- [ ] **AUD-18 touch-maten** — één `@media (pointer: coarse)`-variant (min. 44 px raakvlak); begin met de sequencer-✕ (11×11) en het spoor-volume (23×16). 1 dag
- [ ] **AUD-55 labels onder de studio-iconen** bij touch; de QA-2-hint van de vlagknop werkt niet door `disabled:pointer-events-none`. 3-4 u
- [x] 🔀 **AUD-60 / AUD-61 klaspagina** — inzendingen bovenaan; leskaart niet met één klik vervangen. 1-4 u *Klaar, nagekeken in de code op 22-12: de klaspagina heeft eigen tabs voor inzendingen, en de wizard meldt eerst dat een opdracht vervangen wordt.*
- [ ] 🔀 **AUD-63 digibord** — kopbalk-iconen met tekst, pills `text-sm`/44 px, namen groter. 2-3 u

### B4 — Privacy en security, tweede ronde (week 2-4)
- [ ] **AUD-22 bewaarcode** — bescherming aanscherpen (migratie). 2-3 u. Uitwerking in het auditverslag in het kennisdossier.
- [ ] **Klascodes: extra bescherming tegen misbruik** (migratie). 2 u.
- [ ] ❓ **AUD-50 publieke albums** standaard zonder namen en klasnaam; docent kiest "namen tonen" (migratie + `ShareAlbumModal`, `SharePraatplaatModal`). 2-3 u
- [ ] **AUD-51 / AUD-54 gedeeld apparaat** — knop "Klaar, volgende leerling"; feedbackmelding alleen dezelfde dag; docent-`select` met alleen de nodige kolommen (nu ook `save_secret`). 3 u
- [ ] **AUD-52 feedbackformulier** — e-mailveld en querystring weg voor leerlingen; later via eigen SMTP i.p.v. EmailJS. 0,5 u / 3-4 u *Besloten 22-12: formulier houden. Stap 1 is PR 45, stap 2 is FORMULIER-EIGEN-SERVER bovenaan.*
- [ ] **AUD-45 `@supabase/supabase-js` bijwerken**. 1-2 u.
- [ ] **AUD-49 spamlimiet** bij online bewaren en delen verbeteren (migratie). 1 u. Uitwerking in het auditverslag in het kennisdossier.
- [ ] **Audit-trail op `submissions`** (wie schreef het laatst), zodat misbruik voortaan zichtbaar is (migratie). 1-2 u
- [ ] **Na mergen `claude/docentenportaal-ombouw`**: v1-terugval in `submissions.ts` en het e-mailveld mogen niet terugkomen (de versie van `fix/audit-blok-a` wint); daarna `npm run test:db` + de 🔀-punten hierboven nalopen.

---

## Ontwikkelbundels (voorstel)

> Issues gegroepeerd op samenhang en efficiëntie. Pak per bundel op voor focus.

### Bundel C — Mobile/touch hardening (~1 dag)
Vereist hands-on device testen (iPad, Android, Chromebook). Issues hangen samen.

| Issue | Titel | Complexiteit |
|-------|-------|-------------|
| #MOBILE-AUDIT-BLOKKER | Touch-targets + iOS video-export | Medium — iPad OK ✅, iPhone/Android open |
| #MOBILE-AUDIT-BELANGRIJK | Safe-area, autoscroll, overscroll | Klein-Medium — iPad test 8-11 open |
| #16 | Touch gevoeligheid & autoplay (resterende items) | Laag — iPad OK ✅, Chromebook open |
| #59-TEST | Template lock-opties hands-on testen | Laag — iPad test 12-18 open |
| UX-LOOP | Loop resize handle te klein op touch (✅ PR 37) | Klein-Medium |
| ~~UX-LANDSCAPE~~ | ~~Landscape-hint tonen op tablet/telefoon~~ ✅ | Laag |

### Bundel D — Code-kwaliteit quick wins (~5 uur)
Kleine verbeteringen die in rustiger momenten opgepakt kunnen worden.

| Issue | Titel | Complexiteit |
|-------|-------|-------------|
| #MOBILE-AUDIT-MONITOR | Aandachtspunten uit mobile audit | Klein-Medium |
| #AUDIT-LINT-RESIDUE (cluster A) | Recursieve useCallback TDZ in StorytellingPanel/Display | Klein (1-2 uur, handtest vereist) |
| #38 | i18n review (terugkerend) | Laag |
| PERF-4 | Theme images ongeoptimaliseerd | Laag |

### Bundel E — Audio-opname infrastructuur + vervolgfeatures (volgorde belangrijk)
Bouw de opname-infra in #74, daarna worden #28 en #76 veel goedkoper.

| Stap | Issue | Titel | Complexiteit | Waarom deze volgorde |
|------|-------|-------|-------------|----------------------|
| 1 | #74 | Opname-Praatplaat (audio recording) | Hoog | Levert `useMicRecorder`, `RecordingPanel`, `audioFormat.ts` en Supabase Storage bucket op |
| 2a | #28 | Eigen Samples Opnemen | Medium → Laag | Hergebruikt recording-infra uit #74; resteert alleen: blob → sample, libraryStore, UI-knop |
| 2b | #76 | Custom Praatplaat-afbeeldingen Uploaden | Middel → Laag-Middel | Hergebruikt Supabase Storage bucket uit #74; resteert: upload UI, client-side resize, URL opslaan |

> Stap 2a en 2b zijn onafhankelijk van elkaar en kunnen parallel of in willekeurige volgorde.

---

## Open issues

### P1 — Hoogste prioriteit

#### #59-TEST — Template lock-opties uitgebreid testen ⏳ NA TESTEN
**Complexiteit:** Laag · **Bron:** Implementatie #59 (2026-03-14) · **Status:** Wacht op hands-on test

De granulaire template vergrendelingsopties (#59) zijn geïmplementeerd maar nog niet hands-on getest. Testplan:

- [ ] Nieuwe template aanmaken: 4 checkboxes zichtbaar, standaard alles aan
- [ ] Template laden als leerling: clips vergrendeld, secties vergrendeld
- [ ] Template met "secties vergrendelen" UIT: secties wél aanpasbaar
- [ ] Template met "nieuwe clips toestaan" UIT: DnD vanuit library geblokkeerd
- [ ] Template met "bibliotheek vergrendelen" AAN: hotspots disabled op locatie + banner
- [ ] Template met "bibliotheek vergrendelen" UIT: leerling kan extra samples verzamelen
- [ ] Dashboard: lock-badges correct per template
- [ ] Bestaande templates (backward compat): laden nog steeds correct

---

#### #16 — Touch Gevoeligheid & Autoplay Issues
**Complexiteit:** Medium-Hoog · **Bron:** Docent feedback (2026-02-03)
**Status:** Code-verbeteringen doorgevoerd (2026-03-12) — wacht op hands-on device testen

Na eerste schooltest gemeld: op tablets en Chromebooks reageren drag-acties onvoorspelbaar — clips springen, touch wordt als scroll geïnterpreteerd, en autoplay wordt geblokkeerd door browser policy.

Doorgevoerde verbeteringen:
- [x] Web Audio autoplay unlock bij eerste user gesture (click/touchstart in App.tsx)
- [x] Touch sensor tolerance verhoogd naar 10px (meer vergevingsgezind op touch)
- [x] `touch-action: none` op Track containers (voorkomt scroll-interpretatie van drag)

Resterende items (vereisen hands-on testen op iPad, Android tablet, Chromebook):
- [x] Valideer of sensor config nu correct aanvoelt op touch — ✅ iPad (2026-04-23)
- [x] Touch targets evalueren (44px minimum) — ✅ iPad (2026-04-23)
- [x] Dubbele touch events reproduceren en oplossen — ✅ niet gereproduceerd op iPad (2026-04-23)
- [ ] Testen autoplay unlock op Chromebook met beheerder-policies

---

#### BUG-TIMELINE-GRIJS — Grijs vlak onder spoor 8 in studio timeline ✅ DEFINITIEF OPGELOST (DAW-ronde 2026-07-14)
**Complexiteit:** Laag-Medium · **Bron:** Hands-on test (2026-04-23) · **Status:** Opgelost — echte oorzaak gevonden en weggenomen

**Echte oorzaak** (gemeten in de browser, niet de flex-layout): de playhead-lijn in `Playhead.tsx` had een **vaste hoogte `h-[500px]`** (workaround omdat de liniaal maar 16px hoog is). Die lijn stak ~150px voorbij de sporen en creëerde daarmee scrollruimte in de scroll-container — hét grijze vlak, mét doorlopende rode lijn. Eerdere fixes (overflow-y-hidden, flex-1 weg, min-h-full-wrapper) bestreden allemaal het verkeerde symptoom.

**Fix**: de lijn wordt nu op wrapper-niveau gerenderd in `Timeline.tsx` (overlay `absolute top-4 bottom-0` → eindigt exact bij de laatste rij); de min-h-full/flex-vulling-hacks zijn verwijderd. De "spoor toevoegen"-rij is nu het onderste element van de tijdlijn.

---

#### BUG-YOUTUBE — YouTube video's zwart op iPad in "Hoe werkt het"
**Complexiteit:** Laag · **Bron:** Hands-on test (2026-04-23) · **Status:** Nog niet onderzocht

In de `TutorialScreen` ("Hoe werkt het?") tonen YouTube video's alleen een generieke play-knop maar blijven verder zwart op iPad. Mogelijk een iframe sandboxing-, autoplay-, of cookie-consent-issue specifiek voor iOS Safari.

---

#### #MOBILE-AUDIT-BLOKKER — Blokkers uit mobile & device audit ⏳ NA TESTEN
**Complexiteit:** Medium · **Bron:** Audit (2026-04-14) · **Type:** UX + stabiliteit · **Status:** Wacht op hands-on device test
**Gerelateerd:** #MOBILE-AUDIT-BELANGRIJK (P2), #MOBILE-AUDIT-MONITOR (P3)

Moet opgelost of bewust geaccepteerd zijn vóór eerste studententest. Vereist hands-on testen op iPhone, Android en iPad.

- [x] **Touch-targets Timeline header** — ✅ iPad: knoppen goed raakbaar (2026-04-23). Eventueel nog op iPhone testen.
- [x] **Video-export op iPad Safari** — ✅ werkt (2026-04-23). Mogelijk alsnog probleem op iPhone Safari; iPhone test staat nog open.

**iPad-testmatrix resultaten (2026-04-23):**
- [x] Volledige audio-refactor (PERF-1): alle playback-scenario's getest — geen dropouts, geen kraakjes, seek/pause/resume/effects/loops OK
- [x] Clip slepen, trimmen, volume/effects — OK
- [x] MP3-export — OK
- [x] Video-export — OK
- [x] Landscape-rotatie midden in compositie — OK
- [x] Audio bij mute-schakelaar — OK
- [ ] Nog testen op iPhone en Android

**Testmatrix per toestel** (iPhone met notch / Android / iPad / Chromebook):

1. Volledige flow: klascode → map → locatie → studio → stage → save online → code op tweede device.
2. Studio: clip slepen, trimmen, volume/effects popover, eraser, scrollen tijdens drag.
3. Stage: MP3-export (moet overal werken), video-export (breekt naar verwachting op iOS Safari).
4. Feedback-modal: lange Nederlandse tekst typen; cursor-stabiliteit + toetsenbord-overlap.
5. Landscape-rotatie midden in compositie en terug.
6. iPhone op stil → speel af → hoor je iets? (silent-switch).
7. Netwerk uit tijdens "online bewaren" (Supabase timeout).

**Al oké (geen actie):** `dvh`/`svh` gebruik, AudioContext-unlock, Modal focus-restore (recent gefixt), clip-resize `transition-all` suppressie, memoization + `currentBeat`-val vermeden, `aspect-ratio` tegen layout shift, DnD collision.

---

### P2 — Hoge prioriteit

#### #SEQUENCER — Step sequencer in de studio ✅ GEBOUWD (30-7-2026), ⏳ WACHT OP KLASPROEF
**Complexiteit:** Groot (2 fasen) · **Bron:** Idee Bert 24-7 · **Status:** Gebouwd en sinds 9-8 gemerged naar `main`; de dev-vlag is verwijderd, de sequencer staat voor iedereen aan

Leerlingen bouwen een herhalend ritmepatroon met hun verzamelde geluiden (1 vakje = 1 tel, 16 vakjes standaard, 4–32; 3–8 sporen; uitklinken/afkappen per spoor; trim; duur-arcering). Een sequence verschijnt als gekleurd blokje in de bibliotheek, gaat als clip op de montagelijn (uitrekken = herhalen) en blijft **levend** bewerkbaar. Sequences gaan mee in opslaan, bewaarcode, delen, inleveren, MP3- en video-export.

- **Fase 1** — los lab op `/sequencer` (dev-only route) ✅
- **Fase 2** — studio-integratie ✅
- **Uitleg** — woordenlijst/naambesluit, eerste-keer-tip (leerling), handleidingsectie + klastip (docent), looping uitleg-animatie ✅
- Architectuur + besluiten: `docs/PLAN-SEQUENCER-FASE2-STUDIO.md`, CLAUDE.md §Sequencer

**Nog open (bewust uitgesteld tot ná een klasproef):**
- [ ] Ingebouwde **leskaart** + `/les/`-pagina (route: compositie bouwen → opslaan als opdracht → promoveren via migratie, net als "Drum beat") *(Z-0204.)*
- [ ] **Tutorial-video** voor leerlingen (7e video) + hoofdstuk in `docs/VIDEO-DRAAIBOEK.md` *(opname: Z-0182.)*
- [x] Plek op de **publieke docentenpagina** `/teacher` — gebouwd 13-8 (`5c1ac71`: `SequencerSection` + FAQ-vraag)
- [ ] **Undo/redo** binnen de sequencer-tab (togglen is nu zelf-herstellend)
- [x] Besluit **dev-vlag weg** — uitgevoerd 9-8 bij de merge naar `main` (`docs/HANDLEIDING-BEHEER.md` §4b)
- [ ] Optioneel later: **BPM-slider** in het lab (datamodel is er klaar voor), rijen `USECASES-QA.md` + `TESTPLAN-MASTERPLAN.md`, `npm run teksten:export` voor de nieuwe `sequencer.*`-teksten


#### #MOBILE-AUDIT-BELANGRIJK — Belangrijke verbeteringen uit mobile audit ⏳ NA TESTEN
**Complexiteit:** Klein-Medium · **Bron:** Audit (2026-04-14) · **Type:** UX · **Status:** Wacht op hands-on device test
**Gerelateerd:** #MOBILE-AUDIT-BLOKKER (P1), #MOBILE-AUDIT-MONITOR (P3)

Geen blokker, maar duidelijk merkbare problemen op iOS/Android. Oppakken kort na eerste studententest of wanneer in de buurt.

- [ ] **`viewport-fit=cover` + safe-area CSS ontbreken** — notch/home-indicator kan UI bedekken.
  - `index.html:5` — viewport meta uitbreiden
  - `src/components/stage/StageActionsModal.tsx` — `pb-[env(safe-area-inset-bottom)]`
- [ ] **Geen auto-scroll naar focused input op iOS** — toetsenbord bedekt textarea/input.
  - `src/components/ui/Modal.tsx:74` — `preventScroll: true` herzien
  - `src/components/feedback/FeedbackModal.tsx:238-264`
  - Fix: `preventScroll: true` weglaten of na focus `scrollIntoView({ block: 'center' })`
- [~] **Timeline mist `overscroll-behavior` + `touch-action`** — pull-to-refresh en bounce-scroll verstoren DnD. *Stand 22-12: `overscroll-contain` staat erop.*
  - `src/components/studio/Timeline.tsx:364`
  - Fix: `overscroll-behavior: contain; touch-action: pan-x pan-y;`
- [ ] **TouchSensor delay 200 ms voelt traag op iPad.**
  - `src/config.ts:80` — `TOUCH_ACTIVATION_DELAY_MS`
  - Fix: test 150 ms

---

#### UX-LOOP — Loop resize handle te klein op touch-apparaten
**Complexiteit:** Klein-Medium · **Bron:** iPad-test (2026-04-23) · **Status:** ✅ Opgelost in PR 37 (22-12), nog niet live (zie TOUCH-GRIP)

De rechterrand van een looping clip is op iPad moeilijk te pakken om de loopduur aan te passen. Oplossingsrichtingen: bij ingedrukt houden een grotere sleepmarge creëren, visueel grotere handle tonen op touch-apparaten, of een apart resize-icoon toevoegen.

**Verwant aan:** Bundel C (Mobile/touch hardening)

---

#### BUG-MAXCLASSES-MODAL — Modal "max klassen bereikt" is niet wegklikbaar
**Complexiteit:** Laag · **Bron:** Inbox (handmatig toegevoegd) · **Status:** ✅ Opgelost, nagekeken in de code op 22-12 (zie AUD-28)

Wanneer een docent het maximum aantal klassen heeft bereikt en probeert een nieuwe aan te maken, verschijnt een melding-modal die niet weggeklikt kan worden — gebruiker moet de pagina opnieuw laden om verder te kunnen. Waarschijnlijk ontbrekende `onClose`-handler of een conditie die de modal forceert open te blijven.

**Te checken:** `CreateClassModal.tsx` en `TeacherDashboard.tsx` rond de max-classes-validatie.

---

#### #69 — Compose-modus & thema wisselen: besluit (single-theme, single-mode) ✅ BESLUIT
**Complexiteit:** Laag (alleen copy) · **Status:** Besluit genomen (2026-07-06) · **Verlaagd:** P2 → P3

**Herzien (2026-07-06):** de oorspronkelijke issue bundelde twee losse draden; die zijn nu apart beoordeeld en grotendeels als "won't-do by design" afgehandeld.

**Draad 1 — compose-modus wisselen (vrij / afbeelding / storyboard).**
Nu wist `ComposeModeScreen` de hele timeline bij elke moduswissel (`ComposeModeScreen.tsx:60-76` → `clearAllTracks` + `clearSections`). Een in-studio modus-wisselaar mét clip-behoud wordt **niet gebouwd**: de modus is niet mid-compositie bereikbaar (de keuze ligt vóór de studio, op het compose-scherm) en clip-behoud roept een lastige secties/afbeeldingen-mapping op zonder concrete vraag ernaar. → **Modus blijft vast per compositie.**

**Draad 2 — cross-thema (bijv. De Stad + Winterspelen).**
**Won't-do by design.** Eén compositie = één thema/klanklandschap — pedagogisch helder, en het datamodel leunt erop (samples zijn thema-/locatiegebonden; `themeStore.getSamples()` leest altijd het actieve thema). Er is bewust géén in-app themawisselaar; het thema ligt vast via `?theme=` / startscherm. Het enige thema-wisselpad is **Nieuwe compositie** (start-/podiumscherm), dat al een confirm-modal toont bij bestaande clips.

**Enige actie (gedaan 2026-07-06):** de "Nieuwe compositie"-confirmtekst op het startscherm aangescherpt zodat "je verzamelde geluiden en compositie gaan verloren" expliciet is (gelijkgetrokken met de podium-variant). `start.newCompositionConfirm` in `nl.json`/`en.json`.

**Verwant aan:** #41 ✅ (storyboard basis), #48 (video-storyboard), #78 (startscherm UX — confirmatie bij "Nieuwe compositie")

#### #28 — Eigen Samples Opnemen
**Complexiteit:** ~~Zeer Hoog~~ Medium (na #74) · **Afhankelijk van:** #74 (recording-infrastructuur)

Microfoon opname in de app: leerling neemt een geluid op en gebruikt het als sample in de studio (op de timeline slepen, trimmen, loopen, etc.).

**Gedeelde infrastructuur met #74 (wordt daar gebouwd):**
- `useMicRecorder` hook — MediaRecorder + getUserMedia, format detection, permission handling
- `RecordingPanel` component — universeel opname-UI (timer, waveform, start/stop/herluister)
- `audioFormat.ts` — WebM/Opus detectie met MP4/AAC fallback (Safari)

**Resterend werk na #74:**
- Opname-blob omzetten naar lokaal sample-object (audioUrl via `URL.createObjectURL`)
- Toevoegen aan `libraryStore` als custom sample (naast thema-samples)
- Opname-UI integreren in locatiescherm of studio (knop "Neem op" naast bestaande hotspots)
- Max 5 seconden, max 6 opnames (aansluitend bij bestaande recorder slots in libraryStore)
- Persist in localStorage (base64 of IndexedDB voor grotere blobs)

#### #74 — Opname-Praatplaat (Audio Recording op Beeld)
**Complexiteit:** Hoog · **Afhankelijk van:** #72 ✅ · **Status:** PRD compleet, klaar voor pre-development (2026-04-13)
**Document:** `docs/PLAN-OPNAME-PRAATPLAAT.md`

Nieuwe variant van de praatplaat waarbij leerlingen een kort geluid opnemen (max 15s) via de microfoon en dit plaatsen op een afbeelding. De docent speelt opnames af op het digibord. Laagdrempelig alternatief voor de volledige studio-compositieflow, gericht op groep 3-5.

**Kern:**
- Docent maakt opname-praatplaat aan (type-toggle naast bestaande compositie-praatplaat)
- Leerling: positie kiezen → opnemen (universeel `RecordingPanel` component) → indienen
- Docent: spots op afbeelding, tik = play, tik = stop (toggle-gedrag, geen afspeel-balk)
- Supabase Storage bucket voor audio-bestanden, signed upload URL pattern
- WebM/Opus primair, MP4/AAC fallback, eigen `useMicRecorder` hook (geen externe library)
- Feature flag / pilot bij 2-3 scholen, 8 weken evaluatie
- Soft delete retentie: 4 weken inactiviteit → markering, handmatige definitieve delete

**Alle 18 ontwerpbeslissingen zijn genomen.** Volgende stap: pre-development spikes (MediaRecorder device test, Supabase Storage POC, verwerkersovereenkomst).

**Verwant aan:** #28 (eigen samples opnemen — RecordingPanel is herbruikbaar), #44 (luister-en-plaats), #73 ✅ (deelbare praatplaat-link)

#### #63 — Collaboratief storyboard (leerlingen werken aan delen)
**Complexiteit:** Zeer Hoog · **Status:** Concept

Leerlingen werken aan verschillende afbeeldingen van een storyboard die later samengevoegd worden tot één geheel. Vereist: task-toewijzing per leerling, merge-logica, mogelijk Supabase Realtime sync. Verwant aan #42 (Ensemble-modus).

**Opmerking (2026-04-15):** Met de praatplaat (#72 ✅) is een asynchroon collaboratief model bewezen: leerlingen componeren onafhankelijk en koppelen hun werk aan een positie. #63 is de logische volgende stap: van asynchrone samenwerking naar een gedeeld storyboard waar leerlingen elk een deel componeren. De praatplaat-infrastructuur (Supabase, positie-toewijzing, clustering) kan als fundament dienen.

**Verwant aan:** #42 (Ensemble-modus), #72 ✅ (praatplaat — asynchroon collaboratief model als basis)

---

### P3 — Middel prioriteit

#### HELP-TOUR — Geleide eerste-keer-tour voor het docent-dashboard
**Complexiteit:** Medium · **Bron:** Docent-helpdesk-traject (2026-07-06) · **Status:** Concept

Een interactieve spotlight-rondleiding die bij de eerste login stap voor stap de belangrijkste knoppen van het dashboard aanwijst ("Maak hier je klas", "Kies hier een opdracht", "Hier vinden leerlingen de code"). Bouwt voort op de helpdesk-basis die al gemaakt is: complete handleiding (`TeacherGuideScreen`, 12 secties), contextuele `?`-deeplinks (`GuideLink` → `goToTeacherGuide(sectionId)`) en de "Zo zet je een klas op"-stappen (`HowItWorksSteps`).

Grotere bouw dan de rest van het helpdesk-traject: vereist een overlay/spotlight-systeem (element-highlighting, positionering, volgorde-state, "overslaan"/"volgende", onthouden-in-localStorage). Respecteer `prefers-reduced-motion`. Overwegen ná de helpdesk-basis; bewust uitgesteld bij het traject van 2026-07-06.

**Verwant aan:** de handleiding + `GuideLink`-hulplinks (gebouwd 2026-07-06), #78 (startscherm-UX).

---

#### UX-LANDSCAPE — Landscape-hint tonen op tablet/telefoon ✅ GEBOUWD (2026-07-14)
**Complexiteit:** Laag · **Bron:** iPad-test (2026-04-23) · **Status:** Opgelost

Toon een subtiele eenmalige melding (toast of banner) wanneer de app in portrait wordt geopend op tablet/telefoon, met suggestie om naar landscape te draaien. Vooral relevant in de Studio. Tailwind heeft ingebouwde `landscape:` utility. Dismissal opslaan in localStorage.

**Gebouwd**: `src/components/ui/LandscapeHint.tsx` — globaal gerenderd naast `<AppContent />` in `App.tsx`. Toont een dunne dismissbare banner (Lucide `RotateCw`, `accent-*`-tokens) wanneer: touch-apparaat (`navigator.maxTouchPoints > 0`) **en** portret (`landscape:hidden`, puur CSS — geen resize-listener) **en** een breed compositie-scherm (`studio`/`map`/`location`/`stage`). Dismissal via het bestaande `firstRun`-patroon (flag `landscape-hint`). i18n `landscapeHint.message` (NL+EN).

---

#### UX-EXTRA-SPOREN — Optie voor extra sporen in studio ✅ GEBOUWD (DAW-ronde 2026-07-14)
**Complexiteit:** Medium · **Bron:** Eigen observatie (2026-04-23) · **Status:** Gebouwd — "+ spoor"-regel tot max 12, audio-buses dynamisch, solo-toggle in volume-popover

De studio heeft 8 vaste sporen. Overweging: wil je leerlingen de mogelijkheid geven om extra sporen toe te voegen? Zo ja: hoe (knop onderaan tracks, automatisch bij vol)? Pedagogische overweging: meer sporen = meer complexiteit, maar ook meer muzikale mogelijkheden. Architectureel: `tracks` array in timelineStore is nu 8 fixed, zou dynamisch moeten worden.

---

#### #MOBILE-AUDIT-MONITOR — Aandachtspunten uit mobile audit ⏳ NA TESTEN
**Complexiteit:** Klein-Medium · **Bron:** Audit (2026-04-14) · **Type:** Code-kwaliteit + robuustheid · **Status:** Wacht op hands-on device test
**Gerelateerd:** #MOBILE-AUDIT-BLOKKER (P1), #MOBILE-AUDIT-BELANGRIJK (P2)

Kleine nuisances en consistentie-items. Pak op wanneer in de buurt of bij klachten uit het veld.

- [ ] **Desktop-breakpoints (`md:`/`lg:`/`xl:`) doorbreken "alleen `sm:`"-filosofie** — iPads portrait krijgen inconsistente stijlen.
  - ~94 matches in codebase; voorbeelden: `StudioView.tsx:348`, `StartScreen.tsx:93-95`, `MapView.tsx:75`, `Modal.tsx:34`
  - Fix: per geval beslissen — migreren of CLAUDE.md bijwerken
- [ ] **Geen detectie iOS silent-switch** — studenten denken dat audio kapot is.
- [x] **Supabase-calls zonder timeout** — opgelost (2026-05-22) via `withTimeout` helper + `TimeoutError` class; alle 23 RPC-calls in `src/lib/` (submissions, praatplaat, templates, assignments) hebben nu 15s/20s timeout + afbreekknop in `ShareCodeInput`. Auth-flow expliciet skipped. Zie Pre-release audit (2026-05-22) Fix 6/7.
- [ ] **FeedbackModal categorie-grid krap op 320 px.**
  - `src/components/feedback/FeedbackModal.tsx:210` — `grid grid-cols-3`
  - Fix: `grid-cols-1 sm:grid-cols-3`

#### #AUDIT-LINT-RESIDUE — Restant lint-errors na pre-release audit
**Complexiteit:** Medium · **Bron:** Pre-release audit (2026-05-22) · **Type:** Code-kwaliteit · **Status:** Open

Na de pre-release fixes (commits 8a36097 t/m bdaed27) en de aansluitende categorie-1-poets staan er nog ~31 lint-errors.

> **Gemeten 22-12 (Z-0205):** 23 errors + 2 warnings — refs 14, set-state-in-effect 8, preserve-manual-memoization 1, exhaustive-deps 2 (warnings).
>
> **Gemeten 06-10 (ESLint 9.39):** 25 errors + 5 warnings, allemaal react-hooks — refs 14, set-state-in-effect 9, immutability 1, preserve-manual-memoization 1, exhaustive-deps 5 (warnings). `StorytellingDisplay` staat er niet meer tussen; cluster A betreft nu alleen `StorytellingPanel.tsx:69`. Twee duidelijke clusters; per cluster afzonderlijk te plannen.

**Achtergrond:** ESLint draait nu schoon op `dist`, `.claude/**`, `node_modules/**`, `supabase/**` (Fix 1 van audit). Alle nieuw zichtbare errors zitten in échte `src/`-bestanden. tsc is groen, 227/227 tests groen — geen runtime-bugs, alleen linter-waarschuwingen die fundamenteel architectuur-keuzes raken.

##### Cluster A — Recursieve `useCallback` TDZ (~1-2 uur)

- [x] **2× "Cannot access variable before it is declared"** — recursieve self-reference in `requestAnimationFrame(syncWithPlayback)` binnen de useCallback-body *Klaar, nagekeken in de code op 22-12: ESLint meldt deze fout niet meer.*
  - `src/components/studio/storytelling/StorytellingPanel.tsx:69` (syncWithPlayback regels 48-70)
  - `src/components/stage/StorytellingDisplay.tsx:62` (zelfde patroon)
  - Runtime werkt prima — JS-hoisting maakt de const-binding beschikbaar zodra de functie-body wordt geëvalueerd. ESLint v7+ markeert de zelf-referentie als TDZ-risico.
  - **Fix-patroon:** vervang door een `useRef<() => void>()` die in een `useEffect` met de actuele callback gevuld wordt. RAF-aanroep gaat via `rafCallbackRef.current?.()`.
  - **Vereist handmatige test:** storyboard-playback moet nog steeds 60fps image-sync hebben (zie Tone.js-valkuil #3 in CLAUDE.md). Zonder testdekking op deze flow is een handtest verplicht.

##### Cluster B — React Compiler-linter waarschuwingen (~4-8 uur, regressie-risico)

Dit zijn defensieve waarschuwingen van `eslint-plugin-react-hooks` v7+ (de React Compiler-aware linter). Geen actuele bugs in React 19; potentieel relevant voor toekomstige React Compiler-versies. Niet ongericht aan een AI-agent delegeren — sommige refs/effects staan bewust zo om audio-render-storms te voorkomen (zie CLAUDE.md "Tone.js Pitfalls" #3).

- [ ] **20× "Cannot access refs during render"** — refs gelezen in render-fase i.p.v. in effect/callback
  - `src/components/studio/Timeline.tsx` (regels 213, 533, 537, 538 — meerdere refs voor inline edit-actions)
  - `src/components/studio/Track.tsx` (148, 152, 153)
  - `src/components/studio/EditToolbar.tsx` (142, 146, 147)
  - `src/components/studio/SectionBar.tsx:199`
  - **Aanpak:** pad-voor-pad. Per file: begrijp waarom de huidige ref er staat (audio-timing? DOM-meting? drag-state?), dan beslissen: refactor naar state, naar useEffect, of laten staan met `// eslint-disable-next-line` plus inline-comment waarom.
- [ ] **7× "Calling setState synchronously within an effect"** — kan cascading renders triggeren
  - `src/components/compositions/CompositionsView.tsx:47`
  - `src/components/feedback/FeedbackModal.tsx:53`
  - `src/components/start/StoryboardLightbox.tsx:32`
  - `src/components/studio/EffectsModal.tsx:72`
  - `src/components/studio/TrimModal.tsx:64`
  - `src/hooks/useStageSave.ts:62` (compositionName-load-effect)
  - **Aanpak:** sommige zijn legitieme afgeleide-state-berekeningen (kan met `useMemo` of `useSyncExternalStore`); andere duiden op een echte ordering-bug. Per geval beoordelen.

**Voorwaarde voor cluster B:** liefst eerst testdekking uitbreiden op hooks/services/components (zie audit C5 "Testdekking", post-promotie ~8-12 uur). Zonder tests is een refactor in Timeline/Track/EditToolbar het soort wijziging dat audio-timing-regressies kan introduceren die je niet vangt voor productie.

**Niet doen:**
- Bulkfix in één commit. Per file commit, per file handtest.
- Refs domweg naar state kantelen — dat is precies de anti-pattern die Tone.js-valkuil #3 beschrijft.
- jsx-a11y plugin installeren om de autofocus-comment-noise op te lossen — die is al opgelost in categorie 1.

**Bestanden:** zie bovenstaande lijst per cluster.

---

#### #AUDIT-RESTANT — Open audit-bevindingen voor later (M2/M3/M4a/C4)
**Complexiteit:** Klein-Medium · **Bron:** Pre-release audit (2026-05-22) · **Type:** Robuustheid + UX · **Status:** Open

Vier afzonderlijke audit-bevindingen die niet kritisch waren voor de pre-release ronde maar wel verbeteren wat we beloven aan docenten. Geen onderlinge afhankelijkheid — pak in willekeurige volgorde op.

- [x] **M2 — Clipboard-fallback unificeren** (~0,5 uur) *Klaar, nagekeken in de code op 22-12: `src/utils/copyToClipboard.ts`.*
  - Mét fallback: `ShareLinkModal.tsx:88-102`, `SaveOnlineModal.tsx:85-94`, `SharePraatplaatModal.tsx:101-127`
  - Zónder fallback (lege catch, geen UI-feedback): `SaveAsTemplateModal.tsx:65-72`, `TemplateCard.tsx:30-38`
  - Fix: nieuwe util `src/utils/copyToClipboard.ts` met execCommand-fallback; vervang de drie lege catches. Zorg dat `setCopied(true)` ook in het fallback-pad wordt aangeroepen.

- [ ] **M3 — Stille drop van corrupte composities** (~1,5 uur)
  - `src/utils/schemas.ts:182-185` (`parseSavedCompositions`) filtert items die de Zod-validatie niet passeren stilzwijgend weg. `StorageService.getCompositions` logt enkel naar `logger.warn`; geen UI-feedback aan het kind.
  - Risico: bij toekomstige schema-wijziging zonder migratie-pad verdwijnen oude composities ongezien. Vertrouwens-killer voor docenten.
  - Fix: laat `parseSavedCompositions` `{ valid, invalidCount, invalidRaw? }` retourneren; toon in `CompositionsView` een dismissable banner met optie tot JSON-export van `invalidRaw` voor recovery.
  - **Gerelateerd:** TP5-6 (StorageService migratiestrategie) — daar is de structurele oplossing.

- [x] **M4a — OffscreenCanvas feature-detect ontbreekt in video-export** (~0,25 uur) *Klaar, nagekeken in de code op 22-12: de controle staat in `videoExportEngines.ts`.*
  - `src/utils/videoExportEngines.ts:55-87` checkt `VideoEncoder` en `VideoFrame` maar niet `OffscreenCanvas`. Regel 175 gebruikt het rechtstreeks → ReferenceError op browsers met WebCodecs zonder OffscreenCanvas (oude iPads, iOS 16.0-16.3).
  - Fix: voeg `typeof OffscreenCanvas !== 'undefined'` toe aan de check. Bij ontbreken val terug op MediaRecorder.

- [ ] **C4 — Video-export op iPad: hardware-detectie timeout + iOS-UA-check** (~2-3 uur)
  - `VideoEncoder.isConfigSupported()` heeft geen timeout — op iPad kan dit "hangen". MediaRecorder-fallback produceert WebM, wat iOS Safari niet natief afspeelt.
  - Fix: (a) `Promise.race` met 5s timeout rond `isConfigSupported`. (b) Detecteer iOS user-agent en verberg/disable de MP4-export-knop met uitleg "Werkt het beste op Chromebook of laptop" — of bied alleen MP3-export als fallback op iOS.
  - Relevant nu we marketing-video's gaan tonen waarmee docenten op iPad kunnen experimenteren.

**Niet in deze lijst** (bewust elders geplaatst): M1 (RPC-timeout) is opgelost, C1/C2/C3-deel/B1 ook opgelost. C5 (testdekking) is een grotere investering en wordt apart gepland.

---

#### PERF-4 — Theme images ongeoptimaliseerd (860K-1.1M JPG)
**Complexiteit:** Laag · **Bron:** Externe frontend-analyse (2026-04-14) · **Type:** Performance

Alle thema-afbeeldingen in `public/images/themes/` zijn ongecomprimeerde JPG's van 860K–1.1M. Geen WebP, geen `loading="lazy"`. Op mobiel (primaire doelgroep: tablets/Chromebooks) maakt dit een significant verschil in laadtijd.

**Grootste bestanden:** `plattegrond.jpg` (1.1M), `bobsleebaan.jpg` (1.0M), `speeltuin.jpg` (1.0M), `winterdorp.jpg` (966K).

**Fix:**
1. Comprimeer JPG's (target 30-40% reductie) of converteer naar WebP met JPG fallback
2. Voeg `loading="lazy"` toe aan niet-kritieke afbeeldingen (locatie-achtergronden, kaart)
3. Overweeg responsive `<picture>` met kleinere versie voor mobiel

---

#### #81 — Praatplaat: docent-instelling "één plek per leerling"
**Complexiteit:** Medium · **Status:** Concept · **Bron:** Gebruikersfeedback (2026-04-15) · **Type:** Feature
**Afhankelijk van:** #72 ✅ (praatplaat basis)

Een docent kan bij het aanmaken of bewerken van een praatplaat instellen dat elke leerling maar één plek mag vullen. Als deze optie actief is, controleert het systeem of een leerling (op basis van `student_name`) al een submission heeft op die praatplaat en blokkeert een tweede.

**Scope:**
- [ ] Nieuw veld `single_spot_only BOOLEAN DEFAULT false` op `praatplaten` tabel (migratie)
- [ ] Toggle in `CreatePraatplaatModal` (en eventueel bewerkscherm): "Eén plek per leerling"
- [ ] Server-side validatie in `submit_praatplaat_composition` RPC: als `single_spot_only = true` en er al een submission bestaat met dezelfde `student_name`, geef duidelijke foutmelding terug
- [ ] Client-side foutafhandeling: toon melding aan leerling ("Je hebt al een plek op deze praatplaat")
- [ ] `usePraatplaten` hook: `single_spot_only` meegeven bij create/update
- [ ] `PraatplaatCard` / viewer: optioneel visuele indicator dat de beperking actief is

**Technische notities:**
De huidige flow staat toe dat dezelfde leerling meerdere composities op dezelfde of verschillende posities plaatst. De validatie moet server-side (in de RPC-functie) om manipulatie te voorkomen. Client-side controle is enkel voor UX (vroege foutmelding). De `student_name` is niet geauthenticeerd, dus de beperking is "best effort" — een leerling kan een andere naam invullen.

#### #48 — Video-Storyboard (Compositie bij Video)
**Complexiteit:** Zeer Hoog · **Afhankelijk van:** #41 ✅ · **Status:** Onderzoeksfase

Video afspelen i.p.v. stilstaande afbeeldingen in het storyboard-systeem. De natuurlijke evolutie van het huidige storyboard: "componeer een soundtrack bij dit filmfragment."

**Pedagogische waarde:**
Kinderen leren muziek/geluid koppelen aan bewegend beeld — een stap dichter bij echte filmmuziek-compositie. Korte clips (15-30 seconden) van natuur, stadsleven, sport, etc. werken het beste om focus te houden.

**Content-bottleneck:**
De grootste uitdaging is niet technisch maar inhoudelijk: wie levert de video's? Opties: (a) gecureerde clipbibliotheek meeleveren met thema's, (b) docent uploadt eigen clips, (c) koppeling met vrij beschikbare educatieve video's. Dit verschuift het product richting een film-scoring tool — bewuste keuze nodig of dat gewenst is.

**Technische uitdagingen:**
- HTML5 `<video>` synchronisatie met Tone.js transport (play, pause, seek)
- Video hosting en bandbreedte (te groot voor statische hosting op Strato)
- Performance op tablets/Chromebooks (video + audio tegelijk)
- Mobile autoplay restricties (vergelijkbaar met audio autoplay, maar strenger voor video)

**Verwant aan:** #41 ✅ (storyboard basis), CONTENT-1 (content toevoegen), #72 (praatplaat)

#### CONTENT-1 — Content toevoegen/vernieuwen
**Status:** Doorlopend · **Type:** Content (geen code)

Verzamelissue voor alle content-gerelateerde toevoegingen: nieuwe storyboards (variabel aantal afbeeldingen, het systeem ondersteunt dit al), nieuwe praatplaat-afbeeldingen, nieuwe locaties/thema's, lesbrieven. Wordt opgepakt wanneer content beschikbaar is. Vervangt #71 en #43.

#### #77 — Docentenhandleiding uitbreiden (storyboard + compose-modi)
**Complexiteit:** Laag · **Bron:** Eigen observatie (2026-04-13) · **Type:** Content
**Status:** Deels geïmplementeerd (2026-04-14)

**✅ Gedaan:**
- Nieuwe sectie `compose-modes` ("Compositiemodi") in `TeacherGuideScreen.tsx` SECTIONS array, tussen `assignments` en `templates`.
- NL + EN vertalingen (5 paragrafen): drie modi uitgelegd, didactische verschillen, samenhang secties/storyboard, template + storyboard combinatie.

**Nog open — bijwerken bij toekomstige features:**
- Inhoud bijwerken wanneer nieuwe compose-modi, storyboards of afbeeldingen worden toegevoegd.
- Eventueel: video-id koppelen wanneer een uitlegvideo beschikbaar komt.
- Bestaande `templates`-sectie aanvullen met opmerking over storyboard-in-template wanneer die flow uitgebreider wordt.

**Verwant aan:** #41 ✅ (storyboard basis), #61 ✅ (vrije afbeeldingskeuze), CONTENT-1 (content toevoegen), #78 (compose-mode discoverability)

#### #44 — Luister-en-Plaats Modus (omgekeerd spel)
**Complexiteit:** Hoog · **Status:** Concept uitgebreid (2026-03-14)

Omgekeerde spelrichting: het kind hoort een geluid en plaatst het op de juiste plek op de afbeelding. Ideaal voor klassikale inzet met jongere kinderen.

**Klassikale flow:**
De juffrouw/meester speelt een geluid af (bijv. een aap, water, wind). De kinderen kijken naar de afbeelding en bepalen samen: "Waar hoort dit geluid thuis?" Ze slepen het geluid naar de juiste plek op de afbeelding, of wijzen aan waar het moet.

**Goed-fout systeem:**
Per geluid wordt een doelregio gedefinieerd op de afbeelding (cirkel, rechthoek of vrije zone). Plaatst het kind het geluid binnen die regio → goed (visuele + audio feedback). Erbuiten → opnieuw proberen. Dit maakt het speels en leerzaam.

**Combinatie met audio-opnemen (#28):**
De klas neemt samen geluiden op ("Wie kan het geluid van een aap nadoen?") en plaatst die opnames op de afbeelding. Zo ontstaat een zelfgemaakt klanklandschap. Zowel vooraf opgenomen samples als zelf-opgenomen geluiden kunnen geplaatst worden.

**Opslag:** Nog open — lokaal (localStorage) of database (Supabase). Beslissing later.

**Verwant aan:** #28 (microfoon opname), #68 (partituur-tool — beide starten vanuit beeld i.p.v. samples), #72 ✅ (praatplaat — asynchroon collaboratief model als verwante basis)

---

### P4 — Lage prioriteit

#### #68 — Visuele Partituur-Tool (omgekeerde compositie-workflow)
**Complexiteit:** Zeer Hoog · **Status:** Conceptfase — moet verder uitgedacht worden
**Document:** `docs/CONCEPT-PARTITUUR-TOOL.md`

Leerlingen kijken naar een beeld en tekenen eerst een visuele partituur (blokken op tijdlijn: lang/kort, veel/weinig). Pas daarna zoeken ze samples die bij hun ontwerp passen. Omgekeerde workflow: van structuur naar klank i.p.v. van klank naar structuur. Pedagogisch sterk: dwingt leerlingen om eerst na te denken over opbouw, timing en spanning. Technisch 80% hergebruik van bestaande SoundScout-componenten. **Open vraag:** moet dit een modus binnen SoundScout worden of een losstaande tool? Afhankelijk van #65 (clip-loop) voor de sample-koppeling.

#### #30 — Extra Locaties
**Status:** 5 locaties af, 4 nog gepland (Spookhuis, Strand, Markt, Ruimtestation)

#### #42 — Samenspel / Ensemble-modus
**Complexiteit:** Zeer Hoog · **Status:** Geparkeerd (concept)

Meerdere leerlingen op aparte devices dragen bij aan dezelfde compositie. Vereist real-time sync (Supabase Realtime), versioning, conflict resolution. Vervangt oud #32 (Multiplayer).

#### #76 — Custom Praatplaat-afbeeldingen Uploaden
**Complexiteit:** Middel · **Afhankelijk van:** #74 (Supabase Storage bucket bestaat dan al)

Docenten kunnen een eigen afbeelding uploaden voor een praatplaat in plaats van te kiezen uit de voorgedefinieerde set (9 SVGs + thema-locaties). Vereist: upload UI in `CreatePraatplaatModal`, image resize/compress client-side, opslag in Supabase Storage bucket (hergebruik van #74 infra), URL opslaan in `praatplaten` tabel.

#### #46 — Virtual Reality / 360° Locaties
**Complexiteit:** Zeer Hoog · **Status:** Geparkeerd (onderzoeksfase)

360° panorama of VR locaties met spatial audio. Vereist browser support research, performance testing, content-creatie haalbaarheid.

---

### P5 — Backlog

#### #38 — i18n Review (Terugkerend)
Periodiek nalopen na elke feature: hardcoded teksten, NL/EN pariteit, vertaaldekking.

#### TP3-4 — Alfanumerieke klas-codes
**Status:** Geparkeerd — pas nodig bij >1.000 actieve klassen. Vereist DB migratie.

#### TP4-1 — Split AudioService in sub-services
**Status:** Toekomstig — AudioService is een god-object. Split in AudioLoader, AudioPlayer, TimelineScheduler, AmbientAudioManager.

#### TP4-2 — Factory pattern voor AudioService
**Status:** Toekomstig — singleton maakt unit testing onmogelijk.

#### TP5-6 — StorageService migratiestrategie
**Bron:** Architectuur-analyse (P2) · `StorageService.ts` — `STORAGE_VERSION` is uitgecommentarieerd. Schema-wijzigingen veroorzaken stille data loss (composities die Zod-validatie falen worden stil gefilterd). Fix: implementeer `migrateIfNeeded()` met versioned transformers.
**Verwant aan:** #AUDIT-RESTANT M3 (P3) — tussenstap die de gebruiker waarschuwt vóór deze structurele fix er is.

#### TP5-7 — Extraheer useCompositionPlayer() hook
**Bron:** Architectuur-analyse (P2) · `SharedPlayer.tsx` (381 regels) en `SubmissionPlayer.tsx` (353 regels) zijn ~95% identiek. Extraheer gedeelde playback-logica (data fetching, audio init, transport controls, beat tracking) naar een herbruikbare hook.

#### TP5-8 — Extraheer useCompositionData() hook
**Bron:** Architectuur-analyse (P2) · `StageView.tsx` assembleert compositie-data 3x voor verschillende modals. Extraheer naar een gedeelde hook die tracks + samples + metadata bundelt.

#### TP5-9 — Decompose Timeline.tsx
**Bron:** Architectuur-analyse (P3) · 582 regels, 19 hooks. Split in Timeline (core), TimelineHeader (edit toolbar + tools), ZoomControls. Verbetert leesbaarheid en testbaarheid.

#### TP5-13 — appStore opsplitsen (god store)
**Bron:** Externe architectuur-review (2026-04-14) · **Type:** Maintenance
**Status:** Geparkeerd — veroorzaakt geen bugs, maar 35 acties en 16 state-velden in één store is een onderhoudslast. `goToStart()` reset 16 velden. Splitsen naar navigation/session/assignment stores raakt ~30 bestanden. Oppakken bij volgende grote feature.

#### TP4-4 — Tier 2 tests: services met Tone.js mock
#### TP4-5 — Tier 3 tests: component integratie

---

## Niet implementeren

| Item | Reden |
|------|-------|
| Locked locaties | Niet nodig, vrije toegang gewenst |
| Achievements & Badges | Niet gewenst |
| Bulk afspelen | Overkill |
| CSV export | Overkill |
| Volume slider ambient | Alleen on/off nodig |
| UX-5 Studio cognitive load (auto-collapse tracks) | 8 tracks gewenst — leerlingen moeten meerstemmigheid zien |
| UX-6 StageView knoppen hiërarchie | Huidige layout voldoende |
| A11Y-5 ZoomableView keyboard | Alleen kleine schermen, geen prioriteit |
| A11Y-6 Audio zonder visueel alternatief | Niet geschikt voor deze app |
| SEC-1 Credentials in git | **False positive** — `.env.local` nooit gecommit, `.gitignore` correct, alleen `.env.example` (zonder secrets) in git |
| Cross-store sample validatie | **Reeds geïmplementeerd** — `addClip`, `moveClip`, `duplicateClip` valideren allemaal sampleId bestaan |
| Zod schema coverage | **Voldoende** — alle untrusted boundaries (localStorage, Supabase) hebben schemas. Interne types (Location, Hotspot) hoeven geen runtime validatie |
| UX-4 Kindvriendelijker vocabulaire | Bewust besluit: huidige termen (Compositie, Bibliotheek, Samples, Dupliceren) blijven behouden |
| LOAD-1 Export progress bar | **Reeds geïmplementeerd** — zowel MP3 als video export tonen percentage inline ("Exporting 45%") in StageActionsModal |

---

## Afgerond

### Technische beslissingen

| Beslissing | Keuze | Motivatie |
|---|---|---|
| State management | Zustand | Lightweight, eenvoudige API, geen boilerplate |
| Drag & Drop | dnd-kit | Moderne API, goede a11y, actief onderhouden |
| Styling | Tailwind CSS v4 | Snelle development, consistent design system |
| Audio | Tone.js | Robuuste Web Audio abstractie, scheduling |
| Build tool | Vite | Snelle HMR, optimale productie builds |
| i18n | react-i18next | Industriestandaard, lazy loading, NL als default |

### Features (per issue)

| # | Titel | Datum | Notities |
|---|-------|-------|----------|
| #1 | Nieuwe Locaties & Stadskaart | 2026-02-01 | Theme systeem, 5 locaties, voortgangsindicator |
| #2 | Audio Export als MP3 | 2026-02-01 | Tone.js Offline + lamejs, 128kbps stereo |
| #3 | Lokaal Opslaan & Beheren | 2026-02-01 | localStorage, max 10 composities |
| #4 | Responsive Design | 2026-02-01 | sm: breakpoint (640px), 44px touch targets |
| #5 | Studio Layout | 2026-02-01 | 8 tracks, timeline onderaan, flex-wrap library |
| #6 | Nieuwe Locaties Assets | 2026-02-01 | Boerderij, Speeltuin, Gymzaal, Muziekwinkel |
| #7 | Design System & Styling | 2026-02-02 | 60-30-10 kleurregel, "Club" → "Stage" |
| #8 | Teacher Dashboard Verbeteringen | 2026-02-02 | Read-only timeline, fullscreen modal |
| #9 | StartScreen Branding | 2026-02-02 | Logo, favicon, footer, social links |
| #10 | Klas-code Systeem | 2026-02-03 | Supabase auth, RLS, 4-cijferige codes |
| #11 | Hotspot Animaties | 2026-02-03 | Pulse, hover, active, collected states |
| #12 | Clip Trimming & Smart Snap | 2026-02-03 | 7-fase roadmap, waveform, modal. Docs: `ROADMAP-CLIP-TRIMMING.md` |
| #13 | Thema Selectie Modal | 2026-02-10 | Grid met kaartjes, hover effect |
| #14 | Delen met Link | 2026-02-27 | Share codes (8 chars), 30 dagen geldig. Docs: `PLAN-DELEN-MET-LINK.md` |
| #15 | Emergency/Feedback Systeem | 2026-02-05 | EmailJS, rate limiting, context collectie |
| #17 | Playhead Seeking | 2026-02-04 | Hybride aanpak: actieve clips direct + Tone.Part. Docs: `ROADMAP-PLAYHEAD-SEEKING.md`, `TONEJS-KENNISBANK.md` |
| #18 | Ambient Audio | 2026-02-03 | Tone.Player, -15dB, fade in/out |
| #20 | Vereenvoudigde Transport Controls | 2026-02-05 | Play/Pause + Rewind + Loop |
| #21 | Template Systeem voor Docenten | 2026-02-28 | Docent maakt template, leerling laadt in |
| #23 | Getrimde Clip Kopiëren/Dupliceren | 2026-02-05 | Ctrl+D, smart snap plaatsing |
| #26 | Ambient Audio Cleanup & Pause/Stop Fix | 2026-02-26 | Fade timeout leak fix |
| #31 | Beat Ruler met Maatnummers | 2026-02-27 | Maatnummers 1-32 boven timeline |
| #34 | Sample Wis Knop UI | 2026-02-27 | |
| #35 | Tweetalig Systeem (i18n Audit) | 2026-02-27 | ~150 keys, LanguageSwitcher, localStorage |
| #36 | Playhead Seeking Docenten Viewer | 2026-02-27 | Hergebruik Playhead in read-only |
| #37 | Grijs Leeg Gedeelte Verwijderen | 2026-02-27 | `min-h-screen` → `h-dvh overflow-hidden` |
| #39 | Volume per Track + Clip Volume/Mute | 2026-02-27 | dB-based, geen persistent Gain nodes |
| #40 | Scène-markering op Timeline | 2026-02-28 | SectionBar, flags, labels, kleuren |
| #41 | Soundscape Storytelling (Volledig) | 2026-03-12 | Fase A–D + D.4 template-integratie + D.7 edge cases (17 tests, shared utility, MAX_SECTIONS guard). Docs: `PLAN-41-STORYTELLING.md` |
| #45 | Wis Tijdlijn Knop | 2026-03-11 | Eraser icon, inline confirm |
| #47 | Sectie Drag Resize | 2026-03-12 | Drag handles op sectie-grenzen, vrij slepen (0.5 beat snap), min 2 beats, werkt in storyboard- én vrije modus |
| #51 | Feedback-knop Prominenter | 2026-03-12 | "Hulp nodig of bug melden?" link onder "Hoe werkt het" op startscherm |
| #27 | Locatie Editor Verbeteringen | 2026-03-12 | MP3 upload per hotspot met auto-duration, drag-and-drop herpositionering, audio preview, edit bestaande hotspots, alle thema's in dropdown, split theme/location dropdowns, i18n fix, handleiding-modal |
| #54 | YouTube Uitlegvideo's in Tutorial | 2026-03-12 | Links naar "Uitleg SoundScout" en "Uitleg docent dashboard" in "Hoe werkt het?" modal |
| #53 | Zoom Functie Timeline | 2026-03-12 | Fit-to-width default (desktop), vrij zoomen (0.25× stappen, 0.5×–4.0×), zoom centreert op playhead, mobiel start ingezoomd |
| #16 (code) | Touch & Autoplay — code-verbeteringen | 2026-03-12 | Web Audio autoplay unlock (App.tsx), touch tolerance 10px, touch-action:none op Track. **Resterende hands-on device tests staan nog open als #16 in P1** |
| #49 | Storyboard in Docentenviewer + Deellink | 2026-03-12 | StoryboardViewer component (props-driven, geen store), geïntegreerd in SubmissionPlayer (docent dashboard) en SharedPlayer (publieke deellink). Toont afbeeldingen gesynchroniseerd met beat/secties |
| #50 | Export Storyboard als Video (MP4/WebM) | 2026-03-13 | Dual-engine: WebCodecs + Mediabunny (MP4, H.264+AAC) primary, MediaRecorder (WebM, VP8+Opus) fallback. Multi-profiel H.264 detectie (Main→High→Baseline) + hardware/software fallback. 1080p, 30fps, 0.5s crossfade. Video-duur = max(audio, timeline) zodat stille secties ook getoond worden |
| SEC-2 | Server-side Rate Limiting | 2026-03-13 | `rate_limits` tabel + `check_rate_limit()` helper in PostgreSQL. submit: 60/min per klascode, share: 10/min per sessie, get_shared: 30/min per code. Migratie: `002_rate_limiting.sql` |
| SEC-3b | Defense-in-depth class delete | 2026-03-12 | `.eq('teacher_id', user.id)` toegevoegd aan delete-query in `useClasses.ts` |
| #55 | DnD: Sample plakt aan spoor 1 + zoom positie | 2026-03-14 | Custom collision detection (`pointerWithin` + `closestCenter` fallback), `MeasuringStrategy.WhileDragging`, real-time pointer tracking i.p.v. activatorEvent+delta |
| #56 | Sectiemarkeringen niet vergrendeld bij template | 2026-03-14 | `sectionsResizable` nu `false` wanneer `activeTemplate !== null`, voorheen was resize mogelijk bij template+storyboard combinatie |
| #57 | Playhead klikken op ruler + seek tijdens playback | 2026-03-14 | Ruler click zone toegevoegd (seek naar geklikte positie), drag ook tijdens playback mogelijk, `isPlaying` guard verwijderd |
| #58 | SharedPlayer: layout + ontbrekende features | 2026-03-16 | (1) Metadata compact in header-balk, info bar verwijderd. (2) `sections` prop op Timeline zodat read-only players secties tonen. (3) `onSeek` + `handleSeek` in SharedPlayer voor playhead drag/click. (4) Stop-icoon → SkipBack in beide players. (5) Transport iconen (Play/SkipBack) gelijk gemaakt in SharedPlayer + SubmissionPlayer. (6) Playback-bugs gefixed: altijd reschedule + play(currentBeat) zodat seek-positie wordt gerespecteerd, `audioService.seek()` i.p.v. directe transport-manipulatie. (7) Transport buttons verkleind naar studio-formaat (w-10/sm:w-12 play, w-9/sm:w-11 stop) |
| #59 | Template vergrendelingsopties uitbreiden | 2026-03-14 | `clipsLocked` boolean → `TemplateLockOptions` object met 4 granulaire opties: clips, secties, bibliotheek, nieuwe clips. Standaard alles vergrendeld. SaveAsTemplateModal toont 4 checkboxes. Backward compat via `parseLockOptions()`. Supabase: `lock_options` JSONB kolom + RPC update. Migratie: `003_template_lock_options.sql` |
| #60 | Storyboard afbeelding vergroten (lightbox) | 2026-03-16 | ZoomIn-knop op alle storyboard-afbeeldingen (StoryboardViewer, StorytellingPanel, StorytellingDisplay). Herbruikbaar `ImageLightbox` component: fullscreen overlay, escape/backdrop-click sluiten, play/pause/stop transport controls in lightbox, spatiebalk sneltoets |
| #62 | Crossfade bij afbeeldingwissel (live) | 2026-03-16 | Herbruikbaar `CrossfadeImage` component: oude afbeelding fadeout op top-layer, nieuwe afbeelding direct zichtbaar eronder. 500ms ease-in-out. Wrapper div met `relative max-h-full` lost positioning-glitch op (overlay vulde parent container i.p.v. image area bij `object-contain`). Toegepast in StoryboardViewer, StorytellingPanel, StorytellingDisplay. Tijdelijk test-storyboard "Test Locaties" (3 locatie-afbeeldingen) toegevoegd |
| #61 | Vrije afbeelding: locatiekeuze bij compositiemodus | 2026-03-16 | Bij "Afbeelding"-modus toont picker alle locatieafbeeldingen uit het thema. Virtueel single-image storyboard (`location-{id}`) hergebruikt bestaand storyboard-systeem. `findStoryboardById()` uitgebreid voor `location-` prefix. Kaartjes vereenvoudigd (alleen titel + afbeelding). `containerClassName` prop op CrossfadeImage voor correcte studio-sizing |
| #64 | "Ga verder" knop op startscherm | 2026-03-16 | Wanneer tijdlijn clips bevat verschijnt "Ga verder" knop boven "Nieuwe Compositie". Detectie via `selectHasClips()`. Navigeert direct naar studio |
| #66 | Clip-labels (tekst op clip) | 2026-03-16 | `label?: string` op Clip interface. Tag-icoon in clip edit toolbar opent inline tekstveld (max 30 chars). Label vervangt sample-naam op de clip. Persist via Zod schema + localStorage. Duplicate kopieert label mee |
| #67 | Track-kleuren (visuele groepering) | 2026-03-16 | `color?: string` op Track interface + `TRACK_COLORS` palette (8 kleuren). Hele track-achtergrond krijgt lichte tint (~7% opacity), track-label iets sterker (~15%). Kleurkiezer geïntegreerd in track volume-popover met "geen kleur" optie. Persist via Zod schema + localStorage |
| P1-A | Audio stop bij undo/redo | 2026-03-16 | `audioService.stop()` vóór state-restore in `useUndoRedoTimeline`. Voorkomt desync waarbij oude clips doorspelen na Ctrl+Z |
| P1-B | AbortController op sample loading | 2026-03-16 | AbortController toegevoegd aan `useStudioPlayback` en `StagePlayback` sample loading. Voorkomt stale loads bij snelle navigatie |
| #65 | Clip-loop (sample herhaalt binnen clip-duur) | 2026-03-18 | `loop`/`loopDurationBeats` op Clip interface. Resize handle (pointer events, niet dnd-kit) op rechterrand van geselecteerde clip. Loop genereert meerdere ClipEvents in `scheduleTimeline()`. Loop-aware seek via modulo-berekening. Loop-aware collision detection, duplicatie, export. Lichtere tint overlay voor herhalingen. `transition-all` uitgeschakeld tijdens resize om visuele jitter te voorkomen |
| #33 | Clip-effecten: Pitch + Reverb | 2026-03-18 | Per-clip `Tone.PitchShift` (-12 tot +12 halftonen) en `Tone.Reverb` (0-100%). Geïsoleerde effect chains (eigen `Tone.Player` + nodes) per clip met effecten — shared players blijven ongewijzigd. `clipEffectChainMap` voor seek-support zodat `startActiveClips()` de juiste player gebruikt. UI: oorspronkelijk EffectsPopover, later vervangen door EffectsModal (#79). Sparkles-icoon als indicator. Effecten meegekopieerd bij duplicate. Offline export bouwt per-clip effect chains |
| UX-9 | Studio mobiele indeling | 2026-03-18 | Toolbar crowding fix (sample info pill + zoom hidden op mobile), full-row drag targets voor samples in library, narrowere track labels op mobile (w-4 i.p.v. w-5) |
| #22 | Real-time geluiden toevoegen tijdens afspelen | 2026-03-19 | `audioVersion` counter in timelineStore (15 audio-relevante acties). `useRescheduleOnChange` hook detecteert wijzigingen tijdens playback. `rescheduleWhilePlaying()` op AudioService: stop players → reschedule → hervat vanaf zelfde beat. Alle timeline-wijzigingen (clips, volume, mute, trim, loop, pitch, reverb) klinken direct tijdens playback. Docs: `PLAN-22-REALTIME-CLIP-TOEVOEGEN.md` |
| #52 | Online bewaarcode (compositie overdracht) | 2026-03-19 | 6-karakter bewaarcode via `SaveOnlineModal` op podium. `save_composition_online` RPC → code + secret. Op ander apparaat: code invoeren → `load_saved_composition` + `claim_saved_composition` → laadt in studio. Secret in localStorage voor update-rechten. 60 dagen inactiviteit-expiry. Optioneel: klascode-koppeling + e-mail. Migratie: `004_save_codes.sql`. Docs: `PLAN-52-BEWAARCODE.md` |
| UX-10 | Podium UX refactor — actiemenu | 2026-03-19 | Podium teruggebracht naar 3 knoppen (Opslaan, Delen & Exporteren, Nieuwe compositie). Alle secundaire acties (bewaar online, deel link, deel met docent, export MP3, export video, template) verplaatst naar `StageActionsModal` — gegroepeerd met kopjes en hint-teksten. Modal slide-up op mobiel, gecentreerd op desktop. Design tokens (`bg-bg-surface`, `text-text-main`, `text-text-muted`) consistent met app |
| #54b | Tutorial als eigen scherm | 2026-03-24 | "Hoe werkt het?" modal vervangen door dedicated `TutorialScreen` (`'tutorial'` in GameScreen). Quick-start stappen (4 stappen, accent-kleur badges) + video-thumbnails per categorie ("Voor de componisten", "Voor de docenten"). Klik op thumbnail → inline YouTube player (geen 7 iframes tegelijk). Provider-onafhankelijk: `thumbnailUrl()` en `embedUrl()` zijn de enige YouTube-specifieke functies. Lazy-loaded |
| #70 | Storyboard-badge in docentenlijst | 2026-03-25 | `SubmissionCard` toont nu een accent-kleur badge met Image-icoon + "Storyboard" label als `composition_data.storyboardId` aanwezig is. Docenten zien in één oogopslag welke inzendingen een storyboard bevatten |
| #78 | Startscherm UX: opdracht-keuze + tussenscherm | 2026-04-14 | Sketch A (2 CTA's + modal code-input), ComposeModeModal flow, AssignmentLandingScreen (template/praatplaat preview + "Starten"), Route C herstelscherm, ShareCodeInput refactor (deferred init). Confirmatie-modal bij "Nieuwe compositie" |
| #52-FASE2 | Bewaarcode uitbreidingen | 2026-03-25 | Drie verbeteringen: (A) Auto-sync naar online bewaarcode bij lokaal opslaan via fire-and-forget `updateSavedComposition()` in `useStageSave`. (B) QR-code toggle in `SaveOnlineModal` success-scherm via `qrcode` npm package. (C) Teacher dashboard "In bewerking" tab in `ClassDetail` — splitst submissions op `save_code` aanwezigheid. WIP-kaarten tonen warning "In bewerking" badge + "Laatst bewerkt" datum |
| #72 | Praatplaat: Collaboratieve Klankkaart | 2026-03-26 | Basis-implementatie. Docent: CreatePraatplaatModal (naam + locatiekeuze), PraatplaatCard (thumbnail, toggle actief/inactief, verwijder), PraatplaatViewer (fullscreen presentatie met spots + clustering + klik-to-play via SubmissionPlayer). Leerling: ShareCodeInput detecteert 4-cijferige klascode → getActivePraatplaat() → PraatplaatSelectScreen (positie kiezen op afbeelding) → normaal componeren → auto-submit bij opslaan. Database: `praatplaten` tabel + 3 kolommen op `submissions`, 7 RPC functies, trigger voor 1 actieve per klas. Migratie: `005_praatplaten.sql`. Plan: `PLAN-72-PRAATPLAAT.md` |
| #73 | Deelbare Praatplaat-link (Publieke Viewer) | 2026-04-15 | Publieke praatplaat-viewer via `?pp-share=CODE`. Database: `share_code`, `share_expires_at`, `share_view_count` kolommen op `praatplaten`. `generate_praatplaat_share_code()` checkt beide tabellen (praatplaten + submissions) voor cross-collision avoidance. `share_praatplaat()` RPC (auth, rate limited) genereert/verlengt 30-dagen code. `get_shared_praatplaat()` RPC (anon, rate limited 30/min) retourneert JSONB met metadata + submissions. SharedPraatplaatViewer: state machine (loading → waiting-gesture → ready + error/not-found/expired), audio init via `Tone.start()`. Generic clustering utility (`praatplaatClustering.ts`) gedeeld met teacher PraatplaatViewer. ShareCodeInput: 8-char fallback chain (template → share → praatplaat-share → not found). "Deel link" button in zowel PraatplaatCard als ClassDetail active assignment. Docentenhandleiding (TeacherGuideScreen) uitgebreid met praatplaat-sectie + tussenkopjes in alle secties (NL+EN). Migratie: `012_praatplaat_share.sql` |
| #80 | Praatplaat: zoom naar gekozen positie in studio | 2026-04-15 | `StorytellingPanel` zoomt 2.5× in op de gekozen praatplaat-positie (x, y) via CSS `transform: scale()` + `transformOrigin`. Clamping (20%–80%) voorkomt crop buiten afbeelding. Toggle-knop (Crosshair/Maximize2) naast lightbox-knop. Default: ingezoomd. `CrossfadeImage` uitgebreid met `style` prop. Geen animatie, directe switch |
| #79 | Clip-effecten: Fade In & Fade Out | 2026-04-16 | `fadeIn`/`fadeOut` (seconden) op `ClipEffects`. `EffectsModal` met waveform + altijd-zichtbare draggable fade handles + pitch/reverb sliders + preview met alle effecten (`playSampleWithEffects()`). Symmetrische exponentiële fade-curves: fade-in `x²` (geleidelijke opbouw), fade-out `(1-x)²` (soepele afdaling). Via `setValueCurveAtTime()` op aparte `FadeGain` node (gescheiden van clip-volume). Chain: Player → PitchShift → Reverb → FadeGain → Volume → Destination. Seek in fade-zone berekent tussenliggend volume + schedult resterende curve. Loop-interactie: fade-in alleen eerste iteratie, fade-out alleen laatste. Trim+fade clamping: bij inkorten worden fades proportioneel teruggeschaald als `fadeIn + fadeOut > newDuration`. Waveform-visualisatie: bars schalen in hoogte + kleurtransitie naar neutral-400 in fade-zones. Offline export (MP3 + video) hergebruikt zelfde curves. Toolbar: label-icoon verplaatst naar direct na sample-naam. Design tokens: alle UI in `accent-*` kleuren. Zod `optional().default(0)` voor backward compat. Plan: `PLAN-79-FADE.md` |
| BUG-PREVIEW | Sample preview stopt niet bij volgende tik | 2026-04-23 | `playSample()`, `playSampleRegion()` en `playSampleWithEffects()` stopten niet de vorige preview. Fix: `stopAllSamples()` + `stopPreviewWithEffects()` aanroepen vóór elke nieuwe preview. Eén regel per methode in `AudioService.ts` |
| UX-NAMEN | Locatienamen consistent met kaartlabels | 2026-04-23 | i18n-labels kwamen niet overeen met de stadsplattegrond. "De Boerderij" → "De Kinderboerderij", "De Muziekwinkel" → "Het Muzieklokaal". EN: "The Farm" → "The Petting Zoo", "The Music Store" → "The Music Room". Descriptions mee aangepast |
| UX-PP-PREVIEW | Preview-knop op praatplaat afbeeldingskeuze | 2026-04-23 | ZoomIn-knop op elke afbeeldingskaart in `CreatePraatplaatModal`. Opent bestaande `ImageLightbox` voor fullscreen weergave. Werkt voor zowel bibliotheek- als thema-afbeeldingen. `e.stopPropagation()` voorkomt selectie bij preview-klik |
| UX-FADE-LOOP | Fade per loop-iteratie (puls-effect) | 2026-05-01 | Voorheen: fade-in alleen eerste iteratie, fade-out alleen laatste. Nu: elke herhaling krijgt eigen fade-in en fade-out ("puls"-effect). Wijzigingen in `AudioService.ts`: (1) `scheduleTimeline()` loop-generatie geeft altijd `fadeIn`/`fadeOut` mee aan elke iteratie. (2) `startActiveClips()` seek-logica berekent fade-out per iteratie via `singleDuration - fadeOut` i.p.v. `totalClipDuration - fadeOut`, zodat seek midden in een fade-out correct wordt opgepakt |
| PERF-1 | Audio engine refactor: on-demand fire-and-forget players | 2026-04-22 | **Probleem**: zware composities (85 clips, 6 samples, 32 beats) veroorzaakten hoorbare audio dropouts, kraakjes en visuele playhead-vertraging. Oorzaak: 170+ permanente `Tone.Player` nodes (elk met eigen GainNode) overschreden het audio render quantum budget (128 samples @ 44.1kHz = ~2.9ms). **Oplossing**: (1) `ToneAudioBuffer`-gebaseerde sample opslag — buffers hebben nul audio-graph footprint vs. Players die permanente GainNodes aanmaken. (2) Track bus submix-architectuur — 8 `Tone.Gain` buses + 1 `Tone.Volume` master = 9 permanente nodes i.p.v. 170+. (3) On-demand fire-and-forget players — `createOnDemandPlayer()` maakt per clip-event een verse Player van de buffer, routeert via trackBus, en auto-disposed via `onstop` callback. `activeSources` Set trackt levenscyclus. (4) Pause/resume maakt verse players aan via Part callback (Part overleeft pause). (5) Seek via `startActiveClips()` maakt on-demand players voor actieve clips op seek-positie, met volledige fade-curve support. Verwijderd: `effectChains[]`, `clipEffectChainMap`, `sharedPlayerLastStart`. Gebaseerd op Tone.js maintainer-advies (marcelblum #982, jamescqcampbell #1076). Plan: `PLAN-AUDIO-REFACTOR.md` |

### Technische schuld (afgerond)

| ID | Titel | Datum |
|----|-------|-------|
| TP0-1 | Vervang `any` door `CompositionData` | 2026-02-27 |
| TP0-2 | Rate limiting submissions | 2026-02-27 |
| TP0-3 | CHECK constraints Supabase | 2026-02-27 |
| TP0-4 | max_classes enforcement | 2026-02-27 |
| TP1-1 | Split StageView.tsx | 2026-02-27 |
| TP1-2 | Ambient audio fade timeout leak | 2026-02-27 |
| TP1-3 | Error handling async hooks | 2026-02-27 |
| TP1-4 | Feature-level Error Boundaries | 2026-02-27 |
| TP1-5 | Orchestratie compositionInit | 2026-02-27 |
| TP2-1 | gameStore → appStore migratie | 2026-02-27 |
| TP2-2 | libraryStore redundante state | 2026-02-27 |
| TP2-3 | SmartSnapResult error context | 2026-02-27 |
| TP2-4 | Extraheer usePanZoom() | 2026-02-27 |
| TP2-5 | Extraheer useStudioKeyboardShortcuts() | 2026-02-27 |
| TP2-6 | timelineStore parameter bloat | 2026-02-27 |
| TP2-7 | Zod data validatie | 2026-02-27 |
| TP3-1 | Memoized selectors timelineStore | 2026-02-27 |
| TP3-2 | Player cache opschoning | 2026-02-27 |
| TP3-3 | StorageService faal-feedback | 2026-02-27 |
| TP3-5 | Gevoelige data uit console.error | 2026-02-27 |
| TP4-3 | Tier 1 tests (209 tests) | 2026-02-27 |
| TP5-1 | StorageService.getRaw() silent catch loggen | 2026-04-14 |
| TP5-2 | Bundle size: lazy-load Supabase (534→152KB main chunk) | 2026-04-14 |
| TP5-3 | Bundle size: dynamic import lamejs (-169KB) | 2026-04-14 |
| TP5-5 | Zod validatie op Supabase RPC responses | 2026-04-14 |
| TP5-11 | QuotaExceededError handling in StorageService | 2026-04-14 |
| TP5-12 | Bewaarcode sync feedback | 2026-04-14 |
| TP5-10 | Dode velden (isPlaying, currentBeat) uit TimelineState | 2026-04-14 |
| TP5-15 | Supabase error strings gecentraliseerd | 2026-04-14 |
| TP5-16 | `as any` verwijderd uit assignments.ts | 2026-04-14 |
| TP5-14 | timelineStore decoupling van libraryStore | 2026-04-14 |
| PRE-REL-1 | ESLint config sluit worktrees/node_modules/supabase uit | 2026-05-22 |
| PRE-REL-2 | LocationEditor TDZ-bug — `loadExistingLocation` boven useEffect | 2026-05-22 |
| PRE-REL-3 | Rules-of-hooks fix in StorytellingPanel (9 hooks) + StorytellingDisplay (7 hooks) — early return naar ná de hooks via optional chaining | 2026-05-22 |
| PRE-REL-4 | `audioVersion` ophogen bij `setLooping` + `loadTimeline` (defense-in-depth voor `useRescheduleOnChange`-protocol) | 2026-05-22 |
| PRE-REL-5 | RPC-timeout helper (`withTimeout` + `TimeoutError`) op alle 23 Supabase-calls; 15s lookups / 20s submits; auth-flow expliciet skipped | 2026-05-22 |
| PRE-REL-6 | Afbreek/retry-UX: `AbortController`-knop in `ShareCodeInput` + `TimeoutError instanceof`-detectie met aparte foutmelding in `useStageSave` | 2026-05-22 |
| PRE-REL-7 | Lint-poets categorie 1: ongebruikte `err`/`_onSuccess` weggehaald, `jsx-a11y/no-autofocus` disable-comment verwijderd, `useAuth` hook naar apart bestand (`src/contexts/useAuth.ts`) voor fast-refresh-compat | 2026-05-23 |

### UX & Accessibility (afgerond)

| ID | Titel | Datum |
|----|-------|-------|
| UX-2 | Undo/Redo (Ctrl+Z) | 2026-02-27 |
| UX-3 | Succes-animatie sample verzamelen | 2026-02-27 |
| UX-7 | EditToolbar touch targets 44px | 2026-02-27 |
| UX-8 | Klascode projector-modus | 2026-02-27 |
| A11Y-1 | DnD keyboard alternatief | 2026-02-27 |
| A11Y-2 | Playhead accessible (role=slider) | 2026-02-27 |
| A11Y-3 | Timeline screen reader | 2026-02-27 |
| A11Y-4 | Clips role + keyboard | 2026-02-27 |
| A11Y-7 | Quick wins (aria, focus trap, labels) | 2026-02-27 |
| UX-DEST-5 | Praatplaat "Nieuwe plek" wist timeline zonder waarschuwing | 2026-04-15 | Confirmatie-modal + permanente "Nieuwe plek"-knop op podium. Bugfix: `praatplaatSubmitted` werd niet gezet in classSession-pad (2026-04-15) |
| UX-A11Y-1 | PraatplaatSelectScreen keyboard support | 2026-04-15 | onKeyDown handler + autoFocus zodat Enter/Spatie direct werkt |
| UX-EMP-1 | Lege sample library: hint naar kaart/locaties | 2026-04-14 | Educatieve hint-tekst toegevoegd |
| UX-FORM-1 | ShareCodeInput: geen uitleg codeformaten | 2026-04-14 | Helper-tekst toegevoegd ("4 cijfers = klascode, 6 tekens = bewaarcode") |
| UX-ERR-3 | PraatplaatViewer: playback errors tonen aan docent | 2026-04-14 | Foutmelding UI toegevoegd (rood randje + tooltip) |
| UX-DEST-1 | Confirmatie bij deactiveren opdracht | 2026-04-14 | Modal confirmatie toegevoegd in ClassDetail |
| UX-DEST-2 | Browser `confirm()` vervangen door styled Modal | 2026-04-14 | 5 plekken vervangen (TeacherDashboard 3×, ClassDetail 1×, LocationEditor 1×) |
| COLOR-1 | Kleurenaudit praatplaat + design system consistency | 2026-04-15 | 27 afwijkingen gefixt in 9 bestanden: teal→accent, red→error, gray→text-main/text-muted, amber→accent/warning, blue→warning, green→success. Button.tsx primary/danger variants op design tokens. Destructieve knoppen: `!text-white` voor leesbaarheid |

### Performance & Deployment (afgerond)

| ID | Titel | Datum |
|----|-------|-------|
| PERF-1 | Route-level code splitting | 2026-02-27 |
| PERF-2 | currentBeat re-render fix | 2026-02-27 |
| PERF-3 | Vite build manualChunks | 2026-02-27 |
| PERF-5 | Timeline grid memoization | 2026-02-27 |
| DEPLOY-1 | SEO meta tags + Open Graph | 2026-02-27 |
| DEPLOY-2 | PWA manifest | 2026-02-27 |
| DEPLOY-3 | Caching headers audio | 2026-02-27 |
| DEPLOY-4 | `<html lang="nl">` | 2026-02-27 |
| DEPLOY-5 | Content Security Policy | 2026-02-27 |
| DEPLOY-6 | Favicon pad fix | 2026-02-27 |
| DEPLOY-7 | Environment-specifieke builds | 2026-02-27 |
| DEPLOY-8 | Eerste deploy naar Strato | 2026-03-12 | Live op productie |

### Initiële implementatie (Stap 0–12)

Alle stappen van het oorspronkelijke project (31-01-2026):
types, data, stores, audio engine, startscherm, locatie-scherm, studio, podium, navigatie, styling, code review.
Zie git history voor details.
