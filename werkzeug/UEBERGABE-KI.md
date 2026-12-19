# Übergabe an eine andere KI (Stand 19.12.2026, nachmittags)

Du arbeitest am Browser-Handelsspiel **Kenilzia** (Repo `bernsteinkurs`). Lies zuerst `CLAUDE.md` (Aufbau und Regeln im Code), dann diese Datei, dann `werkzeug/stand.md`. Den Plan für die Karriere findest du in `werkzeug/karriere-entwurf.md`.

## Arbeitsweise (bitte genau so)
- Antworten auf Deutsch, locker und kurz. Einfache Dinge selbst entscheiden. Große Umbauten erst kurz beschreiben und fragen.
- Keine Build-Schritte, keine Pakete. Klassische Skripte mit gemeinsamem globalem Scope, die Reihenfolge steht in `index.html`.
- `js/world.js`, `js/logic.js` und `js/career.js` bleiben **ohne DOM**, denn der Test lädt sie in Node. In `career.js` deshalb kein `f()`, `$()`, `toast()` und kein `matchMedia`.
- Vor jedem Commit `npm test` ausführen (zurzeit 26 Prüfungen). Der Test prüft auch, dass keine zwei Skripte denselben globalen Namen haben.
- Veröffentlichen heißt: auf `main` pushen. Ein GitHub-Workflow testet dann und stellt auf GitHub Pages. Jede Stufe einzeln committen und pushen.
- Neue Dateien auch in `sw.js` (Liste `FILES`/`PIC`) eintragen und dort `VERSION` erhöhen (jetzt `bk-69`).
- Oberfläche auf Deutsch, Knöpfe mindestens 36 px hoch, bei 360 px Breite prüfen.
- Texte, die für Handy und PC verschieden sind: `{{Handy-Text|PC-Text}}`. Das löst `dv()` in `state.js` auf (`TOUCH` erkennt Fingerbedienung).
- Spieler neutral ansprechen (nicht „Junge“). Die Spielfigur ist nie von vorn zu sehen.
- Keine persönlichen Daten in Commits. Nichts aus anderen Spielen übernehmen.
- Nach jedem Schritt `werkzeug/stand.md` aktualisieren und committen.

## So funktioniert die Karriere (Technik)
- Daten in `js/career.js`: `CARF` (Figuren mit Gesicht `img/kapitaene/pNN`, mit `1` dahinter `xNN`), `CARKAP` (Kapitelnamen), `CARLEARN` (Zusammenfassung je Kapitel), `CARSTORY` (Vorgeschichte), `CAR` (Missionen), `CARON` (Vorbereitung beim Start einer Mission), `CARHAT` (Zustandsprüfungen).
- Eine Mission sieht so aus:
  `{id:"L49",kap:6,who:"grote",ti:"Titel",tx:"Text der Figur",go:[Ziele],hi:"Tipp",pay:{g:Taler,r:[Stadt,Ansehen],ship:Typ},opt:1?,fix:1?,sel:"CSS-Selektor"?,town:Stadt?,on:"cap"?,pre:()=>…?,need:()=>…?}`
  - Ziele: `cN(zähler,stadt,ware,menge,"Text")` zählt ab Missionsbeginn. `cU("bedienname","Text")` zählt Bedienhandlungen, die mit `carUI(name)` gemeldet werden. `cH(hatName,menge,"Text")` prüft den Zustand über `CARHAT`.
  - `opt:1` steht für eine Vertiefung: Sie läuft nebenbei und belegt keinen Platz. Ohne `opt` ist es eine Pflichtaufgabe, angeboten werden höchstens drei gleichzeitig.
  - `pre` sagt, ob die Mission beim Zuschalten im laufenden Spiel schon erfüllt ist. `need` heißt: erst anbieten, wenn die Bedingung gilt.
- Zähler kommen aus `ev(name,stadt,ware,n)` in `logic.js`, aufgerufen an den passenden Stellen (Handel, Kontor, Werft, Konvoi, Sturm …). Eine neue Mission braucht oft einen neuen `ev`-Aufruf in der Spielregel.
- Ablauf: Geschaffte Missionen zahlen sofort aus. Danach zeigt das Banner über den Schiffen ein „!“. Tippt man darauf, öffnet sich ein Fenster mit neuen Angeboten (annehmen oder „Später“, dann geht die Mission in die Mappe im Rathaus von Beckelü). Die Oberfläche dazu steckt in `js/carui.js`.
- Piraten kommen in der Karriere erst, wenn `CARON.pir()` läuft. Das soll die Übungsmission in Kapitel 6 mit `on:"pir"` tun.
- Der Test in `test/logic.test.js`, Block „Karriere: …“, ist eine gute Vorlage für neue Prüfungen.

