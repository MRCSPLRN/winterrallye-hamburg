# Winterrallye Hamburg · Klasse 10c

Weihnachtliche Quest-Rallye durch die Hamburger Altstadt am 17.12.2026. Sechs Gruppen, sechs Szenarien, je vier Stationen.

- **App für die Schüler:** https://mrcsplrn.github.io/winterrallye-hamburg/ (Start über die QR-Codes)
- **Cockpit für die Lehrkraft:** https://mrcsplrn.github.io/winterrallye-hamburg/#lk

## Aufbau
- `index.html` – die fertige App (eine Datei, wird von GitHub Pages ausgeliefert)
- `quellcode/src/content.js` – alle Texte, Orte und Aufgaben
- `quellcode/src/app.js`, `app.css` – App-Logik und Gestaltung
- `quellcode/build.mjs` – baut `index.html` neu: `cd quellcode && node build.mjs`

Live-Abgleich zwischen Gruppen und Lehrkraft über ntfy.sh (Kanal je Rallye-Code). Fotos liegen dort etwa 3 Stunden.
