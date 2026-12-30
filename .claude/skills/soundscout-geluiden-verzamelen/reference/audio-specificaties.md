# Audio-specificaties

## Technisch (afgedwongen door check-audio.py)

- **Formaat**: mp3, 128 kbps (mono of stereo), ~50-200 KB per bestand.
- **SFX**: 2-8 seconden. Daarbuiten geeft `checkManifest` een fout.
- **Muziekloops**: **exact 8.0 s** (tolerantie ±0.05s) = 4 maten @ 120 BPM, het vaste
  tempo van de app. Gebruik `verwerk-geluid.py --duur-exact 8.0`.
- **Bestandsnaam = sampleId**: `/audio/themes/{themeId}/{locationId}/{sampleId}.mp3`.
- `duration` in samples.ts = de door `check-audio.py` **gemeten** waarde (2 decimalen),
  nooit de geplande.
- Micro-fades tegen klikken aan begin/eind: `verwerk-geluid.py --fade 0.02` bij effecten,
  hoogstens `--fade 0.005` bij loops.

## Luidheid en master (besluit Bert, 15-11-2026)

- **Doel: −16 LUFS, piek hooguit −1,5 dBTP vóór het coderen.** Na het coderen mag de piek
  tot −1,0 dBTP komen. Kinderen stapelen tot twaalf sporen; ruimte per geluid is meer waard
  dan volume.
- **Eén vaste versterking, geen dynamische normalisatie.** Meet eerst, en pas dan één getal
  toe: `gain = min(−16 − gemeten LUFS, −1,5 − gemeten piek)`. Dynamische `loudnorm` verandert
  het volume in de tijd: een kort geluid buigt en het einde van een loop wordt harder dan
  het begin. `verwerk-geluid.py --normaliseer` gebruikt nog de dynamische vorm; meet dus na,
  of pas de vaste versterking met de hand toe.
- Heel korte geluiden (één klop) meten onbetrouwbaar. Noteer de waarde in het logboek en
  laat Bert op het gehoor beslissen; forceer ze niet harder.
- **Alles op 44,1 kHz, CBR 128 kbps.** Loops stereo. Effecten mono als de bron mono is of
  geen stereobeeld heeft; dat halveert het geheugen in de app.
- **Loops: exact 352.800 samples** (8 s × 44.100). ±0,05 s is voor de check, niet het doel.
- **Fades**: effecten 8-10 ms in en 20-30 ms uit; lange texturen 50 ms in en 250 ms uit.
- **Stilte**: bij effecten de stilte aan begin en eind eraf (drempel rond −50 dB), zodat het
  geluid binnen 20 ms begint. Bij loops nooit.
- Freesound-downloads via de API zijn mp3-previews van 128 kbps. Voor een echte master
  downloadt Bert het origineel op de Freesound-pagina terwijl hij is ingelogd.

## Inhoudelijk

- Kindvriendelijk en duidelijk herkenbaar: het geluid moet in ~1 seconde "gelezen"
  kunnen worden door een kind (een hond is een hond).
- Mix per locatie: streef naar variatie — ritmisch / melodisch / sfeer / stem-achtig —
  zodat er echt mee te componeren valt. Elke locatie krijgt 2
  muziekloops (`docs/themes/LOCATIE-EISEN.md`).
- Sample-namen kort en concreet (i18n): "Touwtje springen", "Stoeltjeslift".

## Mixbare muziek-stems (één "band" per thema)

Om leerlingen muziek-loops uit verschillende locaties te laten combineren, moeten álle
muzikale loops **onderling mixbaar** zijn. Lock daarom voor het hele thema:
- **Tempo**: 120 BPM (app-vast), 4/4.
- **Eén toonsoort + één akkoordenschema** voor alle muziek. Voor een Caribische/eiland-sfeer:
  **natuurlijk mineur (Aeolisch) met i–♭VII–♭VI–♭III**, bv. D mineur `Dm–C–Bb–F`,
  4 maten = 8,0 s = één loop.
  > Let op: `Dm–C–Bb–**A**` (i–♭VII–♭VI–**V**) is de Andalusische cadens en klinkt
  > **Spaans/flamenco**, niet Caribisch. Eén akkoord verschil, maar het bepaalt de sfeer.
- **Elke locatie = twee instrument-rollen (stems), één per loop**: bv. accordeon (melodie) · viool/whistle
  (lead) · bas+mandoline (fundament) · handtrommels (ritme, toon-neutraal) · marimba
  (sfeer). Sparse/solo prompts mixen veel beter dan volle arrangementen.
- Zo stapelt elke combinatie naadloos, en een **instrumentale praatplaat-mix** = gewoon
  alle stems samen.
- **Suno**: zet toonsoort + akkoorden + 120 BPM in elke prompt; Suno gehoorzaamt niet
  altijd exact. Losse nummers per rol botsen snel; stems uit **één** nummer stapelen vanzelf
  (zie [muziek-stems.md](muziek-stems.md)). Maak je toch losse nummers: hou het sparse, controleer achteraf op
  120 BPM (tempo/pitch corrigeren met ffmpeg indien nodig) en regenereer een botsende stem.

## Routes

**F — Freesound** (`zoek-geluid.py`)
- Zoek met `--licentie cc0` als default. `cc-by` mag, maar dan verplichte vermelding in
  BRONNEN.md (auteur + URL + licentie). NC/ND nooit.
- Previews zijn 128kbps hq-mp3 — kwalitatief prima voor SoundScout.
- Het script schrijft per download een `.json` met metadata; die verwerk je in BRONNEN.md.
- Geef Bert per kandidaat een luisterregel:
  `afplay ".thema-studio/{themeId}/kandidaten/audio/{sampleId}/{bestand}.mp3"`

**E — ElevenLabs** (`genereer-geluid.py`)
- Sterk voor: specifieke sfx die moeilijk te vinden zijn ("robot die verdrietig piept"),
  korte jingles, fantasy-geluiden. Zwakker voor: realistische muziekloops.
- Maximaal 2 pogingen per sample, daarna route F of C.

**C — Checklist** (Bert zelf / met de klas)
- Neem op in `zoektermen-checklist.md`: sampleId, doelbestandsnaam, gewenste duur/type,
  3-5 zoektermen (NL + EN), opname-tip.

## BRONNEN.md (verplicht in het pakket)

Elke rij: bestand · bron (Freesound-URL / "ElevenLabs (gegenereerd)" / "Eigen opname") ·
auteur · licentie. `check-pakket.py` weigert Freesound-audio zonder bronregel.

**Licentie & zichtbare credits:** CC0 vraagt géén vermelding; **CC-BY wél** (maker +
licentie + bronlink). Aanpak (bevestigd): **één centrale Colofon-/Credits-pagina voor de
hele app**, vindbaar via een link op de landingspagina (footer). Niet per thema en niet
tijdens het spelen — één vindbare pagina is voldoende voor CC-BY. Per geluid: naam · maker
· bronlink (Freesound) · licentie (met link naar de licentietekst). De pagina groeit per
thema aan en wordt **automatisch samengesteld uit alle `BRONNEN.md`-bestanden** (dev-
registratie blijft `BRONNEN.md`; check-pakket weigert Freesound-audio zonder bronregel).
CC0-geluiden en eigen/ElevenLabs-opnames hoeven niet vermeld. Alternatief om de
verplichting te vermijden: finale keuzes op **CC0** filteren (`--licentie cc0`) — kleinere
keuze.
