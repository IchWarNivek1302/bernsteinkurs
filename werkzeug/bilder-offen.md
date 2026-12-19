# Bilder: was noch offen ist (Stand 19.12.2026 abends)

Fast alles ist fertig und im Spiel: Vorgeschichte G01–G20, alle Quest-Bilder, Gesichter der Handelshäuser (F1), Figuren K1 und K2, Decks und Waffen.
Schon gemacht, aber noch nicht eingebaut (wartet auf die Funktion): K3 Urkunden, F3 Siegel, G-NEU1 Werkstätten, B1 neue Orte, B2 Seezeichen. Die Bögen liegen in `werkzeug/bildbogen/`.

Offen sind nur noch diese, alle **optional**. Reihenfolge nach Nutzen:
1. **C2** nochmal, streng von oben (für das Seegefecht).
2. **G-NEU2, G-NEU3, G-NEU4**: weitere Gebäude für die Stadt.
3. **GW-NEU**: Winterfassung der neuen Gebäude (erst nach G-NEU1 bis 4).
4. **F2** Galionsfiguren, **T-KARTE** Tiere auf der Karte.

Wie immer: ein Prompt pro Nachricht, Kennung davor, Bögen auf reinem Grün #00FF00.

---

### C2 – Seegefecht-Teile, zweiter Versuch
Der erste Bogen kam schräg von der Seite. Fürs Gefecht braucht es **streng von oben**, wie bei den Decks. Vor dem Prompt dazuschreiben: „Wie die Decks, genau von oben, keine Seitenansicht.“
```
Sprite sheet for a 2D top-down medieval naval battle in a Hanseatic trading game (northern Europe, around 1400).
Hand-painted digital art, rich but soft colours, crisp clean outlines, high detail, sharp, no blur, no noise.
Seen from straight above (top-down), ships pointing to the right, all ships at the same scale.
Light from the upper left, consistent on every object.
Every object is complete, standing alone, centered in its own grid cell, with clear empty space around it, nothing touches the cell borders, nothing overlaps.
Plain flat pure green background (#00FF00) everywhere, the water is the green background, only a small white bow wave and wake, no text, no labels, no grid lines, no frame.
Grid of 4 columns and 2 rows:
row 1: Hanseatic war cog with a red and white pennant; merchant cog with a blue pennant (escort ship); pirate cog with a black flag; burning fire ship (old hulk full of flames and smoke, crewless);
row 2: smoke cloud of a smoke pot lying on the water; floating wreckage with a broken mast; grappling hooks and ropes between two hull edges (boarding bridge, seen from above); signal flag set of four small flags on a line (red, yellow, blue, white).
```

### G-NEU2 – Stadt: Handel und Verwaltung (für E2, E4, E6, E9, B11)
```
Sprite sheet for a 2D isometric medieval Hanseatic trading game (northern Europe, around 1400).
Hand-painted digital art, rich but soft colours, crisp clean outlines, high detail, sharp, no blur, no noise.
True isometric view (2:1 dimetric, camera from the south-east, looking down about 30 degrees).
Light from the upper left, consistent on every object.
Every object is complete, standing alone, centered in its own grid cell, with clear empty space around it,
nothing touches the cell borders, nothing overlaps.
All objects on one sheet use the same scale.
Plain flat pure green background (#00FF00) everywhere, no ground plane, no scenery, no text, no labels, no grid lines, no frame.
Grid of 2 columns and 2 rows, 4 large buildings, each filling most of its cell, in brick-Gothic Hanseatic style with steep red tile roofs,
stepped gables, half-timbering where fitting. Each building stands on a small isometric diamond-shaped base of ground the size of its footprint.
Top left: customs house at the quay with a crane beam, barrels and a small flag on the roof.
Top right: money changer's house with a counting table under an arcade and heavy iron-bound doors.
Bottom left: almshouse, long and low with many small doors and a small chapel bell on the gable.
Bottom right: large merchant guild house with tall windows, banners in red and gold and a wide entrance stair.
```

