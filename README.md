# dean&david Catering – Website (Test-Version)

Live ansehen (wenn GitHub Pages aktiviert ist): https://lukasosti-maker.github.io/Dean-David/

## Was ist wo?

| Datei | Wofür |
|---|---|
| `index.html` | Aufbau der Seite (Kopfzeile, Startbereich, Ablauf, Anfrage-Formular, Fußzeile) |
| `css/style.css` | Aussehen: Farben ganz oben unter `:root` |
| `js/produkte.js` | **Das Angebot**: Gerichte, Zutaten, Texte, Preise, Kontaktdaten |
| `js/food.js` | Die Gerichte (gezeichnet oder als Foto) und ihre Animationen |
| `BILDER-ANLEITUNG.md` | **Echte Fotos**: welche Bilder gebraucht werden + fertige ChatGPT-Prompts |
| `js/main.js` | Logik: Angebot aufbauen, Anfrageliste, Formular, Menü |
| `assets/` | Logo und Fotos (`gerichte/`, `zutaten/`, `schichten/`, `schalen/`) |

## Häufige Änderungen

- **Gericht ändern/hinzufügen:** in `js/produkte.js` einen Eintrag kopieren und anpassen.
  Die möglichen Zutaten stehen in `js/food.js` (Objekt `Z` für Bowls/Salate/Wraps, `S` für Sandwich-Schichten).
- **Echte Fotos statt Zeichnungen:** siehe `BILDER-ANLEITUNG.md`. Fehlt ein Bild, zeigt die Seite automatisch die Zeichnung.
- **Store-Fotos:** `assets/store/` (theke = Startbereich, panorama = Rundblick, sitzbereich = „So geht's“, Lampen, Holz). Aktuell Testfotos – einfach durch eigene Fotos mit gleichem Namen ersetzen.
- **Logo:** `assets/logo.svg` ist ein Platzhalter – einfach durch die offizielle Datei ersetzen (gleicher Name).
- **Hintergrundfoto:** ein Foto als `assets/hero.jpg` hochladen – es erscheint automatisch hinter dem Logo.
- **Mengenrechner:** Faustregeln (Portionen pro Person je Anlass) oben in `js/produkte.js` unter `RECHNER` – aktuell Platzhalter, bitte abstimmen.
- **E-Mail / Telefon / Adresse:** oben in `js/produkte.js` unter `EINSTELLUNGEN`.

## Noch offen

- Speisekarte stammt von deananddavid.com (Restaurant-Karte) – mit der echten Catering-Karte abgleichen. Preise fehlen noch.
- Kontaktdaten sind Platzhalter.
- Fotos: aktuell noch Zeichnungen. Für die Live-Seite echte bzw. offizielle Fotos verwenden.
- Impressum und Datenschutzerklärung fehlen (für eine geschäftliche Website in Deutschland Pflicht).
- Das Formular öffnet aktuell nur das E-Mail-Programm – für echtes Absenden braucht es einen Formular-Dienst.
