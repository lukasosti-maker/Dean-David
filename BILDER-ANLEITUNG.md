# Bilder-Anleitung: echte Fotos für die Gerichte

Die Website kann jedes Gericht als **Foto** zeigen. Beim Antippen fliegen dann echte
Zutaten-Fotos heraus. Solange ein Bild fehlt, zeigt die Seite automatisch die
gezeichnete Version. Es kann also nichts kaputtgehen, und die Bilder können nach
und nach dazukommen.

## So funktioniert es

Ein Gericht besteht aus mehreren Einzelbildern:

| Ordner | Was | Ansicht |
|---|---|---|
| `assets/gerichte/<id>.png` | das ganze, fertige Gericht | Bowl/Salat: **von oben**. Wrap/Sandwich: **schräg von der Seite** |
| `assets/schalen/weiss.png` | die **leere** weiße Schale | von oben |
| `assets/schalen/tortilla.png` | eine flache, ausgebreitete Tortilla | von oben |
| `assets/zutaten/<name>.png` | **eine** Portion einer Zutat | von oben |
| `assets/schichten/<name>.png` | eine Sandwich-Schicht (Brot, Tomatenscheiben …) | von der Seite, breites Format |

**Zutaten-Bilder werden geteilt:** `zutaten/haehnchen.png` erscheint in allen 8 Gerichten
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

## Pilot: erstmal nur ein Gericht

Wir testen das Ganze mit dem **Caesar Chicken Salad**. Dafür braucht es 9 Bilder:

- [ ] `gerichte/caesar-chicken-salad.png` (das ganze Gericht von oben)
- [ ] `schalen/weiss.png` (leere Schale)
- [ ] `zutaten/salat.png` (Salat)
- [ ] `zutaten/haehnchen.png` (Hähnchen)
- [ ] `zutaten/tomate.png` (Kirschtomaten)
- [ ] `zutaten/ei.png` (Ei)
- [ ] `zutaten/hartkaese.png` (gehobelter Hartkäse)
- [ ] `zutaten/croutons.png` (Croûtons)
- [ ] `zutaten/caesar.png` (Caesar Dressing)

**So kommen die Bilder rein:** Einfach die Bilder hier im Chat mit Claude hochladen und
dazuschreiben, was drauf ist. Claude schneidet sie zu, entfernt bei Bedarf den weißen
Hintergrund, benennt sie richtig, legt sie in den passenden Ordner und schaltet das
Gericht auf Foto um.

## Komplette Liste aller Bilder

Insgesamt sind es 111 Bilder. Die Zahl in Klammern sagt, in wie vielen Gerichten das
Bild vorkommt. Mit den häufigsten anzufangen lohnt sich am meisten.

### Ganze Gerichte (26)

