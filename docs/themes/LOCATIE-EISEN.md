# Vaste eisen voor een locatie

> Goedgekeurd door Bert op 30-12-2026. **Dit is de enige bron** voor de eisen van een locatie, de vaste promptblokken en de controlelijst. De skills verwijzen hierheen. Wijzig een eis alleen hier, na Berts ja, en draai daarna `npm run handboek`.
> Geef dit bestand mee bij elke nieuwe locatie: eisen, prompt, referenties en controlelijst staan er allemaal in.

Achter elke eis staat waar hij vandaan komt:
- **[code]**: de app of het dashboard controleert het. Klopt het niet, dan volgt een melding.
- **[Bert]**: een besluit of vaste regel van Bert. Geen script controleert dit, dus altijd zelf nakijken.
- **[skill]**: een werkafspraak of les uit de thema-skills.

## 1. De eisen in één tabel

| Onderdeel | Eis | Bron |
|---|---|---|
| **Acties in het beeld** | **minstens 15 duidelijk zichtbare acties waar een geluid aan kan.** Geteld in het beeld zelf, niet in de prompt | [Bert] 30-12-2026 |
| Geluiden per locatie | 13 tot 15, bij elk thema, elk met één hotspot. Later mogen er minder gekoppeld worden | [Bert] 30-12-2026 · [code] waarschuwt bij nul of meer hotspots per geluid |
| Muziekloops | 2 per locatie. Ze tellen mee in de 13 tot 15, dus daarnaast 11 tot 13 effecten | [Bert] 30-12-2026 |
| Activiteiten in de prompt | 30, elk met naam. Nooit minder dan 20 tot 25. De generator laat er altijd een paar weg, dus vraag ruim meer dan de 15 die je nodig hebt | [Bert] ondergrens · [skill] 30, zoals bij Kerst |
| Hoorbaar | elke activiteit maakt een geluid, ook de grappen. Geen stille grappen | [Bert] |
| Muziek in beeld | minstens twee zichtbare muziekbronnen: één per loop, want elke loop krijgt een hotspot | [Bert] minstens één · twee volgt uit de twee loops |
| Drukte | 60 tot 80 kleine robots, met klungelige ongelukjes | [Bert] |
| Hoofdrolspelers | Mossy, Ziggy, Nova, Pip, Finn en Bolt: alle zes, elk in een eigen activiteit | [Bert] |
| Figuren | alles is een robot met een donker schermgezicht, ook dieren, poppen, sneeuwpoppen en portretten | [Bert] |
| Kleur van de robots | geen kleur boven ongeveer 20 %. Zilver hoogstens 1 op 5 | [Bert] |
| Tekst | geen letters, cijfers, logo's of geluidswoorden | [Bert] |
| Inhoud | niet religieus, geen alcohol, niet eng | [Bert] |
| Beeldmaat in de app | precies 1920×1080, JPG | [code] maat, bij import in het dashboard · [skill] JPG |
| Bestandsgrootte beeld | waarschuwing boven 1,5 MB, geweigerd boven 5 MB | [code] dashboard |
| Bronbeeld | 2K. Nooit kleiner dan 1920×1080 | [Bert] |

**Uitzonderingen zijn van Bert.** Keurt hij een fout bewust goed, zet dan "geaccepteerd door Bert" in LOGBOEK.md en repareer het later niet ongevraagd.

### Hotspots
- Verticaal tussen 12 % en 88 % van de hoogte. [code]
- Minstens 44 px uit elkaar op een scène van 373×210 px. Dat is ongeveer 12 % naast elkaar of 21 % boven elkaar. [code]
- Horizontaal is er geen harde grens. Onder 6 % of boven 94 %: in de app nakijken of de marker niet wordt afgesneden. [skill]
- Gevolg voor het beeld: spreid de 15 of meer geluidsbronnen over de hele plaat en houd ze uit de bovenste en onderste strook. Grappen mogen daar wel.

### Geluidsbestanden
- mp3. Effect: 2 tot 8 s. Loop: precies 8,000 s bij 120 BPM (352.800 samples bij 44,1 kHz). [code] duur · [Bert] formaat
- −16 LUFS, piek hooguit −1,5 dBTP vóór het coderen, als één vaste versterking. [Bert]
- Alleen licenties die commercieel gebruik toestaan (geen NC, geen ND). Bron, maker en licentie in `docs/themes/<id>-BRONNEN.md`. [Bert]
- Bert hoort en kiest elk geluid zelf. [Bert]

