/* =====================================================================
   produkte.js – HIER pflegst du das Angebot.

   Alle Texte sind Beispiele/Platzhalter und müssen noch durch das
   echte Angebot ersetzt werden.

   typ:        "bowl" (auch für Salate), "wrap" oder "sandwich"
   basis:      (Bowl/Salat) die Grundlage: reis, quinoa, salat
   zutaten:    (Bowl/Salat/Wrap) Liste der Zutaten – mögliche Namen
               stehen in js/food.js im Objekt "Z"
   schichten:  (Sandwich) von UNTEN nach OBEN – mögliche Namen stehen
               in js/food.js im Objekt "S"
   schale:     (optional) "kraft" = braune Catering-Schale
   merkmale:   (optional) z. B. ["vegan"] oder ["vegetarisch"]
   preis:      Text, z. B. "9,90 € / Portion" – oder null
   ===================================================================== */

window.EINSTELLUNGEN = {
  email: 'catering@example.com',      // ← Platzhalter: echte Adresse eintragen
  telefon: '+49 000 0000000',         // ← Platzhalter
  ort: 'Musterstraße 1, 00000 Musterstadt', // ← Platzhalter
};

window.KATEGORIEN = [
  { id: 'bowls', name: 'Bowls', untertitel: 'Warm & kalt', text: 'Sättigende Bowls mit Reis oder Quinoa – ideal fürs Business-Lunch.' },
  { id: 'salate', name: 'Salate', untertitel: 'Knackig & frisch', text: 'Bunte Salate mit hausgemachten Dressings, frisch zubereitet.' },
  { id: 'wraps', name: 'Wraps', untertitel: 'Perfekt für unterwegs', text: 'Handlich und sauber zu essen – ideal für Meetings und Events.' },
  { id: 'sandwiches', name: 'Sandwiches', untertitel: 'Reich belegt', text: 'Frisch gebackenes Brot, großzügig belegt.' },
];

window.PRODUKTE = [
  // ---------- Bowls ----------
  {
    id: 'teriyaki-bowl', kategorie: 'bowls', typ: 'bowl',
    name: 'Chicken Teriyaki Bowl',
    beschreibung: 'Jasminreis mit gegrilltem Hähnchen, Edamame und knackigem Gemüse in Teriyaki-Sauce.',
    basis: 'reis',
    zutaten: ['haehnchen', 'edamame', 'karotte', 'rotkohl', 'gurke', 'sesam', 'teriyaki'],
    preis: null,
  },
  {
    id: 'falafel-bowl', kategorie: 'bowls', typ: 'bowl',
    name: 'Falafel Hummus Bowl',
    beschreibung: 'Quinoa mit Falafel, cremigem Hummus, Kichererbsen und frischem Gemüse.',
    basis: 'quinoa',
    zutaten: ['falafel', 'hummus', 'kichererbsen', 'tomate', 'gurke', 'rotkohl', 'tahini'],
    merkmale: ['vegan'],
    preis: null,
  },

  // ---------- Salate ----------
  {
    id: 'greek-salad', kategorie: 'salate', typ: 'bowl', schale: 'kraft',
    name: 'Greek Salad',
    beschreibung: 'Der Klassiker mit Feta, Oliven, Tomaten, Gurke und roten Zwiebeln.',
    basis: 'salat',
    zutaten: ['feta', 'oliven', 'tomate', 'gurke', 'zwiebel', 'joghurt'],
    merkmale: ['vegetarisch'],
    preis: null,
  },
  {
    id: 'avocado-chicken-salad', kategorie: 'salate', typ: 'bowl', schale: 'kraft',
    name: 'Avocado Chicken Salad',
    beschreibung: 'Blattsalat mit Hähnchen, Avocado, Mais und Tomaten – dazu ein leichtes Dressing.',
    basis: 'salat',
    zutaten: ['haehnchen', 'avocado', 'mais', 'tomate', 'paprika', 'honigsenf'],
    preis: null,
  },

  // ---------- Wraps ----------
  {
    id: 'caesar-wrap', kategorie: 'wraps', typ: 'wrap',
    name: 'Chicken Caesar Wrap',
    beschreibung: 'Gegrilltes Hähnchen, Blattsalat, Parmesan und Tomaten mit Caesar-Dressing.',
    zutaten: ['salat', 'haehnchen', 'parmesan', 'tomate', 'caesar'],
    preis: null,
  },
  {
    id: 'falafel-wrap', kategorie: 'wraps', typ: 'wrap',
    name: 'Falafel Wrap',
    beschreibung: 'Falafel mit Hummus, Paprika, Gurke und Rotkohl – komplett pflanzlich.',
    zutaten: ['falafel', 'hummus', 'salat', 'paprika', 'gurke', 'rotkohl'],
    merkmale: ['vegan'],
    preis: null,
  },

  // ---------- Sandwiches ----------
  {
    id: 'club-sandwich', kategorie: 'sandwiches', typ: 'sandwich',
    name: 'Chicken Club Sandwich',
    beschreibung: 'Ciabatta mit Hähnchenbrust, Cheddar, Tomate, Salat und Honig-Senf-Sauce.',
    schichten: ['brot_unten', 'honigsenf', 'salat', 'tomate', 'haehnchen', 'kaese', 'brot_oben'],
    preis: null,
  },
  {
    id: 'caprese-sandwich', kategorie: 'sandwiches', typ: 'sandwich',
    name: 'Caprese Sandwich',
    beschreibung: 'Mozzarella, Tomate und Rucola mit Basilikum-Pesto auf Ciabatta.',
    schichten: ['brot_unten', 'pesto', 'rucola', 'tomate', 'mozzarella', 'brot_oben'],
    merkmale: ['vegetarisch'],
    preis: null,
  },
];
