# Korter 32, Kehra Põhja tn 1

A 3D model of a 36.4 m² apartment, made to plan furniture before moving in. The model has an open kitchen and living room, a bed nook, a shower room, a hall with a wardrobe and a 6 m² balcony.

![The empty apartment seen from the entrance side](Korter%2032%20-%20overview.png)

## What's here

| Path | What it is |
|---|---|
| [`docs/`](docs/) | The 3D viewer web page. Open `docs/index.html` in a browser, or deploy it with Vercel (below). |
| [`vercel.json`](vercel.json), [`vercel-build.sh`](vercel-build.sh) | Vercel settings: publish `docs/` as the website. |
| [`Korter 32.sc`](Korter%2032.sc) | The source model in SolidCraft. Room sizes are named parameters, such as `W`, `Dl` and `Hc`. |
| [`Korter 32.glb`](Korter%2032.glb) | The same model as binary glTF, which most 3D viewers open. |
| [`dimensions.md`](dimensions.md) | Every size in the model: whether it was printed on the plan, scaled off it or assumed, plus what still needs measuring on site. |
| `Korter 32 - *.png` | Preview renders. |

## The viewer

The page in `docs/` loads three.js from jsDelivr. The model is embedded in `docs/model.js` as base64 so the page also works when opened straight from disk. It offers:

- a 3D overview, a top-down plan and an inside view
- a measuring tool: click two points to get the distance between them
- dark colours by default, with a Light / Dark switch that the browser remembers
- an oak herringbone floor, drawn in the browser by `docs/floor.js` (600 × 120 mm planks, spines parallel to the window wall)
- furniture: a 2-seater sofa and glass coffee table facing a standing desk with speakers, a Persian rug, a leather armchair, and in the bed nook a 180 cm bed with a nightstand and lamp. Sizes and positions are in [`dimensions.md`](dimensions.md#furniture-in-the-model). The rug's pattern is drawn by `docs/rug.js`. The page shows the lamp switched on.
- five plants placed by feng shui: a money tree, a rubber plant, a jade plant on the desk, basil in the kitchen and a pothos in the bathroom. The reasons are in [`dimensions.md`](dimensions.md#plants-and-feng-shui).

## Putting it online with Vercel

The repository is set up for Vercel, with no settings to change in the dashboard:

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Choose **Add New → Project**, then import `relm-pafer/kehra-32`. If it isn't listed, allow Vercel's GitHub app to see the repository.
3. Leave the settings as they are and choose **Deploy**. `vercel.json` sets the framework to "Other" and the output to `dist`.
4. Share the address Vercel gives you, such as `https://kehra-32.vercel.app`.

After that, every push to `main` updates the site, and pushes to other branches get their own preview addresses.

What the build does (`vercel-build.sh`):

- copies `docs/` to `dist/`
- turns the link-preview image `og.png` into a full URL on the production domain, which WhatsApp, Messenger and similar apps need to show the picture

Things to know:

- The page has `noindex`, so it stays out of search results and is reached only through the link. Delete that `<meta name="robots">` line in `docs/index.html` if you want it findable.
- To test the build locally in Git Bash, run `sh vercel-build.sh` and open `dist/index.html`.
- GitHub Pages also still works: serve the `main` branch, `/docs` folder.

## Updating the model

1. Change the parameters in `Korter 32.sc` in SolidCraft. Note the new value in `dimensions.md`. Furniture moves with `SofaX`, `SofaY`, `RugX`, `RugY`, `TableX`, `TableY`, `ChairX`, `ChairY`, `ChairA`, `DeskY`, `DeskH`, `BedX`, `BedY`, `NightX` and `NightY`. The sofa's width is `SofaW` and the bed's size `BedW` × `BedL`. The banana on the coffee table follows the table; `BananaX`, `BananaY` and `BananaA` move and turn it. `BdSlide` opens and closes the bathroom's pocket door (0 closed, 800 fully open). The two floor plants move with `MoneyX`, `MoneyY`, `RubberX` and `RubberY`; the jade plant on the desk follows `DeskY` and `DeskH`.
2. Export to glTF (`file.export`, format `glb`, `chord: 2`), replacing `Korter 32.glb`. The 2 mm chord tolerance keeps the file about 1.3 MB, about half of it the plants. The default is several times larger.
3. Rebuild `docs/model.js` from the new `.glb`. It is `window.KORTER32_GLB="<base64 of the .glb>";`.

The herringbone in `Korter 32.sc` is a decal (an image on the floor's top face). It shows in SolidCraft's viewport but not in its renders or the `.glb`. If the room size changes, update the floor plane size in `docs/index.html` too.

## Accuracy

Sizes printed on the sales plan are used as they are. The rest are read off the drawing and may be a few centimetres out. These are assumed until measured:

- the ceiling height (2.6 m)
- the window sill heights (the model shows both windows reaching the floor)
- whether there's a beam near the windows

The developer's floor-plan images are kept locally and are not in this repository.
