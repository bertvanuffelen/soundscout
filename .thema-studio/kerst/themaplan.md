# Themaplan: Kerst (`kerst`)

> Status: ☑ concept · ☐ goedgekeurd door Bert (datum: …)
> Beelden: **Nano Banana Pro via de Gemini-app, met de hand** (Higgsfield staat op 2 credits tot 10-12). Claude schrijft per beeld de prompt; Bert plakt hem in Gemini (16:9, met de genoemde referentiebeelden als upload) en geeft het beeld terug. Claude doet de checklist en schrijft zo nodig een gerichte correctieprompt.
> Doel: live rond **15-16 december 2026** (kerstvakantie vanaf ~19-12).

## 1. Concept

- **Onderwerp/wereld**: een besneeuwd kerstdorp rond een kasteel op een heuvel, met een kerstplein, het huis van de kerstman (werkplaats + rendierstal) en een groot kerstdiner. Traditioneel, warm, niet religieus: **geen kerststal, kruis of engel**.
- **Doelgroep**: groep 3-8 · **Drukte**: extreem druk (vaste dichtheidszin bovenaan élke prompt)
- **Robot-flavor**: in en om het huis van de kerstman zijn **alle robots elfjesrobots** (zie §1b). Op het kasteel, het plein en bij het kerstdiner een mix: dorpsrobots met wintersjaals, mutsen en wanten, met overal elfjes ertussen.
- **Activiteiten (Bert, 06-12)**: elke locatie heeft **minstens 20-25 activiteiten**, van kleine ongelukjes tot grote duidelijke acties, en **elke activiteit staat met naam in de prompt**. Dat geeft ruimte bij het zoeken naar geluiden. Elke activiteit maakt een hoorbaar geluid (geen stille gags). Kasteel v2: 27 hoorbare activiteiten.
- **Muziek overal**: elke plaat heeft minstens één zichtbare muziekbron (muzikant, orkestje, radio, draaiorgel, koor).
- **Naam NL/EN**: Kerst / Christmas
- **Beschrijving NL/EN**: "Sleebellen, een reuzenkerstboom en een rendier op hol." / "Sleigh bells, a giant Christmas tree and a runaway reindeer."
- **isPublic**: true (na Berts eindcontrole)
- **Kleuren**: primary `#1E6B47` (dennengroen) · accent `#D93B3B` (kerstrood) · mapBackground `#F4F1E8` (sneeuwcrème)
- **Belichting**: blauwe winteravond met sneeuw, warm geel licht uit ramen, lantaarns en lichtsnoeren
- **Seizoen** (`season`): `{ "from": "12-07", "until": "01-06" }` — sluit aan op Sinterklaas (t/m 06-12). Docenten zien het buiten het seizoen met een badge, leerlingen niet.

## 1b. Cast-rolverdeling

**Besluit Bert 06-12: de zes hoofdrolspelers staan in élke locatie**, elk in een eigen activiteit, met hun portretten als upload. Kasteel: Nova draaiorgel, Bolt smid, Ziggy glasblazer, Finn heraut, Pip op de slee, Mossy als kerstman op het balkon.

| Lid | Flavor in dit thema | Rol |
|---|---|---|
| **Mossy** (groen, groot, rond) | **de kerstman**: rood fluwelen pak met witte bontrand (duidelijk stof, geen echt bont), rode muts met witte pompon, brede zwarte riem met gouden gesp, baard van witte metalen krullinten onder zijn scherm. Zijn blaadje-sprietje steekt door de muts. | de kerstman; in het huis, de rendierstal en aan tafel bij het kerstdiner |
| Ziggy (messing) | elfjeskostuum + lasbril | hoofd-elf van de werkplaats, bouwt speelgoed dat misgaat |
| Nova (paars) | elfjeskostuum + dirigeerstokje | dirigent van koor en koperbandje op het plein |
| Pip (teal) | elfjeskostuum + vliegeniersmutsje | menner van de slee, held van het storyboard |
| Finn (koperoranje) | elfjeskostuum + lantaarn | stalmeester van de rendieren |
| Bolt (kersrood) | elfjeskostuum + koksmuts | kok van het kerstdiner, draagt de reuzentaart |

