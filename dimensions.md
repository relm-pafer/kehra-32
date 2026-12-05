# Korter 32 – Kehra Põhja tn 1

The source of truth for the 3D model ([Korter 32.sc](Korter%2032.sc)). When a measurement changes, change it here, then change the matching parameter in the model. The **Param** column gives the parameter name.

- Plans:
  - [floor-plan-full.png](floor-plan-full.png): the whole apartment, about 1 px = 13.6 mm
  - [floor-plan.png](floor-plan.png): closer crop, about 1 px = 10 mm
  - The two plan images are kept locally and are not in the GitHub repository.
- Total on plan: **36.4 m²** (the room areas add up to 36.7 m²)
- **Printed** = number on the plan. **≈ Scaled** = measured off the drawing, so treat it as approximate. **Assumed** = not on the plan at all.
- **Probably the top floor:** the stairwell outside the door has a roof hatch ("Katuseluuk", 1200×1200).
- **Neighbours on both sides:** the left and right walls are shared. The only outside wall is the balcony side.

## Model coordinates

- Origin = the inside corner of the hall, where the left wall meets the stairwell wall.
- X runs left → right (looking at the plan), Y runs from the entrance toward the balcony, Z is up.
- Z = 0 is the finished floor. All sizes are in mm.

```
+--------------------- balcony 988 deep ---------------------+
|   928   | window 1800 |  1000  | window 1800 |   880   |kit.|
|                                                       |chen|
|              Kitchen / living  6408 × 3361            |run |
+--------+---------------+-------------------------------+----+
| ward-  |               |  Bed nook        | Shower / WC      |
| robe   |  Hall 1109    |  2294 × 2510     | 2105 × 2395      |
| 700    |               |  (open)          |                  |
+--------+--[door 1000]--+------------------+------------------+
                   stairwell
```

## Rooms

| Room | On plan | Area | Size (mm) | Source | Param |
|---|---|---|---|---|---|
| Kitchen / living | 32-2 Köök/elutuba | 22.5 m² | 6408 wide × 3361 deep | depth printed; width = 700 + 1109 + 100 + 2294 + 100 + 2105 | `W` (derived), `Dl` |
| Bed nook | 32-3 Voodinurk | 5.7 m² | 2294 × 2510, open to the living room | printed | `Nw`, `Nd` |
| Shower / WC | 32-4 Dušš/WC | 5.0 m² | 2105 × 2395 | printed | `Bw`, `Bd` |
| Hall | 32-1 Esik | 3.5 m² | 1809 wide (700 wardrobe + 1109 clear) × 2510; open to the living room | printed | `WardD`, `HallClear` |
| Balcony | – | 6.0 m² | ≈ 5900 wide × 988 deep, rectangular | depth printed | `BalD` |

The bathroom's top wall is 115 thick (2510 − 2395). Other interior walls are assumed 100 (`t`).

## Openings

| Opening | Size (mm) | Position | Source | Param |
|---|---|---|---|---|
| Entrance door (EI30 fire-rated) | 1000 wide | stairwell wall, 110 from the bed-nook wall, so it starts right at the wardrobe front; drawn opening outward | printed | `EntW`, `EntOff` |
| Bathroom door | 800 wide | 295 from the bathroom's left wall. The plan draws a hinged door opening into the living room. The model has a pocket door instead: it slides right into the wall toward the kitchen and is shown half open. | width and position printed; pocket door is a choice | `BdW`, `BdOff`, `BdSlide` |
| Left window (A-2) | ≈ 1800 wide | starts ≈ 928 from the left wall | scaled (two plans agree within ~50) | `WinW`, `WinPier`, `WinR` |
| Right window (A-2) | ≈ 1800 wide | 1000 of wall between the windows; ends ≈ 880 from the right wall | scaled | `WinW`, `WinPier`, `WinR` |
| Window sill height | **0 (assumed floor-length)** | – | assumed | `WinSill` |
| Window top height | 2300 | – | assumed | `WinTop` |
| Door height | 2100 | – | assumed | `DoorH` |

**The bathroom's pocket door:**
- The door is 40 thick and slides inside the 115 wall between the bathroom and the living room. `BdSlide` sets how far it is open: 0 is closed, 800 is fully open.
- The pocket runs from the opening to about x 6220. Along those 0.82 m of wall, nothing can go into the wall on either side: no pipes, wires, sockets or screws. That includes about 16 cm behind the pipe shaft.
- If the wall is built of blocks, that part has to be rebuilt around a pocket-door frame. Frames are made for walls about 100–125 thick. Ask the developer before the walls are finished.
- A pocket door seals and blocks sound less well than a hinged door.
- A sliding door on the face of the wall doesn't fit:
  - On the living-room side, the kitchen run starts 41 cm to the right of the opening.
  - To the left, there are only 30 cm of wall before the open bed nook.
  - Inside the bathroom, the pipe shaft leaves 66 cm of travel.

