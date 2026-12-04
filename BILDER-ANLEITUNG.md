# Bilder-Anleitung: echte Fotos für die Gerichte

Die Website kann jedes Gericht als **Foto** zeigen. Beim Antippen fliegen dann echte
Zutaten-Fotos heraus. Solange ein Bild fehlt, zeigt die Seite automatisch die
gezeichnete Version. Es kann also nichts kaputtgehen, und die Bilder können nach
und nach dazukommen.

## So funktioniert es

Ein Gericht besteht aus mehreren Einzelbildern:

| Ordner | Was | Ansicht |
|---|---|---|
| `assets/gerichte/<id>` | das ganze, fertige Gericht | Bowl/Salat: **von oben**. Wrap/Sandwich: **schräg von der Seite** |
| `assets/schalen/weiss` | die **leere** weiße Schale | von oben |
| `assets/schalen/tortilla` | eine flache, ausgebreitete Tortilla | von oben |
| `assets/zutaten/<name>` | **eine** Portion einer Zutat | von oben |
| `assets/schichten/<name>` | eine Sandwich-Schicht (Brot, Tomatenscheiben …) | von der Seite, breites Format |

**Zutaten-Bilder werden geteilt:** `zutaten/haehnchen` erscheint in allen 8 Gerichten
mit Hähnchen. Jede Zutat braucht man nur einmal.

Wenn die Bilder eines Gerichts da sind, wird in `js/produkte.js` beim Gericht
`foto: true` eingetragen. Das übernimmt Claude.

## Wichtig, bevor es live geht

KI-Bilder sind super für den Prototyp. Auf der echten Website sollten aber
**echte Fotos** der Gerichte stehen (eigene oder die offiziellen von dean&david).
Sonst sehen Kunden etwas, das so nicht geliefert wird. Bitte bei der Franchise-Zentrale
nachfragen, welche Fotos verwendet werden dürfen.

## Prompts für ChatGPT (Bildgenerierung)

Am besten **alle Bilder in einem Chat** erstellen und am Anfang diesen Stil festlegen,
damit Licht und Farben überall gleich sind:

> Wir erstellen eine Serie von Food-Fotos für eine Catering-Website. Stil für ALLE Bilder:
> fotorealistisch, professionelle Food-Fotografie, weiches Tageslicht von links oben,
> frische, satte Farben, hohe Schärfe. Freigestellt auf **transparentem Hintergrund**
> (PNG), falls das nicht geht, auf reinem Weiß. Kein Text, keine Hände, kein Besteck,
> kein Tisch, keine Deko. Quadratisch 1024×1024.

Danach für jedes Bild einen der folgenden Prompts verwenden.

**1. Ganzes Gericht (Salat/Bowl/Curry):**
> Bild: „Caesar Chicken Salad“ in einer runden, schlichten weißen Schale, **exakt von oben**
> fotografiert, Schale mittig und füllt ca. 90 % des Bildes. Zutaten: Römersalat,
> gegrilltes Hähnchen in Streifen, Kirschtomaten, halbiertes Ei, gehobelter Hartkäse,
> Croûtons, Caesar Dressing. Zutaten in Bereichen angeordnet wie bei einer Bowl.

**2. Leere Schale** (nur einmal nötig):
> Bild: genau dieselbe runde weiße Schale, leer, exakt von oben, mittig, füllt ca. 90 % des Bildes.

**3. Eine Zutat** (pro Zutat einmal):
> Bild: eine kleine Portion **gegrillte Hähnchenstreifen**, exakt von oben, als lockeres
> Häufchen, mittig, füllt ca. 70 % des Bildes. Ohne Teller.

Für Saucen/Dressings: *„ein Klecks / Spiegel Caesar Dressing, von oben, ohne Teller“*.

**4. Wrap** (ganz):
> Bild: „Caesar Chicken Wrap“, Weizen-Tortilla aufgerollt und schräg halbiert, so dass man
> die Füllung sieht, **von der Seite** fotografiert, Querformat, mittig.

**5. Tortilla flach** (nur einmal nötig):
> Bild: eine runde Weizen-Tortilla, flach ausgebreitet, exakt von oben, mittig.

**6. Sandwich / Flatbread** (ganz):
> Bild: „Chicken Avocado Sandwich“ von der Seite, man sieht die Schichten, Querformat, mittig.

**7. Sandwich-Schicht** (pro Schicht einmal):
> Bild: eine Schicht **Strauchtomaten-Scheiben**, nebeneinander in einer Reihe, exakt **von der
> Seite**, sehr breites flaches Format (z. B. 1536×512), mittig.

## Am einfachsten: eine Collage pro Gericht

So hat es bei den Salaten super funktioniert: **ein Bild pro Gericht**, auf dem die leere
Schale, jede Zutat in einem eigenen Kästchen und unten das fertige Gericht zu sehen sind
(alles auf demselben hellen Untergrund). Claude schneidet die Teile aus, entfernt den
Hintergrund und baut sie ein.

Prompt dafür:

> Erstelle eine Food-Foto-Collage für „<Name des Gerichts>“. Oben ein Raster aus gleich großen
> Kästchen auf hellem Stein-Untergrund: 1. die leere helle Schale, dann jede Zutat einzeln als
> kleine Portion: <Zutaten aufzählen>. Jede Zutat komplett im Kästchen, mit Abstand zum Rand,
> Zutaten nicht vermischen. Unten groß das fertige Gericht in derselben Schale. Fotorealistisch,
> weiches Tageslicht, kein Text.

Tipps:
- **Ein Gericht pro Bild** statt mehrere auf einem Bild: dann ist jedes Teil größer und schärfer.
- Bei weißen Zutaten (Feta, Ziegenkäse, Parmesan) hilft ein etwas dunklerer Untergrund.
- **Noch besser:** ein Blatt mit allen Zutaten einzeln (je eine Portion, weißer Hintergrund, mit Abstand zueinander) + pro Gericht nur noch das fertige Gericht. Die Zutaten werden dann für alle Gerichte wiederverwendet.
- Bilder einfach hier im Chat hochladen.

Claude speichert die Bilder als `.webp` (viel kleiner als PNG, lädt schneller).

## Komplette Liste aller Bilder

Insgesamt sind es 114 Bilder, davon sind **110 schon da** (abgehakt). Die Zahl in Klammern sagt, in wie vielen Gerichten das Bild vorkommt.

### Ganze Gerichte (28)

- [x] `gerichte/falafel-tahini-salad`: Falafel Tahini Salad
- [x] `gerichte/avocado-halloumi-salad`: Avocado Halloumi Salad
- [x] `gerichte/paris-salad`: Paris Salad
- [x] `gerichte/caesar-chicken-salad`: Caesar Chicken Salad
- [x] `gerichte/chicken-vitality-salad`: Chicken Vitality Salad
- [x] `gerichte/big-easy-beef-salad`: Big Easy Beef Salad
- [x] `gerichte/salmon-spring-salad`: Salmon Spring Salad
- [x] `gerichte/veggie-buddha-bowl`: Veggie Buddha Bowl
- [x] `gerichte/vegan-falafel-bowl`: Vegan Falafel Bowl
- [x] `gerichte/japanese-beef-bowl`: Japanese Beef Bowl
- [x] `gerichte/crunchy-chicken-bowl`: Crunchy Chicken Bowl
- [x] `gerichte/chicken-teriyaki-bowl`: Chicken Teriyaki Bowl
- [x] `gerichte/avocado-chicken-bowl`: Avocado Chicken Bowl
- [x] `gerichte/salmon-avocado-bowl`: Salmon Avocado Bowl
- [x] `gerichte/california-poke-bowl`: California Poke Bowl
- [ ] `gerichte/yellow-avocado-curry`: Yellow Avocado Curry
- [ ] `gerichte/red-thai-chicken-curry`: Red Thai Chicken Curry
- [x] `gerichte/caesar-chicken-wrap`: Caesar Chicken Wrap
- [x] `gerichte/veggie-goat-wrap`: Veggie Goat Wrap
- [x] `gerichte/falafel-mezze-wrap`: Falafel Mezze Wrap
- [x] `gerichte/hot-chicken-teriyaki-wrap`: Hot Chicken Teriyaki Wrap
- [x] `gerichte/hot-kebab-wrap`: Hot Kebab Wrap
- [x] `gerichte/pesto-chicken-flatbread`: Pesto Chicken Flatbread
- [x] `gerichte/oliven-schafskaese-flatbread`: Oliven Schafskäse Flatbread
- [x] `gerichte/creamy-coriander-avocado-flatbread`: Creamy Coriander Avocado Flatbread
- [x] `gerichte/avocado-mozzarella-sandwich`: Avocado Mozzarella Sandwich
- [x] `gerichte/chicken-avocado-sandwich`: Chicken Avocado Sandwich
- [x] `gerichte/vegan-sweet-potato-sandwich`: Vegan Sweet Potato Sandwich

### Schale & Tortilla (3)

- [x] `schalen/weiss`: leere Schale (17)
- [x] `schalen/tortilla`: flache Tortilla (3)
- [x] `schalen/tortilla-gegrillt`: flache Tortilla (2)

### Zutaten (59)

