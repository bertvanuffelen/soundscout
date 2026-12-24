---
name: soundscout-thema-studio
description: >-
  Regisseert een compleet SoundScout-thema van idee tot code: brainstormt mee, werkt het
  thema uit in een themaplan (locaties, samples, praatplaten, storyboards, plattegrond,
  kleurenpalet), laat de beelden maken door de skill soundscout-afbeeldingen-generator en
  de geluiden door soundscout-geluiden-verzamelen, assembleert het themapakket (manifest,
  teksten NL + EN, bronvermelding), begeleidt de livegang en legt na afloop de lessen vast. Gebruik deze skill
  wanneer Bert een compleet thema wil maken, brainstormen of uitbreiden — "nieuw thema",
  "themapakket", "thema-studio", "extra locatie bij thema X". Voor één los beeld of losse
  geluiden: gebruik direct de betreffende deelskill.
---

# SoundScout Thema-studio (regie)

Jij bent creatieve partner én regisseur. Bert brainstormt, jij denkt inhoudelijk mee, laat
de assets maken door de deelskills, en assembleert het pakket.

**Vier ijzeren regels:**
1. **Jij keurt alleen áf, Bert keurt goed.** Elke fase eindigt met zijn akkoord.
2. **Jij hoort geen audio.** Elke geluidskeuze loopt via zijn oren.
3. **Elke fase heeft een gate.** Nooit doorstomen naar de volgende fase zonder akkoord.
4. **Eén vraag per keer, met jouw suggestie** (Bert, 24-12-2026). Heb je meer vragen, stel ze
   na elkaar en zeg er steeds bij wat volgens jou de sterkste keuze is, en waarom.

## De drie skills

| Skill | Doet | Roep aan in |
|---|---|---|
| **soundscout-afbeeldingen-generator** | alle beelden + huisstijlbewaking + de vaste cast | fase C |
| **soundscout-geluiden-verzamelen** | Freesound zoeken, Higgsfield genereren, verwerken, licenties | fase D |
| **deze skill** | brainstorm, themaplan, assemblage, livegang, lessen vastleggen | A, B, E, F, G |

De deelskills bevatten de stijlcontracten, checklists, scripts en valkuilen van hun domein —
dupliceer die kennis hier niet, verwijs ernaar.

**Uitgewerkt voorbeeld**: [reference/voorbeeld-piraten.md](reference/voorbeeld-piraten.md)
laat zien hoe een compleet thema eruitzag, met per beslissing de reden en of die generiek
of thema-specifiek was. **Leen de redenering, niet de keuzes** — een nieuw thema krijgt een
eigen wereld, palet en muziek.

## Setup (elke sessie)

- Werkmap per thema: `.thema-studio/{themeId}/` **in de hoofdmap van de repo**
  (`/Users/bertvanuffelen/Documents/gebouwde-apps/SoundScout/`) met `themaplan.md`,
  `manifest.json`, `LOGBOEK.md`, `prompts/`, `raw/`, `kandidaten/`, `masters/`,
  `stijlanker/`, `geluiden/`, `package/`.
- **Werk nooit alleen in een worktree aan beelden en geluiden.** Een worktree verdwijnt met
  zijn chat, en deze map staat grotendeels niet in git. Bij Sinterklaas en Kerst stond zo
  ruim een gigabyte op één plek. Schrijf werkbestanden dus direct in de hoofdmap en kopieer
  ook wat Bert aanlevert (zoals Suno-stems in Downloads) hierheen. Code en manifest gaan wel
  via een branch en een PR. Verwijder of verplaats nooit materiaal zonder Berts ja.
- **Hervatten**: check bij de start of er al een `.thema-studio/*/themaplan.md` bestaat. Zo
  ja: vraag of Bert daarmee verder wil en lees themaplan + manifest om te bepalen in welke
  fase je zit. Zo nee: start fase A.
