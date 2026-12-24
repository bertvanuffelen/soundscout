# Gotchas — valkuilen van Nano Banana Pro (lees dit vóór je genereert)

Hard geleerd tijdens het piratenthema en de cast-productie. Elke regel heeft ons minstens
één generatie (2 credits) gekost.

## Tekst sluipt er ongevraagd in

| Valkuil | Wat er gebeurt | Wat je doet |
|---|---|---|
| **Scène-namen in hoofdletters** | Schrijf je een mini-tafereel als `"THE GROG BAR: robots clink mugs"`, dan rendert hij een écht bord met die tekst in beeld | Beschrijf tafereeltjes puur beschrijvend, zónder label-achtige naam in caps: *"at a grog bar with barrels, robots clink mugs…"* |
| **Onomatopee** | Bij kanonnen, klappen en explosies verschijnt "BOOM"/"POW"/"SPLASH" als comic-tekst | Verbied ze expliciet in het negatief-blok (staat er standaard in) |
| **Winkels, straatnamen, banners** | Stedelijke scènes krijgen vanzelf uithangborden met wartaal | Noem ze in het negatief-blok: *no shop signs, street signs, labels or captions* |

**Uitzondering**: op de plattegrond zijn labels juist gewenst, en één titel op een poster
mag — spel 'm dan letterlijk voor en verbied álle andere tekst:
`no text anywhere EXCEPT the single title "<Naam>" (spelled exactly, no other words)`.

**Ook deze details krijgen vanzelf letters** (verbied ze met naam): windwijzers en
kompasrozen (kompasletters), een uil ("HOOT"), een slaper ("ZZZ"), etiketten op flessen en
zakken, de merknaam op een vleugel. En **gebruik geen (1), (2), (3) in een prompt**: de
generator tekent de nummers als badges in beeld. Schrijf "First sound source: …".

**Alleen verbieden is niet genoeg.** Bij Sinterklaas kreeg de windwijzer twee keer
kompasletters, de tweede keer mét een verbod in het negatief-blok. Beschrijf daarom hoe het
er wél uitziet:
- windwijzer: *"plain arrow arms, no compass letters"*
- klok: *"a blank clock face, no digits"*; kalender en etiket: *"blank"*
- antenne op een hoed (wordt een "1" of "i"): *"antenna sticking straight up out of the top"*

## Een mijter krijgt vanzelf een kruis

*"Plain mitre with one gold band"* gaf een gouden kruis of een "1" op de voorkant. Schrijf:
*"front PLAIN RED, ONE horizontal gold band along the bottom edge, NO vertical stripe, NO
cross, NO symbol, antenna sticking straight up out of the top"*. Zoom er bij elk beeld op
in. Dit geldt voor elke hoed of vlag waar een symbool op verwacht wordt.

Een witte **baard** wordt snel een plooikraag. Beschrijf hem als *"a long beard of curled
white ribbons hanging down under the screen"*.

## Kostuums: noem elk onderdeel, voor iedereen

"In costume" geeft een deel van de robots alleen een baret, of niets. Noem alle onderdelen
(baret met veer, kraag, pofpak) en zeg dat **elke** robot ze draagt, ook op de achtergrond.
Vraag om veel verschillende kostuumkleuren. Groepen zoals een koor krijgen anders gewaden en
grijze poppengezichten.

## "Elf" en andere mensachtige woorden geven mensengezichten

Bij het kerstthema kregen elfjes steeds huid, een neus en oren, ook met de
schermgezicht-regel in de prompt. Hetzelfde gebeurt bij poppen, notenkrakers, sneeuwpoppen
en portretten aan de muur.
- Schrijf altijd **"elf ROBOT with a screen face, no skin"**, nooit alleen "elf". Doe
  hetzelfde voor poppen, sneeuwpoppen en notenkrakers.
- Zoom bij de checklist op **elk** elfje in. Op ware grootte zie je de fout niet.

## Organische dieren blijven terugkomen

Tropische dieren (papegaaien, apen, krabben, meeuwen) komen hardnekkig als **echte** dieren
uit de generator, ook na gerichte edits. Verbieden in het negatief-blok helpt maar
gedeeltelijk.
- Zeg er expliciet bij dat het dier mechanisch is: *"a small mechanical robot parrot with
  metal panel wings"*.
- Blijft het misgaan: **ontwerp eromheen** (ander dier, of dier weglaten) in plaats van
  nóg een iteratie te verbranden.

## Composities-instructies veroorzaken stijldrift

