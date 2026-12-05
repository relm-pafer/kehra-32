# Korter 32, Kehra Põhja tn 1

A 3D model of a 36.4 m² apartment, made to plan furniture before moving in. The model has an open kitchen and living room, a bed nook, a shower room, a hall with a wardrobe and a 6 m² balcony.

![The empty apartment seen from the entrance side](Korter%2032%20-%20overview.png)

## What's here

| Path | What it is |
|---|---|
| [`docs/`](docs/) | The 3D viewer web page. Open `docs/index.html` in a browser, or serve it with GitHub Pages. |
| [`Korter 32.sc`](Korter%2032.sc) | The source model in SolidCraft. Room sizes are named parameters, such as `W`, `Dl` and `Hc`. |
| [`Korter 32.glb`](Korter%2032.glb) | The same model as binary glTF, which most 3D viewers open. |
| [`dimensions.md`](dimensions.md) | Every size in the model: whether it was printed on the plan, scaled off it or assumed, plus what still needs measuring on site. |
| `Korter 32 - *.png` | Preview renders. |

## The viewer

The page in `docs/` loads three.js from jsDelivr. The model is embedded in `docs/model.js` as base64 so the page also works when opened straight from disk. It offers:

- a 3D overview, a top-down plan and an inside view
- room names with areas
- a measuring tool: click two points to get the distance between them
- an oak herringbone floor, drawn in the browser by `docs/floor.js` (600 × 120 mm planks, spines parallel to the window wall)

To put it online, enable GitHub Pages for this repository from the `main` branch, `/docs` folder.

## Updating the model

1. Change the parameters in `Korter 32.sc` in SolidCraft. Note the new value in `dimensions.md`.
2. Export to glTF (`file.export`, format `glb`), replacing `Korter 32.glb`.
3. Rebuild `docs/model.js` from the new `.glb`. It is `window.KORTER32_GLB="<base64 of the .glb>";`.

The herringbone in `Korter 32.sc` is a decal (an image on the floor's top face). It shows in SolidCraft's viewport but not in its renders or the `.glb`. If the room size changes, update the floor plane size in `docs/index.html` too.

## Accuracy

Sizes printed on the sales plan are used as they are. The rest are read off the drawing and may be a few centimetres out. These are assumed until measured:

- the ceiling height (2.6 m)
- the window sill heights (the model shows both windows reaching the floor)
- whether there's a beam near the windows

The developer's floor-plan images are kept locally and are not in this repository.
