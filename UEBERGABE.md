# Übergabe: Kenilzia

Stand: 18.12.2026 (vierte Sitzung), alles veröffentlicht. Für eine neue KI-Sitzung: erst diese Datei lesen, dann `CLAUDE.md` (Regeln im Code) und `README.md` (Spielerklärung).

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
- Neue Spieldateien in den Kopierschritt im Workflow und in `FILES` in `sw.js` eintragen, dann `VERSION` in `sw.js` erhöhen (derzeit `bk-67`).
- **Wenig testen**, das kostet sonst zu viel: `npm test` (24 Tests) und höchstens ein kurzer Playwright-Screenshot. Lokal: `python3 -m http.server 8765` im Projektordner.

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

## Was in der zweiten Sitzung fertig wurde
- **C Bilder:** Die 17 hochgeladenen Bilder zugeordnet (Stadt 1–7, Karte 1–4, Schiffe 1–3, ganze Karte), freigestellt und als webp nach `img/stadt/<gruppe>/`, `img/karte/<orte|schiffe|meer|boden>/`, `img/schiffe/<seite|deck|kampf>/` geschnitten (`werkzeug/ausschneiden.py`). Karte 1 als kachelbare Bodenmuster in `img/karte/boden/`.
  - Weltkarte `img/map.webp` aus dem gemalten Bild (das realistischere der zwei Hochformat-Bilder), Küste mit Natural Earth nachgeschnitten (`werkzeug/kartenbild_gemalt.py`). Das quadratische Kartenbild passte nicht zum Ausschnitt und ist nicht verwendet.
  - Karte: Orte als Bilder unter den Stadtpunkten, Schiffe, Piraten, Händler, Verstecke, Treibgut als Bilder. Schiffsbilder in allen Listen (`shipPic`). Seegefecht mit Schiffen, Kugeln, Effekten, Meer- und Wiesenmuster.
- **A Karte:** Städte liegen an ihren echten Orten auf Land, Bild zeigt die feine Küste, Kanäle bleiben unsichtbar. Wellen, Treibgut, Stürme nur auf offener See (`openSea`).
- **B Regeln:** Eisberge `BERGS` in den Eisgebieten sperren Zellen, Streifen kostet Rumpf, dort kostbares Treibgut (2000–5000 Taler). Offene See: selten und klein. Waffen je 1 Platz, Plätze 4 bis 30 je Typ, Geschützdeck +2 je Stufe, Deck von oben im Werft-Bereich.
- **D Iso-Stadt:** neu in `city.js`, als SVG mit Bildern statt Canvas (Antippen, Tastatur und Vorlesen gehen so weiter wie vorher). Eigene Figur entfernt, Pfeiltasten schieben die Ansicht.

## Was in der dritten Sitzung fertig wurde
- **Karte scharf:** Kacheln `img/karte/k/` (`werkzeug/kartenkacheln.py`), Übersichtskarte oben links beim Ranzoomen.
- **Stadt:** Boden am Stück (Muster), Umland bis zum Rand, Mauer nur bei reichen Städten oder als Stiftung, Nordschnee, Türme in 5 Stufen. Neue Bilder aus Runde 2 (`werkzeug/ausschneiden2.py`): Leute, Bäume je Jahreszeit, Türme, Mauerteile, Winterhäuser, Bodentexturen. Prompts in `werkzeug/bild-prompts.md`.
- **Piraten:** schwächer, langsamer als du, nie ganz heil, bessern im Versteck aus, Abstand zu Häfen, greifen nur bei wertvoller Fracht und selten an, sehen dich erst aus der Nähe.
- **Kapitäne:** Schenke als eigener Bereich, fünf Werte mit Sternen, Lernen, Lehre, Alter, Heuer; Piraterie ab 3 Sternen. Sichtkreise nach Antippen eines Piraten.
- **Karte bedienen:** kleinere Schiffe und Ortsbilder, keine Türme auf der Karte, Händler antippbar, Schiffe im Hafen neben der Stadt, neue Klicks, Kurs jederzeit ändern (Route wartet), Ladung als Tabelle, Treibgut nur in Sichtweite und höchstens 5.

