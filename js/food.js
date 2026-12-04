/* =====================================================================
   food.js – gezeichnete Bowls, Salate, Wraps & Sandwiches
   und ihre Animationen:
     • Bowl/Salat  → Zutaten fliegen aus der Schüssel
     • Wrap        → Wrap rollt sich auf
     • Sandwich    → Schichten werden auseinandergezogen

   Neue Zutaten fügst du unten im Objekt "Z" (Draufsicht, für Bowls &
   Wraps) bzw. "S" (Seitenansicht, für Sandwiches) hinzu.
   ===================================================================== */
(function () {
  'use strict';

  let uid = 0;
  const f = (n) => Math.round(n * 10) / 10;

  // Kleiner Zufallsgenerator mit festem Startwert → sieht jedes Mal gleich aus
  function prng(seed) {
    let s = seed;
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  // n Dinge zufällig in einer Ellipse verteilen
  function scatter(n, rx, ry, seed, fn) {
    const r = prng(seed);
    let out = '';
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r());
      out += fn(Math.cos(a) * rx * d, Math.sin(a) * ry * d, r, i);
    }
    return out;
  }
  const at = (x, y, rot, s, inner) =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot || 0)}) scale(${s || 1})">${inner}</g>`;
  const rad = (a) => (a * Math.PI) / 180;
  const ring = (n, r, fn) => Array.from({ length: n }, (_, i) => {
    const a = rad((360 / n) * i + 20);
    return fn(Math.cos(a) * r, Math.sin(a) * r, i);
  }).join('');

  /* ---------- Bausteine ---------- */
  const LEAF = 'M0,-18 C13,-15 21,-3 17,9 C11,19 -9,19 -16,9 C-22,-3 -12,-15 0,-18Z';
  const GREENS = [['#8ccf62', '#5f9e3e'], ['#74bb4f', '#4f8f33'], ['#9bd86f', '#66a644'], ['#68ad45', '#467f2c']];
  const leaf = (x, y, rot, s, i) => at(x, y, rot, s,
    `<path d="${LEAF}" fill="${GREENS[i % 4][0]}"/><path d="M0,-14 C1,-4 0,6 -2,14" stroke="${GREENS[i % 4][1]}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);

  const ROC = 'M0,-22 C5,-17 3,-11 8,-7 C3,-4 7,2 3,8 C2,14 1,18 0,22 C-1,18 -2,14 -3,8 C-7,2 -3,-4 -8,-7 C-3,-11 -5,-17 0,-22Z';
  const roc = (x, y, rot, s, i) => at(x, y, rot, s,
    `<path d="${ROC}" fill="${i % 2 ? '#3f7d2e' : '#55963d'}"/><path d="M0,-18 L0,20" stroke="#2f6522" stroke-width="1.2"/>`);

  const tomHalf = (x, y, s) => at(x, y, 0, s,
    `<circle r="10" fill="#d93a2f"/><circle r="7.4" fill="#ef6a55"/><circle r="2.4" fill="#f6b08f"/>` +
    ring(5, 4.6, (cx, cy) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="1.6" ry="1.1" fill="#f9d77e"/>`));

  const gurk = (x, y, s) => at(x, y, 0, s,
    `<circle r="10" fill="#4f8f33"/><circle r="8.6" fill="#cfe9b4"/><circle r="5" fill="#b6dc93"/>` +
    ring(3, 2.7, (cx, cy) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="1.4" ry="1" fill="#f4f8e8"/>`));

  const avo = (x, y, rot) => at(x, y, rot, 1,
    `<path d="M-18,2 C-14,-9 12,-11 19,-2 C12,6 -10,9 -18,2Z" fill="#c5df7a" stroke="#4d7a2a" stroke-width="2.6"/>` +
    `<path d="M-12,1 C-8,-5 8,-6 13,-2 C6,2 -6,4 -12,1Z" fill="#e4efa2" opacity=".8"/>`);

  const chick = (x, y, rot) => at(x, y, rot, 1,
    `<rect x="-12" y="-7" width="24" height="14" rx="5" fill="#dca468"/><rect x="-12" y="-7" width="24" height="5" rx="3" fill="#e8bb84"/>` +
    `<path d="M-8,-6 L-3,6 M-1,-7 L4,7 M6,-6 L10,4" stroke="#9a5f2c" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`);

  const falafel = (x, y, s) => at(x, y, 0, s,
    `<circle r="10" fill="#8f5d2c"/><circle cx="-3" cy="-3" r="5" fill="#b07a3f" opacity=".6"/>` +
    `<circle cx="3" cy="2" r="1.3" fill="#5a3618"/><circle cx="-4" cy="4" r="1.1" fill="#6a8f3a"/><circle cx="5" cy="-4" r="1" fill="#6a8f3a"/><circle cx="-1" cy="6" r="1" fill="#5a3618"/>`);

  const cube = (x, y, rot, fill, edge, top) => at(x, y, rot, 1,
    `<rect x="-6" y="-6" width="12" height="12" rx="2" fill="${fill}" stroke="${edge}" stroke-width="1.2"/><rect x="-5" y="-5" width="10" height="3.5" rx="1.5" fill="${top}"/>`);

  const strip = (x, y, rot, col, len, w) => at(x, y, rot, 1,
    `<rect x="${-len / 2}" y="${-w / 2}" width="${len}" height="${w}" rx="${w / 2}" fill="${col}"/>`);

  const drizzle = (col, edge) => {
    const d = 'M-24,-8 C-16,-16 -10,4 -2,-6 C6,-16 12,4 22,-8';
    const one = (dy) => `<path transform="translate(0 ${dy})" d="${d}" fill="none" stroke="${edge}" stroke-width="7" stroke-linecap="round"/>` +
      `<path transform="translate(0 ${dy})" d="${d}" fill="none" stroke="${col}" stroke-width="4.2" stroke-linecap="round"/>`;
    return one(-2) + one(11);
  };

  const grain = (x, y, r) =>
    `<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.3" ry="1.6" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})" fill="#fffef9" stroke="#e2dac6" stroke-width=".6"/>`;
  const qdot = (x, y, r) => {
    const v = r();
    return `<circle cx="${f(x)}" cy="${f(y)}" r="1.9" fill="${v < 0.18 ? '#b4553c' : v < 0.55 ? '#c9a564' : '#dcc08a'}"/>`;
  };

  /* =====================================================================
     Z – Zutaten in der Draufsicht (für Bowls, Salate und Wraps)
     name:  Beschriftung   farbe: Farbe im Wrap-Querschnitt
     top(): Portion, wie sie aus der Bowl fliegt
     mound(): (nur Basis) – die ganze Schüssel gefüllt
     ===================================================================== */
  const Z = {
    reis: {
      name: 'Jasminreis', farbe: '#f6f1e4',
      top: () => `<ellipse rx="27" ry="17" fill="#f3eee0"/>` + scatter(30, 23, 13, 11, grain),
      mound: () => `<ellipse rx="130" ry="36" fill="#efe8d6"/><ellipse cy="-6" rx="104" ry="24" fill="#f6f1e5"/>` + scatter(170, 122, 31, 5, grain),
    },
    quinoa: {
      name: 'Quinoa', farbe: '#e3cd9c',
      top: () => `<ellipse rx="27" ry="17" fill="#e3cd9c"/>` + scatter(70, 24, 14, 13, qdot),
      mound: () => `<ellipse rx="130" ry="36" fill="#dcc391"/><ellipse cy="-6" rx="104" ry="24" fill="#e6d2a6"/>` + scatter(340, 124, 32, 3, qdot),
    },
    salat: {
      name: 'Blattsalat', farbe: '#7cc35a',
      top: () => leaf(-12, -4, -20, 1, 0) + leaf(11, -7, 30, 1, 1) + leaf(1, 8, 95, 0.95, 2) + leaf(-2, -1, 200, 0.7, 3),
      mound: () => `<ellipse rx="130" ry="36" fill="#4f8f33"/>` + scatter(36, 110, 24, 21, (x, y, r, i) => leaf(x, y - 3, r() * 360, 0.95 + r() * 0.5, i)),
    },
    rucola: {
      name: 'Rucola', farbe: '#4e8f3a',
      top: () => roc(-12, 0, -30, 1, 0) + roc(0, -4, 10, 1, 1) + roc(12, 2, 40, 1, 0) + roc(-4, 6, 80, 0.8, 1) + roc(8, -8, 120, 0.8, 0),
    },
    tomate: {
      name: 'Tomaten', farbe: '#e04a3a',
      top: () => tomHalf(-12, -4, 1) + tomHalf(10, -7, 0.95) + tomHalf(0, 8, 1.05),
    },
    gurke: {
      name: 'Gurke', farbe: '#9fd07e',
      top: () => gurk(-11, -5, 1) + gurk(10, -4, 0.95) + gurk(0, 9, 1),
    },
    avocado: {
      name: 'Avocado', farbe: '#b9d86b',
      top: () => avo(-2, -8, -8) + avo(2, 2, 4) + avo(-1, 12, -2),
    },
    haehnchen: {
      name: 'Hähnchen', farbe: '#d9a066',
      top: () => chick(-11, -6, -15) + chick(11, -5, 20) + chick(-6, 9, 8) + chick(12, 10, -25),
    },
    falafel: {
      name: 'Falafel', farbe: '#9b6a36',
      top: () => falafel(-11, -3, 1) + falafel(10, -6, 0.95) + falafel(1, 9, 1.05),
    },
    feta: {
      name: 'Feta', farbe: '#fbfaf3',
      top: () => [[-10, -6, 10], [4, -9, -15], [12, 3, 25], [-4, 6, -5], [-14, 8, 30]]
        .map(([x, y, r]) => cube(x, y, r, '#fdfcf6', '#ddd5c0', '#ffffff')).join(''),
    },
    parmesan: {
      name: 'Parmesan', farbe: '#f2e2ad',
      top: () => [[-10, -6, 0], [8, -8, 40], [10, 6, 110], [-6, 7, 200]]
        .map(([x, y, r]) => at(x, y, r, 1, `<path d="M-8,-4 L6,-7 L9,2 L-4,6Z" fill="#f2e2ad" stroke="#d6bd76" stroke-width="1"/>`)).join(''),
    },
    mozzarella: {
      name: 'Mozzarella', farbe: '#fffdf6',
      top: () => [[-10, -4], [10, -6], [0, 8]]
        .map(([x, y]) => at(x, y, 0, 1, `<circle r="11" fill="#fffdf6" stroke="#e2d9c3" stroke-width="1.4"/><circle cx="-3" cy="-3" r="4" fill="#fff"/>`)).join(''),
    },
    oliven: {
      name: 'Oliven', farbe: '#3a3035',
      top: () => [[-12, -4], [2, -9], [13, -1], [-4, 7], [9, 10]]
        .map(([x, y]) => at(x, y, 0, 1, `<circle r="6.4" fill="#2f2a2d"/><circle r="2.6" fill="#7a6d63"/>`)).join(''),
    },
    zwiebel: {
      name: 'Rote Zwiebel', farbe: '#b05a86',
      top: () => [[-8, -3, 1], [8, -2, 0.85], [0, 8, 0.7]]
        .map(([x, y, s]) => at(x, y, 0, s, `<circle r="10" fill="none" stroke="#9d3f6c" stroke-width="3.2"/><circle r="5.5" fill="none" stroke="#c77aa0" stroke-width="2.2"/>`)).join(''),
    },
    mais: {
      name: 'Mais', farbe: '#f5c93f',
      top: () => scatter(12, 16, 12, 17, (x, y, r) => at(x, y, r() * 60 - 30, 1,
        `<rect x="-2.8" y="-3.2" width="5.6" height="6.4" rx="2" fill="#f5c93f" stroke="#d6a523" stroke-width=".8"/>`)),
    },
    kichererbsen: {
      name: 'Kichererbsen', farbe: '#dcb67a',
      top: () => scatter(8, 15, 11, 23, (x, y) =>
        `<circle cx="${f(x)}" cy="${f(y)}" r="5.4" fill="#d8b173"/><circle cx="${f(x - 1.6)}" cy="${f(y - 1.6)}" r="2" fill="#ecd3a2"/>`),
    },
    edamame: {
      name: 'Edamame', farbe: '#7fb441',
      top: () => scatter(9, 15, 11, 31, (x, y, r) => at(x, y, r() * 180, 1,
        `<ellipse rx="5.5" ry="4.2" fill="#7fb441" stroke="#5e8f2c" stroke-width="1"/><ellipse cx="-1.5" cy="-1.3" rx="2" ry="1.3" fill="#a9d36b"/>`)),
    },
    karotte: {
      name: 'Karotte', farbe: '#f08a2c',
      top: () => scatter(8, 10, 8, 41, (x, y, r) => strip(x, y, r() * 180, r() < 0.5 ? '#f08a2c' : '#e87a1e', 24, 3.6)),
    },
    rotkohl: {
      name: 'Rotkohl', farbe: '#7d3d93',
      top: () => scatter(9, 12, 9, 47, (x, y, r) => at(x, y, r() * 180, 1,
        `<path d="M-11,2 C-4,-6 4,-6 11,1" fill="none" stroke="${r() < 0.5 ? '#7d3d93' : '#a462b5'}" stroke-width="3.2" stroke-linecap="round"/>`)),
    },
    paprika: {
      name: 'Paprika', farbe: '#e0412f',
      top: () => scatter(6, 10, 8, 53, (x, y, r, i) => at(x, y, r() * 180, 1,
        `<path d="M-12,3 C-6,-5 6,-5 12,3" fill="none" stroke="${i % 3 === 2 ? '#f4c02c' : '#e0412f'}" stroke-width="5" stroke-linecap="round"/>`)),
    },
    sesam: {
      name: 'Sesam', farbe: '#f6ecd0',
      top: () => scatter(26, 18, 13, 61, (x, y, r) =>
        `<ellipse cx="${f(x)}" cy="${f(y)}" rx="1.9" ry="1.1" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})" fill="${r() < 0.3 ? '#2b2b2b' : '#f7ecd0'}" stroke="#cdb98a" stroke-width=".4"/>`),
    },
    hummus: {
      name: 'Hummus', farbe: '#e7c98f',
      top: () => `<path d="M-18,-2 C-18,-15 15,-17 18,-3 C20,10 -2,17 -13,11 C-18,8 -18,3 -18,-2Z" fill="#e7c98f"/>` +
        `<path d="M-10,0 C-6,-8 8,-8 9,0 C9,6 -2,8 -4,2" fill="none" stroke="#d1a866" stroke-width="2" stroke-linecap="round"/>` +
        `<circle cx="2" cy="0" r="3" fill="#c9a227" opacity=".55"/><circle cx="-8" cy="6" r="1.2" fill="#c2452d"/><circle cx="9" cy="-6" r="1.2" fill="#c2452d"/><circle cx="6" cy="7" r="1" fill="#c2452d"/>`,
    },
    teriyaki: { name: 'Teriyaki-Sauce', farbe: '#6e3b1a', top: () => drizzle('#7a4320', '#4e2810') },
    joghurt: { name: 'Joghurt-Dressing', farbe: '#f6ebc9', top: () => drizzle('#fbf4dd', '#d9c591') },
    caesar: { name: 'Caesar-Dressing', farbe: '#f3e3b5', top: () => drizzle('#f5e6b8', '#cfb46e') },
    tahini: { name: 'Tahini-Sauce', farbe: '#e9d3a3', top: () => drizzle('#ead5a6', '#c4a466') },
    honigsenf: { name: 'Honig-Senf-Sauce', farbe: '#f2c94c', top: () => drizzle('#f2c94c', '#c89a1e') },
    pesto: { name: 'Basilikum-Pesto', farbe: '#6a9b34', top: () => drizzle('#6a9b34', '#46701f') },
  };

  /* =====================================================================
     S – Schichten in der Seitenansicht (für Sandwiches)
     h: Höhe der Schicht   draw(g): Zeichnung, mittig um 0,0
     ===================================================================== */
  function frill(w, top, bot, amp, step) {
    let d = `M${-w},${top}`;
    for (let x = -w + step, i = 0; x <= w + 0.01; x += step, i++) d += ` Q${f(x - step / 2)},${f(top - (i % 2 ? amp : amp * 1.8))} ${f(x)},${top}`;
    d += ` L${w},${bot}`;
    for (let x = w - step, i = 0; x >= -w - 0.01; x -= step, i++) d += ` Q${f(x + step / 2)},${f(bot + (i % 2 ? amp * 0.6 : amp * 1.2))} ${f(x)},${bot}`;
    return d + 'Z';
  }
  const slices = (col, inner, edge, h, n = 3) => {
    const w = 300 / n + 8;
    return Array.from({ length: n }, (_, i) => {
      const x = -150 + i * (300 - w) / (n - 1);
      return `<rect x="${f(x)}" y="${-h / 2}" width="${f(w)}" height="${h}" rx="${h / 2}" fill="${col}" stroke="${edge}" stroke-width="1"/>` +
        (inner ? `<rect x="${f(x + 6)}" y="${-h / 2 + 4}" width="${f(w - 12)}" height="${h / 2 - 2}" rx="3" fill="${inner}"/>` : '');
    }).join('');
  };
  const sauceLayer = (col, edge) =>
    `<path d="M-142,-3 C-100,-8 -60,1 -20,-3 C20,-8 60,1 100,-3 C120,-5 135,-3 142,-2 L142,3 C100,7 60,-1 20,4 C-20,8 -60,-1 -100,4 C-120,6 -135,4 -142,4Z" fill="${col}" stroke="${edge}" stroke-width="1.2"/>`;

  const S = {
    brot_oben: {
      h: 52, name: 'Ciabatta',
      draw: (g) => `<path d="M-146,26 C-150,-8 -104,-27 0,-28 C104,-27 150,-8 146,26 Z" fill="url(#${g}-crust)"/>` +
        `<path d="M-145,26 L145,26 L145,19 C60,15 -60,15 -145,19Z" fill="#f3d7a3"/>` +
        scatter(22, 110, 12, 71, (x, y) => `<ellipse cx="${f(x)}" cy="${f(y - 8)}" rx="4" ry="1.6" fill="#fff6e6" opacity=".55"/>`) +
        `<path d="M-90,-14 C-40,-22 40,-22 90,-14" fill="none" stroke="#f6cf8f" stroke-width="5" stroke-linecap="round" opacity=".6"/>`,
    },
    brot_unten: {
      h: 34, name: 'Ciabatta',
      draw: (g) => `<path d="M-146,-17 L146,-17 C148,4 134,17 104,17 L-104,17 C-134,17 -148,4 -146,-17Z" fill="url(#${g}-crust)"/>` +
        `<path d="M-146,-17 L146,-17 L146,-10 C60,-6 -60,-6 -146,-10Z" fill="#f3d7a3"/>`,
    },
    salat: {
      h: 22, name: 'Blattsalat',
      draw: () => `<path d="${frill(156, -5, 6, 4, 12)}" fill="#7cc35a" stroke="#5a9e3c" stroke-width="1.5"/>` +
        `<path d="${frill(150, -2, 2, 2, 15)}" fill="#9bd86f"/>`,
    },
    rucola: {
      h: 20, name: 'Rucola',
      draw: () => `<path d="${frill(152, -4, 5, 5, 8)}" fill="#4e8f3a" stroke="#356b26" stroke-width="1.2"/>`,
    },
    tomate: { h: 16, name: 'Tomaten', draw: () => slices('#d93a2f', '#ef6a55', '#b82c22', 16) },
    mozzarella: { h: 16, name: 'Mozzarella', draw: () => slices('#fffdf6', '#ffffff', '#dfd5bd', 16) },
    gurke: { h: 10, name: 'Gurke', draw: () => slices('#5c9b3c', '#cfe9b4', '#4f8f33', 10, 4) },
    avocado: { h: 14, name: 'Avocado', draw: () => slices('#c5df7a', '#e4efa2', '#4d7a2a', 14, 4) },
    kaese: {
      h: 14, name: 'Cheddar',
      draw: () => `<path d="M-150,-6 L150,-6 L150,6 L118,6 C114,16 106,16 104,6 L-14,6 C-18,13 -26,13 -28,6 L-112,6 C-115,11 -121,11 -122,6 L-150,6Z" fill="#f6c945" stroke="#e0ad24" stroke-width="1"/>`,
    },
    haehnchen: {
      h: 26, name: 'Hähnchenbrust',
      draw: () => `<path d="M-142,-10 C-100,-14 -40,-8 0,-12 C40,-15 100,-9 142,-11 L144,9 C100,13 40,8 0,12 C-40,14 -100,9 -144,10Z" fill="#d59a5b"/>` +
        `<path d="M-142,-10 C-100,-14 -40,-8 0,-12 C40,-15 100,-9 142,-11 L142,-4 C100,-3 40,-2 0,-5 C-40,-6 -100,-3 -142,-3Z" fill="#e4b67c"/>` +
        Array.from({ length: 9 }, (_, i) => `<path d="M${-120 + i * 30},-9 l10,18" stroke="#8e5427" stroke-width="3" stroke-linecap="round" opacity=".55"/>`).join(''),
    },
    honigsenf: { h: 10, name: 'Honig-Senf-Sauce', draw: () => sauceLayer('#f2c94c', '#c89a1e') },
    pesto: { h: 10, name: 'Basilikum-Pesto', draw: () => sauceLayer('#6a9b34', '#46701f') },
    joghurt: { h: 10, name: 'Joghurt-Dressing', draw: () => sauceLayer('#fbf4dd', '#d9c591') },
  };

  /* ---------- Hilfen ---------- */
  // Beschriftung – Schriftgröße wird gegen die Vergrößerung (s) ausgeglichen
  const lbl = (name, y, s) => `<text class="lbl" y="${f(y / s)}" text-anchor="middle" style="font-size:${f(19 / s)}px;stroke-width:${f(5 / s)}px">${name}</text>`;
  const CROP = { bowl: '140 110 320 250', wrap: '125 150 370 180', sandwich: '130 140 340 210' };

  /* =====================================================================
     BOWL / SALAT
     ===================================================================== */
  function bowlSVG(p, o) {
    const g = 'f' + (++uid);
    const items = [p.basis].concat(p.zutaten);
    const n = items.length;
    const CX = 300, CY = 214, RX = 214, RY = 162;
    const ES = 1.55; // Größe der herausgeflogenen Zutaten
    const slots = [[-84, -6], [-30, -14], [30, -14], [86, -6], [-58, 12], [0, 14], [58, 12], [0, -2]];
    let base = '';
    const tops = [];
    items.forEach((k, i) => {
      const z = Z[k];
      if (!z) return console.warn('Unbekannte Zutat:', k);
      const a = rad(-90 + (i * 360) / n);
      const ex = CX + Math.cos(a) * RX, ey = CY + Math.sin(a) * RY;
      const d = (0.045 * i).toFixed(2);
      const label = o.deko ? '' : lbl(z.name, 52, ES);
      if (i === 0) {
        base = `<g class="ing" style="--hx:300px;--hy:192px;--hs:1;--ex:${f(ex)}px;--ey:${f(ey)}px;--es:${ES};--d:${d}s">` +
          `<g class="as-home">${z.mound ? z.mound() : z.top()}</g><g class="as-out">${z.top()}</g>${label}</g>`;
      } else {
        const [sx, sy] = slots[(i - 1) % slots.length];
        tops.push({ sy, svg: `<g class="ing" style="--hx:${300 + sx}px;--hy:${192 + sy}px;--hs:1.15;--ex:${f(ex)}px;--ey:${f(ey)}px;--es:${ES};--d:${d}s">${z.top()}${label}</g>` });
      }
    });
    tops.sort((a, b) => a.sy - b.sy);

    const c = p.schale === 'kraft'
      ? ['#a87d50', '#dcb88b', '#cfa676', '#9c7247', '#6a4a2c', '#8a6440']
      : ['#d6cebd', '#ffffff', '#f3efe5', '#cfc6b3', '#b9ae97', '#2f8a56'];

    return `<svg class="food bowl" viewBox="${o.crop ? CROP.bowl : '0 0 600 460'}" aria-hidden="true">
      <defs>
        <linearGradient id="${g}-body" x1="0" x2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".35" stop-color="${c[1]}"/><stop offset=".7" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>
        <linearGradient id="${g}-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[4]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>
      </defs>
      <g class="vessel">
        <ellipse cy="146" rx="118" ry="13" fill="rgba(40,30,10,.14)"/>
        <ellipse rx="140" ry="40" fill="url(#${g}-in)"/>
      </g>
      ${base}
      ${tops.map((t) => t.svg).join('')}
      <g class="vessel">
        <ellipse cy="129" rx="48" ry="9" fill="${c[4]}"/>
        <path d="M-140,0 A140,40 0 0 0 140,0 C140,78 84,128 0,132 C-84,128 -140,78 -140,0Z" fill="url(#${g}-body)"/>
        <path d="M-136,14 A138,40 0 0 0 136,14" fill="none" stroke="${c[5]}" stroke-width="3" opacity=".55"/>
        <path d="M-140,0 A140,40 0 0 0 140,0" fill="none" stroke="#fff" stroke-width="3.5" opacity=".8"/>
      </g>
    </svg>`;
  }

  /* =====================================================================
     WRAP
     ===================================================================== */
  function wrapSVG(p, o) {
    const g = 'f' + (++uid);
    const items = p.zutaten;
    const n = items.length;
    const rows = Math.ceil(n / 2);
    const fills = items.map((k, i) => {
      const z = Z[k];
      if (!z) return console.warn('Unbekannte Zutat:', k), '';
      let x = i % 2 ? 388 : 212;
      if (i === n - 1 && n % 2) x = 300;
      const y = 240 + (Math.floor(i / 2) - (rows - 1) / 2) * 100;
      return `<g class="ing" style="--hx:${x}px;--hy:240px;--hs:.2;--ex:${x}px;--ey:${f(y)}px;--es:1.5;--d:${(0.45 + 0.07 * i).toFixed(2)}s">${z.top()}${o.deko ? '' : lbl(z.name, 48, 1.5)}</g>`;
    }).join('');

    const spots = scatter(40, 165, 165, 9, (x, y, r) =>
      `<ellipse cx="${f(300 + x)}" cy="${f(420 + y)}" rx="${f(3 + r() * 7)}" ry="${f(2 + r() * 4)}" fill="#b9813f" opacity="${f(0.12 + r() * 0.25)}"/>`);
    const cut = items.slice(0, 5).map((k, i) =>
      `<circle cx="${[-9, 8, -6, 9, -2][i]}" cy="${[-34, -16, 1, 18, 35][i]}" r="13" fill="${(Z[k] || {}).farbe || '#ccc'}"/>`).join('');

    return `<svg class="food wrap" viewBox="${o.crop ? CROP.wrap : '0 0 600 460'}" aria-hidden="true">
      <defs>
        <radialGradient id="${g}-tor"><stop offset="0" stop-color="#f9e9c4"/><stop offset=".75" stop-color="#f0d39a"/><stop offset="1" stop-color="#d9ad68"/></radialGradient>
        <linearGradient id="${g}-log" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3b8"/><stop offset=".45" stop-color="#ecc98a"/><stop offset=".85" stop-color="#d7a660"/><stop offset="1" stop-color="#c28c4a"/></linearGradient>
        <clipPath id="${g}-cut"><ellipse cx="444" cy="240" rx="25" ry="56"/></clipPath>
      </defs>
      <ellipse class="sw-schatten" cx="300" cy="300" rx="170" ry="12" fill="rgba(40,30,10,.14)"/>
      <g class="w-shift">
        <g class="w-sheet">
          <circle cx="300" cy="420" r="180" fill="url(#${g}-tor)"/>${spots}
        </g>
        ${o.deko ? '' : `<text class="lbl" x="300" y="268" text-anchor="middle" style="--d:.55s">Weizen-Tortilla</text>`}
        <g class="w-log">
          <rect x="150" y="180" width="300" height="120" rx="60" fill="url(#${g}-log)"/>
          <path d="M290,222 C330,216 380,218 418,214 M290,258 C330,252 380,258 418,254" fill="none" stroke="#c08745" stroke-width="3" opacity=".35"/>
          ${scatter(14, 120, 40, 77, (x, y, r) => `<ellipse cx="${f(330 + x)}" cy="${f(240 + y)}" rx="${f(3 + r() * 5)}" ry="${f(2 + r() * 3)}" fill="#b07434" opacity="${f(0.2 + r() * 0.25)}"/>`)}
          <path d="M206,176 H288 L296,304 H206 A58,64 0 0 1 206,176Z" fill="#c99d6b"/>
          <path d="M288,176 L296,304" stroke="#a87a48" stroke-width="2.5"/>
          <rect x="160" y="232" width="132" height="10" fill="#2f8a56"/><rect x="160" y="248" width="133" height="4" fill="#2f8a56"/>
          <ellipse cx="444" cy="240" rx="28" ry="59" fill="#f1d9a4" stroke="#c48d4c" stroke-width="3"/>
          <g clip-path="url(#${g}-cut)">
            <g class="w-spiral">
              <g transform="translate(444 240)">${cut}</g>
              <ellipse cx="444" cy="240" rx="16" ry="38" fill="none" stroke="#f1d9a4" stroke-width="4.5" stroke-dasharray="130 34"/>
            </g>
          </g>
        </g>
      </g>
      <g class="w-fill">${fills}</g>
    </svg>`;
  }

  /* =====================================================================
     SANDWICH
     ===================================================================== */
  function sandwichSVG(p, o) {
    const g = 'f' + (++uid);
    const L = p.schichten;
    const n = L.length;
    const OV = 5; // Überlappung der Schichten im geschlossenen Zustand
    const hs = L.map((k) => (S[k] ? S[k].h : 10));
    const total = hs.reduce((a, b) => a + b, 0) - OV * (n - 1);
    let yb = 240 + total / 2;
    const closedY = hs.map((h) => { const cy = yb - h / 2; yb -= h - OV; return cy; });

    const layers = L.map((k, i) => {
      const s = S[k];
      if (!s) return console.warn('Unbekannte Schicht:', k), '';
      const ey = 405 - i * (350 / (n - 1));
      const er = i % 2 ? 2.5 : -2.5;
      const label = o.deko ? '' :
        `<g class="lbl"><path d="M154,0 H170" stroke="#9aa59e" stroke-width="2"/><text x="178" y="7">${s.name}</text></g>`;
      return `<g class="ing" style="--hx:300px;--hy:${f(closedY[i])}px;--hs:1;--ex:232px;--ey:${f(ey)}px;--es:1;--er:${er}deg;--d:${(0.05 * (n - 1 - i)).toFixed(2)}s">${s.draw(g)}${label}</g>`;
    }).join('');

    return `<svg class="food sandwich" viewBox="${o.crop ? CROP.sandwich : '0 0 600 460'}" aria-hidden="true">
      <defs>
        <linearGradient id="${g}-crust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b46e"/><stop offset=".6" stop-color="#cf914a"/><stop offset="1" stop-color="#b8762f"/></linearGradient>
      </defs>
      <ellipse class="sw-schatten" cx="300" cy="${f(240 + total / 2 + 8)}" rx="160" ry="12" fill="rgba(40,30,10,.14)"/>
      ${layers}
    </svg>`;
  }

  /* ---------- Öffentliche Funktionen ---------- */
  function render(p, o) {
    o = o || {};
    if (p.typ === 'wrap') return wrapSVG(p, o);
    if (p.typ === 'sandwich') return sandwichSVG(p, o);
    return bowlSVG(p, o);
  }

  function zutatenNamen(p) {
    if (p.typ === 'sandwich') {
      const names = p.schichten.slice().reverse().map((k) => (S[k] || {}).name).filter(Boolean);
      return [...new Set(names)];
    }
    const keys = p.typ === 'wrap' ? p.zutaten : [p.basis].concat(p.zutaten);
    const names = keys.map((k) => (Z[k] || {}).name).filter(Boolean);
    return p.typ === 'wrap' ? ['Weizen-Tortilla'].concat(names) : names;
  }

  // Macht eine Bühne (".stage") klickbar
  function attach(stage) {
    const hint = stage.querySelector('.hint');
    const toggle = () => {
      const open = stage.classList.toggle('is-open');
      stage.setAttribute('aria-pressed', String(open));
      if (hint) hint.textContent = open ? hint.dataset.close : hint.dataset.open;
    };
    stage.addEventListener('click', toggle);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  }

  window.Food = { render, attach, zutatenNamen, Z, S };
})();
