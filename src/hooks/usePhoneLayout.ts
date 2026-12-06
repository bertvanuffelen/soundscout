/**
 * usePhoneLayout — dezelfde regel als de CSS-varianten `short:` / `phone:` /
 * `portrait-phone:` in index.css, maar dan in JS, voor indelingen die je niet
 * met alleen klassen kunt wisselen (andere componentboom, la i.p.v. venster).
 *
 * - 'landscape': liggende telefoon (liggend én ≤ 540px hoog)
 * - 'portrait':  staande telefoon (< 640px breed, staand)
 * - null:        tablet of desktop — de bestaande indeling
 */

import { useSyncExternalStore } from 'react';

export type PhoneLayout = 'portrait' | 'landscape' | null;

const LANDSCAPE_QUERY = '(orientation: landscape) and (max-height: 540px)';
const PORTRAIT_QUERY = '(max-width: 639px) and (orientation: portrait)';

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
