/**
 * Wat er bij een hulpvraag of foutmelding wordt meegestuurd (privacy).
 *
 * Leerlingen gebruiken dezelfde formulieren als docenten. Daarom sturen we
 * nooit het webadres mee (daar kan een deelcode in staan), halen we codes uit
 * de technische foutmelding en vragen we een kind niet om een e-mailadres.
 */

import { SCREEN_PATHS } from '../../router/paths';

/** Voor wie het formulier is. Bij twijfel altijd 'student'. */
export type FeedbackAudience = 'student' | 'teacher';

/** Paden buiten de app-schermen om (zie src/router/routes.tsx) */
const EXTRA_PATHS = ['/teacher', '/teacher.html', '/over', '/over.html', '/beheer'];

const CODE_MASK = '[code]';
const URL_PATTERN = /https?:\/\/[^\s"'`<>()]+/gi;
/** Deelpaden met een code erachter: /gedeeld/X, /praatplaat/gedeeld/X, /album/X */
const CODE_PATH_PATTERN = /(\/(?:gedeeld|album)\/)[^\s"'`<>()/?#]+/gi;
const QUERY_PATTERN = /([?#&][\w-]*=)[^\s"'`<>()&#]+/g;
const UUID_PATTERN = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
const TOKEN_PATTERN = /(^|[\s"'`=:([{,])([A-Za-z0-9]+(?:-\d{4})?)(?![\w-])/g;

/**
 * De naam van het scherm, zonder code of id: 'podium', 'gedeeld', 'start'.
 * Een onbekend pad wordt nooit letterlijk overgenomen.
 */
export function getScreenName(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return 'start';

  for (const pattern of [...Object.values(SCREEN_PATHS), ...EXTRA_PATHS]) {
    const patternParts = pattern.split('/').filter(Boolean);
    const matches = patternParts.length === parts.length
      && patternParts.every((part, i) => part.startsWith('$') || part === parts[i]);
    if (matches) {
      return patternParts.filter((part) => !part.startsWith('$')).join('/').replace('.html', '');
    }
  }
  return 'onbekend';
}

/** Lijkt dit losse woord op een klas-, leerling-, bewaar- of deelcode of een geheime sleutel? */
function looksLikeCode(token: string, prefix: string): boolean {
  // Klascode. Na een dubbele punt is het een regelnummer uit de stack trace.
  if (/^\d{4}$/.test(token)) return prefix !== ':';
  // Leerlingcode: ABC-1234 of ABC1234 (oude vorm: AB-1234)
  if (/^[A-Z]{2,3}-?\d{4}$/i.test(token)) return true;
  if (token.includes('-')) return false;
  // Bewaarcode (6) en deelcode (8): hoofdletters, of letters en cijfers door elkaar
  if (token.length === 6 || token.length === 8) {
    if (/^PGRST\d+$/.test(token)) return false; // foutcode van de database
    return /^[A-Z0-9]+$/.test(token) || (/\d/.test(token) && /[a-z]/i.test(token));
  }
  // Geheime sleutel
  return token.length >= 20 && /\d/.test(token);
}

/** Eigen scriptbestanden blijven leesbaar; van elk ander adres blijft alleen de site over. */
function redactUrl(url: string): string {
  const [base] = url.split(/[?#]/);
  if (/^https?:\/\/[^/]+\/(?:assets|src|node_modules)\//i.test(base)) return base;
  // Regel- en kolomnummer (van de stack trace) horen niet bij het adres
  const origin = /^https?:\/\/[^/]+/i.exec(url)?.[0] ?? '';
  return base.length > origin.length + 1 ? `${origin}/[pad]` : base;
}

/** Haalt codes, sleutels en webadressen uit een technische foutmelding. */
export function redactCodes(text: string): string {
  return text
    .replace(URL_PATTERN, redactUrl)
    .replace(CODE_PATH_PATTERN, `$1${CODE_MASK}`)
    .replace(QUERY_PATTERN, `$1${CODE_MASK}`)
    .replace(UUID_PATTERN, '[id]')
    .replace(TOKEN_PATTERN, (match, prefix: string, token: string) =>
      looksLikeCode(token, prefix) ? `${prefix}${CODE_MASK}` : match);
}

/**
 * Voor de formulieren die iedereen kan openen (startscherm, foutscherm):
 * alleen met een bewaarde docent-login de docentversie. Kijkt naar de sleutel
 * die Supabase in localStorage zet; de client zelf laden is hier te zwaar en
 * kan op het foutscherm mislukken.
 */
export function detectFeedbackAudience(): FeedbackAudience {
  try {
    const keys = Object.keys(localStorage);
    return keys.some((key) => /^sb-.+-auth-token$/.test(key)) ? 'teacher' : 'student';
  } catch {
    return 'student';
  }
}
