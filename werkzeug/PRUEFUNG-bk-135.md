# Kenilzia – Übergabe für eine unabhängige Prüfung, bk-135

## Auftrag zum Kopieren

Prüfe das Browser-Handelsspiel Kenilzia im Repository IchWarNivek1302/bernsteinkurs auf main. Nenne zuerst den geprüften Commit und die Version aus sw.js. Lies CLAUDE.md, werkzeug/UEBERGABE-KI.md und werkzeug/stand.md in dieser Reihenfolge. Ältere Checklisten sind teils überholt. Gleiche die Angaben unten mit dem tatsächlich ausgeführten Code ab. Bitte zunächst nur prüfen, keine Änderungen veröffentlichen. Berichte auf Deutsch, nach Schwere sortiert. Für jeden Fehler brauche ich Datei und Zeile, konkrete Schritte, Soll/Ist, Auswirkung und einen möglichst kleinen Lösungsvorschlag. Trenne reproduzierte Fehler, Verdachtsfälle und ungetestete Bereiche. Fasse am Ende die drei wichtigsten Maßnahmen zusammen.

## Start und Arbeitsweise

- Spiel unter https://ichwarnivek1302.github.io/bernsteinkurs/ oder lokal mit npm start auf http://localhost:8080/. Keine Installation, kein Build. npm test prüft in Node die Regeln und Teile der Oberfläche. Zum Stand bk-135 laufen 90 Prüfungen.
- Für Browserprüfungen ein separates Testprofil verwenden. Spielstand und Sicherungen liegen im localStorage. Freies Spiel und Karriere neu starten. Bestehende Spielstände anderer Spieler unangetastet lassen.
- PC und 360 px Breite im Hoch- und Querformat prüfen. Für Leistungstests Gerät, Browser, Auflösung und Messverfahren dokumentieren. Eine simulierte Breite belegt keine Handy-Bildrate.
- Für spätere Entwicklung gelten npm test vor jedem Commit, nur grün auf main, sw.js erhöhen, werkzeug/stand.md aktualisieren, keine personenbezogenen Daten in Commits. Neue Häfen nur nach Rückfrage. Endbalancing zuletzt.

## Was bereits spielbar ist

- Historisch angelehntes Einzelspieler-Handelsspiel mit 24 Häfen, 37 Waren, frei wählbarem Heimathafen im freien Spiel und Karriere ab Beckelü. Seekarte, freie Ziele, Wegfindung, Wind, Eis, Stürme, Treibgut, Piraten und rivalisierende Händler.
- Märkte mit lokalen Preisen und Warengewichten, Kontore mit Ein- und Verkauf, Umladen, automatischen Routen und Konvois. 24 Lagererweiterungen und fünf Kontoransichten. Betriebe, Produktionsketten, Bauplätze, Häuser, Mieten, Zuzug, Arbeitskräfte und Verbrauch. Städte wachsen abhängig von Versorgung und Bebauung.
- Hafenansicht mit Jahreszeiten, Gebäuden, Werft, Schmiede, Schenke, Rathaus, Pfandhaus und Badehaus. Bauzeiten, Material, Reparaturen, Umbauten, Meisterwerke, Mannschaft, Kapitäne, Waffen und Breitseiten. Ausbauschritte kosten 2.000, 5.000, 12.000, 30.000 und 75.000 Taler je Bereich.
- Manuelle und schnelle Gefechte, mehrere Schiffe, Kapern, Plündern, Geleit, Blockaden und Stadtverteidigung. Handelshäuser, Beziehungen, Ansehen, Ächtung, Wahlen, Bürgermeisteramt, Hansetag, Chronik und Ehrentafel.
- Karriere mit 22 Kapiteln, 84 Lernmissionen, fortgeschrittenen Aufgaben und Entscheidungen. Missionen anhand ihrer tatsächlichen IDs und Verzweigungen prüfen, nicht aus der höchsten Nummer zählen. 32 Geschichten, vier Ereignisse, 24 Stadtgeschichten mit je drei Etappen. Aufträge mit Teillieferungen und Großaufträge bis 300.000 Taler.

