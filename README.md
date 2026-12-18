# Bernsteinkurs

Endloses Handelsspiel im Browser, zuerst für Handys gebaut. Eigene Welt mit 23 Häfen und 20 Waren.

Vom Hausierer zum Bundesvogt: Handle zwischen den Häfen, eröffne Kontore, baue Betriebe, stelle einen Verwalter ein,
erfülle Aufträge der Stadträte, rüste Schiffe mit Kanonen und Mannschaft aus und stell dich den Piraten.
Jahreszeiten verändern Ernte und Bedarf, im Winter treibt im Norden Eis, Stürme ziehen über die See.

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

## Bedienung
- Stadt antippen: Markt, Kontor, Werft und Rathaus
- Geldanzeige oben links (Taste B): Kontorbuch mit Rang, Besitz, Aufträgen und Chronik
- Lange drücken auf Stadt oder Meer: direkt hinsegeln (Maus: Rechtsklick)
- Meer antippen: Punkt markieren, Doppeltippen: zoomen
- Tasten 1, 2, 3 für das Tempo, F12 für 15×, Leertaste für Pause, Esc schließt
- Gehandelt wird nur mit Schiffen, die im Hafen liegen, oder mit dem eigenen Kontor
