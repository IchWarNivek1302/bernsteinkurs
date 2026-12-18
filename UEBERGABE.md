# Übergabe: Bernsteinkurs

Stand: 18.12.2026, letzter veröffentlichter Commit `e0d90d5`. Diese Datei ist für eine neue KI-Sitzung oder ein neues Fenster gedacht. Erst diese Datei lesen, dann `CLAUDE.md` (Regeln im Code) und `README.md` (Spielerklärung).

## Worum es geht
- Endloses Handelsspiel im Browser auf Deutsch, zuerst für Handys gebaut, auch als App installierbar.
- Segelschiffe, Häfen an Nord- und Ostsee mit verdrehten Städtenamen, Waren, Kontore, Betriebe, Bauen, Piraten, Seegefechte zum Selbststeuern, Aufträge, Ränge, Pfandhaus und Badehaus.
- Vorbild ist das Spielgefühl alter Hanse-Handelsspiele. **Wichtig:** Name, Welt, Grafik und Texte sind selbst gemacht. Aus anderen Spielen werden keine Bilder, Texte, Namen oder Karten übernommen, nur allgemeine Ideen.
- Echte Geografie ist erlaubt (Küsten aus Natural Earth), die Städtenamen werden verdreht.

## Links und Ablauf
- Repo: https://github.com/IchWarNivek1302/bernsteinkurs (öffentlich)
- Spiel: https://ichwarnivek1302.github.io/bernsteinkurs/
- Ein Push auf `main` führt `npm test` aus und veröffentlicht über `.github/workflows/pages.yml` auf GitHub Pages.
- Arbeitsweise:
  - In einem eigenen Branch bauen.
  - Vor jedem Commit `npm test` ausführen.
  - Dann per Fast-Forward nach `main` mergen und pushen.
  - Den Deploy über die GitHub API prüfen (`/actions/runs`).
- Neue Dateien in den Kopierschritt im Workflow und in `FILES` in `sw.js` eintragen, dann `VERSION` in `sw.js` erhöhen (derzeit `bk-9`).
- **Wenig testen**, das kostet sonst zu viel: `npm test` und höchstens ein kurzer Playwright-Screenshot. Lokal: `python3 -m http.server` im Projektordner.

## Wünsche zur Zusammenarbeit
- Antworten auf Deutsch, locker und kurz.
- Vor großen Umbauten zuerst zusammenfassen und fragen, ob es so passt.
- Fehlermeldungen offen sagen, nicht schönreden.
- Keine persönlichen Daten in Commits oder externe Anfragen.

## Technik in Kürze
- Klassische Skripte in einem gemeinsamen globalen Scope, ohne Build-Schritt und ohne Abhängigkeiten. Die Reihenfolge in `index.html`: world, logic, state, icons, art, mapview, texts, controls, city, panels, battle, main.
- Gleiche Namen in zwei Dateien brechen alles: vorher mit `grep` prüfen und `node --check js/*.js` laufen lassen.
- `world.js` und `logic.js` bleiben ohne DOM, weil der Test (`test/logic.test.js`, 20 Tests) sie über `new Function` lädt.
- Welt (`world.js`):
  - 2400 × 1600, Raster 20 px.
  - Städte `T` = [Name, x, y, stellt her, braucht, Einwohner].
  - `SHAPES` sind Landpolygone, aus Natural Earth erzeugt (10m-Land, vereinfacht, Engen per Puffer freigeschnitten).
  - Wasser ist `free` (Flutfüllung ab Zelle `60*NX+65`), Häfen in `PORT`.
  - Eine Wasserzelle braucht ±13 px freies Wasser.
- Spielstand `S` (v:3) im localStorage `bernsteinkurs`. Waren und Städte sind über ihren Index gespeichert. `defaults()` und `upgrade()` füllen neue Felder auf, `newMap()` schiebt alte Stände auf die neue Karte.
- Das Skript, mit dem die Küste erzeugt wurde, liegt nicht im Repo. Neu schreiben mit Python und shapely:
  1. Natural Earth `ne_10m_land.geojson` von raw.githubusercontent.com laden.
  2. Projektion: x = (Länge − 2) · 75, y = (66,2 − Breite) · 125.
  3. Glätten mit `buffer(7)`, `buffer(-14)`, `buffer(7)`.
  4. Kanäle als `LineString.buffer` abziehen.
  5. `simplify(4)` und Inseln unter 500 px² weglassen.
  6. Danach prüfen, ob alle Häfen verbunden sind.