## 2. Vóór de prompt
1. Themaplan is goedgekeurd. Er is een lijst van 30 activiteiten, met minstens 15 mogelijke geluidsbronnen gemarkeerd.
2. Kies met Bert: shot, kleuraccenten, licht en bijzondere wensen.
3. Bert keurt de activiteitenlijst goed. Pas dan een beeld.
4. Bij een nieuw thema: eerst één locatie tot die goed is (het stijlanker), dan de rest.

## 3. Referenties
**Wel meesturen:** de zes cast-portretten, en verder niets:
`mossy.jpg`, `ziggy.jpg`, `nova.jpg`, `pip.jpg`, `finn.jpg`, `bolt.jpg`
uit `.claude/skills/soundscout-afbeeldingen-generator/reference/cast/`.
Speelt een van de zes een hoofdrol in kostuum (Mossy als kerstman), dan mag zijn goedgekeurde kostuumportret mee.

**Nooit meesturen:**
- een scènebeeld, ook niet met "style only" en ook niet het stijlanker. De generator kopieert er hele groepen uit;
- een beeld met de fout die je kwijt wilt, of met een figuur die niet in deze scène hoort;
- een uitsnede uit een groepsposter.

## 4. De vaste prompt
Kopieer alles. Vul alleen de stukken tussen `<…>` in. De volgorde is die van de Kerst-prompts die goed werkten (`werkplaats-gemini-v2`, `rendierstal-gemini-v1`, `kerstdiner-gemini-v1`).

```
Create a wide 16:9 landscape image in 2K resolution.

Extremely crowded wimmelbild, packed with activity in every corner, zero empty space. Include many funny, clumsy robot mishaps, accidents, and chaotic situations fitting the theme.
Draw MANY SMALL figures — around 60 to 80 small robots in total — seen from a distance, so the whole picture is filled edge to edge; no big foreground figures, no empty floor.

REFERENCES: the six attached single-robot portraits are our six main characters; they must look exactly like their portraits, and they also show the drawing style (bold dark outlines, cel-shading, warm colours). There is no scene reference: invent this place and every figure in it fresh.

This is ONLY <deze plek>. NOT in this picture: <herkenbare dingen van de andere locaties>.

Wide horizontal illustration, <shot>: <de plek, met zones, bouwwerken en licht>.

Thirty clearly visible activities, each one making a sound you could hear:
- <wie> <doet wat> <hoorbaar gevolg>;
- <30 regels: alle geluidsbronnen, de zes hoofdrolspelers elk in een eigen regel met "(main character)", en twee muziekbronnen, één per loop>

Every figure is complete and stands in front of or behind the furniture — no robot half inside a table, a wall or a machine; no cut-off bodies.

The six main characters (match the attached portraits EXACTLY in body build, proportions, colours and face; only the hats and props named here are added):
FINN — coppery-ORANGE slim android with a small mechanical robot parrot on his shoulder. <kostuum>
BOLT — big CHERRY-RED BOXY retro tin-robot with a thin antenna and a round chest gauge. <kostuum>
PIP — tiny TEAL round chibi robot that floats, with huge glowing eyes. <kostuum>
NOVA — slim PURPLE android with large headphone ear-cups on the sides of her head. <kostuum>
ZIGGY — GOLD/BRASS tinkerer android with a SLENDER SLIM FEMININE build (narrow waist, curved hips, long thin limbs — never bulky or boxy), dust goggles pushed up on her forehead, small gears and hex bolts on her chest, holding a wrench. <kostuum>
MOSSY — a LARGE ROUND CHUNKY GREEN robot with a big rounded barrel-shaped body and short stubby legs, patches of soft moss and rust, and a small leaf sprout on top of his head. <kostuum>
Every main character has exactly two arms and the dark screen face with glowing cyan eyes.

Add even more busy, clumsy robots wherever there is space. <kostuum van de andere robots, elk onderdeel met naam, elke robot in een andere kleur>

All characters and animals are friendly cartoon ROBOTS in one consistent family: bold dark outlines, cel-shaded. EVERY robot without exception has a dark SCREEN or VISOR face with glowing eyes and a simple drawn mouth (a glowing line or shape) — never a human mouth, teeth or lips, never a nose. Metallic paneled bodies with visible bolts and seams, jointed limbs.
COLOURFUL robots: most robots are brightly coloured (orange, red, blue, teal, yellow, green, purple, pink, copper), no single colour above about 20%; AT MOST one robot in five is silver or grey; mix of body SHAPES (boxy retro tin-robots, sleek visor androids, small round chibi bots) and SIZES (large, medium, tiny).
EVERY animal is a clearly MECHANICAL robot-animal built from metal panels with glowing eyes and visible joints, seams and bolts — NEVER an organic or real animal, no fur, no feathers, no real skin.

Style: warm cartoon line-art, clean bold outlines, bright but slightly weathered colours, <kleuraccenten en licht>, child-friendly, very high detail.

Negative: no text, letters, numbers, words, speech bubbles, labels or captions on or near any element; no onomatopoeia or comic sound-effect words (no BOOM, POW, SPLASH, etc.); no logos or watermarks; no realistic humans or real animals — robots only; no tin-man faces, no noses, no light metal faces — every face is a dark screen; no letterbox, frame or borders; fill the entire 16:9 frame.
No human face anywhere, also not on puppets, carved figures, portraits or snowmen; no signs or writing anywhere; no numbers on clocks; no numbered badges or circles; no religious symbols, no cross, no angel, no church; no alcohol; no empty areas; no third arm, no extra hands, no loose or floating hands or arms.
```

