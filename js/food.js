/* =====================================================================
   food.js – Gerichte darstellen und animieren
     • Bowl/Salat/Curry → Zutaten fliegen aus der Schale
     • Wrap             → Wrap rollt sich auf
     • Sandwich/Flatbread → Schichten werden auseinandergezogen

   FOTOS: Hat ein Gericht in produkte.js "foto: true", werden echte
   Bilder aus assets/ benutzt (siehe BILDER-ANLEITUNG.md). Fehlt ein
   Bild, springt automatisch die Zeichnung ein.

   Neue Zutaten: Objekt "Z" (Draufsicht) bzw. "S" (Sandwich-Schichten).
   ===================================================================== */
(function () {
  'use strict';

  const FOTO = {
    gerichte: 'assets/gerichte/',   // <id>.webp  – ganzes Gericht
    zutaten: 'assets/zutaten/',     // <zutat>.webp – eine Portion
    schichten: 'assets/schichten/', // <schicht>.webp – Sandwich-Schicht von der Seite
    schalen: 'assets/schalen/',     // weiss.webp (leere Schale), tortilla.webp
    endung: '.webp?v=2',            // WebP mit Transparenz (?v=… erhöhen, wenn Bilder ersetzt werden)
  };

  let uid = 0;
  const reg = {}; // id → Produkt (für den Foto-Ersatz)
  const f = (n) => Math.round(n * 10) / 10;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function prng(seed) {
    let s = seed;
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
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
  const pts = (list, fn) => list.map((a) => fn(...a)).join('');

  /* ---------- Grundformen ---------- */
  const LEAF = 'M0,-18 C13,-15 21,-3 17,9 C11,19 -9,19 -16,9 C-22,-3 -12,-15 0,-18Z';
  const vein = '<path d="M0,-14 C1,-4 0,6 -2,14" stroke="rgba(0,0,0,.2)" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  const GREENS = ['#8ccf62', '#74bb4f', '#9bd86f', '#68ad45', '#8e3a5c'];
  const leaf = (x, y, rot, s, fill) => at(x, y, rot, s, `<path d="${LEAF}" fill="${fill}"/>${vein}`);
  const leaves = (n, seed, fills, s, rx = 12, ry = 9) =>
    scatter(n, rx, ry, seed, (x, y, r, i) => leaf(x, y, r() * 360, s, fills[i % fills.length]));

  const ROC = 'M0,-22 C5,-17 3,-11 8,-7 C3,-4 7,2 3,8 C2,14 1,18 0,22 C-1,18 -2,14 -3,8 C-7,2 -3,-4 -8,-7 C-3,-11 -5,-17 0,-22Z';
  const roc = (x, y, rot, s, i) => at(x, y, rot, s,
    `<path d="${ROC}" fill="${i % 2 ? '#3f7d2e' : '#55963d'}"/><path d="M0,-18 L0,20" stroke="#2f6522" stroke-width="1.2"/>`);

  const cubes = (n, seed, fill, edge, top, size = 12, rx = 15, ry = 11) =>
    scatter(n, rx, ry, seed, (x, y, r) => at(x, y, r() * 70 - 35, 0.85 + r() * 0.3,
      `<rect x="${-size / 2}" y="${-size / 2}" width="${size}" height="${size}" rx="2.4" fill="${fill}" stroke="${edge}" stroke-width="1.1"/>` +
      `<rect x="${-size / 2 + 1.2}" y="${-size / 2 + 1.2}" width="${size - 2.4}" height="${f(size * 0.3)}" rx="1.4" fill="${top}"/>`));

  const seeds = (n, seed, fill, hi, r0 = 2.6, rx = 15, ry = 11) =>
    scatter(n, rx, ry, seed, (x, y) =>
      `<circle cx="${f(x)}" cy="${f(y)}" r="${r0}" fill="${fill}"/><circle cx="${f(x - r0 * 0.3)}" cy="${f(y - r0 * 0.3)}" r="${f(r0 * 0.38)}" fill="${hi}"/>`);

  const strips = (n, seed, cols, len, w, rx = 10, ry = 8) =>
    scatter(n, rx, ry, seed, (x, y, r, i) => at(x, y, r() * 180, 1,
      `<rect x="${-len / 2}" y="${-w / 2}" width="${len}" height="${w}" rx="${w / 2}" fill="${cols[i % cols.length]}"/>`));

  const curls = (n, seed, cols, w = 3.2, rx = 12, ry = 9) =>
    scatter(n, rx, ry, seed, (x, y, r, i) => at(x, y, r() * 180, 1,
      `<path d="M-11,2 C-4,-6 4,-6 11,1" fill="none" stroke="${cols[i % cols.length]}" stroke-width="${w}" stroke-linecap="round"/>`));

  const drizzle = (col, edge) => {
    const d = 'M-24,-8 C-16,-16 -10,4 -2,-6 C6,-16 12,4 22,-8';
    const one = (dy) => `<path transform="translate(0 ${dy})" d="${d}" fill="none" stroke="${edge}" stroke-width="7" stroke-linecap="round"/>` +
      `<path transform="translate(0 ${dy})" d="${d}" fill="none" stroke="${col}" stroke-width="4.2" stroke-linecap="round"/>`;
    return one(-2) + one(11);
  };
  const sauce = (name, col, edge) => ({ name, farbe: col, top: () => drizzle(col, edge) });

  const grain = (col, edge) => (x, y, r) =>
    `<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.3" ry="1.6" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})" fill="${col}" stroke="${edge}" stroke-width=".6"/>`;
  const rice = grain('#fffef9', '#e2dac6');
  const brownRice = grain('#c9a36b', '#a7814b');
  const qdot = (x, y, r) => {
    const v = r();
    if (v < 0.35) return brownRice(x, y, r);
    return `<circle cx="${f(x)}" cy="${f(y)}" r="1.9" fill="${v < 0.5 ? '#b4553c' : v < 0.75 ? '#d9bd86' : '#e8d3a5'}"/>`;
  };

  const tomHalf = (x, y, s) => at(x, y, 0, s,
    `<circle r="10" fill="#d93a2f"/><circle r="7.4" fill="#ef6a55"/><circle r="2.4" fill="#f6b08f"/>` +
    ring(5, 4.6, (cx, cy) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="1.6" ry="1.1" fill="#f9d77e"/>`));
  const gurk = (x, y, s) => at(x, y, 0, s,
    `<circle r="10" fill="#4f8f33"/><circle r="8.6" fill="#cfe9b4"/><circle r="5" fill="#b6dc93"/>` +
    ring(3, 2.7, (cx, cy) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="1.4" ry="1" fill="#f4f8e8"/>`));
  const avo = (x, y, rot) => at(x, y, rot, 1,
    `<path d="M-18,2 C-14,-9 12,-11 19,-2 C12,6 -10,9 -18,2Z" fill="#c5df7a" stroke="#4d7a2a" stroke-width="2.6"/>` +
    `<path d="M-12,1 C-8,-5 8,-6 13,-2 C6,2 -6,4 -12,1Z" fill="#e4efa2" opacity=".8"/>`);
  const grilled = (x, y, rot) => at(x, y, rot, 1,
    `<rect x="-12" y="-7" width="24" height="14" rx="5" fill="#dca468"/><rect x="-12" y="-7" width="24" height="5" rx="3" fill="#e8bb84"/>` +
    `<path d="M-8,-6 L-3,6 M-1,-7 L4,7 M6,-6 L10,4" stroke="#9a5f2c" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`);
  const falafel = (x, y, s) => at(x, y, 0, s,
    `<circle r="10" fill="#8f5d2c"/><circle cx="-3" cy="-3" r="5" fill="#b07a3f" opacity=".6"/>` +
    `<circle cx="3" cy="2" r="1.3" fill="#5a3618"/><circle cx="-4" cy="4" r="1.1" fill="#6a8f3a"/><circle cx="5" cy="-4" r="1" fill="#6a8f3a"/><circle cx="-1" cy="6" r="1" fill="#5a3618"/>`);
  const disc = (x, y, r0, fill, edge, inner) => at(x, y, 0, 1,
    `<circle r="${r0}" fill="${fill}" stroke="${edge}" stroke-width="1.4"/>${inner || ''}`);

  /* =====================================================================
     Z – Zutaten von oben (Bowls, Salate, Curries, Wraps)
     name: Beschriftung · farbe: Farbe im Wrap-Querschnitt
     top(): Portion · mound(): (nur Basis) volle Schale
     ===================================================================== */
  const Z = {
    // ---- Basis ----
    reis: {
      name: 'Jasmin-Duftreis', farbe: '#f6f1e4',
      top: () => `<ellipse rx="27" ry="17" fill="#f3eee0"/>` + scatter(30, 23, 13, 11, rice),
      mound: () => `<ellipse rx="130" ry="36" fill="#efe8d6"/><ellipse cy="-6" rx="104" ry="24" fill="#f6f1e5"/>` + scatter(170, 122, 31, 5, rice),
    },
    quinoareis: {
      name: 'Quinoa & Vollkornreis', farbe: '#d9c49a',
      top: () => `<ellipse rx="27" ry="17" fill="#e2cfa3"/>` + scatter(70, 24, 14, 13, qdot),
      mound: () => `<ellipse rx="130" ry="36" fill="#d6be8c"/><ellipse cy="-6" rx="104" ry="24" fill="#e2cfa3"/>` + scatter(360, 124, 32, 3, qdot),
    },
    harissareis: {
      name: 'Harissa-Reis', farbe: '#e7a36b',
      top: () => `<ellipse rx="27" ry="17" fill="#e39a5f"/>` + scatter(30, 23, 13, 19, grain('#f4c08f', '#c97a3c')),
    },
    salat: {
      name: 'Salat', farbe: '#7cc35a',
      top: () => leaf(-12, -4, -20, 1, GREENS[0]) + leaf(11, -7, 30, 1, GREENS[1]) + leaf(1, 8, 95, 0.95, GREENS[2]) + leaf(-2, -1, 200, 0.7, GREENS[4]),
      mound: () => `<ellipse rx="130" ry="36" fill="#4f8f33"/>` +
        scatter(38, 110, 24, 21, (x, y, r, i) => leaf(x, y - 3, r() * 360, 0.95 + r() * 0.5, GREENS[i % 5])),
    },
    // ---- Gemüse & Obst ----
    rucola: { name: 'Rucola', farbe: '#4e8f3a', top: () => roc(-12, 0, -30, 1, 0) + roc(0, -4, 10, 1, 1) + roc(12, 2, 40, 1, 0) + roc(-4, 6, 80, 0.8, 1) + roc(8, -8, 120, 0.8, 0) },
    spinat: { name: 'Babyspinat', farbe: '#3d7a2a', top: () => leaves(6, 83, ['#3f7f2c', '#4f9236', '#356d25'], 0.75) },
    minze: { name: 'Minze', farbe: '#5cb85c', top: () => leaves(7, 89, ['#5cb85c', '#6cc46a', '#4aa64a'], 0.5) },
    koriander: {
      name: 'Koriander', farbe: '#5aa03c',
      top: () => scatter(6, 12, 9, 97, (x, y, r) => at(x, y, r() * 360, 0.9,
        `<circle cx="-4" cy="-3" r="5" fill="#5aa03c"/><circle cx="4" cy="-3" r="5" fill="#68ad45"/><circle cx="0" cy="4" r="5" fill="#4f9236"/><path d="M0,0 L0,10" stroke="#3f7d2e" stroke-width="1.2"/>`)),
    },
    kresse: {
      name: 'Kresse', farbe: '#8cc43c',
      top: () => scatter(14, 15, 11, 101, (x, y, r) => at(x, y, r() * 360, 1,
        `<path d="M0,0 L0,7" stroke="#e6edcf" stroke-width="1.2"/><ellipse cx="-2.4" cy="-1" rx="2.6" ry="1.7" fill="#7dbb3a"/><ellipse cx="2.4" cy="-1" rx="2.6" ry="1.7" fill="#8cc43c"/>`)),
    },
    tomate: { name: 'Kirschtomaten', farbe: '#e04a3a', top: () => tomHalf(-12, -4, 1) + tomHalf(10, -7, 0.95) + tomHalf(0, 8, 1.05) },
    gurke: { name: 'Gurke', farbe: '#9fd07e', top: () => gurk(-11, -5, 1) + gurk(10, -4, 0.95) + gurk(0, 9, 1) },
    avocado: { name: 'Avocado', farbe: '#b9d86b', top: () => avo(-2, -8, -8) + avo(2, 2, 4) + avo(-1, 12, -2) },
    paprika: {
      name: 'Paprika', farbe: '#e0412f',
      top: () => scatter(6, 10, 8, 53, (x, y, r, i) => at(x, y, r() * 180, 1,
        `<path d="M-12,3 C-6,-5 6,-5 12,3" fill="none" stroke="${i % 3 === 2 ? '#f4c02c' : '#e0412f'}" stroke-width="5" stroke-linecap="round"/>`)),
    },
    karotte: { name: 'Karotten', farbe: '#f08a2c', top: () => strips(8, 41, ['#f08a2c', '#e87a1e'], 24, 3.6) },
    rotkohl: { name: 'Rotkohl', farbe: '#7d3d93', top: () => curls(9, 47, ['#7d3d93', '#a462b5']) },
    zwiebel: {
      name: 'Rote Zwiebeln', farbe: '#b05a86',
      top: () => pts([[-8, -3, 1], [8, -2, 0.85], [0, 8, 0.7]], (x, y, s) => at(x, y, 0, s,
        `<circle r="10" fill="none" stroke="#9d3f6c" stroke-width="3.2"/><circle r="5.5" fill="none" stroke="#c77aa0" stroke-width="2.2"/>`)),
    },
    fruehlingszwiebel: {
      name: 'Frühlingszwiebeln', farbe: '#8cc63f',
      top: () => scatter(10, 14, 10, 107, (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="3.6" fill="#eaf6d6" stroke="#7cbf4a" stroke-width="2"/>`),
    },
    edamame: {
      name: 'Edamame', farbe: '#7fb441',
      top: () => scatter(9, 15, 11, 31, (x, y, r) => at(x, y, r() * 180, 1,
        `<ellipse rx="5.5" ry="4.2" fill="#7fb441" stroke="#5e8f2c" stroke-width="1"/><ellipse cx="-1.5" cy="-1.3" rx="2" ry="1.3" fill="#a9d36b"/>`)),
    },
    suesskartoffel: { name: 'Süßkartoffel', farbe: '#f08a3a', top: () => cubes(7, 113, '#f08a3a', '#c9661f', '#f7a35c', 13) },
    rotebete: { name: 'Rote Bete', farbe: '#8e1f43', top: () => cubes(7, 127, '#8e1f43', '#6a1431', '#b23a5e', 12) },
    kartoffeln: {
      name: 'Roast Potatoes', farbe: '#e2b35a',
      top: () => scatter(5, 13, 9, 131, (x, y, r) => at(x, y, r() * 360, 1,
        `<path d="M-9,-6 C-3,-10 8,-8 10,-2 C12,5 5,9 -2,8 C-9,7 -12,0 -9,-6Z" fill="#e2b35a" stroke="#b9832e" stroke-width="1.2"/><circle cx="-2" cy="-2" r="2" fill="#b9832e" opacity=".5"/><circle cx="4" cy="3" r="1.5" fill="#9b6a24" opacity=".5"/>`)),
    },
    gemuese: {
      name: 'Gegrilltes Gemüse', farbe: '#9cc152',
      top: () => scatter(6, 12, 9, 139, (x, y, r, i) => at(x, y, r() * 180, 1,
        `<rect x="-11" y="-4" width="22" height="8" rx="4" fill="${['#9cc152', '#f4c02c', '#e0412f'][i % 3]}"/><path d="M-6,-4 L-8,4 M0,-4 L-2,4 M6,-4 L4,4" stroke="#5a3a1a" stroke-width="1.6" opacity=".55"/>`)),
    },
    mango: { name: 'Mango', farbe: '#f7b52c', top: () => cubes(7, 151, '#f7b52c', '#d9921a', '#ffd15c', 12) },
    granatapfel: { name: 'Granatapfelkerne', farbe: '#c8102e', top: () => seeds(16, 157, '#c8102e', '#f26d7d', 2.8) },
    weintrauben: {
      name: 'Weintrauben', farbe: '#b5cf5a',
      top: () => scatter(6, 13, 10, 163, (x, y, r, i) => {
        const [c, e] = i % 2 ? ['#b5cf5a', '#86a63a'] : ['#8a3f6e', '#5e2449'];
        return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="6.5" ry="5.5" fill="${c}" stroke="${e}" stroke-width="1.2"/><ellipse cx="${f(x - 2)}" cy="${f(y - 1.6)}" rx="2" ry="1.4" fill="#fff" opacity=".45"/>`;
      }),
    },
    datteln: {
      name: 'Datteln', farbe: '#6b3a1e',
      top: () => scatter(5, 12, 9, 167, (x, y, r) => at(x, y, r() * 180, 1,
        `<ellipse rx="9" ry="5" fill="#6b3a1e"/><path d="M-6,-1 C-2,-3 3,-3 6,-1" stroke="#8d5631" stroke-width="1.4" fill="none"/>`)),
    },
    limette: {
      name: 'Limette', farbe: '#8cc43c',
      top: () => at(-6, 0, -20, 1, `<path d="M-14,0 A14,14 0 0 1 14,0 Z" fill="#6aa82a"/><path d="M-11.5,0 A11.5,11.5 0 0 1 11.5,0 Z" fill="#d6ee9c"/><path d="M0,0 L-8,-8 M0,0 L0,-11 M0,0 L8,-8" stroke="#b5d870" stroke-width="1.2"/>`) +
        at(9, 6, 30, 0.85, `<path d="M-14,0 A14,14 0 0 1 14,0 Z" fill="#6aa82a"/><path d="M-11.5,0 A11.5,11.5 0 0 1 11.5,0 Z" fill="#d6ee9c"/>`),
    },
    // ---- Protein ----
    haehnchen: { name: 'Hähnchen', farbe: '#d9a066', top: () => grilled(-11, -6, -15) + grilled(11, -5, 20) + grilled(-6, 9, 8) + grilled(12, 10, -25) },
    rind: {
      name: 'Weiderind', farbe: '#9b4a3a',
      top: () => pts([[-10, -6, -20], [10, -5, 15], [0, 9, 5]], (x, y, r) => at(x, y, r, 1,
        `<path d="M-13,-5 C-6,-9 8,-8 13,-4 C14,2 8,7 0,7 C-8,7 -14,2 -13,-5Z" fill="#8a3d2f"/><path d="M-9,-3 C-3,-6 6,-5 9,-2 C9,2 4,4 0,4 C-5,4 -9,2 -9,-3Z" fill="#c46a5a"/>`)),
    },
    lachs: {
      name: 'Räucherlachs', farbe: '#f08a5d',
      top: () => pts([[-8, -6, -15], [9, -2, 20], [-2, 9, 0]], (x, y, r) => at(x, y, r, 1,
        `<path d="M-14,-4 C-6,-10 8,-9 14,-3 C10,4 -6,7 -14,-4Z" fill="#f08a5d"/><path d="M-8,-5 C-3,-3 3,-3 8,-5 M-10,-1 C-3,1 4,1 10,-2" stroke="#fbd2bd" stroke-width="1.4" fill="none"/>`)),
    },
    kebab: {
      name: 'planted.kebab', farbe: '#b9773f',
      top: () => scatter(6, 12, 9, 173, (x, y, r) => at(x, y, r() * 180, 1,
        `<path d="M-11,-3 C-4,-6 5,-5 11,-2 L10,3 C4,5 -4,5 -11,3Z" fill="#b9773f"/><path d="M-9,-2 L9,-1" stroke="#7d4a1e" stroke-width="1.6" opacity=".6"/>`)),
    },
    falafel: { name: 'Falafel', farbe: '#9b6a36', top: () => falafel(-11, -3, 1) + falafel(10, -6, 0.95) + falafel(1, 9, 1.05) },
    halloumi: {
      name: 'Halloumi', farbe: '#f6ecd2',
      top: () => pts([[-8, -5, -10], [8, 3, 15]], (x, y, r) => at(x, y, r, 1,
        `<rect x="-13" y="-7" width="26" height="14" rx="3" fill="#f6ecd2" stroke="#e0cfa6" stroke-width="1.2"/><path d="M-8,-6 L-4,6 M0,-6 L4,6 M8,-6 L11,3" stroke="#9a6a2c" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>`)),
    },
    ei: {
      name: 'Ei', farbe: '#f5b63a',
      top: () => pts([[-8, -2, -15], [9, 4, 20]], (x, y, r) => at(x, y, r, 1,
        `<ellipse rx="12" ry="9.5" fill="#fffdf4" stroke="#e8e0c8" stroke-width="1.2"/><circle cx="-1" r="5.6" fill="#f5b63a"/><circle cx="-2.5" cy="-1.5" r="1.8" fill="#ffd77a"/>`)),
    },
    // ---- Käse ----
    feta: { name: 'Feta', farbe: '#fbfaf3', top: () => cubes(5, 181, '#fdfcf6', '#ddd5c0', '#ffffff', 12) },
    schafskaese: { name: 'Schafskäse', farbe: '#fbfaf3', top: () => cubes(5, 187, '#fdfcf6', '#ddd5c0', '#ffffff', 12) },
    hartkaese: {
      name: 'Ital. Hartkäse', farbe: '#f2e2ad',
      top: () => pts([[-10, -6, 0], [8, -8, 40], [10, 6, 110], [-6, 7, 200]], (x, y, r) =>
        at(x, y, r, 1, `<path d="M-8,-4 L6,-7 L9,2 L-4,6Z" fill="#f2e2ad" stroke="#d6bd76" stroke-width="1"/>`)),
    },
    ziegenkaese: {
      name: 'Ziegenkäse', farbe: '#fbf8ef',
      top: () => pts([[-9, -3], [9, -5], [0, 9]], (x, y) => disc(x, y, 10, '#fbf8ef', '#d9cfb6', '<circle r="7" fill="#fffdf7"/>')),
    },
    mozzarella: {
      name: 'Mozzarella', farbe: '#fffdf6',
      top: () => pts([[-10, -4], [10, -6], [0, 8]], (x, y) => disc(x, y, 11, '#fffdf6', '#e2d9c3', '<circle cx="-3" cy="-3" r="4" fill="#fff"/>')),
    },
    frischkaese: {
      name: 'Frischkäse', farbe: '#fffaf0',
      top: () => `<path d="M-15,0 C-15,-12 13,-14 15,-2 C17,9 -2,13 -11,8 C-15,6 -15,3 -15,0Z" fill="#fffaf0" stroke="#e6dcc4" stroke-width="1.3"/><path d="M-7,0 C-4,-6 6,-6 7,0 C7,4 0,6 -2,2" fill="none" stroke="#e6dcc4" stroke-width="1.6"/>`,
    },
    hummus: {
      name: 'Hummus', farbe: '#e7c98f',
      top: () => `<path d="M-18,-2 C-18,-15 15,-17 18,-3 C20,10 -2,17 -13,11 C-18,8 -18,3 -18,-2Z" fill="#e7c98f"/>` +
        `<path d="M-10,0 C-6,-8 8,-8 9,0 C9,6 -2,8 -4,2" fill="none" stroke="#d1a866" stroke-width="2" stroke-linecap="round"/>` +
        `<circle cx="2" cy="0" r="3" fill="#c9a227" opacity=".55"/><circle cx="-8" cy="6" r="1.2" fill="#c2452d"/><circle cx="9" cy="-6" r="1.2" fill="#c2452d"/><circle cx="6" cy="7" r="1" fill="#c2452d"/>`,
    },
    // ---- Toppings ----
    croutons: { name: 'Croûtons', farbe: '#e0a85a', top: () => cubes(6, 191, '#e0a85a', '#b47a32', '#f0c789', 11) },
    walnuesse: {
      name: 'Walnüsse', farbe: '#a8743c',
      top: () => scatter(5, 12, 9, 193, (x, y, r) => at(x, y, r() * 360, 1,
        `<path d="M-8,-5 C-3,-9 4,-8 8,-4 C10,1 7,7 0,7 C-6,7 -10,2 -8,-5Z" fill="#a8743c"/><path d="M-4,-5 C-2,-1 -5,2 -2,5 M3,-6 C1,-2 4,1 2,5" stroke="#7a4f23" stroke-width="1.3" fill="none"/>`)),
    },
    erdnuesse: {
      name: 'Erdnüsse', farbe: '#d9a35f',
      top: () => scatter(9, 14, 10, 197, (x, y, r) => at(x, y, r() * 180, 1,
        `<ellipse rx="4.6" ry="3.4" fill="#d9a35f" stroke="#b07a36" stroke-width=".8"/><path d="M0,-3 L0,3" stroke="#b07a36" stroke-width=".8"/>`)),
    },
    kerne: {
      name: 'Kürbis- & Sonnenblumenkerne', farbe: '#6d8a3a',
      top: () => scatter(14, 15, 11, 199, (x, y, r, i) => at(x, y, r() * 180, 1, i % 2
        ? `<ellipse rx="4.2" ry="2.4" fill="#5f7f3a"/><ellipse cx="-1" rx="2" ry="1" fill="#86a65a"/>`
        : `<ellipse rx="3.4" ry="1.7" fill="#d9cfae" stroke="#a79a72" stroke-width=".6"/>`)),
    },
    sesam: {
      name: 'Sesam', farbe: '#f6ecd0',
      top: () => scatter(26, 18, 13, 61, (x, y, r) =>
        `<ellipse cx="${f(x)}" cy="${f(y)}" rx="1.9" ry="1.1" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})" fill="${r() < 0.3 ? '#2b2b2b' : '#f7ecd0'}" stroke="#cdb98a" stroke-width=".4"/>`),
    },
    roestzwiebeln: { name: 'Crunchy Onions', farbe: '#b8742e', top: () => curls(12, 211, ['#b8742e', '#d39a4c', '#8f561e'], 2.6, 14, 10) },
    // ---- Saucen & Dressings ----
    teriyaki: sauce('Teriyaki Sauce', '#7a4320', '#4e2810'),
    caesar: sauce('Caesar Dressing', '#f5e6b8', '#cfb46e'),
    tahini: sauce('Tahini Lemon Dressing', '#ead5a6', '#c4a466'),
    honigsenf: sauce('Honey Mustard Dressing', '#f2c94c', '#c89a1e'),
    rucoladressing: sauce('Rucola Dressing', '#9bc25a', '#6f9634'),
    balsamico: sauce('Balsamico Dressing', '#6b2f1e', '#401a0f'),
    sojasesam: sauce('Soja Sesam Sauce', '#5b3a20', '#3a2412'),
    lemonherbs: sauce('Lemon Herbs Sauce', '#eef3c4', '#c6cf86'),
    spicyginger: sauce('Spicy Ginger Sauce', '#e8853f', '#b85e22'),
    misomayo: sauce('Miso Mayo', '#f2dca8', '#c9ad6c'),
    kebabsauce: sauce('Kebab Sauce', '#f6eedc', '#d3c39b'),
    salsa: sauce('Mexican Salsa', '#d9472f', '#a8301d'),
    mangokokos: sauce('Mango Kokos Sauce', '#f5c04a', '#cf9420'),
    redthai: sauce('Red Thai Sauce', '#d8562f', '#a63b1a'),
    pesto: sauce('Basilikum-Pesto', '#6a9b34', '#46701f'),
  };

  /* =====================================================================
     S – Sandwich- & Flatbread-Schichten (Seitenansicht)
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
  const sLayer = (name, col, edge) => ({ h: 10, name, draw: () => sauceLayer(col, edge) });
  const leafRow = (fills, s) => Array.from({ length: 9 }, (_, i) =>
    leaf(-128 + i * 32, (i % 2) * 3 - 1, 90 + (i % 2 ? 15 : -15), s, fills[i % fills.length])).join('');
  const grillMarks = (y0, y1) => Array.from({ length: 7 }, (_, i) =>
    `<path d="M${-110 + i * 36},${y0} l12,${y1 - y0}" stroke="#6b3d16" stroke-width="5" stroke-linecap="round" opacity=".45"/>`).join('');

  const S = {
    brot_oben: {
      h: 50, name: 'Sandwichbrot',
      draw: (g) => `<path d="M-146,25 C-150,-6 -110,-24 0,-25 C110,-24 150,-6 146,25 Z" fill="url(#${g}-crust)"/>` +
        `<path d="M-145,25 L145,25 L145,18 C60,14 -60,14 -145,18Z" fill="#ecd0a0"/>` + grillMarks(-20, 8) +
        scatter(30, 115, 10, 71, (x, y) => `<ellipse cx="${f(x)}" cy="${f(y - 6)}" rx="2.6" ry="1.3" fill="#f3e1bd" opacity=".7"/>`),
    },
    brot_unten: {
      h: 32, name: 'Sandwichbrot',
      draw: (g) => `<path d="M-146,-16 L146,-16 C148,4 134,16 104,16 L-104,16 C-134,16 -148,4 -146,-16Z" fill="url(#${g}-crust)"/>` +
        `<path d="M-146,-16 L146,-16 L146,-9 C60,-5 -60,-5 -146,-9Z" fill="#ecd0a0"/>` + grillMarks(-4, 12),
    },
    fladen_oben: {
      h: 22, name: 'Flatbread',
      draw: (g) => `<path d="M-152,11 C-154,-3 -132,-11 -100,-11 L100,-11 C132,-11 154,-3 152,11Z" fill="url(#${g}-flat)"/>` + grillMarks(-10, 6),
    },
    fladen_unten: {
      h: 18, name: 'Flatbread',
      draw: (g) => `<path d="M-152,-9 L152,-9 C152,3 134,9 100,9 L-100,9 C-134,9 -152,3 -152,-9Z" fill="url(#${g}-flat)"/>` + grillMarks(-6, 7),
    },
    salat: { h: 22, name: 'Salat', draw: () => `<path d="${frill(156, -5, 6, 4, 12)}" fill="#7cc35a" stroke="#5a9e3c" stroke-width="1.5"/><path d="${frill(150, -2, 2, 2, 15)}" fill="#9bd86f"/>` },
    spinat: { h: 18, name: 'Babyspinat', draw: () => `<path d="${frill(154, -4, 5, 4, 14)}" fill="#3f7f2c" stroke="#2c5e1e" stroke-width="1.3"/><path d="${frill(146, -1, 2, 2, 18)}" fill="#4f9236"/>` },
    rucola: { h: 20, name: 'Rucola', draw: () => `<path d="${frill(152, -4, 5, 5, 8)}" fill="#4e8f3a" stroke="#356b26" stroke-width="1.2"/>` },
    basilikum: { h: 18, name: 'Basilikum', draw: () => leafRow(['#3f9b3a', '#4fae48'], 0.85) },
    koriander: { h: 16, name: 'Koriander', draw: () => leafRow(['#5aa03c', '#68ad45'], 0.7) },
    kresse: {
      h: 14, name: 'Kresse',
      draw: () => Array.from({ length: 22 }, (_, i) => at(-136 + i * 13, 2, (i % 3 - 1) * 12, 1,
        `<path d="M0,6 L0,-2" stroke="#e6edcf" stroke-width="1.4"/><ellipse cx="-2.6" cy="-3" rx="3" ry="1.8" fill="#7dbb3a"/><ellipse cx="2.6" cy="-3" rx="3" ry="1.8" fill="#8cc43c"/>`)).join(''),
    },
    tomate: { h: 16, name: 'Strauchtomaten', draw: () => slices('#d93a2f', '#ef6a55', '#b82c22', 16) },
    mozzarella: { h: 16, name: 'Mozzarella', draw: () => slices('#fffdf6', '#ffffff', '#dfd5bd', 16) },
    avocado: { h: 14, name: 'Avocado', draw: () => slices('#c5df7a', '#e4efa2', '#4d7a2a', 14, 4) },
    gurke: { h: 10, name: 'Gurke', draw: () => slices('#5c9b3c', '#cfe9b4', '#4f8f33', 10, 4) },
    schafskaese: {
      h: 14, name: 'Schafskäse',
      draw: () => pts([[-148, 46], [-98, 38], [-56, 50], [-2, 42], [44, 48], [96, 52]], (x, w) =>
        `<rect x="${x}" y="-7" width="${w}" height="14" rx="3" fill="#fdfbf3" stroke="#ddd5c0" stroke-width="1.2"/>`),
    },
    hartkaese: { h: 8, name: 'Ital. Hartkäse', draw: () => `<path d="M-146,-3 L146,-4 L140,4 L-140,4Z" fill="#f2e2ad" stroke="#d6bd76" stroke-width="1"/>` },
    haehnchen: {
      h: 26, name: 'Hähnchen-Filet',
      draw: () => `<path d="M-142,-10 C-100,-14 -40,-8 0,-12 C40,-15 100,-9 142,-11 L144,9 C100,13 40,8 0,12 C-40,14 -100,9 -144,10Z" fill="#d59a5b"/>` +
        `<path d="M-142,-10 C-100,-14 -40,-8 0,-12 C40,-15 100,-9 142,-11 L142,-4 C100,-3 40,-2 0,-5 C-40,-6 -100,-3 -142,-3Z" fill="#e4b67c"/>` +
        Array.from({ length: 9 }, (_, i) => `<path d="M${-120 + i * 30},-9 l10,18" stroke="#8e5427" stroke-width="3" stroke-linecap="round" opacity=".55"/>`).join(''),
    },
    suesskartoffel: { h: 18, name: 'Süßkartoffel', draw: () => `<path d="${frill(148, -7, 7, 2, 20)}" fill="#f08a3a" stroke="#c9661f" stroke-width="1.3"/>` },
    rotkohl: {
      h: 14, name: 'Rotkohl',
      draw: () => `<path d="${frill(150, -5, 5, 3, 10)}" fill="#7d3d93"/>` +
        Array.from({ length: 12 }, (_, i) => `<path d="M${-140 + i * 24},${i % 2 ? -2 : 2} c6,-4 12,-4 18,0" stroke="#a462b5" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join(''),
    },
    roestzwiebeln: {
      h: 12, name: 'Crunchy Onions',
      draw: () => Array.from({ length: 16 }, (_, i) => `<path d="M${-142 + i * 18},${i % 2 ? 2 : -1} c4,-6 10,-6 14,0" stroke="${i % 3 ? '#b8742e' : '#d39a4c'}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join(''),
    },
    frischkaese: sLayer('Frischkäse', '#fffaf0', '#e2d6bb'),
    sundried: sLayer('Sundried Tomato Aufstrich', '#b8432c', '#8a2c1a'),
    misomayo: sLayer('Miso Mayo', '#f2dca8', '#c9ad6c'),
    chimichurri: sLayer('Chimichurri', '#567f2a', '#36591a'),
    salsa: sLayer('Mexican Salsa', '#d9472f', '#a8301d'),
    tapenade: sLayer('Oliventapenade', '#3b3326', '#211b12'),
  };

  /* ---------- Hilfen ---------- */
  // Beschriftung; lange Namen werden zweizeilig. s gleicht die Vergrößerung aus.
  function lbl(name, y, s, fs = 17, x = 0, anchor = 'middle', cls = 'lbl') {
    let lines = [name];
    if (name.length > 13 && name.includes(' ')) {
      const words = name.split(' ');
      let best = 1, diff = 1e9;
      for (let i = 1; i < words.length; i++) {
        const d = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length);
        if (d < diff) { diff = d; best = i; }
      }
      lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')];
    }
    const tx = f(x / s);
    const ty = f((y - (lines.length > 1 && anchor === 'start' ? fs * 0.55 : 0)) / s);
    return `<text${cls ? ` class="${cls}"` : ''} x="${tx}" y="${ty}" text-anchor="${anchor}" style="font-size:${f(fs / s)}px;stroke-width:${f(5 / s)}px">` +
      lines.map((l, i) => `<tspan x="${tx}"${i ? ' dy="1.1em"' : ''}>${esc(l)}</tspan>`).join('') + '</text>';
  }
  const img = (src, w, h, cls) =>
    `<image class="${cls || 'bild'}" href="${src}" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
  // Foto einer Zutat mit gezeichnetem Ersatz (falls das Foto fehlt)
  const zArt = (p, k, z, size, ers) => p.foto
    ? img(FOTO.zutaten + k + FOTO.endung, size, size) + `<g class="ersatz" style="display:none" transform="scale(${ers})">${z.top()}</g>`
    : z.top();
  const meta = (p, o) => `data-pid="${esc(p.id)}" data-opts='${JSON.stringify(o)}'`;
  const CROP = { bowl: '140 110 320 250', wrap: '125 150 370 180', sandwich: '130 140 340 210' };

  /* =====================================================================
     BOWL / SALAT / CURRY
     ===================================================================== */
  function bowlSVG(p, o) {
    const g = 'f' + (++uid);
    const items = [p.basis].concat(p.zutaten).filter((k) => Z[k] || console.warn('Unbekannte Zutat:', k));
    const n = items.length;
    const viel = n > 8;
    const ES = p.foto ? 1 : viel ? 1.35 : 1.55;
    const CX = 300, CY = p.foto ? 203 : 216;
    const RX = p.foto ? (viel ? 238 : 216) : 196, RY = p.foto ? (n > 7 ? 164 : 152) : viel ? 168 : 160;
    // Fotos: bei gerader Anzahl um einen halben Schritt drehen, damit unten mittig keine Zutat am Hinweis klebt
    const dreh = p.foto && n % 2 === 0 ? 180 / n : 0;
    const slots = [[-84, -6], [-30, -14], [30, -14], [86, -6], [-58, 12], [0, 14], [58, 12], [0, -2], [-104, 4], [104, 4]];

    const ings = items.map((k, i) => {
      const z = Z[k];
      const a = rad(-90 + dreh + (i * 360) / n);
      const ex = CX + Math.cos(a) * RX, ey = CY + Math.sin(a) * RY;
      const d = (0.04 * i).toFixed(2);
      const FS = viel ? 88 : n > 7 ? 96 : 108; // Fotogröße: bei vielen Zutaten etwas kleiner
      const label = p.foto ? lbl(z.name, FS * 0.58 + 6, 1, viel ? 15.5 : 17) : lbl(z.name, 50, ES);
      if (p.foto) {
        const ha = rad((i * 360) / Math.max(1, n - 1));
        const hx = i ? 300 + Math.cos(ha) * 70 : 300, hy = i ? 222 + Math.sin(ha) * 70 : 222;
        return { sy: 0, svg: `<g class="ing" style="--hx:${f(hx)}px;--hy:${f(hy)}px;--hs:.5;--ex:${f(ex)}px;--ey:${f(ey)}px;--es:1;--d:${d}s">${zArt(p, k, z, FS, 1.6)}${label}</g>` };
      }
      if (i === 0) {
        return { sy: -99, svg: `<g class="ing" style="--hx:300px;--hy:192px;--hs:1;--ex:${f(ex)}px;--ey:${f(ey)}px;--es:${ES};--d:${d}s">` +
          `<g class="as-home">${z.mound ? z.mound() : z.top()}</g><g class="as-out">${z.top()}</g>${label}</g>` };
      }
      const [sx, sy] = slots[(i - 1) % slots.length];
      return { sy, svg: `<g class="ing" style="--hx:${300 + sx}px;--hy:${192 + sy}px;--hs:1.15;--ex:${f(ex)}px;--ey:${f(ey)}px;--es:${ES};--d:${d}s">${z.top()}${label}</g>` };
    }).sort((a, b) => a.sy - b.sy).map((t) => t.svg).join('');

    if (p.foto) {
      return `<svg class="food bowl foto" viewBox="0 0 600 460" aria-hidden="true" ${meta(p, o)}>
        <g class="vessel-foto" style="--gx:300px;--gy:226px">${img(FOTO.schalen + (p.schale || 'weiss') + FOTO.endung, 400, 330, 'pflicht')}</g>
        ${ings}
        <g class="ganz-foto" style="--gx:300px;--gy:226px">${img(FOTO.gerichte + p.id + FOTO.endung, 440, 360, 'pflicht')}</g>
      </svg>`;
    }

    const c = p.schale === 'kraft'
      ? ['#a87d50', '#dcb88b', '#cfa676', '#9c7247', '#6a4a2c', '#8a6440']
      : ['#d6cebd', '#ffffff', '#f3efe5', '#cfc6b3', '#b9ae97', '#2f8a56'];
    return `<svg class="food bowl" viewBox="${o.crop ? CROP.bowl : '0 0 600 460'}" aria-hidden="true" ${meta(p, o)}>
      <defs>
        <linearGradient id="${g}-body" x1="0" x2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".35" stop-color="${c[1]}"/><stop offset=".7" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>
        <linearGradient id="${g}-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[4]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>
      </defs>
      <g class="vessel">
        <ellipse cy="146" rx="118" ry="13" fill="rgba(40,30,10,.14)"/>
        <ellipse rx="140" ry="40" fill="url(#${g}-in)"/>
      </g>
      ${ings}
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
    const items = p.zutaten.filter((k) => Z[k] || console.warn('Unbekannte Zutat:', k));
    const n = items.length;
    const cols = n > 6 ? 3 : 2;
    const dx = cols === 3 ? 130 : 176;
    const rows = Math.ceil(n / cols);
    const es = p.foto ? 0.9 : cols === 3 ? 1.25 : 1.5;
    const fills = items.map((k, i) => {
      const z = Z[k];
      const r = Math.floor(i / cols), j = i % cols;
      const m = Math.min(cols, n - r * cols); // Anzahl in dieser Reihe
      const x = 300 + (j - (m - 1) / 2) * dx;
      const y = 240 + (r - (rows - 1) / 2) * 100;
      return `<g class="ing" style="--hx:${f(x)}px;--hy:240px;--hs:.2;--ex:${f(x)}px;--ey:${f(y)}px;--es:${es};--d:${(0.45 + 0.06 * i).toFixed(2)}s">` +
        `${zArt(p, k, z, 96, 1.5)}${lbl(z.name, p.foto ? 56 : 44, es)}</g>`;
    }).join('');

    const sheet = p.foto
      ? `<g transform="translate(300 420)">${img(FOTO.schalen + 'tortilla' + FOTO.endung, 360, 360, 'pflicht')}</g>`
      : `<circle cx="300" cy="420" r="180" fill="url(#${g}-tor)"/>` +
        scatter(40, 165, 165, 9, (x, y, r) => `<ellipse cx="${f(300 + x)}" cy="${f(420 + y)}" rx="${f(3 + r() * 7)}" ry="${f(2 + r() * 4)}" fill="#b9813f" opacity="${f(0.12 + r() * 0.25)}"/>`);

    const cut = items.slice(0, 5).map((k, i) =>
      `<circle cx="${[-9, 8, -6, 9, -2][i]}" cy="${[-34, -16, 1, 18, 35][i]}" r="13" fill="${Z[k].farbe}"/>`).join('');
    const log = p.foto
      ? `<g transform="translate(300 240)">${img(FOTO.gerichte + p.id + FOTO.endung, 420, 250, 'pflicht')}</g>`
      : `<rect x="150" y="180" width="300" height="120" rx="60" fill="url(#${g}-log)"/>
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
          </g>`;

    return `<svg class="food wrap${p.foto ? ' foto' : ''}" viewBox="${o.crop && !p.foto ? CROP.wrap : '0 0 600 460'}" aria-hidden="true" ${meta(p, o)}>
      <defs>
        <radialGradient id="${g}-tor"><stop offset="0" stop-color="#f9e9c4"/><stop offset=".75" stop-color="#f0d39a"/><stop offset="1" stop-color="#d9ad68"/></radialGradient>
        <linearGradient id="${g}-log" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3b8"/><stop offset=".45" stop-color="#ecc98a"/><stop offset=".85" stop-color="#d7a660"/><stop offset="1" stop-color="#c28c4a"/></linearGradient>
        <clipPath id="${g}-cut"><ellipse cx="444" cy="240" rx="25" ry="56"/></clipPath>
      </defs>
      ${p.foto ? '' : '<ellipse class="sw-schatten" cx="300" cy="300" rx="170" ry="12" fill="rgba(40,30,10,.14)"/>'}
      <g class="w-shift">
        <g class="w-sheet">${sheet}</g>
        <text class="lbl" x="300" y="268" text-anchor="middle" style="--d:.55s">Weizen-Tortilla</text>
        <g class="w-log">${log}</g>
      </g>
      <g class="w-fill">${fills}</g>
    </svg>`;
  }

  /* =====================================================================
     SANDWICH / FLATBREAD
     ===================================================================== */
  function sandwichSVG(p, o) {
    const g = 'f' + (++uid);
    const L = p.schichten.filter((k) => S[k] || console.warn('Unbekannte Schicht:', k));
    const n = L.length;
    const OV = 5;
    const hs = L.map((k) => S[k].h);
    const total = hs.reduce((a, b) => a + b, 0) - OV * (n - 1);
    let yb = 240 + total / 2;
    const closedY = hs.map((h) => { const cy = yb - h / 2; yb -= h - OV; return cy; });

    const layers = L.map((k, i) => {
      const s = S[k];
      const ey = 405 - i * (350 / (n - 1));
      const er = i % 2 ? 2.5 : -2.5;
      const art = p.foto
        ? img(FOTO.schichten + k + FOTO.endung, 320, Math.min(54, s.h * 2), 'bild') + `<g class="ersatz" style="display:none">${s.draw(g)}</g>`
        : s.draw(g);
      return `<g class="ing" style="--hx:300px;--hy:${f(closedY[i])}px;--hs:1;--ex:232px;--ey:${f(ey)}px;--es:1;--er:${er}deg;--d:${(0.05 * (n - 1 - i)).toFixed(2)}s">` +
        `${art}<g class="lbl"><path d="M156,0 H170" stroke="#9aa59e" stroke-width="2"/>${lbl(s.name, 6, 1, 17, 178, 'start', '')}</g></g>`;
    }).join('');

    return `<svg class="food sandwich${p.foto ? ' foto' : ''}" viewBox="${o.crop && !p.foto ? CROP.sandwich : '0 0 600 460'}" aria-hidden="true" ${meta(p, o)}>
      <defs>
        <linearGradient id="${g}-crust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a462"/><stop offset=".6" stop-color="#b98443"/><stop offset="1" stop-color="#9c6a2e"/></linearGradient>
        <linearGradient id="${g}-flat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcaa"/><stop offset="1" stop-color="#d9a85f"/></linearGradient>
      </defs>
      <ellipse class="sw-schatten" cx="300" cy="${f(240 + total / 2 + 8)}" rx="160" ry="12" fill="rgba(40,30,10,.14)"/>
      ${layers}
      ${p.foto ? `<g class="ganz-foto" style="--gx:300px;--gy:240px">${img(FOTO.gerichte + p.id + FOTO.endung, 420, 320, 'pflicht')}</g>` : ''}
    </svg>`;
  }

  /* =====================================================================
     FOTO-VERSIONEN: Wrap (rollt sich auf) und Sandwich/Flatbread (geht auseinander)
     ===================================================================== */
  // Raster für die Zutaten: bis zu 3 Spalten, mittig ausgerichtet
  function raster(n, cy, dy, dx) {
    const cols = Math.min(3, n), rows = Math.ceil(n / cols);
    return Array.from({ length: n }, (_, i) => {
      const r = Math.floor(i / cols), j = i % cols, m = Math.min(cols, n - r * cols);
      return [300 + (j - (m - 1) / 2) * dx, cy + (r - (rows - 1) / 2) * dy];
    });
  }

  function wrapFoto(p, o) {
    const items = p.zutaten.filter((k) => Z[k] || console.warn('Unbekannte Zutat:', k));
    const n = items.length;
    const FS = n > 6 ? 88 : 100;
    const pos = raster(n, 210, n > 6 ? 112 : 130, 168);
    const fills = items.map((k, i) => {
      const [x, y] = pos[i];
      return `<g class="ing" style="--hx:470px;--hy:215px;--hs:.15;--ex:${f(x)}px;--ey:${f(y)}px;--es:1;--d:${(0.5 + 0.05 * i).toFixed(2)}s">` +
        `${zArt(p, k, Z[k], FS, 1.5)}${lbl(Z[k].name, FS * 0.55 + 6, 1, n > 6 ? 15.5 : 17)}</g>`;
    }).join('');
    return `<svg class="food wrap foto" viewBox="0 0 600 460" aria-hidden="true" ${meta(p, o)}>
      <g class="wf-sheet"><g transform="translate(300 215)">${img(FOTO.schalen + (p.tortilla || 'tortilla') + FOTO.endung, 580, 360, 'pflicht')}</g></g>
      <g class="wf-roll"><g transform="translate(300 225)">${img(FOTO.gerichte + p.id + FOTO.endung, 500, 340, 'pflicht')}</g></g>
      ${fills}
    </svg>`;
  }

  function sandwichFoto(p, o) {
    const g = 'f' + (++uid);
    const L = p.schichten.filter((k) => S[k] || console.warn('Unbekannte Schicht:', k));
    const unten = L[0], oben = L[L.length - 1], mitte = L.slice(1, -1).reverse();
    const n = mitte.length;
    const FS = n > 6 ? 84 : 94;
    const fladen = unten.startsWith('fladen');
    const pos = raster(n, fladen ? 218 : 228, n > 3 ? 124 : 0, 168);
    const sArt = (k, w, h) => img(FOTO.schichten + k + FOTO.endung, w, h) +
      `<g class="ersatz" style="display:none" transform="scale(${f(w / 330)})">${S[k].draw(g)}</g>`;
    const brot = (k, y, w, h, d) =>
      `<g class="ing brot" style="--hx:300px;--hy:225px;--hs:.9;--ex:300px;--ey:${y}px;--es:1;--d:${d}s">${sArt(k, w, h)}</g>`;
    const fills = mitte.map((k, i) => {
      const [x, y] = pos[i];
      return `<g class="ing" style="--hx:300px;--hy:225px;--hs:.2;--ex:${f(x)}px;--ey:${f(y)}px;--es:1;--d:${(0.18 + 0.05 * i).toFixed(2)}s">` +
        `${sArt(k, FS, FS)}${lbl(S[k].name, FS * 0.55 + 6, 1, 16)}</g>`;
    }).join('');
    return `<svg class="food sandwich foto" viewBox="0 0 600 460" aria-hidden="true" ${meta(p, o)}>
      <defs>
        <linearGradient id="${g}-crust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a462"/><stop offset=".6" stop-color="#b98443"/><stop offset="1" stop-color="#9c6a2e"/></linearGradient>
        <linearGradient id="${g}-flat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcaa"/><stop offset="1" stop-color="#d9a85f"/></linearGradient>
      </defs>
      ${fladen ? brot(unten, 402, 260, 88, '0') : brot(unten, 412, 340, 80, '0')}
      ${fills}
      ${fladen ? brot(oben, 46, 290, 108, '0') : brot(oben, 50, 340, 100, '0')}
      <g class="ganz-foto" style="--gx:300px;--gy:225px">${img(FOTO.gerichte + p.id + FOTO.endung, 500, 330, 'pflicht')}</g>
    </svg>`;
  }

  /* ---------- Öffentliche Funktionen ---------- */
  function render(p, o) {
    o = o || {};
    reg[p.id] = p;
    if (p.foto && o.deko) {
      return `<svg class="food foto" viewBox="-200 -160 400 320" aria-hidden="true" ${meta(p, o)}>${img(FOTO.gerichte + p.id + FOTO.endung, 400, 320, 'pflicht')}</svg>`;
    }
    if (p.typ === 'wrap') return p.foto ? wrapFoto(p, o) : wrapSVG(p, o);
    if (p.typ === 'sandwich') return p.foto ? sandwichFoto(p, o) : sandwichSVG(p, o);
    return bowlSVG(p, o);
  }

  // Fehlt ein Foto: Zutat → Zeichnung einblenden; ganzes Gericht → komplett gezeichnet
  document.addEventListener('error', (e) => {
    const im = e.target;
    if (!(im instanceof SVGImageElement)) return;
    const svg = im.closest('svg.food');
    if (!svg) return;
    if (im.classList.contains('pflicht')) {
      if (svg.dataset.ersetzt) return;
      svg.dataset.ersetzt = '1';
      const p = reg[svg.dataset.pid];
      if (!p || !svg.parentNode) return;
      const tmp = document.createElement('div');
      tmp.innerHTML = render(Object.assign({}, p, { foto: false }), JSON.parse(svg.dataset.opts || '{}'));
      svg.replaceWith(tmp.firstElementChild);
      return;
    }
    const ers = im.nextElementSibling;
    if (ers && ers.classList.contains('ersatz')) ers.style.display = '';
    im.remove();
  }, true);

  function zutatenNamen(p) {
    if (p.typ === 'sandwich') {
      return [...new Set(p.schichten.slice().reverse().map((k) => (S[k] || {}).name).filter(Boolean))];
    }
    const keys = p.typ === 'wrap' ? p.zutaten : [p.basis].concat(p.zutaten);
    const names = keys.map((k) => (Z[k] || {}).name).filter(Boolean);
    return p.typ === 'wrap' ? ['Weizen-Tortilla'].concat(names) : names;
  }

  // Alle Bilder, die ein Gericht im Foto-Modus braucht
  function bilderListe(p) {
    if (p.typ === 'sandwich') return [FOTO.gerichte + p.id + FOTO.endung].concat(p.schichten.map((k) => FOTO.schichten + k + FOTO.endung));
    if (p.typ === 'wrap') return [FOTO.gerichte + p.id + FOTO.endung, FOTO.schalen + (p.tortilla || 'tortilla') + FOTO.endung].concat(p.zutaten.map((k) => FOTO.zutaten + k + FOTO.endung));
    return [FOTO.gerichte + p.id + FOTO.endung, FOTO.schalen + (p.schale || 'weiss') + FOTO.endung].concat([p.basis].concat(p.zutaten).map((k) => FOTO.zutaten + k + FOTO.endung));
  }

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

  window.Food = { render, attach, zutatenNamen, bilderListe, Z, S, FOTO };
})();
