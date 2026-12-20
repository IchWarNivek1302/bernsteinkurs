# Übergabe an eine andere KI (Stand 19.12.2026, abends)

## Jetzt als Nächstes
Rückblick zu bk-109 und bk-110 steht nur noch in der Git-Geschichte (Datei `werkzeug/UEBERGABE-bk-110.md`, in bk-141 entfernt). Aktuelle Prüfung: `werkzeug/PRUEFUNG-bk-141.md`.
Die Änderungen für bk-111 bis bk-115 stehen oben in `werkzeug/stand.md`.
1. Die drei Warenketten sind eingebaut (bk-110). Für die ausführliche Warenkarte liegt nur ein Vorschlag vor. Keine taktische Pause oder Auftragsprognosen.
2. Danach: Story-Missionen S01–S32 und E1–E4 (`werkzeug/story-missionen.md`), Stadtgeschichten.
3. Neue Häfen nur nach Rückfrage. Balancing ganz am Ende. Mehrspieler erst, wenn das Spiel fertig ist (`werkzeug/mehrspieler.md`).
Was zuletzt gebaut wurde und was offen ist, steht oben in `werkzeug/stand.md`.


Du arbeitest am Browser-Handelsspiel **Kenilzia** (Repo `bernsteinkurs`). Lies zuerst `CLAUDE.md` (Aufbau und Regeln im Code), dann diese Datei, dann `werkzeug/stand.md`. Den Plan für die Karriere findest du in `werkzeug/karriere-entwurf.md`.

## Arbeitsweise (bitte genau so)
- Antworten auf Deutsch, locker und kurz. Einfache Dinge selbst entscheiden. Große Umbauten erst kurz beschreiben und fragen.
- Keine Build-Schritte, keine Pakete. Klassische Skripte mit gemeinsamem globalem Scope, die Reihenfolge steht in `index.html`.
- `js/world.js`, `js/logic.js` und `js/career.js` bleiben **ohne DOM**, denn der Test lädt sie in Node. In `career.js` deshalb kein `f()`, `$()`, `toast()` und kein `matchMedia`.
- Vor jedem Commit `npm test` ausführen (zurzeit 69 Prüfungen). Der Test prüft auch, dass keine zwei Skripte denselben globalen Namen haben.
- Veröffentlichen heißt: auf `main` pushen. Ein GitHub-Workflow testet dann und stellt auf GitHub Pages. Jede Stufe einzeln committen und pushen.
- Neue Dateien auch in `sw.js` (Liste `FILES`/`PIC`) eintragen und dort `VERSION` erhöhen (jetzt `bk-115`).
- Oberfläche auf Deutsch, Knöpfe mindestens 36 px hoch, bei 360 px Breite prüfen.
- Texte, die für Handy und PC verschieden sind: `{{Handy-Text|PC-Text}}`. Das löst `dv()` in `state.js` auf (`TOUCH` erkennt Fingerbedienung).
- Spieler neutral ansprechen (nicht „Junge“). Die Spielfigur ist nie von vorn zu sehen.
- Keine persönlichen Daten in Commits. Nichts aus anderen Spielen übernehmen.
- Nach jedem Schritt `werkzeug/stand.md` aktualisieren und committen.

## So funktioniert die Karriere (Technik)
- Daten in `js/career.js`: `CARF` (Figuren mit Gesicht `img/kapitaene/pNN`, mit `1` dahinter `xNN`; eigene Gesichter `img/karriere/fNN` über `CARFK`), `CARKAP` (Kapitelnamen), `CARLEARN` (Zusammenfassung je Kapitel), `CARSTORY` (Vorgeschichte), `CAR` (Missionen), `CARON` (Vorbereitung beim Start einer Mission), `CARHAT` (Zustandsprüfungen).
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