**Elfjesrobot (alle helpers, behalve de kerstman):** puntige vilten muts met een belletje op de punt, puntige metalen oorvinnen, kort tuniekje met riem, krulschoentjes. **Muts en tuniek per elf in een andere kleur** (diversiteitsregel: geen kleur boven ~20 %, níet allemaal rood-groen). Altijd het donkere schermgezicht. In prompts: "elf robots with pointy felt hats with a tiny bell, pointed metal ear fins, short belted tunics and curly-toed shoes, every elf in a different colour".

**Robotrendier:** metalen rendier met panelen, scharnierende poten, een gewei van koperbuis met lampjes en een donker schermgezicht met gloeiende ogen. Eén proefbeeld (portret), daarna mee als referentie.

## 1c. Muziekcontract

Werkwijze zoals bij Sinterklaas: **Bert maakt één Suno-nummer**, haalt de stems eruit, en Claude knipt overal op hetzelfde punt 4 maten en rekt ze naar exact 8,000 s (120 BPM, 352.800 samples). Zo passen alle loops op elkaar.

- **Tempo**: 120 BPM, 4/4, straight (verend, "sleigh ride"-gevoel)
- **Toonsoort**: G majeur (voorstel; de werkelijke vamp noteren na de eerste groove)
- **Bezetting in het nummer** (elk instrument een eigen register, zodat de stems los bruikbaar zijn): sleebellen, klokkenspel, draaiorgel/accordeon, koper (tuba + trompet), strijkers met viool-melodie, piano, contrabas, wordless kinderkoor ("ooh/aah"), lichte drums
- **Loops per locatie** (2 per plek, 10 in totaal):

| Locatie | Loop 1 | Loop 2 |
|---|---|---|
| kasteel | draaiorgel | klokkenspel (toren) |
| plein | koper (tuba/trompet-bandje) | koor (wordless) |
| werkplaats | radio (piano-/swingstem door een "radio"-filter) | sleebellen-/speelgoedpercussie |
| rendierstal | viool (stalmeester) | contrabas |
| kerstdiner | piano | strijkers |

Suno-prompt schrijft Claude zodra Bert het plan goedkeurt.

## 1d. Promo

- Mail- en socialbeeld NL/EN (1200×675 en 1200×630), uit de praatplaat of een locatie gesneden — geen apart beeld nodig: ☑
- Titelbeeld / groepsposter: ☐ (kan na de livegang)

## 2. Locaties (5) — 13 geluiden per plek (11 sfx + 2 loops)

Route: F = Freesound · H = Higgsfield (vanaf 10-12) of Freesound-variant · C = Suno-stem van Bert.

### 1. `kasteel` — Het kerstkasteel / The Christmas Castle  (= stijlanker)
Buitenkant op een besneeuwde heuvel: torens met lichtsnoeren, een ophaalbrug over een bevroren slotgracht, een poort met een krans. Op de binnenplaats en voor de poort **ambachtskraampjes** zoals op een Duitse kasteelkerstmarkt.

