# Kenilzia

Das Spiel hieß früher Bernsteinkurs. Repo, Adresse und Speicherschlüssel (`bernsteinkurs` in localStorage) heißen weiter so, damit Spielstände und Links erhalten bleiben.

Endloses Handelsspiel im Browser: Segelschiffe, 24 Häfen an Nord- und Ostsee mit Flüssen, 30 Waren mit Warenketten, Kontore, Betriebe, Piraten, Aufträge, Ränge. Zuerst für Handys gebaut.
Eigenständiges Spiel: Name, Welt, Grafik und Texte sind selbst gemacht. Nichts aus anderen Spielen übernehmen.

Für neue Sitzungen: zuerst `UEBERGABE.md` lesen (Stand, Wünsche, nächste Schritte).

## Starten und testen
- `npm start` zeigt die Adressen für PC und Handy (nur Node, keine Pakete)
- `npm test` prüft Wegsuche, Markt, Handel nur im Hafen, Kontore, Betriebe, Routen, Piraten, Ränge, Langzeitlauf und alte Spielstände (nur Node, keine Pakete)
- Kein Build-Schritt, keine Abhängigkeiten. Schriften kommen von Google Fonts, mit Ersatzschrift.

## Git und Veröffentlichung
- Neue Funktionen in einem eigenen Branch bauen, vor jedem Commit `npm test` ausführen
- Push auf `main` testet und veröffentlicht über `.github/workflows/pages.yml` auf GitHub Pages
- Pfade immer relativ halten (`js/...`, nicht `/js/...`), die Seite liegt in einem Unterordner
- Neue Dateien für das Spiel auch im Kopierschritt des Workflows und in der Liste `FILES` in `sw.js` eintragen, dann `VERSION` in `sw.js` erhöhen
- Töne: neue Dateien als `snd/tNN_i.mp3` ablegen, Stille vorne abschneiden, mono 80 kbit/s (Schleifen 64), dann `SNDN` in `texts.js` anpassen. `snd` steht im Kopierschritt des Workflows, wird nicht vorab gespeichert.
- Bilder liegen als webp in `img/karte`, `img/schiffe`, `img/stadt` (freigestellt mit `werkzeug/ausschneiden.py`), Zeichnen mit `picDraw(ctx,pfad,x,y,breite)` aus `art.js`, sonst Ersatzzeichnung.
- Installierbar als App: `manifest.webmanifest`, Symbole in `icons/`, Offline-Speicher `sw.js` (erst Netz, dann Speicher)

## Aufbau
Klassische Skripte mit gemeinsamem globalem Scope. Die Reihenfolge in `index.html` ist wichtig.