- [ ] `gerichte/falafel-tahini-salad.png`: Falafel Tahini Salad
- [ ] `gerichte/avocado-halloumi-salad.png`: Avocado Halloumi Salad
- [ ] `gerichte/paris-salad.png`: Paris Salad
- [ ] `gerichte/caesar-chicken-salad.png`: Caesar Chicken Salad
- [ ] `gerichte/chicken-vitality-salad.png`: Chicken Vitality Salad
- [ ] `gerichte/big-easy-beef-salad.png`: Big Easy Beef Salad
- [ ] `gerichte/salmon-spring-salad.png`: Salmon Spring Salad
- [ ] `gerichte/veggie-buddha-bowl.png`: Veggie Buddha Bowl
- [ ] `gerichte/vegan-falafel-bowl.png`: Vegan Falafel Bowl
- [ ] `gerichte/japanese-beef-bowl.png`: Japanese Beef Bowl
- [ ] `gerichte/crunchy-chicken-bowl.png`: Crunchy Chicken Bowl
- [ ] `gerichte/chicken-teriyaki-bowl.png`: Chicken Teriyaki Bowl
- [ ] `gerichte/avocado-chicken-bowl.png`: Avocado Chicken Bowl
- [ ] `gerichte/yellow-avocado-curry.png`: Yellow Avocado Curry
- [ ] `gerichte/red-thai-chicken-curry.png`: Red Thai Chicken Curry
- [ ] `gerichte/caesar-chicken-wrap.png`: Caesar Chicken Wrap
- [ ] `gerichte/veggie-goat-wrap.png`: Veggie Goat Wrap
- [ ] `gerichte/falafel-mezze-wrap.png`: Falafel Mezze Wrap
- [ ] `gerichte/hot-chicken-teriyaki-wrap.png`: Hot Chicken Teriyaki Wrap
- [ ] `gerichte/hot-kebab-wrap.png`: Hot Kebab Wrap
- [ ] `gerichte/pesto-chicken-flatbread.png`: Pesto Chicken Flatbread
- [ ] `gerichte/oliven-schafskaese-flatbread.png`: Oliven Schafskäse Flatbread
- [ ] `gerichte/creamy-coriander-avocado-flatbread.png`: Creamy Coriander Avocado Flatbread
- [ ] `gerichte/avocado-mozzarella-sandwich.png`: Avocado Mozzarella Sandwich
- [ ] `gerichte/chicken-avocado-sandwich.png`: Chicken Avocado Sandwich
- [ ] `gerichte/vegan-sweet-potato-sandwich.png`: Vegan Sweet Potato Sandwich

### Schale & Tortilla (2)

- [ ] `schalen/weiss.png`: leere weiße Schale (15)
- [ ] `schalen/tortilla.png`: flache Tortilla (5)

### Zutaten, von oben (59)

- [ ] `zutaten/salat.png`: Salat (15)
- [ ] `zutaten/tomate.png`: Kirschtomaten (9)
- [ ] `zutaten/gurke.png`: Gurke (8)
- [ ] `zutaten/haehnchen.png`: Hähnchen (8)
- [ ] `zutaten/granatapfel.png`: Granatapfelkerne (5)
- [ ] `zutaten/minze.png`: Minze (5)
- [ ] `zutaten/edamame.png`: Edamame (5)
- [ ] `zutaten/reis.png`: Jasmin-Duftreis (5)
- [ ] `zutaten/rotkohl.png`: Rotkohl (5)
- [ ] `zutaten/avocado.png`: Avocado (4)
- [ ] `zutaten/honigsenf.png`: Honey Mustard Dressing (4)
- [ ] `zutaten/paprika.png`: Paprika (4)
- [ ] `zutaten/quinoareis.png`: Quinoa & Vollkornreis (4)
- [ ] `zutaten/koriander.png`: Koriander (4)
- [ ] `zutaten/falafel.png`: Falafel (3)
- [ ] `zutaten/hummus.png`: Hummus (3)
- [ ] `zutaten/rotebete.png`: Rote Bete (3)
- [ ] `zutaten/walnuesse.png`: Walnüsse (3)
- [ ] `zutaten/ei.png`: Ei (3)
- [ ] `zutaten/karotte.png`: Karotten (3)
- [ ] `zutaten/fruehlingszwiebel.png`: Frühlingszwiebeln (3)
- [ ] `zutaten/gemuese.png`: Gegrilltes Gemüse (3)
- [ ] `zutaten/sesam.png`: Sesam (3)
- [ ] `zutaten/rucola.png`: Rucola (3)
- [ ] `zutaten/frischkaese.png`: Frischkäse (3)
- [ ] `zutaten/suesskartoffel.png`: Süßkartoffel (2)
- [ ] `zutaten/croutons.png`: Croûtons (2)
- [ ] `zutaten/ziegenkaese.png`: Ziegenkäse (2)
- [ ] `zutaten/weintrauben.png`: Weintrauben (2)
- [ ] `zutaten/hartkaese.png`: Ital. Hartkäse (2)
- [ ] `zutaten/caesar.png`: Caesar Dressing (2)
- [ ] `zutaten/schafskaese.png`: Schafskäse (2)
- [ ] `zutaten/kerne.png`: Kürbis- & Sonnenblumenkerne (2)
- [ ] `zutaten/kresse.png`: Kresse (2)
- [ ] `zutaten/rind.png`: Weiderind (2)
- [ ] `zutaten/erdnuesse.png`: Erdnüsse (2)
- [ ] `zutaten/sojasesam.png`: Soja Sesam Sauce (2)
- [ ] `zutaten/lemonherbs.png`: Lemon Herbs Sauce (2)
- [ ] `zutaten/mango.png`: Mango (2)
- [ ] `zutaten/roestzwiebeln.png`: Crunchy Onions (2)
- [ ] `zutaten/limette.png`: Limette (2)
- [ ] `zutaten/teriyaki.png`: Teriyaki Sauce (2)
- [ ] `zutaten/spinat.png`: Babyspinat (2)
- [ ] `zutaten/tahini.png`: Tahini Lemon Dressing (1)
- [ ] `zutaten/halloumi.png`: Halloumi (1)
- [ ] `zutaten/rucoladressing.png`: Rucola Dressing (1)
- [ ] `zutaten/balsamico.png`: Balsamico Dressing (1)
- [ ] `zutaten/lachs.png`: Räucherlachs (1)
- [ ] `zutaten/kartoffeln.png`: Roast Potatoes (1)
- [ ] `zutaten/misomayo.png`: Miso Mayo (1)
- [ ] `zutaten/spicyginger.png`: Spicy Ginger Sauce (1)
- [ ] `zutaten/mangokokos.png`: Mango Kokos Sauce (1)
- [ ] `zutaten/redthai.png`: Red Thai Sauce (1)
- [ ] `zutaten/datteln.png`: Datteln (1)
- [ ] `zutaten/salsa.png`: Mexican Salsa (1)
- [ ] `zutaten/harissareis.png`: Harissa-Reis (1)
- [ ] `zutaten/kebab.png`: planted.kebab (1)
- [ ] `zutaten/zwiebel.png`: Rote Zwiebeln (1)
- [ ] `zutaten/kebabsauce.png`: Kebab Sauce (1)