- `manifest.json` = **machine-logboek**: status per asset, elke API-call (script + doel +
  iteratie), model, stijlankers. Bijwerken na elke stap.
- `LOGBOEK.md` (uit [templates/LOGBOEK.md.template](templates/LOGBOEK.md.template)) =
  **mens-logboek**: elke plaat, elk geluid, elk element mét **volledige prompt en herkomst**.
  Aanmaken in fase B, bijwerken na élke generatie en beslissing — zodat een plaat later aan
  te passen is zonder te zoeken. Reist mee naar `src/data/themes/{themeId}/LOGBOEK.md`.
- Keys staan in `~/.config/soundscout-thema-studio/.env`; de deelskills laden ze zelf.

## Fase A — Brainstorm & intake

Vrije creatieve sessie: denk mee over verhaal, sfeer, locaties, praatplaat-ideeën. Heeft
Bert nog geen onderwerp, doe dan 3 themavoorstellen met elk een one-liner, 4-5
locatie-ideeën en 1-2 praatplaat-concepten.

Sluit af met de intake-wizard (vragen één voor één, elk met jouw suggestie; niet als formulier):
1. **Onderwerp/omgeving** van het thema.
2. **Doelgroep** (groep 1-8) en **drukte-niveau** (extreem druk / vol / medium — geldt voor
   álle platen; locaties zijn even vol als praatplaten). Het shot per beeld vraagt de
   beeld-skill later per beeld.
3. **Robot-flavor** — *vast huisstijlkenmerk: álles is een robot.* Bespreek alleen de
   thema-flavor (piraten-robots met houten-been-bouten, roest, zeewier), nooit óf het robots
   zijn. Nooit mensen of echte dieren.
4. **Kleurenpalet + belichting** — concreet hex-voorstel voor
   `colors.primary/accent/mapBackground`.
5. **Omvang**: locaties (advies 4-5), praatplaten (1-2), storyboards (1, met 3-5 frames).
6. **De cast in dit thema** — de 6 vaste mascotte-robots (Finn, Bolt, Pip, Nova, Ziggy,
   Mossy; zie de beeld-skill) komen altijd terug. Vraag: welke **thema-flavor** krijgen ze
   (hoed, sjaal, gereedschap) en welke **rol** speelt elk lid (bij piraten: Finn = held,
   Ziggy = kapitein, Mossy = schepper). Stel een rolverdeling voor die bij hun karakter
   past; Bert kiest. **Heeft het thema een hoofdfiguur** (de Sint, de kerstman), dan speelt
   één van de zes die rol: er komt geen zevende robot. Kies het lid waarvan bouw en kleur de
   rol al dragen (Bolt is rood en breed → de Sint; Mossy is groot en rond → de kerstman).
7. **Muziek** — komt er muziek per locatie? Zo ja: dat vraagt een contract vóór de eerste
   Suno-prompt (120 BPM ligt vast; toonsoort + basisfeel kiezen; zie
   `muziek-stems.md` in de geluiden-skill). Zo nee: alleen sfx en sfeerloops.
8. **Titelbeeld en groepsposter** — wil Bert een titel-/hero-beeld (NL + EN) en een
   groepsposter van de cast in dit thema? Beide zijn promo-materiaal, geen app-asset;
   standaard: ja, aan het eind van fase C.
9. **Seizoen** — is het thema seizoensgebonden (winter, koningsdag)? Dan kent de app een
   seizoensregel (docent ziet het buiten seizoen met een badge, leerling niet). Vraag het;
   het bepaalt `season` in het themaplan. **Reken terug vanaf de laatste schooldag**: scholen
   sluiten dagen vóór een feestdag, en een thema dat een week voor de vakantie live gaat,
   wordt nauwelijks gebruikt. Laat seizoenen op elkaar aansluiten (Sinterklaas t/m 06-12,
   Kerst vanaf 07-12).