| Datei | Inhalt |
|---|---|
| `js/world.js` | Welt ohne DOM: Waren `G`, Städte `T` (mit Einwohnern), Küsten `SHAPES` (Ostsee nach echten Küstenlinien, vereinfacht, Engen wie der Sund freigeschnitten; Flüsse als freigeschnittene Kanäle, Seen als eigene Ringe `LAKES`, eisige Städte `ICY`), Wasserraster, Wegsuche `find`, `way`, `along` |
| `js/logic.js` | Regeln ohne DOM: Schiffstypen `KINDS`, Ränge `RANKS`, Preise, Handel `trade`/`shift`, Kontore und Betriebe `work`, Aufträge, Piraten `fight`, Jahreszeiten, `tick`, `advance` |
| `js/state.js` | Zustand der Oberfläche, `save()` |
| `js/icons.js`, `js/art.js` | Warensymbole, gezeichnete Figuren |
| `js/mapview.js` | Kamera `V`, `paint()` zeichnet die Canvas-Karte: Hintergrundbild `img/map.webp` (aus Höhendaten gerechnet), Stadtpunkte, Schiffszähler, Blasen |
| `js/texts.js` | Textbausteine, Meldungen, Infokarte für die Maus. Ton: `sfx(name,lautstärke)` spielt eine zufällige Variante aus `snd/tNN_i.mp3` (Namen in `SND`, Anzahl in `SNDN`), Umgebung und Musik je Ort über `audioScene()` (Karte, Stadt, Schenke, Gefecht; Musik in `snd/musik/`), Regler `VOL` (localStorage `kz-vol`), aus mit `bk-ton` |
| `js/controls.js` | Tippen, lange drücken, Ziehen, Zoomen |
| `js/city.js` | Stadt in Iso-Ansicht (Rauten 2:1, SVG mit Bildern aus `img/stadt/`): fester Plan je Stadt `cityPlan(t)` (Raster `g`, Dinge `objs`, Bauplätze `lots`, Wasser ab Zeile `WT`, Kai `Q`), Zeichnung `cityScene(t)` (Boden zuerst, Dinge nach i+j sortiert, Winterbilder sonst Klasse `snow`), Kamera `CV`, `enterTown`/`leaveTown`; Wappen `crest(t)`. Keine eigene Figur mehr, Leute laufen nur als Deko (`stadt/gehen/<figur>_<richtung>`, Richtung 0 rechts unten, 1 links unten, 2 rechts oben, 3 links oben), dazu Arbeit, Hafenleute, Tiere, Vögel; Winterbilder aus `stadt/w/` (`W3`), sonst `WINTER`, sonst Schnee-Ersatz. Treffer nur auf sichtbaren Pixeln (`pickHit`/`alphaAt`), Namen (`.pin`) nur beim Drüberfahren (`hover`), Gebäude mit Fenster leuchten (`.hov`). Kleine Bewegungen per CSS: `.walk`, `.sway` (Bäume), `.idle` (Tiere, Arbeiter), `.flap` (Möwen), `.swim`, `.bob` |
| `js/panels.js` | Blatt: Stadt (Stadt, Markt, Kontor, Werft, Rathaus mit Wahl; keine Reiter: draußen nur der Markt, alles andere nur über das Gebäude in der begehbaren Stadt; `open(t,tab)` mit anderem Reiter betritt sonst die Stadt), Schiff (Ladung, Route), Kontorbuch, `draw()` |
| `js/battle.js` | Seegefecht zum selbst Steuern `startBattle(kind,s,foe)`, Inseln `isles`, Nebelbänke `fogs` (wer drin ist, ist aus der Ferne unsichtbar: `seen`), Windring um das eigene Schiff `windWord`, Übersicht oben rechts in `wpaint`, Ergebnis über dieselben Regeln wie der Schnellkampf (`pirateWon`, `nestWon`, `townWon`, `rivalWon` …) |
| `js/main.js` | Klicks, Tastatur, Begegnungen (Piraten, Verstecke, Händler unter schwarzer Flagge), Spielschleife, Start |

