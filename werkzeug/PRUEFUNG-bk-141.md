# Kenilzia – Gesamtprüfung bk-141

Geprüft am 20.12.2026 auf Branch `bk-141-entwicklung` (Basis main `93a5670`, bk-140). Ersetzt `PRUEFUNG-bk-135.md`.

## Wie geprüft

- Alle 240 Karriere-Aufgaben (162 Pflicht, 78 freiwillig) mit Text, Zielen und Hinweisen ausgegeben und gegen den Code gelesen, dazu die Kapiteltipps (`CARLEARN`) und die Hilfe im Kontorbuch.
- Browser (Chromium, 390 px und 1280 px): alle Reiter im Kontorbuch, alle Gebäude in Beckelü, Märkte fremder Städte, Überseekarte. Alle 24 Städte in allen 12 Monaten betreten, jede geladene Datei mitgeschrieben, auf fehlende Bilder (HTTP-Fehler) und JS-Fehler geachtet.
- Simulation in Node: 4 Spieljahre mit `advance`, danach Spielstand auf NaN, Unendlich und negative Lager durchsucht, Geldflüsse nach Quelle summiert.
- Jede Bilddatei gegen den Code geprüft (fester Pfad, zusammengesetzter Pfad, tatsächlich geladen im Browser). Jede Funktion und Konstante auf Aufrufe geprüft.

## Behobene Fehler

1. **Fremde Händler zählten als eigene Schiffe** (`move` in `logic.js`). Händler laufen durch dieselbe Bewegungsfunktion. Bei jeder Händlerankunft gab es `ev("ankunft")`, die Stadt galt als besucht (`beenAt`), Händler bekamen Pest-Quarantäne samt Meldung „Die … verliert Leute“, und bei laufender Geschichte S06 verloren sie Mannschaft. Folgen: Quests wie „In Stockrost ankommen“ oder „In Nishni anlegen“ und die Jahreszeit-Aufgabe „Eisfahrt“ wurden ohne eigenes Zutun erfüllt (bei Rang 2 jedes Jahr 3.600 Taler geschenkt), die Ehrentafel „Häfen angelaufen“ zählte fremde Schiffe, Informanten ließen sich in nie besuchten Städten anheuern. Jetzt gelten Ankunftsfolgen nur für eigene Schiffe. Neuer Test.
2. **Lernmission P01 „Das Preisbuch“ war nicht lösbar**: Sie verlangte den Reiter „Preise“, den es seit bk-135 nicht mehr gibt. Preisbuch und Handelsberater stehen jetzt im Kontorbuch unter „Karte“ zum Aufklappen, die Mission verweist dorthin.
3. **Werft** (nur beim Aufräumen entstanden, vor Veröffentlichung behoben): Verweis auf die entfernte Schalter-Konstante `DECKK`.

## Korrigierte Texte

- Gefahr wird seit Längerem als **Kanonen mit Siegchance** gezeigt, die Texte sprachen noch von Bomben: L52, F35, F38, F95b, Tipps Kapitel 6 und 14. Neu: „ab etwa 60 % Siegchance wird es machbar“.
- Kapitäne haben **sechs** Fähigkeiten (mit Erkundung), nicht fünf: L33 und Tipp Kapitel 4, jeweils mit Verweis auf „Was bringen die Sterne?“.
- Bedienung am Handy (Tipp Kapitel 1): Schnellreise per Doppeltipp, nicht „lange drücken“. Stadtbild oder Name antippen geht an Land.
- Ränge brauchen auch Zeit im alten Rang: F69, F93, Tipp Kapitel 10.
- F55: Geschützdeck verständlich erklärt („je 10 Punkte ein Platz auf jeder Seite“).
- L11: Der Reiter heißt ⚙ (Einstellungen). Drei Stellen „Schiffblatt“ zu „Schiffsblatt“.
- Hilfe „Kapitän“: wie Kapitäne lernen (alle 500 Hafeneinläufe halber Stern in Weitsicht, Seemannschaft, Handel; Kampf in Gefechten; Piraterie beim Kapern; Erkundung auf Expeditionen; Lehre).

Sonst sind die Aufgaben gut verständlich: kurze Sätze, klare Ziele, Hinweis mit Ort und Weg. Ziele, Städte und Waren in den Hinweisen stimmen mit dem Code überein (geprüft u. a. Sund-Lage, Bedingungen für Eldermann, Routen ab 2 Sternen Handel, Tidekes Handelssterne).

## Aufgeräumt

- **335 ungenutzte Bilder gelöscht (3,3 MB)**. Der Offline-Speicher lädt beim Installieren 292 Bilder weniger.
  - Stadt: alte Gehbilder `stadt/gehen` (48, ersetzt durch Laufbilder), Laufbilder von Mönch, Träger, Wache (48, kamen nie auf die Straße), 15 von 16 Leuten (Baustellen zeigen immer denselben), 92 Schneebilder ohne Verwendung (nur Baustellen nutzen `stadt/schnee`), alter Winterordner `stadt/winter` (19, überdeckt von `stadt/w`), 7 von 8 Bildern in `stadt/winter2`, nie verbaute Bau-, Baum-, Boden-, Gassen-, Hafen-, Land-, Tier- und Vogelbilder.
  - Karte und Schiffe: 9 Bodenstrukturen, 7 Meeresbilder (Boje, Flasche, Strudel …), 8 Ortsbilder (Burg, Kloster, Ruine …), 5 Kartenschiffe (Wrack, Goldschiff …), 3 Seitenansichten, 3 Gefechtsbilder, 8 alte Deckbilder mit gemalten Kanonen.
