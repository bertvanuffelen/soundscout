// Contactvel voor controle: node sheet.mjs <uit.jpg> <kolombreedte> <bestand...>
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { basename, resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
const [out, colW, ...files] = process.argv.slice(2);
const html = `<body style="margin:0;background:#888;font:11px sans-serif"><div style="display:flex;flex-wrap:wrap;gap:6px;padding:6px;align-items:flex-start">${files.map((f) => `<figure style="margin:0;width:${colW}px"><figcaption style="background:#000;color:#fff;padding:2px;overflow:hidden;white-space:nowrap">${basename(f).replace('.jpg', '')}</figcaption><img src="${pathToFileURL(resolve(f))}" style="width:100%;display:block;max-height:${process.env.MAXH || 700}px;object-fit:cover;object-position:top"></figure>`).join('')}</div></body>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: Number(process.env.W || 1600), height: 800 } });
writeFileSync(out + '.html', html);
await p.goto(pathToFileURL(resolve(out + '.html')).href, { waitUntil: 'load' });
await p.screenshot({ path: out, fullPage: true, type: 'jpeg', quality: 70 });
await b.close();
