# The Gundam

`assistant.model.src` in `ronie.config.js` points at `gundam.glb` in this folder: a Gundam-style mecha built from
primitives, rigged (21 bones: hip → spine → chest → neck → head, arms, legs, eyes) with one looping idle clip. It is
ours, released **CC0**, so it ships with the template and needs no download.

```
node tools/gundam/make-gundam.mjs     # rebuild gundam.glb after editing the numbers in that script
```

The script is plain three.js geometry — boxes and cylinders per armour piece, colours at the top, the skeleton and the
idle clip at the bottom. Tweak it to make him taller, wider, a different colour scheme, or to add parts.

## What the template gives it

| Feature | On this model |
|---|---|
| Head tracking, breathing | Yes — the rig has head, neck, spine and hip bones |
| Its own idle clip looping | Yes — one 6 s clip, breathing and sway |
| The 23 authored moves, the project-card grip, the jump and the leap | No — those are moments of the robot's own clip, keyed to `CC_Base_*` bones |
| The CRT visor face, the chest crest | No — both are baked onto the robot's own geometry; his eyes glow instead |

To get the moves too, author them for this rig with `tools/blender/ronie_anims.py` (poses are tables of angles per
bone) and shrink them with `tools/squeeze-anims.py`.

## Swapping in a real Gundam

Any rigged glTF/GLB works: put the file here and change `src`. Sketchfab's **Download 3D Model → glTF** gives a folder
to unzip, so the path ends up as `models/gundam/scene.gltf`.

**"Gundam Re make" by [limbusnl](https://sketchfab.com/limbusnl) can't be used as-is**: the author has downloads
switched off and set no licence, so the file isn't here and can't be redistributed — ask them for it, and for
permission, before publishing. It is also a static mesh (no bones, 937k triangles), so he would stand in one pose.
Don't scrape it out of the Sketchfab viewer.

These have downloads switched on and a **CC BY** licence, and are rigged with their own animations:

| Model | Author | Clips | Triangles |
|---|---|---|---|
| [ガンダム（THE ORIGIN版）/ Gundam](https://sketchfab.com/3d-models/the-origingundamthe-origin-ver-b1fbcc97214a431bbc024f7bc929c41a) | みそ太郎 | 6 | 5k |
| [エールストライク / GAT-X105 Aile Strike](https://sketchfab.com/3d-models/gat-x105-aile-strike-d892fe164e60472992115bce385c68c4) | みそ太郎 | 6 | 2k |
| [RX-79[G] Gundam Ground Type](https://sketchfab.com/3d-models/rx-79g-gundam-ground-type-9388c47e10a947fba12d6a9412a28734) | Ryanwill679/TrashCG | 4 | 25k |

Downloading needs your own Sketchfab account (the download API refuses anonymous requests), and check
`animationCount` in the model's API JSON first — a model with 0 animations stands still. Then update `credit`,
`creditUrl`, `author`, `authorUrl`, `license: 'CC BY 4.0'` and `licenseUrl` in `ronie.config.js`, and delete
`gundam.glb` and `tools/gundam/` if you don't want them.
