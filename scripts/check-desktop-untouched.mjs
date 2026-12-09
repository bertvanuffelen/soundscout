#!/usr/bin/env node
/**
 * Bewaker: de telefoonindeling mag de gewone app (desktop/tablet) niet wijzigen.
 *
 * Regel voor elk bestand dat al op de basis (standaard origin/main) bestond:
 *   1. regels TOEVOEGEN mag;
 *   2. een bestaande regel mag alleen veranderen doordat er klassen met een
 *      telefoon-variant bij komen (phone: / portrait-phone: / landscape-phone:).
 *      Die klassen doen buiten de telefoon-mediaquery niets;
 *   2b. er komen geen nieuwe `short:`-klassen bij: `short:` heeft geen
 *      breedtegrens en raakt dus ook een laag desktopvenster;
 *   3. al het andere (regel weg, regel anders) is een overtreding, tenzij het
 *      bestand met reden en maximum in scripts/desktop-allowlist.json staat.
 *
 * Gebruik: node scripts/check-desktop-untouched.mjs [basis-ref] [kop-ref]
 * Zonder kop-ref wordt de werkmap vergeleken. Exit 1 bij overtredingen.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

const base = process.argv[2] ?? 'origin/main';
const head = process.argv[3];
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 });
const range = head ? [base, head] : [base];

const allowFile = new URL('./desktop-allowlist.json', import.meta.url);
const allow = existsSync(allowFile) ? JSON.parse(readFileSync(allowFile, 'utf8')) : {};

const PHONE_TOKEN = /(?:^|(?<=[\s'"`]))(?:phone|portrait-phone|landscape-phone):[^\s'"`]+/g;
const norm = (line) => line.replace(PHONE_TOKEN, '').replace(/\s+/g, ' ').replace(/\s+(['"`])/g, '$1').trim();

const files = git('diff', '--name-only', '--diff-filter=M', ...range, '--', 'src')
  .split('\n').filter(Boolean)
  .filter((f) => !/__tests__|\.test\.|\/i18n\/locales\//.test(f));

let bad = 0;
const report = [];
for (const file of files) {
  const diff = git('diff', '-U0', ...range, '--', file).split('\n');
  const violations = [];
  let removed = [], added = [];
  const flush = () => {
    const pool = added.map(norm);
    for (const line of removed) {
      if (line.trim() === '') continue;
      const i = pool.indexOf(norm(line));
      if (i === -1) violations.push(line.trim()); else pool.splice(i, 1);
    }
    removed = []; added = [];
  };
  for (const l of diff) {
    if (l.startsWith('@@')) flush();
    else if (l.startsWith('---') || l.startsWith('+++')) continue;
    else if (l.startsWith('-')) removed.push(l.slice(1));
    else if (l.startsWith('+')) added.push(l.slice(1));
  }
  flush();
  const SHORT = /(?<![\w-])short:/g;
  const count = (ref) => { try { return (ref ? git('show', `${ref}:${file}`) : readFileSync(file, 'utf8')).match(SHORT)?.length ?? 0; } catch { return 0; } };
  const extraShort = count(head) - count(base);
  for (let i = 0; i < extraShort; i++) violations.push('nieuwe short:-klasse (gebruik landscape-phone:)');
  const max = allow[file]?.max ?? 0;
  if (violations.length > max) { bad++; report.push({ file, n: violations.length, max, sample: violations.slice(0, 3) }); }
}

// Nieuwe bestanden: geen short:-klassen (zelfde reden als 2b).
const added = [
  ...git('diff', '--name-only', '--diff-filter=A', ...range, '--', 'src').split('\n'),
  ...(head ? [] : git('ls-files', '--others', '--exclude-standard', 'src').split('\n')),
].filter((f) => /\.(tsx?|css)$/.test(f));
for (const file of added) {
  const text = head ? git('show', `${head}:${file}`) : readFileSync(file, 'utf8');
  const n = text.match(/(?<![\w-])short:(?=[^\s'"`])/g)?.length ?? 0;
  if (n) { bad++; report.push({ file, n, max: 0, sample: ['nieuwe short:-klasse (gebruik landscape-phone:)'] }); }
}

report.sort((a, b) => b.n - a.n);
for (const r of report) {
  console.log(`✗ ${r.file}: ${r.n} gewijzigde/verwijderde regels${r.max ? ` (toegestaan ${r.max})` : ''}`);
  for (const s of r.sample) console.log(`    - ${s.slice(0, 110)}`);
}
console.log(`\n${files.length} bestaande bestanden gecontroleerd tegen ${base}: ${files.length - bad} in orde, ${bad} met overtredingen.`);
process.exit(bad ? 1 : 0);
