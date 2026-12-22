#!/usr/bin/env node
// Voeg i18n-sleutels toe zonder hele bestanden te herschrijven met de hand.
// Gebruik: node scripts/i18n-merge.mjs '<json nl>' '<json en>'
// Elk argument is een genest object dat diep wordt samengevoegd in nl.json / en.json.
import { readFileSync, writeFileSync } from 'node:fs';
const merge = (a, b) => { for (const [k, v] of Object.entries(b)) { a[k] = v && typeof v === 'object' && !Array.isArray(v) ? merge(a[k] ?? {}, v) : v; } return a; };
for (const [lang, arg] of [['nl', process.argv[2]], ['en', process.argv[3]]]) {
  if (!arg) continue;
  const file = new URL(`../src/i18n/locales/${lang}.json`, import.meta.url);
  const data = JSON.parse(readFileSync(file, 'utf8'));
  writeFileSync(file, JSON.stringify(merge(data, JSON.parse(arg)), null, 2) + '\n');
}