| sampleId | NL / EN | Geluid | Type | Icon | Route |
|---|---|---|---|---|---|
| kasteel-orgel | Draaiorgel / Barrel organ | loop | loop | Music | C |
| kasteel-klokkenspel | Klokkenspel / Carillon | loop | loop | Bell | C |
| kasteel-smid | Smid / Blacksmith | hamer op aambeeld | sfx | Hammer | F |
| kasteel-blaasbalg | Blaasbalg / Bellows | puffend vuur | sfx | Flame | F |
| kasteel-glas | Glasblazer / Glassblower | tinkelend glas | sfx | Sparkles | F |
| kasteel-brug | Ophaalbrug / Drawbridge | kettingen + kraken | sfx | Castle | F |
| kasteel-poort | Poort / Gate | zware houten deur | sfx | DoorOpen | F |
| kasteel-vuurwerk | Vuurwerk / Fireworks | fluit + knal | sfx | PartyPopper | F |
| kasteel-ijs | Glijden op het ijs / Sliding on ice | gegleed + val op de gracht | sfx | Snowflake | F |
| kasteel-zaag | Houtsnijder / Woodcarver | zaag/beitel | sfx | Axe | F |
| kasteel-kaars | Kaarsenmaker / Candle maker | sissend kaarsvet | sfx | Lamp | F |
| kasteel-trompet | Herautstrompet / Herald trumpet | fanfare-stootje | sfx | Megaphone | F |
| kasteel-uil | Robotuil / Robot owl | oehoe in de toren | sfx | Bird | F |

### 2. `plein` — Het kerstplein / The Christmas Square
Reuzenkerstboom in het midden, kiosken met eten en drinken, een draaimolen en een podium.

| sampleId | NL / EN | Geluid | Type | Icon | Route |
|---|---|---|---|---|---|
| plein-koper | Koperbandje / Brass band | loop | loop | Music | C |
| plein-koor | Kerstkoor / Carol choir | loop | loop | Mic | C |
| plein-chocolademelk | Chocolademelk / Hot chocolate | borrelen + overkoken | sfx | Coffee | F |
| plein-poffertjes | Poffertjes / Mini pancakes | sissende pan | sfx | CookingPot | F |
| plein-kastanjes | Kastanjes / Roasted chestnuts | knappen in de pan | sfx | Flame | F |
| plein-draaimolen | Draaimolen / Carousel | mechaniek + bel | sfx | Star | F |
| plein-ballen | Kerstballen / Baubles | ballen die vallen en rinkelen | sfx | TreePine | F |
| plein-lichtjes | Lichtjes aan / Lights on | klik + zoem | sfx | Lightbulb | H |
| plein-sneeuwbal | Sneeuwbal / Snowball | gooi + plof | sfx | Snowflake | F |
| plein-bel | Handbel / Hand bell | standwerker met bel | sfx | BellRing | F |
| plein-kassa | Kassa / Till | kling van de kiosk | sfx | Store | F |
| plein-ballonnen | Ballon knapt / Balloon pops | | sfx | PartyPopper | F |
| plein-hond | Robothond / Robot dog | blaffen | sfx | Dog | F |

### 3. `werkplaats` — De werkplaats van de kerstman / Santa's Workshop
Speelgoed maken: houten treintjes, poppen die leren lopen, een verflijn, een testhoek waar alles misgaat; een radio op de werkbank.

| sampleId | NL / EN | Geluid | Type | Icon | Route |
|---|---|---|---|---|---|
| werkplaats-radio | Radio / Radio | loop | loop | Radio | C |
| werkplaats-bellen | Sleebellen / Sleigh bells | loop | loop | Bell | C |
| werkplaats-trein | Speelgoedtrein / Toy train | tsjoek + fluitje | sfx | Train | F |
| werkplaats-opwind | Opwindautootje / Wind-up car | opwinden + ratelen | sfx | Car | F |
| werkplaats-zaag | Zaag / Saw | | sfx | Axe | F |
| werkplaats-hamer | Hamertje / Little hammer | | sfx | Hammer | F |
| werkplaats-verf | Verfspuit / Paint sprayer | psst | sfx | Paintbrush | F |
| werkplaats-xylofoon | Speelgoedxylofoon / Toy xylophone | testriedeltje | sfx | Music | F |
| werkplaats-toeter | Toeter / Toy horn | | sfx | Megaphone | F |
| werkplaats-rammelaar | Rammelaar / Rattle | | sfx | Baby | F |
| werkplaats-band | Lopende band / Conveyor belt | | sfx | Package | H |
| werkplaats-pop | Lopende pop / Walking doll | robotstapjes + piep | sfx | Footprints | H |
| werkplaats-inpak | Inpakpapier / Wrapping paper | | sfx | Gift | F |