## Fixed items shown on the plan (and in the model)

| Item | Size (mm) | Position | Source |
|---|---|---|---|
| Hall wardrobe | 700 deep × ≈ 2000 long | left wall, from the entrance wall | depth printed, length scaled (`WardL`) |
| Kitchen run | 600 deep × 3361 long × 900 high | right wall, from the bathroom wall to the window wall | scaled (`KitD`) |
| Sink | ≈ 400 bowl in a ≈ 1000 sink unit | window end of the kitchen run | scaled |
| Hob | 60 cm | centred ≈ 1590 from the window wall | scaled |
| Fridge | 600 cell | ≈ 2250–2870 from the window wall; tall or under-counter is unknown | scaled |
| Pipe shaft | ≈ 350 × 950 | top-right corner of the bathroom | scaled |
| Toilet | ≈ 560 × 360 | in front of the shaft | scaled |
| Vanity with basin | ≈ 600 × 900 | left bathroom wall, ≈ 790–1690 from the stairwell wall | scaled |
| Washing machine "PM" | 600 × 600 | bottom-left corner of the bathroom | scaled |
| Shower | ≈ 800 × 800 | bottom-right corner of the bathroom | scaled |
| Balcony side walls | 1488 (left), 488 (right) | the left one sticks out 500 past the railing | printed (`FinL`, `FinR`) |

**Ceiling lines, unknown:**
- A purple line runs ≈ 0.7 m into the room from the middle of the window wall.
- A dashed line crosses the room ≈ 1.0 m from the windows.
- Either could be a beam, a duct or a lowered ceiling. Neither is in the model.

## Assumptions in the model

- Ceiling height **2600** (`Hc`).
- Both windows reach the floor (`WinSill` = 0).
- The shared and stairwell walls are drawn 200 thick and the window wall 380. These only affect how the model looks, not the inside sizes.
- No ceiling, so you can look in from above.
- Floor: oak herringbone, 600 × 120 planks laid at 45°, with the spines parallel to the window wall. It is only a picture: a decal in SolidCraft and a drawn texture in the web viewer. The shower room keeps its tiles.
- There are no wall cabinets, radiators or sockets in the model.

## Furniture in the model

Each piece is its own component in `Korter 32.sc`. To move a piece, change its position parameters.

