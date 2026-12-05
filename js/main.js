/* =====================================================================
   main.js – baut die Seite aus produkte.js auf und steuert
   Menü, Anfrageliste und Formular.
   ===================================================================== */
(function () {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const E = window.EINSTELLUNGEN;
  const K = window.KATEGORIEN;
  const P = window.PRODUKTE;
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const katById = Object.fromEntries(K.map((k) => [k.id, k]));
  // Einträge der Anfrage: "id" oder – bei Größen/Sorten – "id|Nummer"
  const schluessel = (p, i = 0) => (p.optionen ? `${p.id}|${i}` : p.id);
  const ausSchluessel = (key) => { const [id, i] = key.split('|'); return [byId[id], i === undefined ? -1 : +i]; };
  const nameVon = (key) => { const [p, i] = ausSchluessel(key); return i >= 0 ? `${p.name} (${p.optionen[i][0]})` : p.name; };
  const einheitVon = (p) => p.einheit || (katById[p.kategorie] || {}).einheit || 'Port.';
  const startVon = (p) => p.start || (einheitVon(p) === 'Port.' ? 10 : (katById[p.kategorie] || {}).start || 10);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const HINTS = {
    bowl: ['Antippen: Zutaten ansehen', 'Nochmal tippen: zurück in die Schale'],
    wrap: ['Antippen: Wrap aufrollen', 'Nochmal tippen: wieder einrollen'],
    sandwich: ['Antippen: Sandwich zerlegen', 'Nochmal tippen: zusammenklappen'],
  };

  /* ---------- Hero: Kacheln zu den Stationen ---------- */
  const animiert = (p) => p.typ !== 'einfach';
  const first = (kat) => P.find((p) => p.kategorie === kat && animiert(p));
  const stationName = (k) => k.station || k.name;

  $('#kategorie-kacheln').innerHTML = K.filter((k) => first(k.id)).map((k) => {
    const p = first(k.id);
    return `<a class="kachel" href="#${k.id}">
      <span class="kachel-bild">${p ? Food.render(p, { deko: true, crop: true }) : ''}</span>
      <span class="kachel-name">${esc(stationName(k))}</span>
    </a>`;
  }).join('');

  /* ---------- Kategorie-Leiste über dem Angebot ---------- */
  $('#kat-links').innerHTML = K.map((k) => `<a href="#${k.id}">${esc(stationName(k))}</a>`).join('');

  /* ---------- Angebot ---------- */
  const MERKMAL = { vegan: 'Vegan', vegetarisch: 'Vegetarisch', scharf: 'Scharf', warm: 'Warm' };
  const badges = (p) => (p.merkmale || []).map((m) => `<span class="merkmal m-${esc(m)}">${esc(MERKMAL[m] || m)}</span>`).join('');
  const preisVon = (p, i = 0) => (p.optionen ? p.optionen[i][1] : p.preis);
  const preisHtml = (p) => {
    const pr = preisVon(p);
    if (!pr) return '<span class="preis">Preis auf Anfrage</span>';
    const klein = [E.preisZusatz, p.preisInfo].filter(Boolean).join(' · ');
    return `<span class="preis"><span class="preis-wert">${esc(pr)}</span>${klein ? ` <small>${esc(klein)}</small>` : ''}</span>`;
  };
  const optionenHtml = (p) => p.optionen ? `<div class="optionen" role="radiogroup" aria-label="${esc(p.optionenTitel || 'Größe')} ${esc(p.name)}">
      ${p.optionen.map(([name], i) => `<label class="option"><input type="radio" name="opt" value="${i}" form="f-${p.id}"${i ? '' : ' checked'}><span>${esc(name)}</span></label>`).join('')}
    </div>` : '';
  const hinzuForm = (p) => `<form class="hinzu" id="f-${p.id}" data-id="${p.id}">
      <label><span class="sr-only">Anzahl ${esc(p.name)}</span>
        <input type="number" name="menge" min="1" max="999" value="${startVon(p)}" inputmode="numeric">
      </label>
      <span class="hinzu-einheit">${esc(einheitVon(p))}</span>
      <button class="btn btn-klein" type="submit">+ Zur Anfrage</button>
    </form>`;

  function karte(p) {
    const [h1, h2] = HINTS[p.typ] || HINTS.bowl;
    const merkmale = badges(p);
    const dm = (p.merkmale || []).concat((katById[p.kategorie] || {}).immer ? ['immer'] : []).join(' ');
    const hinweis = p.hinweis ? `<p class="produkt-hinweis">${esc(p.hinweis)}</p>` : '';
    if (p.typ === 'einfach') {
      return `<article class="snack reveal" id="p-${p.id}" data-merkmale="${dm}">
        <div class="produkt-titel"><h3>${esc(p.name)}</h3>${merkmale}</div>
        ${p.beschreibung ? `<p>${esc(p.beschreibung)}</p>` : ''}${hinweis}
        ${optionenHtml(p)}
        <div class="produkt-fuss">${preisHtml(p)}${hinzuForm(p)}</div>
      </article>`;
    }
    return `<article class="produkt reveal" id="p-${p.id}" data-merkmale="${dm}">
      <div class="stage" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(p.name)} – ${esc(h1)}">
        ${Food.render(p)}
        <span class="hint" data-open="${esc(h1)}" data-close="${esc(h2)}">${esc(h1)}</span>
      </div>
      <div class="produkt-info">
        <div class="produkt-titel"><h3>${esc(p.name)}</h3>${merkmale}</div>
        <p>${esc(p.beschreibung)}</p>
        <p class="zutaten"><strong>Zutaten:</strong> ${Food.zutatenNamen(p).map(esc).join(', ')}</p>${hinweis}
        ${optionenHtml(p)}
        <div class="produkt-fuss">
          ${preisHtml(p)}
          ${hinzuForm(p)}
        </div>
      </div>
    </article>`;
  }

  // Lampen über jeder Station (Position in %, Typ, Seillänge)
  const LAMPEN = [[12, 'rund', 40], [24, 'lang', 10], [78, 'lang', 26], [90, 'rund', 56]];
  const lampen = () => `<div class="lampen" aria-hidden="true">${LAMPEN.map(([x, typ, seil], i) =>
    `<span class="lampe lampe-${typ}" style="--x:${x}%;--seil:${seil}px;--v:${(i * 1.7).toFixed(1)}s"></span>`).join('')}</div>`;

  $('#angebot-inhalt').innerHTML = K.map((k) => {
    const prods = P.filter((p) => p.kategorie === k.id);
    const nurSnacks = prods.every((p) => p.typ === 'einfach');
    return `<section class="kategorie station" id="${k.id}" aria-labelledby="h-${k.id}">
      <div class="station-wand">
        ${lampen()}
        <div class="wrap">
          <div class="station-schild reveal">
            <p class="eyebrow">${esc(k.name)} · ${esc(k.untertitel)}</p>
            <h2 id="h-${k.id}">${esc(stationName(k))}</h2>
            <p class="lead">${esc(k.text)}</p>
          </div>
        </div>
      </div>
      <div class="theke${nurSnacks ? ' theke-snacks' : ''}">
        <div class="wrap theke-innen">
          ${nurSnacks ? '' : `<button type="button" class="theke-pfeil zurueck" aria-label="Vorherige Gerichte">‹</button>
          <button type="button" class="theke-pfeil weiter" aria-label="Weitere Gerichte">›</button>`}
          <div class="${nurSnacks ? 'snacks' : 'produkte theke-reihe'}">${prods.map(karte).join('')}</div>
        </div>
      </div>
    </section>`;
  }).join('');

  // Pfeile an der Theke: eine Karte weiter/zurück
  $$('.theke-innen').forEach((t) => {
    const reihe = $('.theke-reihe', t);
    if (!reihe) return;
    const pruefen = () => {
      const max = reihe.scrollWidth - reihe.clientWidth - 4;
      t.classList.toggle('kann-zurueck', reihe.scrollLeft > 4);
      t.classList.toggle('kann-weiter', reihe.scrollLeft < max);
    };
    t.addEventListener('click', (e) => {
      const b = e.target.closest('.theke-pfeil');
      if (!b) return;
      const karte = $('.produkt:not([hidden])', reihe);
      const schritt = karte ? karte.getBoundingClientRect().width + 22 : 400;
      reihe.scrollBy({ left: b.classList.contains('weiter') ? schritt : -schritt, behavior: 'smooth' });
    });
    reihe.addEventListener('scroll', pruefen, { passive: true });
    window.addEventListener('resize', pruefen);
    t._pruefen = pruefen;
    pruefen();
  });

  $$('.stage').forEach(Food.attach);

  /* ---------- Filter: Alle / Vegetarisch / Vegan ---------- */
  $('#filter').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    const fl = btn.dataset.filter;
    $$('#filter button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    $$('.produkt, .snack').forEach((el) => {
      const m = el.dataset.merkmale.split(' ');
      const ok = fl === 'alle' || m.includes('immer') || m.includes(fl) || (fl === 'vegetarisch' && m.includes('vegan'));
      el.hidden = !ok;
      if (ok) el.classList.add('drin');
    });
    $$('.kategorie').forEach((sec) => { sec.hidden = !sec.querySelector('.produkt:not([hidden]), .snack:not([hidden])'); });
    $$('.theke-innen').forEach((t) => t._pruefen && t._pruefen());
  });

  // aktive Kategorie in der Leiste hervorheben
  if ('IntersectionObserver' in window) {
    const katIo = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      $$('#kat-links a').forEach((a) => a.classList.toggle('aktiv', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('.kategorie').forEach((sec) => katIo.observe(sec));
  }

  // Größe/Sorte gewechselt → Preis in der Karte anpassen
  document.addEventListener('change', (e) => {
    const r = e.target.closest('.optionen input');
    if (!r) return;
    const karte = r.closest('.produkt, .snack');
    const p = byId[karte.id.slice(2)];
    const w = $('.preis-wert', karte);
    if (w) w.textContent = preisVon(p, +r.value);
  });

  /* ---------- Anfrageliste ---------- */
  const auswahl = new Map();

  function zeigeAuswahl() {
    const liste = $('#auswahl-liste');
    const summe = [...auswahl.values()].reduce((a, b) => a + b, 0);
    $$('.anfrage-zahl').forEach((el) => {
      el.textContent = summe;
      el.hidden = summe === 0;
    });
    if (!auswahl.size) {
      liste.innerHTML = `<li class="leer">Noch nichts ausgewählt. Wähle oben im <a href="#angebot">Angebot</a> deine Gerichte aus – oder schreib uns einfach, was du dir vorstellst.</li>`;
      return;
    }
    let portionen = 0, weitere = 0;
    auswahl.forEach((m, key) => { if (einheitVon(ausSchluessel(key)[0]) === 'Port.') portionen += m; else weitere += m; });
    const gesamt = [portionen ? `${portionen} Portionen` : '', weitere ? `${weitere} weitere Artikel` : ''].filter(Boolean).join(' + ');
    liste.innerHTML = [...auswahl].map(([key, menge]) => `
      <li>
        <span class="auswahl-name">${esc(nameVon(key))}</span>
        <input type="number" min="1" max="999" value="${menge}" data-menge="${esc(key)}" aria-label="Anzahl ${esc(nameVon(key))}">
        <button type="button" class="entfernen" data-weg="${esc(key)}" aria-label="${esc(nameVon(key))} entfernen">×</button>
      </li>`).join('') +
      `<li class="summe"><span>Gesamt</span><strong>${gesamt}</strong></li>`;
  }

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('.hinzu');
    if (!form) return;
    e.preventDefault();
    const menge = Math.max(1, parseInt(form.menge.value, 10) || 1);
    const p = byId[form.dataset.id];
    const opt = form.elements.namedItem('opt');
    const key = schluessel(p, opt ? +opt.value : 0);
    auswahl.set(key, (auswahl.get(key) || 0) + menge);
    zeigeAuswahl();
    toast(`${menge} × ${nameVon(key)} zur Anfrage hinzugefügt`);
  });

  $('#auswahl-liste').addEventListener('change', (e) => {
    const id = e.target.dataset.menge;
    if (!id) return;
    auswahl.set(id, Math.max(1, parseInt(e.target.value, 10) || 1));
    zeigeAuswahl();
  });
  $('#auswahl-liste').addEventListener('click', (e) => {
    const id = e.target.dataset.weg;
    if (!id) return;
    auswahl.delete(id);
    zeigeAuswahl();
  });
  zeigeAuswahl();

  /* ---------- Mengenrechner ---------- */
  const R = window.RECHNER;
  const GRUPPEN = {
    schale: { name: 'Salate & Bowls', kats: ['salate', 'bowls', 'curries'] },
    hand: { name: 'Wraps & Sandwiches', kats: ['wraps', 'flatbreads', 'sandwiches'] },
    sweets: { name: 'Sweets', kats: ['sweets'] },
  };
  const hat = (p, m) => (p.merkmale || []).includes(m);
  const istVeg = (p) => hat(p, 'vegetarisch') || hat(p, 'vegan');
  // Produkte einer Gruppe abwechselnd aus den Kategorien (Salat, Bowl, Salat, Bowl …), warme Gerichte zuletzt
  function pool(kats) {
    const listen = kats.map((k) => P.filter((p) => p.kategorie === k));
    const out = [];
    for (let i = 0; listen.some((l) => l[i]); i++) listen.forEach((l) => l[i] && out.push(l[i]));
    const spaeter = (p) => (hat(p, 'warm') || hat(p, 'scharf') || p.kategorie === 'curries' ? 1 : 0);
    return out.sort((a, b) => spaeter(a) - spaeter(b));
  }
  // n Portionen gleichmäßig auf ein paar Gerichte verteilen
  function verteile(n, kandidaten, ziel, proGericht) {
    if (n <= 0 || !kandidaten.length) return;
    // Gerichte, die noch nicht im Vorschlag sind, kommen zuerst – für mehr Abwechslung
    kandidaten = kandidaten.filter((p) => !ziel.has(p.id)).concat(kandidaten.filter((p) => ziel.has(p.id)));
    const k = Math.max(1, Math.min(kandidaten.length, 4, Math.ceil(n / proGericht)));
    for (let i = 0; i < k; i++) {
      const m = Math.floor(n / k) + (i < n % k ? 1 : 0);
      if (m) ziel.set(kandidaten[i].id, (ziel.get(kandidaten[i].id) || 0) + m);
    }
  }
  function berechne(e) {
    const a = R.anlaesse.find((x) => x.id === e.anlass) || R.anlaesse[0];
    const faktor = e.puffer ? 1 + R.puffer : 1;
    const ergebnis = [];
    for (const [g, def] of Object.entries(GRUPPEN)) {
      if (g === 'sweets' && !e.sweets) continue;
      const gesamt = Math.ceil(e.personen * a[g] * faktor);
      if (!gesamt) continue;
      const alle = pool(def.kats);
      const vegan = Math.min(gesamt, Math.ceil(gesamt * e.vegan / e.personen));
      const veg = Math.min(gesamt - vegan, Math.ceil(gesamt * e.veg / e.personen));
      const rest = gesamt - vegan - veg;
      const posten = new Map();
      const proGericht = g === 'sweets' ? 8 : 6;
      const veganPool = alle.filter((p) => hat(p, 'vegan'));
      const vegPool = alle.filter((p) => hat(p, 'vegetarisch')).concat(veganPool);
      verteile(vegan, veganPool.length ? veganPool : vegPool, posten, proGericht);
      verteile(veg, vegPool, posten, proGericht);
      // Alle anderen: erst die Gerichte mit Fleisch/Fisch, dann der Rest – für Abwechslung
      verteile(rest, alle.filter((p) => !istVeg(p)).concat(alle.filter(istVeg)), posten, proGericht);
      ergebnis.push({ gruppe: def.name, gesamt, posten: [...posten] });
    }
    return { anlass: a, ergebnis };
  }

  const rf = $('#rechner-form');
  const rIn = { personen: $('#r-personen'), regler: $('#r-personen-regler'), veg: $('#r-veg'), vegan: $('#r-vegan'), sweets: $('#r-sweets'), puffer: $('#r-puffer') };
  $('#r-anlaesse').innerHTML = R.anlaesse.map((a, i) => `
    <label class="r-anlass"><input type="radio" name="anlass" value="${esc(a.id)}"${i ? '' : ' checked'}>
      <span><strong>${esc(a.name)}</strong><small>${esc(a.text)}</small></span></label>`).join('');
  rIn.personen.value = rIn.regler.value = R.startPersonen;

  const zahl = (el, min, max) => Math.min(max, Math.max(min, parseInt(el.value, 10) || 0));
  let letzterVorschlag = null;

  function zeigeRechner() {
    const personen = Math.max(1, zahl(rIn.personen, 1, 999));
    const vegan = zahl(rIn.vegan, 0, personen);
    const veg = zahl(rIn.veg, 0, personen - vegan);
    const e = { personen, vegan, veg, anlass: (rf.anlass.value || R.anlaesse[0].id), sweets: rIn.sweets.checked, puffer: rIn.puffer.checked };
    const { anlass, ergebnis } = berechne(e);
    letzterVorschlag = { personen, ergebnis };
    const bild = (p) => p.typ === 'einfach'
      ? `<span class="r-bild r-bild-leer" aria-hidden="true">${esc(p.name.charAt(0))}</span>`
      : `<span class="r-bild" aria-hidden="true">${Food.render(p, { deko: true, crop: true })}</span>`;
    const summe = ergebnis.reduce((a, g) => a + g.gesamt, 0);
    $('#rechner-ergebnis').innerHTML = `
      <p class="r-titel">Unser Vorschlag für <strong>${personen} ${personen === 1 ? 'Person' : 'Personen'}</strong> · ${esc(anlass.name)}</p>
      <div class="r-zahlen">${ergebnis.map((g) => `<div><strong>${g.gesamt}</strong><span>${esc(g.gruppe)}</span></div>`).join('')}</div>
      ${ergebnis.map((g) => `
        <h4>${esc(g.gruppe)}</h4>
        <ul class="r-liste">${g.posten.map(([id, m]) => `
          <li>${bild(byId[id])}<span class="r-name">${esc(byId[id].name)}${badges(byId[id])}</span><span class="r-menge">${m}×</span></li>`).join('')}
        </ul>`).join('')}
      <div class="r-fuss">
        <button type="button" class="btn" id="r-uebernehmen">Vorschlag übernehmen (${summe} Portionen)</button>
        <p class="r-hinweis">Das ist eine Faustregel. Gerichte und Mengen kannst du danach in der Anfrage noch ändern – wir beraten dich auch gern persönlich.</p>
      </div>`;
  }

  rIn.regler.addEventListener('input', () => { rIn.personen.value = rIn.regler.value; zeigeRechner(); });
  rf.addEventListener('input', (ev) => {
    if (ev.target === rIn.regler) return;
    if (ev.target === rIn.personen) rIn.regler.value = Math.min(150, Math.max(5, zahl(rIn.personen, 1, 999)));
    zeigeRechner();
  });
  rf.addEventListener('submit', (ev) => ev.preventDefault());
  $('#rechner-ergebnis').addEventListener('click', (ev) => {
    if (!ev.target.closest('#r-uebernehmen') || !letzterVorschlag) return;
    let n = 0;
    letzterVorschlag.ergebnis.forEach((g) => g.posten.forEach(([id, m]) => { const key = schluessel(byId[id]); auswahl.set(key, (auswahl.get(key) || 0) + m); n += m; }));
    $('#f-personen').value = letzterVorschlag.personen;
    zeigeAuswahl();
    toast(`${n} Portionen für ${letzterVorschlag.personen} Personen übernommen`);
  });
  zeigeRechner();

  /* ---------- Kleine Meldung unten ---------- */
  let toastTimer;
  function toast(text) {
    const el = $('#toast');
    el.innerHTML = `${esc(text)} <a href="#anfrage">Zur Anfrage →</a>`;
    el.classList.add('sichtbar');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('sichtbar'), 3200);
  }

  /* ---------- Anfrage-Formular → E-Mail ---------- */
  $('#anfrage-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const zeilen = [...auswahl].map(([key, m]) => `- ${m} × ${nameVon(key)}`);
    const text = [
      'Hallo,',
      '',
      'ich möchte gerne ein Catering anfragen:',
      '',
      `Datum: ${d.get('datum') || '-'}   Uhrzeit: ${d.get('uhrzeit') || '-'}`,
      `Personen: ${d.get('personen') || '-'}`,
      `Lieferung/Abholung: ${d.get('art') || '-'}`,
      `Adresse: ${d.get('adresse') || '-'}`,
      '',
      'Auswahl:',
      zeilen.length ? zeilen.join('\n') : '- (noch keine Auswahl – bitte beraten)',
      '',
      `Nachricht: ${d.get('nachricht') || '-'}`,
      '',
      `${d.get('name')}${d.get('firma') ? ' (' + d.get('firma') + ')' : ''}`,
      `E-Mail: ${d.get('email')}`,
      `Telefon: ${d.get('telefon') || '-'}`,
    ].join('\n');
    const betreff = `Catering-Anfrage für den ${d.get('datum') || '?'} (${d.get('personen') || '?'} Personen)`;
    window.location.href = `mailto:${E.email}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`;
  });

  // Datum: frühestens morgen
  const morgen = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  $('#f-datum').min = morgen;

  /* ---------- Kontaktdaten aus EINSTELLUNGEN ---------- */
  $$('[data-email]').forEach((a) => { a.href = `mailto:${E.email}`; a.textContent = E.email; });
  $$('[data-telefon]').forEach((a) => { a.href = `tel:${E.telefon.replace(/\s/g, '')}`; a.textContent = E.telefon; });
  $$('[data-ort]').forEach((el) => { el.textContent = E.ort; });
  $$('[data-preishinweis]').forEach((el) => { el.textContent = E.preisHinweis || ''; el.hidden = !E.preisHinweis; });
  $('#jahr').textContent = new Date().getFullYear();

  /* ---------- Menü (Handy) ---------- */
  const navToggle = $('#nav-toggle');
  navToggle.addEventListener('click', () => {
    const offen = document.body.classList.toggle('menue-offen');
    navToggle.setAttribute('aria-expanded', String(offen));
  });
  $$('.nav-links a').forEach((a) => a.addEventListener('click', () => {
    document.body.classList.remove('menue-offen');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- Kopfzeile beim Scrollen ---------- */
  const kopf = $('.kopf');
  const onScroll = () => kopf.classList.toggle('gescrollt', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Store-Effekte: Hereinlaufen, Panorama, Gerichte setzen sich zusammen ---------- */
  const wenigBewegung = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = $('.hero');
  const pano = $('#panorama');
  let tick = false;
  function storeScroll() {
    tick = false;
    const vh = window.innerHeight;
    // Hero: beim Scrollen "in den Laden hineinlaufen"
    const h = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight || vh)));
    hero.style.setProperty('--rein', h.toFixed(3));
    // Panorama: seitlich umschauen, solange es im Bild ist
    const r = pano.getBoundingClientRect();
    if (r.bottom > 0 && r.top < vh) {
      const t = 1 - (r.bottom / (vh + r.height));
      pano.style.setProperty('--pan', Math.min(1, Math.max(0, t)).toFixed(3));
    }
  }
  if (!wenigBewegung) {
    window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(storeScroll); } }, { passive: true });
    storeScroll();
    requestAnimationFrame(() => document.body.classList.add('geladen'));
  } else {
    document.body.classList.add('geladen');
  }

  // Gerichte setzen sich zusammen, wenn sie zum ersten Mal ins Bild kommen
  if (!wenigBewegung && 'IntersectionObserver' in window) {
    const zusammen = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const st = en.target;
      zusammen.unobserve(st);
      if (st.classList.contains('is-open')) return;
      st.classList.add('sofort', 'is-open');
      void st.offsetWidth; // ohne Animation in den "zerlegten" Zustand springen
      requestAnimationFrame(() => st.classList.remove('sofort'));
      // erst wenn die Karte eingeblendet ist, fliegen die Zutaten zusammen
      setTimeout(() => st.classList.remove('is-open'), 550);
    }), { threshold: 0.6 });
    $$('.stage').forEach((st) => zusammen.observe(st));
  }

  /* ---------- Sanftes Einblenden ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('drin'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('drin'));
  }
})();
