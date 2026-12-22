/**
 * Gedeelde hulp voor de mobiele audit: één `shoot()` die fotografeert + meet,
 * en `finish()` die de uitkomst per formaat en flow wegschrijft.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { Page } from '@playwright/test';

// AUDIT_OUT: andere uitvoermap (bv. docs/mobiel-audit/na) zodat de 'voor'-foto's blijven staan.
export const ROOT = resolve(process.cwd(), process.env.AUDIT_OUT ?? 'docs/mobiel-audit');

// AUDIT_VP=groot: desktop + tablet i.p.v. telefoons (controle dat daar niets veranderde).
const GROOT = [
  { id: 'desktop-1280x800', label: 'Desktop 1280×800', width: 1280, height: 800 },
  { id: 'tablet-820x1180', label: 'Tablet staand 820×1180', width: 820, height: 1180 },
] as const;
const PHONES = [
  { id: 'klein-360x740', label: 'Kleine telefoon 360×740', width: 360, height: 740 },
  { id: 'staand-390x844', label: 'Staand 390×844', width: 390, height: 844 },
  { id: 'liggend-844x390', label: 'Liggend 844×390', width: 844, height: 390 },
] as const;
export const VIEWPORTS = process.env.AUDIT_VP === 'groot' ? [...GROOT] : [...PHONES];
export type Viewport = (typeof VIEWPORTS)[number];

const FIRST_RUN_FLAGS = ['onboarding-intro', 'clip-tools-hint', 'map-hint', 'landscape-hint', 'sequencer-hint'];

/** Vaste begintoestand: Nederlands, eenmalige tips al gezien, lege opslag. */
export async function prepare(page: Page, opts: { keepTips?: boolean } = {}): Promise<void> {
  await page.addInitScript(({ flags, keepTips }) => {
    try {
      if (!sessionStorage.getItem('e2e-init')) {
        localStorage.clear();
        sessionStorage.setItem('e2e-init', '1');
      }
      // Dev-vlaggen op productiestand (luisterspiegel staat in productie uit)
      localStorage.setItem('soundscout:dev-flags', JSON.stringify({ sections: false, templates: false, luisterspiegel: false }));
      if (!keepTips) for (const f of flags) localStorage.setItem(`soundscout:first-run:${f}`, 'true');
    } catch { /* geen opslag */ }
  }, { flags: FIRST_RUN_FLAGS, keepTips: !!opts.keepTips });
}

export async function settle(page: Page, extraMs = 350): Promise<void> {
  await page.evaluate(() => document.fonts.ready).catch(() => undefined);
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => undefined);
  await page.waitForTimeout(extraMs);
}

export interface Metrics {
  url: string;
  viewport: { w: number; h: number };
  /** Pixels dat het document breder/hoger is dan het venster. */
  overflowX: number;
  overflowY: number;
  /** Elementen die rechts/links buiten het venster steken (veroorzakers van zijwaarts scrollen). */
  wideElements: string[];
  dialogOpen: boolean;
  /** Dialoog: past hij in het venster? */
  dialog: null | { w: number; h: number; top: number; bottom: number; fits: boolean; scrolls: boolean; cutOff: number };
  interactive: number;
  under44: { label: string; w: number; h: number }[];
  under44Count: number;
  under24Count: number;
  /** Bedienelementen (deels) buiten het venster, niet in een scrollgebied. */
  offscreen: string[];
  overlaps: string[];
  smallText: { text: string; px: number }[];
  smallTextCount: number;
  /** Tekst die wordt afgekapt (ellipsis / overflow hidden). */
  truncated: string[];
  /** Vaste balken (position: fixed/sticky) en hoeveel hoogte ze innemen. */
  fixedBars: { label: string; edge: 'boven' | 'onder'; h: number }[];
  fixedPct: number;
  /** Bedienelementen die (deels) onder een vaste balk liggen. */
  coveredByBar: string[];
  /** Binnen-scrollgebieden die verticaal scrollen (hoogte zichtbaar / totaal). */
  innerScrollers: { label: string; visible: number; total: number }[];
  /** Elementen met een hoogte op basis van 100vh (vallen op iOS achter de adresbalk). */
  vhElements: string[];
}

