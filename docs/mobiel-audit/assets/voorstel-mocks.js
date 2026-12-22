/* Schetsen voor het mobiele indelingsvoorstel. Alles op ware grootte:
   staand 390x844, liggend 844x390. Geen app-code; alleen tekeningen in HTML. */
(function () {
  const PUB = '../../public/images/';
  const IMG = {
    boer: PUB + 'themes/basis/boerderij.jpg',
    kaart: PUB + 'themes/basis/plattegrond.jpg',
    konings: PUB + 'praatplaten/koningsdag.jpg',
    spring: PUB + 'storyboards/verspringen/verspringen-1.jpg',
  };
  const C = { lach: '#fbbf24', geit: '#9ca3af', hond: '#fb923c', kip: '#f87171', drone: '#38bdf8', skate: '#facc15' };

  const PATHS = {
    play: '<path d="M7 4l13 8-13 8z"/>',
    back: '<path d="M19 20L9 12l10-8z"/><path d="M5 4v16"/>',
    repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
    left: '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14"/><path d="M15 6v14"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    wand: '<path d="M4 20L16 8"/><path d="M15 4v3M13.5 5.5h3M19 9v3M17.5 10.5h3"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>',
    volume: '<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/>',
    max: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    undo: '<path d="M3 7v6h6"/><path d="M3 13a9 9 0 1 0 3-7"/>',
    redo: '<path d="M21 7v6h-6"/><path d="M21 13a9 9 0 1 1-3-7"/>',
    more: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.200 9.500l6.100-.9z"/>',
    rotate: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M2 9a10 10 0 0 1 3-5M22 15a10 10 0 0 1-3 5"/>',
    hand: '<path d="M5 12h14M13 6l6 6-6 6M11 6l-6 6 6 6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    chevL: '<path d="M15 6l-6 6 6 6"/>',
    chevU: '<path d="M6 15l6-6 6 6"/>',
    pencil: '<path d="M4 20l4-1L20 7l-3-3L5 16z"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
  };
  const ic = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${PATHS[n]}</svg>`;
  const pos = (x, y, w, h) => `left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ''}${h != null ? `height:${h}px;` : ''}`;
  const img = (src, x, y, w, h, extra = '') => `<div class="img" style="${pos(x, y, w, h)}background-image:url('${src}');${extra}"></div>`;
  const btn = (x, y, html, cls = '', w) => `<div class="b ${cls}" style="${pos(x, y, w)}">${html}</div>`;
  const pill = (x, y, html, cls = '') => `<div class="pill ${cls}" style="${pos(x, y)}">${html}</div>`;
  const txt = (x, y, html, cls = '', w) => `<div class="t ${cls}" style="${pos(x, y, w)}">${html}</div>`;
  const box = (cls, x, y, w, h, inner = '', extra = '') => `<div class="${cls}" style="${pos(x, y, w, h)}${extra}">${inner}</div>`;
  const n = (x, y, k) => `<div class="n" style="${pos(x, y)}">${k}</div>`;
  const hot = (x, y, c) => `<div class="hot" style="${pos(x, y)}--c:${c}"></div>`;
  const pin = (x, y) => `<div class="pin" style="${pos(x, y)}">${ic('pin')}</div>`;
  const slot = (x, y, s, name, c, dark) => `<div class="slot ${name ? 'full' : ''} ${dark && !name ? 'onDark' : ''}" style="${pos(x, y, s, s)}${c ? `--c:${c};` : ''}">${name ? `${ic('music')}<span>${name}</span>` : ''}</div>`;
  const chipS = (x, y, name, c, cls = '', w) => `<div class="chipS ${cls}" style="${pos(x, y, w)}--c:${c}"><i></i>${name}${ic('play')}</div>`;
  const mk = (x, y, w, html) => `<div class="mk" style="${pos(x, y, w)}">${html}</div>`;
  const clip = (x, y, w, h, c, label, sel) => `<div class="clip ${sel ? 'sel' : ''}" style="${pos(x, y, w, h)}--c:${c}">${label}</div>`;
  const grid = (x, y, w, h, rowH, beatW, inner = '') => `<div class="grid" style="${pos(x, y, w, h)}background-size:100% ${rowH}px, ${beatW * 4}px 100%, ${beatW}px 100%;">${inner}</div>`;
  const ruler = (x, y, w, h, beatW) => {
    let s = '';
    for (let i = 0; i * beatW * 4 < w; i++) s += `<span style="left:${i * beatW * 4 + 4}px">${i + 1}</span>`;
    return `<div class="ruler" style="${pos(x, y, w, h)}">${s}</div>`;
  };
  const sl = (x, y, w, p) => `<div class="sl" style="${pos(x, y, w)}--p:${p}%"></div>`;
  const step = (x, y, w, h, label, state, open) => `<div class="step ${open ? 'open' : ''}" style="${pos(x, y, w, h)}"><span class="dot ${state === 'ok' ? 'ok' : ''}">${state === 'ok' ? ic('check') : state}</span>${label}</div>`;
  const act = (x, y, w, icon, label, cls = '') => `<div class="act ${cls}" style="${pos(x, y, w)}">${ic(icon)}<span>${label}</span></div>`;
  const cells = (x, y, count, on, c, size = 40, gap = 4) => {
    let s = '';
    for (let i = 0; i < count; i++) s += `<div class="cell ${on.includes(i) ? 'on' : ''} ${Math.floor(i / 4) % 2 ? 'alt' : ''}" style="${pos(x + i * (size + gap), y, size, size)}--c:${c}"></div>`;
    return s;
  };
  const P = (inner) => `<div class="m">${inner}</div>`;
  const L = (inner) => `<div class="m l">${inner}</div>`;

  // Clips op een raster: rij r (0..), start in tellen, lengte in tellen
  const song = (rowH, beatW, sel) => {
    const c = (r, s, len, col, label, isSel) => clip(s * beatW + 2, r * rowH + 4, len * beatW - 4, rowH - 8, col, label, isSel);
    return c(0, 0, 3.5, C.lach, 'Lach', sel) + c(0, 4, 3.5, C.lach, 'Lach') + c(1, 1, 2.5, C.geit, 'Geit') + c(1, 5, 2.5, C.geit, 'Geit')
      + c(2, 2, 3.5, C.hond, 'Hond') + c(2, 6, 3.5, C.hond, 'Hond') + c(3, 3, 3, C.kip, 'Kippen') + c(3, 7.5, 3, C.kip, 'Kippen') + '<div class="head" style="left:1px"></div>';
  };

  const M = {};

  // --- 1. Locatie -----------------------------------------------------------
  M.locatieL = L(
    img(IMG.boer, 0, 0, 693, 390)
    + btn(12, 12, `${ic('left')}Terug`) + pill(250, 16, 'De Kinderboerderij')
    + hot(160, 150, C.lach) + hot(330, 250, '#111827') + hot(470, 300, C.geit) + hot(590, 270, C.hond)
    + btn(703, 12, 'Naar Studio', 'acc', 131)
    + txt(703, 68, 'Recorder', 'inv') + txt(800, 69, '2/6', 'inv s')
    + slot(703, 94, 62, 'Lach', C.lach, true) + slot(772, 94, 62, 'Geit', C.geit, true)
    + slot(703, 163, 62, '', '', true) + slot(772, 163, 62, '', '', true)
    + slot(703, 232, 62, '', '', true) + slot(772, 232, 62, '', '', true)
    + txt(703, 308, 'Tik op een cirkel in<br>de plaat om een<br>geluid te vangen.', 'inv s mut wrap', 131)
    + n(346, 195, 1) + n(768, 195, 2) + n(60, 60, 3)
  );
  M.locatieP = P(
    img(IMG.boer, -520, 0, 1380, 776)
    + btn(12, 12, `${ic('left')}`, 'ic') + pill(96, 16, 'De Kinderboerderij') + btn(266, 12, 'Naar Studio', 'acc', 112)
    + hot(120, 330, '#111827') + hot(300, 520, C.geit) + hot(60, 180, C.lach)
    + pill(74, 400, `${ic('hand')}Veeg opzij om rond te kijken`, 'light')
    + btn(12, 716, `${ic('max')}Hele plaat`)
    + box('a', 170, 752, 120, 8, '<div style="position:absolute;left:38px;width:36px;height:8px;border-radius:9px;background:#fff"></div>', 'border-radius:9px;background:rgb(255 255 255 / .35);')
    + pill(272, 724, 'Recorder 2/6', '')
    + box('surf', 0, 776, 390, 68)
    + slot(19, 784, 52, 'Lach', C.lach) + slot(79, 784, 52, 'Geit', C.geit) + slot(139, 784, 52) + slot(199, 784, 52) + slot(259, 784, 52) + slot(319, 784, 52)
    + n(195, 300, 1) + n(195, 810, 2) + n(70, 700, 4)
  );

  // --- 2. Kaart -------------------------------------------------------------
  const locRow = (y, name, score, done) => `<div class="b dark" style="${pos(703, y, 131)}justify-content:space-between;padding:0 10px;font-size:12px;${done ? 'outline:2px solid var(--success-500);' : ''}"><span>${name}</span><span style="opacity:.7">${score}</span></div>`;
  M.kaartL = L(
    img(IMG.kaart, 0, 0, 693, 390)
    + btn(12, 12, `${ic('left')}Terug`) + pill(210, 16, 'Kies een locatie om geluiden op te nemen')
    + pin(150, 250) + pin(260, 120) + pin(400, 190) + pin(520, 110) + pin(200, 330)
    + btn(703, 12, 'Naar Studio', 'acc', 131)
    + locRow(68, 'Boerderij', '2/6') + locRow(118, 'Muzieklokaal', '0/6') + locRow(168, 'Speeltuin', '0/6') + locRow(218, 'Gymzaal', '0/6') + locRow(268, 'Klaslokaal', '0/7')
    + n(346, 195, 1) + n(768, 195, 5)
  );
  M.kaartP = P(
    img(IMG.kaart, -555, 0, 1500, 844)
    + btn(12, 12, `${ic('left')}`, 'ic') + pill(84, 16, 'Kies een locatie') + btn(266, 12, 'Naar Studio', 'acc', 112)
    + pin(110, 420) + pin(280, 250) + pin(300, 600)
    + pill(74, 330, `${ic('hand')}Veeg opzij om rond te kijken`, 'light')
    + btn(12, 784, `${ic('max')}Hele plaat`) + btn(246, 784, `${ic('list')}5 locaties`, '', 132)
    + n(195, 480, 1) + n(70, 770, 4) + n(312, 770, 5)
  );

  // --- 3. Praatplaat: plek kiezen ---------------------------------------------
  const spot = (x, y) => `<div class="a" style="${pos(x - 18, y - 18, 36, 36)}border-radius:99px;background:var(--accent-400);border:4px solid #fff;box-shadow:0 2px 8px rgb(15 23 42 / .5)"></div>`;
  M.plekL = L(
    img(IMG.konings, 0, 0, 693, 390)
    + btn(12, 12, `${ic('left')}Terug`) + spot(410, 230)
    + txt(703, 20, 'Koningsdag', 'inv') + txt(703, 50, 'Tik op de plek waar<br>jij een soundscape<br>voor gaat maken.', 'inv s wrap', 131)
    + txt(703, 130, 'Je plek is gekozen.<br>Tik ergens anders<br>om te wisselen.', 's mut wrap', 131)
    + btn(703, 334, `Ga verder`, 'acc', 131)
    + n(346, 150, 1) + n(768, 318, 2)
  );
  M.plekP = P(
    img(IMG.konings, -555, 0, 1500, 844)
    + btn(12, 12, `${ic('left')}`, 'ic') + pill(72, 16, 'Tik op jouw plek op de plaat')
    + spot(200, 470)
    + btn(12, 716, `${ic('max')}Hele plaat`)
    + btn(16, 776, 'Ga verder', 'acc', 358)
    + n(195, 300, 1) + n(195, 760, 2) + n(70, 702, 4)
  );

  // --- 4. Studio (vrij) -------------------------------------------------------
  const topL = (extra = '') => box('bar', 0, 0, 844, 48)
    + btn(4, 2, ic('map'), 'ic dark') + btn(58, 2, ic('play'), 'ic acc round') + btn(108, 2, ic('back'), 'ic dark') + btn(156, 2, ic('repeat'), 'ic dark')
    + btn(206, 6, 'Tempo 120', 'dark', 96).replace('height:44px', '') + extra
    + btn(590, 2, ic('undo'), 'ic dark') + btn(638, 2, ic('redo'), 'ic dark') + btn(686, 2, ic('more'), 'ic dark') + btn(736, 4, 'Naar Podium', 'acc', 102).replace('class="b acc"', 'class="b acc" data-h="40"');
  const railGeluiden = (w, y0, hand) => box('surf', 0, y0, w, 390 - y0, '', 'border-right:1px solid var(--border-subtle);')
    + (w >= 260 ? txt(10, y0 + 14, 'Geluiden') : '') + mk(w - 158, y0 + 4, 48, ic('map')) + mk(w - 106, y0 + 4, 48, ic('grid')) + mk(w - 54, y0 + 4, 48, ic('wand'));
  M.studioL = L(
    topL()
    + railGeluiden(180, 48)
    + chipS(8, 100, 'Lach', C.lach, '', 164) + chipS(8, 150, 'Geit', C.geit, '', 164) + chipS(8, 200, 'Hond', C.hond, 'hand', 164) + chipS(8, 250, 'Kippen', C.kip, '', 164) + chipS(8, 300, 'Drone', C.drone, '', 164) + chipS(8, 350, 'Skateboard', C.skate, '', 164)
    + ruler(180, 48, 664, 20, 20) + grid(180, 68, 664, 322, 46, 20, song(46, 20))
    + box('surf', 172, 200, 16, 48, ic('chevL'), 'border-radius:0 10px 10px 0;border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:center;color:var(--text-muted);left:180px;')
    + pill(360, 340, `Tik op een spoor om Hond neer te zetten`, 'light')
    + n(30, 24, 1) + n(90, 224, 2) + n(520, 200, 3) + n(196, 190, 4)
  );
  const topP = (title = 'Studio') => box('bar', 0, 0, 390, 52) + btn(4, 4, ic('map'), 'ic dark') + txt(54, 16, title, 'inv') + btn(160, 4, ic('undo'), 'ic dark') + btn(204, 4, ic('redo'), 'ic dark') + btn(248, 4, ic('more'), 'ic dark') + btn(296, 6, 'Podium', 'acc', 86);
  const transportP = () => box('bar', 0, 780, 390, 64) + btn(167, 786, ic('play'), 'ic acc round', 52).replace('height:44px', 'height:52px') + btn(110, 790, ic('back'), 'ic dark round') + btn(232, 790, ic('repeat'), 'ic dark round') + btn(296, 790, 'Tempo 120', 'dark', 86);
  const stripP = () => box('surf', 0, 716, 390, 64, '<div class="grab"></div>', 'border-top:1px solid var(--border-subtle);')
    + mk(8, 732, 44, ic('plus')) + chipS(60, 732, 'Lach', C.lach) + chipS(160, 732, 'Geit', C.geit) + chipS(256, 732, 'Hond', C.hond, 'hand') + chipS(360, 732, 'Kippen', C.kip);
  M.studioP = P(
    topP()
    + ruler(0, 52, 390, 20, 24) + grid(0, 72, 390, 644, 48, 24, song(48, 24))
    + stripP() + transportP()
    + pill(60, 660, 'Tik op een spoor om Hond neer te zetten', 'light')
    + n(195, 360, 3) + n(28, 756, 2) + n(150, 776, 1)
  );
  M.studioPlade = P(
    topP()
    + ruler(0, 52, 390, 20, 24) + grid(0, 72, 390, 320, 48, 24, song(48, 24))
    + box('sheet', 0, 380, 390, 400, '<div class="grab"></div>')
    + txt(16, 404, 'Geluiden') + txt(300, 406, '6 geluiden', 's mut')
    + mk(16, 436, 114, `${ic('map')}Verzamelen`) + mk(138, 436, 114, `${ic('grid')}Sequence`) + mk(260, 436, 114, `${ic('wand')}Effect`)
    + chipS(16, 496, 'Lach', C.lach, '', 174) + chipS(200, 496, 'Geit', C.geit, '', 174)
    + chipS(16, 548, 'Hond', C.hond, '', 174) + chipS(200, 548, 'Kippen', C.kip, '', 174)
    + chipS(16, 600, 'Drone', C.drone, '', 174) + chipS(200, 600, 'Skateboard', C.skate, '', 174)
    + txt(16, 664, 'Tik op een geluid en daarna op een spoor.<br>Slepen kan ook. De driehoek speelt het voor.', 's mut wrap', 358)
    + transportP()
    + n(195, 392, 2)
  );

  // --- 5. Studio met beeld ----------------------------------------------------
  const secs = (x, y, w) => `<div class="sec" style="${pos(x, y, w * 0.34, 20)}background:#fecaca">Start</div><div class="sec" style="${pos(x + w * 0.34, y, w * 0.33, 20)}background:#bae6fd">Sprong</div><div class="sec" style="${pos(x + w * 0.67, y, w * 0.33, 20)}background:#fde68a">Landing</div>`;
  M.beeldP = P(
    topP()
    + img(IMG.spring, 0, 52, 390, 219) + pill(10, 226, 'Start &middot; 1/3') + btn(336, 62, ic('max'), 'ic') + btn(336, 218, ic('chevU'), 'ic')
    + secs(0, 271, 390) + grid(0, 291, 390, 425, 48, 24, song(48, 24))
    + stripP() + transportP()
    + n(195, 160, 1) + n(318, 84, 2) + n(318, 240, 3)
  );
  M.beeldL = L(
    topL()
    + img(IMG.spring, 0, 48, 300, 169) + pill(8, 174, 'Start &middot; 1/3') + btn(250, 54, ic('max'), 'ic')
    + railGeluiden(300, 217)
    + chipS(8, 268, 'Lach', C.lach, '', 140) + chipS(154, 268, 'Geit', C.geit, '', 140) + chipS(8, 318, 'Hond', C.hond, '', 140) + chipS(154, 318, 'Kippen', C.kip, '', 140)
    + secs(300, 48, 544) + grid(300, 68, 544, 322, 46, 20, song(46, 20))
    + n(150, 130, 1) + n(272, 76, 2) + n(570, 220, 4)
  );
  M.beeldGroot = L(
    img(IMG.spring, 75, 0, 693, 390)
    + btn(712, 12, ic('x'), 'ic') + pill(87, 16, 'Start &middot; 1/3')
    + box('a', 187, 326, 470, 52, '', 'border-radius:99px;background:rgb(15 23 42 / .78);')
    + btn(195, 330, ic('play'), 'ic acc round') + btn(245, 330, ic('back'), 'ic dark round')
    + box('a', 300, 349, 290, 6, '<div style="width:35%;height:6px;border-radius:9px;background:var(--accent-400)"></div>', 'border-radius:9px;background:rgb(255 255 255 / .3);')
    + txt(602, 343, '0:04', 'inv s')
    + n(421, 190, 2)
  );

  // --- 6. Clip bewerken -------------------------------------------------------
  M.clipP = P(
    topP()
    + ruler(0, 52, 390, 20, 24) + grid(0, 72, 390, 608, 48, 24, song(48, 24, true))
    + box('surf', 0, 680, 390, 100, '', 'border-top:1px solid var(--border-subtle);')
    + txt(12, 688, 'Lach') + txt(52, 689, '7,0 s', 's mut') + btn(340, 678, ic('x'), 'ic ghost')
    + act(8, 716, 70, 'scissors', 'Inkorten') + act(84, 716, 70, 'wand', 'Vervormen') + act(160, 716, 70, 'volume', 'Volume') + act(236, 716, 70, 'copy', 'Kopie') + act(312, 716, 70, 'trash', 'Weg', 'danger')
    + transportP()
    + n(44, 96, 1) + n(195, 744, 2)
  );
  M.clipL = L(
    topL()
    + box('surf', 0, 48, 180, 342, '', 'border-right:1px solid var(--border-subtle);')
    + txt(10, 60, 'Lach') + txt(50, 61, '7,0 s', 's mut') + btn(134, 48, ic('x'), 'ic ghost')
    + act(8, 96, 164, 'scissors', 'Inkorten', 'rowy') + act(8, 146, 164, 'wand', 'Vervormen', 'rowy') + act(8, 196, 164, 'volume', 'Volume', 'rowy') + act(8, 246, 164, 'copy', 'Kopie maken', 'rowy') + act(8, 296, 164, 'tag', 'Naam geven', 'rowy') + act(8, 346, 164, 'trash', 'Weghalen', 'rowy danger')
    + ruler(180, 48, 664, 20, 20) + grid(180, 68, 664, 322, 46, 20, song(46, 20, true))
    + n(215, 92, 1) + n(90, 220, 2)
  );

  // --- 7. Sequencer -----------------------------------------------------------
  const seqRowL = (y, name, c, on) => `<div class="chipS" style="${pos(6, y + 6, 122)}--c:${c}"><i></i>${name}</div>` + cells(136, y + 8, 16, on, c);
  M.seqL = L(
    box('surf', 0, 0, 844, 390)
    + box('bar', 0, 0, 844, 48)
    + btn(4, 2, `${ic('check')}Klaar`, 'acc', 92) + txt(110, 14, 'Ritme 1', 'inv') + btn(170, 2, ic('pencil'), 'ic dark')
    + btn(396, 2, ic('play'), 'ic acc round') + btn(446, 2, ic('repeat'), 'ic dark')
    + btn(600, 2, '&minus;', 'ic dark') + txt(652, 15, '16 tellen', 'inv s') + btn(716, 2, '+', 'ic dark') + btn(790, 2, ic('more'), 'ic dark')
    + seqRowL(52, 'Hond', C.hond, [0, 4, 8, 12]) + seqRowL(108, 'Lach', C.lach, [2, 6, 10, 14]) + seqRowL(164, 'Kippen', C.kip, [3, 7, 11, 15]) + seqRowL(220, 'Geit', C.geit, [0, 9])
    + mk(6, 284, 122, `${ic('plus')}Spoor`)
    + txt(136, 296, 'Tik op de naam van een geluid voor inkorten, volume en uitklinken of afkappen.', 's mut')
    + n(108, 12, 1) + n(480, 136, 2) + n(132, 168, 3)
  );
  const seqRowP = (y, name, c, on) => `<div class="chipS" style="${pos(16, y, 150)}--c:${c}"><i></i>${name}</div>${btn(326, y, ic('more'), 'ic flat')}` + cells(18, y + 52, 8, on, c);
  M.seqP = P(
    box('surf', 0, 0, 390, 844)
    + box('bar', 0, 0, 390, 52) + btn(4, 4, `${ic('check')}Klaar`, 'acc', 92) + txt(108, 16, 'Ritme 1', 'inv') + btn(338, 4, ic('more'), 'ic dark')
    + box('a', 12, 62, 366, 52, `${ic('rotate')}<span>Draai je telefoon: dan zie je het hele ritme.</span>`, 'border-radius:14px;background:var(--accent-50);border:1px solid var(--accent-300);display:flex;align-items:center;gap:10px;padding:0 12px;font-weight:800;font-size:13px;color:var(--accent-800);')
    + seqRowP(130, 'Hond', C.hond, [0, 4]) + seqRowP(240, 'Lach', C.lach, [2, 6]) + seqRowP(350, 'Kippen', C.kip, [3, 7]) + seqRowP(460, 'Geit', C.geit, [0])
    + mk(16, 574, 150, `${ic('plus')}Spoor`)
    + box('a', 95, 716, 200, 48, '<div style="flex:1;height:40px;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center">Tel 1-8</div><div style="flex:1;display:flex;align-items:center;justify-content:center;color:var(--text-muted)">Tel 9-16</div>', 'border-radius:14px;background:var(--brand-100);display:flex;align-items:center;padding:4px;font-weight:800;font-size:13px;')
    + box('bar', 0, 780, 390, 64) + btn(167, 786, ic('play'), 'ic acc round', 52).replace('height:44px', 'height:52px') + btn(232, 790, ic('repeat'), 'ic dark round')
    + n(102, 10, 1) + n(372, 66, 4) + n(306, 724, 5)
  );

  // --- 8. Vervormen / inkorten ------------------------------------------------
  const sliderRow = (x, y, w, label, a, b, p, val) => txt(x, y, label) + txt(x + w - 30, y, val, 's mut') + txt(x, y + 30, a, 's mut') + sl(x + 50, y + 36, w - 110, p) + txt(x + w - 44, y + 30, b, 's mut');
  const speed = (x, y, w) => ['½×', '¾×', '1×', '1½×', '2×'].map((s, i) => `<div class="b flat ${i === 2 ? 'acc' : ''}" style="${pos(x + i * (w / 5), y, w / 5 - 6)}padding:0;${i === 2 ? 'border-color:var(--accent-400);' : ''}">${s}</div>`).join('');
  M.fxP = P(
    box('surf', 0, 0, 390, 844)
    + txt(16, 18, 'Vervormen') + txt(100, 20, 'Lach &middot; 7,0 s', 's mut') + btn(338, 4, ic('x'), 'ic ghost')
    + box('wave', 16, 60, 358, 120)
    + sliderRow(16, 204, 358, 'Toonhoogte', 'Laag', 'Hoog', 50, '0')
    + sliderRow(16, 284, 358, 'Galm', 'Droog', 'Galm', 0, '0%')
    + sliderRow(16, 364, 358, 'Fade in', 'Geen', 'Lang', 0, '0,0 s')
    + sliderRow(16, 444, 358, 'Fade out', 'Geen', 'Lang', 0, '0,0 s')
    + txt(16, 528, 'Snelheid') + speed(16, 556, 364)
    + btn(16, 616, 'Achterstevoren', 'flat', 358)
    + box('surf', 0, 764, 390, 80, '', 'border-top:1px solid var(--border-subtle);')
    + btn(12, 782, `${ic('play')}Voorbeeld`, 'flat', 130) + btn(150, 782, 'Annuleren', 'ghost', 96) + btn(254, 782, 'Toepassen', 'acc', 124)
    + n(195, 30, 1) + n(195, 800, 2)
  );
  M.fxL = L(
    box('surf', 0, 0, 844, 390)
    + txt(16, 16, 'Vervormen') + txt(100, 18, 'Lach &middot; 7,0 s', 's mut')
    + box('wave', 16, 52, 380, 200)
    + btn(16, 270, `${ic('play')}Voorbeeld`, 'flat', 150) + btn(176, 270, ic('undo'), 'ic flat')
    + txt(16, 334, 'Sleep de randen van de golf<br>voor fade in en fade out.', 's mut wrap', 380)
    + box('a', 412, 0, 1, 390, '', 'background:var(--border-subtle);')
    + sliderRow(430, 16, 398, 'Toonhoogte', 'Laag', 'Hoog', 50, '0')
    + sliderRow(430, 92, 398, 'Galm', 'Droog', 'Galm', 0, '0%')
    + txt(430, 170, 'Snelheid') + speed(430, 196, 400)
    + btn(430, 250, 'Achterstevoren', 'flat', 398)
    + box('surf', 413, 318, 431, 72, '', 'border-top:1px solid var(--border-subtle);')
    + btn(790, 4, ic('x'), 'ic ghost') + btn(560, 332, 'Annuleren', 'ghost', 110) + btn(680, 332, 'Toepassen', 'acc', 150)
    + n(206, 150, 3) + n(756, 354, 2)
  );

  // --- 9. Podium met beeld ----------------------------------------------------
  M.podiumL = L(
    box('surf', 0, 0, 844, 390, '', 'background:var(--bg-app);')
    + box('bar', 0, 0, 470, 390)
    + btn(8, 6, `${ic('left')}Studio`, 'dark', 100).replace('height:44px', 'height:40px') + txt(120, 16, 'Nog geen titel', 'inv')
    + img(IMG.spring, 12, 54, 446, 251, 'border-radius:14px;') + pill(22, 262, 'Start &middot; 1/3') + btn(404, 64, ic('max'), 'ic')
    + btn(14, 328, ic('play'), 'ic acc round', 52).replace('height:44px', 'height:52px') + btn(74, 332, ic('back'), 'ic dark round')
    + box('a', 130, 351, 270, 6, '', 'border-radius:9px;background:rgb(255 255 255 / .3);') + txt(412, 345, '0:10', 'inv s')
    + txt(486, 14, 'Jouw soundscape') + txt(770, 16, 'Groep 6a', 's mut')
    + step(486, 46, 346, 76, 'Luister naar je soundscape', '1', true) + step(486, 130, 346, 56, 'Geef je soundscape een titel', '2') + step(486, 194, 346, 56, 'Lever in bij Groep 6a', '3') + step(486, 258, 346, 56, 'Feedback klasgenoten', '4') + step(486, 322, 346, 56, 'Exporteer', '5')
    + n(235, 180, 1) + n(660, 200, 2)
  );
  M.podiumP = P(
    box('surf', 0, 0, 390, 844, '', 'background:var(--bg-app);')
    + box('bar', 0, 0, 390, 337)
    + btn(4, 4, ic('left'), 'ic dark') + txt(54, 16, 'Nog geen titel', 'inv') + txt(310, 18, 'Groep 6a', 'inv s')
    + img(IMG.spring, 0, 52, 390, 219) + pill(10, 226, 'Start &middot; 1/3') + btn(336, 62, ic('max'), 'ic')
    + box('a', 175, 258, 40, 6, '<i style="width:10px;height:6px;border-radius:9px;background:#fff;display:block"></i>', 'display:flex;gap:4px;')
    + btn(10, 279, ic('play'), 'ic acc round', 52).replace('height:44px', 'height:52px') + btn(70, 283, ic('back'), 'ic dark round')
    + box('a', 126, 302, 170, 6, '', 'border-radius:9px;background:rgb(255 255 255 / .3);') + txt(306, 296, '0:00 / 0:10', 'inv s')
    + txt(16, 352, 'Jouw soundscape')
    + step(12, 384, 366, 120, 'Luister naar je soundscape', '1', true) + step(12, 514, 366, 60, 'Geef je soundscape een titel', '2') + step(12, 584, 366, 60, 'Lever in bij Groep 6a', '3') + step(12, 654, 366, 60, 'Feedback klasgenoten', '4') + step(12, 724, 366, 60, 'Exporteer', '5')
    + n(195, 160, 1) + n(195, 260, 3)
  );

  // --- 10. Presenteren ----------------------------------------------------------
  M.presL = L(
    img(IMG.spring, 75, 0, 693, 390)
    + pill(87, 12, `${ic('music')}Ochtend op de boerderij &middot; Robin &middot; 1/4`)
    + btn(620, 8, ic('list'), 'ic') + btn(668, 8, ic('max'), 'ic') + btn(716, 8, ic('x'), 'ic')
    + box('a', 207, 322, 430, 56, '', 'border-radius:99px;background:rgb(15 23 42 / .8);')
    + btn(217, 328, ic('back'), 'ic dark round') + btn(267, 324, ic('play'), 'ic acc round', 52).replace('height:44px', 'height:52px')
    + btn(330, 328, `${ic('star')}Compliment`, 'dark round', 140) + btn(476, 328, `${ic('list')}Montagelijn`, 'dark round', 150)
    + box('surf', 752, 150, 20, 90, '<span style="writing-mode:vertical-rl;font-size:11px;font-weight:900">1/4</span>', 'left:748px;border-radius:10px 0 0 10px;display:flex;align-items:center;justify-content:center;')
    + n(421, 180, 1) + n(421, 314, 2) + n(644, 60, 3)
  );
  M.presP = P(
    pill(10, 12, `${ic('music')}Robin &middot; 1/4`) + btn(250, 8, ic('list'), 'ic dark') + btn(296, 8, ic('max'), 'ic dark') + btn(342, 8, ic('x'), 'ic dark')
    + img(IMG.spring, 0, 64, 390, 219)
    + txt(16, 298, 'Ochtend op de boerderij', 'inv') + txt(16, 322, 'door Robin', 'inv s mut')
    + btn(16, 360, `${ic('star')}Knap gedaan!`, 'dark round', 150) + btn(174, 360, `${ic('music')}Lekker ritme!`, 'dark round', 150) + btn(332, 360, 'Mooie opbouw!', 'dark round', 150)
    + btn(16, 420, `${ic('list')}Montagelijn tonen`, 'dark', 358)
    + box('sheet', 0, 600, 390, 244, '<div class="grab"></div>')
    + txt(16, 624, 'Inzendingen (4)')
    + step(12, 652, 366, 52, 'Ochtend op de boerderij', '1', true) + step(12, 710, 366, 52, 'Storm in de stad', '2')
    + box('bar', 0, 772, 390, 72) + btn(167, 782, ic('play'), 'ic acc round', 52).replace('height:44px', 'height:52px') + btn(110, 786, ic('back'), 'ic dark round') + btn(232, 786, ic('repeat'), 'ic dark round')
    + n(195, 170, 1) + n(195, 382, 2) + n(195, 612, 3)
  );

  // --- 11. Vensters (algemeen) -------------------------------------------------
  M.sheetP = P(
    box('a', 0, 0, 390, 844, '', 'background:rgb(15 23 42 / .55);')
    + box('sheet', 0, 300, 390, 544, '<div class="grab"></div>')
    + txt(16, 326, 'Klas-album delen') + btn(338, 310, ic('x'), 'ic ghost')
    + txt(16, 364, 'Deel alle ingeleverde soundscapes met één link:<br>voor de ouderavond, de nieuwsbrief of het digibord.', 's mut wrap', 358)
    + box('a', 16, 420, 358, 64, 'ALBM2345', 'border-radius:14px;background:var(--accent-100);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:26px;letter-spacing:.12em;')
    + btn(16, 500, 'Kopieer link', 'flat', 358) + btn(16, 552, 'Toon QR-code', 'flat', 358)
    + box('surf', 0, 764, 390, 80, '', 'border-top:1px solid var(--border-subtle);')
    + btn(16, 782, 'Sluiten', 'acc', 358)
    + n(195, 312, 1) + n(195, 800, 2)
  );
  M.sheetL = L(
    box('a', 0, 0, 844, 390, '', 'background:rgb(15 23 42 / .55);')
    + box('surf', 122, 0, 600, 390, '', 'border-radius:0;')
    + txt(142, 16, 'Klas-album delen') + btn(670, 4, ic('x'), 'ic ghost')
    + txt(142, 52, 'Deel alle ingeleverde soundscapes met één link:<br>voor de ouderavond, de nieuwsbrief of het digibord.', 's mut wrap', 270)
    + box('a', 142, 110, 270, 64, 'ALBM2345', 'border-radius:14px;background:var(--accent-100);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:26px;letter-spacing:.12em;')
    + btn(142, 190, 'Kopieer link', 'flat', 270)
    + box('a', 440, 52, 262, 250, 'QR', 'border-radius:14px;background:var(--brand-100);display:flex;align-items:center;justify-content:center;font-weight:900;color:var(--text-muted);')
    + box('surf', 122, 318, 600, 72, '', 'border-top:1px solid var(--border-subtle);')
    + btn(542, 332, 'Sluiten', 'acc', 160)
    + n(422, 30, 1) + n(622, 354, 2)
  );

  window.MOCKS = M;
})();
