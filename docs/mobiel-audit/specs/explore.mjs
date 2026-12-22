// Verkenner: node docs/mobiel-audit/specs/explore.mjs '<js die (page, h) gebruikt>'  → dump knoppen + foto in scratch
import { chromium } from '@playwright/test';
const OUT = process.env.OUT || '/private/tmp/claude-501/s/516487424024/scratchpad/x';
const [w, h] = (process.env.VP || '390x844').split('x').map(Number);
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'nl-NL', baseURL: `http://localhost:${process.env.AUDIT_PORT || 5197}` });
const page = await ctx.newPage();
await page.addInitScript(() => { for (const f of ['onboarding-intro','clip-tools-hint','map-hint','landscape-hint','sequencer-hint']) localStorage.setItem(`soundscout:first-run:${f}`, 'true'); });
page.on('console', (m) => { if (['error','warning'].includes(m.type())) console.log('CONSOLE', m.type(), m.text().slice(0, 300)); });
page.on('pageerror', (e) => console.log('PAGEERROR', String(e).slice(0, 200)));
let n = 0;
const helpers = {
  dump: async (tag = '') => {
    await page.waitForTimeout(500);
    const info = await page.evaluate(() => {
      const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 1 && r.height > 1 && cs.visibility !== 'hidden' && r.bottom > 0 && r.top < innerHeight; };
      const dlg = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')].filter(vis).pop();
      const scope = dlg || document;
      const names = [...scope.querySelectorAll('button,a[href],[role="button"],input,select,textarea,[role="tab"]')].filter(vis).map((el) => `${el.tagName.toLowerCase()}:${(el.getAttribute('aria-label') || el.getAttribute('title') || el.getAttribute('placeholder') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 45)}`);
      const heads = [...scope.querySelectorAll('h1,h2,h3')].filter(vis).map((el) => el.textContent.trim().slice(0, 50));
      return { url: location.pathname + location.search, dialog: !!dlg, heads, names };
    });
    n += 1;
    const file = `${OUT}/${String(n).padStart(2, '0')}${tag ? '-' + tag : ''}.jpg`;
    await page.screenshot({ path: file, type: 'jpeg', quality: 60 });
    console.log(`--- ${tag} ${info.url} dialog=${info.dialog}\nH: ${info.heads.join(' | ')}\nB: ${info.names.join(' | ')}\n=> ${file}`);
  },
  mock: async (fixtures = {}) => page.route(/\/__e2e-supabase\//, async (route) => {
    const fn = route.request().url().match(/\/rpc\/([a-z_0-9]+)/)?.[1] ?? '';
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(fn in fixtures ? fixtures[fn] : []) });
  }),
  btn: (name) => page.getByRole('button', { name }),
};
try {
  const fn = new Function('page', 'h', `return (async () => { ${process.argv[2]} })()`);
  await fn(page, helpers);
} catch (e) { console.log('FOUT', String(e).split('\n').slice(0, 4).join(' / ')); await helpers.dump('fout'); }
await browser.close();
