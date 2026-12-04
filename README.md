# dean&david Catering – Website (Test-Version)

Live ansehen (wenn GitHub Pages aktiviert ist): https://lukasosti-maker.github.io/Dean-David/

## Was ist wo?

| Datei | Wofür |
|---|---|
| `index.html` | Aufbau der Seite (Kopfzeile, Startbereich, Ablauf, Anfrage-Formular, Fußzeile) |
| `css/style.css` | Aussehen: Farben ganz oben unter `:root` |
| `js/produkte.js` | **Das Angebot**: Gerichte, Zutaten, Texte, Preise, Kontaktdaten |
| `js/food.js` | Die gezeichneten Gerichte und ihre Animationen |
| `js/main.js` | Logik: Angebot aufbauen, Anfrageliste, Formular, Menü |
| `assets/` | Bilder und Logo |

## Häufige Änderungen

- **Gericht ändern/hinzufügen:** in `js/produkte.js` einen Eintrag kopieren und anpassen.
  Die möglichen Zutaten stehen in `js/food.js` (Objekt `Z` für Bowls/Salate/Wraps, `S` für Sandwich-Schichten).
- **Logo:** `assets/logo.svg` ist ein Platzhalter – einfach durch die offizielle Datei ersetzen (gleicher Name).
- **Hintergrundfoto:** ein Foto als `assets/hero.jpg` hochladen – es erscheint automatisch hinter dem Logo.
- **E-Mail / Telefon / Adresse:** oben in `js/produkte.js` unter `EINSTELLUNGEN`.

## Noch offen

- Alle Texte, Gerichte und Kontaktdaten sind Platzhalter.
- Impressum und Datenschutzerklärung fehlen (für eine geschäftliche Website in Deutschland Pflicht).
- Das Formular öffnet aktuell nur das E-Mail-Programm – für echtes Absenden braucht es einen Formular-Dienst.
