# Übergabe: Kenilzia (Stand bk-143, 20.12.2026)

Diese Datei reicht, um mit einer neuen KI weiterzuarbeiten (Claude, ChatGPT oder andere). Danach `CLAUDE.md` lesen (Aufbau und Regeln im Code), Verlauf steht in `werkzeug/stand.md`.

## 1. Worum es geht
- **Kenilzia** ist ein endloses Handelsspiel im Browser, auf Deutsch, zuerst fürs Handy gebaut, als App installierbar. Früher hieß es Bernsteinkurs: Repo, Adresse und Speicherschlüssel heißen deshalb weiter `bernsteinkurs`.
- Spiel: https://ichwarnivek1302.github.io/bernsteinkurs/ · Repo: https://github.com/IchWarNivek1302/bernsteinkurs
- Inhalt: Segelschiffe, 24 Häfen an Nord- und Ostsee (Städtenamen verdreht, Beckelü ist die Heimat), 37 Waren mit Warenketten, Kontore, Betriebe, Wohnhäuser, Stiftungen, Bürgermeister und Eldermann, Hansetag mit Gesetzen, sechs Handelshäuser als Gegenspieler mit eigenen Flotten, Piraten, Seegefechte zum Selbststeuern (mit Geleitzug), Kapitäne mit sechs Fähigkeiten, Expeditionen nach Übersee auf echter Weltkarte mit Nebel, Karriere mit 240 Aufgaben in 22 Kapiteln, 32 Geschichten, Ehrentafel mit 44 Ehren, Jahreszeit-Aufgaben, Bitten der Städte, Messen, Sundzoll, Schmuggel und jetzt **Großvorhaben**.
- Ränge (Vermögen und Ansehen): Hausierer 0, Krämer 4.000, Händler 12.000, Kaufmann 35.000, Großkaufmann 90.000, Ratsherr 200.000, Ratsältester 400.000, Bundesvogt 800.000.
- **Eigenständig**: Name, Welt, Bilder und Texte sind selbst gemacht. Aus anderen Spielen nichts übernehmen, nur allgemeine Ideen. Echte Geografie ist erlaubt.

## 2. Arbeitsweise (bitte genau so)
- Antworten auf Deutsch, locker und kurz. Fehler offen sagen. Einfache Dinge selbst entscheiden, bei sehr großen Umbauten kurz fragen. Sagt der Spieler „mach alles“, am Stück bauen.
- Keine persönlichen Daten in Commits oder Anfragen nach außen.
- In einem eigenen Branch bauen, vor jedem Commit `npm test`, dann Fast-Forward nach `main` und pushen. Push auf `main` testet und veröffentlicht über GitHub Pages (`.github/workflows/pages.yml`). Prüfen: `curl -s "https://api.github.com/repos/IchWarNivek1302/bernsteinkurs/actions/runs?per_page=1"`.
- Nach jeder Änderung `VERSION` in `sw.js` erhöhen (jetzt `bk-143`, nächste `bk-144`). Neue Spieldateien auch in `FILES`/`PIC` in `sw.js` und in den Kopierschritt des Workflows.
- `werkzeug/stand.md` oben um einen Eintrag ergänzen.
- Wenig testen (Wunsch des Spielers): `npm test` und höchstens ein kurzer Playwright-Blick bei 390 px. Keine zusätzlichen Testsysteme bauen. Lokal: `python3 -m http.server 8765` im Projektordner.
- Oberfläche auf Deutsch, Knöpfe mindestens 36 px hoch, bei 360 px Breite prüfen. Texte für Handy und PC verschieden: `{{Handy|PC}}`.
- **Geheime Schiffstypen nie vor dem Fund nennen** (in Oberfläche und Texten): Sturmschwalbe, Eisenkrone, Sonnenfalke, Walrücken, Seegurke, Nachtrochen. In Aufgaben nur „ein Schiff fremder Bauweise“.
- Neue Häfen nur nach Rückfrage. Balancing ganz am Ende. Eigene Städte gründen und Mehrspieler kommen später.