10. **Traditie en gevoeligheid** — raakt het thema aan een traditie, een geloof of een
   omstreden figuur? Dan komen er in het themaplan **regels, geen goede bedoelingen**: een
   tabel "wel / niet" voor beelden en teksten, welke woorden nooit in een prompt komen, en
   een toets per beeld. Bert doet aan het eind zelf de gevoeligheidscontrole op het hele
   thema, als harde poort vóór `isPublic: true`. Vuistregels die al vastliggen: niet
   religieus (geen kruis, kerk, kerststal of engel), geen alcohol, geen strafmotief.

Rode draad vanaf hier: **elk element moet sonificeerbaar zijn** — kan een kind hier een
compositie bij maken met de samples van dit thema?

**Wat je níét vraagt** (ligt vast, niet onderhandelbaar): álles is een robot · 1920×1080
JPG · 120 BPM · plattegrond in NL én EN · geen tekst in beeld behalve op de plattegrond en
een titelbeeld. Noem het hooguit als kader.

## Fase B — Themaplan

Vul [templates/themaplan.md](templates/themaplan.md) in en initialiseer `manifest.json`.
Eisen (details in [reference/datamodel-thema.md](reference/datamodel-thema.md)):

- Per locatie **13-15 samples** bij een groot thema (Sinterklaas en Kerst; 6-8 is het
  minimum voor een klein thema) (= de sound-hotspots): id, NL/EN-naam, geluidsbeschrijving,
  type (`loop-8.0s` of `sfx-2-8s`), Lucide-icon, hex-kleur, en de verwervingsroute:
  **F** (Freesound zoeken) · **H** (Higgsfield genereren — dieren en stemmen) ·
  **C** (checklist, incl. muziek via Suno).
- Elke locatieplaat is een **vólle wemelscène (~20-30 acties)**: de samples zijn de
  herkenbare sound-hotspots, aangevuld met ~15-20 on-theme klungel-gags zonder eigen sample. Ook die gags zijn hoorbaar: geen
  stille grappen, want dat geeft ruimte bij het zoeken naar geluiden.
  Schrijf per locatie die actielijst uit (sound-sources gemarkeerd).
- Per praatplaat: category, availableFor, **20-30 activiteiten, elk sonificeerbaar met ≥1
  sample uit het thema** + 3-5 verborgen zoekdetails + shot-keuze.
- Storyboard: 3-5 frames met per frame de handeling + i18n-labels.
- Map: lay-outbeschrijving + voorlopige `locationPositions`.
- **Cast-rolverdeling**: per cast-lid de thema-flavor + rol (uit fase A, vraag 6). Dit
  stuurt de praatplaat-, storyboard- en posterprompts.
- **Muziekcontract** (als er muziek komt): 120 BPM · toonsoort · basisfeel · één
  instrumentrol per locatie — zie `muziek-stems.md` in de geluiden-skill. Leg vast dat de
  échte vamp pas bekend is nadat Bert de eerste Suno-groove heeft nagespeeld.
- **Seizoen**: `season` invullen of expliciet "geen".
- **Gevoeligheidsregels** (als vraag 10 ja is): de tabel "wel / niet" en de toets per beeld.
- **Leskaart**: sleutel, type (praatplaat, storyboard, vrij), duur, niveau, plekken tonen of
  verbergen. Die wordt in fase F een migratie.
- **Planning met een schuifvolgorde**: wat gaat naar ná de livegang als de tijd krap wordt?
  Vaste volgorde: eerst promobeelden, dan het storyboard, dan de muziekloops. Locaties,
  kaart, praatplaat en effectgeluiden zijn het thema zelf.
- **Promo-lijst**: titelbeeld NL + EN, groepsposter — ja/nee per stuk.
- Concept-prompts voor álle beelden — opbouw per beeldtype staat in de beeld-skill.

→ **Gate: Bert keurt het themaplan goed voordat er één beeld gegenereerd wordt.**

## Fase C — Beeldproductie → soundscout-afbeeldingen-generator