## Was fertig und veröffentlicht ist
- Karriere Kapitel 1 bis 10 (L01 bis L84; Kapitel 6 = L49–L56, ab Kapitel 7 passt die Nummer zum Entwurf). Kapitel 9 ist freiwillig (Mette fragt nach Kapitel 8, `S.car.dark` 1/0, `carDark`), Lehrbrief (`carBrief`), „Lernteil überspringen“ (`carSkip`). Lohn für L84: Kogge mit Güte 115 (`pay.q`). drei Plätze, Vertiefungen, Mappe mit Ablehnen, Zuschalten, Vorgeschichte (nur Text), verschiedene Auftraggeber.
- Spielstand-Code (Handy und PC), Startgeld-Wahl im freien Spiel, Steuerung je Gerät in den Einstellungen.
- Pakete 1–3 sind erledigt: Banner in der Stadt antippbar, Kapitel 6 (mit Übungspiraten Lütte Lorenz, Kalle Klabaster, Hein Hammerhai über `CARON`), Kapitel 7 (Zähler `betrieb`, `haus`, `stiftung#i`, `produziert`, `miete`, `hochmiete`, `niedrigtag`, `leihen`, `schuldenfrei`, `verleihen`, `kreditende`, `geruecht`, `spende`).
- Markt „Max“: kauft so viel, wie Geld, Laderaum und Lager hergeben, ohne Preisdeckel. Jedes Stück kostet nach dem Lager in dem Moment, deshalb kostet 3×10 genau so viel wie 30×1 (Test „Preis hängt nur am Lager“). Die Knöpfe zeigen Stückzahl und echten Gesamtpreis.
- Die wiederkehrende Aufgabe „weiter“ ist gelöscht, der Nutzer startet selbst.

