# SoundScout — Beheerhandleiding

Technisch referentiedocument voor de maker/beheerder van SoundScout.

**Laatst bijgewerkt**: 2026-10-08 (eigen mailserver, §Auth)

---

## 1. Deployment

### Productie-build maken en uploaden

```bash
npm run build        # TypeScript check + Vite productie build
```

Upload de inhoud van `dist/` naar je Strato-server (FTP). Niet de map zelf, maar alles erin. De `.htaccess` hoeft maar eenmaal geupload (tenzij gewijzigd). Zie `docs/DEPLOY-INSTRUCTIES.md` voor details.

### Controle na deployment

Doe dit in een **incognitovenster** — browserextensies injecteren eigen
fouten in de console en maken de meting onbetrouwbaar.

1. Open de site in Chrome → F12 → Console: geen rode CSP-fouten
2. **Audiogaranties actief?** Speel één compositie af mét een gepitchte clip
   en controleer de console:
   - je ziet `Master-limiter actief (−1 dBFS, ...)` — zo niet, dan draait de
     app zonder bescherming tegen digitaal clippen
   - je ziet **geen** `Pitch-bake niet beschikbaar` — verschijnt die wel, dan
     rendert de export via `Tone.PitchShift`, de bewezen bron van de
     export-glitch, en werkt ook het realtime-opname-vangnet niet
   - Beide wijzen vrijwel altijd op de CSP. `script-src` heeft twee
     toevoegingen nodig: `blob:` (worklets) én `'wasm-unsafe-eval'` (de
     pitch-bake is WebAssembly). Ontbreekt de tweede, dan laadt de worklet
     wél maar weigert de browser de WASM. Zie het commentaarblok in
     `public/.htaccess`.
3. **Exporteer één MP3 mét een gepitchte clip.** Hij moet voorbij 30% komen.
   Blijft hij daar staan, dan antwoordt de pitch-bake niet — sinds 13-8 breekt
   die na 15 seconden af en gaat de export door op de PitchShift-fallback,
   maar de oorzaak hoort dan alsnog opgelost.
   - Let op: dit is **niet lokaal te testen**. De dev-server stuurt geen CSP
     mee, dus deze klasse fouten verschijnt alleen op de server.
4. Test de kernflow: Start → Kaart → Locatie → Studio → Podium
5. Test klascode-invoer (als Supabase actief is)
6. Check of audio afspeelt (autoplay unlock werkt)
7. Open `/over` zonder `.html` — werkt de rewrite? (verborgen `.htaccess`
   geüpload?)

---

## 2. Environment variabelen

| Variabele | Doel | Waar te vinden |
|-----------|------|----------------|
| `VITE_SUPABASE_URL` | Supabase project URL | Supabase dashboard → Settings → API |
| `VITE_SUPABASE_ANON_KEY` | Publieke Supabase-sleutel (`sb_publishable_...`), zie `docs/SUPABASE-SLEUTEL-VERVANGEN.md` | Supabase dashboard → Settings → API Keys |
| `VITE_EMAILJS_SERVICE_ID` | Feedback systeem | EmailJS dashboard |
| `VITE_EMAILJS_TEMPLATE_ID` | Feedback template | EmailJS dashboard |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS publieke sleutel | EmailJS dashboard |
| `VITE_APP_URL` | Open Graph meta tags | Optioneel |

Bestanden: `.env.local` (lokaal) of `.env.production` (build). Nooit committen. Template: `.env.example`.

---

## 3. Supabase beheer

### Dashboard