export async function measure(page: Page): Promise<Metrics> {
  return page.evaluate(() => {
    const vw = window.innerWidth, vh = window.innerHeight;
    const clean = (s: string) => s.trim().replace(/\s+/g, ' ').slice(0, 48);
    const label = (el: Element) => {
      const own = el.getAttribute('aria-label') || el.getAttribute('title') || el.getAttribute('placeholder') || el.textContent || '';
      const tag = el.tagName.toLowerCase();
      const txt = clean(own);
      return txt ? `${txt} <${tag}>` : `<${tag}${el.className && typeof el.className === 'string' ? '.' + el.className.split(/\s+/).slice(0, 2).join('.') : ''}>`;
    };
    const visible = (el: Element) => {
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return false;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) <= 0.05) return false;
      for (let p = el.parentElement; p; p = p.parentElement) {
        const pcs = getComputedStyle(p);
        if (pcs.visibility === 'hidden' || pcs.display === 'none' || Number(pcs.opacity) <= 0.05) return false;
      }
      return true;
    };
    const scrollParent = (el: Element): Element | null => {
      for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (/(auto|scroll)/.test(cs.overflowX + cs.overflowY) && (p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1)) return p;
      }
      return null;
    };
    /** Zichtbaar deel binnen alle afkappende voorouders. */
    const clippedAway = (el: Element) => {
      const r = el.getBoundingClientRect();
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
        const pr = p.getBoundingClientRect();
        if (r.right <= pr.left || r.left >= pr.right || r.bottom <= pr.top || r.top >= pr.bottom) return true;
      }
      return false;
    };

    const dialogs = [...document.querySelectorAll('[role="dialog"], [aria-modal="true"]')].filter(visible);
    const dlgEl = dialogs.length ? dialogs[dialogs.length - 1] : null;
    const scope: ParentNode = dlgEl ?? document;
    const SEL = 'button, a[href], [role="button"], input:not([type="hidden"]), select, textarea, [role="slider"], [role="tab"], [role="switch"], [role="checkbox"], summary';
    const els = [...scope.querySelectorAll(SEL)].filter(visible).filter((el) => !clippedAway(el));
    const rects = els.map((el) => ({ el, r: el.getBoundingClientRect() }));

    // Dialoogpaneel: het grootste niet-schermvullende kind (de achtergrond telt niet)
    let dialog: any = null;
    if (dlgEl) {
      let panel: Element = dlgEl;
      const dr = dlgEl.getBoundingClientRect();
      if (dr.width >= vw - 2 && dr.height >= vh - 2) {
        const kids = [...dlgEl.querySelectorAll('*')].filter(visible).map((k) => ({ k, r: k.getBoundingClientRect(), cs: getComputedStyle(k) }))
          .filter(({ r, cs }) => r.width > 120 && r.height > 80 && (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') && !(r.width >= vw - 2 && r.height >= vh - 2 && cs.position !== 'static' && Number(cs.opacity) < 1));
        const cand = kids.find(({ r }) => !(r.width >= vw - 2 && r.height >= vh - 2)) ?? kids[0];
        if (cand) panel = cand.k;
      }
      const pr = panel.getBoundingClientRect();
      let scrolls = false;
      for (const k of [panel, ...panel.querySelectorAll('*')]) {
        const cs = getComputedStyle(k);
        if (/(auto|scroll)/.test(cs.overflowY) && k.scrollHeight > k.clientHeight + 4) { scrolls = true; break; }
      }
      const cutOff = Math.max(0, Math.round(pr.bottom - vh)) + Math.max(0, Math.round(-pr.top));
      dialog = { w: Math.round(pr.width), h: Math.round(pr.height), top: Math.round(pr.top), bottom: Math.round(pr.bottom), fits: cutOff <= 1, scrolls, cutOff };
    }

    const offscreen = rects
      .filter(({ el, r }) => (r.right > vw + 1 || r.left < -1 || r.bottom > vh + 1 || r.top < -1) && !scrollParent(el) && !(document.documentElement.scrollHeight > vh + 1 && !dlgEl && r.right <= vw + 1 && r.left >= -1))
      .map(({ el }) => label(el));

    // Links midden in lopende tekst vallen buiten de 44px-regel (WCAG 2.5.8, uitzondering 'inline')
    const isInlineTextLink = (el: Element) => el.tagName === 'A' && getComputedStyle(el).display === 'inline' && !!el.parentElement && /^(P|LI|SPAN|SMALL|TD|DD|LABEL)$/.test(el.parentElement.tagName);
    const small = rects.filter(({ el, r }) => Math.min(r.width, r.height) < 43.5 && !isInlineTextLink(el));
    const under44 = small.map(({ el, r }) => ({ label: label(el), w: Math.round(r.width), h: Math.round(r.height) }));

    const overlaps: string[] = [];
    for (let i = 0; i < rects.length && overlaps.length < 12; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
        const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
        const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        if (w <= 0 || h <= 0) continue;
        const smaller = Math.min(a.r.width * a.r.height, b.r.width * b.r.height);
        if ((w * h) / smaller >= 0.25) overlaps.push(`${label(a.el)} × ${label(b.el)}`);
      }
    }

    const smallText: { text: string; px: number }[] = [];
    const truncated: string[] = [];
    let smallTextCount = 0;
    const root: Node = dlgEl ?? document.body;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const seen = new Set<Element>();
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;
      if (!parent || seen.has(parent) || !node.textContent?.trim()) continue;
      if (!visible(parent) || clippedAway(parent)) continue;
      const r = parent.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh + 2000) continue;
      seen.add(parent);
      const cs = getComputedStyle(parent);
      const px = parseFloat(cs.fontSize);
      if (px < 11.95) {
        smallTextCount += 1;
        if (smallText.length < 12) smallText.push({ text: clean(node.textContent), px: Math.round(px * 10) / 10 });
      }
      // Afgekapt: ellipsis/clip op één regel, of line-clamp
      for (let p: Element | null = parent, d = 0; p && d < 3; p = p.parentElement, d++) {
        const pcs = getComputedStyle(p);
        const oneLine = pcs.overflowX !== 'visible' && pcs.whiteSpace === 'nowrap' && p.scrollWidth > p.clientWidth + 1;
        const clamp = pcs.overflowY !== 'visible' && (pcs as any).webkitLineClamp && (pcs as any).webkitLineClamp !== 'none' && p.scrollHeight > p.clientHeight + 1;
        if (oneLine || clamp) { truncated.push(clean(p.textContent || '')); break; }
      }
    }

    // Vaste balken
    const fixedBars: { label: string; edge: 'boven' | 'onder'; h: number; r: DOMRect }[] = [];
    if (!dlgEl) {
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
        if (!visible(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width < vw * 0.6 || r.height < 24 || r.height > vh * 0.6) continue;
        if (cs.position === 'sticky' && !(Math.abs(r.top) < 2 || Math.abs(r.bottom - vh) < 2)) continue;
        const edge = r.top < vh / 2 && r.top <= 2 ? 'boven' : r.bottom >= vh - 2 ? 'onder' : null;
        if (!edge) continue;
        if (fixedBars.some((b) => b.edge === edge && Math.abs(b.h - r.height) < 2)) continue;
        fixedBars.push({ label: label(el).slice(0, 40), edge, h: Math.round(r.height), r });
      }
    }
    const coveredByBar: string[] = [];
    for (const { el, r } of rects) {
      for (const bar of fixedBars) {
        if (bar.r && !(el === (bar as any).el)) {
          const barEl = document.elementFromPoint(Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), Math.min(vh - 1, Math.max(0, r.top + r.height / 2)));
          const inBar = r.top >= bar.r.top - 1 && r.bottom <= bar.r.bottom + 1;
          const cut = Math.min(r.bottom, bar.r.bottom) - Math.max(r.top, bar.r.top);
          if (!inBar && cut > 4 && r.top >= 0 && r.bottom <= vh && barEl && !el.contains(barEl) && !barEl.contains(el)) coveredByBar.push(label(el));
        }
      }
    }

    const innerScrollers: { label: string; visible: number; total: number }[] = [];
    for (const el of (dlgEl ?? document.body).querySelectorAll('*')) {
      const cs = getComputedStyle(el);
      if (!/(auto|scroll)/.test(cs.overflowY)) continue;
      if (el.scrollHeight <= el.clientHeight + 24 || el.clientHeight < 60 || !visible(el)) continue;
      innerScrollers.push({ label: label(el).slice(0, 40), visible: el.clientHeight, total: el.scrollHeight });
    }

    const wideElements: string[] = [];
    const docW = document.documentElement.scrollWidth;
    if (docW > vw + 1) {
      for (const el of document.querySelectorAll('body *')) {
        if (!visible(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.right > vw + 1 && r.width <= vw * 3 && !scrollParent(el) && wideElements.length < 6) wideElements.push(`${label(el).slice(0, 40)} (+${Math.round(r.right - vw)}px)`);
      }
    }

    // 100vh-hoogtes: element is precies venster-hoog maar niet via dvh (benadering: min-height/height in px == vh en stylesheet noemt 100vh)
    const vhElements: string[] = [];
    try {
      const vhSelectors: string[] = [];
      for (const sheet of document.styleSheets) {
        let rules: CSSRuleList;
        try { rules = sheet.cssRules; } catch { continue; }
        const walk = (list: CSSRuleList) => {
          for (const rule of list) {
            const anyRule = rule as any;
            if (anyRule.cssRules) walk(anyRule.cssRules);
            if (anyRule.style && anyRule.selectorText) {
              const h = `${anyRule.style.height} ${anyRule.style.minHeight} ${anyRule.style.maxHeight}`;
              if (/\b100vh\b/.test(h) && !/dvh|svh/.test(h)) vhSelectors.push(anyRule.selectorText);
            }
          }
        };
        walk(rules);
      }
      for (const sel of [...new Set(vhSelectors)].slice(0, 40)) {
        try {
          const hit = [...document.querySelectorAll(sel)].find(visible);
          if (hit) vhElements.push(sel.slice(0, 50));
        } catch { /* ongeldige selector */ }
      }
    } catch { /* geen toegang */ }

    const uniq = <T,>(a: T[]) => [...new Set(a)];
    const fixedTotal = fixedBars.reduce((s, b) => s + b.h, 0);
    return {
      url: location.pathname + location.search,
      viewport: { w: vw, h: vh },
      overflowX: Math.max(0, document.documentElement.scrollWidth - vw),
      overflowY: Math.max(0, document.documentElement.scrollHeight - vh),
      wideElements,
      dialogOpen: !!dlgEl,
      dialog,
      interactive: els.length,
      under44: under44.slice(0, 14),
      under44Count: under44.length,
      under24Count: small.filter(({ r }) => Math.min(r.width, r.height) < 24).length,
      offscreen: uniq(offscreen).slice(0, 12),
      overlaps: uniq(overlaps).slice(0, 12),
      smallText,
      smallTextCount,
      truncated: uniq(truncated).filter(Boolean).slice(0, 10),
      fixedBars: fixedBars.map(({ label, edge, h }) => ({ label, edge, h })),
      fixedPct: Math.round((fixedTotal / vh) * 100),
      coveredByBar: uniq(coveredByBar).slice(0, 8),
      innerScrollers: innerScrollers.slice(0, 6),
      vhElements: uniq(vhElements).slice(0, 6),
    };
  });
}