### 4. `rendierstal` — De rendierstal / The Reindeer Stable
Robotrendieren in boxen, de slee wordt gepoetst, een startbaan op het dak, de stalmeester speelt viool voor de rendieren.

| sampleId | NL / EN | Geluid | Type | Icon | Route |
|---|---|---|---|---|---|
| rendierstal-viool | Viool / Fiddle | loop | loop | Music | C |
| rendierstal-contrabas | Contrabas / Double bass | loop | loop | Music | C |
| rendierstal-hoeven | Hoeven / Hooves | op hout/sneeuw | sfx | Footprints | F |
| rendierstal-snuiven | Rendier snuift / Reindeer snorts | robot-snuif | sfx | Wind | H |
| rendierstal-slee | Sleebellen / Sleigh bells | schudden van het tuig | sfx | Bell | F |
| rendierstal-poetsen | Poetsen / Polishing | | sfx | Sparkles | F |
| rendierstal-staldeur | Staldeur / Stable door | | sfx | DoorOpen | F |
| rendierstal-hooi | Hooi / Hay | ritselen + vork | sfx | Leaf | F |
| rendierstal-emmer | Emmer valt / Bucket falls | | sfx | Milk | F |
| rendierstal-motor | Sleemotor / Sleigh engine | start + zoem | sfx | Rocket | H |
| rendierstal-klok | Stalklok / Stable clock | tik + slag | sfx | Clock | F |
| rendierstal-kat | Robotkat / Robot cat | miauw | sfx | Cat | F |
| rendierstal-sneeuw | Sneeuw van het dak / Snow slides off | | sfx | CloudSnow | F |

### 5. `kerstdiner` — Het kerstdiner / The Christmas Dinner
Een feestzaal met een lange gedekte tafel, kroonluchter, open haard, een pianist en een strijkje; de kerstman aan het hoofd van de tafel.

| sampleId | NL / EN | Geluid | Type | Icon | Route |
|---|---|---|---|---|---|
| kerstdiner-piano | Piano / Piano | loop | loop | Piano | C |
| kerstdiner-strijkers | Strijkers / Strings | loop | loop | Music | C |
| kerstdiner-glazen | Proosten / Clinking glasses | | sfx | Wine | F |
| kerstdiner-kraker | Knalbonbon / Cracker | knal | sfx | PartyPopper | F |
| kerstdiner-bel | Tafelbel / Table bell | | sfx | BellRing | F |
| kerstdiner-bestek | Bestek / Cutlery | | sfx | Utensils | F |
| kerstdiner-haard | Open haard / Fireplace | | sfx | Flame | F |
| kerstdiner-schaal | Schaal valt / Dish drops | brekend servies | sfx | Soup | F |
| kerstdiner-kurk | Kurk / Cork pop | | sfx | Martini | F |
| kerstdiner-lachen | Lachen / Laughter | robotgelach | sfx | Drama | H |
| kerstdiner-boer | Boertje / Burp | | sfx | Ham | F |
| kerstdiner-klok | Staande klok / Grandfather clock | | sfx | Clock | F |
| kerstdiner-stoel | Stoel schuift / Chair scrapes | | sfx | Armchair | F |

## 3. Praatplaat: `pp-kersthuis` — Het huis van de kerstman / Santa's House

