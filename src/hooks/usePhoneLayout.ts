/**
 * usePhoneLayout — dezelfde regel als de CSS-varianten `landscape-phone:` /
 * `portrait-phone:` / `phone:` in index.css, maar dan in JS, voor indelingen die je niet
 * met alleen klassen kunt wisselen (andere componentboom, la i.p.v. venster).
 *
 * - 'landscape': liggende telefoon (liggend, ≤ 540px hoog én ≤ 960px breed)
 * - 'portrait':  elk ander scherm smaller dan 640px (staande telefoon)
 * - null:        tablet of desktop — de bestaande indeling
 */

import { useSyncExternalStore } from 'react';

export type PhoneLayout = 'portrait' | 'landscape' | null;

const LANDSCAPE_QUERY = '(orientation: landscape) and (max-height: 540px) and (max-width: 960px)';
const PORTRAIT_QUERY = '(max-width: 639px)';

function read(): PhoneLayout {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return null;
  if (window.matchMedia(LANDSCAPE_QUERY).matches) return 'landscape';
  if (window.matchMedia(PORTRAIT_QUERY).matches) return 'portrait';
  return null;
}

function subscribe(onChange: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return () => {};
  const queries = [window.matchMedia(LANDSCAPE_QUERY), window.matchMedia(PORTRAIT_QUERY)];
  queries.forEach((q) => q.addEventListener?.('change', onChange));
  window.addEventListener('resize', onChange);
  return () => {
    queries.forEach((q) => q.removeEventListener?.('change', onChange));
    window.removeEventListener('resize', onChange);
  };
}

export function usePhoneLayout(): PhoneLayout {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function isPhoneLayout(): PhoneLayout {
  return read();
}