## Was schon fertig ist
- Ostsee-Karte, Wind, Eis, Stürme, Jahreszeiten.
- Markt mit Warenkorb (`cart` in `panels.js`), gesuchte Ware bringt 15 % mehr.
- Kontore, Betriebe, Bauplätze mit echten Baustellen (`BUILD`, `BAUREP`).
- Begehbare Stadt (SVG, leichte Schrägansicht), mit Tippen auf ein Gebäude öffnet sich das passende Fenster.
- Werft: Grundtypen neu bauen, Umbau zu Sonderschiffen, Veredelung, Güte 100 bis 200.
- Ausbessern in Teilen.
- Piraten, Verstecke und Türme. Seegefecht zum Selbststeuern mit Wind und Waffen.
- Händler entern (Schiff und Beute) oder versenken (nur Beute). Die Gefahr wird vorher in Bomben (½ bis 5) angezeigt.
- Volle Ladung macht langsamer, Händler werfen per Zufall Ladung ab.
- Pfandhaus: Kredite geben und nehmen, pfänden. Leere Kasse macht keine Schulden.
- Badehaus: Ächtung wegschmieren, Gerüchte streuen.
- Flottenübersicht, Heimat 🏠 und ⚓-Anzahl auf der Karte.
- Installierbar als App, Tempo-Regler 1× bis 20×.

## Was als Nächstes kommt
Der Spieler hat zugestimmt: Mit der neuen Welt gibt es immer einen neuen Spielstand. Alte Stände müssen nicht weiterlaufen. Den Versionstest in `test/logic.test.js` entsprechend anpassen oder sauber auf „neues Spiel“ umstellen.

Geplant sind drei Schritte, jeder einzeln veröffentlicht.

### Schritt 1: Karte, Städte, Waren, Markt, Regeln (ERLEDIGT, siehe CLAUDE.md)
**Karte**
- Größer: etwa von Schottland und London bis Nowgorod und vom Rhein bis Oulu. W und H dürfen wachsen, dann die festen Zahlen in `art.js` und `mapview.js` mit anpassen.
- Befahrbare Flüsse:

  | Ziel | Fluss |
  |---|---|
  | Kölle | Rhein |
  | St. Pauli | Elbe |
  | Remen | Weser |
  | Donlon | Themse |
  | Nishni | Newa, Ladogasee, Wolchow |

- Seeland neben Kobenhavn kleiner und unten herum befahrbar.

**Städte (24)**

| Name | Vorbild |
|---|---|
| Holmstock | Stockholm |
| Kobenhavn | Kopenhagen |
| Beckelü | Lübeck, Heimat |
| Stockrost | Rostock |
| Tinstett | Stettin |
| Dansk | Danzig, bisher Zigdan |
| Linigarad | Königsberg, bisher Bergskönig |
| Melem | Memel |
| Ragi | Riga |
| Linntal | Tallinn |
| Kihelsin | Helsinki |
| Whiskey | Visby |
| Vallsund | Sundsvall |
| Oulu | Oulu, bisher Ulolu |
| Talen | Bergen, bisher Genberg |
| Oslouw | Oslo, bisher Losloh |
| Borgaal | Aalborg |
| Bire | Ribe, statt Bjergsee |
| St. Pauli | Hamburg |
| Remen | Bremen |
| Kölle | Köln |
| Donlon | London |
| Edins' Burg | Edinburgh |
| Nishni | Nowgorod |

- Weg fallen: Sandkristi, Angerstav, Kuturbo, Levgä, Leåluh.
- Später soll man Städte ergänzen können. Also nicht fest auf 24 bauen, sondern Städte als Daten-Liste halten.
- Ganz spät kommen Landwege dazu. Darauf in der Struktur Rücksicht nehmen, aber noch nicht bauen.

**Reisen**
- „Eisige Anreise“ nach Oulu, Talen und Nishni:
  - Die Fahrt dauert deutlich länger und kostet etwa 5 % mehr Schiffszustand.
  - Das steht sichtbar auf der Karte und im Markt.
  - Dafür gibt es dort gute Preise und seltene Ware, zum Beispiel Pelze, die in fernen Städten viel wert sind.
- Normale Fahrt nutzt Schiffe nur ganz leicht ab. Man muss selten reparieren, aber ab und zu.
- Treibgut gibt es selten, dafür lohnt es sich: gute Ware.

**Markt**
- Kurze Zahlen statt Sätze, etwa „113 da · 56 Ziel“.
- Waren in zwei Spalten.
- „Vergleich“ fällt weg.
- Kauf und Verkauf gelten sofort, mit kleinem + und −. Solange man in der Stadt ist, kann man zum selben Preis zurückgeben. Erst beim Verlassen der Stadt ist es fest. Dafür pro Stadt merken, was zu welchem Preis gehandelt wurde.