- **Toter Code entfernt**: `boatSvg`, `bombHTML`, `WSHORT`, `priceLine` (hatte zudem einen Fehler), `hbWait`, `repairOld`, `pennant`, `rivInfo`, `smooth`, `MAYOR`, alte Deckbild-Auswahl (`DECKS`/`DECKK`), Ersatz-Gehbilder (`LAUF`, `PEOPLE`), überholte Winterzuordnungen, CSS für `.bombs` und `.walk`.
- `js/deckprof.js` mit `werkzeug/deckprofil.py` neu erzeugt (nur noch die Decks je Schiffsart, Werte unverändert).
- Alte Übergaben `werkzeug/UEBERGABE-bk-110.md` und `werkzeug/PRUEFUNG-bk-135.md` entfernt (stehen in der Git-Geschichte).

## Geprüft ohne Befund

- 24 Städte × 12 Monate: keine fehlenden Bilder, keine JS-Fehler. Winterstadt mit Schnee, Laufbilder und Baustellen sehen aus wie vorher.
- 4 Spieljahre Simulation: keine NaN-Werte, keine negativen Lager, Händlerverkehr wächst wie geplant.
- 94 Tests grün.

## Offen, bewusst nicht geändert

- **Alte Spielstände**: Durch Fehler 1 können dort Städte als „besucht“ gelten, die man nie angelaufen hat (nur Informanten betroffen). Nicht zurückgesetzt, weil harmlos.
- **Preisverlauf** `S.ph` wird weiter wöchentlich gespeichert, aber nirgends gezeigt. Entweder die Preiskurve im Markt wieder einbauen oder die Aufzeichnung streichen (spart Speicher).
- **Werkzeug-Ordner**: Bildbögen in `werkzeug/bildbogen` sind Quellen zum Neuschneiden und bleiben. Viele alte Prompt-Dateien und Ausschneide-Skripte (`ausschneiden2.py`, `ausschneiden3.py`, `bild-prompts.md` neben `bilder-prompts.md` …) werden nicht mehr gebraucht, verweisen aber aufeinander. Kann man in einem Rutsch entfernen, wenn keine neuen Bilder mehr nach den alten Vorlagen entstehen sollen.
- `img/karte/boden/{wald,fels,schnee,tief}` braucht nur `werkzeug/kartenkacheln.py`, wird aber mit ausgeliefert (32 KB). Unkritisch.
- Überseekarte: Zwei-Finger-Zoom fehlt noch (Knöpfe und Mausrad gehen).

## Empfehlungen

1. **An die Sicherung erinnern.** Spielstand-Code und Datei gibt es schon unter ⚙, aber man muss daran denken. Safari löscht Daten von Webseiten, die sieben Tage nicht geöffnet wurden (außer als installierte App). Ein Hinweis alle paar Spielmonate oder nach großen Erfolgen („Jetzt als Datei sichern?“) schützt lange Karrieren.
2. **Wegweiser in den ersten Minuten.** Bei Aufgaben mit Ziel (Stadt, Gebäude) die Stelle auf der Karte oder in der Stadt kurz markieren. Das erspart viel Lesen.
3. **Gewinnvorschau beim Verkauf**: „Gewinn gegenüber Einstand“ direkt neben dem Verkaufsknopf, auch im Kontor.
4. **Endbalancing in einem Rutsch** (wie besprochen zuletzt): Expeditionen gegen normalen Handel, Jahreszeit-Aufgaben (Lohn wächst mit Rang bis ×8), Bürgermeister-Gehalt, Erbe und Großaufträge. Messgröße: Taler je Spieltag und Schiff je Rang.
5. **Echte Handy-Messung**: Bildrate in einer großen Winterstadt und mit 60+ Händlern auf der Karte auf einem Mittelklasse-Handy.
6. **Browser-Rauchtest ins Repo**: ein kleines Playwright-Skript (alle Reiter, alle Gebäude, fehlende Bilder), das vor dem Veröffentlichen läuft. Hätte den Preisbuch-Fehler und den `DECKK`-Rest sofort gefunden.

## Ideen für Erweiterungen

**Expeditionen**
- Handelsposten ausbauen (Lager, Wachen, Werft): Je größer, desto mehr Ertrag, aber auch Überfälle.
- Seekarten als Ware: eigene Entdeckungen an Handelshäuser verkaufen oder fremde Karten kaufen (deckt Nebel auf).
- Wettlauf mit Entdeckern der Handelshäuser: Wer einen Ort zuerst erreicht, bekommt bessere Preise.
- Kapitänsmerkmal „Navigator“: weniger Umwege, seltener Flaute.
- Zwei-Finger-Zoom und ein Logbuch-Bild der Reise zum Teilen.

**Hauptspiel**
- Seeversicherung im Pfandhaus: Prämie zahlen, Verlust bei Untergang oder Kaperung ersetzt.
- Wechselbriefe: Geld in einer Stadt einzahlen, in einer anderen abheben, gegen Gebühr, ohne Piratenrisiko.
- Erbe und Familie: Nach vielen Jahren übernimmt ein Kind, bestimmte Fähigkeiten werden vererbt.
- Belagerung einer Stadt über mehrere Tage (steht schon in den Ideen), Kaperbriefe von Städten im Streit.
- Wetterbericht in der Schenke: Stürme der nächsten Tage gegen Taler.
- Zünfte mit eigenen Wünschen, die Preise und Bauvorhaben beeinflussen.
