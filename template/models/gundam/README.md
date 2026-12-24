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
| The 23 authored moves, the project-card grip | No — those clips are keyed to `CC_Base_*` bones |
| The CRT visor face, the chest crest | No — both are baked onto the robot's own geometry |
| Idle pose, jump and leap from its own clip | Only if the model has animations |

This model has no bones and no animations (a static 937k-triangle mesh), so it stands in one pose. For the full
performance use a rigged character — or re-author the moves for it with `tools/blender/ronie_anims.py` and bake a
visor sheet the way `models/ronie-visor.json` was made.
