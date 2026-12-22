// Bouwt de reviewpagina-gegevens uit data/*.json:  node docs/mobiel-audit/build-review.mjs
// Schrijft assets/audit-data.js (window.AUDIT) en samenvatting.json.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const VP_ORDER = ['klein-360x740', 'staand-390x844', 'liggend-844x390'];
const VP_LABEL = { 'klein-360x740': 'Klein 360×740', 'staand-390x844': 'Staand 390×844', 'liggend-844x390': 'Liggend 844×390' };
const FLOW_ORDER = [
  'Bezoeker', 'Leerling · start', 'Leerling · kaart, locatie en studio', 'Leerling · podium (zonder klas)', 'Leerling · thema Sinterklaas',
  'Leerling · klascode: vrije opdracht en podium', 'Leerling · klascode: praatplaat', 'Leerling · klascode: storyboard', 'Leerling · klascode: template',
  'Presenteren · presentatiescherm', 'Presenteren · gedeelde links',
];

/** Meetwaarden → feitenlijst (ernst: 'rood' = kapot/onbereikbaar, 'oranje' = richtlijn geschonden, 'grijs' = ter info). */
function facts(m) {
  const out = [];
  const add = (sev, key, text) => out.push({ sev, key, text });
  if (m.overflowX > 0) add('rood', 'zijwaarts', `Pagina scrolt zijwaarts: ${m.overflowX}px te breed${m.wideElements?.length ? ` (o.a. ${m.wideElements.slice(0, 2).join(', ')})` : ''}`);
  if (m.dialog && !m.dialog.fits) add('rood', 'venster-past-niet', `Venster past niet in beeld: ${m.dialog.cutOff}px valt buiten het scherm (venster ${m.dialog.w}×${m.dialog.h})`);
  if (m.offscreen?.length) add('rood', 'buiten-beeld', `${m.offscreen.length} bedienelement(en) (deels) buiten beeld: ${m.offscreen.slice(0, 4).join('; ')}`);
  if (m.coveredByBar?.length) add('rood', 'onder-balk', `Bedienelement(en) onder een vaste balk: ${m.coveredByBar.slice(0, 3).join('; ')}`);
  if (m.under44Count > 0) {
    const ex = m.under44.slice(0, 4).map((u) => `${u.label.replace(/ <[^>]+>$/, '')} (${u.w}×${u.h})`).join('; ');
    add('oranje', 'tikdoel', `${m.under44Count} tikdoel(en) kleiner dan 44px${m.under24Count ? `, waarvan ${m.under24Count} kleiner dan 24px` : ''}: ${ex}`);
  }
  if (m.smallTextCount > 0) {
    const min = Math.min(...m.smallText.map((t) => t.px));
    add('oranje', 'kleine-tekst', `${m.smallTextCount} tekstelement(en) kleiner dan 12px (kleinste ${min}px), bv. "${m.smallText.slice(0, 2).map((t) => t.text).join('", "')}"`);
  }
  if (m.overlaps?.length) add('oranje', 'overlap', `Overlappende bedienelementen: ${m.overlaps.slice(0, 3).join('; ')}`);
  if (m.truncated?.length) add('oranje', 'afgekapt', `Afgekapte tekst: "${m.truncated.slice(0, 3).join('", "')}"`);
  if (m.fixedPct >= 30) add('oranje', 'vaste-balken', `Vaste balken nemen ${m.fixedPct}% van de schermhoogte in (${m.fixedBars.map((b) => `${b.edge} ${b.h}px`).join(', ')})`);
  if (m.dialog?.scrolls) add('grijs', 'venster-scrolt', `Venster scrolt binnenin (${m.dialog.h}px hoog)`);
  if (m.innerScrollers?.length && !m.dialog) add('grijs', 'binnen-scroll', `Scrollgebied binnen de pagina: ${m.innerScrollers.slice(0, 2).map((s) => `${s.label.replace(/ <[^>]+>$/, '')} (${s.visible} van ${s.total}px zichtbaar)`).join('; ')}`);
  if (m.vhElements?.length) add('grijs', '100vh', `Hoogte op 100vh (kan op telefoons achter de adresbalk vallen): ${m.vhElements.slice(0, 3).join(', ')}`);
  if (m.overflowY > 0 && !m.dialog) add('grijs', 'lang', `Pagina is ${(1 + m.overflowY / m.viewport.h).toFixed(1)}× de schermhoogte`);
  if (out.filter((f) => f.sev !== 'grijs').length === 0) out.unshift({ sev: 'groen', key: 'ok', text: 'Geen gemeten problemen' });
  return out;
}