## Was in der vierten Sitzung fertig wurde
- **Datum und Meldungen:** Datum als TT.MM.JJJJ ab 1400 (`dstr`), Fenster bei fertigen Dingen (`finMsg`, `<dialog id="fin">`).
- **Werft dauert:** Neubau, Umbau und Meisterwerk brauchen Tage (`newDays`, `umbauDays`, `refitDays`, `S.orders`, `s.work`, `yardWork`). Schiffe in Arbeit fahren und handeln nicht. Werft zeigt nur das gewählte Schiff mit ◀ ▶.
- **Miete:** fünf Stufen `RENT` (sehr niedrig bis sehr hoch), wirken auf Belegung und Ansehen (`rentMood`).
- **Waffen:** begrenzter Vorrat je Stadt (`S.wst`, wöchentlich nachgefüllt), Werte als Balken, Gründe, warum etwas nicht passt (`armWhy`). Reichweiten größer. **Waffenschmiede** in der Stadt (Gebäude, Reiter `schmiede`): schmiedet aus eigenen oder gekauften Rohstoffen (Kauf dort 25 % teurer) ins Kontor.
- **Entern:** Rammen startet Entern, Mannschaft und Messer (`KNIFE`) zählen, Angreifer gewinnt bei Gleichstand, Verluste auf beiden Seiten, Geschrei und Rauch im Gefecht. Entern = Schiff und Ladung gehören dir, Versenken = nur Ladung. Schaden sichtbar (Rauch, Schlagseite, langsamer nach `HPC`).
- **Zustand und Mannschaft:** unter 15 % oder zu wenig Leute kein Auslaufen (`stuck`), zu wenig Leute auf See → nächster Hafen. Unter 5 % Warnung, ab 1 % sinkt das Schiff, Ladung treibt.
- **Ausbessern** braucht Holz und Eisen (`repMat`), billiger in der Heimat (×0,6) und mit Kontor (×0,75), fremd ×1,2.
- **Konvoi:** auch auf See bilden (Knopf beim Draufsteuern), handelt im Markt als gemeinsames Lager.
- **Piraterie:** schwarze Flagge nur mit Kapitän, nur ungesehen (`SEEN`), höchstens 7 Tage, dann 3 Tage Pause. Zeugen → **Klage** im nächsten Hafen (Strafe plus Schaden). Bezahlen oder Richter **schmieren** (nur vor Ort mit Kapitän, guter Händler = billiger, höchstens doppelte Beute), sonst Ächtung 120 Tage.
- **Leuchtturm** schützt nicht mehr vor echten Angriffen, halbiert nur zufällige Begegnungen.
- **Kontor:** Lager ausbauen (`STOREMAX`), Kosten nur nach Angestellten (Träger, Verwalter), Verwalter-Modus „Halten“ (kaufen bis Max, verkaufen ab Min).
- **Markt:** drei Spalten, Mengenleiste bleibt oben, Preis wird mit der Menge schlechter (`tradeQuote`), teuer und günstig als kleine Pfeile (rot hoch, grün runter, zwei Spitzen = sehr), Kurve entfernt.
- **Kapitäne** sichtbarer: Gesicht in Flottenleiste und Schiffsblatt, Übersicht im Kontorbuch, Rückkehr nach der Lehre.

## Nächstes großes Vorhaben: Karrieremodus
Geplant ist ein Karrieremodus mit geführten Lernmissionen („Nächste Mission →“) und danach fortgeschrittenen Missionen. Der Entwurf kommt von einer anderen KI, der Auftrag dafür steht in `werkzeug/karriere-prompt.md`. Danach umsetzen (Missionen als Daten in `logic.js`, Prüfung im `tick`, Anzeige als Karte im Blatt).

## Was als Nächstes kommt
- Noch fehlende Bilder: G1–G8 im Sommer, T1 Möwen, M2–M8 (Laufrichtungen, Porträts für Kapitäne), T2 Tiere.
- Porträts M7/M8 an den Kapitänskarten zeigen, sobald sie da sind.
- **E. Umbenannt in „Kenilzia“** (Titel, Kopfzeile, Manifest, README, CLAUDE.md). Repo, Adresse und Speicherschlüssel `bernsteinkurs` bleiben, damit Spielstände und Links gelten. Repo umbenennen geht später in den GitHub-Einstellungen; GitHub leitet alte Links dann weiter, die Pages-Adresse ändert sich aber.
- Feinschliff Iso-Stadt: Bodenrauten zeigen noch leichte Fugen am Kai, Gebäude dürfen größer/kleiner je Art, mehr Deko aus Bild 6 (Laternen, Banner, Bänke) an den Gassen.
- Schiffe 1 hat noch ungenutzte Bilder (Kogge gold, Stadtwache, beschädigter Holk) und Karte 2 (Burg, Kloster, Ruine …), Karte 4 (Riff, Strudel, Nebel, Boje, Flaschenpost): für Ereignisse und Orte auf der Karte.

## Ideen für später
Belagerungen über mehrere Tage, Seeschlachten mit mehreren Gegnern, Handelsbündnisse, Städte ergänzen, Landwege.


### Bilder Runde 3 (fertig)
Gebäude und Häuser neu (Sommer und Winter `img/stadt/w/`), laufende Leute mit vier Richtungen, Tiere im Umland, Möwen, Schwäne, Enten, Tauben, Leute bei der Arbeit und am Hafen, 32 Kapitäns- und 48 Piratengesichter. Werkzeuge: `werkzeug/ausschneiden3.py`, `werkzeug/ausschneiden_piraten.py`.
