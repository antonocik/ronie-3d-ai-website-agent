# Gundam Re make — the character file goes here

`assistant.model.src` in `ronie.config.js` points at `models/gundam/scene.gltf`. Put the model here and it becomes
the character; until then the page quietly falls back to the bundled robot (`assistant.model.fallbackSrc`).

## Getting the file

The model is [Gundam Re make](https://sketchfab.com/3d-models/gundam-re-make-3ffe6269878945b5b8c91f87bd2f04c2) by
[limbusnl](https://sketchfab.com/limbusnl) on Sketchfab.

**It can't be downloaded from Sketchfab** — the author has downloads switched off, and no licence is set on the
model (no licence means all rights reserved). Ask the author for the file and for permission to use it on your site
before publishing. Don't scrape it out of the Sketchfab viewer.

If the author sends it — or you pick a Gundam that is downloadable — use Sketchfab's **Download 3D Model → glTF**
and unzip the result here, so this folder holds:

```
models/gundam/
├─ scene.gltf
├─ scene.bin
└─ textures/
```

A single `.glb` works too — set `src: 'models/gundam/whatever.glb'`.

## What you get

The rig-specific extras are built for the included robot and are skipped when they don't apply:

| Feature | On this model |
|---|---|
| Head tracking, breathing | Only if the rig has head / neck / spine bones |
| Its own animation clip looping as the idle | Only if the model has animations |
| The 23 authored moves, the project-card grip, the jump and the leap | No — those are moments of the robot's own clip |
| The CRT visor face, the chest crest | No — both are baked onto the robot's own geometry |

This model has no bones and no animations (a static 937k-triangle mesh), so it stands in one pose and the agent talks
over a still figure. For the full performance use a rigged character — or re-author the moves for it with
`tools/blender/ronie_anims.py` and bake a visor sheet the way `models/ronie-visor.json` was made.

## Downloadable Gundams instead

These are on Sketchfab with downloads switched on and a **CC BY** licence, and they are rigged with their own
animations — so the idle loops and the credit is legal. Downloading needs your own Sketchfab account (the download
API refuses anonymous requests):

| Model | Author | Clips | Triangles |
|---|---|---|---|
| [ガンダム（THE ORIGIN版）/ Gundam](https://sketchfab.com/3d-models/the-origingundamthe-origin-ver-b1fbcc97214a431bbc024f7bc929c41a) | みそ太郎 | 6 | 5k |
| [エールストライク / GAT-X105 Aile Strike](https://sketchfab.com/3d-models/gat-x105-aile-strike-d892fe164e60472992115bce385c68c4) | みそ太郎 | 6 | 2k |
| [RX-79[G] Gundam Ground Type](https://sketchfab.com/3d-models/rx-79g-gundam-ground-type-9388c47e10a947fba12d6a9412a28734) | Ryanwill679/TrashCG | 4 | 25k |

Check `animationCount` in the model's API JSON before committing to one — a model with 0 animations behaves like
Gundam Re make above. Then update `credit`, `creditUrl`, `author`, `authorUrl`, `license: 'CC BY 4.0'` and
`licenseUrl` in `ronie.config.js`.
