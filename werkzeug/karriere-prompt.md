# Auftrag: Karrieremodus für Kenilzia entwerfen

Du bekommst die Datei `UEBERGABE.md` (und wenn möglich `CLAUDE.md` und `README.md`) aus dem Spiel **Kenilzia**: ein endloses Handelsspiel im Browser auf Deutsch, zuerst für Handys gebaut. Lies sie gründlich. Darin stehen alle Regeln, Gebäude, Schiffe und Abläufe, die es im Spiel schon gibt.

## Deine Aufgabe
Entwirf einen **Karrieremodus**: eine Kette von Missionen, die den Spieler vom kleinen Händler mit einem Boot bis zum mächtigsten Kaufmann der Hanse führt. Den Code schreibst du nicht, nur den Entwurf. Eine andere KI baut ihn danach ein.

### 1. Lernmissionen (Tutorial)
- Am Anfang stehen geführte Missionen, die das Spiel **Schritt für Schritt** erklären. Jede Mission bringt genau eine neue Sache bei, und am Ende kommt der Knopf „Nächste Mission →“.
- Nach den Lernmissionen hat der Spieler **jede Funktion einmal selbst benutzt** und weiß, wie alles geht. Dazu gehören mindestens:
  - im Markt kaufen und verkaufen (billig kaufen, teuer verkaufen, Pfeile für teuer und günstig lesen, Menge 1/5/10/Max)
  - mit einem Schiff zu einer anderen Stadt segeln (Karte, Tempo 1× und 10×)
  - einen Auftrag annehmen und abliefern
  - ein Kontor gründen und den Verwalter einstellen (auch „Halten“ mit Min und Max)
  - eine Route anlegen
  - in der Schenke einen Kapitän anheuern und Mannschaft auffüllen
  - ein zweites Schiff bauen lassen (Bauzeit abwarten)
  - einen Konvoi bilden und mit ihm handeln
  - ein Schiff umbauen und mit dem Meisterwerk verbessern (Wagnis wählen)
  - Waffen kaufen und in der Waffenschmiede schmieden lassen
  - Schiff ausbessern (Holz und Eisen besorgen)
  - Piraten jagen und besiegen (Seegefecht selbst steuern)
  - entern statt versenken (Mannschaft und Messer)
  - einen Betrieb bauen und eine Warenkette versorgen
  - Häuser bauen und die Miete hoch oder runter setzen (Ansehen und Belegung beobachten)
  - eine Stiftung bauen (zum Beispiel Brunnen) und Ansehen steigern
  - Pfandhaus: Kredit aufnehmen und zurückzahlen
  - Badehaus: Gerücht streuen, Ächtung loswerden
  - einen Händler unter schwarzer Flagge kapern, eine Klage bekommen und den Richter schmieren
  - Treibgut finden, Tipp in der Schenke kaufen
  - als Bürgermeister kandidieren
- **Vollständige Liste: alles, was im Spiel machbar ist, muss in mindestens einer Lernmission vorkommen** (aus der Übergabe und `CLAUDE.md` ergänzen, falls etwas fehlt):
  - *Bedienung:* Karte ziehen und zoomen, Übersichtskarte (Mini-Karte) mit Griff und Zoom, Weltkarten-Knopf (Taste M), Tempo Pause/0,1×/1×/5×/10×/20×, Linksklick fährt mit 1×, Rechtsklick oder lange drücken mit 10×, aufs Meer tippen lenkt um, Flottenleiste, Kontorbuch, Schwierigkeit in den Einstellungen, Ton-Regler
  - *Segeln und Natur:* Windrichtung (Rückenwind schneller, Gegenwind langsamer), Jahreszeiten (Preise, Ernte, Eis im Winter), eisige Häfen und Eisgebiete (halbe Fahrt, Schaden), Eisberge, Stürme auf offener See, Treibgut und Schätze (nur aus der Nähe sichtbar), Sichtkreis des Schiffs, Abnutzung auf See
  - *Handel:* Preise lesen (Pfeile), Preis wird mit der Menge schlechter, Handel nur im Hafen, Rückgabe zum selben Preis, Preisunterschiede zwischen Städten, Warenketten und Zutaten, Gewinn je Schiff im Kontorbuch
  - *Schiffe:* Werftangebot kaufen, Neubau mit Bauzeit, Umbau in andere Typen, Meisterwerk (vier Rezepte, Wagnis), Güte und Werftbonus, Waffen kaufen (Vorrat je Stadt), Waffenplätze, Waffenschmiede, Ausbessern mit Holz und Eisen (Heimat/Kontor billiger), Mannschaft, Messer, Mindestmannschaft, zu kaputt zum Auslaufen, Schiff verkaufen
  - *Flotte:* Konvoi bilden (im Hafen und auf See), im Konvoi handeln, Schiff ausgliedern, Konvoi auflösen, Routen mit Haltestellen
  - *Kapitäne:* anheuern, an Bord setzen, fünf Werte mit Sternen, Lernen, Lehre (20 Tage), Heuer, Alter und Ruhestand, Kapitänssymbol auf der Karte
  - *Schenke:* Matrosen anheuern (Schiff mit ◀ ▶ wählen), Getränke am Tresen, Gerüchte kaufen (Treibgut, Piratenversteck)
  - *Kontor und Wirtschaft:* Kontor gründen, Lager ausbauen, Verwalter mit Kaufen/Verkaufen/Halten, Angestellte und Kosten, Betriebe, Warenketten versorgen
  - *Bauen:* Baurecht über Ansehen, Bauplätze, Bauzeit, Häuser (Kate, Bürgerhaus, Giebelhaus), Miete in fünf Stufen (Belegung und Ansehen), Stiftungen (Brunnen, Hafenkran, Leuchtturm, Spital, Stadtmauer), Türme für die Verteidigung
  - *Stadtleben:* Ansehen und Verdienste je Stadt, Aufträge (Lieferung, Jagd, Versteck), Aufträge der Hauptstadt, Pfandhaus (Kredit nehmen, Bürgern Geld leihen, Pfand einziehen oder stunden), Badehaus (Gerüchte streuen, Ächtung loswerden)
  - *Kampf:* Gefahr in Bomben lesen, Seegefecht selbst steuern (Wind, Volle Fahrt, Reichweiten, Inseln, Nebelbänke), Schnellkampf, Rammen und Entern, Schaden und Sinken, Flucht, Piraten jagen, Piratenverstecke ausheben, Kopfgeld
  - *Unterwelt:* schwarze Flagge (nur mit Kapitän, ungesehen, 7 Tage, dann Pause), Händler kapern oder versenken, Prise als neues Schiff, Zeugen und Klage, Richter schmieren oder zahlen, Ächtung, Überfall auf eine Stadt
  - *Politik:* Ränge, Bürgermeisterwahl (Kandidatur, Stimmen kaufen, Stadtkasse), Eldermann der Hanse