export interface Shot {
  id: string;
  flow: string;
  name: string;
  /** Route of hoe je er komt */
  route: string;
  component?: string;
  viewport: string;
  reached: boolean;
  note?: string;
  files: { kind: 'venster' | 'pagina' | 'gescrold'; file: string; w: number; h: number }[];
  metrics?: Metrics;
}

export interface ShotInfo { id: string; name: string; route?: string; component?: string; note?: string }

export class Audit {
  shots: Shot[] = [];
  constructor(public page: Page, public vp: Viewport, public flow: string, public fileKey: string) {
    page.setDefaultTimeout(12_000);
  }

  /** Fotografeer + meet het huidige scherm. */
  async shoot(info: ShotInfo, opts: { settleMs?: number } = {}): Promise<void> {
    const { page, vp } = this;
    await settle(page, opts.settleMs ?? 350);
    const metrics = await measure(page);
    const base = `shots/${vp.id}/${info.id}`;
    const files: Shot['files'] = [];
    mkdirSync(resolve(ROOT, `shots/${vp.id}`), { recursive: true });
    const jpg = { type: 'jpeg' as const, quality: 78, animations: 'disabled' as const, caret: 'hide' as const };
    await page.screenshot({ path: resolve(ROOT, `${base}.jpg`), ...jpg });
    files.push({ kind: 'venster', file: `${base}.jpg`, w: vp.width, h: vp.height });
    if (!metrics.dialogOpen && metrics.overflowY > 24) {
      const fullH = vp.height + metrics.overflowY;
      await page.screenshot({ path: resolve(ROOT, `${base}--pagina.jpg`), fullPage: true, ...jpg });
      files.push({ kind: 'pagina', file: `${base}--pagina.jpg`, w: vp.width, h: fullH });
    } else {
      // Binnen-scrollgebied (app-schermen zijn venster-hoog): scrol het grootste gebied naar onderen
      const scrolled = await page.evaluate(() => {
        const dlg = [...document.querySelectorAll('[role="dialog"], [aria-modal="true"]')].pop();
        let best: Element | null = null, bestArea = 0;
        for (const el of (dlg ?? document.body).querySelectorAll('*')) {
          const cs = getComputedStyle(el);
          if (!/(auto|scroll)/.test(cs.overflowY)) continue;
          if (el.scrollHeight <= el.clientHeight + 40 || el.clientHeight < 80) continue;
          const r = el.getBoundingClientRect();
          if (r.width < window.innerWidth * 0.5) continue;
          const area = r.width * r.height;
          if (area > bestArea) { best = el; bestArea = area; }
        }
        if (!best) return false;
        (best as any).__auditTop = best.scrollTop;
        best.setAttribute('data-audit-scrolled', '1');
        best.scrollTop = best.scrollHeight;
        return true;
      });
      if (scrolled) {
        await page.waitForTimeout(200);
        await page.screenshot({ path: resolve(ROOT, `${base}--gescrold.jpg`), ...jpg });
        files.push({ kind: 'gescrold', file: `${base}--gescrold.jpg`, w: vp.width, h: vp.height });
        await page.evaluate(() => {
          const el = document.querySelector('[data-audit-scrolled]') as any;
          if (el) { el.scrollTop = el.__auditTop ?? 0; el.removeAttribute('data-audit-scrolled'); }
        });
        await page.waitForTimeout(100);
      }
    }
    this.shots.push({
      id: info.id, flow: this.flow, name: info.name, route: info.route ?? metrics.url, component: info.component,
      viewport: vp.id, reached: true, note: info.note, files, metrics,
    });
  }

