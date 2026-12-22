/* Mobiele audit — reviewpagina. Opmerkingen worden bewaard in localStorage (deze browser). */
(function () {
  'use strict';
  const { meta, screens } = window.AUDIT;
  const KEY = 'soundscout-mobiel-audit-v1';
  const PRIOS = [['hoog', 'Hoog'], ['middel', 'Middel'], ['laag', 'Laag'], ['prima', 'Prima zo']];
  const FACT_LABEL = {
    gezien: 'Gezien op de foto (handmatig)', zijwaarts: 'Pagina scrolt zijwaarts', 'venster-past-niet': 'Venster past niet in beeld', 'buiten-beeld': 'Knop (deels) buiten beeld',
    'onder-balk': 'Knop onder vaste balk', tikdoel: 'Tikdoel kleiner dan 44px', 'kleine-tekst': 'Tekst kleiner dan 12px',
    overlap: 'Knoppen overlappen', afgekapt: 'Afgekapte tekst', 'vaste-balken': 'Vaste balken ≥ 30% van de hoogte',
  };
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // --- Opslag ---
  let store = { general: '', notes: {} };
  try { store = { general: '', notes: {}, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* leeg */ }
  let saveTimer = null;
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
      $('#saved').textContent = 'Bewaard ' + new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
    } catch {
      $('#saved').textContent = 'Niet bewaard: maak een back-up';
    }
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 300); }
  const note = (id) => (store.notes[id] ??= { text: '', prio: '', vps: [] });
  const hasNote = (id) => { const n = store.notes[id]; return !!n && (!!n.text.trim() || !!n.prio); };

  // --- UI-staat ---
  const state = { flow: '', vps: new Set(meta.vpOrder), onlyIssues: false, onlyNotes: false, q: '' };
  const shortVp = (vp) => meta.vpLabel[vp].split(' ')[0];

  // --- Kop ---
  $('#meta').textContent = `${meta.screens} schermen · ${meta.shots} foto's · 3 formaten · gemaakt ${new Date(meta.generated).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  const flows = [...new Set(screens.map((s) => s.flow))];
  $('#flow-filter').innerHTML += flows.map((f) => `<option>${esc(f)}</option>`).join('');
  $('#vp-toggles').innerHTML = meta.vpOrder.map((vp) => `<button class="chip" aria-pressed="true" data-vp="${vp}">${esc(meta.vpLabel[vp])}</button>`).join('');
  $('#general').value = store.general || '';

  // --- Samenvatting ---
  function renderSummary() {
    const rows = Object.entries(meta.summary)
      .sort((a, b) => (a[1].sev === b[1].sev ? b[1].screens.length - a[1].screens.length : a[1].sev === 'rood' ? -1 : 1))
      .map(([k, v]) => `<tr><td><span class="dot ${v.sev}" style="display:inline-block;margin-right:6px"></span>${esc(FACT_LABEL[k] || k)}</td><td class="num">${v.screens.length}</td>${meta.vpOrder.map((vp) => `<td class="num">${v.byVp[vp] ?? 0}</td>`).join('')}</tr>`).join('');
    const missing = meta.notReached.length
      ? `<div class="missing"><strong>Niet gefotografeerd (${meta.notReached.length}):</strong><ul>${meta.notReached.map((m) => `<li>${esc(m.name)} · ${esc(shortVp(m.vp))}: ${esc(m.note.replace(/^Niet bereikt: /, '').slice(0, 120))}</li>`).join('')}</ul></div>`
      : '<p class="missing">Alle schermen zijn op alle formaten gefotografeerd.</p>';
    $('#summary').innerHTML = `<h3>Gemeten problemen</h3><table><thead><tr><th>Soort</th><th class="num">Schermen</th>${meta.vpOrder.map((vp) => `<th class="num">${esc(shortVp(vp))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>${missing}`;
  }

  // --- Schermen ---
  const visibleScreens = () => screens.filter((s) => {
    if (state.flow && s.flow !== state.flow) return false;
    if (state.onlyNotes && !hasNote(s.id)) return false;
    if (state.onlyIssues && !meta.vpOrder.some((vp) => state.vps.has(vp) && s.views[vp]?.facts.some((f) => f.sev === 'rood' || f.sev === 'oranje'))) return false;
    if (state.q) {
      const hay = `${s.id} ${s.name} ${s.route} ${s.component} ${s.flow}`.toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  });

  const KIND = { venster: 'Zichtbaar scherm', pagina: 'Hele pagina', gescrold: 'Na scrollen' };
  function viewHtml(s, vp) {
    const v = s.views[vp];
    const land = vp.startsWith('liggend') ? ' landscape' : '';
    if (!v) return `<div class="view${land}"><div class="view-label">${esc(meta.vpLabel[vp])}</div><div class="not-reached">Niet in deze run.</div></div>`;
    if (!v.reached) return `<div class="view${land}"><div class="view-label">${esc(meta.vpLabel[vp])}</div><div class="not-reached">${esc(v.note)}</div></div>`;
    const main = v.files.find((f) => f.kind === 'venster') || v.files[0];
    const extras = v.files.filter((f) => f !== main);
    return `<div class="view${land}">
      <div class="view-label"><span>${esc(meta.vpLabel[vp])}</span></div>
      ${main ? `<button class="shot-main" data-img="${esc(main.file)}" data-cap="${esc(`${s.name} · ${meta.vpLabel[vp]} · ${KIND[main.kind]}`)}"><img loading="lazy" src="${esc(main.file)}" alt="${esc(s.name)} op ${esc(meta.vpLabel[vp])}"></button>` : ''}
      ${extras.length ? `<div class="extra">${extras.map((f) => `<button data-img="${esc(f.file)}" data-cap="${esc(`${s.name} · ${meta.vpLabel[vp]} · ${KIND[f.kind]}`)}">${esc(KIND[f.kind])}</button>`).join('')}</div>` : ''}
      <ul class="facts">${v.facts.map((f) => `<li class="${f.sev}"><span class="dot ${f.sev}" aria-hidden="true"></span><span>${esc(f.text)}</span></li>`).join('')}</ul>
    </div>`;
  }

  function screenHtml(s) {
    const n = store.notes[s.id] || { text: '', prio: '', vps: [] };
    const vps = meta.vpOrder.filter((vp) => state.vps.has(vp));
    return `<article class="screen card${hasNote(s.id) ? ' has-note' : ''}" id="s-${esc(s.id)}" data-id="${esc(s.id)}">
      <div class="s-head"><h3>${esc(s.name)}</h3><span class="route">${esc(s.route)}</span>${s.component ? `<span class="comp">${esc(s.component)}</span>` : ''}<span class="s-id">${esc(s.id)}</span></div>
      <div class="views" style="--cols:${vps.length}">${vps.map((vp) => viewHtml(s, vp)).join('')}</div>
      <div class="review">
        <div class="prio" role="group" aria-label="Prioriteit"><span>Prioriteit</span>${PRIOS.map(([k, l]) => `<button class="seg p-${k}" data-prio="${k}" aria-pressed="${n.prio === k}">${l}</button>`).join('')}</div>
        <div class="applies" role="group" aria-label="Geldt voor"><span>Geldt voor</span>${meta.vpOrder.map((vp) => `<button class="seg vp" data-vp="${vp}" aria-pressed="${(n.vps || []).includes(vp)}">${esc(shortVp(vp))}</button>`).join('')}</div>
        <textarea data-note rows="2" placeholder="Dit moet anders, dit moet beter…" aria-label="Opmerking bij ${esc(s.name)}">${esc(n.text)}</textarea>
      </div>
    </article>`;
  }

  function render() {
    const list = visibleScreens();
    let html = '';
    let current = null;
    for (const s of list) {
      if (s.flow !== current) {
        current = s.flow;
        const count = list.filter((x) => x.flow === current).length;
        html += `<div class="flow-head" id="f-${encodeURIComponent(current)}"><h2>${esc(current)}</h2><span>${count} scherm${count === 1 ? '' : 'en'}</span></div>`;
      }
      html += screenHtml(s);
    }
    $('#screens').innerHTML = html || '<p class="empty card">Geen schermen bij dit filter.</p>';
    // Zijbalk
    let side = '';
    let group = null;
    for (const f of flows) {
      const g = f.split(' · ')[0];
      if (g !== group) { group = g; side += `<p class="group">${esc(g)}</p>`; }
      const all = screens.filter((s) => s.flow === f);
      const noted = all.filter((s) => hasNote(s.id)).length;
      side += `<a href="#f-${encodeURIComponent(f)}"><span>${esc(f.split(' · ').slice(1).join(' · ') || f)}</span><span class="n">${noted ? `${noted}/` : ''}${all.length}</span></a>`;
    }
    $('#side').innerHTML = side;
  }

  // --- Interactie ---
  $('#screens').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const card = btn.closest('.screen');
    if (btn.dataset.img) return openLightbox(btn.dataset.img);
    if (!card) return;
    const n = note(card.dataset.id);
    if (btn.dataset.prio) {
      n.prio = n.prio === btn.dataset.prio ? '' : btn.dataset.prio;
      card.querySelectorAll('[data-prio]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.prio === n.prio)));
    } else if (btn.dataset.vp) {
      const set = new Set(n.vps || []);
      set.has(btn.dataset.vp) ? set.delete(btn.dataset.vp) : set.add(btn.dataset.vp);
      n.vps = meta.vpOrder.filter((vp) => set.has(vp));
      btn.setAttribute('aria-pressed', String(set.has(btn.dataset.vp)));
    } else return;
    card.classList.toggle('has-note', hasNote(card.dataset.id));
    save();
  });
  $('#screens').addEventListener('input', (e) => {
    if (!e.target.matches('[data-note]')) return;
    const card = e.target.closest('.screen');
    note(card.dataset.id).text = e.target.value;
    card.classList.toggle('has-note', hasNote(card.dataset.id));
    saveSoon();
  });
  $('#general').addEventListener('input', (e) => { store.general = e.target.value; saveSoon(); });
  $('#flow-filter').addEventListener('change', (e) => { state.flow = e.target.value; render(); });
  $('#only-issues').addEventListener('change', (e) => { state.onlyIssues = e.target.checked; render(); });
  $('#only-notes').addEventListener('change', (e) => { state.onlyNotes = e.target.checked; render(); });
  let searchTimer;
  $('#search').addEventListener('input', (e) => { clearTimeout(searchTimer); searchTimer = setTimeout(() => { state.q = e.target.value.trim().toLowerCase(); render(); }, 200); });
  $('#vp-toggles').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-vp]');
    if (!chip) return;
    const vp = chip.dataset.vp;
    if (state.vps.has(vp) && state.vps.size === 1) return;
    state.vps.has(vp) ? state.vps.delete(vp) : state.vps.add(vp);
    chip.setAttribute('aria-pressed', String(state.vps.has(vp)));
    render();
  });

  // --- Export ---
  const PRIO_LABEL = Object.fromEntries(PRIOS);
  function exportText() {
    const lines = [`# Mobiele audit SoundScout: opmerkingen (${new Date().toLocaleDateString('nl-NL')})`, ''];
    if (store.general.trim()) lines.push('## Algemeen', store.general.trim(), '');
    let count = 0;
    for (const f of flows) {
      const noted = screens.filter((s) => s.flow === f && hasNote(s.id));
      if (!noted.length) continue;
      lines.push(`## ${f}`, '');
      for (const s of noted) {
        const n = store.notes[s.id];
        const tags = [n.prio ? `prioriteit: ${PRIO_LABEL[n.prio]}` : '', n.vps?.length ? `geldt voor: ${n.vps.map(shortVp).join(', ')}` : 'geldt voor: alle formaten'].filter(Boolean).join(' · ');
        lines.push(`### ${s.id} · ${s.name} (${s.route})`, `_${tags}_`);
        if (n.text.trim()) lines.push(n.text.trim());
        lines.push('');
        count += 1;
      }
    }
    if (!count && !store.general.trim()) lines.push('(Nog geen opmerkingen.)');
    return lines.join('\n');
  }
  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }
  function download(name, text, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  $('#copy').addEventListener('click', async () => {
    const text = exportText();
    try { await navigator.clipboard.writeText(text); toast('Gekopieerd. Plak het in het gesprek met Claude.'); }
    catch {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove();
      toast(ok ? 'Gekopieerd. Plak het in het gesprek met Claude.' : 'Kopiëren lukte niet; gebruik Download als tekst.');
    }
  });
  const stamp = () => new Date().toISOString().slice(0, 10);
  $('#download-md').addEventListener('click', () => download(`mobiele-audit-opmerkingen-${stamp()}.md`, exportText(), 'text/markdown'));
  $('#download-json').addEventListener('click', () => download(`mobiele-audit-backup-${stamp()}.json`, JSON.stringify(store, null, 1), 'application/json'));
  $('#import-json').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || typeof data.notes !== 'object') throw new Error('geen back-up');
      store = { general: data.general || '', notes: data.notes };
      $('#general').value = store.general; save(); render(); toast('Back-up teruggezet.');
    } catch { toast('Dit bestand is geen back-up van deze pagina.'); }
    e.target.value = '';
  });
  $('#clear').addEventListener('click', () => {
    if (!confirm('Alle opmerkingen en prioriteiten wissen? Maak eerst een back-up als je twijfelt.')) return;
    store = { general: '', notes: {} }; $('#general').value = ''; save(); render();
  });

  // --- Lightbox ---
  let lbList = [], lbIndex = 0;
  function openLightbox(src) {
    lbList = [...document.querySelectorAll('#screens [data-img]')].map((b) => ({ src: b.dataset.img, cap: b.dataset.cap }));
    lbList = lbList.filter((x, i) => lbList.findIndex((y) => y.src === x.src) === i);
    lbIndex = Math.max(0, lbList.findIndex((x) => x.src === src));
    showLb();
    $('#lightbox').hidden = false;
    $('#lb-close').focus();
  }
  function showLb() { const it = lbList[lbIndex]; if (!it) return; $('#lb-img').src = it.src; $('#lb-img').alt = it.cap; $('#lb-cap').textContent = `${it.cap} (${lbIndex + 1}/${lbList.length})`; }
  const closeLb = () => { $('#lightbox').hidden = true; };
  $('#lb-close').addEventListener('click', closeLb);
  $('#lb-prev').addEventListener('click', () => { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; showLb(); });
  $('#lb-next').addEventListener('click', () => { lbIndex = (lbIndex + 1) % lbList.length; showLb(); });
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLb(); });
  document.addEventListener('keydown', (e) => {
    if ($('#lightbox').hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') $('#lb-prev').click();
    if (e.key === 'ArrowRight') $('#lb-next').click();
  });

  renderSummary();
  render();
})();