const files = readdirSync(resolve(ROOT, 'data')).filter((f) => f.endsWith('.json'));
const screens = new Map();
for (const f of files) {
  const d = JSON.parse(readFileSync(resolve(ROOT, 'data', f), 'utf8'));
  for (const s of d.shots) {
    const key = s.id;
    if (!screens.has(key)) screens.set(key, { id: s.id, flow: s.flow, name: s.name, route: s.route, component: s.component ?? '', views: {} });
    const sc = screens.get(key);
    if (s.reached && s.route && !sc.route) sc.route = s.route;
    sc.views[s.viewport] = {
      reached: s.reached,
      note: s.note ?? '',
      url: s.metrics?.url ?? '',
      files: s.files.filter((x) => existsSync(resolve(ROOT, x.file))),
      facts: s.metrics ? facts(s.metrics) : [],
    };
  }
}

// Handmatige bevindingen uit het bekijken van de foto's (bevindingen.json):
// { "<scherm-id>": [{ "vps": ["liggend"], "sev": "rood"|"oranje"|"grijs", "text": "..." }] }
// vps bevat een deel van de formaatnaam (klein/staand/liggend); leeg = alle formaten.
const manualPath = resolve(ROOT, 'bevindingen.json');
if (existsSync(manualPath)) {
  const manual = JSON.parse(readFileSync(manualPath, 'utf8'));
  for (const [id, items] of Object.entries(manual)) {
    if (id.startsWith('_')) continue;
    const sc = screens.get(id);
    if (!sc) { console.warn(`bevindingen.json: onbekend scherm ${id}`); continue; }
    for (const it of items) {
      for (const [vp, v] of Object.entries(sc.views)) {
        if (it.vps?.length && !it.vps.some((p) => vp.startsWith(p))) continue;
        v.facts.unshift({ key: 'gezien', sev: it.sev, text: `Gezien: ${it.text}` });
      }
    }
  }
}

const flowRank = (f) => { const i = FLOW_ORDER.indexOf(f); return i === -1 ? (f.startsWith('Docent') ? 50 : 90) : i; };
const list = [...screens.values()].sort((a, b) => flowRank(a.flow) - flowRank(b.flow) || a.flow.localeCompare(b.flow) || a.id.localeCompare(b.id, 'nl', { numeric: true }));

// Samenvatting: per probleemsoort hoeveel schermen (per formaat)
const summary = {};
const notReached = [];
for (const s of list) {
  for (const vp of VP_ORDER) {
    const v = s.views[vp];
    if (!v) continue;
    if (!v.reached) { notReached.push({ id: s.id, name: s.name, vp, note: v.note }); continue; }
    for (const f of v.facts) {
      if (f.sev === 'groen' || f.sev === 'grijs') continue;
      summary[f.key] ??= { sev: f.sev, total: 0, byVp: {}, screens: [] };
      summary[f.key].total += 1;
      summary[f.key].byVp[vp] = (summary[f.key].byVp[vp] ?? 0) + 1;
      if (!summary[f.key].screens.includes(s.id)) summary[f.key].screens.push(s.id);
    }
  }
}
const reachedCount = list.filter((s) => Object.values(s.views).some((v) => v.reached)).length;
const shotCount = list.reduce((n, s) => n + Object.values(s.views).reduce((m, v) => m + v.files.length, 0), 0);
const meta = { generated: new Date().toISOString(), screens: list.length, reached: reachedCount, shots: shotCount, vpOrder: VP_ORDER, vpLabel: VP_LABEL, summary, notReached };
writeFileSync(resolve(ROOT, 'assets/audit-data.js'), `window.AUDIT = ${JSON.stringify({ meta, screens: list })};\n`);
writeFileSync(resolve(ROOT, 'samenvatting.json'), `${JSON.stringify(meta, null, 1)}\n`);
console.log(`${list.length} schermen, ${reachedCount} bereikt, ${shotCount} foto's, ${notReached.length} niet bereikt (scherm×formaat)`);
for (const [k, v] of Object.entries(summary).sort((a, b) => (a[1].sev === b[1].sev ? b[1].total - a[1].total : a[1].sev === 'rood' ? -1 : 1))) {
  console.log(`  ${v.sev.padEnd(6)} ${k.padEnd(18)} ${String(v.screens.length).padStart(3)} schermen  ${VP_ORDER.map((vp) => `${vp.split('-')[0]}:${v.byVp[vp] ?? 0}`).join(' ')}`);
}