Login: [https://supabase.com/dashboard](https://supabase.com/dashboard)

### Belangrijke tabellen

| Tabel | Inhoud |
|-------|--------|
| `classes` | Klassen van docenten (code, naam, is_active) |
| `submissions` | Leerling-inzendingen (compositie-data, bewaarcode, praatplaat-positie) |
| `templates` | Docent-templates (compositie-data, lock-opties) |
| `praatplaten` | Praatplaat-kaarten (naam, afbeelding, share_code, view_count) |
| `class_assignments` | Actieve opdrachten per klas (template of praatplaat) |
| `shared_compositions` | Gedeelde composities via deellink (30 dagen geldig) |
| `rate_limits` | Rate limiting tellers (automatisch opgeschoond) |

### Migraties

SQL-bestanden in `supabase/migrations/`, genummerd 002 t/m 035 (stand 06-10: alles toegepast, laatste = 035 op 25-07; pg_cron `soundscout-cleanup` draait dagelijks 03:00). Bij database-wijzigingen: nieuw bestand met volgend nummer. Altijd RLS policies toevoegen bij nieuwe tabellen.

### Auth-URL's (wachtwoord-reset + bevestigingsmails) — moet kloppen per domein

De app vraagt bij een reset de redirect `window.location.origin + "/?screen=reset-password"`
aan (`src/lib/auth.ts`). Supabase honoreert die **alleen als het domein in de
allow-list staat**; anders valt het terug op de **Site URL** — dat was de bug in
testronde 1 (reset-mail landde op de oude site).

**Supabase dashboard → Authentication → URL Configuration:**

- **Site URL:** `https://soundscout.nl` (fallback + basis voor bevestigingsmails).
- **Redirect URLs** (allow-list — voeg elk domein toe waar de app draait):
  ```
  https://soundscout.nl/**
  https://ss-dev.techindeles.nl/**
  https://soundscout.techindeles.nl/**
  http://localhost:5173/**
  http://localhost:5199/**
  ```
  `/**` (dubbele ster) is het veiligst; `/*` werkt ook voor de reset-URL omdat
  `?screen=reset-password` geen slashes bevat. De checkbox vóór een regel is een
  *selectie om te verwijderen* — niet aan/uit; gebruik "Clear selection" om te
  deselecteren.

**Testen:** altijd een **verse** reset-mail aanvragen (oude links zijn eenmalig/
verlopen) → klik → je moet op hetzelfde domein op het `?screen=reset-password`-
scherm landen. Wijzigingen propageren ~1 minuut.

### Eigen mailserver (SMTP) — sinds 08-10-2026

Auth-mails (bevestigen, wachtwoord-reset) gaan niet meer via de ingebouwde
mailserver van Supabase (alleen voor testen, een handvol mails per uur), maar via
het postvak van `hello@soundscout.nl` bij Strato.

**Supabase dashboard → Authentication → Emails → SMTP Settings:** Custom SMTP aan ·
afzender `hello@soundscout.nl`, naam `SoundScout` · host `smtp.strato.de`, poort
`465` · gebruikersnaam `hello@soundscout.nl`, wachtwoord in Berts wachtwoordmanager
(verandert het wachtwoord van het postvak, pas het dan hier ook aan).

**Authentication → Rate Limits:** *Rate limit for sending emails* = 30 per uur
(hele project samen).

**Authentication → Emails → Templates:** *Confirm signup* en *Reset Password* in
het Nederlands, met `{{ .ConfirmationURL }}` en `{{ .Data.display_name }}`. De
andere templates gebruikt de app niet.

**DNS (Strato):** de mails worden met DKIM ondertekend (selectors
`strato-dkim-0002`/`-0003`); DMARC staat op `p=reject` en slaagt via DKIM.
soundscout.nl heeft **geen SPF-record** — geen probleem zolang DKIM klopt.
Getest 08-10 (registratie + reset): afzender goed, DKIM en DMARC pass.

### Veelvoorkomende taken

**Docent-wachtwoord resetten:**
Supabase dashboard → Authentication → Users → zoek op e-mail → "Send password reset"

**Klas verwijderen (met cascade):**
Verwijder via het docenten-dashboard (cascade delete verwijdert submissions + assignments automatisch via `009_hard_delete_cascade.sql`).

**Verlopen bewaarcodes opschonen:**
Composities met `last_updated_at` ouder dan 60 dagen kunnen verwijderd worden. Query:
```sql
SELECT id, save_code, composition_name, last_updated_at
FROM submissions
WHERE save_code IS NOT NULL
  AND last_updated_at < NOW() - INTERVAL '60 days';
```
Handmatig verwijderen na controle:
```sql
DELETE FROM submissions
WHERE save_code IS NOT NULL
  AND last_updated_at < NOW() - INTERVAL '60 days';
```

**Verlopen praatplaat-deellinks opschonen:**
Luisterpagina-links voor praatplaten verlopen na 30 dagen. Docenten kunnen ze verlengen via het dashboard. Om verlopen links handmatig op te ruimen:
```sql
SELECT id, name, share_code, share_expires_at, share_view_count
FROM praatplaten
WHERE share_code IS NOT NULL
  AND share_expires_at < NOW();
```
Opschonen (verwijdert alleen de share-kolommen, niet de praatplaat zelf):
```sql
UPDATE praatplaten
SET share_code = NULL, share_expires_at = NULL, share_view_count = 0
WHERE share_code IS NOT NULL
  AND share_expires_at < NOW();
```

**Rate limits resetten (als iemand geblokkeerd is):**
```sql
DELETE FROM rate_limits WHERE key LIKE '%<klascode-of-sessie>%';
```

### Bewaartermijnen — wat blijft er staan, en hoe lang?

> Voor de **menselijke uitleg** (wanneer wordt werk bewaard, waar, hoe lang, hoe
> vind je het terug) zie het losse naslag: `docs/BEWAREN-VAN-COMPOSITIES.md`.
> Hieronder de technische feiten.

**Stand 24-7: er is nu WÉL automatische opschoning (migratie 035).** De
privacy-belofte wordt echt uitgevoerd i.p.v. alleen de toegang te blokkeren.

| Actie | Wat gebeurt er echt |
|---|---|
| Klas verwijderen | Harde delete. Alle inzendingen van die klas gaan cascade mee (migratie 009). Direct weg, geen prullenbak. |
| Praatplaat verwijderen | Harde delete. De inzendingen van díe praatplaat gaan mee (migratie 009). |
| Opdracht uit historie halen | Alleen de `class_assignments`-regel. Leerlingwerk blijft staan (tot de automatische termijn). |
| **Docent-inzending, 1 jaar (365 dagen) na laatste activiteit** | **Automatisch verwijderd** (migratie 035, dagelijks 03:00). Alléén de inzending — klas/opdracht/code blijven. Docent krijgt 30 dagen vooraf een waarschuwingsbanner in het dashboard. |
| **Losse bewaarcode/deellink zonder klas, 60 dagen inactiviteit** | **Automatisch verwijderd** (migratie 035). |
| Bewaarcode "verlopen" na 60 dagen (toegang) | De code werkt niet meer (RPC-filter). Vanaf migratie 035 wordt de rij daarna ook echt verwijderd. |
| Deel-/albumcode "verlopen" na 30 dagen | De link werkt niet meer; migratie 035 wist de vervallen code (rij blijft als het een geldige inzending is). |

**De opruimtaak:** `cleanup_expired_data()` (SECURITY DEFINER) draait via
**pg_cron** elke dag om 03:00. Handmatig testen: `SELECT public.cleanup_expired_data();`
(geeft een telling terug). **Eenmalig aanzetten:** pg_cron moet aanstaan in het
Supabase-dashboard (Database → Extensions → pg_cron → Enable) vóór migratie 035
draait.

Let daarnaast op **eigen kopieën van de database** (besluit 24-12-2026: geen
Pro-plan, Bert maakt zelf kopieën). Gewist werk staat daar nog in. Daarom:
versleuteld bewaren, buiten clouddiensten en deze repo, en elke kopie na hooguit
30 dagen verwijderen. Zet je een kopie terug, draai dan meteen
`cleanup_expired_data()` en verwijder opnieuw wat sinds die kopie op verzoek is
gewist.

**Vervolgstap (P2, staat in Notion):** de docent-waarschuwing gaat nu via een
dashboardbanner. Een e-mailwaarschuwing (30 dagen vooraf) vergt een Supabase
Edge Function + mailprovider (Resend/Postmark) — EmailJS werkt alleen client-side.

---

## 4. Thema's en locaties

### Bestaande thema's

Thema-bestanden in `src/data/themes/{themeId}/`. Elk thema heeft:
- `locations.ts` — locaties met hotspots
- `samples.ts` — geluidssamples per locatie
- `map.ts` — kaartconfiguratie
- `index.ts` — exports

### Audio-bestanden

Locatie: `/public/audio/themes/{themeId}/{locationId}/{sampleId}.mp3`
Afbeeldingen: `/public/images/themes/{themeId}/`

### Nieuw thema/locatie toevoegen

Zie `docs/NIEUWE-LOCATIE-THEMA.md` voor de stap-voor-stap handleiding.

### Locatie Editor

Beschikbaar op `/editor` (beveiligd pad). Gebruik voor:
- Hotspot-posities aanpassen (drag-and-drop)
- Audio per hotspot uploaden
- Configuratie exporteren als JSON (opgeslagen in `docs/editor-exports/`)

---

## 4b. Wat staat waar aan/uit — het beheerpaneel in code

Er is (nog) **geen admin-scherm in de app**. Alles wat je als ontwerper aan- of
uitzet, staat op één van de plekken hieronder. Wijzigen = bestand aanpassen +
opnieuw bouwen en uploaden (of, bij de SQL-regels, een migratie draaien).

| Wat wil je aan/uit zetten | Waar | Hoe |
|---|---|---|
| **Thema zichtbaar voor iedereen** | `src/data/themes/{thema}/index.ts` → `isPublic` | `true` = staat in de themakiezer, `false` = alleen via `?theme={id}` |
| **Thema alleen in een seizoen** | zelfde bestand → `activeFrom` / `activeUntil` (`'MM-DD'`) | Beide weglaten = altijd beschikbaar; venster over de jaargrens mag (`'11-15'` → `'01-15'`). Leerling-kiezers verbergen buiten-seizoen thema's, docent-kiezers tonen ze mét badge (`isThemeInSeason` in `src/data/themes/index.ts`) |
| **Welke leskaarten op `/teacher` staan** | `src/lib/landingLessons.ts` → `LANDING_LESSONS` | Lijst van `builtin_key`s, in deze volgorde getoond. Een les met een `themeId` verschijnt en verdwijnt vanzelf met het seizoen van dat thema |
| **Welke statische lespagina's bestaan** (`/les/<key>`) | `scripts/generate-les-pages.mjs` + `public/les/` | Draait automatisch bij `npm run build` (prebuild) |
| **Praatplaten die de docent kan activeren** | `src/data/praatplaatCatalog.ts` (+ `src/data/praatplaatImages.ts`) | `availableFor: 'teacher' \| 'student' \| 'both'` bepaalt waar een plaat opduikt |
| **Storyboards** | `src/data/storyboards.ts` + `/public/images/storyboards/{id}/` | Registry-entry + i18n-teksten onder `storyboards.{id}.*` |
| **Standaard-leskaarten (built-ins)** | SQL-seeds, migratie `020` (+ `023` voor de systeem-template) | Nieuwe built-in = nieuwe additieve migratie; nooit een oude aanpassen |
| **Statistieken-paneel zichtbaar** | `.env.local` → `VITE_ADMIN_EMAILS` | Kommagescheiden e-mails; moet óók bij de productie-build gezet zijn |
| **Namen in een gedeeld klasalbum of gedeelde praatplaat** | De docent kiest het zelf bij het delen; kolom `share_show_names` in `class_assignments` (album) en `praatplaten` (luisterpagina), migratie 054 | Standaard uit, ook voor links van vóór 054 |
| **Klassenlimiet per docent** | Supabase, kolom `teachers.max_classes` | Default 8; `NULL` = onbeperkt (zo staat Berts eigen account) |
| **Hotspots op een locatieplaat** | `/editor` in de browser | Slepen → exporteren als JSON → in `locations.ts` plakken |
| **Alle teksten (NL + EN)** | `docs/TEKSTEN.md` | Zie `npm run teksten:export` / `teksten:import` — bewerk het document, ik verwerk het terug |
| **Sequencer** | altijd aan (sinds 9-8) | De sequencer staat sinds de samenvoeging naar `main` voor iedereen aan; de dev-vlag `sequencer` is verwijderd. Het losse lab op `/sequencer` blijft dev-only (`import.meta.env.DEV`) — dat is een prototype-pagina, geen leerlingfunctie |
| **Wat aan/uit staat per presentatie-modus** (digibord/review/delen/peer) | `src/components/presentation/PresentationSurface.tsx` (comment-blok bovenaan) | De per-modus-schakelaars staan als afgeleide booleans (`isTeacherMode`/`hasPlaylistUi`/`hasVisual`/`showNames`) + `useState`-defaults (o.a. `autoAdvance`=Doorspelen default uit, `montageOpen`, `sidebarOpen`). Nog geen centrale config-tabel — dat is een latere verbetering |

### Toekomst: een echte admin-werkruimte

Wat een admin-scherm zou moeten kunnen (staat als toekomst-taak in Notion):

- Thema's en leskaarten aan/uit zetten zonder release (vlaggen uit de database i.p.v. uit code).
- Praatplaten en storyboards uploaden en publiceren met een formulier.
- Built-in leskaarten bewerken (nu alleen via migraties).
- Gebruiksstatistieken en misbruik-signalen naast elkaar zien.

De randvoorwaarde is dat inhoud verhuist van code-registries naar databasetabellen
met RLS (alleen beheerders schrijven, iedereen leest). Dat is een op zichzelf
staand project; tot die tijd is deze tabel het beheerpaneel.

---

## 5. Dagelijks onderhoud

### Wat automatisch gaat

- Audio autoplay unlock bij eerste gebruikersinteractie
- Rate limiting op Supabase RPC's (automatische reset per tijdvenster)
- localStorage cleanup: max 40 composities per browser (daarboven eerst weg wat ook online staat)

### Wat je periodiek moet checken

| Wat | Hoe vaak | Actie |
|-----|----------|-------|
| Supabase usage | Maandelijks | Dashboard → Usage: check storage, bandwidth, row counts |
| Verlopen bewaarcodes | Maandelijks | Zie query hierboven, handmatig opschonen |
| Verlopen praatplaat-links | Maandelijks | Zie query hierboven, share-kolommen resetten |
| EmailJS quota | Maandelijks | EmailJS dashboard → check resterende berichten |
| SSL-certificaat | Automatisch bij Strato | Controleer op waarschuwingsmails van Strato |

### Monitoring

Geen externe monitoring ingesteld. Belangrijkste signalen:
- Gebruikers melden problemen via het feedback-formulier (EmailJS → je inbox)
- Supabase dashboard → Logs voor database-fouten
- Browser console op productie voor JavaScript-fouten

---

## 6. Commando's referentie

```bash
# Development
npm run dev              # Lokale dev server (HMR)
npm run build            # Productie build
npm run preview          # Preview productie build lokaal

# Code kwaliteit
npm run lint             # ESLint check
npx tsc -b --noEmit      # TypeScript check (zonder build)

# Tests
npm test                 # Vitest watch mode
npm run test:run         # Enkele testrun (CI)
npm run test:coverage    # Met coverage rapport

# Enkel testbestand
npx vitest run src/utils/__tests__/audio.test.ts

# Teksten (zie sectie 4b)
npm run teksten:export   # docs/TEKSTEN.md opnieuw genereren uit nl.json + en.json
npm run teksten:import   # bewerkte docs/TEKSTEN.md terugschrijven naar de json's
```

---

## 7. Documentatie-index

| Bestand | Inhoud |
|---------|--------|
| `CLAUDE.md` | Architectuur, conventies, Tone.js pitfalls |
| `docs/TODO.md` | Alle open en afgeronde issues |
| `docs/TESTEN.md` | Handmatige testchecklist |
| `docs/TEKSTEN.md` | Alle app-teksten (NL + EN) in één bewerkbaar document |
| `docs/DEPLOY-INSTRUCTIES.md` | Strato deployment stappen |
| `docs/NIEUWE-LOCATIE-THEMA.md` | Handleiding nieuwe thema's/locaties |
| `docs/audio/TONEJS-KENNISBANK.md` | Tone.js kennisbank en beperkingen |
| `docs/PLAN-*.md` | Feature-plannen per issue |
| `docs/ROADMAP-*.md` | Technische roadmaps |
| `soundscout-prd.md` | Product requirements document |

---

## 8. Noodprocedures

### Site is offline

1. Check Strato status pagina
2. Controleer of `dist/` correct is geupload (index.html in root)
3. Controleer `.htaccess` (mod_rewrite moet aan staan)

### Supabase is down

De app werkt grotendeels zonder Supabase. Alleen deze features stoppen:
- Klascode invoeren (docent + leerling)
- Composities delen met docent
- Online bewaarcodes
- Praatplaat (alles)
- Docenten-dashboard (login + data)

Lokaal opslaan, MP3 export, en de volledige studio-flow werken gewoon door.

### Database corruptie

Supabase heeft automatische dagelijkse backups (Pro plan). Point-in-time recovery beschikbaar via dashboard → Database → Backups.
