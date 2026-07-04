# Omnitrix Archive

An interactive reference tool for Ben 10 aliens and how their designs and
powers changed across the four series: **Ben 10 (2005)**, **Alien Force**,
**Ultimate Alien** (including Ultimatrix ultimate forms), and **Omniverse**.

Built with React + Vite + Tailwind CSS v4 + Framer Motion. Fully static —
no backend.

## Run it

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # static build in dist/
```

## Features

- **Archive grid** — gallery of all 20 aliens, filterable by series and by
  power type, with fuzzy search (Fuse.js) across name, species, powers, and
  homeworld
- **Detail view** — click any card; tab between eras or hit **Compare All**
  for side-by-side era panels; power deltas are tagged GAINED / LOST / SAME
- **Timeline mode** — pick a specimen and scrub through its eras with the
  slider, arrows, or by clicking timeline nodes

## Data

All content lives in [`src/data/aliens.json`](src/data/aliens.json). Each
entry:

```jsonc
{
  "id": "heatblast",
  "name": "Heatblast",
  "species": "Pyronite",
  "homeworld": "Pyros",
  "powers": ["..."],
  "powerTypes": ["fire", "flight"],        // drives the power-type filter
  "firstAppearance": { "series": "...", "episode": "..." },
  "forms": {
    "original":      { "design_notes": "...", "powers_delta": ["..."], "image": null },
    "alienForce":    null,                  // null = no recorded form that era
    "ultimateAlien": null,
    "ultimateForm":  null,                  // only for Ultimatrix evolutions
    "omniverse":     { "..." : "..." }
  }
}
```

`powers_delta` entries use a prefix convention rendered as badges:
`+` gained, `−` lost/weakness, `≈` unchanged, no prefix = baseline log.

## Adding artwork

No images ship with the repo. Drop your own PNGs at:

```
/public/aliens/{id}/{era}.png
```

e.g. `/public/aliens/heatblast/original.png`. Missing images render a
labeled placeholder with the exact expected path. See
[`public/aliens/README.md`](public/aliens/README.md).

## Deploy

Static Vite build — deploys to Vercel with zero config (`vercel`), or serve
`dist/` from any static host.
