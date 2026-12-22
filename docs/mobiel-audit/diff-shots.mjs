// node diff.mjs <voorDir> <naDir> : vergelijkt jpg's per formaat in de browser
import { chromium } from '@playwright/test';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const [voor, na] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage();
const rows = [];
for (const vp of readdirSync(join(voor, 'shots'))) {
  for (const f of readdirSync(join(voor, 'shots', vp)).filter((f) => f.endsWith('.jpg') && !f.includes('--'))) {
    const a = join(voor, 'shots', vp, f), c = join(na, 'shots', vp, f);
    if (!existsSync(c)) { rows.push([vp, f, 'ontbreekt-na']); continue; }
    const r = await p.evaluate(async ([x, y]) => {
      const load = (s) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = 'data:image/jpeg;base64,' + s; });
      const [i1, i2] = await Promise.all([load(x), load(y)]);
      if (i1.width !== i2.width || i1.height !== i2.height) return `maat ${i1.width}x${i1.height} vs ${i2.width}x${i2.height}`;
      const cv = (i) => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data; };
      const d1 = cv(i1), d2 = cv(i2); let n = 0;
      for (let k = 0; k < d1.length; k += 4) if (Math.abs(d1[k] - d2[k]) + Math.abs(d1[k + 1] - d2[k + 1]) + Math.abs(d1[k + 2] - d2[k + 2]) > 60) n++;
      return (100 * n / (d1.length / 4)).toFixed(2);
    }, [readFileSync(a).toString('base64'), readFileSync(c).toString('base64')]);
    rows.push([vp, f, r]);
  }
}
await b.close();
for (const r of rows) console.log(r.join('\t'));
