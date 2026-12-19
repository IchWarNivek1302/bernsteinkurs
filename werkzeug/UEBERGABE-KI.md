# Übergabe an eine andere KI (Stand 19.12.2026, mittags)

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
- Karriere Kapitel 1 bis 7 (L01 bis L67; Kapitel 6 = L49–L56, Kapitel 7 = L57–L67, ab hier passt die Nummer zum Entwurf), drei Plätze, Vertiefungen, Mappe mit Ablehnen, Zuschalten, Vorgeschichte (nur Text), verschiedene Auftraggeber.
- Spielstand-Code (Handy und PC), Startgeld-Wahl im freien Spiel, Steuerung je Gerät in den Einstellungen.
- Pakete 1–3 sind erledigt: Banner in der Stadt antippbar, Kapitel 6 (mit Übungspiraten Lütte Lorenz, Kalle Klabaster, Hein Hammerhai über `CARON`), Kapitel 7 (Zähler `betrieb`, `haus`, `stiftung#i`, `produziert`, `miete`, `hochmiete`, `niedrigtag`, `leihen`, `schuldenfrei`, `verleihen`, `kreditende`, `geruecht`, `spende`).
- Markt „Max“: kauft so viel, wie Geld, Laderaum und Lager hergeben, ohne Preisdeckel. Jedes Stück kostet nach dem Lager in dem Moment, deshalb kostet 3×10 genau so viel wie 30×1 (Test „Preis hängt nur am Lager“). Die Knöpfe zeigen Stückzahl und echten Gesamtpreis.
- Die wiederkehrende Aufgabe „weiter“ ist gelöscht, der Nutzer startet selbst.

## TODO in dieser Reihenfolge (je Paket einzeln veröffentlichen)
1.–3. erledigt (siehe oben).
4. **Kapitel 8 „Werftkunst“** (L68 bis L72 wie im Entwurf): Güte lesen (`carUI("werftangebot")`), Umbau (`ev("umbau")` in `umbau`), Meisterwerk (`ev("meisterwerk")`), Meisterbrief, Geschützdeck. Auftraggeber: `claus`, `holt`. Zähler fehlen noch in logic.js, Muster wie bei Kapitel 7.
5. **Kapitel 9 „Schatten im Hafen“** (L73 bis L79), **freiwillig**: Zu Beginn fragt Mette: „Willst du auch die dunkle Seite lernen?“ Bei Ja startet es, bei Nein geht es weiter mit Kapitel 10, und im Reiter Karriere gibt es später den Knopf „Dunkle Seite lernen“. Dazu Kapitel 10 „Rat und Würde“ (L80 bis L84), der Lehrbrief (Abschluss aller Lernkapitel) und „Überspringen“ (Lernteil auf einmal abhaken).
6. **Preisbuch und Handelsberater** (freigegeben): ein Preisbuch mit den zuletzt gesehenen Preisen aller Städte als Tabelle, dazu ein Berater, der lohnende Fahrten vorschlägt. Mit einer Lernmission.
7. **Kapitel 11 bis 15** (fortgeschritten, F01 bis F50 im Entwurf, Teil B).
8. **Kapitel 16 bis 22** und die Kette „Mettes Netz“ (freiwillig).
9. **Freigegebene Neuerungen**, je mit einer Lernmission: Ehrentafel und Jahreschronik, Messen, drei neue Warenketten, Sundzoll und Schmuggel, Handelshäuser als Gegenspieler, Hansetag, sechs neue Häfen nach Zeitplan (nach 3, dann weiteren 2, 1,5, 2, 1 und 3 Jahren), Seeschlacht mit mehreren Schiffen. Neue Häfen sind knifflig, vorher fragen.
10. **Nebenmissionen:** Zwielichtige Gestalten in Schenken geben schmutzige Aufträge, die viel Geld bringen, aber Ansehen kosten können. Sie sind nie Pflicht.
11. **Zum Schluss:** `werkzeug/story-missionen.md` mit mindestens 30 neuen, anspruchsvollen Story-Missionen, jede mit fertigem Bild-Prompt. Dazu unvorhersehbare Pflicht-Ereignisse, z. B. ab 600.000 Talern: Entführung oder Todesfall, dann eine Schnitzeljagd mit Kartenstücken, die man sich in mehreren Schenken erarbeitet und die mit jedem Stück schärfer werden.

Später, nicht jetzt: Mehrspieler (`werkzeug/mehrspieler.md`), Expeditionen in andere Welten, eigene Städte bauen, Proviant und Moral.

## Bilder
- Vorgeschichte: 20 Prompts in `werkzeug/vorgeschichte.md`. Die fertigen Bilder kommen nach `img/geschichte/g01.webp` bis `g20.webp`, dann in `js/carui.js` `STORYPIC=true` setzen und den Ordner in `sw.js` (`PIC`) eintragen.
- Weitere Prompts stehen in `werkzeug/vorschlaege.md` und `werkzeug/karriere-entwurf.md` (Teil 11).