- **category**: feest · **availableFor**: both · **themeId**: kerst
- **Shot**: dwarsdoorsnede, open poppenhuis (de voorgevel is weg)
- **Les van het paleis**: een doorsnede met losse kamers wordt niet drukker dan 1-3 robots per kamer. Daarom (1) vanaf v1: kamers lopen in elkaar over (trappen, gaten, buizen, glijbaan), kleine figuren, "5 to 8 tiny elf robots in every room"; (2) kamers die toch leeg blijven: uitsnede → losse edit → terugplakken.
- **Alle robots zijn elfjes**, behalve Mossy als kerstman.
- **Kamers (14), elk één hoorbaar verhaaltje:**

| # | Kamer | Verhaaltje (personage + werkwoord + geluid) | sample(s) |
|---|---|---|---|
| 1 | dak + startbaan | Pip test de slee, de motor sputtert, sneeuw glijdt van het dak | rendierstal-motor, rendierstal-sneeuw |
| 2 | zolder speelgoedopslag | een berg ballen en rammelaars stort naar beneden | werkplaats-rammelaar |
| 3 | slaapkamer kerstman | Mossy snurkt, een wekker rinkelt en valt | kerstdiner-klok |
| 4 | postkamer | verlanglijstjes vliegen uit een buizenpost, een elf verdrinkt in papier | werkplaats-inpak |
| 5 | muziekkamer | elfjesbandje (viool, contrabas, piano), Nova dirigeert | rendierstal-viool, rendierstal-contrabas, kerstdiner-piano |
| 6 | werkplaats | Ziggy's speelgoedtrein ontspoort, een opwindautootje rijdt weg | werkplaats-trein, werkplaats-opwind |
| 7 | verfkamer | verfspuit spuit alle kanten op | werkplaats-verf |
| 8 | testkamer | pop loopt tegen de muur, toeter, xylofoon | werkplaats-pop, werkplaats-toeter, werkplaats-xylofoon |
| 9 | inpakkamer | lopende band te snel, pakjes vliegen eraf | werkplaats-band |
| 10 | keuken | Bolt laat de pan kastanjes ontploffen, chocolademelk kookt over | plein-kastanjes, plein-chocolademelk |
| 11 | eetkamer | proosten, knalbonbons, een schaal valt | kerstdiner-glazen, kerstdiner-kraker, kerstdiner-schaal |
| 12 | huiskamer met boom | ballen vallen uit de boom, lichtjes flitsen aan | plein-ballen, plein-lichtjes |
| 13 | rendierstal (aanbouw zijkant) | Finn poetst, een rendier snuift en schopt een emmer om | rendierstal-snuiven, rendierstal-emmer, rendierstal-poetsen |
| 14 | kelder met kachel | blaasbalg, vonken, een elf glijdt van de kolenstapel | kasteel-blaasbalg |

Plus ~10 bijgags (glijbaan tussen verdiepingen, elf in de schoorsteen, robotkat achter een bal wol aan, sneeuwpop-robot bij de voordeur …).
- **Verborgen zoekdetails**: een robotmuis met een kerstmuts, een verloren handschoen, een sok aan de kroonluchter, een elfje dat slaapt in een la.
- **Leskaart**: `kerst`, praatplaat, raad-de-plek (plekken verborgen), "1 les", groep 3-8, migratie 049 (Claude schrijft, Bert draait).

## 4. Storyboard: `rendier-op-hol` — Rendier op hol / The Runaway Reindeer

Alles speelt zich af **op het kerstplein** (dezelfde plek als locatie 2, zelfde boom en kiosken).
- **Held**: een jong robotrendier (koperbuis-gewei met lampjes) voor een rode slee, met Pip als menner.

| frameId | Label NL / EN | Handeling | Camera |
|---|---|---|---|
| f1 | Op hol / Off it goes | Het koperbandje blaast een knalharde noot; het rendier schrikt en schiet weg, Pip wordt achterover in de slee geduwd | half-totaal, plein achter |
| f2 | Ravage / Chaos | De slee raast over het plein: een kiosk tolt, chocolademelk spat, ballen vliegen uit de boom, robots springen opzij | totaal, actie diagonaal |
| f3 | Remmen! / Brakes! | Het rendier schrikt van een klein elfje dat met een torenhoge stapel pakjes oversteekt en zet de hoeven schrap: vonken en een sneeuwwolk onder de ijzers, Pip vliegt naar voren | laag standpunt, dichtbij |
| f4 | Taart! / Cake! | Rendier en Pip liggen met hun neus in de reuzenkersttaart op de lange feesttafel op het plein; slagroom overal, Bolt (kok) kijkt verbaasd, iedereen lacht | half-totaal |