## Regeln im Code
- `world.js` und `logic.js` bleiben frei von DOM-Zugriffen, sonst läuft der Test nicht mehr.
- Spielstand ist `S` (Version `v:3`, Welt `world:2`), gespeichert in localStorage unter `bernsteinkurs`. Stände einer anderen Welt starten in `main.js` neu (mit Hinweis). Neue Felder in `defaults()` mit Vorgabewert ergänzen.
- Waren und Städte werden über ihren Index gespeichert. Neue nur hinten anhängen, nie umsortieren. Neue Ware: auch in `ICON` eintragen. Neuere Stände brauchen dann passende Längen in `hold`, `paid`, `stock`, `known`.
- Ein Schiff ist im Hafen (`at >= 0`), vor Anker (`anchor`) oder unterwegs (`moving(s)`). `s.w` ist ein freier Weg, ohne `w` gilt der feste Weg `from` nach `to`.
- Gehandelt wird nur mit Schiffen, die in der Stadt liegen (`trade` prüft `x.at`), oder mit dem Kontor `S.kon[t]`. Im Markt bestimmt `deal(t)` den Partner neu bei jedem Zeichnen. Der Markt handelt sofort (`mTrade`), solange der Partner im Hafen liegt, gibt `mUndo` zum selben Preis zurück (`undoTrade` in `logic.js`, Sitzung `sess` in `panels.js`).
- Kontor und Schiff haben beide `hold`, `paid`, `at`; `space(x)` gilt für beide.
- Gewicht der Ware: `BULK[g]` sagt, wie viel Platz ein Fass braucht (0,1 Schmuck bis 2 Eisen und Erz, Holz 1,6, normal 1). `load(x)` zählt Platz, nicht Fässer. Wie viele Fass einer Ware noch passen: immer `fits(x,g)`, nie `space(x)` direkt. Anzeige: Gewichtskreis `wIco(g)` in 10-%-Schritten, Füllstand `fillBar(x)` (grün bis rot, Waffen grau gestreift).
- Nach Änderungen am Zustand `save(); draw(true)` aufrufen. Nur die Karte neu zeichnen: `dirty = true`.
- Oberfläche auf Deutsch, Bedienflächen mindestens 36 px hoch, bei 360 px Breite prüfen.
- Schiffstypen `KINDS` und Waffen `WPN` nur hinten anhängen; `s.arms` hat eine Zahl je Waffe, `defaults()` füllt fehlende auf.
- Werft baut neu nur die Grundtypen `BASE`, alle anderen entstehen durch `umbau(s,k)` nach der Tabelle `UMBAU`.
- Güte: `grade(s)=100+plus(s)`, Werftbonus `q`/`tr`, Veredelungen `s.up`. `refit(s)` nach Änderungen aufrufen. Meisterwerk hat vier Rezepte `REFIT` (Tempo, Rumpf, Laderaum, Geschützdeck); Waffenplätze: Anfang `KINDS[k][7]` (beide Seiten), höchstens `SLOTX[k]` je Seite (Kogge 0 bis 5, Holk 2 bis 10, Karacke/Kriegsholk bis 15), Geschützdeck `s.up.arm` gibt je 10 Punkte einen Platz je Seite, Plätze immer über `slotMax(s)` (Obergrenze `SLOTCAP` 30). Jede Waffe braucht genau 1 Platz (`WPN[i][7]=1`), schwere kosten mehr Laderaum. Anzeige als Deck von oben (`armBox`): Bild `img/schiffe/deck/deckN` (alt, mit gemalten Kanonen) oder `kN` je Schiffsart (neu, ohne Kanonen, an mit `DECKK`), Plätze stehen je Seite in einer geraden Reihe (innerste Rumpflinie im geraden Teil, aus `js/deckprof.js`) (erzeugt von `werkzeug/deckprofil.py`, nach neuen Deckbildern neu laufen lassen). Leere Plätze als Holzrahmen mit drei Sprossen (`.rail`, SVG in style.css, oder Bild `leer.webp` mit `RAILPIC`). Schiffe umbenennen: `renameShip`.
- Bauen: nur mit Kontor, eigenem Schiff im Hafen und Ansehen ab `BAUREP` (`buildRight`). Jedes Bauwerk steht auf einem Bauplatz `S.lots[t][j]`, Baustellen haben `end`; `finishWork()` in `tick()` stellt sie fertig. Stiftungen ohne Bauplatz laufen in `S.fwork`. Bauzeit und Baustoffe in `BUILD`.
- Pfandhaus: eigene Kredite nur über `borrow`, leere Kasse macht keine Schulden (`S.unpaid`). Kredite an Bürger `lend`, Fälligkeit `loansDue()` in `tick()`, `seize`/`defer`. Kosten nach Angestellten: `staff()`, `konStaff`, `WORKER`.
- Kapern: `rivalWon` legt die Prise (`prize`) als Geleitschiff mit der Ladung des Händlers an. Volle Ladung macht langsamer (`loadF` in `eff` und im Gefecht), Händler werfen per Zufall Ladung ab (`jettison`, wird Treibgut). Kampfkraft wird als Kanonen gezeigt: Stufe `kLv(str)` 0 bis 20 (Log-Skala, Verband wird stärker, aber immer weniger), Bild `guns(lv)` in `panels.js` (10 Kanonen, halbe Kanone = 1 Stufe, 20 = goldener Ring), `dangerLine` zeigt beide Seiten und Siegchance (`bombs` nur noch für das Wort). Schnellkampf mit Pech: Verlierer entkommt, wenn schneller (`escChance`, `foeSpd`), Sieg kann ein Geleitschiff kosten (`badLuck`), Prise kann beim Entern sinken. Karriere-Aufgaben mit `lose:1` scheitern bei Fristablauf (statt Mappe). Monopol `S.mono`/`monoDay`, Blockade-Pirat `p.block` (bleibt liegen, `blockDay`), Schiffbrüchige als Treibgut mit `cast`. Vertiefungen als Aushänge `S.car.post` (höchstens `CARSIDE` laufen, abholen mit `carPick` im Gebäude). Ware abgeben `give(t,g,n)`. Deck `s.deck`/`deckOf`/`deckSide`/`deckSwap`, Breitseite feuert nur ihre Seite.
- Händler: `board(s,r,take)` entert (Schiff + Beute, etwas schwerer) oder versenkt (nur Beute). Badehaus `bathTab`: `bribe` hebt Ächtung auf, `rumor` bringt Ansehen. Ausbessern in Teilen `repair(s,pts)`, schwer beschädigt geht ab und zu eine Waffe verloren (`loseArm` in `hurt`).
- Warenketten: Zutaten in `NEED`; Städte stellen Verarbeitetes nur gut her, wenn Zutaten da sind (`inputs` in `natural`). Schiffbau und Waffen verbrauchen Ware vor Ort (`useUp`, `shipMat`), Waffen nur mit Kontor.
- Eisige Anreise: `ICY`, Zonen `ICEZ` (halbe Fahrt, etwa 5 % Schaden), Preise `ICYBUY`/`ICYSELL`. Eisberge `BERGS` (fester Samen, sperren Zellen in `free`, Streifen kostet Rumpf in `move`), kostbares Treibgut `drift(true)` mit `rich` (Waren `ICELOOT`). Offene See `openSea` (5×5 frei) für Treibgut, Stürme, Wellen. Normale Abnutzung 0,05 % am Tag auf See.
- Bürgermeister: nicht über den Rang, sondern `S.merit[t]`, `S.jobsDone[t]`, Wahl `runFor`/`elections`, Stimmenkauf `buyVotes`, Stadtkasse `skim`; Ämter in `S.mayor`. Eldermann der Hanse in der Hauptstadt `S.hanse` (größte Stadt): `S.elder` (`me`, `name`, `vote`), Bewerbung `runElder` nur mit 2 Bürgermeisterämtern, Rang 5, Ansehen 70 und Verdiensten 120 dort, Wahl `elderDay`/`elderP`, Gehalt `ELDERPAY`. Aufträge der Hauptstadt (`o.hanse`) zahlen mehr. Gerüchte in der Schenke `buyTip(t,k)`: Treibgut (`l.tip`, ungenaue Gegend) oder Versteck (`S.tipNest`), einmal pro Woche und Stadt (`S.tipT`).
- Kapitäne: `S.caps` (angeheuert, `ship` = Schiffs-id oder null mit Wartehafen `t`), `S.tav` (in Schenken, weltweit höchstens 3 plus 1 Pirat, je Stadt einer, bleiben 30 bis 55 Tage und ziehen dann weiter). Am Tresen `drink(t,i)` (`DRINKS`, einmal am Tag je Stadt, etwas Ansehen). Fünf Werte `CSK` als Kommazahl `sk[i]`, Sterne `stars(c,i)`, am Schiff `sk(s,i)` (ohne Kapitän 1). Wirkung: Sicht `seeR` (Piraten sehen `PIRSEE`), Tempo `capF`, Kampf `capFight`, Preise `capDeal` in `trade`, Piratenflagge und Überfall ab 3 Sternen Piraterie. Lernen `learn`, Lehre `train` (20 Tage), Alter und Ruhestand `capDay`, Heuer `capWage` in den Tageskosten. Sätze `CSAY` (je Eigenart und Lage: hire, arrive, win, lose, storm), Piraten `PSAY`, Ausgabe `capHtml`/`capToast` in `texts.js`. Gesichter `capFace(c)` in `panels.js`: `img/kapitaene/p0..p31`, Piraten `x0..x47` (nach `id`).
- Treibgut: höchstens 5, davon höchstens 1 Schatz (`rich`, nur bei Eisbergen oder Piratenverstecken). Sichtbar nur ganz nah (`lootSee`, etwa eine Schiffsbreite, weniger als Piraten sehen), liegt versteckt an Küsten und Schären, selten und wertvoll.
- Karte: Stadtbild antippen = Stadt betreten, roten Punkt antippen = hinsegeln, Linksklick fährt mit 1×, lange drücken oder Rechtsklick mit 10×. Antippen aufs Meer lenkt ein fahrendes Schiff sofort um. `sailTo` bricht Routen ab und merkt sie in `s.oldRoute`. Schiffe im Hafen stehen neben dem Punkt (`portHits`), ab sechs nur die Zahl. Übersicht `mini()` in `mapview.js` (auch in der Stadt): Ausschnitt `mview`, Zoom `MZ`/`mz`, Griff `mgrip` für die Größe (gemerkt in localStorage `kz-mini`), Schiff antippen wählt es, Linksklick `mgo(e,false)` segelt mit 1× hin, Rechtsklick oder lange drücken mit 10×; unklarer Klick zoomt die Übersicht hinein (`mzoomAt`), Ziehen (auch mittlere Maustaste) verschiebt (`mcen`), Mausrad zoomt. Fremde Schiffe antippen öffnet `foeBox` (Ladungsmenge, Stärke als Bomben, Verband). Eigene Sicht wird immer gezeichnet (blau `seeR`, gold `lootSee`). In der Stadt: Schiffsleiste links unten, Rechtsklick ins Hafenwasser verholt das gewählte Schiff (`CSHIP`, nur Anzeige).
- Gewinn je Schiff: `flow(x,v)` in `trade`/`undoTrade`, Monatswerte in `s.pm`, Anzeige `shipPL`/`plTable` im Kontorbuch (Flotte). Preisverlauf `S.ph[t][g]` (alle 7 Tage, 16 Werte), Kurve `priceLine` im Markt.
- Geleitzug: Folgeschiffe haben `lead` und bewegen sich nicht selbst, `eff(s)` ist das Tempo des langsamsten. Auf der Karte sieht man nur das Führungsschiff mit kleiner Zahl (`badge` in `mapview.js`). Piraten fahren im Verband `p.n` (1 bis 3, Stärke steckt schon in `arms`/`crew`, im Gefecht aufgeteilt), Händler haben Begleitschiffe `r.esc` (zählen in `rstr`).

