# Stand der Nachtarbeit (Kenilzia)

Diese Datei sagt, was fertig ist und was als Nächstes kommt. Bei „weiter“: hier lesen und am ersten offenen Punkt weitermachen, ohne nachzufragen.

## Auftrag (vom 19.12.2026, 0:26 Uhr)
1. Spiel ansehen (Code + kurz Browser). Kleine Fehler und klare Verbesserungen direkt einbauen, jede einzeln veröffentlichen. Große Vorschläge (sehr viele, mit fertigen Bild-Prompts) in `werkzeug/vorschlaege.md`, die besten 10 zeigen.
2. Karrieremodus nach `werkzeug/karriere-prompt.md` entwerfen → `werkzeug/karriere-entwurf.md`, Kapitel und erste Lernmissionen zeigen.
3. Erst nach OK einbauen: zuerst Lernmissionen, dann fortgeschrittene, jede Stufe einzeln veröffentlichen.
- Einfache Sachen selbst entscheiden und einbauen, nur große Umbauten auflisten.
- Wiederkehrende Aufgabe „weiter“ alle 3 Stunden (id `trig_01FD1XZsRVnTDnMbGZkfeFPa`) und einmal um 2:22 Uhr (id `trig_01TQmaTN1gJw3zXx46LarBpL`). Wenn alles fertig ist: wiederkehrende Aufgabe löschen.

## Entscheidungen von dir (19.12.2026, nachts)
- Top 10 aus `vorschlaege.md`: **Ja** zu 1 Handelshäuser als Gegenspieler, 2 drei neue Warenketten, 3 Messen, 4 Sundzoll/Schmuggel, 5 Seeschlacht mit mehreren Schiffen, 6 Hansetag, 9 Ehrentafel und Jahreschronik.
- 7 Neue Häfen: ja, aber sie **erscheinen nach und nach**: der erste nach 3 Spieljahren, dann nach weiteren 2, 1,5, 2, 1 und 3 Jahren (sechs Häfen).
- 8 Proviant und Moral: vielleicht später.
- 10 Preisbuch und Handelsberater: Frage „Wie soll das aussehen?“ (beantwortet im Chat, Entscheidung offen).
- Karriere: „klingt erst mal okay“. Wünsche: **nicht zu viele stumpfe Missionen (bring A nach B)**, **3 Aufgaben gleichzeitig** (eingebaut).
- Die 10 Fragen aus Teil 13 des Entwurfs sind noch offen (im Chat aufgelistet).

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
- [x] 3a Karriere Stufe 1 veröffentlicht: Grundgerüst (career.js ohne DOM, carui.js), drei Aufgaben gleichzeitig, Banner, Reiter Karriere, Mappe im Rathaus Beckelü, goldene Hinweise, Ring um Zielstädte, Kapitel 1 und 2 (L01–L24), Test dazu (25/25), Browser-Check 360 px ohne Fehler
- [x] 2 `werkzeug/karriere-entwurf.md`: 22 Kapitel, 84 Lernmissionen, 115 fortgeschrittene, 30 Bitten, 12 Jahreszeit-, 16 Ehrenaufgaben, Mappe im Rathaus, Anzeige, Technik, Bild-Prompts K1–K3, 10 offene Fragen

## Offen (der Reihe nach)
- [ ] 3b Karriere Stufe 2: Kapitel 3–5 (L25–L48, Kontor, Flotte, Wind und Wetter), weniger reine Lieferungen
- [ ] 3c Karriere Stufe 3: Kapitel 6–8 (Kanonen, Bürger, Werftkunst)
- [ ] 3d Karriere Stufe 4: Kapitel 9–10, Lehrbrief, Überspringen, Karriere im laufenden Spiel (falls Frage 2 = ja)
- [ ] 3e Karriere Stufen 5–9: Kapitel 11–22, Bitten, Jahreszeit, Ehrenaufgaben (jeweils neue Aufgabenarten statt A nach B)
- [ ] 4 Freigegebene Neuerungen, je einzeln: Ehrentafel und Jahreschronik (9), Messen (3), Warenketten (2), Sundzoll/Schmuggel (4), Handelshäuser als Gegenspieler (1), Hansetag (6), neue Häfen mit Zeitplan (7, Bilder B1/B2 nötig), Seeschlacht mit mehreren Schiffen (5). Jede neue Funktion bekommt eine Lernaufgabe in der Karriere.
- [ ] Antworten auf die 10 Fragen (Teil 13) abwarten und einarbeiten

## Notizen
- Hilfsskript zum Veröffentlichen: Test, Commit im Branch, Fast-Forward nach main, Push (im Scratchpad, bei Bedarf neu schreiben).
- Kleine Ideen für 1c: Startgeld 50.000 überspringt die ersten Ränge (nur als Vorschlag L1, nicht ändern); Kontorbuch zeigt am Tag 0 Kosten 0 und Hausierer (harmlos).
- Karriere ist freigegeben: Stufen im Branch `karriere` bauen, testen, dann per Fast-Forward nach main (veröffentlicht). Zähler: `ev(name,stadt,ware,n)` in logic.js, Bedienhandlungen `carUI(name)`.
- sw.js VERSION ist jetzt bk-69 (career.js, carui.js neu). Nur bei neuen Dateien erhöhen (Netz zuerst, sonst lädt die App jedes Mal alle Bilder neu).