  /** Voer een stap uit en fotografeer; lukt het niet, dan wordt dat eerlijk genoteerd. */
  async step(info: ShotInfo, action: (p: Page) => Promise<void>, opts: { settleMs?: number } = {}): Promise<boolean> {
    try {
      await action(this.page);
      await this.shoot(info, opts);
      return true;
    } catch (err) {
      this.shots.push({
        id: info.id, flow: this.flow, name: info.name, route: info.route ?? '', component: info.component,
        viewport: this.vp.id, reached: false, files: [],
        note: `Niet bereikt: ${String(err).split('\n')[0].slice(0, 220)}`,
      });
      return false;
    }
  }

  finish(): void {
    const path = resolve(ROOT, `data/${this.fileKey}--${this.vp.id}.json`);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, `${JSON.stringify({ flow: this.flow, viewport: this.vp, shots: this.shots }, null, 1)}\n`);
  }
}

/** Sluit een open dialoog (Escape) en wacht tot hij weg is. */
export async function closeDialog(page: Page): Promise<void> {
  await page.keyboard.press('Escape');
  await page.waitForTimeout(350);
}

/** Sluit popovers die niet op Escape reageren: Escape + tik op de paginakop. */
export async function dismiss(page: Page): Promise<void> {
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  const vp = page.viewportSize();
  await page.mouse.click(Math.round((vp?.width ?? 390) / 2), 8);
  await page.waitForTimeout(300);
}