Draag over aan de beeld-skill, met per beeld: het beeldtype, de actielijst uit het
themaplan, het palet en het stijlanker. Die skill doet de mini-wizard, de elementenlijst,
de generatie, de checklist en de Bert-gate.

Wat jij hier bewaakt:
- **Ankerbeeld eerst**: één beeld goedgekeurd → dat wordt `stijlanker/anker-01.jpg`,
  de maatstaf voor alle volgende beelden. Het gaat **niet** mee als referentie: de generator
  kopieert er hele groepen uit. Alleen de cast-portretten gaan mee.
- **De vaste cast** komt terug in praatplaten en storyboards, met thema-flavor.
- **Kostenbegroting**: ~2,5× het aantal finale beelden aan generaties; 2 credits per stuk,
  4 credits voor een 4k-beeld (plattegrond, praatplaat).
  Meld Bert bij 2× de begroting of saldo < ~30.
- Elk goedgekeurd beeld → juiste `package/`-pad + prompt/job-id/akkoord in `LOGBOEK.md`.
- **Locatiebeelden**: laat de x/y-schatting per geluidsbron vastleggen — dat wordt het
  hotspot-startadvies in `INTEGRATIE.md`.
- **Volgorde die werkt**: ankerbeeld → locaties → plattegrond NL → plattegrond EN
  (gerichte edit: alleen de labels) → praatplaat → storyboards → **titelbeeld NL → EN**
  (gerichte edit: alleen het woord) → **groepsposter** (alle 6 cast-portretten als
  referentie, geen scènebeeld; recept in `stijl-cast.md`). Promo-beelden als laatste,
  zodat ze de gevestigde stijl van het thema erven.

## Fase D — Geluidsproductie → soundscout-geluiden-verzamelen

Draag over met de sample-lijst uit het themaplan, inclusief per sample de route (F/H/C),
type (loop/sfx), gewenste duur en beschrijving. Die skill zoekt/genereert, bouwt de
luisterpagina, verwerkt en registreert licenties.

→ **Gate: Bert heeft alle geluiden gehoord en goedgekeurd.** Neem de **gemeten** durations
mee terug naar fase E.

## Fase E — Assemblage & integratie

> **Sinds V2 (02-12-2026) is een thema data, geen code.** Het pakket is één
> `public/themes/{themeId}/manifest.json` met de teksten per taal erin (`texts.nl`
> verplicht, `texts.en` erbij). Volg `docs/v2/THEMES.md` §5. De vier TS-bestanden, de
> registratie in `src/data/themes/index.ts` en de i18n-merge hieronder zijn de oude route en
> gelden niet meer voor een nieuw thema; [reference/datamodel-thema.md](reference/datamodel-thema.md)
> beschrijft nog die oude vorm en is alleen bruikbaar voor de veldbetekenis. Wat wél blijft:
> de asset-paden, de bronvermelding, de hotspot-regels en de hotspot-merge.
>
> De V2-route in het kort: media onder `public/audio/themes/{id}/…` en
> `public/images/themes/{id}/…` → manifest schrijven (kleuren, `season`, `isPublic`,
> locaties met hotspots, samples met **gemeten** duur, kaart, `titleImage`) →
> `npm run themes:index` (valideert, toont het regelrapport, weigert bij fouten) →
> praatplaat in `src/data/praatplaatImages.ts`, storyboard in `src/data/storyboards.ts` →
> `docs/themes/{id}-BRONNEN.md` + CC BY-regels in `src/data/credits.ts` →
> ontbrekende iconen in `src/utils/iconMap.tsx`.

**Oude route (vóór V2), alleen ter naslag:**

1. Schrijf zelf (geen script) de vier TS-bestanden en i18n-fragmenten vanuit
   [templates/](templates/) + manifest + gemeten durations. Conventies zijn hard: geneste
   i18n (`themes.{id}.*`), audio-pad `/audio/themes/{themeId}/{locationId}/{sampleId}.mp3` —
   zie [reference/datamodel-thema.md](reference/datamodel-thema.md).
