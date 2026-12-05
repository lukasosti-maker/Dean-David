/* =====================================================================
   produkte.js – HIER pflegst du das Angebot.

   Stand: Speisekarte von deananddavid.com (Screenshots vom 04.12.).
   Preise: aus der Artikelübersicht vom 03.04.2026 (NUR Verkaufspreise!).
   ⚠ Bitte mit dem tatsächlichen CATERING-Angebot deines Dads abgleichen
     (Store-Karte und Catering-Karte sind nicht unbedingt gleich).

   typ:        "bowl" (Bowls, Salate, Curries), "wrap", "sandwich"
               (auch Flatbreads) oder "einfach" (ohne Animation, z. B. Sweets)
   basis:      (bowl) Grundlage: salat, reis, quinoareis
   zutaten:    (bowl/wrap) Namen aus js/food.js → Objekt "Z"
   schichten:  (sandwich) von UNTEN nach OBEN, Namen aus js/food.js → "S"
   merkmale:   z. B. ["vegan"], ["vegetarisch"], ["scharf"], ["warm"]
   foto:       true = echte Fotos benutzen (siehe BILDER-ANLEITUNG.md)
   preis:      Text, z. B. "9,90 €" – oder null ("Preis auf Anfrage")
   optionen:   statt preis: mehrere Größen/Sorten, z. B.
               [['Classic', '13,95 €'], ['Snack 500 ml', '7,45 €']]
   hinweis:    kleiner Zusatz-Text, z. B. "Auch mit planted Chicken"
   einheit:    "Port." (Standard), "Stk." oder "mal"
   ===================================================================== */

window.EINSTELLUNGEN = {
  email: 'catering@example.com',            // ← Platzhalter: echte Adresse eintragen
  telefon: '+49 000 0000000',               // ← Platzhalter
  ort: 'Musterstraße 1, 00000 Musterstadt', // ← Platzhalter
  // Alle Preise in produkte.js sind NETTO (Info von deinem Dad).
  preisZusatz: 'netto',                     // steht klein hinter jedem Preis
  preisHinweis: 'Alle Preise netto zzgl. MwSt. · Preisliste Stand 03.04.2026',
};

/* ---------- Mengenrechner ----------
   ⚠ FAUSTREGELN = PLATZHALTER – bitte mit deinem Dad abstimmen!
   Die Zahlen bedeuten: Portionen pro Person.
     schale = Salate, Bowls & Curries
     hand   = Wraps, Flatbreads & Sandwiches
     sweets = Sweets
   Beispiel: 20 Personen × 0.6 = 12 Salate & Bowls.                     */
window.RECHNER = {
  anlaesse: [
    { id: 'mittag',  name: 'Mittagessen',     text: 'Eine richtige Mahlzeit pro Person', schale: 0.6,  hand: 0.5, sweets: 0.5 },
    { id: 'meeting', name: 'Meeting & Snack', text: 'Kleine Stärkung zwischendurch',     schale: 0.25, hand: 0.6, sweets: 0.5 },
    { id: 'event',   name: 'Buffet & Event',  text: 'Viel Abwechslung für längere Feiern', schale: 0.6, hand: 0.7, sweets: 0.75 },
  ],
  puffer: 0.1,          // "Etwas mehr einplanen" = +10 %
  startPersonen: 20,
};