- Messen `FAIRS`/`fairOn` (Verkaufspreis ×`FAIRSELL`), Sundzoll `SUND`/`sund(s)` in `move`, Schmuggel `s.smug`. Informanten `S.inf` (nur in besuchten Städten `S.been`), Namensschild auf der Karte (`labHits`) öffnet den Markt ohne Hinfahren.
- Seegefecht mit mehreren Schiffen: Schiffsleiste `fleetBar` (eigene wählen, Händler ansehen), Befehle für Begleiter `war.ord` (`ORD`: folgen, Angriff, Schutz, Abdrehen; `orderAI`), sinkt das Flaggschiff, führt das nächste. Schiffe stoßen sich ab (`bump`, drei Kreise je Rumpf), Rammen bei Berührung. Verbündete Händler `u.ally` (`allyAI`, fliehen nach links, `u.safe`). Quest „Der Vorstoß“ (F45v): `S.vor`, `vorWhy`/`vorFoe`/`vorWon`/`vorLost`, Kasten `vorBox` im Markt von Kobenhavn, Gefecht `startBattle("vorstoss")`, endet, wenn alle Händler durch sind; Bonus `VORBONUS`, wenn das schnellste Schiff zuerst trifft (`war.first`).
- Handelshäuser `HOUSEX` (Heimat, Lieblingswaren), Zustand `S.houses` (`houseInit`), Sympathie `mood(i,d)`, Preise `houseP` in `buyP`/`sellP`, `houseTrade` in `trade`, Geschenk `gift`, Bündnis `allyHouse`, Fehde mit `feudPirate`/`suehne`/`makePeace`, täglich `houseDay`. Hansetag `S.htag` alle `HTAGT` Tage, Gesetze `LAWS` in `S.laws` (`lawOn`, `lawP`), Stimmen `myVotes`/`vote`/`tally`, täglich `htagDay`. Anzeige `houseCards`/`htagBox` im Kontorbuch (Lage).
- Routen: bis 16 Häfen, Werftpause `routeFix` nach `s.fixAt` (Werfthafen `fixPorts`, wartet als `s.work` w:"f"), Runden `lapStep`, beste Runde `lapBest(n)`. Werftstadt wählbar `s.fixT`, Kosten `fixPerAt`. Route nur mit Kapitän ab 2 Sternen Handel (`routeWhy`), Geleitzug nur mit Kapitän vorne (`convWhy`).