**Wünsche 19.12. vormittags, erledigt:** Tempo Pause/1×/5×/20× (intern 0,1/0,5/2), Karriere-Zeichen im HUD neben dem Wind, Schiffe kleiner (`SHIPK` in state.js), Aufgaben-Kurzform `carMini` mit aufklappbarem Tipp, Kartensymbol `#tleave` statt Text, `.goin` im Markt-Kopf, rotes „!“ an Bedarfsblasen (`urgent`), Reiter: Aufträge unter Lage, ⚙ für Einstellungen. Sperrige Ware `BULK`/`fits` (Laderaum nach Platz, nicht Fass). Heimat wählbar (`let HOME`, `S.home`), Karriere fest in Beckelü. Zweites Kontor in der Karriere nur fern (`KONFAR`). Balancing der Sperrigkeit gehört zum Balancing am Ende.

## TODO in dieser Reihenfolge (je Paket einzeln veröffentlichen)
**Erledigt (19.12. abends):** Schiff aus der Stadtansicht herholen (`cityCall` in city.js), Piratenflagge sperrt Häfen (`intruder` in logic.js), Tresen mit Grund und winzigem Ansehen (`drinkWhy`, Ausnahme L57).
1.–5. erledigt (siehe oben). Dazu: Markt am Handy kompakter (drei Waren je Zeile) und Kapitel 11 „Bürgermeister von Beckelü“ (F01–F10) sowie Kapitel 13 „Haus gegen Haus“ (F21–F26, F29, F30; vereinfacht: Preiskampf und Wettfahrt nur mit Frist, ohne neues Marktereignis und ohne sichtbares Tamm-Schiff; F27/F28 „Fehde oder Frieden“ fehlen, brauchen `choice`) und Kapitel 12 „Die Bernsteinküste“ (F11–F20 ohne F18; Treibgut vor Melem über `CARON.amber`; F18 „Die Fälscher“ fehlt, weil es eine Entscheidung braucht; Lohn-Kapitän Jasper Steen aus F20 fehlt noch, dafür Ansehen) (Hinweis zu Kapitel 11: F08 „Die volle Kasse“ ist vereinfacht ohne Entscheidung, eine echte Wahl mit zwei Knöpfen `choice` fehlt noch).
6. Erledigt: **Preisbuch und Handelsberater** (Kontorbuch → Preise; `priceBook` in panels.js, `bestTrips` in logic.js; Knopf „Route anlegen“; Lernmission P01 als Vertiefung in Kapitel 2). Neue Ideen 1–12 stehen oben in `vorschlaege.md`.
7. Erledigt: **Entscheidungen** (`choice:[[Text,Folge-ID],…]` auf der Mission, Folgen mit `branch:1`, `carChoose(id,k)`; Scheitern über `fail:"zähler"`; Lohn `house:[i,faktor]` senkt das Vermögen eines Handelshauses). F08, F18, F27/F28 sind damit fertig. Kapitel 14 „Der Graue Abt“ ist fertig (F31–F40; Abt als benannter Pirat über `CARON.abt`, Nebelschlund `CARON.schlund`, „Gnade oder Galgen“, „Ruhe auf See“ scheitert bei `ev("ueberfall")`, Lohn `rall` = Ansehen überall). Als Nächstes **Kapitel 15** (F41 bis F50 im Entwurf, Teil B). Mission-IDs wie im Entwurf.
8. Erledigt: **Kapitel 15 bis 21 und Kette 22 „Mettes Netz“** (F41–F115). Mettes Netz läuft als Vertiefung nebenbei, sobald Kapitel 9 auf der dunklen Seite fertig ist (`on.add(22)` in carFill), der Reihe nach über `need`. Neue Zähler: `winter` (Verkauf im Winter), `schatz`, `schatznest`, `reimar`, `auftrag.hanse`, `auftrag.<car>` (Gast-Aufträge der Karriere über `carGuest`), `elderbewerbung`, `eldertag`, `ohnenest`, `klage`. Neue Lohnarten `j` (Meisterbriefe), `kon` (Kontor), negatives `g` (Kaufpreis). `S.elderPlus` hebt die Wahlchance (F92). Vereinfacht gegenüber dem Entwurf: kein Geleitschiff von Haus Ahlers (stattdessen Kopfgeld auf Klaas Kielholer), Bündnis ohne Dauer-Rabatt, keine Fernrohr/Kompass-Gegenstände, F92 Westphals Geheimnis über Gerüchte in 3 Schenken (oder sofort nach dem Coup F114), Wessels Kompass fehlt.
   Erledigt: **Ehrentafel und Jahreschronik** (Kontorbuch → Chronik; `HON` mit 44 Ehren, `S.hon`, Lebenszähler `S.tot`, Jahreszähler `S.yr`, Rückblicke `S.chron`, Fenster zum Jahreswechsel `yrPop`). Zählt auch ohne Karriere. Offen dazu: Siegel-Bilder (F3 in bilder-prompts.md), Ehrenaufgaben S01–S16 aus dem Entwurf.
