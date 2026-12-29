# Dream Home Generator

Design a home in eight steps, see it in 3D and 2D as you go, track the budget, then finalize to issue a preliminary drawing set.

## Run it

Open `index.html` in a browser. No server, build step or internet connection is needed.

## Steps

1. **Home**: size, style, stories, bedrooms, bathrooms
2. **Amenities**: basement, extra rooms, patio, deck, pool, garage, smart home, each with its cost
3. **Layout**: Classic, Open plan or Main-floor suite, plus house shape and left/right flip. Drag walls on the 2D plan to resize rooms
4. **Site**: optional lot size, setbacks and coverage limit, with a check of the placed house
5. **Facade**: ready-made looks, siding and color, second front material, roof, dormers, trim, windows, shutters, front door, porches
6. **Interior**: finish level, flooring, countertops, electrical, water heater, HVAC
7. **Budget**: target, stage totals, ways to cut, editable unit rates
8. **Finalize**: locks the design and issues the drawings and exports

## File structure

```
dream-home-generator/
├── index.html               Page and form
├── css/                     Bootstrap 5.3 and app styles
├── js/app.js                Built bundle (do not edit; made from src/)
├── src/
│   ├── main.js              Steps, views, finalize and exports
│   ├── house-builder.js     Form answers to layout, walls, fixtures, foundations
│   ├── budget.js            Quantity takeoff, unit rates, amenity costs
│   ├── drawings.js          Plans, elevations, section, schedules, sheet set
│   ├── pen.js               Drawing list to SVG and PDF
│   ├── scene-builder.js     Three.js meshes
│   ├── viewer.js            3D, plan and walkthrough cameras
│   ├── tools.js             Measure and note tools
│   ├── ifc-exporter.js      IFC4 (.ifc) and ifcJSON writers
│   ├── ifc-schema.js        IFC4 attribute order
│   └── materials.js         Finishes, colours and textures
├── LICENSE                  MIT
├── package.json
└── README.md
```

To change the code, edit `src/`, then run `npm install` once and `npm run build`.

## Moving walls

Walls between rooms and the hall can move in one-inch steps. Rooms keep a minimum width, the stair does not move, and the hall moves on every level together because the stair and bearing walls line up. Living area stays fixed.

## Lot check

The lot is drawn as a rectangle from the numbers entered. It is not a survey, and it does not know local zoning rules.

## Budget basis

Quantities come from the model. Unit rates are planning allowances in `src/budget.js`, written for this app and not taken from a cost database. They are tuned so an average home lands near NAHB's 2024 Cost of Construction Survey average ($428,215), plus an assumed 8% to reach 2026. Builder overhead and profit (18%), contingency (10%), local cost and every rate can be changed in the app. Land, financing and sales tax are excluded.

## Drawing set (24 x 36 PDF)

Cover, site plan, foundation, floor and roof framing layouts, floor plans, roof plan, four elevations, building section, door/window/finish schedules, electrical plans, plumbing and mechanical plans.

**These are preliminary and marked not for construction.** Structural sizes, loads, soils, energy, code compliance and MEP design are not calculated. A licensed architect or engineer must complete, check and seal them before permit or building.

## Other exports

| File | Use |
|---|---|
| `dream-home.ifc` | IFC4 for BIM tools, or Blender with the Bonsai add-on |
| `dream-home.glb` | Blender: File > Import > glTF 2.0 |
| `dream-home.ifc.json` | The same IFC data as JSON (draft ifcJSON format), for your own code |
| `dream-home-budget.csv` | Line items for a spreadsheet |

## License

MIT. See `LICENSE`.