## 3. Technik in Kürze
- Kein Build, keine Pakete. Klassische Skripte mit gemeinsamem globalem Scope, Reihenfolge in `index.html`: world, welt, logic, state, icons, art, mapview, texts, controls, city, panels, battle, main, dazu career, carui, deckprof. Zwei gleiche globale Namen brechen alles (der Test prüft das).
- `js/world.js`, `js/welt.js`, `js/logic.js`, `js/career.js` sind **ohne DOM**, der Test lädt sie mit `new Function`. Dort kein `$()`, `f()`, `toast()`.
- Spielstand `S` (Version `v:3`, Welt `world:2`) in localStorage `bernsteinkurs`. Neue Felder in `defaults()` (logic.js) mit Vorgabewert. Waren, Städte, Schiffstypen, Waffen nur hinten anhängen.
- Ereignisse: `ev(name, stadt, ware, menge)` in logic.js füttert Karriere, Jahreszähler, Bitten und Großvorhaben. Neue Aufgabe braucht oft einen neuen `ev`-Aufruf.
- Meldungen: `say(text)` ins Logbuch, `finMsg(text)` als Fenster. Geld: `postGold(quelle, betrag)`. Ansehen: `fame(stadt, d)`.
- Wer ohne Repo-Zugriff arbeitet (z. B. ChatGPT): diese Datei, `CLAUDE.md` und die betroffene Datei aus `js/` hineinkopieren lassen, Änderungen als vollständige Funktionen zurückgeben, damit sie sich leicht einsetzen lassen.

## 4. Was zuletzt geändert wurde
**bk-144**
- Sicherung: wöchentliche Erinnerung „Datei speichern“, Laden über Einstellungen → Sicherung laden; dazu jeden Tag eine Kopie im Browser (die letzten 7, „Kopien im Browser“).
- Zwei-Finger-Zoom auf der Überseekarte.
- Großvorhaben mit Gefahren und Strafen beim Scheitern (`gvRisk`, `gvHunter`, `gvEnd`), Meisterbriefe 1 bis 10 je Großvorhaben, dazu in schweren Karriere-Aufgaben und Geschichten.


**bk-141**
- Expeditionen: Tempo nach Wind und Strömung je Gegend, Goldküste etwa 1,5 Jahre, Indien höchstens 2 Jahre. Je weiter weg, desto mehr Ertrag (`xfar`). Ohne Sterne sieht die Flotte immer mindestens 20 km.
- Kapitänsfähigkeiten erklärt („Was bringen die Sterne?“ in Schenke und Kapitänsblatt, Hilfe im Kontorbuch).
- Gesamtprüfung: Fehler „fremde Händler zählten als eigene Ankunft“ behoben (schenkte Quests und Geld), Preisbuch-Mission wieder lösbar (Preisbuch im Kontorbuch unter Karte). Questtexte korrigiert (Kanonen statt Bomben, sechs Fähigkeiten, Doppeltipp, Rang braucht Zeit).
- Aufgeräumt: 335 ungenutzte Bilder, tote Funktionen.

