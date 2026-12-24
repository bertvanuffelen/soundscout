# Hulp- en foutformulier zonder EmailJS

Het formulier stuurt een bericht naar een function in Supabase (`formulier`). Die mailt het via je Strato-postvak naar jou. Er komt geen extra bedrijf bij.

Jij doet de stappen hieronder in Supabase en Strato. Wachtwoorden vul je alleen daar in, nooit in een chat of in de code. De namen van knoppen kunnen net anders zijn; de route is uit de documentatie van Supabase, niet uit jouw scherm.

## Deel A: de proef (kan nu al, de app merkt er niets van)

1. **Postvak.** Maak bij Strato een apart postvak, bijvoorbeeld `formulier@soundscout.nl`, met een eigen wachtwoord. Lekt dat ooit, dan ligt je gewone mail niet open.
2. **Secrets.** Ga in Supabase naar **Edge Functions > Secrets** en voeg toe:

   | Naam | Waarde |
   |---|---|
   | `FORMULIER_SMTP_USER` | het adres van het nieuwe postvak |
   | `FORMULIER_SMTP_PASS` | het wachtwoord van dat postvak |
   | `FORMULIER_NAAR` | het adres waar jij de berichten wilt krijgen |

3. **Function.** Ga naar **Edge Functions > Deploy a new function > Via Editor**. Noem hem `proef-strato`. Vervang alle code door die uit [`supabase/functions/proef-strato/index.ts`](../supabase/functions/proef-strato/index.ts) en klik op **Deploy function**.
4. **Testen.** Open de function, klik op **Test**, kies `POST`, kies als regio Frankfurt (`eu-central-1`) als je kunt kiezen, en klik op **Send Request**.
5. **Uitslag.** Kijk naar het antwoord en in je inbox (ook bij spam).

   | Antwoord | Betekenis |
   |---|---|
   | `"gelukt": true` en de mail is er | Het werkt. Ga door met deel B. |
   | `"gelukt": true`, geen mail | Kijk bij spam en controleer `FORMULIER_NAAR`. |
   | `"code": "EAUTH"` | Adres of wachtwoord klopt niet. Pas de secret aan en test opnieuw. |
   | `"code": "ETIMEDOUT"`, `"ECONNECTION"` of `"ESOCKET"` | Strato is vanaf Supabase waarschijnlijk niet bereikbaar. Stop hier; dan bouwen we de reserve met Brevo. |
   | `"ontbreekt": [...]` | Die secrets missen nog. |

6. **Opruimen.** Verwijder `proef-strato` als het gelukt is. De secrets blijven staan.

Stuur het antwoord gerust door: er staat geen wachtwoord of mailadres in.

## Deel B: de echte function

1. **Migratie.** Draai [`supabase/migrations/053_form_message_limit.sql`](../supabase/migrations/053_form_message_limit.sql) in de SQL-editor. Dit is de rem op misbruik. De app van nu merkt er niets van.
2. **Function.** Maak via de editor een function `formulier` met twee bestanden: [`index.ts`](../supabase/functions/formulier/index.ts) en [`bericht.ts`](../supabase/functions/formulier/bericht.ts). De namen moeten precies kloppen.
3. **Verify JWT uit.** Zet dit uit in de instellingen van `formulier`. Leerlingen loggen niet in, dus anders wordt elk bericht geweigerd. De function begrenst zelf.
4. **Aanzetten.** Voeg de secret `FORMULIER_AAN` toe met waarde `ja`.

## Deel C: de app omzetten

1. Voeg de PR met de app-wijziging samen en maak een staging-build voor `ss-dev.techindeles.nl`.
2. Verstuur daar één bericht vanaf het startscherm en één vanaf `/over` met je e-mailadres erbij. Controleer dat beide aankomen en dat je de tweede kunt beantwoorden.
3. Upload dan pas naar soundscout.nl, samen met een aangepaste regel in de privacytekst.
4. Laat EmailJS nog ongeveer vier weken aan staan: sommige apparaten gebruiken nog even de oude versie van de app. Noem EmailJS zo lang ook nog in de privacytekst. Verwijder daarna de geschiedenis en het account.

## Uitzetten en terugdraaien

- **Direct stoppen:** zet `FORMULIER_AAN` op `nee`. De app meldt dan eerlijk dat versturen niet lukt.
- **Terug naar EmailJS:** upload de vorige build opnieuw. De migratie en de function mogen blijven staan.

## Hoe misbruik wordt tegengehouden

- Berichten gaan alleen naar jouw adres. De afzender kan geen andere ontvanger kiezen.
- 10 berichten per 10 minuten per netwerk, 30 per uur en 100 per dag in totaal. Werkt de telling niet, dan gaat er niets weg.
- Alleen vanaf soundscout.nl en de testserver. Dat houdt andere sites tegen, geen handige programmeur; daarvoor zijn de grenzen.
- Een onzichtbaar veld vangt eenvoudige robots.
- Het IP-adres wordt onleesbaar gemaakt voor de telling, die na ongeveer een dag wordt opgeruimd. Het bericht zelf komt niet in de database.

Een e-mailadres van een leerling neemt de function nooit over.