| Piece | Size (mm) | Source | Position | Params |
|---|---|---|---|---|
| Sofa NOGARO 2-seater, rust velvet (Kiara 858) | 1960 × 1000 × 720; seat 440 high, 650 deep | [rug.ee](https://www.rug.ee/ee/diivan-nogaro-2-ne-kiara-858-40724) | back edge x 4500, centre y 4000: back to the kitchen, facing the standing desk | `SofaX`, `SofaY`, `SofaW` |
| Persian wool rug | 3080 × 2170 × 10 | [vanacool.ee](https://vanacool.ee/vaibad/vaip-parsia-2/) | centre 2715, 4150, long side toward the windows: under the front of the sofa and the table | `RugX`, `RugY` |
| IKEA glass coffee table, kidney-shaped, 1980s | 1030 × 810 × 440 | [vanacool.ee](https://vanacool.ee/lauad/diivanilaud-ikea-2/) | centre 2755, 4000, turned to face the desk: 350 in front of the sofa | `TableX`, `TableY` |
| Leather swivel armchair, 1970s–80s | 780 wide; back 910, seat 460 high; about 830 deep reclined | [vanacool.ee](https://vanacool.ee/pehme_moobel/tugitool-nahk-4/) | swivel at 640, 5250 (corner by the left window), turned 15° toward the sofa | `ChairX`, `ChairY`, `ChairA` |
| Standing desk | 800 × 1600 top, 740 high (lowered) | assumed | against the left wall, y 2850–4450 | `DeskY`, `DeskH` |
| Two speakers on the desk | 240 × 170 × 280 each, turned in 15° | assumed | ends of the desk | follow `DeskY`, `DeskH` |
| Bed: base on a recessed plinth, mattress with a fitted sheet, duvet with a turned-down sheet, two pillows | 1800 × 2000; mattress top 550 high (base 330 including an 80 plinth, mattress 220) | assumed, 180 cm wide | bed nook: head 20 from the stairwell wall, 35 from the bathroom wall, as the developer's plan draws the bed | `BedW`, `BedL`, `BedX`, `BedY` |
| Nightstand, mid-century style: two drawers, brass knobs, splayed teak legs | 380 × 350 × 560 | assumed, sized for the gap | between the bed and the hall wall, against the stairwell wall | `NightX`, `NightY` |
| Table lamp, mid-century style: teak base, brass stem, mustard shade | 290 high, shade 210 across | assumed | on the nightstand | follows `NightX`, `NightY` |
| Banana, for scale | about 200 long with the stem, 36 thick | an average banana | on the coffee table glass | `BananaX`, `BananaY`, `BananaA`; follows the table |
| Money tree (pachira), braided trunk, blue glazed pot | about 1370 high; pot 270 across, 270 high | assumed | wealth corner: centre 230, 4625, between the desk and the armchair | `MoneyX`, `MoneyY` |
| Rubber plant (ficus), terracotta pot | about 1580 high; pot 300 across, 300 high | assumed | family area: centre 250, 2570, at the end of the wardrobe, 13 cm before the desk | `RubberX`, `RubberY` |
| Jade plant, black pot | about 250 high; pot 110 across | assumed | the desk's far-left corner, beside the speaker | follows `DeskY`, `DeskH` |
| Basil, terracotta pot | about 300 high; pot 124 across | assumed | kitchen worktop, between the sink and the hob | – |
| Golden pothos, white pot | pot 124 across; vines hang about 300 below the vanity top | assumed | bathroom vanity, at the end nearest the door | – |

- Around the sofa: 1.3 m to the kitchen fronts behind it. The bathroom door slides into the wall, so nothing swings into that path. The rug starts 81 cm from the desk, which leaves standing room at the desk.
- The shop pages give the armchair's depth as 54 cm, which is probably the seat. The model's chair is about 83 cm deep with the back reclined.
- A 180 cm bed against the bathroom wall leaves 46 cm to the hall wall, or 43 cm past the duvet. That fits a nightstand about 38 cm wide. A 160 cm bed would leave about 65 cm. `BedX` follows `BedW`, so the bed stays against the bathroom wall when its width changes.
- The rug's pattern in the web viewer is drawn to look like the photo: red field, navy-and-ivory medallion, light-blue corners. In SolidCraft the rug is plain red.

### Plants and feng shui

The plants are placed with the feng shui bagua, a grid of nine areas.

**How the grid is placed:**
- It is laid over the plan with its bottom edge on the entrance wall, as the Black Hat school does. That method needs no compass.
- The classical compass method would give different areas, and the plan doesn't say which way the balcony faces.

**What goes where:**
- **Wealth, the far-left corner (a wood area):** the money tree, the classic wealth plant, between the desk and the armchair. Its pot is blue, because water feeds wood. Metal or white pots are avoided in the wood areas, because metal cuts wood.
- **Family, the middle of the left wall (also wood):** the rubber plant.
- **The desk:** the same grid over the desk, seen from where you stand, puts wealth in its far-left corner. The jade plant, with its coin-shaped leaves, goes there.
- **Kitchen:** the sink (water) and the hob (fire) are side by side. A plant between them (wood) is the usual remedy, so the basil stands there.
- **Bathroom:** water drains energy away, and a living plant counters it. The pothos copes with little light.

**Rules followed:**
- Soft, rounded leaves only: no cacti or spiky plants.
- Nothing in the bed nook, which should stay calm.
- No plant in a path or in the way to the bathroom.
- Feng shui counts a dying plant against you, so the plants have to be kept healthy.

**Light:**
- The money tree gets daylight from the left window.
- The rubber plant stands about 3.3 m from the windows. It copes, but grows slowly; turn it now and then.
- Basil wants sun, so move it to a window in summer.
- The bathroom has no window. Give the pothos time by a window now and then, or a small grow light.

## To measure on site

Measure walls at floor level, wall to wall (ignore skirting boards).

| Item | Plan / model value | Measured |
|---|---|---|
| Living room width, left wall to right wall | 6408 | |
| Living room depth, window wall to bathroom wall | 3361 | |
| Ceiling height (living, nook, hall, bathroom); any slope (top floor) | 2600 assumed | |
| Beam, duct or lowered ceiling where the purple and dashed lines are | ? | |
| Left window: width, height, sill height, distance from left wall | 1800 / 928 | |
| Right window: width, height, sill height, distance from right wall | 1800 / 880 | |
| Which window is the balcony door, and which way it opens | ? | |
| Window sill depth; do the windows open inward | ? | |
| Radiators: position, width, height, depth | not shown | |
| Hall wardrobe: depth, length, height; is it included? | 700 × 2000 | |
| Kitchen: run length, counter height, wall cabinets, appliances included, fridge tall or under-counter | 3361, 900 | |
| Bathroom: shaft box size, shower size, vanity size | 350×950 / 800 / 600×900 | |
| Interior wall thickness | 100 | |
| Wall between the bathroom and the living room (for the pocket door): blocks or studs; pipes or wires in it | 115 thick | |
| Sockets, switches, ceiling lights, TV / internet points (mark on a printout) | not shown | |
| Balcony: depth and width | 988 / ≈ 5900 | |