**bk-142**
- **Vermögen statt Kasse**: `worth()` zählt Schiffe, Kontore, Betriebe, Häuser, Waren und Waffen zum Marktwert. Wer ein Schiff kauft, wird nicht ärmer. Ränge, Ehren, Geschichten mit Schwelle und Großvorhaben hängen am Vermögen. `S.gold` nur noch für „kann ich das bezahlen“.
- **Verkauf immer 30 % unter Marktwert** (`SELLF` 0,7): Schiffe, Waffen, Betriebe, Häuser.
- **Großvorhaben** (Kontorbuch → Lage), je Gruppe eines zur Zeit, mit Frist, nach Scheitern 120 Tage Pause:
  - Hanse (offen): 200.000 „Die Rabenflotte“ (2 Festungen, 8 Siege, Geleitzug 3), 400.000 „Eine Stadt zum Blühen bringen“ (kleine Stadt mit Kontor, Betrieben, Häusern, Stiftungen, +30 % Einwohner, Ansehen 70), 600.000 „Der Schwarze Admiral“ (3 Festungen, 15 Siege, Türme, Geleitzug 6), 1 Mio „Die Krone der See“ (Zitadelle, 3 Bürgermeister, Ansehen in 12 Städten, 4.000 Fass, 7 Kontore; Lohn mit Kriegsholk), 1,5 Mio „Der Hansebund“ (Eldermann, 5 Bürgermeister, 3 Gesetze, Ansehen in 15 Städten).
  - Piraten (geheim, Kapitän mit 3 Sternen Piraterie nötig): 200.000 „Die Route von …“ (6 Schiffe des reichsten Hauses), 400.000 „Blockade von …“ (8 Händler von oder nach einer Stadt), 600.000 „Die Silberflotte“ (reicher Kauffahrer mit doppelter Wache und 60.000 Talern, entern, versenkt ist sie verloren), 1 Mio „Der Fall von …“ (Haus um die Hälfte ärmer machen).
  - Übersee (geheim, Expeditionen nötig): 600.000 „Das Gold der Fieberküste“ (40 Gold oder Elfenbein), 1 Mio „Weiße Flecken“ (4 neue Orte, 3.000 km Unbekanntes), 1 Mio „Bis nach …“ (fernster Ort mit Raritäten, hin und zurück), 1,5 Mio „Die Kaufmannsrepublik“ (4 Niederlassungen, 300.000 Taler Raritäten, Schiff fremder Bauweise).
  - Lohn 40 bis 55 % der Schwelle, dazu Meisterbriefe und Ansehen.
- **Informanten am Ecktisch** der Schenke in der Heimatstadt: Einäugige Grete (Piraten) und Steuermann Okke (Übersee). Sie verraten das nächste geheime Vorhaben gegen Geld, sobald Vermögen und Rang reichen. Ist man reich genug, ruft eine Meldung in die Schenke.
- **Piratenverstecke nur für Aufgaben** (Karriere, Bitten, Geschichten, ab Rang Kaufmann) und stärker (1,5 bis 2 mal das beste Schiff). Festungen der Großvorhaben 2,2 bis 4 mal. Piraten auf See gibt es weiter, auch ohne Versteck.
- Hilfe, README, CLAUDE.md ergänzt. `werkzeug/` aufgeräumt: alte Ausschneide-Skripte, Kartenvorlagen, alle alten Prompt-, Entwurfs- und Übergabedateien gelöscht (in der Git-Geschichte).

**bk-143**
- Großvorhaben in Stufen nach Vermögen, alle freiwillig (Übersicht in `werkzeug/stand.md`): 200.000, 500.000, 1, 1,5, 2, 5 Millionen und bei 10 Millionen „Die Schwarze Armada“ (4 Festungen, 4 Flaggschiffe, Sperre vor der Heimat, jeden Monat Plünderung, Getreide für hungernde Städte, Geleitzug 15, Ansehen 80 in 20 Städten; Lohn 5 Mio, Kriegsholk Güte 200, Titel „Herr der See“, zollfrei am Sund). Neue offene Gruppe „Die Zünfte“ (Heringskönig, Tuchstraße, Messe der Welt, Bank der Hanse). Neue geheime: „Die Bruderschaft“ (Piratenkönig), „Die Welt in einer Truhe“.
- Wegweiser-Ringe um Zielstädte, Gewinnvorschau im Markt, Silberflotte markiert, Festungen mit Burgbild.
- Bilder aus den Bögen eingebaut: Siegel, Gegenstände, Orte, Seezeichen als Kartenschmuck.
- Chrome meldet den Spielstand als dauerhaft an (Browser löscht ihn dann nicht beim Aufräumen).

