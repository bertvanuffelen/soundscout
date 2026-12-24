# Prompt-recept (voor élke beeldprompt naar Higgsfield)

Twee vaste onderdelen, geïnspireerd op Berts "Praatplaat generator"-gem:
**(1) altijd eerst de mini-wizard, (2) altijd het vaste negatief-blok meesturen.**

## 1. Mini-wizard vóór elk beeld (altijd bevragen)

De skill genereert **nooit** een beeld zonder eerst kort te bevragen. Stel (kort,
conversationeel — voorstel + vraag om bevestiging/bijstelling):

- **a) Onderwerp/scène** — welk beeld maken we (staat al in het themaplan; bevestig).
- **b) Drukte** — extreem druk / vol / medium? (default thema-breed, maar per beeld te
  overrulen).
- **c) Shot** — close-up / medium shot / totaalshot / **dwarsdoorsnede**. Kies bewust per
  beeld (kroeg = medium interieur; stad = totaalshot; schip = dwarsdoorsnede kan mooi).
- **d) Kleurenpalet + belichting** — accentkleur + lichtsfeer voor dít beeld (default
  thema-palet; bv. warme lantaarngloed binnen, golden hour buiten, nachtelijk, ...).
- **e) Bijzondere wensen** — extra element, specifieke gag, iets vermijden.

Pas de prompt aan op de antwoorden. Bij een reeks van hetzelfde type (bv. 4
storyboardframes) volstaat één keer bevragen + per frame bevestigen.

### Elementenlijst-gate (verplicht vóór generatie)

Na de mini-wizard stel je de **volledige actielijst** op en **toon je 'm aan Bert; genereer
pas na zijn akkoord.** Zo ziet hij vooraf of het genoeg/klopt.
- **Aantal past bij de drukte**: extreem druk = **≥30 acties** · vol = ~25 · medium = ~18.
  Noem het aantal expliciet.
- Markeer welke acties de **sound-hotspots** zijn (bij locaties 13-15 in een groot thema, minstens 6-8).
- **Periode/wereld-echtheid**: props, bouwwerken en voertuigen passen bij de tijd en wereld
  van het thema (piraten = age-of-sail: hout, touw, canvas, katrollen, houten kraan/derrick,
  vaten — **géén moderne stalen machines**). Alleen de robots zelf zijn futuristisch.
- **Vaste dichtheidszin** (Bert, 16-11-2026): zet deze zin letterlijk bovenaan elke prompt
  voor een scène (locatie, praatplaat, storyboard-achtergrond, promo):
  *"Extremely crowded wimmelbild, packed with activity in every corner, zero empty space.
  Include many funny, clumsy robot mishaps, accidents, and chaotic situations fitting the
  theme."*
- Bij "extreem druk": zet in de prompt ook expliciet "extremely crowded, packed edge to
  edge, dozens of robots, fill every corner" zodat de generator de dichtheid echt haalt.
- **Elke activiteit staat met naam in de prompt** (minstens 20-25 per locatie) en maakt een
  hoorbaar geluid: geen stille grappen. Een aantal alleen haalt de generator niet.
- **De zes cast-leden staan in elke locatie**, elk in een eigen activiteit (besluit Bert,
  06-12-2026), met hun portretten als referentie.

## 2. Vaste prompt-opbouw (gem-skelet, in het Engels naar Higgsfield)

1. **"Wide horizontal illustration."** + het gekozen shot.
2. **Titel/intro**: één pakkende zin die de drukke scène neerzet.
3. **Omgeving**: niveaus, zones en de staat van de locatie (nieuw/versleten/besneeuwd/...).
4. **Activiteiten**: 20-30 specifieke acties; de **sound-hotspots** expliciet (personage +
   werkwoord + hoorbaar geluid) + on-theme klungel-gags eromheen.
5. **Vaste cast als hoofdrolspelers** (praatplaat/storyboard) uit
   [stijl-cast.md](stijl-cast.md): kies 3-6 relevante cast-leden, **benoem ze bij naam +
   kenmerk** in de prompt, geef ze de thema-flavor, en stuur hun `reference/cast/*.jpg` mee
   als `--image-reference` (geen scènebeeld en geen stijlanker erbij; zie gotchas.md). Rest = random familie-robots.
6. **Robot-standaardblok** uit [stijl-robots.md](stijl-robots.md): kleur/vorm/grootte-
   diversiteit, geen kleur > ~20%.
7. **Verborgen zoekdetails**: 3-5 kleine zoekelementen.
8. **Stijl & mood**: cartoon line-art, duidelijke omtrekken, **heldere maar licht versleten
   kleuren**, palet + belichting van de mini-wizard, kindvriendelijk, 4k.
9. **Negatief-blok** (zie hieronder — altijd, verbatim).

## 3. Vast negatief-blok (ALTIJD meesturen)

```
Negative: no text, letters, numbers, words, speech bubbles, labels or captions on or near
any element; no onomatopoeia or comic sound-effect words (no BOOM, POW, SPLASH, etc.);
no logos or watermarks; no realistic humans or real animals — robots only;
no tin-man faces, no noses, no light metal faces — every face is a dark screen;
no letterbox, frame or borders; fill the entire 16:9 frame.
```

**Let op — scène-namen worden anders tekstbordjes**: schrijf mini-tafereel-namen in de
prompt NIET in hoofdletters of als label ("THE GROG BAR:") — Nano Banana rendert die dan
als echte tekstbordjes in beeld. Beschrijf elk tafereel puur beschrijvend (bv. "at a grog
bar with barrels, robots clink mugs…") zonder een label-achtige naam.

**Enige uitzondering — plattegrond**: daar zijn de expliciet opgegeven banner-/bordlabels
juist gewenst (met NL-spellingscheck). Alle overige tekst blijft verboden. Gebruik dan:
```
Negative: no text except the specified sign/banner labels; no numbers or labels on other
elements; no logos or watermarks; no realistic humans or real animals — robots only;
no letterbox, frame or borders; fill the entire 16:9 frame.
```