Eén extra alinea over kadrering ("generous margin on all sides, nothing cropped") liet
Nano Banana het **hele beeld** opnieuw interpreteren: de robot-papegaai werd een echte
papegaai, Bolt verloor antenne én borstmeter, Ziggy haar tandwielen, Mossy werd een glad ei.

> **Voeg nooit een compositie-alinea toe aan een recept dat al werkt.** Accepteer liever een
> klein randje bijsnijden, of draai dezelfde prompt nog een keer — elke run kadreert anders.

Dit geldt breder: **verander per iteratie één ding**. Sleutel je aan meerdere knoppen
tegelijk, dan weet je niet welke de drift veroorzaakte.

## Referenties: alleen canonieke bronnen

- **Nooit een scènebeeld als stijlreferentie**, ook niet met "style only", ook niet het
  goedgekeurde stijlanker. De generator kopieert hele groepen: het kasteel dook op in het
  plein, het plein in de werkplaats. Zonder scènebeeld was de kopie meteen weg.
- **Voor een plattegrond ook geen locatiebeelden**: een personage dat in elke locatie staat,
  komt dan meerdere keren op de kaart (vijf kerstmannen).
- **Ook geen vorige versie als referentie als je iets anders wilt.** Bij het
  Sinterklaaspaleis gaf v4 als referentie bijna een kopie van v4, met dezelfde 14 kamers,
  terwijl de prompt 23 kamers vroeg. Zonder referentie kwamen de 23 kamers er wel.
- **Geen referentie met een personage dat niet in de nieuwe scène hoort.** De boot mét Sint
  als referentie gaf een tweede Sint op de kaart.
- **Geen referentie met de fout die je kwijt wilt.** De referentie wint van de prompt: de
  huidgezichten uit kasteel-v7 kwamen gewoon terug.
- Gebruik **nooit een uitsnede uit een groepsbeeld** als referentie voor nieuw werk — daar
  zit al drift in, die je dan vermenigvuldigt. Alleen `reference/cast/{naam}.jpg` is een
  geldige bron (en bij een storyboard het goedgekeurde frame van datzelfde storyboard, en bij een
  hoofdrol het goedgekeurde kostuumportret van dit thema).
- 2-3 gerichte referenties werkt beter dan 14 vage. Bij een groepsbeeld zijn alle 6
  cast-portretten wél juist — dat is bewezen (zie de groepsposters).
- Bij een **gerichte edit** (`--edit-van`): beschrijf letterlijk dat de rest identiek blijft
  (*"Reproduce the attached illustration EXACTLY … Change ONE thing only: …"*). Dat werkt
  betrouwbaar voor labels en accessoires — zo zijn de Engelse titelvariant en Ziggy's
  hoofddoek gemaakt.

## Drukte komt uit een nieuw beeld, niet uit een edit

- Is een plaat te leeg, **genereer dan opnieuw** met de vaste dichtheidszin bovenaan (zie
  [prompt-recept.md](prompt-recept.md)). Zo werden de stoomboot en het dak wél druk.
- **Zet elke activiteit met naam in de prompt**, minstens 20-25 per locatie. Een aantal
  alleen ("60-80 robots") haalt de generator niet; een lijst wel.
- Vraag om **kleine figuren**. "Medium-sized" gaf grote figuren en juist minder drukte.
- In een **doorsnede met losse kamers** blijft het bij 1-4 robots per kamer, ook als je er
  5-8 vraagt. Vraag dan om **meer kamers**: 23 in plaats van 14 werkte.

## Edits: uitsnede → edit → terugplakken

- **Eén figuur toevoegen of herstellen op een drukke plaat**: maak een uitsnede, edit alleen
  die uitsnede en plak hem terug. Een edit van het hele plein zette Mossy erbij, maar liet
  Bolt, Pip, het rendier en de slee verdwijnen. Met een uitsnede blijft de rest bit-identiek.
- **Bekijk de hele bewerkte uitsnede vóór het terugplakken.** Er kan elders iets bij komen:
  één edit zette tekst op Pips borst. Plak dan alleen het goede deel terug.
- **Stapel geen edits van het hele beeld.** Na twee edits op de kaart verschoof de kleur naar
  paars en verdwenen de mondjes. Begin dan opnieuw.
- **Een edit kan de kleur van het hele beeld verschuiven** (de Engelse kerstkaart werd rozig).
  Meet een vast vlak vóór en na, en corrigeer met een kanaalmixer (`colorchannelmixer` in
  ffmpeg). Noteer de waarden in het logboek.