## 5. Was noch zu tun ist (Reihenfolge nach Nutzen)
1. **Bilder für Silberflotte und Flaggschiffe** der Armada (eigene Kartenschiffe), Bild der Schwarzen Armada für die Quest-Karte.
2. **Sicherung**: erledigt in bk-144 (Datei jede Woche, 7 Tageskopien im Browser). Später vielleicht zusätzlich online (z. B. privates Gist mit eigenem Schlüssel des Spielers, nie im öffentlichen Repo).
3. **Wegweiser in der Stadt**: das Gebäude einer Aufgabe kurz leuchten lassen (auf der Karte gibt es die Ringe schon).
4. **Überseekarte**: Zwei-Finger-Zoom erledigt in bk-144.
5. **Preisverlauf**: Aufzeichnung in bk-145 gestrichen (Idee unten unter Ideen für später).
6. **Bilder optional**: Seegefecht streng von oben, weitere Stadtgebäude mit Winterfassung, Galionsfiguren, Tiere auf der Karte.
7. **Handy-Messung**: Bildrate in großer Winterstadt und mit 60+ Händlern auf einem Mittelklasse-Handy.
8. **Neue Häfen** nach Zeitplan (nur nach Rückfrage).
9. **Eigene Städte gründen** (später, braucht viele Funktionen: Bauplan, Einwohner, Zuzug, Verteidigung, Handel).
10. **Mehrspieler** (später): erst Koop (eine Familie), dann zwei Familien. Plan: kostenloser Vermittler (z. B. Cloudflare Worker mit Durable Object und WebSocket), erst ein Gastgeber rechnet die Welt, später der Server. Eigenes Repo als Klon, Bernsteinkurs bleibt Einzelspieler. Neue Knöpfe so bauen, dass jeder genau eine Logik-Funktion mit einfachen Werten aufruft.
11. **Ganz am Ende Balancing**: Startgeld je Schwierigkeit, Piraten erst ab Krämer, Miete der Häuser, Kontor-Preis, Verwalter-Menge, Lohn der Aufgaben im Verhältnis zum Vermögen, Großvorhaben (Lohn, Stärke der Festungen, Fristen), Expeditionen gegen normalen Handel, Jahreszeit-Aufgaben, Bürgermeistergehalt. Vorher ein Node-Skript, das viele Jahre mit einfachen Regeln spielt und Vermögen, Rang und Gewinn je Monat aufschreibt.

## 6. Ideen für später
**Mehr Großvorhaben** (vom Spieler ausdrücklich für später aufgehoben, Stand bk-144)
- Hanse: „Die große Hungersnot“ (Getreide an fünf hungernde Städte in einem Winter), „Die Leuchtfeuerkette“ (Türme in sechs Küstenstädten), „Die Pest eindämmen“ (Quarantäne und Kräuter liefern), „Die Flussfahrt“ (Kölle und Remen über Jahre mit Baustoffen beliefern, danach fahren größere Schiffe den Fluss hinauf).
- Piraten: „Der Kaperbrief“ (eine Stadt im Streit erlaubt das Kapern der Schiffe einer anderen, dann ohne Klage), „Hehlerware“ (Beute in einem bestimmten Hafen unter der Hand verkaufen), „Der Gefangenenaustausch“, „Der Verräter im Rat“ (Grete will, dass du einen Ratsherrn erpresst).
- Übersee: „Die Gesandtschaft“ (einen Gesandten zum fernsten Ort und zurück bringen, er darf nicht sterben), „Der Botaniker“ (Pflanzen lebend heimbringen, brauchen Wasser), „Die verschollene Expedition“ (Wrack im Nebel finden, Gegend nur ungefähr), „Kartenrennen“ gegen die Entdecker eines Handelshauses.
- Doppelspiel: Grete und der Rat wollen gleichzeitig etwas von dir, irgendwann musst du einen verraten. Ketten: „Der Herr ohne Namen“ hinter den Piratenaufträgen wird nach und nach enthüllt.
- Folgen: Nach Piratenaufträgen jagt dich ein Kopfgeldjäger der Hanse, bis du ihn besiegst oder dich freikaufst.

**Preisverlauf (optional)**
- Wöchentliche Preise als kleine Kurve im Markt, aber nur für Städte, die man kennt: selbst dort gewesen (Preise vom Besuch) oder mit Informant (laufend). Die alte Aufzeichnung `S.ph` für alle Städte wurde in bk-145 gestrichen, weil sie auch Unbekanntes kannte.