- **coverImage**: f2 · Geluiden: sleebellen, koper, crash, remmen, plof, lachen — allemaal al in het thema.

## 5. Plattegrond

- **Lay-out**: kasteel op een heuvel bovenaan, het plein in het midden, het huis van de kerstman rechts met de werkplaats en de rendierstal, de feestzaal van het kerstdiner linksonder; besneeuwde paadjes ertussen.
- **Labels NL**: HET KERSTKASTEEL · HET KERSTPLEIN · DE WERKPLAATS · DE RENDIERSTAL · HET KERSTDINER
- **Labels EN**: THE CHRISTMAS CASTLE · THE CHRISTMAS SQUARE · THE WORKSHOP · THE REINDEER STABLE · THE CHRISTMAS DINNER
- Op 4k genereren, hoogstens één keer editen; EN = één edit van alleen de labels.

## 6. Beeldproductie-lijst (13 beelden)

| beeld-id | Type | Referenties (upload in Gemini) | Status |
|---|---|---|---|
| kasteel (anker) | locatie | geen | ☐ |
| mossy-kerstman | portret 1:1 | cast/mossy.jpg | ☐ |
| rendier | portret 1:1 | anker | ☐ |
| plein | locatie | anker | ☐ |
| werkplaats | locatie | anker, cast/ziggy.jpg | ☐ |
| rendierstal | locatie | anker, rendier, cast/finn.jpg | ☐ |
| kerstdiner | locatie | anker, mossy-kerstman, cast/bolt.jpg | ☐ |
| plattegrond NL | kaart 4k | anker + locaties (zonder losse personages) | ☐ |
| plattegrond EN | edit | plattegrond NL | ☐ |
| pp-kersthuis | praatplaat 4k | anker, mossy-kerstman, rendier, cast | ☐ |
| f1-f4 | storyboard | plein, rendier, cast/pip.jpg, cast/bolt.jpg | ☐ |

## 7. Planning

| Dagen | Beelden (Bert in Gemini) | Geluid | Code |
|---|---|---|---|
| 6-8 dec | anker, Mossy, rendier | Freesound-zoektocht alle 55 sfx; Suno-prompt | — |
| 8-11 dec | plein, werkplaats, rendierstal, kerstdiner, kaart NL+EN | luisterpagina → Bert kiest; Bert maakt het Suno-nummer | — |
| 11-13 dec | praatplaat | stems knippen, loudness-controle | manifest, i18n, bronnen |
| 13-15 dec | storyboard f1-f4 | — | leskaart (migratie 049), `/les/kerst/`, seizoensgestuurde docentenpagina, tests, PR |
| 15-16 dec | — | — | Bert: hotspots naspelen, eindcontrole, migratie draaien, upload |

**Als het krap wordt, schuift in deze volgorde naar ná de livegang:** promobeelden → storyboard. Locaties, kaart, praatplaat en geluiden zijn het thema zelf.

## 8. Technische punten naast het thema

- **Seizoensgestuurde docentenpagina**: `LANDING_LESSON_KEYS` toont een leskaart alleen in het seizoen van zijn thema, zodat Sinterklaas vanzelf verdwijnt en kerst vanzelf verschijnt.
- **EN-lestekst**: onderzoeken of `activate_lesson_card` de lestekst in de taal van de docent kan zetten; zo niet, als open punt melden.
- **Suno-rechten**: open punt voor Bert vóór de livegang.