## TODO in dieser Reihenfolge (je Paket einzeln veröffentlichen)
**Neu vom Nutzer (19.12.):**
- **Tresen in der Schenke:** Laut Nutzer kann man dort nichts ausgeben, bitte prüfen. `drink(t,i)` verlangt `atTown(t)`, ein Getränk am Tag je Stadt und genug Geld; vermutlich ist der Knopf gesperrt oder die Rückmeldung fehlt. Fix: Knopf klar zeigen, warum es nicht geht („heute schon getrunken, wieder ab morgen“), und Erfolg mit Meldung bestätigen.
- **Ansehen vom Tresen stark senken:** Ansehen läuft im Code von 0 bis 100. Der Nutzer denkt in 0 bis 10.000: ein eigenes Getränk etwa 1 Punkt von 10.000 (also `0.01`), eine ganze Runde für alle etwa 5 Punkte von 10.000 (`0.05`). Heute ist es `DRINKS` = Bier `.3`, Wein `.7`, Runde `2.5` in `logic.js`. Vorschlag: Bier `.01`, Wein `.02`, Runde `.05`. **Ausnahme:** Solange die Aufgabe L57 „Baurecht“ aktiv ist, gibt der Tresen in Beckelü wie bisher mehr (Bier `.3`, Wein `.7`), der Hinweis in L57 bleibt. Umsetzung z. B. in `drink`: `const boost=S.car?.act?.L57&&t===HOME;fame(t,boost?[.3,.7,2.5][i]:d[2])`.
- **Schiff aus der Stadtansicht herholen:** Ist man in einer Stadt und liegt dort kein eigenes Schiff, soll man trotzdem eins herschicken können: unten in der Schiffsleiste ein Schiff wählen (auch eins auf See oder in einem anderen Hafen), dann ins Hafenwasser der Stadt klicken oder tippen → das Schiff segelt in diese Stadt (wie `sailTo` auf der Karte, mit Hinweis „segelt nach …, Ankunft etwa …“). Heute verholt ein Klick ins Hafenwasser nur Schiffe, die schon dort liegen (`CSHIP`).
- **Logik für Piraten:** Ein Schiff unter Piratenflagge (`s.jolly`) darf nicht in einen Hafen einlaufen. Es wird als Eindringling erkannt, die Türme der Stadt greifen an (wie `assault`, nur gegen das eigene Schiff: Schaden nach `towerStr(t)`, ggf. Klage oder Ächtung). Das Schiff bleibt vor dem Hafen liegen, mit Meldung. Gilt auch für den neuen Weg aus der Stadtansicht und für Routen.
1.–5. erledigt (siehe oben). Dazu: Markt am Handy kompakter (drei Waren je Zeile) und Kapitel 11 „Bürgermeister von Beckelü“ (F01–F10) sowie Kapitel 13 „Haus gegen Haus“ (F21–F26, F29, F30; vereinfacht: Preiskampf und Wettfahrt nur mit Frist, ohne neues Marktereignis und ohne sichtbares Tamm-Schiff; F27/F28 „Fehde oder Frieden“ fehlen, brauchen `choice`) und Kapitel 12 „Die Bernsteinküste“ (F11–F20 ohne F18; Treibgut vor Melem über `CARON.amber`; F18 „Die Fälscher“ fehlt, weil es eine Entscheidung braucht; Lohn-Kapitän Jasper Steen aus F20 fehlt noch, dafür Ansehen) (Hinweis zu Kapitel 11: F08 „Die volle Kasse“ ist vereinfacht ohne Entscheidung, eine echte Wahl mit zwei Knöpfen `choice` fehlt noch).
6. **Preisbuch und Handelsberater** (freigegeben): ein Preisbuch mit den zuletzt gesehenen Preisen aller Städte als Tabelle, dazu ein Berater, der lohnende Fahrten vorschlägt. Mit einer Lernmission.
7. **Entscheidungen auf der Missionskarte** (`choice`: zwei Knöpfe, jeder führt zu einer anderen Folgemission), dann F08 und F18 nachrüsten. Dazu F27/F28 nachrüsten. Danach **Kapitel 14 und 15** (F31 bis F50 im Entwurf, Teil B). Mission-IDs wie im Entwurf.
8. **Kapitel 16 bis 22** und die Kette „Mettes Netz“ (freiwillig).
9. **Freigegebene Neuerungen**, je mit einer Lernmission: Ehrentafel und Jahreschronik, Messen, drei neue Warenketten, Sundzoll und Schmuggel, Handelshäuser als Gegenspieler, Hansetag, sechs neue Häfen nach Zeitplan (nach 3, dann weiteren 2, 1,5, 2, 1 und 3 Jahren), Seeschlacht mit mehreren Schiffen (dazu die Quest Q1 „Der Vorstoß“ in `werkzeug/vorschlaege.md`: schnelles Schiff vorschicken, Schaden macht langsamer). Neue Häfen sind knifflig, vorher fragen.
10. **Nebenmissionen:** Zwielichtige Gestalten in Schenken geben schmutzige Aufträge, die viel Geld bringen, aber Ansehen kosten können. Sie sind nie Pflicht.
11. **Story-Liste:** `werkzeug/story-missionen.md` mit mindestens 30 neuen, anspruchsvollen Story-Missionen, jede mit fertigem Bild-Prompt. Dazu unvorhersehbare Pflicht-Ereignisse, z. B. ab 600.000 Talern: Entführung oder Todesfall, dann eine Schnitzeljagd mit Kartenstücken, die man sich in mehreren Schenken erarbeitet und die mit jedem Stück schärfer werden.

12. **Ganz am Ende: Belohnungen ausbalancieren** (Wunsch des Nutzers: erst am Schluss). Lohn der Missionen an den Spielstand anpassen, damit sie sich auch für Reiche lohnen (wer 500.000 Taler hat, fährt nicht für 400). Vorschlag: Lohn als Anteil vom Vermögen oder vom Monatsgewinn (z. B. `max(fest, worth()*x)`), dazu Lohn, der kein Geld ist (Ansehen, Waren, Schiffe, Rechte, Meisterbriefe). Vorher das Spiel simulieren: ein Skript in Node, das mit einfachen Händler-Regeln viele Jahre spielt und Vermögen, Rang und Gewinn je Monat aufschreibt. Daraus die Lohnkurve ableiten.

Später, nicht jetzt: Mehrspieler (`werkzeug/mehrspieler.md`), Expeditionen in andere Welten, eigene Städte bauen, Proviant und Moral.

## Bilder
- **Alle noch fehlenden Bilder mit Prompts und Reihenfolge: `werkzeug/bilder-prompts.md`.**
- Vorgeschichte: 20 Prompts in `werkzeug/vorgeschichte.md`. Die fertigen Bilder kommen nach `img/geschichte/g01.webp` bis `g20.webp`, dann in `js/carui.js` `STORYPIC=true` setzen und den Ordner in `sw.js` (`PIC`) eintragen.
- Weitere Prompts stehen in `werkzeug/vorschlaege.md` und `werkzeug/karriere-entwurf.md` (Teil 11).