**Spiel allgemein**
- Ruf als zwei Werte: Ansehen und „Gefürchtet“. Gefürchtet öffnet Schmugglerwissen und billigere Waffen, schließt Ämter.
- Folgen von Entscheidungen merken (Schweigen, Erpressung, Ehrlichkeit) und Jahre später darauf zurückkommen.
- Informantennetz: Informanten auch in anderen Städten anwerben, die Gerüchte über Silberflotten, Blockaden und Festungen bringen.
- Vermögensverlauf als kleine Kurve in der Chronik, Platz unter den Handelshäusern.
- Seeversicherung im Pfandhaus, Wechselbriefe zwischen Städten.
- Erbe und Familie: Heirat in ein Handelshaus, später übernimmt ein Kind.
- Wetterprophet: Kapitän mit viel Seemannschaft sagt Stürme an. Wetterbericht in der Schenke gegen Taler.
- Brieftauben zwischen Kontoren (gute Preise sofort, Befehle aus der Ferne).
- Berühmte Schiffe: Schiffe sammeln Erlebnisse und bringen Ansehen beim Einlaufen.
- Wettrennen zum Saisonmarkt (Rivalen sichtbar, wer zuerst da ist, verkauft am teuersten).
- Zünfte mit eigenen Wünschen, die Preise und Bauten beeinflussen. Belagerung einer Stadt über mehrere Tage.
- Lange Aufgaben (prüfen, was davon schon gebaut ist): ein Jahr ohne Verlust, alle Messen in einem Jahr, Wiederaufbau nach Brand, Eisroute im Winter, Kapitän von 1 auf 4 Sterne, großen Kredit in Raten tilgen.
- Expeditionen: Handelsposten ausbauen (Lager, Wache, Werft), Seekarten als Ware, Kapitänsmerkmal „Navigator“, Logbuch-Bild zum Teilen.

## 7. Bilder machen
- Bögen auf reinem Grün `#00FF00`, ein Prompt pro Nachricht, Kennung davor. Danach mit `werkzeug/ausschneiden_raster.py <bild> <spalten> <reihen> <zielordner> <namen,...> <breite>` schneiden, als webp nach `img/...`, Pfade in `sw.js` (`PIC`) eintragen.
- Stil-Vorlage zum Anpassen:
  ```
  Sprite sheet for a 2D isometric medieval Hanseatic trading game (northern Europe, around 1400).
  Hand-painted digital art, rich but soft colours, crisp clean outlines, high detail, sharp, no blur, no noise.
  True isometric view (2:1, camera from the south-east, looking down about 30 degrees). Light from the upper left.
  Every object complete, centered in its own grid cell, empty space around it, nothing touches the borders, nothing overlaps, same scale.
  Plain flat pure green background (#00FF00) everywhere, no ground plane, no text, no labels, no grid lines, no frame.
  Grid of N columns and M rows: ...
  ```
  Für Schiffe im Gefecht und Decks: „seen from straight above, ships pointing to the right“.

## 8. Werkzeuge in `werkzeug/`
- `welt.py`: Weltkarte für Expeditionen (`js/welt.js`) aus Natural Earth.
- `kueste.py`, `staedte.py`, `kartenbild.py`, `kartenkacheln.py`: Spielküste, Städte setzen, Kartenbild, Kacheln für die Nahansicht (Pfade in den Skripten anpassen, Daten liegen nicht im Repo).
- `deckprofil.py`: Waffenplätze je Deckbild (`js/deckprof.js`), nach neuen Deckbildern laufen lassen (braucht scipy).
- `schnee.py`: Schneebilder für Stadtbilder ohne eigenes Winterbild.
- `ausschneiden.py`, `ausschneiden_raster.py`: Bögen freistellen und schneiden.
- `bildbogen/`: Rohbögen zum Neuschneiden.
- `stand.md`: Verlauf aller Änderungen.
