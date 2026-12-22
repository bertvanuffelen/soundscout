# De publieke Supabase-sleutel vervangen

De app gebruikt nu de oude publieke sleutel van Supabase (`anon`, begint met `eyJ`). Supabase schaft die af. De nieuwe begint met `sb_publishable_`. De app werkt met allebei, dus je kunt rustig wisselen en ook weer terug.

## Wanneer stopt de oude sleutel?

Een exacte dag staat er niet. Dit schrijft Supabase (gelezen op 22 december 2026):

| Bron | Letterlijk |
|---|---|
| [Handleiding voor de overstap](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys), via de zoekfunctie van hun documentatie | "The legacy `anon` and `service_role` keys keep working until the end of 2026." |
| Dezelfde handleiding, als webpagina | "Supabase is deprecating the `anon` and `service_role` keys in early 2027." |
| [Aankondiging uit 2025](https://github.com/orgs/supabase/discussions/29260) | "Late 2026, TBC": "Legacy API keys will be deleted and removed from the Docs / Dashboard." |

De webpagina is volgens Supabase op 16 december 2026 bijgewerkt en is dus waarschijnlijk de nieuwste. Zeker is dat niet. Reken daarom op de vroegste lezing en wissel liefst vóór 31 december 2026. In je dashboard of mailbox kan een preciezere datum staan.

## Wat jij doet

Zet een sleutel nooit in een chat. De namen van knoppen kunnen net anders zijn.

1. **Sleutel maken.** Ga in Supabase naar **Settings > API Keys**, tabblad **Publishable and secret API keys**. Zie je **Create new API keys**, klik daarop. De oude sleutels blijven gewoon werken.
2. **Kopieer de publieke sleutel.** Die begint met `sb_publishable_`. Neem nooit de sleutel met `sb_secret_`: die geeft toegang tot alle gegevens. De build stopt als je je vergist.
3. **Zet hem in je env-bestanden**, op de Mac in de map waar je bouwt:
   - `.env.staging` voor de testserver;
   - `.env.local` voor productie. Staat er ook een `.env.production`, dan gaat die voor en moet het daar.

   Vervang alleen de waarde achter `VITE_SUPABASE_ANON_KEY=`. De naam blijft hetzelfde. Bewaar de oude regel erboven met een `#` ervoor.
4. **Bouw en test eerst op de testserver** met `npm run build:staging`. De build meldt "nieuwe publieke sleutel". Controleer daar:
   - inloggen als docent (test-account) en je klassen zien;
   - een klascode invoeren;
   - een soundscape inleveren, en die als docent openen;
   - een bewaarcode maken en op een ander apparaat openen.
5. **Bouw en upload productie** zoals altijd, en loop hetzelfde kort na op soundscout.nl.

## Laat de oude sleutels aan

Zet `anon` en `service_role` niet zelf uit. Apparaten met een oudere versie van de app in het geheugen gebruiken de oude sleutel nog. Zij krijgen de nieuwe zodra ze de nieuwe versie laden.

Zodra Supabase de oude sleutel uitzet, werken op zo'n verouderd apparaat inloggen, klascodes en inleveren niet tot het de nieuwe versie heeft. Hetzelfde geldt voor oude reservebuilds, zoals de V1-zip: daar zit de oude sleutel in. Maak na de overstap dus een nieuwe reservebuild.

## Terugdraaien

Zolang de oude sleutel werkt: zet de oude regel terug in je env-bestand en bouw opnieuw, of upload de vorige build. In de database verandert niets.

## Waar de sleutel in de code zit

- `src/lib/supabase.ts`: de Supabase-client (inloggen, klassen, inleveren, opslag).
- `src/utils/usageStats.ts` en `src/themes/supabaseRepository.ts`: eigen aanroepen zonder client.
- `src/lib/supabaseKey.ts`: bepaalt welke headers meegaan. De nieuwe sleutel hoort alleen in `apikey`, niet in `Authorization`.
- `scripts/deployEnvPlugin.ts`: meldt bij het bouwen welke soort sleutel het is en weigert een geheime.

De service worker, de migraties en de browsertests hangen niet van de soort sleutel af. Een ingelogde docent hoeft door de wissel niet opnieuw in te loggen.
