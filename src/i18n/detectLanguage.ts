export type AppLanguage = 'nl' | 'en';

/**
 * Starttaal bij een eerste bezoek: de EERSTE taal uit de voorkeurslijst van de
 * browser die de app spreekt. De volgorde telt: een Nederlandse browser heeft
 * Engels vaak als tweede taal in de lijst staan (nl-NL, nl, en-US, en) en moet
 * gewoon Nederlands krijgen. Staat er geen van beide in, dan Nederlands (de
 * doelgroep is Nederlandstalig).
 */
export function detectBrowserLanguage(languages: readonly (string | undefined)[]): AppLanguage {
  for (const language of languages) {
    const base = language?.toLowerCase().split('-')[0];
    if (base === 'nl' || base === 'en') return base;
  }
  return 'nl';
}
