# Bernsteinkurs

Endloses Handelsspiel im Browser, zuerst für Handys gebaut. Nord- und Ostsee mit Flüssen und verdrehten Städtenamen (Holmstock, Kobenhavn, Beckelü, Donlon, Kölle …), 24 Häfen und 30 Waren mit Warenketten.

Vom Hausierer zum Bundesvogt: Handle zwischen den Häfen, eröffne Kontore, baue Betriebe, stelle einen Verwalter ein,
erfülle Aufträge der Stadträte, rüste Schiffe mit Kanonen und Mannschaft aus und stell dich den Piraten.
Jahreszeiten verändern Ernte und Bedarf, im Winter treibt im Norden Eis, Stürme ziehen über die See.

Neu in Version 2:
- Jede Stadt öffnet sich über die ganze Seite und ist begehbar: ziehen zum Umschauen, Gebäude antippen, deine Figur läuft hin. Rathaus, Kirche, Markt, Kontor, Schenke, Badehaus, Zunfthaus, Werkstätten, Werft, Kai mit Schiffen.
- Bauen nur mit eigenem Kontor, eigenem Schiff im Hafen und genug Ansehen. Jedes Bauwerk steht auf einem festen Bauplatz, braucht Holz und Ziegel und wächst als Baustelle Tag für Tag.
- Wohnhäuser bringen Miete, Mannschaft kostet Heuer. Wer genug Ansehen hat, wird Bürgermeister und baut seine Stadt aus: Türme, neue Bauplätze, Feste.
- Aufträge holst du persönlich im Rathaus ab, auch Lieferungen in andere Städte, Kopfgelder auf Piraten mit Hinweisen und Angriffe auf Piratenverstecke.
- Piraten kommen erst später, sind etwa so stark wie du, plündern auch andere Händler und sind nur aus der Nähe zu sehen.
- Seegefecht zum selbst Steuern: Wind, Breitseiten links und rechts, Entern. Schaden macht langsamer.
- 5 Grundschiffe in der Werft. Durch Umbau werden daraus größere, schnellere oder wehrhaftere Schiffe, jeweils mit einem Nachteil (insgesamt 11 Typen), 8 Waffen mit eigener Reichweite, Schaden, Nachladezeit, Gewicht und 1 bis 3 Plätzen.
- Güte jedes Schiffs von 50 bis 200: je besser, desto mehr glänzt es. Seltene Prachtschiffe lassen sich kapern.
- Meisterwerk der Werft: Rezepte aus Waren, sechs Wagnisstufen. Misslingt es, sinkt die Güte, ein Meisterbrief aus schweren Aufträgen schützt davor.
- Geleitzüge, Piratenflagge, Überfälle auf Städte, drei Speicherplätze.

## Auf GitHub bringen
1. Auf github.com ein neues, leeres Repository `bernsteinkurs` anlegen (ohne README).
2. Im Projektordner ausführen, DEIN-NAME ersetzen:
   ```
   git init -b main
   git add .
   git commit -m "Erster Stand"
   git remote add origin https://github.com/DEIN-NAME/bernsteinkurs.git
   git push -u origin main
   ```
3. Im Repository unter Settings, Pages bei Source "GitHub Actions" wählen.
4. Unter Actions den Lauf "Testen und veröffentlichen" einmal neu starten. Danach liegt das Spiel auf https://DEIN-NAME.github.io/bernsteinkurs/

Mit kostenlosem GitHub-Konto braucht Pages ein öffentliches Repository.

## Weiterbauen
`claude` im Projektordner starten. `CLAUDE.md` erklärt den Aufbau.
- `npm start`: lokal spielen, zeigt auch die Adresse für das Handy im selben WLAN
- `npm test`: Spielregeln prüfen

Es wird nur Node gebraucht, keine Pakete.

## Pfandhaus und Kosten
- Schulden nimmst du nur gezielt im Pfandhaus auf. Ist die Kasse leer, bleiben die Löhne aus und Matrosen laufen davon.
- Im Pfandhaus vergibst du auch Kredite an Bürger. Zahlt einer nicht, pfändest du seine Ware oder stundest die Schuld.
- Laufende Kosten richten sich nach deinen Angestellten: Mannschaft, Lagerknechte, Arbeiter in den Betrieben.
- Neues Spiel: Geldanzeige oben links antippen, Reiter „Chronik“, ganz unten „Neues Spiel“.

## Als App installieren
Auf Android in Chrome die Spielseite öffnen, dann im Menü (drei Punkte) „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen. Das Spiel startet dann ohne Browserleiste und läuft auch ohne Netz. Auf dem iPhone in Safari: Teilen, „Zum Home-Bildschirm“.

## Bedienung
- Stadt antippen: Handelsfenster. Doppelt tippen oder Doppelklick: die Stadt öffnet sich. Gebäude oder Bauplatz antippen, ziehen zum Umschauen, Rad oder zwei Finger zum Zoomen
- In der Stadt am PC: A/D oder Pfeile laufen, W/S wechseln die Straße, E betritt das nächste Gebäude, Esc verlässt die Stadt
- Seegefecht: ⟲ ⟳ halten zum Steuern, Feuer links oder rechts (Tasten A/D, Q/E, F entern, W/S Segel)
- Geldanzeige oben links (Taste B): Kontorbuch mit Rang, Besitz, Aufträgen und Chronik
- Lange drücken auf Stadt oder Meer: direkt hinsegeln (Maus: Rechtsklick, auch auf eine Stadt)
- Meer antippen: Punkt markieren, Doppeltippen: zoomen
- Tasten 1, 2, 3, 4 für das Tempo (1×, 5×, 10×, 20×), F12 für 20×, Leertaste für Pause, Esc schließt
- Markt: Kaufen und Verkaufen legt Waren erst in den Warenkorb. Unten steht die Gesamtsumme, „OK“ je Position oder „Alles OK“ handelt. Dringend gesuchte Ware bringt 15 % mehr.
- Gehandelt wird nur mit Schiffen, die im Hafen liegen, oder mit dem eigenen Kontor
