# Übergabe: Bernsteinkurs

Stand: 18.12.2026, veröffentlicht bis Commit `aa5035f`. Für eine neue KI-Sitzung: erst diese Datei lesen, dann `CLAUDE.md` (Regeln im Code) und `README.md` (Spielerklärung).

## Worum es geht
- Endloses Handelsspiel im Browser auf Deutsch, zuerst für Handys gebaut, auch als App installierbar.
- Segelschiffe, 24 Häfen an Nord- und Ostsee (mit Flüssen), 30 Waren mit Warenketten, Kontore, Betriebe, Bauen, Piraten, Seegefechte zum Selbststeuern, Aufträge, Ränge, Bürgermeisterwahl, Pfandhaus, Badehaus.
- Vorbild ist das Spielgefühl alter Hanse-Handelsspiele. **Wichtig:** Name, Welt, Grafik und Texte sind selbst gemacht. Aus anderen Spielen werden keine Bilder, Texte, Namen oder Karten übernommen, nur allgemeine Ideen (zum Beispiel Iso-Ansicht wie in Aufbauspielen, Waffenplätze links und rechts am Schiff).
- Echte Geografie ist erlaubt (Natural Earth), die Städtenamen sind verdreht (Holmstock = Stockholm, Beckelü = Lübeck, Heimat).

## Links und Ablauf
- Repo: https://github.com/IchWarNivek1302/bernsteinkurs (öffentlich)
- Spiel: https://ichwarnivek1302.github.io/bernsteinkurs/
- Push auf `main` führt `npm test` aus und veröffentlicht über `.github/workflows/pages.yml`. Deploy prüfen: `curl -s "https://api.github.com/repos/IchWarNivek1302/bernsteinkurs/actions/runs?per_page=1"`.
- In einem eigenen Branch bauen, vor jedem Commit `npm test`, dann Fast-Forward nach `main` und pushen.
- Neue Spieldateien in den Kopierschritt im Workflow und in `FILES` in `sw.js` eintragen, dann `VERSION` in `sw.js` erhöhen (derzeit `bk-12`).
- **Wenig testen**, das kostet sonst zu viel: `npm test` (21 Tests) und höchstens ein kurzer Playwright-Screenshot. Lokal: `python3 -m http.server 8765` im Projektordner.

## Wünsche zur Zusammenarbeit
- Antworten auf Deutsch, locker und kurz.
- Vor großen Umbauten kurz zusammenfassen und fragen. Wenn der Spieler „mach alles“ sagt, am Stück bauen.
- Fehler offen sagen.
- Keine persönlichen Daten in Commits oder externe Anfragen.

## Technik in Kürze
Details in `CLAUDE.md`. Das Wichtigste:
- Klassische Skripte ohne Build. Reihenfolge: world, logic, state, icons, art, mapview, texts, controls, city, panels, battle, main. Gleiche Namen in zwei Dateien brechen alles.
- `world.js` und `logic.js` ohne DOM (der Test lädt sie über `new Function`).
- Welt 2560 × 2060, Raster 20 px. Projektion: x = (Länge + 4,5) · 68, y = (66,2 − Breite) · 128.
- Spielstand `S` mit `v:3, world:2`. Andere Stände starten neu, das ist so gewollt.
- Kartenbild: `img/map.webp`, gezeichnet bei (0, −480) in der Größe W × (H+960), Maßstab 0,75.

