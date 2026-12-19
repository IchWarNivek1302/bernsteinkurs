# Kenilzia · Übergabe bk-110 vom 19. Dezember 2026

Repository [bernsteinkurs](https://github.com/IchWarNivek1302/bernsteinkurs) · [Spiel öffnen](https://ichwarnivek1302.github.io/bernsteinkurs/)

## Einstieg für die nächste KI

Lies zuerst `CLAUDE.md`, `werkzeug/UEBERGABE-KI.md` und `werkzeug/stand.md`. Lies danach diese Datei und prüfe den aktuellen Stand von `main`. Diese Übergabe beschreibt die Änderungen von bk-108 bis bk-110. Neuere Einträge in `stand.md` und aktuelle Nutzerwünsche gehen vor.

- Kurze Antworten auf Deutsch. Keine Pakete und kein Build. Klassische Skripte mit gemeinsamem Namensraum in der Reihenfolge von `index.html`.
- `js/world.js`, `js/logic.js` und `js/career.js` bleiben DOM-frei. Neue Waren und Häfen nur hinten anhängen. Keine neuen Häfen ohne Rückfrage. Balancing zuletzt.
- Eigener Branch für Änderungen. Vor jedem Commit `npm test` und nur bei grünen Tests veröffentlichen. Ein Push auf `main` startet GitHub Pages. Falls lokal keine Tests möglich sind, auf dem Branch bleiben.
- Nach jedem Schritt `werkzeug/stand.md` pflegen. Neue Laufzeitdateien in `sw.js` aufnehmen und die Version erhöhen. Bei 360 px prüfen, Schaltflächen mindestens 36 px hoch. Keine persönlichen Daten in Commits. Eigene Grafiken, Spielfigur nie von vorn.
- `npm start` startet die lokale Vorschau. Spielstände liegen im Browser unter `bernsteinkurs`. Vor Tests mit echten Spielständen über Einstellungen einen Code exportieren. Keine echten Speicherstände einchecken.

## Versionen und Rückweg

| Stand | Git-Commit | Inhalt |
|---|---|---|
| bk-108 | [8fd84f7](https://github.com/IchWarNivek1302/bernsteinkurs/commit/8fd84f763df81131de32f8a5bd099b0dfc33495f) | Ausgangsstand |
| bk-109 | [c004ff9](https://github.com/IchWarNivek1302/bernsteinkurs/commit/c004ff9fefb689a47170163d49f6014413efc534) | Gefechtssteuerung und kürzerer Einstieg |
| bk-110 | [e074a1c](https://github.com/IchWarNivek1302/bernsteinkurs/commit/e074a1c7fb88a7192feb7c2bbfb0d7b1822f13d2) | Reichweiten, Kamera, Handel, Berichte, Stadtansicht und Warenketten |

[Gesamte Codeänderung ansehen](https://github.com/IchWarNivek1302/bernsteinkurs/compare/8fd84f763df81131de32f8a5bd099b0dfc33495f...e074a1c7fb88a7192feb7c2bbfb0d7b1822f13d2). Der folgende Dokumentationscommit enthält diese Übergabe. Für einen Vergleich einen separaten Arbeitsordner und ein frisches Browserprofil verwenden. Die Migration geht von 30 auf 37 Waren. Ein älterer Spielclient kann neue Spielstände nicht verlässlich lesen.

## Gefechte und Einstieg

- `js/battle.js`, `index.html`, `style.css`, `js/panels.js`. Genau zwei Modi. Manuell setzt der Spieler Kurs, Segel und Feuer selbst. Auto übernimmt Steuerung und Feuer. Keine taktische Pause. Zielmarkierung allein löst im manuellen Modus keinen Angriff aus.
- Wasser anklicken, Rechtsklick oder vom Schiff zum Ziel ziehen. Vorschaupfeil beim Ziehen. Segelregler 0 bis 100 Prozent. A/D steuern, W/S ändern Segel, Q/E feuern, Leertaste feuert beide Seiten, Tab wechselt das Schiff, R das Ziel.
- Entern oder F merkt je Schiff einen Versuch vor. Erst ein neuer Rammkontakt mit Fahrt startet den Kampf. Bereitschaft wird dabei verbraucht. Ohne Haken kein Entern, auch in Auto. `bump` merkt laufende Kontakte.
- Mausrad zoomt, am Rand verschieben oder mittlere Taste halten und ziehen. Am Handy mit zwei Fingern zoomen und verschieben. ◎ stellt die gemeinsame Ansicht wieder her.
- `coolGuns` in `js/logic.js` zählt alle acht Waffenarten herunter. `warArms` nutzt die Deckbelegung je Seite. Jeder Waffentyp hat seinen eigenen Reichweitenbogen. Grün bedeutet im Winkel und in Reichweite, gestricheltes Gelb bedeutet Nachladen. Schaden zeigt den tatsächlichen Verlust an Rumpf in Prozentpunkten pro Treffer. Das ist keine Treffergarantie.
- `js/career.js` und `js/carui.js` verwenden sechs Szenen mit den ursprünglichen Bildern 1, 5, 8, 11, 15 und 20. Überspringen und Zurück bleiben möglich.

## Handel und Karriere

- Marktfilter für alle Waren, Bestand, Gewinn, günstige Waren und Favoriten. Auswahl der Favoriten unter ★ Favoriten. Nur die Favoriten werden im Spielstand gespeichert. Die große Gewinnkarte bleibt eine Idee in `werkzeug/vorschlaege.md`. Keine Auftragsprognosen.
- `js/world.js` enthält `CHAINPORTS`. Flachs 30 → Leinen 31 → Segeltuch 32. Imkerei liefert zusätzlich ein Wachs 33 je zehn Honig, sofern Platz vorhanden ist. Wachs → Kerzen 34. Sand 35 und Holz → Glas 36. Keine zusätzlichen Häfen. Kein Mehl.
- `js/logic.js` enthält `NEED`, `BULK`, `work`, `shipMat`, `REFIT`, `matNeed` und `expandGoods`. Segeltuch für Neubauten, Segeltuch und Wachs für Wachssegel, Glas für Giebelhäuser und Kirchenfenster. Kerzen werden im Winter und bei Festen stärker nachgefragt. Die Stadtwirtschaft simuliert Bedarf über Bestände. Eigene Betriebe verbrauchen konkrete Zutaten.
- `js/icons.js` und `js/city.js` zeigen neue Waren und vier Werkstattgrafiken aus dem vorhandenen Bogen G-NEU1 unter `img/stadt/werk/`. Freiwillige Lernaufgabe L58k in Kapitel 7. Grundpreise, Materialmengen und Erträge sind vorläufig.

## Flotte und Verwaltung

- Kontorbuch → Flotte. Gemeinsamen Kurs für mehrere Führungsschiffe setzen. Begleiter folgen, Schiffe mit Route, Werftarbeit oder Verfolgung werden übersprungen. Lagerübersicht mit Engpässen und Betriebsstatus. Kapitänsprofil mit Fähigkeiten, Eigenart, Fahrten und den letzten sechs Ereignissen.
- Schiff → Route. `routeEntry` und `routeArrival` speichern zwölf Fahrten und bis zu zwölf Monate. Verkaufserlös abzüglich Einstand der verkauften Ware, Handgeld, anteiliger Wochenkosten, Werftzahlungen und Zoll. Die bisherige Handelsübersicht zeigt separat die Geldbewegungen. Das Routenbuch ist keine vollständige Kostenrechnung für selbst produzierte oder eingelagerte Waren.
- Kontorbuch → Lage. `cashBook` erfasst Änderungen des Goldbestands einschließlich Krediten und Investitionen. Beim Laden wird der Zähler wieder eingerichtet. Frühere Monate werden nicht rekonstruiert.
- Kontorbuch → Karte. Ebenen für Routen, Piratenberichte, Kontore, Betriebe, Aufträge und Produzenten einer ausgewählten Ware. `js/mapview.js` zeichnet die Markierungen. Sichtungen aus der Schenke oder eigenem Sichtkontakt laufen nach sieben Spieltagen ab. Ein Hinweis ist eine Momentaufnahme. Aufträge liefern keine automatisch aktualisierte Piratenposition.
- Kontorbuch → Hilfe bietet die Suche nach Waren, Häfen, Waffen und Mechaniken. Einstellungen behalten die drei manuellen Speicherplätze. `js/state.js` und `js/main.js` ergänzen zwei rotierende Wochensicherungen in den Plätzen 4 und 5. Alle sind lokal im jeweiligen Browser.
- Stadtansicht in `js/city.js`. Der Wohlstand hängt von Versorgung, Bevölkerung und Ausbau ab und ändert die Häuser. `warmHarbour` lädt Motive im Leerlauf vor, `cityImages` teilt identische Bilder. Beim Eintritt gibt es eine kurze Überblendung mit maximal 1,4 Sekunden Wartezeit. `sw.js` lädt Stadtbilder bevorzugt aus dem versionierten Offline-Speicher.

## Prüfen und weiterarbeiten

- Lokal bestanden 63 Prüfungen in `test/logic.test.js`. Darunter Nachladen und Deckseiten, neuer Rammkontakt, Schaden, frühere Lagerdaten, Produktionsketten, Kassenbuch, Sichtungen und Sammelbefehle. Alle 986 Offline-Einträge waren lokal vorhanden.
- Chromium mit 360 × 740 und 1366 × 768. Geprüft wurden unter anderem Marktfilter, Übersichten, Stadtwechsel, gemischte Bewaffnung, Treffer, Randbewegung und mittlere Maustaste. Tests verwendeten auch gezielt vorbereitete Gefechte.
- Noch offen sind ein echter Smartphone-Test mit zwei Fingern, ein Langzeittest mit vielen gleichzeitig laufenden Routen und die endgültige Balance. Bei sehr langsamer Verbindung können nach der maximalen Wartezeit einzelne Motive nachladen.
- Fachlich folgen laut bisheriger Planung Story-Missionen S01–S32 und E1–E4 sowie Stadtgeschichten. Vor Beginn aktuellen Nutzerauftrag prüfen.