### Sandwich-Schichten, von der Seite (24)

- [ ] `schichten/tomate.png`: Strauchtomaten (5)
- [ ] `schichten/spinat.png`: Babyspinat (4)
- [ ] `schichten/fladen_unten.png`: Flatbread (untere Hälfte) (3)
- [ ] `schichten/frischkaese.png`: Frischkäse (3)
- [ ] `schichten/fladen_oben.png`: Flatbread (obere Hälfte) (3)
- [ ] `schichten/avocado.png`: Avocado (3)
- [ ] `schichten/brot_unten.png`: Sandwichbrot (untere Hälfte) (3)
- [ ] `schichten/brot_oben.png`: Sandwichbrot (obere Hälfte) (3)
- [ ] `schichten/haehnchen.png`: Hähnchen-Filet (2)
- [ ] `schichten/mozzarella.png`: Mozzarella (2)
- [ ] `schichten/kresse.png`: Kresse (2)
- [ ] `schichten/sundried.png`: Sundried Tomato Aufstrich (2)
- [ ] `schichten/basilikum.png`: Basilikum (2)
- [ ] `schichten/chimichurri.png`: Chimichurri (1)
- [ ] `schichten/tapenade.png`: Oliventapenade (1)
- [ ] `schichten/rucola.png`: Rucola (1)
- [ ] `schichten/schafskaese.png`: Schafskäse (1)
- [ ] `schichten/salsa.png`: Mexican Salsa (1)
- [ ] `schichten/hartkaese.png`: Ital. Hartkäse (1)
- [ ] `schichten/koriander.png`: Koriander (1)
- [ ] `schichten/misomayo.png`: Miso Mayo (1)
- [ ] `schichten/suesskartoffel.png`: Süßkartoffel (1)
- [ ] `schichten/rotkohl.png`: Rotkohl (1)
- [ ] `schichten/roestzwiebeln.png`: Crunchy Onions (1)