- **Krijg je een "aangepaste versie" terug van Bert, controleer dan of het echt een ander
  bestand is** (`shasum`). Eén keer was het byte voor byte de oude upload.

## Gemini-app (Bert, met de hand, gratis)

- "2K" in de prompt van een **nieuw** beeld geeft 2000×1116; zonder krijg je 1376×768.
- In een **edit** werkt "2K" niet: een edit houdt de resolutie van de upload.
- Een Gemini-edit van een Higgsfield-basis werkt goed en kost geen credits.

## Een cast-lid in een hoofdrol-kostuum (Sint, kerstman)

Een thema met een hoofdfiguur krijgt **geen zevende robot**: één van de zes speelt de rol
(Bolt was de Sint, Mossy de kerstman). Kies het lid waarvan bouw en kleur de rol al dragen.
- Maak **eerst één los kostuumportret** (`--aspect-ratio 1:1`) uit het cast-portret, laat
  Bert het goedkeuren en bewaar het in `.thema-studio/{themeId}/stijlanker/`, niet in
  `reference/cast/`: het is een kostuum, geen nieuw cast-lid. Dat portret gaat daarna mee
  als referentie.
- **Het herkenningsteken blijft zichtbaar door het kostuum heen** (Bolts antenne recht
  omhoog door de mijter, zijn borstmeter in de open cape, Mossy's sprietje door de muts).
  Schrijf het in elke prompt en controleer het bij elke versie: het verdwijnt bij een edit.
- **De hoofdfiguur staat op elk beeld hoogstens één keer.** Stuur zijn kostuumportret niet
  mee bij een beeld waar hij niet in hoort, en zeg bij een kaart of praatplaat letterlijk
  "exactly one …".
- Zijn hoed of mijter, de kostuums van de helpers en zijn kleur: zie "Een mijter krijgt
  vanzelf een kruis" en "Kostuums" hierboven, en A12 en A13 in de checklist.

## Cultuurgebonden thema's: de woorden sturen het beeld

De generator volgt de woorden. Bij een thema rond een traditie (Sinterklaas, carnaval, een
feest uit een andere cultuur) gelden de regels uit het themaplan, en deze altijd:
- **Traditiewoorden komen nooit in een beeldprompt.** Beschrijf wat je ziet: "helper robots
  in colourful page costumes", niet de naam van de figuur.
- Alle robots houden het gewone schermgezicht, de hoofdfiguur ook: het gezicht is een
  familietrek. Geen lippen, pruiken, oorringen of verf op een scherm.
- Helpers in alle kleuren, bouwen en maten, en in gemengde rollen (sturen, uitvinden,
  dirigeren). Geen rij gelijke dienaren achter één baas.
- **Uitsnede-test** (checklist A14): snij een figuur uit tot hoofd en schouders. Leest de
  uitsnede als "robot", dan is hij goed. Leest hij als "geschminkt gezicht in een kostuum",
  dan is het beeld afgekeurd, wat er verder ook klopt.
- Traditie-attributen met letters (chocoladeletters, naamkaartjes, een bootnaam) botsen met
  de geen-tekst-regel: laat ze weg. Een boek is dicht.

## Bouw-drift bij personages

Terugkerende personages verliezen hun bouw sneller dan hun kleur. Ziggy werd log en
mannelijk, Mossy werd een klein eivormig wezen — kleur klopte in beide gevallen wél.
- Beschrijf de **bouw** altijd expliciet en in hoofdletters waar het kritisch is
  (`SLENDER SLIM FEMININE build`, `LARGE ROUND CHUNKY`), inclusief wat het **niet** is.
- Zet `do not change any robot's body shape, size or base colour` in het negatief-blok.
- Zie de *Nooit*-lijsten in [stijl-cast.md](stijl-cast.md).

## Techniek

- **Job-id-vormen**: `generate create --json` geeft de id als bare string, soms als
  `["<id>"]`, soms als dict. De wrapper vangt alle vormen af — pas 'm niet aan.
- **Onderbroken download = niet opnieuw genereren.** De job draait al en is betaald;
  herstel 'm via `generate get` (zie [api-setup.md](api-setup.md)).
- **Formaten**: `verwerk-afbeelding.py --formaat breed` (1920×1080, default) voor
  app-beelden en posters · `--formaat vierkant` (1024×1024) voor cast-portretten, die je
  genereert met `--aspect-ratio 1:1`.
- **Resolutie**: 2k (2 credits) voor locaties, storyboards en posters · 4k (4 credits) voor
  plattegrond en praatplaat, waar de details en labels klein zijn.