9. **Freigegebene Neuerungen**, je mit einer Lernmission: Messen, drei neue Warenketten, Sundzoll und Schmuggel, Handelshäuser als Gegenspieler, Hansetag, sechs neue Häfen nach Zeitplan (nach 3, dann weiteren 2, 1,5, 2, 1 und 3 Jahren), Seeschlacht mit mehreren Schiffen (dazu die Quest Q1 „Der Vorstoß“ in `werkzeug/vorschlaege.md`: schnelles Schiff vorschicken, Schaden macht langsamer). Neue Häfen sind knifflig, vorher fragen.
10. Erledigt: **Zwielichtige Aufträge** in jeder Schenke („In der dunklen Ecke“, `shadyOffer/shadyTake/shadyDay` in logic.js, `S.shady`): Schmuggel, Verleumden, Versenken; Risiko 30–40 %, nie Pflicht; Vertiefung L79b bei Mette. Ausbau möglich: mehr Arten (Erpressung, Brandstiftung im Speicher eines Hauses, Gefangene befreien).
11. Erledigt als Plan: **`werkzeug/story-missionen.md`** (32 Story-Missionen S01–S32 und 4 Pflicht-Ereignisse E1–E4 mit Bild-Prompts, Technik der Schnitzeljagd). Einbauen nach und nach, mit `choice`, `fail`, `frist`. Ursprünglicher Wunsch: `werkzeug/story-missionen.md` mit mindestens 30 neuen, anspruchsvollen Story-Missionen, jede mit fertigem Bild-Prompt. Dazu unvorhersehbare Pflicht-Ereignisse, z. B. ab 600.000 Talern: Entführung oder Todesfall, dann eine Schnitzeljagd mit Kartenstücken, die man sich in mehreren Schenken erarbeitet und die mit jedem Stück schärfer werden.

12. **Ganz am Ende: Belohnungen ausbalancieren** (Wunsch des Nutzers: erst am Schluss). Lohn der Missionen an den Spielstand anpassen, damit sie sich auch für Reiche lohnen (wer 500.000 Taler hat, fährt nicht für 400). Vorschlag: Lohn als Anteil vom Vermögen oder vom Monatsgewinn (z. B. `max(fest, worth()*x)`), dazu Lohn, der kein Geld ist (Ansehen, Waren, Schiffe, Rechte, Meisterbriefe). Vorher das Spiel simulieren: ein Skript in Node, das mit einfachen Händler-Regeln viele Jahre spielt und Vermögen, Rang und Gewinn je Monat aufschreibt. Daraus die Lohnkurve ableiten.

Später, nicht jetzt: Mehrspieler, erst Koop, dann zwei Familien, nach Fertigstellung des Spiels und vor dem Balancing (`werkzeug/mehrspieler.md`, Abschnitt „Entscheidung“). Neue Knöpfe schon jetzt befehlsfreundlich bauen, Expeditionen in andere Welten, eigene Städte bauen, Proviant und Moral.

## Bilder
- **Alle noch fehlenden Bilder mit Prompts und Reihenfolge: `werkzeug/bilder-prompts.md`. Story-Bilder S01–S32 und E1–E4: `werkzeug/story-missionen.md`.**
- Vorgeschichte: 20 Prompts in `werkzeug/vorgeschichte.md`. Die fertigen Bilder kommen nach `img/geschichte/g01.webp` bis `g20.webp`, dann in `js/carui.js` `STORYPIC=true` setzen und den Ordner in `sw.js` (`PIC`) eintragen.
- Weitere Prompts stehen in `werkzeug/vorschlaege.md` und `werkzeug/karriere-entwurf.md` (Teil 11).
