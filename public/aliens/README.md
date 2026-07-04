# Alien artwork

Drop image assets here using this naming convention:

```
/public/aliens/{id}/{era}.png
```

- `{id}` — the alien's `id` from `src/data/aliens.json` (e.g. `heatblast`, `fourarms`, `echoecho`)
- `{era}` — one of: `original`, `alienForce`, `ultimateAlien`, `ultimateForm`, `omniverse`

Example: `/public/aliens/heatblast/original.png`

The UI automatically picks up any file that exists; missing files render a
labeled "NO VISUAL RECORD" placeholder showing the exact path to add.
Square-ish images look best (they render in 1:1 slots, object-contain).