- [x] `zutaten/salat`: Salat (16)
- [x] `zutaten/gurke`: Gurke (9)
- [x] `zutaten/tomate`: Kirschtomaten (9)
- [x] `zutaten/haehnchen`: Hähnchen (8)
- [x] `zutaten/avocado`: Avocado (6)
- [x] `zutaten/edamame`: Edamame (6)
- [x] `zutaten/reis`: Jasmin-Duftreis (6)
- [x] `zutaten/granatapfel`: Granatapfelkerne (5)
- [x] `zutaten/minze`: Minze (5)
- [x] `zutaten/quinoareis`: Quinoa & Vollkornreis (5)
- [x] `zutaten/rotkohl`: Rotkohl (5)
- [x] `zutaten/koriander`: Koriander (5)
- [x] `zutaten/sesam`: Sesam (5)
- [x] `zutaten/rotebete`: Rote Bete (4)
- [x] `zutaten/honigsenf`: Honey Mustard Dressing (4)
- [x] `zutaten/paprika`: Paprika (4)
- [x] `zutaten/fruehlingszwiebel`: Frühlingszwiebeln (4)
- [x] `zutaten/roestzwiebeln`: Crunchy Onions (4)
- [x] `zutaten/falafel`: Falafel (3)
- [x] `zutaten/hummus`: Hummus (3)
- [x] `zutaten/walnuesse`: Walnüsse (3)
- [x] `zutaten/ei`: Ei (3)
- [x] `zutaten/karotte`: Karotten (3)
- [x] `zutaten/lachs`: Räucherlachs (3)
- [x] `zutaten/gemuese`: Gegrilltes Gemüse (3)
- [x] `zutaten/sojasesam`: Soja Sesam Sauce (3)
- [x] `zutaten/mango`: Mango (3)
- [x] `zutaten/rucola`: Rucola (3)
- [x] `zutaten/frischkaese`: Frischkäse (3)
- [x] `zutaten/suesskartoffel`: Süßkartoffel (2)
- [x] `zutaten/croutons`: Croûtons (2)
- [x] `zutaten/ziegenkaese`: Ziegenkäse (2)
- [x] `zutaten/weintrauben`: Weintrauben (2)
- [x] `zutaten/hartkaese`: Ital. Hartkäse (2)
- [x] `zutaten/caesar`: Caesar Dressing (2)
- [x] `zutaten/schafskaese`: Schafskäse (2)
- [x] `zutaten/kerne`: Kürbis- & Sonnenblumenkerne (2)
- [x] `zutaten/kresse`: Kresse (2)
- [x] `zutaten/rind`: Weiderind (2)
- [x] `zutaten/erdnuesse`: Erdnüsse (2)
- [x] `zutaten/lemonherbs`: Lemon Herbs Sauce (2)
- [x] `zutaten/misomayo`: Miso Mayo (2)
- [x] `zutaten/spicyginger`: Spicy Ginger Sauce (2)
- [x] `zutaten/limette`: Limette (2)
- [x] `zutaten/teriyaki`: Teriyaki Sauce (2)
- [x] `zutaten/spinat`: Babyspinat (2)
- [x] `zutaten/tahini`: Tahini Lemon Dressing (1)
- [x] `zutaten/halloumi`: Halloumi (1)
- [x] `zutaten/rucoladressing`: Rucola Dressing (1)
- [x] `zutaten/balsamico`: Balsamico Dressing (1)
- [x] `zutaten/kartoffeln`: Roast Potatoes (1)
- [ ] `zutaten/mangokokos`: Mango Kokos Sauce (1)
- [ ] `zutaten/redthai`: Red Thai Sauce (1)
- [x] `zutaten/datteln`: Datteln (1)
- [x] `zutaten/salsa`: Mexican Salsa (1)
- [x] `zutaten/harissareis`: Harissa-Reis (1)
- [x] `zutaten/kebab`: planted.kebab (1)
- [x] `zutaten/zwiebel`: Rote Zwiebeln (1)
- [x] `zutaten/kebabsauce`: Kebab Sauce (1)

### Sandwich-Schichten, von der Seite (24)

- [x] `schichten/tomate`: Strauchtomaten (5)
- [x] `schichten/spinat`: Babyspinat (4)
- [x] `schichten/fladen_unten`: Flatbread (3)
- [x] `schichten/frischkaese`: Frischkäse (3)
- [x] `schichten/fladen_oben`: Flatbread (3)
- [x] `schichten/avocado`: Avocado (3)
- [x] `schichten/brot_unten`: Sandwichbrot (3)
- [x] `schichten/brot_oben`: Sandwichbrot (3)
- [x] `schichten/haehnchen`: Hähnchen-Filet (2)
- [x] `schichten/mozzarella`: Mozzarella (2)
- [x] `schichten/kresse`: Kresse (2)
- [x] `schichten/sundried`: Sundried Tomato Aufstrich (2)
- [x] `schichten/basilikum`: Basilikum (2)
- [x] `schichten/chimichurri`: Chimichurri (1)
- [x] `schichten/tapenade`: Oliventapenade (1)
- [x] `schichten/rucola`: Rucola (1)
- [x] `schichten/schafskaese`: Schafskäse (1)
- [x] `schichten/salsa`: Mexican Salsa (1)
- [x] `schichten/hartkaese`: Ital. Hartkäse (1)
- [x] `schichten/koriander`: Koriander (1)
- [x] `schichten/misomayo`: Miso Mayo (1)
- [x] `schichten/suesskartoffel`: Süßkartoffel (1)
- [x] `schichten/rotkohl`: Rotkohl (1)
- [x] `schichten/roestzwiebeln`: Crunchy Onions (1)

