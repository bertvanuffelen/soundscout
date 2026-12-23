/**
 * De link uit de bevestigingsmail (docentaccount). Puur: adres erin, wat het
 * is eruit. Gebruikt door legacyEntry.ts (waarheen?) en AuthContext (wat tonen?).
 *
 * Drie vormen, die alle drie moeten blijven werken:
 *  1. Nieuwe mailtekst: `…#token_hash=<hash>&type=email`. De link logt nog
 *     niet in: dat doet pas de knop op ons eigen scherm. Zo kan een mailscanner
 *     die links vooraf opent de link niet opmaken.
 *  2. Oude mailtekst: Supabase bevestigt zelf en stuurt door met
 *     `#access_token=…&type=signup`. De docent is dan meteen ingelogd.
 *  3. Oude mailtekst, link verlopen of al gebruikt: `#error_code=otp_expired`.
 *     Een verlopen reset-link heeft dezelfde fout, maar altijd met
 *     `?screen=reset-password` erbij (zie resetPassword in lib/auth.ts).
 */

/** Waarde van `?screen=` in de link die de app aan Supabase meegeeft */
export const CONFIRM_EMAIL_SCREEN = 'confirm-email';

export type EmailConfirmation =
  | { kind: 'button'; tokenHash: string }
  | { kind: 'signedIn' }
  | { kind: 'expired' };

export function readEmailConfirmation(screen: string | null | undefined, hash: string): EmailConfirmation | null {
  if (screen === 'reset-password') return null;
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const type = params.get('type');
  if (type === 'recovery') return null;

  const tokenHash = params.get('token_hash');
  if (tokenHash && (type === 'email' || type === 'signup')) return { kind: 'button', tokenHash };
  if (params.get('access_token') && (type === 'signup' || screen === CONFIRM_EMAIL_SCREEN)) return { kind: 'signedIn' };
  if (params.get('error_code') === 'otp_expired') return { kind: 'expired' };
  // Onze eigen link, maar zonder bruikbaar token (half gekopieerd): zelfde uitleg
  if (screen === CONFIRM_EMAIL_SCREEN) return { kind: 'expired' };
  return null;
}
