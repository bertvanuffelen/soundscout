# Compositieopdrachten in Lesideeën

Een compositieopdracht is een hele les rond één muzikaal idee. De inhoud staat in
bestanden, niet in de database: een opdracht erbij is een map erbij.

## Een opdracht toevoegen

1. Maak `src/opdrachten/<id>/` (id: alleen kleine letters en cijfers). Kopieer `stilte/` als voorbeeld.
2. `opdracht.json`: groep, muziek, duur, advies, en per thema de locatie, titel, kaartregels en geluiden.
   Dit bestand gaat ook naar leerlingen: houd het klein.
3. `les.nl.json` en `les.en.json`: de tekst voor de docent. Wordt pas geladen als de pagina opent.
4. Draai `npx vitest run src/opdrachten`. De test keurt elke map: velden, twee talen met dezelfde
   opbouw, minuten die optellen, en of locaties, geluiden en beelden bestaan.

Meer hoeft niet: overzicht, filters, pagina, klaarzetten en leerlingkant lezen deze bestanden.
Een filterrij verschijnt vanzelf zodra er minstens twee keuzes zijn.

Het formaat staat met uitleg in `src/opdrachten/schema.ts`.

## Titel en leerlingkaart

- De titel hoort bij het thema (`themes[].title`). Heeft een werkwijze een eigen `title`, dan geldt
  die in elk thema.
- Een kaartregel met `{naam}` krijgt per thema de tekst uit `themes[].lines.naam`. Maximaal vijf regels.
- Een storyboard met eigen beelden: `themes[].images`. Zonder dat veld geldt het beeld van de locatie.
- Werkwijze `template`: zet het beginstuk als systeemtemplate in de database (zoals migratie 022/023)
  en zijn `builtin_key` in `themes[].templateKey`. Zonder sleutel verschijnt de werkwijze niet.

## Luisterspiegel (optioneel)

Met het veld `mirror` krijgen leerlingen op het podium een extra stap bij deze opdracht: eerst
luisteren, dan één vraag, dan één ding kiezen om te veranderen (`choices`, 2 tot 4). Komen ze met een
andere versie terug uit de studio, dan luisteren ze opnieuw en krijgen ze de tweede vraag (`after`).

- Zonder `mirror`, en buiten compositieopdrachten, is de stap er niet. Er is geen schakelaar.
- De vraag gaat over het muzikale idee van de les. De app beoordeelt niets en telt niets na.
- Overslaan kan altijd. De keuze staat alleen in het geheugen van het tabblad (`appStore.mirrorProgress`):
  niet bewaard, niet verstuurd, niet zichtbaar voor de docent.
- De app herkent een storyboard aan zijn verwijzing, en praatplaat en vrij aan de titel van de
  leerlingkaart. Past een docent die titel aan, dan verschijnt de stap niet.
- `question`, `choices` en `after` mag je later wel veranderen.

## Niet meer veranderen als een opdracht live is

- **Id en thema's**: niet hernoemen of verwijderen. `opdracht-<id>-<thema>` staat in klaargezette
  lessen, bewaard werk en deellinks.
- **Titel en kaartregels**: de kaart wordt opgeslagen in de taal van de docent en herkend aan zijn
  tekst. Verander je die tekst, dan blijven lessen die al klaarstaan werken met de oude tekst, maar
  ze worden niet meer vertaald, en een les in de vorm vrij heet dan weer naar zijn thema.
- **Een titel** hoort bij één opdracht (de test bewaakt dat).

## Hoe klaarzetten werkt

De wizard gebruikt de bestaande databasefuncties; er is geen eigen tabel.

| Werkwijze | Bron | Kaart |
|---|---|---|
| storyboard | `storyboard_ref` = `opdracht-<id>-<thema>` | afgeleide rij in `assignment_cards` |
| praatplaat | catalogusfunctie met het beeld van de locatie | idem |
| vrij | `free_theme_id` | idem |
| template | systeemtemplate | idem |

`lesson_key` = `op:<id>:<thema>:<werkwijze>` houdt lessen met dezelfde bron uit elkaar (migratie 052).
Draait 052 nog niet, dan wordt de opdracht zonder kenmerk klaargezet.