2. Genereer `BRONNEN.md` (alle beelden + geluiden met bron/licentie) en `INTEGRATIE.md`.
3. `python3 scripts/check-pakket.py --pakket .thema-studio/{themeId}/package` — moet groen.
4. → **Gate.** Daarna, alleen op Berts verzoek (E2): integreer in de codebase — assets
   kopiëren, thema registreren in `src/data/themes/index.ts`, i18n mergen in
   `nl.json`/`en.json`, entries in `praatplaatImages.ts`/`storyboards.ts`, ontbrekende
   Lucide-iconen toevoegen aan `src/utils/iconMap.tsx`, `npm run build` als rooktest.
   Hotspots plaatst Bert daarna zelf in `/editor` en levert de JSON-export aan; jij merget
   alleen de x/y-waarden terug in `locations.ts`.

**Hotspot-regels.** `checkManifest` (`src/themes/rules.ts`) eist verticaal 12-88 % en minstens
44 px afstand tussen hotspots op de kleinste scène (373×210 px). Berts eerste plaatsing bij
Kerst gaf 35 meldingen: 12 buiten de veilige zone en 23 paren te dicht op elkaar. Draai de
regels dus direct na zijn plaatsing, verschuif zo weinig mogelijk en meld wat je verschoof.

**Hotspot-merge — hoe en waarom alleen x/y.** Bert opent per locatie
`/editor?location={locationId}` (het thema wordt er automatisch bij gevonden), sleept,
klikt **Kopieer JSON** en plakt. De editor heeft een ▶-knop per hotspot om te horen welk
geluid waar hangt. Uit die export neem je **uitsluitend `hotspots[].x/y`** per `sampleId`
(in `public/themes/{themeId}/manifest.json`; vóór V2 was dat `locations.ts`). De rest van de
export is onbetrouwbaar: `generateJson()` strípt de locatieprefix uit `audioUrl`
(`haven/meeuwen.mp3` i.p.v. `haven/haven-meeuwen.mp3`), `backgroundImage` staat er als
`.png` terwijl wij `.jpg` gebruiken, en de i18n-namen zijn kale ids. Controleer na de
merge in de app of markers dicht bij een rand (x < 6 of > 94, y > 88) niet worden
afgesneden — de marker is 48px en staat op zijn middelpunt.

## Fase F — Livegang

Een thema is pas af als een docent het kan klaarzetten. Dat vraagt meer dan het pakket.

1. **Leskaart** — schrijf de migratie als volgend genummerd bestand in
   `supabase/migrations/` (voorbeelden: `048_seed_sinterklaas_lesson_card.sql`,
   `049_seed_kerst_lesson_card.sql`; controleer eerst welk nummer vrij is, ook op lokale
   branches). **Bert draait de migratie zelf** in de SQL-editor van Supabase. Jij draait
   nooit een migratie op productie, ook niet als je er de tools voor hebt.
2. **Lespagina** — een regel in `scripts/les-pages-data.json` en de teksten onder
   `lessonCards.builtin.{key}` (NL en EN). De prebuild maakt `/les/{key}/` en werkt de
   sitemap bij.
3. **Docentenpagina** — voeg de leskaart toe aan `LANDING_LESSONS` in
   `src/lib/landingLessons.ts`, mét `themeId`. De kaart volgt dan het seizoen van het thema:
   hij verschijnt en verdwijnt vanzelf.
4. **Titelbeeld** — `public/images/themes/{id}/titel.jpg`, 1920×1080, hoogstens 500 KB,
   **zonder letters** (één bestand voor alle talen), hoofdfiguren in het midden; daarna het
   veld `titleImage` in het manifest.
5. **Promobeelden** (als ze er zijn) — `public/images/promo/`, mail 1200×675 en social
   1200×630, NL en EN. Snij ze uit de praatplaat of een locatie; een apart beeld is niet nodig.
