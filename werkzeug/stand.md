# Stand der Nachtarbeit (Kenilzia)

Diese Datei sagt, was fertig ist und was als Nächstes kommt. Bei „weiter“: hier lesen und am ersten offenen Punkt weitermachen, ohne nachzufragen.

## Auftrag (vom 19.12.2026, 0:26 Uhr)
1. Spiel ansehen (Code + kurz Browser). Kleine Fehler und klare Verbesserungen direkt einbauen, jede einzeln veröffentlichen. Große Vorschläge (sehr viele, mit fertigen Bild-Prompts) in `werkzeug/vorschlaege.md`, die besten 10 zeigen.
2. Karrieremodus nach `werkzeug/karriere-prompt.md` entwerfen → `werkzeug/karriere-entwurf.md`, Kapitel und erste Lernmissionen zeigen.
3. Erst nach OK einbauen: zuerst Lernmissionen, dann fortgeschrittene, jede Stufe einzeln veröffentlichen.
- Einfache Sachen selbst entscheiden und einbauen, nur große Umbauten auflisten.
- Wiederkehrende Aufgabe „weiter“ alle 3 Stunden (id `trig_01FD1XZsRVnTDnMbGZkfeFPa`) und einmal um 2:22 Uhr (id `trig_01TQmaTN1gJw3zXx46LarBpL`). Wenn alles fertig ist: wiederkehrende Aufgabe löschen.

## Fertig
- [x] Repo geklont, Übergabe, CLAUDE.md, Auftrag gelesen
- [x] Wiederkehrende Aufgabe eingeplant
- [x] 1a Code gelesen (logic, panels, main, texts, state, Teile von city)
- [x] 1b Browser: Handy 360 px angesehen (Karte, Markt, Stadt, Rathaus, Werft, Kontorbuch)
- [x] Fix veröffentlicht: Übersichtskarte verdeckte in der Stadt das Blatt, Start-Hinweis lag unter der Übersichtskarte
- [x] Fix veröffentlicht: Rückmeldung bei Spende, Gerücht, Bestechung, Betriebsbau; Gerüchte-Pause zeigt Datum; Stadtgespräch erkennt Bürgermeister; Beschreibung 24 Häfen/30 Waren
- [x] Fix veröffentlicht: README-Bedienung auf aktuellen Stand (Markt sofort, keine Figur, Übersichtskarte, Tasten)
- [x] Fix veröffentlicht: Kurzanleitung im Spiel erklärt Rathaus, Schenke, Übersichtskarte
- [x] 1d `werkzeug/vorschlaege.md`: über 200 Ideen in 12 Gruppen, Top 10, fertige Bild-Prompts
- [x] 2 `werkzeug/karriere-entwurf.md`: 22 Kapitel, 84 Lernmissionen, 115 fortgeschrittene, 30 Bitten, 12 Jahreszeit-, 16 Ehrenaufgaben, Mappe im Rathaus, Anzeige, Technik, Bild-Prompts K1–K3, 10 offene Fragen

## Offen (der Reihe nach)
- [ ] 1c weitere kleine Fehler/Verbesserungen (Liste unten unter Notizen), je einzeln veröffentlichen
- [ ] 3 Einbau erst nach OK (bis dahin höchstens im Branch `karriere` vorbereiten, nicht veröffentlichen). Stufenplan steht in Teil 12 des Entwurfs. Antworten auf die offenen Fragen (Teil 13) abwarten.

## Notizen
- Hilfsskript zum Veröffentlichen: Test, Commit im Branch, Fast-Forward nach main, Push (im Scratchpad, bei Bedarf neu schreiben).
- Kleine Ideen für 1c: Startgeld 50.000 überspringt die ersten Ränge (nur als Vorschlag L1, nicht ändern); Kontorbuch zeigt am Tag 0 Kosten 0 und Hausierer (harmlos).
- Bei „weiter“ ohne OK zur Karriere: Grundgerüst im Branch `karriere` vorbereiten (Zähler `ev`, `S.car`, Banner, Reiter Karriere, Mappe im Rathaus, Kapitel 1–2). Nur den Branch pushen, nicht nach main (nur main veröffentlicht).
- sw.js VERSION ist bk-68. Nur bei neuen Dateien erhöhen (Netz zuerst, sonst lädt die App jedes Mal alle Bilder neu).