window.KATEGORIEN = [
  { id: 'salate', station: 'Salad Bar', name: 'Salate', untertitel: 'Frisch. Lecker. Gesund.', text: 'Knackige Salate mit hausgemachten Dressings – alle mit knusprigem Landbrot.' },
  { id: 'bowls', station: 'Bowl Station', name: 'Bowls', untertitel: 'Warm & kalt', text: 'Sättigende Bowls auf Jasmin-Duftreis oder Quinoa & Vollkornreis.' },
  { id: 'curries', station: 'Curry Kitchen', name: 'Curries', untertitel: 'Warm & würzig', text: 'Cremige Currys mit frischem Gemüse und Jasmin-Duftreis.' },
  { id: 'wraps', station: 'Wrap Station', name: 'Wraps', untertitel: 'Handgedreht & frisch gegrillt', text: 'Handlich und sauber zu essen – ideal für Meetings und Events.' },
  { id: 'flatbreads', station: 'Flatbread Station', name: 'Flatbreads', untertitel: 'Frisch gegrillt', text: 'Knusprig gegrilltes Flatbread, großzügig belegt.' },
  { id: 'sandwiches', station: 'Sandwich Corner', name: 'Sandwiches', untertitel: 'Frisch gegrillt', text: 'Gegrilltes Sandwichbrot mit frischen Zutaten.' },
  { id: 'boxen', station: 'Boxen & Platten', name: 'Boxen', untertitel: 'Fertig gemischt fürs Team', text: 'Lunch-Boxen, gemischte Wrap-, Sandwich- und Flatbread-Boxen, Obst, Dips und mehr.', einheit: 'Stk.', start: 1 },
  { id: 'sweets', station: 'Sweet Corner', name: 'Sweets', untertitel: 'Für den süßen Moment', text: 'Kuchen, Muffins und Desserts im Weck-Glas – perfekt zum Kaffee.' },
  { id: 'fruehstueck', station: 'Frühstücks-Theke', name: 'Frühstück', untertitel: 'Guter Start in den Tag', text: 'Brezen, Croissants, Müsli und Smoothie Bowls – für Meetings am Morgen.' },
  { id: 'getraenke', station: 'Getränke & Kaffee', name: 'Getränke', untertitel: 'Kalt & heiß', text: 'Kaffee, Smoothies, Säfte, Wasser, Limo und Bier.', einheit: 'Stk.', immer: true },
  { id: 'service', station: 'Equipment & Service', name: 'Service', untertitel: 'Rund ums Catering', text: 'Lieferung, Aufbau, Stehtische und alles, was du für dein Event brauchst.', einheit: 'Stk.', start: 1, immer: true },
];