De dichtheidszin (de twee zinnen vanaf "Extremely crowded wimmelbild") is een besluit van Bert van 16-11-2026. Neem hem **letterlijk** over.
De eerste alinea onder "Negative" gaat bij **elk** beeldtype mee, ook bij een praatplaat, storyboard of poster. De tweede alinea hoort bij drukke scènes (locatie en praatplaat). De plattegrond heeft een eigen blok, omdat daar labels op staan: zie `prompt-recept.md` in de beeld-skill.

## 5. Regels bij het invullen
- Een aantal alleen werkt niet: de generator haalt "60 to 80" meestal niet. De lijst met namen geeft de drukte.
- Geen (1), (2), (3): die nummers komen als badges in beeld. Gebruik streepjes.
- Geen namen van tafereeltjes in hoofdletters ("THE GROG BAR:"): die worden een bord met tekst.
- Schrijf bij elk mensachtig figuur "ROBOT with a screen face, no skin": elf, pop, notenkraker, sneeuwpop.
- Beschrijf hoe een lastig ding er wél uitziet: "a blank clock face, no digits", "plain arrow arms, no compass letters".
- Voorwerpen passen bij de tijd en wereld van het thema. Alleen de robots zijn futuristisch.
- Verander per poging één ding. Voeg aan een prompt die werkt geen alinea over kadrering toe.

## 6. Maken en verbeteren
- **Higgsfield** (`nano_banana_pro`, 16:9, 2k): 2 credits per beeld. Meld kosten en saldo per beeld. Vraag Bert vóór een reeks van meer dan ongeveer 10 credits.
- **Gemini-app** (Bert, gratis): "2K" in de prompt van een nieuw beeld geeft 2000×1116. Een edit houdt de maat van de upload.
- Eén fout: uitsnede maken, uitsnede editen, terugplakken. Nooit het hele beeld editen voor één figuur.
- Te leeg of verkeerde opbouw: opnieuw maken met een scherpere prompt.
- Hoogstens 3 pogingen. Dan de beste 2 of 3 aan Bert laten zien.
- Bewaar elke prompt als `.thema-studio/<thema>/prompts/<beeld>-v<n>.txt` en zet elke poging in LOGBOEK.md.

## 7. Controlelijst
Zoom in. Op ware grootte zie je de meeste fouten niet. Eén kruisje: niet naar Bert, eerst verbeteren. **Claude keurt alleen af, Bert keurt goed.**

**Tellen**
- [ ] **Minstens 15 acties waar een geluid aan kan, duidelijk te zien.** Schrijf ze op met naam, geluid en x en y in %. Kom je niet aan 15, dan is het beeld afgekeurd.
- [ ] Genoeg daarvan voor 13 tot 15 hotspots liggen tussen 12 en 88 % hoogte en ver genoeg uit elkaar.
- [ ] Alle zes hoofdrolspelers, elk één keer, met de juiste bouw en hun kenmerk.
- [ ] Twee muziekbronnen, één per loop.
- [ ] Geen lege hoeken of vlakken.

**Inzoomen**
- [ ] Elk gezicht is een donker scherm: ook elfjes, poppen, sneeuwpoppen en portretten aan de muur.
- [ ] Alle dieren zijn robots.
- [ ] Geen tekst: kijk naar klokken, windwijzers, etiketten, flessen, instrumenten, borstpanelen en cadeaus.
- [ ] Twee armen per robot, geen losse handen, geen halve figuren in meubels.
- [ ] Geen kruis, kerk of engel. Geen wijn, bier of champagne.

**Geheel**
- [ ] Geen kleur boven ongeveer 20 %, niet vooral zilver.
- [ ] Kostuums compleet, ook op de achtergrond.
- [ ] Zelfde stijl als het stijlanker (ernaast leggen, niet meesturen).
- [ ] Niets gekopieerd uit een andere locatie.
- [ ] 1920×1080 JPG, gevuld tot de rand.