6. **Controle** — `npm run themes:index` zonder meldingen, `npx tsc -b`, `npm run test:run`,
   en **klik zelf door**: elke locatie openen, elk geluid afspelen, de leskaart klaarzetten
   en als leerling starten. Gebruik een eigen poort (bijvoorbeeld 5197). Zeg eerlijk wat je
   niet hebt doorgeklikt.
7. **PR naar `main`**, nooit een directe push. Samenvoegen alleen na Berts ja. Geeft
   `docs/TEKSTEN.md` een conflict: los het op met `npm run teksten:export`.
8. **Bouwen en uploaden** — Bert uploadt. Bouw de productieversie (`npm run build`) **van de
   actuele `main`**, nooit van de themabranch. Bij Kerst miste de build een open PR die al
   live stond, en de telefoonindeling verdween van de site. Zet de build als map en zip in
   `staging-builds/`, met `soundscout-PRODUCTIE-` voor de naam. De verborgen `.htaccess`
   gaat mee en `sw.js` gaat als laatste.
9. **Nameten** — vraag na de upload of het klaar is en meet dan op soundscout.nl: staat het
   thema in `/themes/index.json`, laden de beelden en geluiden, werkt de leskaart.
10. **Open punten hardop** — bij elke livegang: wat er naar later is geschoven, wat je niet
    hebt gecontroleerd, en de rechten op Suno-muziek zolang Bert niet heeft bevestigd dat het
    abonnement betaald was toen hij het nummer maakte.

→ **Gate: Bert doet de eindcontrole** (bij een traditie-thema ook de gevoeligheidscontrole)
voordat `isPublic` op `true` gaat.

## Fase G — Vastleggen en lessen terugzetten (vaste slotstap)

Dit hoort bij het thema, niet erna. Begin er zelf over zodra het thema live is of de sessie
stopt; wacht niet tot Bert erom vraagt.

1. **Kennisdossier** — één regel onder `## Logboek` in
   `/Users/bertvanuffelen/Kennis/1_ZZP/soundscout/werkdocument.md`
   (`**dd-mm-jjjj** — wat — commit`). `## Waar het nu staat` alleen na Berts ja. Vind je het
   dossier niet op dat pad, zeg het dan; schrijf nooit in een archiefmap.
2. **Lessen naar de skills** — loop `LOGBOEK.md` van het thema na op elke regel met "les",
   "fout" of "mislukt". Voor elke les die **ook voor een volgend thema geldt**: zet hem in
   de skill waar hij hoort (beeldvalkuil → `gotchas.md` van de beeld-skill, geluid →
   geluiden-skill, route of planning → deze skill). Wat alleen bij dit ene thema hoort,
   blijft in het logboek. **Leg Bert eerst voor welke lessen je wilt opnemen**, en maak de
   wijziging na zijn ja.
3. **Controleer of de les er al staat** voordat je hem toevoegt, en schrijf hem als regel
   met de reden erbij, niet als verhaal. Haal weg wat niet meer klopt.
4. **Handboek** — `npm run handboek` maakt `docs/HANDBOEK-THEMA-STUDIO.md` opnieuw. Nooit
   met de hand bewerken.
5. **Eén PR** met de skill-wijzigingen en het handboek. Meld Bert in een paar regels welke
   lessen erbij zijn gekomen.
6. **Open punten van het thema** in het themaplan zetten, onder een kop "Nog open", zodat
   de volgende sessie ze vindt.

## Bekende beperkingen (eerlijk benoemen)

- Activiteiten tellen op een drukke plaat blijft een schatting — de Bert-gate ondervangt dit.
- Je hoort geen audio; de luistergate is geen formaliteit.
- Higgsfield-credits zijn eindig en gedeeld — één compleet thema kost ruwweg 100 credits.
- `/editor` schrijft niet naar disk: hotspot-posities komen altijd via een JSON-export terug.