window.PRODUKTE = [
  /* ================= SALATE ================= */
  {
    id: 'falafel-tahini-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Falafel Tahini Salad',
    beschreibung: 'Falafel, Süßkartoffel, cremiger Hummus, Rote Bete, Granatapfelkerne und Gurken, verfeinert mit frischer Minze.',
    basis: 'salat', zutaten: ['falafel', 'suesskartoffel', 'hummus', 'rotebete', 'granatapfel', 'gurke', 'minze', 'tahini'],
    merkmale: ['vegan'], optionen: [['Classic', '13,95 €'], ['Snack 500 ml', '7,45 €']],
  },
  {
    id: 'avocado-halloumi-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Avocado Halloumi Salad',
    beschreibung: 'Frisch gegrillter Halloumi, Avocado, Kirschtomaten, Gurke, Granatapfelkerne, geröstete Croûtons und frische Minze.',
    basis: 'salat', zutaten: ['halloumi', 'avocado', 'tomate', 'gurke', 'granatapfel', 'croutons', 'minze', 'honigsenf'],
    merkmale: ['vegetarisch'], optionen: [['Classic', '13,95 €'], ['Snack 500 ml', '7,45 €']],
  },
  {
    id: 'paris-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Paris Salad',
    beschreibung: 'Original französischer Ziegenkäse, Walnüsse, knackige Paprika und süße Weintrauben.',
    basis: 'salat', zutaten: ['ziegenkaese', 'walnuesse', 'paprika', 'weintrauben', 'honigsenf'],
    merkmale: ['vegetarisch'], optionen: [['Classic', '13,45 €'], ['Snack 500 ml', '7,25 €']],
  },
  {
    id: 'caesar-chicken-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Caesar Chicken Salad',
    beschreibung: 'Frisch gegrillte Hähnchen-Filetstreifen, Kirschtomaten, Ei, ital. Hartkäse und geröstete Croûtons.',
    basis: 'salat', zutaten: ['haehnchen', 'tomate', 'ei', 'hartkaese', 'croutons', 'caesar'],
    optionen: [['Classic', '13,95 €'], ['Snack 500 ml', '7,45 €']],
    hinweis: 'Auch mit planted Chicken (vegan) erhältlich',
  },
  {
    id: 'chicken-vitality-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Chicken Vitality Salad',
    beschreibung: 'Gegrillte Hähnchen-Filetstreifen, Karotten, Schafskäse, Gurken, Ei, Kürbis- & Sonnenblumenkerne und frische Kresse.',
    basis: 'salat', zutaten: ['haehnchen', 'karotte', 'schafskaese', 'gurke', 'ei', 'kerne', 'kresse', 'rucoladressing'],
    optionen: [['Classic', '13,95 €'], ['Snack 500 ml', '7,45 €']],
    hinweis: 'Auch mit planted Chicken (vegan) erhältlich',
  },
  {
    id: 'big-easy-beef-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Big Easy Beef Salad',
    beschreibung: 'Frisch gegrilltes Weiderind, Edamame, Karotte, Paprika, Erdnüsse und Frühlingszwiebeln.',
    basis: 'salat', zutaten: ['rind', 'edamame', 'karotte', 'paprika', 'erdnuesse', 'fruehlingszwiebel', 'balsamico'],
    optionen: [['Classic', '14,95 €'], ['Snack 500 ml', '7,95 €']],
  },
  {
    id: 'salmon-spring-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Salmon Spring Salad',
    beschreibung: 'Norwegischer Premium-Räucherlachs, Roast Potatoes, Schafskäse, Kirschtomaten, Kürbis- & Sonnenblumenkerne und Kresse.',
    basis: 'salat', zutaten: ['lachs', 'kartoffeln', 'schafskaese', 'tomate', 'kerne', 'kresse', 'honigsenf'],
    optionen: [['Classic', '15,95 €'], ['Snack 500 ml', '8,75 €']],
  },

  /* ================= BOWLS ================= */
  {
    id: 'veggie-buddha-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Veggie Buddha Bowl',
    beschreibung: 'Gegrilltes Gemüse, Süßkartoffel, Rote Bete, Edamame und Walnüsse auf warmem Quinoa & Vollkornreis mit frischem Salat.',
    basis: 'quinoareis', zutaten: ['gemuese', 'suesskartoffel', 'rotebete', 'edamame', 'walnuesse', 'salat', 'sojasesam'],
    merkmale: ['vegetarisch'], optionen: [['Classic', '14,25 €'], ['Snack 500 ml', '7,75 €']],
  },
  {
    id: 'vegan-falafel-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Vegan Falafel Bowl',
    beschreibung: 'Falafel, cremiger Hummus, Granatapfelkerne, Rote Bete, Gurken, Karotten und Minze auf warmem Quinoa & Vollkornreis.',
    basis: 'quinoareis', zutaten: ['falafel', 'hummus', 'granatapfel', 'rotebete', 'gurke', 'karotte', 'minze', 'salat', 'lemonherbs'],
    merkmale: ['vegan'], optionen: [['Classic', '14,45 €'], ['Snack 500 ml', '7,75 €']],
  },
  {
    id: 'japanese-beef-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Japanese Beef Bowl',
    beschreibung: 'Frisch gegrilltes Weiderind, Rotkohl, Gurken, Mango, Miso Mayo, geröstete Erdnüsse und Koriander auf Jasmin-Duftreis.',
    basis: 'reis', zutaten: ['rind', 'rotkohl', 'gurke', 'mango', 'misomayo', 'erdnuesse', 'koriander', 'salat', 'spicyginger'],
    preis: '15,95 €',
  },
  {
    id: 'crunchy-chicken-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Crunchy Chicken Bowl',
    beschreibung: 'Gegrillte Hähnchen-Filetstreifen, Edamame, Kirschtomaten, Mango, Granatapfelkerne und Crunchy Onions auf Quinoa & Vollkornreis.',
    basis: 'quinoareis', zutaten: ['haehnchen', 'edamame', 'tomate', 'mango', 'granatapfel', 'roestzwiebeln', 'salat', 'sojasesam'],
    optionen: [['Classic', '14,95 €'], ['Snack 500 ml', '7,95 €']],
    hinweis: 'Auch mit planted Chicken (vegan) erhältlich',
  },
  {
    id: 'chicken-teriyaki-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Chicken Teriyaki Bowl',
    beschreibung: 'Gegrillte Hähnchen-Filetstreifen, Rotkohl, Kirschtomaten, Gurken, Frühlingszwiebeln, Sesam und Limette auf Jasmin-Duftreis.',
    basis: 'reis', zutaten: ['haehnchen', 'rotkohl', 'tomate', 'gurke', 'fruehlingszwiebel', 'sesam', 'limette', 'teriyaki'],
    optionen: [['Classic', '14,95 €'], ['Snack 500 ml', '7,95 €']],
    hinweis: 'Auch mit planted Chicken (vegan) erhältlich',
  },
  {
    id: 'avocado-chicken-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Avocado Chicken Bowl',
    beschreibung: 'Frisch gegrilltes Hähnchen-Filet, Avocado, Paprika, Kirschtomaten, Koriander, Frühlingszwiebeln und Limette auf Quinoa & Vollkornreis.',
    basis: 'quinoareis', zutaten: ['haehnchen', 'avocado', 'paprika', 'tomate', 'koriander', 'fruehlingszwiebel', 'limette', 'salat', 'lemonherbs'],
    optionen: [['Classic', '14,95 €'], ['Snack 500 ml', '7,95 €']],
    hinweis: 'Auch mit planted Chicken (vegan) erhältlich',
  },
  // ⚠ Die nächsten zwei Bowls stammen aus der Bild-Collage – Zutaten & Text bitte mit der echten Karte prüfen
  {
    id: 'salmon-avocado-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Salmon Avocado Bowl',
    beschreibung: 'Räucherlachs, Avocado, Edamame, Rote Bete, Crunchy Onions, Sesam und Koriander auf Quinoa & Vollkornreis mit frischem Salat.',
    basis: 'quinoareis', zutaten: ['lachs', 'avocado', 'edamame', 'rotebete', 'roestzwiebeln', 'sesam', 'koriander', 'salat', 'sojasesam'],
    optionen: [['Classic', '16,45 €'], ['Snack 500 ml', '9,25 €']],
  },
  {
    id: 'california-poke-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'California Poke Bowl',
    beschreibung: 'Lachs, Avocado, Mango, Gurke, Frühlingszwiebeln, Crunchy Onions und Sesam auf Jasmin-Duftreis mit Miso Mayo und Spicy Ginger Sauce.',
    basis: 'reis', zutaten: ['lachs', 'avocado', 'mango', 'gurke', 'fruehlingszwiebel', 'roestzwiebeln', 'sesam', 'misomayo', 'spicyginger'],
    optionen: [['Classic', '16,45 €'], ['Snack 500 ml', '9,25 €']],
  },

  /* ================= CURRIES ================= */
  {
    id: 'yellow-avocado-curry', kategorie: 'curries', typ: 'bowl', name: 'Yellow Avocado Curry',
    beschreibung: 'Frisches Gemüse, Avocado, Edamame, Röstzwiebeln, Koriander und Sesam in Mango-Kokos-Sauce mit Jasmin-Duftreis.',
    basis: 'reis', zutaten: ['gemuese', 'avocado', 'edamame', 'roestzwiebeln', 'koriander', 'sesam', 'mangokokos'],
    merkmale: ['vegan'], preis: '12,45 €',
  },
  {
    id: 'red-thai-chicken-curry', kategorie: 'curries', typ: 'bowl', name: 'Red Thai Chicken Curry',
    beschreibung: 'Gegrilltes Hähnchen-Filet, frisches Gemüse, Rotkraut, Edamame, Koriander und Sesam in Red Thai Sauce mit Jasmin-Duftreis.',
    basis: 'reis', zutaten: ['haehnchen', 'gemuese', 'rotkohl', 'edamame', 'koriander', 'sesam', 'redthai'],
    merkmale: ['scharf'], preis: '12,95 €',
  },

  /* ================= WRAPS ================= */
  {
    id: 'caesar-chicken-wrap', kategorie: 'wraps', typ: 'wrap', foto: true, name: 'Caesar Chicken Wrap',
    beschreibung: 'Handgedreht mit gegrillten Hähnchen-Filetstreifen, Kirschtomaten, Ei, ital. Hartkäse, Rucola & Salat, Frischkäse und Caesar Dressing.',
    zutaten: ['haehnchen', 'tomate', 'ei', 'hartkaese', 'rucola', 'salat', 'frischkaese', 'caesar'],
    preis: '13,00 €', preisInfo: '1 Wrap = 2 Hälften',
  },
  {
    id: 'hot-chicken-teriyaki-wrap', kategorie: 'wraps', typ: 'wrap', foto: true, tortilla: 'tortilla-gegrillt', name: 'Hot Chicken Teriyaki Wrap',
    beschreibung: 'Frisch gegrillter Wrap mit Hähnchen-Filet, Reis, Babyspinat, Kirschtomaten, Gurken, Frischkäse und Teriyaki Sauce.',
    zutaten: ['haehnchen', 'reis', 'spinat', 'tomate', 'gurke', 'frischkaese', 'teriyaki'],
    merkmale: ['warm'], preis: '9,95 €',
  },

  /* ================= FLATBREADS ================= */
  {
    id: 'pesto-chicken-flatbread', kategorie: 'flatbreads', typ: 'sandwich', foto: true, name: 'Pesto Chicken Flatbread',
    beschreibung: 'Frisch gegrilltes Flatbread mit Hähnchen-Filet, Strauchtomaten, Mozzarella, Babyspinat, Frischkäse und Chimichurri.',
    schichten: ['fladen_unten', 'frischkaese', 'spinat', 'haehnchen', 'tomate', 'mozzarella', 'chimichurri', 'fladen_oben'],
    preis: '5,45 €',
  },
  {
    id: 'oliven-schafskaese-flatbread', kategorie: 'flatbreads', typ: 'sandwich', foto: true, name: 'Oliven Schafskäse Flatbread',
    beschreibung: 'Frisch gegrilltes Flatbread mit Schafskäse, Oliventapenade, Strauchtomaten, Kresse, Rucola und Frischkäse.',
    schichten: ['fladen_unten', 'frischkaese', 'tapenade', 'rucola', 'tomate', 'schafskaese', 'kresse', 'fladen_oben'],
    merkmale: ['vegetarisch'], preis: '5,25 €',
  },
  {
    id: 'creamy-coriander-avocado-flatbread', kategorie: 'flatbreads', typ: 'sandwich', foto: true, name: 'Creamy Coriander Avocado Flatbread',
    beschreibung: 'Frisch gegrilltes Flatbread mit Avocado, Strauchtomaten, ital. Hartkäse, Koriander, Mexican Salsa und Frischkäse.',
    schichten: ['fladen_unten', 'frischkaese', 'salsa', 'avocado', 'tomate', 'hartkaese', 'koriander', 'fladen_oben'],
    merkmale: ['vegetarisch'], preis: '5,25 €',
  },

  /* ================= SANDWICHES ================= */
  {
    id: 'avocado-mozzarella-sandwich', kategorie: 'sandwiches', typ: 'sandwich', foto: true, name: 'Avocado Mozzarella Sandwich',
    beschreibung: 'Frisch gegrilltes Sandwich mit Avocado, Mozzarella, Strauchtomaten, Babyspinat, Basilikum und Sundried Tomato Aufstrich.',
    schichten: ['brot_unten', 'sundried', 'spinat', 'tomate', 'mozzarella', 'avocado', 'basilikum', 'brot_oben'],
    merkmale: ['vegetarisch'], preis: '5,25 €',
  },
  {
    id: 'chicken-avocado-sandwich', kategorie: 'sandwiches', typ: 'sandwich', foto: true, name: 'Chicken Avocado Sandwich',
    beschreibung: 'Frisch gegrilltes Sandwich mit Hähnchen-Filetstreifen, Avocado, Babyspinat, Strauchtomaten, Basilikum und Sundried Tomato Aufstrich.',
    schichten: ['brot_unten', 'sundried', 'spinat', 'haehnchen', 'avocado', 'tomate', 'basilikum', 'brot_oben'],
    preis: '5,45 €',
  },
  {
    id: 'vegan-sweet-potato-sandwich', kategorie: 'sandwiches', typ: 'sandwich', foto: true, name: 'Vegan Sweet Potato Sandwich',
    beschreibung: 'Frisch gegrilltes Sandwich mit Süßkartoffel, Rotkohl, Babyspinat, Crunchy Onions, frischer Kresse und Miso Mayo.',
    schichten: ['brot_unten', 'misomayo', 'spinat', 'suesskartoffel', 'rotkohl', 'roestzwiebeln', 'kresse', 'brot_oben'],
    merkmale: ['vegan'], preis: '5,25 €',
  },

  /* ================= SWEETS (ohne Animation) ================= */
  { id: 'double-chocolate-muffin', kategorie: 'sweets', typ: 'einfach', name: 'Double Chocolate Muffin', merkmale: ['vegan'], preis: '4,25 €' },
  { id: 'blaubeer-muffin', kategorie: 'sweets', typ: 'einfach', name: 'Blaubeer-Muffin', merkmale: ['vegetarisch'], preis: '4,25 €' },
  { id: 'carrot-cake', kategorie: 'sweets', typ: 'einfach', name: 'Karottenkuchen', beschreibung: 'Mit Frischkäse-Topping und Pistazien.', merkmale: ['vegetarisch'], preis: '3,95 €' },
  { id: 'himbeer-brownie', kategorie: 'sweets', typ: 'einfach', name: 'Himbeer-Brownie', beschreibung: 'Glutenfrei.', merkmale: ['vegetarisch'], preis: '3,95 €' },
  { id: 'johannisbeer-banana-bread', kategorie: 'sweets', typ: 'einfach', name: 'Johannisbeer-Banana-Bread', merkmale: ['vegan'], preis: '3,95 €' },
  { id: 'mini-muffin-mix', kategorie: 'sweets', typ: 'einfach', name: 'Mini-Muffin-Mix', beschreibung: 'Kleine Muffins, bunt gemischt.', merkmale: ['vegetarisch'], preis: '1,95 €', einheit: 'Stk.' },
  { id: 'mango-kokosmilchreis', kategorie: 'sweets', typ: 'einfach', name: 'Mango Kokos-Milchreis', beschreibung: 'Dessert im Weck-Glas.', merkmale: ['vegetarisch'], preis: '4,25 €' },
  { id: 'beeren-cheesecake', kategorie: 'sweets', typ: 'einfach', name: 'Beeren-Cheesecake', beschreibung: 'Dessert im Weck-Glas.', merkmale: ['vegetarisch'], preis: '4,25 €' },
  { id: 'chia-pudding', kategorie: 'sweets', typ: 'einfach', name: 'Chia-Pudding', beschreibung: 'Dessert im Weck-Glas.', merkmale: ['vegan'], optionen: [['mit Beeren', '4,25 €'], ['mit Mango', '4,25 €']], optionenTitel: 'Sorte' },
  { id: 'obstsalat', kategorie: 'sweets', typ: 'einfach', name: 'Obstsalat', beschreibung: 'Im Weck-Glas.', merkmale: ['vegan'], preis: '5,45 €' },

  /* ================= BOXEN & PLATTEN ================= */
  { id: 'lunch-box', kategorie: 'boxen', typ: 'einfach', name: 'Lunch-Box', beschreibung: 'Das komplette Mittagessen für eine Person.', optionen: [['Chicken', '19,45 €'], ['Veggie', '17,95 €'], ['Vegan', '18,95 €']], optionenTitel: 'Sorte' },
  { id: 'wrap-box', kategorie: 'boxen', typ: 'einfach', name: 'Wrap-Box (gemischt)', beschreibung: 'Halbierte Wraps, bunt gemischt.', optionen: [['12 Stück', '70,00 €'], ['24 Stück', '140,00 €']] },
  { id: 'sandwich-box', kategorie: 'boxen', typ: 'einfach', name: 'Sandwich-Box (gemischt)', beschreibung: 'Sandwiches, bunt gemischt.', optionen: [['16 Stück', '80,00 €'], ['32 Stück', '160,00 €']] },
  { id: 'flatbread-box', kategorie: 'boxen', typ: 'einfach', name: 'Flatbread-Box (gemischt)', beschreibung: '16 Flatbreads, bunt gemischt.', preis: '80,00 €' },
  { id: 'sweet-mix', kategorie: 'boxen', typ: 'einfach', name: 'Sweet-Mix', beschreibung: 'Kuchen und Muffins, bunt gemischt.', merkmale: ['vegetarisch'], optionen: [['12 Stück', '46,00 €'], ['16 Stück', '60,00 €']] },
  { id: 'brezel-mix', kategorie: 'boxen', typ: 'einfach', name: 'Brezel-Mix', preis: '14,95 €' },
  { id: 'obstkorb', kategorie: 'boxen', typ: 'einfach', name: 'Obstkorb', beschreibung: 'Frisches Obst für Meeting und Büro.', merkmale: ['vegan'], preis: '39,95 €' },
  { id: 'gemuesesticks', kategorie: 'boxen', typ: 'einfach', name: 'Gemüsesticks im Weck-Glas', merkmale: ['vegetarisch'], preis: '6,45 €' },
  { id: 'dips', kategorie: 'boxen', typ: 'einfach', name: 'Dips', merkmale: ['vegetarisch'], optionen: [['Guacamole', '9,95 €'], ['Hummus Chimichurri', '7,45 €'], ['Tomaten-Frischkäse', '7,45 €'], ['Kräuter-Frischkäse', '7,45 €']], optionenTitel: 'Sorte' },
  { id: 'nussriegel', kategorie: 'boxen', typ: 'einfach', name: 'Foodloose Nussriegel', preis: '2,45 €' },

  /* ================= FRÜHSTÜCK ================= */
  { id: 'breze', kategorie: 'fruehstueck', typ: 'einfach', name: 'Breze', merkmale: ['vegetarisch'], optionen: [['classic', '1,95 €'], ['mit Landbutter', '2,95 €'], ['mit Frischkäse & Rucola', '3,45 €']], optionenTitel: 'Sorte' },
  { id: 'vegan-croissant', kategorie: 'fruehstueck', typ: 'einfach', name: 'Croissant classic', merkmale: ['vegan'], preis: '3,25 €' },
  { id: 'pain-au-chocolat', kategorie: 'fruehstueck', typ: 'einfach', name: 'Pain au Chocolat', merkmale: ['vegan'], preis: '3,45 €' },
  { id: 'mini-gebaeck', kategorie: 'fruehstueck', typ: 'einfach', name: 'Mini-Gebäck', optionen: [['Mini-Croissant', '2,45 €'], ['Mini-Croissant pikant', '2,65 €'], ['Mini-Schoko-Snack', '2,65 €']], optionenTitel: 'Sorte' },
  { id: 'bircher-muesli', kategorie: 'fruehstueck', typ: 'einfach', name: 'Bircher Müsli', beschreibung: 'Mit Granatapfelkernen.', merkmale: ['vegetarisch'], preis: '5,25 €' },
  { id: 'acai-smoothie-bowl', kategorie: 'fruehstueck', typ: 'einfach', name: 'Açaí Smoothie Bowl', beschreibung: 'Mit Erdbeeren, roten Beeren, Açaí, Banane, Haferflocken und Mandeln.', merkmale: ['vegan'], preis: '5,75 €' },
  { id: 'green-smoothie-bowl', kategorie: 'fruehstueck', typ: 'einfach', name: 'Green Smoothie Bowl', preis: '5,75 €' },
  { id: 'tropical-mango-bowl', kategorie: 'fruehstueck', typ: 'einfach', name: 'Tropical Mango Bowl', preis: '5,45 €' },
  { id: 'chocolate-banana-bowl', kategorie: 'fruehstueck', typ: 'einfach', name: 'Chocolate-Banana-Bowl', preis: '5,45 €' },
  { id: 'berry-overnight', kategorie: 'fruehstueck', typ: 'einfach', name: 'Berry Overnight', preis: '5,25 €' },
  { id: 'raw-cacao', kategorie: 'fruehstueck', typ: 'einfach', name: 'Raw Cacao', preis: '5,25 €' },

  /* ================= GETRÄNKE ================= */
  { id: 'kaffee-kanne', kategorie: 'getraenke', typ: 'einfach', name: 'Kaffee-Kanne', beschreibung: '2 Liter frischer Kaffee.', preis: '24,95 €', einheit: 'Stk.', start: 1 },
  { id: 'smoothie', kategorie: 'getraenke', typ: 'einfach', name: 'Smoothie 0,3 l', optionen: [['Green Machine', '5,95 €'], ['Super Green Matcha', '5,95 €'], ['Sunrise', '5,95 €'], ['Mango Passion', '5,95 €']], optionenTitel: 'Sorte' },
  { id: 'smoothie-karaffe', kategorie: 'getraenke', typ: 'einfach', name: 'Smoothie-Karaffe 1,5 l', optionen: [['Green Machine', '30,00 €'], ['Super Green Matcha', '30,00 €'], ['Sunrise', '30,00 €'], ['Mango-Chia-Booster', '25,00 €']], optionenTitel: 'Sorte', einheit: 'Stk.', start: 1 },
  { id: 'cold-pressed-juice', kategorie: 'getraenke', typ: 'einfach', name: 'Cold Pressed Juice 0,25 l', optionen: [['Green Guru', '4,95 €'], ['Berry Love', '4,95 €'], ['Glow Kit', '4,95 €']], optionenTitel: 'Sorte' },
  { id: 'ingwer-shot', kategorie: 'getraenke', typ: 'einfach', name: 'Ingwer-Shot', optionen: [['Kurkuma', '3,45 €'], ['Granatapfel', '3,45 €'], ['Spirulina', '3,45 €']], optionenTitel: 'Sorte' },
  { id: 'ice-tea', kategorie: 'getraenke', typ: 'einfach', name: 'Ice-Tea dean&david 0,33 l', preis: '3,45 €' },
  { id: 'wasser', kategorie: 'getraenke', typ: 'einfach', name: 'Wasser', optionen: [['Adelholzener still 0,25 l', '1,95 €'], ['Vöslauer still 0,5 l', '2,75 €'], ['Vöslauer prickelnd 0,5 l', '2,75 €']], optionenTitel: 'Sorte' },
  { id: 'softdrinks', kategorie: 'getraenke', typ: 'einfach', name: 'Softdrinks 0,2 l', optionen: [['Coca-Cola', '2,25 €'], ['Coca-Cola light', '2,25 €'], ['Fanta', '2,25 €'], ['Sprite', '2,25 €']], optionenTitel: 'Sorte' },
  { id: 'saefte', kategorie: 'getraenke', typ: 'einfach', name: 'Saft 0,2 l', optionen: [['Apfelsaft', '2,75 €'], ['Orangensaft', '2,75 €']], optionenTitel: 'Sorte' },
  { id: 'limo', kategorie: 'getraenke', typ: 'einfach', name: 'Bio-Limo & Cola 0,33 l', optionen: [['Bionade', '2,95 €'], ['Bionade Holunder', '2,95 €'], ['Fritz Spritz', '2,95 €'], ['Fritz Kola', '2,95 €'], ['Fritz Kola zuckerfrei', '2,95 €']], optionenTitel: 'Sorte' },
  { id: 'red-bull', kategorie: 'getraenke', typ: 'einfach', name: 'Red Bull', beschreibung: 'Classic oder sugarfree.', preis: '3,45 €' },
  { id: 'bier', kategorie: 'getraenke', typ: 'einfach', name: 'Bier 0,33 l', optionen: [['Tegernseer Hell', '3,45 €'], ['Beck\'s Pils', '3,45 €'], ['Beck\'s Gold', '3,45 €'], ['Beck\'s Lemon', '3,45 €']], optionenTitel: 'Sorte' },

  /* ================= EQUIPMENT & SERVICE ================= */
  { id: 'lieferung', kategorie: 'service', typ: 'einfach', name: 'Lieferung', optionen: [['Anlieferung & Abholung', '19,00 €'], ['Anlieferung (Einweg)', '19,00 €']], optionenTitel: 'Art', einheit: 'mal' },
  { id: 'aufbau', kategorie: 'service', typ: 'einfach', name: 'Aufbau & Abbau', preis: '80,00 €', einheit: 'mal' },
  { id: 'stehtisch', kategorie: 'service', typ: 'einfach', name: 'Stehtisch', preis: '35,00 €', einheit: 'Stk.' },
  { id: 'husse', kategorie: 'service', typ: 'einfach', name: 'Husse für Stehtisch', preis: '30,00 €', einheit: 'Stk.' },
  { id: 'brotkorb', kategorie: 'service', typ: 'einfach', name: 'Brotkorb', preis: '10,00 €', einheit: 'Stk.' },
  { id: 'besteckkiste', kategorie: 'service', typ: 'einfach', name: 'Besteckkiste', preis: '10,00 €', einheit: 'Stk.' },
  { id: 'equipment-pauschale', kategorie: 'service', typ: 'einfach', name: 'Equipment-Pauschale', preis: '7,00 €', einheit: 'mal' },
];