### Werkzeuge für die Karte (`werkzeug/`)
Python mit shapely, numpy, scipy, Pillow.
- `kueste.py`: macht aus Natural Earth die Spielküste `SHAPES`/`LAKES` (geglättet, Engen und Flüsse als breite Kanäle freigeschnitten, weil Schiffe auf dem 20-px-Raster fahren).
- `kartenbild.py`: malt `img/map.webp` aus Spielküste und Höhendaten.
- `kartenvorlage.py`: malt eine saubere Vorlage mit **feiner** Küste und **schmalen** Flüssen für das Bildprogramm (Ausgabe in `kartenvorlage/`, nicht im Repo).
- `staedte.py`: Hilfe zum Setzen der Städte.
- Die Daten liegen nicht im Repo, die Pfade in den Skripten anpassen:
  - `ne/land.geojson`, `ne/lakes.geojson`: Natural Earth 10m (geojson von raw.githubusercontent.com, Repo `nvkelso/natural-earth-vector`).
  - `dem/6_X_Y.png`: Höhenkacheln Terrarium, Zoom 6, x 30–39, y 13–22, von `s3.amazonaws.com/elevation-tiles-prod/terrarium/6/X/Y.png`.

## Was zuletzt fertig wurde
- Weltkarte als Landschaftsbild, Städte als Punkte (rot fremd, blau Heimat, blauer Kern = Kontor, Goldring = Bürgermeister), Schiffszähler, Blasen ab Zoom 0,4, Weltkarten-Knopf (Taste M).
- Markt in zwei Spalten, sofort handeln mit Rückgabe zum selben Preis, kompakt und lesbar (auch im dunklen Modus).
- Stadt: volle Höhe, dichter, keine Reiter mehr, Gebäude antippen, Bauplätze nur mit Kontor, Wahl im Rathaus.
- Meisterwerk: nur vier Rezepte (Wachssegel, Doppelrumpf, Zwischendeck, Geschützdeck = mehr Waffenplätze), Wagnis-Stufen in zwei Reihen.
- Waffen: Deck mit Plätzen, Werte des Schiffs, Vorschau je Waffe (Kampfkraft hoch, Laderaum runter).

## Was als Nächstes kommt (vom Spieler gewünscht)

### A. Karte: nicht mehr kantig, Städte an Land, Flüsse schmal
- Ursache: Das Bild wurde aus der groben Spielküste gemalt, Flüsse sind 50 px breite Kanäle, Häfen liegen auf Wasserzellen.
- Lösung: **Aussehen und Fahrwege trennen.**
  - Das Bild aus der feinen Küste malen, beziehungsweise das Bild des Spielers nehmen (siehe C).
  - Die breiten Kanäle bleiben unsichtbar im Raster `free`.
  - Städte auf Land an die Küste setzen, der Anleger bleibt die Wasserzelle (`PORT`).
- Den Küstenstrich aus `SHAPES` auf der Karte nicht mehr zeichnen, wenn das Bild die Küste zeigt.

### B. Spielregeln
- **Eis-Slalom:** In den Eisgebieten (`ICEZ`, bei Oulu, Talen, Nishni) treiben Eisberge, die Wege führen drumherum (gesperrte Zellen), Streifen kostet Rumpf. Dort gibt es **richtig gutes Treibgut** (Bernstein, Pelzmäntel, Schmuck, Gewürze, mehrere tausend Taler). Auf offenem Meer bleibt es selten und klein.
- **Waffenplätze wie Slots links und rechts:**
  - Jede Waffe genau 1 Platz, immer paarweise.
  - Nach Schiffstyp 4, 6, 8, 12, 16, 20, 24 bis 30 oder 32.
  - Geschützdeck gibt +2 je Stufe.
  - Anzeige als Draufsicht aufs Deck mit Waffen links und rechts (Bild „Schiffe 2“).
  - `WPN[i][7]` (Plätze je Waffe) dann auf 1 setzen. Schwere Waffen kosten mehr Laderaum. `KINDS[k][7]` anpassen, `slotMax(s)` nutzen.

### C. Bilder vom Spieler einbauen (Spieler lässt sie per Bildprogramm machen)
Alle Bilder: Sprite-Sheets mit **4 × 4 Feldern**, ein Objekt je Feld, Hintergrund **reines Grün #00FF00** (freistellen). Iso-Bilder in 2:1-Projektion, Eingang unten links. Die Reihenfolge der Felder steht unten, Zeile für Zeile von links nach rechts. Fehlt ein Bild oder misslingt ein Feld, selbst zeichnen.
- Ablage: Der Spieler lädt die Bilder im Chat hoch oder legt sie in `img/roh/`. Ausgeschnitten und verkleinert (webp) nach `img/stadt/`, `img/karte/`, `img/schiffe/`.