- Die Reihenfolge muss sich **logisch und spannend** anfühlen: erst Geld verdienen, dann wachsen, dann kämpfen, dann Macht. Überleg dir genau, **wann** der Spieler welches Schiff hat, **wann** er umbaut oder verbessert, **wann** er Häuser baut und **wann** es sich lohnt, die Miete zu senken (für Ansehen) oder zu erhöhen (für Geld).
- Die Lernmissionen sollen kurz sein: jeweils wenige Minuten, klares Ziel, kein Leerlauf.

### Ablehnen und später holen
- Jede Mission (außer den allerersten Bedienschritten) kann der Spieler **ablehnen**. Abgelehnte Missionen kann er später im **Rathaus der Heimatstadt** wieder holen.
- Überleg dir, was beim Ablehnen passiert: Geht die Kette mit der nächsten Mission weiter? Laufen manche Missionen parallel? Gibt es Missionen mit Frist?

### 2. Fortgeschrittene Missionen
- Erst nach den Lernmissionen kommen die komplexen Sachen: große Warenketten, mehrere Kontore, Flotten mit Geleitzug, Piratenverstecke ausheben, Städte verteidigen, Wahlen gewinnen, Eldermann der Hanse werden, eisige Häfen beliefern, Schätze bei Eisbergen.
- Hier darf es knifflig werden: Zeitdruck, Gegenspieler, Entscheidungen mit Folgen.
- Der Spieler soll **auf jeden Fall stetig reicher werden**. Jede Mission bringt eine Belohnung (Taler, Ansehen, ein Schiff, eine Waffe, einen guten Kapitän, einen Bauplatz) und schaltet die nächste frei.
- Die Missionen orientieren sich an den Rängen im Spiel (Hausierer bis Bundesvogt) und führen sie weiter.
- **Denk dir sehr, sehr viele Missionen aus:** mindestens 40 Lernmissionen und über 100 fortgeschrittene Missionen. Dazu Nebenmissionen, die zufällig in Städten auftauchen (Vorlagen mit Platzhaltern für Stadt, Ware und Menge), Missionsketten mit eigenen Figuren und kleinen Geschichten, Jahreszeit-Missionen, Missionen für späte Spieler mit großer Flotte. Je mehr gute Ideen, desto besser.

## Was du lieferst (auf Deutsch)
1. **Überblick:** Ablauf der Karriere in Kapiteln, mit dem Gedanken dahinter.
2. **Fortschrittstabelle:** je Kapitel, welches Schiff der Spieler hat, wie viel Geld ungefähr, welcher Rang, wie viele Kontore, Häuser und Betriebe.
3. **Jede Mission** mit:
   - Nummer und Titel
   - kurzem Erzähltext (1 bis 3 Sätze, im Ton des Spiels, gern mit einer Figur als Auftraggeber)
   - Ziel, das der Code prüfen kann (zum Beispiel „besitze 2 Schiffe“, „verkaufe 50 Bernstein in Holmstock“, „Ansehen in Beckelü ab 30“, „Miete in einer Stadt auf Niedrig“)
   - Hinweis für den Spieler: wo er tippen muss
   - Belohnung
   - was danach freigeschaltet wird
4. **Ablehnen und Wiederholen:** wie das im Rathaus der Heimatstadt aussieht.
5. **Ideen zur Anzeige:** Wie sieht die Missionskarte auf dem Handy aus, wie wird der Spieler geführt (Pfeil, Hervorhebung), wie kann man Lernmissionen überspringen.
6. **Offene Fragen**, die der Entwickler entscheiden muss.

## Regeln
- Nutze nur, was es im Spiel gibt oder was klein ergänzt werden kann. Wenn eine Mission etwas Neues braucht, markiere es mit **[NEU]**.
- Das Spiel ist eigenständig. Übernimm keine Missionen, Figuren, Namen oder Texte aus anderen Spielen. Denk dir alles selbst aus.
- Städtenamen sind verdreht (Beckelü = Heimat, Holmstock usw.), nimm die Namen aus der Übergabe.
- Schreib klar und knapp, als Arbeitsgrundlage für einen Entwickler.
