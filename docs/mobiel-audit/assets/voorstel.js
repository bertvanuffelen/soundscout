/* Voorstelpagina: inhoud per voorstel, rendering, keuzes bewaren en exporteren. */
(function () {
  const SH = 'shots/';
  const PROPS = [
    {
      id: 'locatie', nr: 1, title: 'Locatie: de plaat vult het scherm',
      now: [['p', 'staand-390x844/l-11-locatie.jpg', 'Staand, nu'], ['l', 'liggend-844x390/l-11-locatie.jpg', 'Liggend, nu']],
      mocks: [['l', 'locatieL', 'Liggend, voorstel'], ['p', 'locatieP', 'Staand, voorstel']],
      problem: 'Staand is de plaat een strook van 220px hoog midden in een donker vlak; de hotspots zijn kleine ringetjes. Liggend neemt de recorder 142 van de 390px (36%) en houdt de plaat ook nog maar de halve breedte.',
      points: [
        'De plaat krijgt alle ruimte. Liggend: de plaat vult de hele hoogte (693×390), de recorder wordt een smalle kolom van 140px rechts met 2×3 vakjes van 62px. Er staat niets onder de plaat.',
        'Recorder: liggend als kolom rechts, staand als één dunne strook van 68px met zes vakjes van 52px. Het gevangen geluid vliegt zichtbaar in een vakje.',
        'Terug, de naam en Naar Studio zweven als knoppen op de plaat zelf, niet in een eigen balk.',
        'Staand vult de plaat de volle hoogte (776px, ruim 3× groter). Je veegt opzij om rond te kijken; een stip onderaan toont waar je bent. "Hele plaat" zoomt uit voor wie het overzicht wil.',
      ],
      nums: [['Plaat staand', '390×220', '1380×776 (vegen)'], ['Plaat liggend', '420×236', '693×390'], ['Recorder liggend', '142px hoog', '140px breed, zijkant']],
      q: 'Staand: vind je vegen goed, of liever de hele plaat klein in beeld met een vergrootknop (zoals nu)?',
    },
    {
      id: 'kaart', nr: 2, title: 'Kaart: de plattegrond als hele achtergrond',
      now: [['p', 'staand-390x844/l-10-kaart-stad.jpg', 'Staand, nu'], ['l', 'liggend-844x390/l-10-kaart-stad.jpg', 'Liggend, nu']],
      mocks: [['l', 'kaartL', 'Liggend, voorstel'], ['p', 'kaartP', 'Staand, voorstel']],
      problem: 'Staand gebruikt de plattegrond 160 van de 844px; boven en onder is leeg. De locatienamen en tellers zijn klein en overlappen elkaar.',
      points: [
        'Zelfde patroon als de locatie: de plattegrond vult het scherm, knoppen zweven erop.',
        'Locatieknoppen zijn 44px vierkant met het pin-icoon; de naam staat in de lijst, niet als losse tekst over de kaart.',
        'Liggend staat rechts een lijst met de vijf locaties en hoeveel je er al hebt (2/6). Tikken in de lijst of op de kaart doet hetzelfde.',
        'Staand kun je vegen. "Hele plaat" zoomt uit.',
        'Staand opent "5 locaties" dezelfde lijst als een paneel van onderen.',
      ],
      nums: [['Plattegrond staand', '390×220', '1500×844 (vegen)'], ['Locatieknop', '28px', '44px']],
    },
    {
      id: 'plek', nr: 3, title: 'Praatplaat: plek kiezen op de volle plaat',
      now: [['p', 'staand-390x844/k-21-praatplaat-plek.jpg', 'Staand, nu'], ['l', 'liggend-844x390/k-21-praatplaat-plek.jpg', 'Liggend, nu']],
      mocks: [['l', 'plekL', 'Liggend, voorstel'], ['p', 'plekP', 'Staand, voorstel']],
      problem: 'De praatplaat is staand 390×220 en liggend 240×135: te klein om te zien wat er op de plaat gebeurt, laat staan om precies te tikken. De uitleg neemt meer ruimte dan de plaat.',
      points: [
        'De plaat vult het scherm; de uitleg is één regel bovenin (staand) of een smalle kolom rechts (liggend).',
        'De knop "Ga verder" verschijnt pas als je een plek hebt gekozen, onderaan op duimhoogte.',
        'Liggend: 693×390 in plaats van 240×135, dat is 8× zoveel beeld.',
        'Staand: vegen door de plaat, "Hele plaat" om uit te zoomen. Je kunt ook in de uitgezoomde stand je plek tikken.',
      ],
      nums: [['Plaat liggend', '240×135', '693×390'], ['Plaat staand', '390×220', '1500×844 (vegen)']],
    },
    {
      id: 'studio', nr: 4, title: 'Studio: tijdlijn groot, geluiden in een strook of zijkolom',
      now: [['p', 'staand-390x844/l-16-studio-clip-geselecteerd.jpg', 'Staand, nu'], ['l', 'liggend-844x390/l-16-studio-clip-geselecteerd.jpg', 'Liggend, nu']],
      mocks: [['p', 'studioP', 'Staand, voorstel'], ['p', 'studioPlade', 'Staand, geluidenla open'], ['l', 'studioL', 'Liggend, voorstel']],
      problem: 'Staand: er zijn drie balken boven de tijdlijn (kop, bibliotheek, tijdlijnkop), de bibliotheek neemt 260px en heeft veel wit. Liggend: de bibliotheek is 40px hoog en de knoppen zijn alleen aan de bovenrand aan te tikken; de tijdlijn toont drie sporen. Slepen van een geluid naar een spoor is op een telefoon lastig.',
      points: [
        'Eén donkere balk. Liggend staan daarin ook afspelen, terug, herhalen en tempo; staand blijft de afspeelbalk onderaan op duimhoogte. Ongedaan maken, opnieuw en een ⋯-menu (secties, wissen, +8/−8, zoom) staan in de bovenbalk.',
        '"Tik en zet neer": tik een geluid aan (het licht op), tik daarna op een plek in een spoor. Slepen blijft kunnen. Staand staan de geluiden in één strook boven de afspeelbalk; omhoog vegen of de grijper opent de geluidenla met alles, inclusief Verzamelen, Sequence en Effect.',
        'Liggend: geluiden in een kolom van 180px links (één per regel, 44px hoog), tijdlijn rechts met zes sporen van 46px. De kolom is in te klappen; dan is de tijdlijn schermbreed.',
        'Tikdoelen worden minstens 44px: spoorhoogte 48px, knoppen 44px. Nu zijn veel knoppen 32px.',
      ],
      nums: [['Tijdlijn staand', '8 sporen in 300px', '13 sporen in 644px'], ['Sporen zichtbaar liggend', '3', '6'], ['Bibliotheek liggend', '40px (onbruikbaar)', 'kolom 180px'], ['Balken boven tijdlijn', '3', '1']],
      q: 'De extra la (paneel van onderen) is het "extra scherm" dat je noemde: zo kies je rustig een geluid zonder dat de tijdlijn verdwijnt. Goed zo?',
    },
    {
      id: 'beeld', nr: 5, title: 'Studio met beeld (storyboard of praatplaat)',
      now: [['p', 'staand-390x844/k-31-studio-storyboard-beeld.jpg', 'Staand, nu (tab Beeld)'], ['l', 'liggend-844x390/k-31-studio-storyboard-beeld.jpg', 'Liggend, nu']],
      mocks: [['p', 'beeldP', 'Staand, voorstel'], ['l', 'beeldL', 'Liggend, voorstel'], ['l', 'beeldGroot', 'Beeld groot (beide)']],
      problem: 'Staand moet je wisselen tussen de tabs Geluiden en Beeld: je ziet nooit beeld en geluiden tegelijk. Liggend is het beeld een postzegel van 170×95 rechtsboven.',
      points: [
        'Het beeld staat altijd bovenaan op volle breedte (390×219), met de secties eronder in dezelfde kleur. Geen tabs meer.',
        'De vergrootknop opent het beeld schermvullend, met afspelen erbij: zo zie je echt wat er op de plaat staat terwijl je luistert. Draai je de telefoon liggend, dan is het beeld vanzelf groot.',
        'Met de pijl-omhoog klap je het beeld in tot een strook, voor wie even alleen aan de tijdlijn werkt.',
        'Liggend: beeld linksboven (300×169), geluiden eronder, tijdlijn rechts.',
      ],
      nums: [['Beeld liggend', '170×95', '300×169, of 693×390 groot'], ['Beeld en geluiden tegelijk', 'nee (tabs)', 'ja']],
    },
    {
      id: 'clip', nr: 6, title: 'Clip bewerken: één duidelijke actiebalk',
      now: [['p', 'staand-390x844/l-16-studio-clip-geselecteerd.jpg', 'Staand, nu'], ['l', 'liggend-844x390/l-16-studio-clip-geselecteerd.jpg', 'Liggend, nu']],
      mocks: [['p', 'clipP', 'Staand, voorstel'], ['l', 'clipL', 'Liggend, voorstel']],
      problem: 'Als je een clip kiest, verschijnen zes kleine icoontjes (32px) in de kop van de tijdlijn, tussen de andere knoppen. Op klein schuiven ze over het woord "Tijdlijn" heen. Zonder tekst is niet duidelijk wat ze doen.',
      points: [
        'Een clip kiezen opent een actiebalk met icoon én woord: Inkorten, Vervormen, Volume, Kopie, Weg. Staand onderaan (boven de afspeelbalk), liggend in de zijkolom op de plek van de geluiden.',
        'De gekozen clip krijgt een donkere rand. Tik ergens anders of op het kruisje om te sluiten.',
        'Naam geven zit liggend in de lijst en staand onder Vervormen of een ⋯-knop.',
      ],
      nums: [['Actieknoppen', '32px, alleen icoon', '56px, icoon + woord']],
    },
    {
      id: 'seq', nr: 7, title: 'Sequencer: liggend het hele ritme, staand in twee helften',
      now: [['l', 'liggend-844x390/l-25-sequencer-ritme.jpg', 'Liggend, nu'], ['p', 'staand-390x844/l-25-sequencer-ritme.jpg', 'Staand, nu']],
      mocks: [['l', 'seqL', 'Liggend, voorstel'], ['p', 'seqP', 'Staand, voorstel']],
      problem: 'Liggend staat de sequencer onder de studiokop en de bibliotheekstrook en houdt maar ruimte voor anderhalve rij vakjes. Staand zijn de vakjes smal en loopt het raster van het scherm.',
      points: [
        'De sequencer opent als eigen volledig scherm, met "Klaar" linksboven. Geen studiokop of bibliotheek erboven.',
        'Liggend: vier sporen × 16 vakjes van 40px passen in één keer.',
        'De spoorinstellingen (inkorten, volume, uitklinken of afkappen) zitten achter de naam van het geluid, niet als losse knopjes per rij.',
        'Staand een tip: draai je telefoon. Wie staand blijft, ziet 8 tellen per keer met een schakelaar "Tel 1-8 / Tel 9-16".',
      ],
      nums: [['Rijen zichtbaar liggend', '±1,5', '4 (+ toevoegen)'], ['Vakje', '±28px', '40px']],
    },
    {
      id: 'fx', nr: 8, title: 'Vervormen en inkorten: liggend in twee kolommen',
      now: [['l', 'liggend-844x390/l-17-vervormen.jpg', 'Liggend, nu'], ['p', 'staand-390x844/l-17-vervormen.jpg', 'Staand, nu']],
      mocks: [['l', 'fxL', 'Liggend, voorstel'], ['p', 'fxP', 'Staand, voorstel']],
      problem: 'Liggend moet je in een smal venster scrollen om bij Toepassen te komen; de golf neemt de helft. Staand valt Toepassen bij inkorten deels buiten beeld (gemeten).',
      points: [
        'Op een telefoon is dit een volledig scherm, geen zwevend venster.',
        'Annuleren, Voorbeeld en Toepassen staan altijd vast onderaan en zijn nooit weg te scrollen.',
        'Liggend: golf en voorbeeld links, schuifjes rechts, alles zonder scrollen.',
        'Inkorten krijgt dezelfde opbouw (golf met grepen links, knoppen vast).',
      ],
      nums: [['Scrollen nodig liggend', 'ja', 'nee'], ['Toepassen', 'deels buiten beeld', 'altijd zichtbaar']],
    },
    {
      id: 'podium', nr: 9, title: 'Podium: liggend beeld en stappen naast elkaar',
      now: [['l', 'liggend-844x390/k-33-podium-storyboard.jpg', 'Liggend, nu'], ['p', 'staand-390x844/k-33-podium-storyboard.jpg', 'Staand, nu']],
      mocks: [['l', 'podiumL', 'Liggend, voorstel'], ['p', 'podiumP', 'Staand, voorstel']],
      problem: 'Liggend is het beeld 155×85 en staan de stappen pas onder de vouw: je ziet het één of het ander. Staand zijn de kleine voorbeeldplaatjes van het storyboard 60px breed en nemen ze een eigen rij.',
      points: [
        'Liggend: links de speler met het beeld (446×251), rechts de stappen. Beide zonder scrollen in beeld.',
        'Staand: beeld op volle breedte met de speler eronder, op donker. De voorbeeldplaatjes worden stipjes; vegen over het beeld bladert.',
        'De vergrootknop opent het beeld schermvullend, net als in de studio.',
      ],
      nums: [['Beeld liggend', '155×85', '446×251']],
    },
    {
      id: 'pres', nr: 10, title: 'Presenteren en luisteren: het beeld is de hoofdzaak',
      now: [['l', 'liggend-844x390/p-09-docent-presenteren-storyboard.jpg', 'Liggend, nu'], ['p', 'staand-390x844/p-09-docent-presenteren-storyboard.jpg', 'Staand, nu']],
      mocks: [['l', 'presL', 'Liggend, voorstel'], ['p', 'presP', 'Staand, voorstel']],
      problem: 'Liggend vullen de complimentknoppen en de lijst met inzendingen het scherm; het beeld is een strook met een half afgesneden titel. Staand kapt de titel af en blijft er onder de tijdlijn een groot leeg vlak.',
      points: [
        'Liggend: het beeld schermvullend, alles anders zweeft erop in één balk onderin (vorige, afspelen, compliment, montagelijn).',
        'De lijst met inzendingen schuift er van rechts overheen als je op het lijsticoon of de rand tikt, en gaat weer weg na een keuze.',
        'Complimenten zitten liggend achter één knop, staand in een rij die je opzij veegt.',
        'Staand: beeld bovenaan, titel en compliment eronder, inzendingen in een la van onderen.',
        'Dit geldt voor alle vier de modi: deellink, album, klasgenoten en docent.',
      ],
      nums: [['Beeld liggend', '±240×110 strook', '693×390']],
    },
    {
      id: 'vensters', nr: 11, title: 'Vensters en meldingen: een paneel van onderen',
      now: [['l', 'liggend-844x390/d-42-album-delen.jpg', 'Liggend, nu'], ['p', 'staand-390x844/d-42-album-delen.jpg', 'Staand, nu']],
      mocks: [['p', 'sheetP', 'Staand, voorstel'], ['l', 'sheetL', 'Liggend, voorstel']],
      problem: 'Liggend passen veel vensters niet: codebord-instellingen 131px te hoog, opdrachtkaart, "Zoals leerlingen het zien" en praatplaat delen moeten scrollen voordat je bij de knoppen komt. De klascode-overlay heeft een Sluiten-knop over de ESC-regel.',
      points: [
        'Staand: elk venster is een paneel van onderen (op duimhoogte), met een grijper om het weg te vegen.',
        'Liggend: het venster is de volle hoogte en zo breed als nodig, inhoud in twee kolommen waar dat kan.',
        'De hoofdknop staat altijd vast onderaan en scrollt nooit weg; Sluiten (kruisje) staat altijd rechtsboven, los van andere tekst.',
        'Dit is één onderdeel (de Modal), dus het werkt in één keer voor leerling en docent.',
      ],
      nums: [['Vensters die liggend scrollen voor de knop', '6+', '0']],
    },
  ];

  const RULES = [
    ['Het beeld is de baas', 'Platen, kaarten en storyboards krijgen alle ruimte. Knoppen zweven erop in plaats van eronder of erboven.'],
    ['Liggend: kijken links, doen rechts', 'Een vaste kolom van 140–180px rechts of links voor recorder, geluiden of stappen. Nooit balken boven en onder.'],
    ['Staand: duimzone onderaan', 'Wat je vaak doet (afspelen, kiezen, verder) zit onderaan. Kop bovenaan blijft één smalle balk.'],
    ['Minstens 44px', 'Elk tikdoel minstens 44×44px; tekst minstens 12px. Nu zijn veel knoppen 32px.'],
    ['Liggend herkennen aan de hoogte', 'De app kijkt nu alleen naar de breedte, daarom krijgt een liggende telefoon de tabletmaten. Voortaan: lage schermen (hoogte onder 540px) krijgen de compacte indeling. Die regel bestaat al in de code (short:), maar wordt bijna niet gebruikt.'],
    ['Extra scherm in plaats van proppen', 'Geluiden kiezen, clip bewerken, sequencer en vervormen openen als la of volledig scherm, met één duidelijke "Klaar".'],
  ];

  const KEY = 'soundscout-mobiel-voorstel-v1';
  let store = { general: '', items: {} };
  try { store = { ...store, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* leeg */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* vol */ } $('#saved').textContent = 'Bewaard ' + new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }); };
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function fig(kind, src, cap) {
    return `<figure class="fig ${kind}"><figcaption>${esc(cap)}<span class="tag">nu</span></figcaption><button data-img="${esc(SH + src)}" data-cap="${esc(cap)}"><img loading="lazy" src="${esc(SH + src)}" alt="${esc(cap)}"></button></figure>`;
  }
  function mock(kind, key, cap) {
    return `<figure class="fig"><figcaption>${esc(cap)}<span class="tag new">voorstel</span></figcaption><button data-mock="${key}" data-cap="${esc(cap)}"><div class="scale ${kind}">${window.MOCKS[key]}</div></button></figure>`;
  }
  const CH = [['akkoord', 'Akkoord'], ['aanpassen', 'Akkoord met aanpassing'], ['niet', 'Niet doen']];

  function render() {
    $('#rules').innerHTML = RULES.map(([b, s]) => `<div class="rule"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
    $('#toc').innerHTML = PROPS.map((p) => `<a href="#v-${p.id}">${p.nr}. ${esc(p.title.split(':')[0])}</a>`).join('');
    $('#props').innerHTML = PROPS.map((p) => {
      const st = store.items[p.id] || {};
      return `<section class="card prop" id="v-${p.id}">
        <div>
          <div class="nr">Voorstel ${p.nr}</div>
          <h2>${esc(p.title)}</h2>
          <h3>Wat er nu misgaat</h3><p>${esc(p.problem)}</p>
          <h3>Voorstel (cijfers staan ook in de schetsen)</h3>
          <ol>${p.points.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
          <h3>In getallen</h3>
          <div class="nums">${p.nums.map(([a, b, c]) => `<div class="num"><span>${esc(a)}</span><span class="was">${esc(b)}</span><span class="arrow">→</span><span class="now">${esc(c)}</span></div>`).join('')}</div>
          <div class="choice" data-id="${p.id}">
            ${p.q ? `<div class="question"><b>Vraag:</b> ${esc(p.q)}</div>` : ''}
            <div class="chips">${CH.map(([k, l]) => `<button class="chip" data-choice="${k}" aria-pressed="${st.choice === k}">${l}</button>`).join('')}</div>
            <textarea placeholder="Wat wil je anders of beter?" aria-label="Opmerking bij voorstel ${p.nr}">${esc(st.text || '')}</textarea>
          </div>
        </div>
        <div class="vis">
          <div class="row">${p.mocks.map(([k, key, cap]) => mock(k, key, cap)).join('')}</div>
          <div class="row">${p.now.map(([k, src, cap]) => fig(k, src, cap)).join('')}</div>
        </div>
      </section>`;
    }).join('');
  }

  function exportText() {
    const out = [`# Mobiel indelingsvoorstel SoundScout: reactie (${new Date().toLocaleDateString('nl-NL')})`, ''];
    if (store.general.trim()) out.push('## Algemeen', '', store.general.trim(), '');
    for (const p of PROPS) {
      const st = store.items[p.id];
      if (!st || (!st.choice && !st.text?.trim())) continue;
      out.push(`## ${p.nr}. ${p.title}`, `_${st.choice ? CH.find((c) => c[0] === st.choice)[1] : 'geen keuze'}_`);
      if (st.text?.trim()) out.push(st.text.trim());
      out.push('');
    }
    if (out.length <= 2) out.push('_Nog geen reacties._');
    return out.join('\n');
  }
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => { t.hidden = true; }, 2600); }

  render();
  $('#general').value = store.general;
  $('#general').addEventListener('input', (e) => { store.general = e.target.value; save(); });
  $('#props').addEventListener('click', (e) => {
    const c = e.target.closest('[data-choice]');
    if (c) {
      const id = c.closest('.choice').dataset.id;
      const st = (store.items[id] ??= {});
      st.choice = st.choice === c.dataset.choice ? '' : c.dataset.choice;
      c.parentElement.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.choice === st.choice)));
      save();
      return;
    }
    const b = e.target.closest('[data-img],[data-mock]');
    if (b) openLb(b);
  });
  $('#props').addEventListener('input', (e) => {
    if (e.target.tagName !== 'TEXTAREA') return;
    const id = e.target.closest('.choice').dataset.id;
    (store.items[id] ??= {}).text = e.target.value; save();
  });
  $('#copy').addEventListener('click', async () => {
    const text = exportText();
    try { await navigator.clipboard.writeText(text); toast('Gekopieerd. Plak het in het gesprek met Claude.'); }
    catch {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); toast(ok ? 'Gekopieerd.' : 'Kopiëren lukte niet; gebruik Download.');
    }
  });
  $('#download').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([exportText()], { type: 'text/markdown' }));
    a.download = `mobiel-voorstel-reactie-${new Date().toISOString().slice(0, 10)}.md`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  // --- Vergroting ---
  let list = [], idx = 0;
  function openLb(el) {
    list = [...document.querySelectorAll('#props [data-img], #props [data-mock]')];
    idx = list.indexOf(el); show(); $('#lightbox').hidden = false; $('#lb-close').focus();
  }
  function show() {
    const el = list[idx]; if (!el) return;
    const host = $('#lb-host');
    if (el.dataset.mock) {
      const html = window.MOCKS[el.dataset.mock];
      const land = html.startsWith('<div class="m l"');
      const w = land ? 844 : 390, h = land ? 390 : 844;
      const s = Math.min((innerWidth - 280) / w, (innerHeight - 110) / h, 1.3);
      host.innerHTML = `<div class="mockhost" style="width:${w * s}px;height:${h * s}px"><div style="transform:scale(${s});transform-origin:top left">${html}</div></div>`;
    } else host.innerHTML = `<img src="${el.dataset.img}" alt="${esc(el.dataset.cap)}">`;
    $('#lb-cap').textContent = `${el.dataset.cap} (${idx + 1}/${list.length})`;
  }
  const close = () => { $('#lightbox').hidden = true; };
  $('#lb-close').addEventListener('click', close);
  $('#lb-prev').addEventListener('click', () => { idx = (idx - 1 + list.length) % list.length; show(); });
  $('#lb-next').addEventListener('click', () => { idx = (idx + 1) % list.length; show(); });
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') close(); });
  addEventListener('keydown', (e) => {
    if ($('#lightbox').hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') $('#lb-next').click();
    if (e.key === 'ArrowLeft') $('#lb-prev').click();
  });
})();
