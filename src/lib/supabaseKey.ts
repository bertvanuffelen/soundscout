/**
 * De publieke Supabase-sleutel: oud (`anon`, begint met "eyJ") of nieuw
 * (begint met "sb_publishable_"). De app werkt met allebei.
 *
 * Het verschil: de oude sleutel is een JWT en mag ook als Bearer mee. De nieuwe
 * hoort alleen in de header `apikey`; in Authorization is hij ongeldig.
 * Zie docs/SUPABASE-SLEUTEL-VERVANGEN.md.
 */

const NEW_KEY_BEARER = /^Bearer sb_(?:publishable|secret)_/;

/** Headers voor een eigen aanroep zonder de Supabase-client (en zonder inlog). */
export function publicKeyHeaders(key: string): Record<string, string> {
  return key.startsWith('eyJ') ? { apikey: key, Authorization: `Bearer ${key}` } : { apikey: key };
}

/**
 * fetch voor de Supabase-client. Onze versie van supabase-js zet zonder inlog de
 * sleutel zelf in Authorization; nieuwere versies laten dat weg bij een nieuwe
 * sleutel. Dat doen we hier ook. De inlog van een docent (een JWT) blijft staan.
 */
export const supabaseFetch: typeof fetch = (input, init) => {
  const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
  if (!NEW_KEY_BEARER.test(headers.get('Authorization') ?? '')) return fetch(input, init);
  headers.delete('Authorization');
  return fetch(input, { ...init, headers });
};
