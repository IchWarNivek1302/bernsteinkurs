# Bernsteinkurs

Endloses Handelsspiel im Browser: Segelschiffe, 23 Häfen, 16 Waren, schwankende Preise. Zuerst für Handys gebaut.
Eigenständiges Spiel: Name, Welt, Grafik und Texte sind selbst gemacht. Nichts aus anderen Spielen übernehmen.

## Starten und testen
- `npm start` zeigt die Adressen für PC und Handy (nur Node, keine Pakete)
- `npm test` prüft Wegsuche, Markt, freies Segeln und Routen (nur Node, keine Pakete)
- Kein Build-Schritt, keine Abhängigkeiten. Schriften kommen von Google Fonts, mit Ersatzschrift.

## Git und Veröffentlichung
- Neue Funktionen in einem eigenen Branch bauen, vor jedem Commit `npm test` ausführen
- Push auf `main` testet und veröffentlicht über `.github/workflows/pages.yml` auf GitHub Pages
- Pfade immer relativ halten (`js/...`, nicht `/js/...`), die Seite liegt in einem Unterordner
- Neue Dateien für das Spiel auch im Kopierschritt des Workflows eintragen

## Aufbau
Klassische Skripte mit gemeinsamem globalem Scope. Die Reihenfolge in `index.html` ist wichtig.

| Datei | Inhalt |
|---|---|
| `js/logic.js` | Regeln ohne DOM: Waren `G`, Städte `T`, Küsten `SHAPES`, Schiffstypen `KINDS`, Wegsuche `find`, Preise, `advance` |
| `js/state.js` | Zustand der Oberfläche, `save()` |
| `js/icons.js`, `js/art.js` | Warensymbole, gezeichnete Figuren |
| `js/mapview.js` | Kamera `V`, `paint()` zeichnet die Canvas-Karte |
| `js/texts.js` | Textbausteine, Meldungen, Infokarte für die Maus |
| `js/controls.js` | Tippen, lange drücken, Ziehen, Zoomen |
| `js/panels.js` | Markt, Stadtinfo, Route, Werft, Berichte, `draw()` |
| `js/main.js` | Klicks, Tastatur, Spielschleife, Start |

## Regeln im Code
- `logic.js` bleibt frei von DOM-Zugriffen, sonst läuft der Test nicht mehr.
- Spielstand ist `S` (Version `v:2`), gespeichert in localStorage unter `bernsteinkurs`. Alte Stände müssen weiter laden: neue Felder in `start()` in `main.js` mit Vorgabewert ergänzen.
- Waren und Städte werden über ihren Index gespeichert. Neue nur hinten anhängen, nie umsortieren. Neue Ware: auch in `ICON` eintragen. Neuere Stände brauchen dann passende Längen in `hold`, `paid`, `stock`, `known`.
- Ein Schiff ist im Hafen (`at >= 0`), vor Anker (`anchor`) oder unterwegs (`moving(s)`). `s.w` ist ein freier Weg, ohne `w` gilt der feste Weg `from` nach `to`.
- Nach Änderungen am Zustand `save(); draw(true)` aufrufen. Nur die Karte neu zeichnen: `dirty = true`.
- Oberfläche auf Deutsch, Bedienflächen mindestens 36 px hoch, bei 360 px Breite prüfen.

## Stellschrauben
- Tempo: `SPEED`, Wind: `windF` (derzeit 45 % Einfluss), Tageslänge: 1,5 Sekunden bei 1× in `frame()`
- Preise: `price()`, Erholung der Lager: Faktor `.08` in `tick()`, Ereignisse: `R()<.24` in `tick()`

## Ideen
Eigene Betriebe und Lagerhäuser, Piraten, Ton, Jahreszeiten, Ansehen in Städten.