**Stadt (für die neue Iso-Stadt):**
1. Gebäude:
   - Zeile 1: Rathaus, Kirche, Markt, Kontor
   - Zeile 2: eigenes Kontor (gold), Schenke, Badehaus, Pfandhaus
   - Zeile 3: Zunfthaus, Lagerhaus, Schule, Werft
   - Zeile 4: Brunnen, Hafenkran, Leuchtturm, Stadttor
2. Häuser und Werkstätten:
   - Zeile 1: 4 Bürgerhäuser (Fachwerk, Backstein, creme, ocker)
   - Zeile 2: Bürgerhaus hellblau, Bürgerhaus dunkelrot, Kate, Patrizierhaus
   - Zeile 3: Brauerei, Schmiede, Weberei, Ziegelei
   - Zeile 4: Sägewerk, Räucherei, Windmühle, Werkstatt mit leerem Schild
3. Mauer, Bau, Boden:
   - Zeile 1: Mauer gerade, Mauer Ecke, Holzturm, Steinturm
   - Zeile 2: Bauplatz, Baustelle 1, 2, 3
   - Zeile 3 (Bodenrauten): Gras, Pflaster, Kai, Wasser
   - Zeile 4: Laubbaum, Tanne, Fässer und Kisten, Karren
4. Weitere Werkstätten:
   - Zeile 1: Salzsiede, Bernstein, Imker, Gerber
   - Zeile 2: Käserei, Seilerei, Böttcher, Schneider
   - Zeile 3: Kürschner, Goldschmied, Pechsieder, Met
   - Zeile 4: Metzger, Heringspacker, Erzmine, Lehmgrube
5. Umland:
   - Zeile 1: Bauernhof, Weizenfeld, Weinberg, Hanffeld
   - Zeile 2: Schafweide, Kuhweide, Gemüsegarten, Obstgarten
   - Zeile 3: Felsen, Birken, Schilfteich, Holzstapel
   - Zeile 4: Holzbrücke, Steinbrücke, Steg, Wegweiser
6. Hafen und Gassen:
   - Zeile 1: Getreidesäcke, Netze, Taue und Anker, Bretter
   - Zeile 2: Stand Fisch, Stand Tuch, Stand Gemüse, Blumen und Bank
   - Zeile 3: Laterne, Banner, Ziehbrunnen, Heuwagen
   - Zeile 4: Poller, Ruderboot, Ziegelstapel, Brennholz
7. Winter:
   - Zeile 1 und 2: die 8 Häuser aus Bild 2 mit Schnee
   - Zeile 3: Rathaus, Kirche, Kontor, Schenke
   - Zeile 4: Schneegras, Schneepflaster, Eiswasser, Schneetanne

**Karte:**
- Karte 1 (Bodenmuster von oben, kachelbar):
  - Zeile 1: Flachwasser, offene See, Tiefsee, Eismeer
  - Zeile 2: Wiese, trockenes Grasland, Wald, Herbstwald
  - Zeile 3: Fels, Hügel, Sand, Schnee
  - Zeile 4: Felder, Moor, Heide, Kiefernwald mit Schnee
- Karte 2 (Orte, Iso):
  - Zeile 1: Dorf, kleine Hafenstadt, Stadt mit Mauer, große Stadt
  - Zeile 2: Flussstadt, Schneestadt, Heimat mit Goldfahne, Ruine
  - Zeile 3: Burg, Kloster, Leuchtturm, Mühle
  - Zeile 4: Piratenversteck, Turmruine, Berge, Wäldchen