**Waren und Ketten** (mehr Ideen erwünscht)
- Jede Stadt stellt nur wenige Waren her, verteilt über die Karte, damit sich weite Wege lohnen.
- Grundwaren: Getreide, Holz, Fisch, Salz, Eisenerz, Wolle, Milch, Honig, Hanf, Lehm, Pelze (nur Norden), Bernstein (nur Linigarad und Melem), Wein (Kölle), Gewürze (Donlon).
- Weiterverarbeitet (in Betrieben, mit Zutaten):

  | Ware | Zutaten |
  |---|---|
  | Käse | Milch, Salz |
  | Salzhering | Fisch, Salz |
  | Pökelfleisch | Fleisch, Salz |
  | Bier | Getreide, Honig oder Hopfen |
  | Met | Honig |
  | Tuch | Wolle |
  | Kleidung | Tuch, Hanf |
  | Pelzmäntel | Pelze, Tuch, sehr wertvoll |
  | Eisen | Eisenerz, Holz für Holzkohle |
  | Werkzeug | Eisen, Holz |
  | Waffen | Eisen, Holz, nur mit Kontor |
  | Seile | Hanf |
  | Pech | Holz |
  | Ziegel | Lehm, Holz |
  | Fässer | Holz, Eisen |
  | Kerzen | Honigwachs |
  | Schmuck | Bernstein, Eisen oder Silber |

- Leder kommt aus Fleisch (Häute) und Salz.
- Neue Symbole: Fleischbeil (Fleisch), Fell (Pelze), Krug mit Trauben (Wein).
- Bauen erzeugt Bedarf: Waffen und Schiffe (vom Spieler und von anderen) verbrauchen vor Ort Eisen, Holz, Pech, Hanf, Seile und Tuch. Die Ware wird gesucht und teurer.

**Regeln**
- Pfandhaus: „Gottlob schuldenfrei!“ steht groß ganz oben, aber **nur wenn wirklich keine Schulden** da sind.
- Bürgermeister wird man nicht mehr über den Rang, sondern so:
  1. Verdienste in der Stadt sammeln: Bauten, Stiftungen, Spenden, Lieferungen.
  2. Aufgaben für die Stadt erledigen.
  3. Gewählt werden.
- Korruption spielt mit: Stimmen kaufen, Ratsherren bestechen, mit dem Risiko, aufzufliegen (zum Beispiel über das Badehaus).

### Schritt 2: Aussehen der Weltkarte (ERLEDIGT: Kartenbild `img/map.webp` aus Höhendaten, Punkte, Blasen ab Zoom 0,4, Weltkarten-Knopf, Markt kompakter und lesbarer)
- Gemalte Landschaft in eigenem Stil, nicht im Anime-Look: Berge, grüne und trockene Gegenden, Wassertiefen in Blautönen. Zum Beispiel einmal als Bild vorberechnen und in `icons/` oder `img/` ablegen.
- Städte als Punkte:
  - rot = fremd
  - blau = Heimat
  - rot mit blauem Kern = Kontor
  - goldener Ring = Bürgermeister
- Eigene Schiffe im Hafen: auf der Karte nur ein Schiffssymbol mit Anzahl, die Schiffe selbst nur in der Stadt.
- Blasen über der Stadt, bis zu 4: rot mit Pfeil hoch = gebraucht, grün mit Pfeil runter = billig. Nichts davon, keine Blase.
- Weniger Wellen, sie zeigen nur den Wind an. Der Wind dreht seltener.
- Ein Knopf zur Weltkarte, immer sichtbar neben dem Tempo.
- Das Geld größer und deutlicher.

### Schritt 3: Neue Stadt (ERLEDIGT, erste Fassung: volle Höhe, dichter bebaut, keine Reiter in der Stadt, Bauplätze nur mit Kontor, Wahl im Rathaus. Echte Iso-Ansicht wäre ein eigener nächster Schritt)
- Volle Bildschirmhöhe, Schrägansicht von oben mit dichten Häusern, Straßen, Plätzen, Bäumen, Leuten und Kai mit Schiffen. Eigene Grafik, nicht abmalen.
- Die Reiter oben (Kontor, Werft, Rathaus, Pfand, Bad, Bauen) fallen weg, man tippt die Häuser an.
- Was ohne Kontor nicht geht, ist nicht anklickbar.

## Ideen für später
- Kapitäne mit Erfahrung
- Belagerungen über mehrere Tage
- Seeschlachten mit mehreren Gegnern
- Handelsbündnisse
- Städte ergänzen
- Landwege
