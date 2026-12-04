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
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const HINTS = {
    bowl: ['Antippen: Zutaten ansehen', 'Nochmal tippen: zurück in die Schale'],
    wrap: ['Antippen: Wrap aufrollen', 'Nochmal tippen: wieder einrollen'],
    sandwich: ['Antippen: Sandwich zerlegen', 'Nochmal tippen: zusammenklappen'],
  };

  /* ---------- Hero: Deko im Hintergrund + Kategorie-Kacheln ---------- */
  const animiert = (p) => p.typ !== 'einfach';
  const first = (kat) => P.find((p) => p.kategorie === kat && animiert(p));
  // Hintergrund: echte Fotos bevorzugen – sonst je Kategorie ein gezeichnetes Gericht
  const fotos = P.filter((p) => p.foto && animiert(p));
  const deko = fotos.length >= 4
    ? [fotos[0], fotos[3], fotos[1], fotos[fotos.length - 1]]
    : [first('salate'), first('wraps'), first('sandwiches'), first('bowls')];
  $('#hero-deko').innerHTML = deko.map((p, i) =>
    p ? `<div class="deko d${i + 1}">${Food.render(p, { deko: true, crop: true })}</div>` : '').join('');

  $('#kategorie-kacheln').innerHTML = K.filter((k) => first(k.id)).map((k) => {
    const p = first(k.id);
    return `<a class="kachel" href="#${k.id}">
      <span class="kachel-bild">${p ? Food.render(p, { deko: true, crop: true }) : ''}</span>
      <span class="kachel-name">${esc(k.name)}</span>
    </a>`;
  }).join('');

  /* ---------- Kategorie-Leiste über dem Angebot ---------- */
  $('#kat-links').innerHTML = K.map((k) => `<a href="#${k.id}">${esc(k.name)}</a>`).join('');

  /* ---------- Angebot ---------- */
  const MERKMAL = { vegan: 'Vegan', vegetarisch: 'Vegetarisch', scharf: 'Scharf', warm: 'Warm' };
  const badges = (p) => (p.merkmale || []).map((m) => `<span class="merkmal m-${esc(m)}">${esc(MERKMAL[m] || m)}</span>`).join('');
  const hinzuForm = (p) => `<form class="hinzu" data-id="${p.id}">
      <label><span class="sr-only">Portionen ${esc(p.name)}</span>
        <input type="number" name="menge" min="1" max="999" value="10" inputmode="numeric">
      </label>
      <span class="hinzu-einheit">Port.</span>
      <button class="btn btn-klein" type="submit">+ Zur Anfrage</button>
    </form>`;

  function karte(p) {
    const [h1, h2] = HINTS[p.typ] || HINTS.bowl;
    const merkmale = badges(p);
    if (p.typ === 'einfach') {
      return `<article class="snack reveal" id="p-${p.id}" data-merkmale="${(p.merkmale || []).join(' ')}">
        <div class="produkt-titel"><h3>${esc(p.name)}</h3>${merkmale}</div>
        ${p.beschreibung ? `<p>${esc(p.beschreibung)}</p>` : ''}
        <div class="produkt-fuss">${hinzuForm(p)}</div>
      </article>`;
    }
    return `<article class="produkt reveal" id="p-${p.id}" data-merkmale="${(p.merkmale || []).join(' ')}">
      <div class="stage" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(p.name)} – ${esc(h1)}">
        ${Food.render(p)}
        <span class="hint" data-open="${esc(h1)}" data-close="${esc(h2)}">${esc(h1)}</span>
      </div>
      <div class="produkt-info">
        <div class="produkt-titel"><h3>${esc(p.name)}</h3>${merkmale}</div>
        <p>${esc(p.beschreibung)}</p>
        <p class="zutaten"><strong>Zutaten:</strong> ${Food.zutatenNamen(p).map(esc).join(', ')}</p>
        <div class="produkt-fuss">
          <span class="preis">${p.preis ? esc(p.preis) : 'Preis auf Anfrage'}</span>
          ${hinzuForm(p)}
        </div>
      </div>
    </article>`;
  }

  $('#angebot-inhalt').innerHTML = K.map((k) => {
    const prods = P.filter((p) => p.kategorie === k.id);
    return `<section class="kategorie" id="${k.id}" aria-labelledby="h-${k.id}">
      <div class="wrap">
        <div class="kat-kopf reveal">
          <p class="eyebrow">${esc(k.untertitel)}</p>
          <h2 id="h-${k.id}">${esc(k.name)}</h2>
          <p class="lead">${esc(k.text)}</p>
        </div>
        <div class="${prods.every((p) => p.typ === 'einfach') ? 'snacks' : 'produkte'}">${prods.map(karte).join('')}</div>
      </div>
    </section>`;
  }).join('');

  $$('.stage').forEach(Food.attach);

  /* ---------- Filter: Alle / Vegetarisch / Vegan ---------- */
  $('#filter').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    const fl = btn.dataset.filter;
    $$('#filter button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    $$('.produkt, .snack').forEach((el) => {
      const m = el.dataset.merkmale.split(' ');
      const ok = fl === 'alle' || m.includes(fl) || (fl === 'vegetarisch' && m.includes('vegan'));
      el.hidden = !ok;
      if (ok) el.classList.add('drin');
    });
    $$('.kategorie').forEach((sec) => { sec.hidden = !sec.querySelector('.produkt:not([hidden]), .snack:not([hidden])'); });
  });

  // aktive Kategorie in der Leiste hervorheben
  if ('IntersectionObserver' in window) {
    const katIo = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      $$('#kat-links a').forEach((a) => a.classList.toggle('aktiv', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('.kategorie').forEach((sec) => katIo.observe(sec));
  }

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
    liste.innerHTML = [...auswahl].map(([id, menge]) => `
      <li>
        <span class="auswahl-name">${esc(byId[id].name)}</span>
        <input type="number" min="1" max="999" value="${menge}" data-menge="${id}" aria-label="Portionen ${esc(byId[id].name)}">
        <button type="button" class="entfernen" data-weg="${id}" aria-label="${esc(byId[id].name)} entfernen">×</button>
      </li>`).join('') +
      `<li class="summe"><span>Gesamt</span><strong>${summe} Portionen</strong></li>`;
  }

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('.hinzu');
    if (!form) return;
    e.preventDefault();
    const menge = Math.max(1, parseInt(form.menge.value, 10) || 1);
    const id = form.dataset.id;
    auswahl.set(id, (auswahl.get(id) || 0) + menge);
    zeigeAuswahl();
    toast(`${menge} × ${byId[id].name} zur Anfrage hinzugefügt`);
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
    const zeilen = [...auswahl].map(([id, m]) => `- ${m} × ${byId[id].name}`);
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
