# Mobiele audit (december 2026)

Schermfoto's van alle bereikbare schermen van SoundScout V2 op drie telefoonformaten
(klein 360×740, staand 390×844, liggend 844×390), met gemeten feiten per scherm.

## Bekijken en opmerkingen geven

Open `index.html` in een browser (dubbelklik werkt; geen server nodig).
Per scherm: foto's per formaat (tik = groot, pijltjes = volgende), gemeten feiten,
prioriteit, "geldt voor" en een tekstveld. Opmerkingen worden in de browser bewaard
(localStorage). **Kopieer alle opmerkingen** of **Download als tekst** geeft één
markdownlijst; **Back-up** bewaart/herstelt alles als JSON.

## Indelingsvoorstel

`voorstel.html`: elf voorstellen voor de telefoonindeling (staand en liggend), met schetsen
op ware grootte naast de huidige foto's. Per voorstel akkoord / met aanpassing / niet doen
plus een opmerking; "Kopieer mijn reactie" geeft één markdownlijst. Schetsen staan in
`assets/voorstel-mocks.js`, teksten in `assets/voorstel.js`.

## Opnieuw maken

```bash
CI=1 AUDIT_PORT=5197 npx playwright test -c playwright.audit.config.ts --workers=2
```

```bash
node docs/mobiel-audit/build-review.mjs
```

- Specs: `specs/*.audit.ts` (bezoeker, leerling, klas, presenteren, docent). Supabase is
  gemockt (`specs/mock.ts`, `specs/docentMock.ts`); er gaat niets naar productie.
- Presentatieschermen worden los gemount via `specs/harness.tsx` met verzonnen data.
- `bevindingen.json`: wat bij het bekijken van de foto's opviel en niet meetbaar was;
  verschijnt als "Gezien:" bij het scherm.
- Ruwe metingen: `data/`, foto's: `shots/<formaat>/`.

## Wat de metingen betekenen

Rood: pagina scrolt zijwaarts, venster past niet, knop (deels) buiten beeld of onder een
vaste balk. Oranje: tikdoel < 44px, tekst < 12px, afgekapte tekst, overlappende knoppen.
Grijs: informatief (pagina scrolt, venster scrolt intern, 100vh). Inline tekstlinks
tellen niet mee als tikdoel.

## Niet gefotografeerd

- Luisterspiegel-stap op het podium: staat live uit (dev-vlag), dus overgeslagen.
- StageActionsModal / SaveOnlineModal bestaan in V2 niet meer als modal; dezelfde
  functies staan als stappen in de podium-missie (l-30 t/m l-38, k-04 t/m k-10).
- "Print kaartjes" (docent) opent de printdialoog van de browser.
- Echte audio, echte login en echte database: alles is gemockt.