## Stellschrauben
- Schwierigkeit im Kontorbuch, Reiter Einstellungen: `S.diff` (`kampf`, `pir`, `kost`, je 0,7 / 1 / 1,35), abgefragt mit `dif(k)`; Liste `DIFF`, Stufen `DLV`
- Tempo: `SPEED`, Wind: `windF` (derzeit 45 % Einfluss), Tageslänge: 1,5 Sekunden bei 1× in `frame()`
- Preise: `price()`, Marktgröße `baseT()` (Einwohner), Erholung der Lager: Faktor `.08` in `tick()`, Ereignisse: `R()<.24` in `tick()`
- Jahreszeiten: `prodS`, `demS`, Eis `iceF`; Piraten: Anzahl und Pause in `tick()` (`S.calm`), Stärke `spawnPirate` (am besten Schiff gemessen), Kampf `winChance`
- Seegefecht: Windfaktor `wf`, Zoom in `wsize`, Waffenwerte `WPN`; Türme `TOWER`, Bauzeit `TOWERDAYS`; Bauen `BUILD`, `BAUREP`, Bauplätze `plots`; Meisterwerk `REFIT`, `RISK`
- Betriebe: `bizOut`, `bizCost`, Zutaten `NEED`; Ränge: `RANKS`, Grenzen `maxShips`, `maxKontor`

## Ideen
Kapitäne mit Erfahrung, Belagerungen über mehrere Tage, Seeschlachten mit mehreren Gegnern, Handelsbündnisse mit den Familien.