## Letzte Änderungen und gezielte Prüfungen

1. **Stadtkamera** – bk-134 nutzt eine feste SVG-Fläche und CSS-Transformationen. Vier Zoomstufen mit Anker am Zeiger, Animationen pausieren beim Bewegen und laufen nach 180 ms Ruhe weiter. Der Spieler meldet gute Performance und guten Zoom. Große ausgebaute Stadt im Sommer und Winter jeweils zehn Sekunden ziehen, zoomen und Gebäude anklicken. Bildzeiten und lange Frames mit und ohne Animationspause im lokalen Vergleich messen. Kameraränder, Klickposition nach Zoom, Pinch und Gerätewechsel prüfen. Die Live-Version pausiert weiterhin.
2. **Stadtgrafik** – neu gerenderte Mauerstücke und Rundtürme, freie Eckfelder, versetzte Werft und Wachtürme. Bekannter Restfehler für später: Mauer endet an einigen Ecken vor dem Turm. Auch Enten, Bäume, Grundstücke und große Gebäude auf Überlappung prüfen. 32 alte Mauermotive und sechs Screenshots entfernt. Offline-Cache und dynamisch gebildete Bildpfade prüfen.
3. **Steuerung** – am PC Linksklick auf Meer oder Hafenpunkt 1×, Rechtsklick Zeitraffer, Stadtbild öffnet die Stadt. Seekarte bis 6×. Auf Touchgeräten Stadtbild, Name und Punkt doppelt tippen für Schnellreise, halten für Stadtbesuch ohne Kurswechsel. Einzelaktion nach 320 ms. Seit bk-135 im Zahnrad 20× oder 50×, Vorgabe 20×, lokal gespeichert unter bk-schnellreise. Beide Werte nach Neuladen und beim Wechsel des Schiffs prüfen. Ziehen und Zweifingergeste dürfen keine Fahrt starten.
4. **Aufgaben** – kleine Karte mobil ausgeblendet, Kartensymbol entfernt. Aufgaben mobil klein, anfangs eingeklappt, Hintergrund 75 % transparent. Seit bk-135 liegen sie bei geöffnetem Fenster dahinter. Karriereaufgabe, Brief, Lieferung und Reparatur antippen. Text und Schließen-Knopf müssen lesbar und bedienbar bleiben. Nach Schließen muss die Liste wieder erreichbar sein. Im Kampf keine Aufgabenbedienung. Bekannter Nachlauf: P01 „Das Preisbuch“ verweist noch auf den entfernten Preise-Reiter. Auch andere alte Hilfetexte und Missionsziele prüfen.
5. **Wirtschaft und Ruf** – Geldspenden höchstens alle 90 Tage rufwirksam. Geldspenden, Stiftungen, Hungerhilfe und Tresen teilen sich je Stadt ein Budget von zehn Punkten. Kosten wachsen mit Vermögen. Andere Rufquellen wie Miete, Handel, Kredite und Aufgaben separat auf unbegrenzte Wiederholungen prüfen. Gerüchte senken den Ruf des reichsten nicht verbündeten Konkurrenten, bremsen dessen Wachstum und erhöhen den eigenen Ruf nicht. Wahl und Baurecht müssen erreichbar bleiben.
6. **Kapitän und Sicht** – je 500 Ankünfte ein halber Stern für Weitsicht, Segeln und Handel bis maximal fünf. Startwerte, Lehrgänge, Alter und Kampferfahrung separat betrachten. Fahrten 119, 499, 500 und 1.000 samt Speichern testen. Bei 2,5 Sternen ohne Sondermerkmal beträgt die Sicht 115 Karteneinheiten für Schiffe und 54 für Treibgut. Weltweit 42 Spieltage Abstand zwischen neuen normalen Funden. Questfunde sind ausgenommen. Bereits entdeckte Funde bleiben markiert.
7. **Schmiede** – nach Fertigstellung Bestand im Kontor derselben Stadt prüfen. Werft, Schiff, Waffen, „+ aus Kontor“ muss Bestand abbuchen, ohne die Waffe nochmals zu berechnen. Deckgrenzen und Laderaum beachten.