### G-NEU3 – Kontor in drei Stufen (für E9)
```
Sprite sheet for a 2D isometric medieval Hanseatic trading game (northern Europe, around 1400).
Hand-painted digital art, rich but soft colours, crisp clean outlines, high detail, sharp, no blur, no noise.
True isometric view (2:1 dimetric, camera from the south-east, looking down about 30 degrees).
Light from the upper left, consistent on every object.
Every object is complete, standing alone, centered in its own grid cell, with clear empty space around it,
nothing touches the cell borders, nothing overlaps.
All objects on one sheet use the same scale.
Plain flat pure green background (#00FF00) everywhere, no ground plane, no scenery, no text, no labels, no grid lines, no frame.
Grid of 3 columns and 1 row, 3 versions of the SAME merchant trading house (Kontor), each larger and richer than the one before, same style and colours,
each standing on a small isometric diamond-shaped base of ground the size of its footprint:
column 1: modest half-timbered trading house with a hoist beam under the gable and a few sacks at the door;
column 2: larger brick trading house with a stepped gable, two hoist beams, a small side warehouse and stacked barrels;
column 3: grand trading court with a tall ornate stepped gable, gilded details, a courtyard gate, a big warehouse wing and a flag with a golden ship.
```

### G-NEU4 – Kirche, Mühle, Zollburg (für G3, A16, B3 im Stadtbild)
```
Sprite sheet for a 2D isometric medieval Hanseatic trading game (northern Europe, around 1400).
Hand-painted digital art, rich but soft colours, crisp clean outlines, high detail, sharp, no blur, no noise.
True isometric view (2:1 dimetric, camera from the south-east, looking down about 30 degrees).
Light from the upper left, consistent on every object.
Every object is complete, standing alone, centered in its own grid cell, with clear empty space around it,
nothing touches the cell borders, nothing overlaps.
All objects on one sheet use the same scale.
Plain flat pure green background (#00FF00) everywhere, no ground plane, no scenery, no text, no labels, no grid lines, no frame.
Grid of 2 columns and 2 rows, 4 large buildings, each filling most of its cell, in brick-Gothic Hanseatic style with steep red tile roofs,
stepped gables, half-timbering where fitting. Each building stands on a small isometric diamond-shaped base of ground the size of its footprint.
Top left: bell foundry with an open shed, a large bronze bell hanging on a wooden frame and a glowing casting pit.
Top right: water mill with a wooden wheel at a small stream and sacks of flour at the door.
Bottom left: small brick chapel with a wooden bell tower and pilgrims' benches.
Bottom right: stone statue of a merchant on a tall pedestal with a small fence and flowers around it.
```

### GW-NEU – Winterfassung
Jedes G-NEU-Sheet noch einmal, mit diesem Satz am Ende des Blocks:
```
Winter version: thick even layer of fresh snow on ALL roofs, ledges and the ground base, icicles on the eaves, warm light in some windows, walls stay their normal colour (no snow on walls).
```

### F2 – Galionsfiguren als Symbole (für F2)
```
Icon sheet for a medieval Hanseatic trading game (northern Europe, around 1400).
Hand-painted digital art, rich but soft colours, crisp clean outlines, high detail, sharp, no blur, no noise.
Grid of 3 columns and 2 rows, 6 carved wooden ship figureheads, side view, each centered in its own cell with empty space around it, same size in every cell.
Plain flat pure green background (#00FF00), nothing green on the objects, no text, no labels, no frame, no grid lines.
Mermaid with a fish tail; roaring lion; seagull with spread wings; saint with a halo and raised hand; sea serpent; crowned eagle. Painted wood in warm colours with a little gold.
```

### T-KARTE – Tiere auf der Weltkarte (für K3)
```
Sprite sheet for a 2D medieval trading game map of the North Sea and Baltic Sea (northern Europe, around 1400).
Hand-painted digital art like an old illustrated sea chart brought to life, rich but soft colours, crisp clean outlines, high detail, sharp, no blur, no noise.
Seen from above at a steep angle (about 60 degrees from the horizon), tiny map decorations, all at the same small scale.
Light from the upper left, consistent on every object.
Every object is complete, standing alone, centered in its own grid cell, with clear empty space around it, nothing touches the cell borders, nothing overlaps.
Plain flat pure green background (#00FF00) everywhere, the water is the green background, only small white foam where animals touch the water, no text, no labels, no grid lines, no frame.
Grid of 4 columns and 2 rows, 8 animals:
row 1: flock of three seagulls flying; whale spouting water; pod of three dolphins jumping; seal swimming;
row 2: flock of wild geese in a V; swan pair on the water; puffin on a tiny rock; walrus on a small ice floe.
```
