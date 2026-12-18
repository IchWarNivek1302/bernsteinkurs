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
- Die Reihenfolge muss sich **logisch und spannend** anfühlen: erst Geld verdienen, dann wachsen, dann kämpfen, dann Macht. Überleg dir genau, **wann** der Spieler welches Schiff hat, **wann** er umbaut oder verbessert, **wann** er Häuser baut und **wann** es sich lohnt, die Miete zu senken (für Ansehen) oder zu erhöhen (für Geld).
- Die Lernmissionen sollen kurz sein: jeweils wenige Minuten, klares Ziel, kein Leerlauf.

### 2. Fortgeschrittene Missionen
- Erst nach den Lernmissionen kommen die komplexen Sachen: große Warenketten, mehrere Kontore, Flotten mit Geleitzug, Piratenverstecke ausheben, Städte verteidigen, Wahlen gewinnen, Eldermann der Hanse werden, eisige Häfen beliefern, Schätze bei Eisbergen.
- Hier darf es knifflig werden: Zeitdruck, Gegenspieler, Entscheidungen mit Folgen.
- Der Spieler soll **auf jeden Fall stetig reicher werden**. Jede Mission bringt eine Belohnung (Taler, Ansehen, ein Schiff, eine Waffe, einen guten Kapitän, einen Bauplatz) und schaltet die nächste frei.
- Die Missionen orientieren sich an den Rängen im Spiel (Hausierer bis Bundesvogt) und führen sie weiter.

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
4. **Ideen zur Anzeige:** Wie sieht die Missionskarte auf dem Handy aus, wie wird der Spieler geführt (Pfeil, Hervorhebung), wie kann man Lernmissionen überspringen.
5. **Offene Fragen**, die der Entwickler entscheiden muss.

## Regeln
- Nutze nur, was es im Spiel gibt oder was klein ergänzt werden kann. Wenn eine Mission etwas Neues braucht, markiere es mit **[NEU]**.
- Das Spiel ist eigenständig. Übernimm keine Missionen, Figuren, Namen oder Texte aus anderen Spielen. Denk dir alles selbst aus.
- Städtenamen sind verdreht (Beckelü = Heimat, Holmstock usw.), nimm die Namen aus der Übergabe.
- Schreib klar und knapp, als Arbeitsgrundlage für einen Entwickler.
