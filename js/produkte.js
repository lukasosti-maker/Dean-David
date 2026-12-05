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
   preis:      Text, z. B. "9,90 € / Portion" – oder null
   ===================================================================== */

window.EINSTELLUNGEN = {
  email: 'catering@example.com',            // ← Platzhalter: echte Adresse eintragen
  telefon: '+49 000 0000000',               // ← Platzhalter
  ort: 'Musterstraße 1, 00000 Musterstadt', // ← Platzhalter
  // ⚠ Netto oder brutto? Bitte mit deinem Dad klären und hier ergänzen.
  preisHinweis: 'Preise pro Portion · Preisliste Stand 03.04.2026 · Lieferung & Equipment auf Anfrage',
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
  { id: 'sweets', station: 'Sweet Corner', name: 'Sweets', untertitel: 'Für den süßen Moment', text: 'Kuchen, Muffins, Bowls und Gebäck – perfekt zum Kaffee.' },
];

window.PRODUKTE = [
  /* ================= SALATE ================= */
  {
    id: 'falafel-tahini-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Falafel Tahini Salad',
    beschreibung: 'Falafel, Süßkartoffel, cremiger Hummus, Rote Bete, Granatapfelkerne und Gurken, verfeinert mit frischer Minze.',
    basis: 'salat', zutaten: ['falafel', 'suesskartoffel', 'hummus', 'rotebete', 'granatapfel', 'gurke', 'minze', 'tahini'],
    merkmale: ['vegan'], preis: '13,95 €',
  },
  {
    id: 'avocado-halloumi-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Avocado Halloumi Salad',
    beschreibung: 'Frisch gegrillter Halloumi, Avocado, Kirschtomaten, Gurke, Granatapfelkerne, geröstete Croûtons und frische Minze.',
    basis: 'salat', zutaten: ['halloumi', 'avocado', 'tomate', 'gurke', 'granatapfel', 'croutons', 'minze', 'honigsenf'],
    merkmale: ['vegetarisch'], preis: '13,95 €',
  },
  {
    id: 'paris-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Paris Salad',
    beschreibung: 'Original französischer Ziegenkäse, Walnüsse, knackige Paprika und süße Weintrauben.',
    basis: 'salat', zutaten: ['ziegenkaese', 'walnuesse', 'paprika', 'weintrauben', 'honigsenf'],
    merkmale: ['vegetarisch'], preis: '13,45 €',
  },
  {
    id: 'caesar-chicken-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Caesar Chicken Salad',
    beschreibung: 'Frisch gegrillte Hähnchen-Filetstreifen, Kirschtomaten, Ei, ital. Hartkäse und geröstete Croûtons.',
    basis: 'salat', zutaten: ['haehnchen', 'tomate', 'ei', 'hartkaese', 'croutons', 'caesar'],
    preis: '13,95 €',
  },
  {
    id: 'chicken-vitality-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Chicken Vitality Salad',
    beschreibung: 'Gegrillte Hähnchen-Filetstreifen, Karotten, Schafskäse, Gurken, Ei, Kürbis- & Sonnenblumenkerne und frische Kresse.',
    basis: 'salat', zutaten: ['haehnchen', 'karotte', 'schafskaese', 'gurke', 'ei', 'kerne', 'kresse', 'rucoladressing'],
    preis: '13,95 €',
  },
  {
    id: 'big-easy-beef-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Big Easy Beef Salad',
    beschreibung: 'Frisch gegrilltes Weiderind, Edamame, Karotte, Paprika, Erdnüsse und Frühlingszwiebeln.',
    basis: 'salat', zutaten: ['rind', 'edamame', 'karotte', 'paprika', 'erdnuesse', 'fruehlingszwiebel', 'balsamico'],
    preis: '14,95 €',
  },
  {
    id: 'salmon-spring-salad', kategorie: 'salate', typ: 'bowl', foto: true, name: 'Salmon Spring Salad',
    beschreibung: 'Norwegischer Premium-Räucherlachs, Roast Potatoes, Schafskäse, Kirschtomaten, Kürbis- & Sonnenblumenkerne und Kresse.',
    basis: 'salat', zutaten: ['lachs', 'kartoffeln', 'schafskaese', 'tomate', 'kerne', 'kresse', 'honigsenf'],
    preis: '15,95 €',
  },

  /* ================= BOWLS ================= */
  {
    id: 'veggie-buddha-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Veggie Buddha Bowl',
    beschreibung: 'Gegrilltes Gemüse, Süßkartoffel, Rote Bete, Edamame und Walnüsse auf warmem Quinoa & Vollkornreis mit frischem Salat.',
    basis: 'quinoareis', zutaten: ['gemuese', 'suesskartoffel', 'rotebete', 'edamame', 'walnuesse', 'salat', 'sojasesam'],
    merkmale: ['vegetarisch'], preis: '14,25 €',
  },
  {
    id: 'vegan-falafel-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Vegan Falafel Bowl',
    beschreibung: 'Falafel, cremiger Hummus, Granatapfelkerne, Rote Bete, Gurken, Karotten und Minze auf warmem Quinoa & Vollkornreis.',
    basis: 'quinoareis', zutaten: ['falafel', 'hummus', 'granatapfel', 'rotebete', 'gurke', 'karotte', 'minze', 'salat', 'lemonherbs'],
    merkmale: ['vegan'], preis: '14,45 €',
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
    preis: '14,95 €',
  },
  {
    id: 'chicken-teriyaki-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Chicken Teriyaki Bowl',
    beschreibung: 'Gegrillte Hähnchen-Filetstreifen, Rotkohl, Kirschtomaten, Gurken, Frühlingszwiebeln, Sesam und Limette auf Jasmin-Duftreis.',
    basis: 'reis', zutaten: ['haehnchen', 'rotkohl', 'tomate', 'gurke', 'fruehlingszwiebel', 'sesam', 'limette', 'teriyaki'],
    preis: '14,95 €',
  },
  {
    id: 'avocado-chicken-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Avocado Chicken Bowl',
    beschreibung: 'Frisch gegrilltes Hähnchen-Filet, Avocado, Paprika, Kirschtomaten, Koriander, Frühlingszwiebeln und Limette auf Quinoa & Vollkornreis.',
    basis: 'quinoareis', zutaten: ['haehnchen', 'avocado', 'paprika', 'tomate', 'koriander', 'fruehlingszwiebel', 'limette', 'salat', 'lemonherbs'],
    preis: '14,95 €',
  },
  // ⚠ Die nächsten zwei Bowls stammen aus der Bild-Collage – Zutaten & Text bitte mit der echten Karte prüfen
  {
    id: 'salmon-avocado-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'Salmon Avocado Bowl',
    beschreibung: 'Räucherlachs, Avocado, Edamame, Rote Bete, Crunchy Onions, Sesam und Koriander auf Quinoa & Vollkornreis mit frischem Salat.',
    basis: 'quinoareis', zutaten: ['lachs', 'avocado', 'edamame', 'rotebete', 'roestzwiebeln', 'sesam', 'koriander', 'salat', 'sojasesam'],
    preis: '16,45 €',
  },
  {
    id: 'california-poke-bowl', kategorie: 'bowls', typ: 'bowl', foto: true, name: 'California Poke Bowl',
    beschreibung: 'Lachs, Avocado, Mango, Gurke, Frühlingszwiebeln, Crunchy Onions und Sesam auf Jasmin-Duftreis mit Miso Mayo und Spicy Ginger Sauce.',
    basis: 'reis', zutaten: ['lachs', 'avocado', 'mango', 'gurke', 'fruehlingszwiebel', 'roestzwiebeln', 'sesam', 'misomayo', 'spicyginger'],
    preis: '16,45 €',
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
    preis: '13,00 € · 1 Wrap = 2 Hälften',
  },
  {
    id: 'veggie-goat-wrap', kategorie: 'wraps', typ: 'wrap', foto: true, name: 'Veggie Goat Wrap',
    beschreibung: 'Handgedreht mit französischem Ziegenkäse, Datteln, Weintrauben, Walnüssen, Paprika, Rucola & Salat, Frischkäse und Honey Mustard Dressing.',
    zutaten: ['ziegenkaese', 'datteln', 'weintrauben', 'walnuesse', 'paprika', 'rucola', 'salat', 'frischkaese', 'honigsenf'],
    merkmale: ['vegetarisch'], preis: null,
  },
  {
    id: 'falafel-mezze-wrap', kategorie: 'wraps', typ: 'wrap', foto: true, name: 'Falafel Mezze Wrap',
    beschreibung: 'Handgedreht mit Falafel, cremigem Hummus, Avocado, Rotkohl, Minze, Granatapfelkernen, Rucola, Salat und Mexican Salsa.',
    zutaten: ['falafel', 'hummus', 'avocado', 'rotkohl', 'minze', 'granatapfel', 'rucola', 'salat', 'salsa'],
    merkmale: ['vegan'], preis: null,
  },
  {
    id: 'hot-chicken-teriyaki-wrap', kategorie: 'wraps', typ: 'wrap', foto: true, tortilla: 'tortilla-gegrillt', name: 'Hot Chicken Teriyaki Wrap',
    beschreibung: 'Frisch gegrillter Wrap mit Hähnchen-Filet, Reis, Babyspinat, Kirschtomaten, Gurken, Frischkäse und Teriyaki Sauce.',
    zutaten: ['haehnchen', 'reis', 'spinat', 'tomate', 'gurke', 'frischkaese', 'teriyaki'],
    merkmale: ['warm'], preis: '9,95 €',
  },
  {
    id: 'hot-kebab-wrap', kategorie: 'wraps', typ: 'wrap', foto: true, tortilla: 'tortilla-gegrillt', name: 'Hot Kebab Wrap',
    beschreibung: 'Frisch gegrillter Wrap mit Harissa-Reis, planted.kebab, Babyspinat, mariniertem Rotkohl, Gurken, Kirschtomaten, roten Zwiebeln, Minze und Kebab Sauce.',
    zutaten: ['harissareis', 'kebab', 'spinat', 'rotkohl', 'gurke', 'tomate', 'zwiebel', 'minze', 'kebabsauce'],
    merkmale: ['vegan', 'warm'], preis: null,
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
  { id: 'mango-kokosmilchreis', kategorie: 'sweets', typ: 'einfach', name: 'Mango Kokosmilchreis', beschreibung: '', merkmale: ['vegetarisch'], preis: '4,25 €' },
  { id: 'acai-smoothie-bowl', kategorie: 'sweets', typ: 'einfach', name: 'Açaí Smoothie Bowl', beschreibung: 'Mit Erdbeeren, roten Beeren, Açaí, Banane, Haferflocken und Mandeln.', merkmale: ['vegan'], preis: '5,75 €' },
  { id: 'bircher-muesli', kategorie: 'sweets', typ: 'einfach', name: 'Bircher Müsli', beschreibung: 'Mit Granatapfelkernen.', merkmale: ['vegetarisch'], preis: '5,25 €' },
  { id: 'himbeer-mandel-brownie', kategorie: 'sweets', typ: 'einfach', name: 'Himbeer Mandel Brownie', beschreibung: 'Mit Schokolade und Haselnüssen.', merkmale: ['vegetarisch'], preis: '3,95 €' },
  { id: 'carrot-cake', kategorie: 'sweets', typ: 'einfach', name: 'Carrot Cake', beschreibung: 'Mit Frischkäse-Topping und Pistazien.', merkmale: ['vegetarisch'], preis: '3,95 €' },
  { id: 'double-chocolate-muffin', kategorie: 'sweets', typ: 'einfach', name: 'Double Chocolate Muffin', beschreibung: '', merkmale: ['vegan'], preis: '4,25 €' },
  { id: 'blueberry-crumble-muffin', kategorie: 'sweets', typ: 'einfach', name: 'Blueberry Crumble Muffin', beschreibung: '', merkmale: ['vegetarisch'], preis: '4,25 €' },
  { id: 'red-berry-granola-yoghurt', kategorie: 'sweets', typ: 'einfach', name: 'Red Berry Granola Yoghurt', beschreibung: '', merkmale: ['vegetarisch'] },
  { id: 'mango-matcha-yoghurt', kategorie: 'sweets', typ: 'einfach', name: 'Mango Matcha Yoghurt', beschreibung: '', merkmale: ['vegetarisch'] },
  { id: 'pain-au-chocolat', kategorie: 'sweets', typ: 'einfach', name: 'Pain au Chocolat', beschreibung: '', merkmale: ['vegan'], preis: '3,45 €' },
  { id: 'vegan-croissant', kategorie: 'sweets', typ: 'einfach', name: 'Vegan Croissant', beschreibung: '', merkmale: ['vegan'], preis: '3,25 €' },
  { id: 'cinnamon-swirl', kategorie: 'sweets', typ: 'einfach', name: 'Cinnamon Swirl', beschreibung: '', merkmale: ['vegetarisch'] },
  { id: 'cranberry-porridge-bread', kategorie: 'sweets', typ: 'einfach', name: 'Cranberry Porridge Bread', beschreibung: '', merkmale: ['vegetarisch'] },
];