- Karte 3 (Schiffe, nach rechts fahrend):
  - Zeile 1: Schnigge, Kogge, Ewer, Kaperjolle
  - Zeile 2: Holk, Kraweel, Karacke, Orlogkogge
  - Zeile 3: Kriegsholk, Windläufer, Piratenkogge, sinkendes Schiff
  - Zeile 4: Kogge mit Goldsegel, Schiff im Eis, Wrack, Ruderboot
- Karte 4 (Meer):
  - Zeile 1: 3 Eisberge, Eisschollen
  - Zeile 2: Fass, Kiste, Mast, Planken
  - Zeile 3: Schatztruhe, Pelzbündel, Bernsteinkästchen, Flaschenpost
  - Zeile 4: Riff, Strudel, Nebel, Boje
- **Ganze Karte neu gemalt:** aus `kartenvorlage.png` (1920 × 2265, gleicher Ausschnitt wie `img/map.webp`, also x 0..W, y −480..H+480 im Maßstab 0,75) oder in 4 Stücken mit 120 px Überlappung (oben links, oben rechts, unten links, unten rechts). Einbauen:
  - Auf 1920 × 2265 bringen, Stücke überblenden.
  - Leicht verschobene Küsten mit der feinen Natural-Earth-Maske nachschneiden: Land aus dem gemalten Bild, Wasser aus dem gemalten Bild, dazwischen die echte Küste.
  - Als `img/map.webp` speichern.

**Schiffe:**
- Schiffe 1 (groß, Seitenansicht nach rechts):
  - Zeile 1: Schnigge, Kogge, Holk, Kraweel
  - Zeile 2: Karacke, Ewer, Kaperjolle, Hulk
  - Zeile 3: Orlogkogge, Windläufer, Kriegsholk, Kogge gold (Spieler)
  - Zeile 4: Kogge Pirat, Orlogkogge Stadtwache, Holk beschädigt, Kraweel Meisterwerk
- Schiffe 2:
  - Zeile 1 und 2: Decks von oben mit 4, 6, 8, 12, 16, 20, 24, 30 Plätzen
  - Zeile 3 und 4: die 8 Waffen von oben in der Reihenfolge von `WPN` (Steinschleuder, Kanone, Bombarde, Armbrustbatterie, Langrohr, Kettenschleuder, Brandtopf-Blide, Donnerbüchse)
- Schiffe 3 (Seegefecht von oben):
  - Zeile 1: 4 Schiffe
  - Zeile 2: Pirat, Kriegsholk, brennend, sinkend
  - Zeile 3 und 4: Effekte (Rauch, Spritzer, Explosion, Feuer, Kugel, Kettenkugel, Brandtopf, Trümmer)

### D. Stadt in echter Iso-Ansicht (größter Umbau)
- Eine Rautenkarte (2:1) je Stadt aus festem Plan (`cityPlan`, Zufall mit festem Samen).
- Wasser und Kai unten, Marktplatz mit Rathaus und Kirche in der Mitte, Gassen, Bauplätze, Mauer.
- Zeichnen in Canvas, hinten zuerst (nach x+y sortiert), Bilder aus `img/stadt/`. Fehlende Bilder als einfache Iso-Körper im Code.
- Ziehen, Zoomen und Antippen wie bisher. Die eigene Figur fällt weg, Leute laufen nur als Deko.
- Jahreszeiten: Winterbilder, sonst weiße Schicht.
- Gebäude öffnen die Bereiche (Markt, Kontor, Werft, Rathaus, Pfand, Bad, Bauen). Ohne Kontor sind Bauplätze nicht anklickbar.

Reihenfolge: A und B zuerst (ohne Bilder möglich), dann C und D, sobald die Bilder da sind.

## Ideen für später
Kapitäne mit Erfahrung, Belagerungen über mehrere Tage, Seeschlachten mit mehreren Gegnern, Handelsbündnisse, Städte ergänzen, Landwege.
