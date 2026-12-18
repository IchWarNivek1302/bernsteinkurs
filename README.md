# Bernsteinkurs

Endloses Handelsspiel im Browser, zuerst für Handys gebaut. Eigene Welt mit 23 Häfen und 16 Waren.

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
- Stadt antippen: Handel oder Stadtinfo
- Lange drücken auf Stadt oder Meer: direkt hinsegeln (Maus: Rechtsklick)
- Meer antippen: Punkt markieren, Doppeltippen: zoomen
- Tasten 1, 2, 3 für das Tempo, F12 für 15×, Leertaste für Pause, Esc schließt