## Vertrauliche Spielinhalte – keine Vorabhinweise in der Spieleroberfläche

- Zwei geheime Geschichten bei 200.000 und 400.000 Talern Kontostand. Keine Vorschauen, Platzhalter, Gesamtzahlen oder Hinweise auf unentdeckte Schiffstypen. Neues Spiel, Hilfetexte, Statistik, Angebote und Listen darauf prüfen.
- Elf gewöhnliche und sechs besondere Typen. Bei erfolgreicher Kaperung mit Flottenplatz insgesamt 1 % Fundchance, auch auf heimischen Gewässern. Sturmschwalbe schnell und zwei Plätze, Eisenkrone 456 Laderaum und 40 Plätze, Sonnenfalke Allrounder, Walrücken 760 ohne Waffen, Seegurke langsames Wrack mit Huhn, Nachtrochen Doppelrumpf mit Reisebonus. Gemalte Porträts und vereinfachte räumliche Modelle mit je 72 Richtungen. Größe, Lesbarkeit, Drehrichtung, Deck und Gefecht vergleichen.
- Vermessung im Hafen mit erbeutetem Schiff. Forschung je Typ 120.000 bis 600.000 Taler und 180–360 Tage. Schiff bleibt verfügbar. Danach alle Werften freigeschaltet. Nur unerforschte besondere Schiffe brauchen doppelte Reparaturzeit. Neubau dauerhaft doppelte Vergleichsbauzeit. Manuelle und automatische Reparatur sowie Speichern während der Forschung testen.
- Meerenge südöstlich von Donlon. Ohne Bürgermeisteramt nur Sperrhinweis, Rang allein reicht nicht. Mit zweiter Geschichte, Amt und Ankern in der Bucht wird die Reiseplanung im Rathaus zugänglich. Kein regulärer Kartenübergang vorhanden.

## Noch nicht umgesetzt und spätere Ideen

- Echte Expeditionen mit Abfahrt, Schiffssperre, Rückkehr und Verlust fehlen. Vorhanden ist eine Kalkulation. Geplant sind eine historische Überseekarte mit dauerhaft aufgedeckten bereisten Gebieten, frei gezeichnete Routen, Erkundung, Handel, Kapern und Mischreisen, meist 6–24 Monate.
- Vorräte, Trinkwasser, Ersatzsegel, Reparaturmaterial, Mannschaft, Zustand und Kapitän sollen Erfolg und Risiko bestimmen. Geplant sind regionale Waren, europäische Exportgüter, seltene starke Prisen und später dauerhafter Überseehandel. Als Ideen stehen Tagebuch, Wracks, Schatzkarten, Stürme, Krankheiten, Meutereien, Rettungsfahrten, Diplomatie und Niederlassungen im Raum.
- Zuletzt mehrjährige Wirtschaftssimulation mit Gewinn je belegter Laderaumeinheit, schweren Waren, Wachstum, Belohnungen und sinnvollen Ausgaben für Millionenvermögen.

## Orientierung im Code

- index.html und style.css für Oberfläche und Ladefolge, sw.js für Version und Offline-Dateien.
- js/world.js für Karte und Daten, js/logic.js für Simulation, js/state.js für Speicherstände.
- js/main.js für Spielschleife und Ereignisse, js/controls.js für Eingaben, js/mapview.js für die Seekarte, js/city.js für Stadt und Kamera.
- js/art.js für Schiffsmodelle, js/battle.js für Gefechte, js/panels.js für Fenster, js/career.js und js/carui.js für Aufgaben.
- test/logic.test.js für Regressionstests. Bei Ergebnissen zwischen automatisierten Tests, Sichtprüfung und echter Messung unterscheiden.
