# De weg naar binnen voor nieuwe docenten

Wat er gebeurt als iemand een docentaccount maakt, en wat Bert in Supabase instelt.

## Wat een docent meemaakt

1. Aanmelden. Daarna "Bijna klaar!", met de afzender, een knop om de mail opnieuw
   te sturen en een knop om in te loggen.
2. Mail in het Nederlands of Engels, de taal van de app bij het aanmelden.
3. De link opent SoundScout met één knop: "Bevestig en ga verder".
4. Meteen ingelogd in het docentenportaal, met een welkom. Koos de docent vooraf
   een les ("Open voor je klas"), dan staat die klaar.

Is de link verlopen of al gebruikt, dan legt een scherm dat uit. Daar kan de docent
inloggen of een nieuwe mail aanvragen.

## Klikroute voor Bert (in deze volgorde)

1. **Bewaar de oude teksten.** Supabase → Authentication → Emails → Templates.
   Kopieer onderwerp en tekst van *Confirm signup* en *Reset Password* naar een
   eigen bestand. Ze staan nergens anders.
2. **Upload eerst de nieuwe app** naar soundscout.nl en controleer dat hij live is.
   De nieuwe mail werkt niet met de oude app. Andersom werkt wel: de nieuwe app
   werkt ook met de oude mailtekst. Je kunt stap 3 dus gerust een paar dagen later
   doen; dan hebben ook apparaten met een bewaarde oude versie de nieuwe app.
3. **Plak de nieuwe tekst bij *Confirm signup*.**
   - Onderwerp: `{{ if eq .Data.lang "en" }}Confirm your email address for SoundScout{{ else }}Bevestig je e-mailadres voor SoundScout{{ end }}`
   - Tekst: de hele inhoud van `supabase/email-templates/confirm-signup.html`
4. **Plak de nieuwe tekst bij *Reset Password*.**
   - Onderwerp: `{{ if eq .Data.lang "en" }}Choose a new password for SoundScout{{ else }}Kies een nieuw wachtwoord voor SoundScout{{ end }}`
   - Tekst: de hele inhoud van `supabase/email-templates/reset-password.html`
5. **Test met een nieuw testaccount.** Eén keer in het Nederlands en één keer in het
   Engels, liefst ook met een schooladres in Outlook. Klik op de knop in de mail en
   kijk of je in het portaal uitkomt. Vraag ook één keer een nieuw wachtwoord aan.

Gaat er iets mis, plak dan de oude teksten terug. De app hoeft daarvoor niet terug.

De Redirect URLs in Supabase blijven zoals ze zijn (`https://soundscout.nl/**`).

## Hoe het werkt

- `src/router/emailConfirmation.ts` herkent de link; `TeacherConfirmEmail` toont de
  knop of de uitleg; `src/lib/auth.ts` geeft redirect en taal mee.
- De link in de mail is `{{ .RedirectTo }}#token_hash={{ .TokenHash }}&type=email`.
  Het token staat achter de `#`: zo komt het niet in de logbestanden van de server, en
  klopt de link ook als Supabase terugvalt op de Site URL.
- Openen alleen verbruikt niets, pas de knop. Mailscanners openen links vooraf en
  maakten de oude link daardoor op ([Supabase over dit probleem](https://supabase.com/docs/guides/auth/auth-email-templates)).
- Docenten van vóór deze versie hebben geen taal in hun account en krijgen
  Nederlandse mails.
- De knop in de reset-mail werkt nog op de oude manier, dus een mailscanner kan die
  link nog wel opmaken.
