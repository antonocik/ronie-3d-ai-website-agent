// Builds models/gundam/gundam.glb — a Gundam-style mecha from primitives, rigged and animated, so the template has a
// character to ship with that is ours (CC0) and needs no download. Edit the numbers below, then:
//   npm i --no-save three@0.160.0 && node tools/gundam/make-gundam.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// the exporter turns its binary chunk into a Blob and reads it back with FileReader (a browser API)
if (typeof FileReader === 'undefined') {
  globalThis.FileReader = class {
    readAsArrayBuffer(blob) { blob.arrayBuffer().then((b) => { this.result = b; this.onloadend?.(); }); }
  };
}

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'models/gundam/gundam.glb');

const mat = (color, metalness, roughness, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
const M = {
  white: mat(0xeef1f4, 0.22, 0.3),
  blue: mat(0x1d3f8f, 0.4, 0.35),
  red: mat(0xb3232c, 0.4, 0.35),
  yellow: mat(0xe8b90c, 0.45, 0.3),
  dark: mat(0x2a2f36, 0.75, 0.4),
  eye: mat(0x9dffbe, 0, 0.25, { emissive: 0x8dffb0, emissiveIntensity: 2.5 }),
};

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (r, h, seg = 16) => new THREE.CylinderGeometry(r, r, h, seg);

// a rigid armour piece riding on a bone
function piece(bone, geo, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, name = '') {
  const m = new THREE.Mesh(geo, material);
  m.name = name;
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  bone.add(m);
  return m;
}

// ---- skeleton: +z is where he looks, so his left is +x ----
const bone = (name, x = 0, y = 0, z = 0, parent = null) => {
  const b = new THREE.Bone();
  b.name = name;
  b.position.set(x, y, z);
  if (parent) parent.add(b);
  return b;
};

const hip = bone('hip', 0, 1.02, 0);
const spine = bone('spine', 0, 0.10, 0, hip);
const chest = bone('chest', 0, 0.16, 0, spine);
const neck = bone('neck', 0, 0.24, 0, chest);
const head = bone('head', 0, 0.06, 0, neck);
const eyeL = bone('L_Eye', 0.045, 0.03, 0.12, head);
const eyeR = bone('R_Eye', -0.045, 0.03, 0.12, head);

const arm = (side) => {
  const s = side === 'l' ? 1 : -1;
  const shoulder = bone(`shoulder_${side}`, 0.27 * s, 0.14, 0, chest);
  const upper = bone(`upperArm_${side}`, 0.06 * s, -0.02, 0, shoulder);
  const fore = bone(`forearm_${side}`, 0, -0.24, 0, upper);
  const hand = bone(`hand_${side}`, 0, -0.24, 0, fore);
  return { s, shoulder, upper, fore, hand };
};
const leg = (side) => {
  const s = side === 'l' ? 1 : -1;
  const thigh = bone(`thigh_${side}`, 0.12 * s, -0.06, 0, hip);
  const shin = bone(`shin_${side}`, 0, -0.42, 0, thigh);
  const foot = bone(`foot_${side}`, 0, -0.44, 0, shin);
  return { s, thigh, shin, foot };
};
const L = arm('l'), R = arm('r'), LL = leg('l'), RL = leg('r');

// ---- hips ----
piece(hip, box(0.34, 0.16, 0.24), M.white, 0, 0, 0, 0, 0, 0, 'pelvis');
piece(hip, box(0.10, 0.17, 0.03), M.red, 0.09, -0.12, 0.11, -0.12);
piece(hip, box(0.10, 0.17, 0.03), M.red, -0.09, -0.12, 0.11, -0.12);
piece(hip, box(0.06, 0.17, 0.20), M.white, 0.18, -0.10, 0);
piece(hip, box(0.06, 0.17, 0.20), M.white, -0.18, -0.10, 0);
piece(hip, box(0.28, 0.14, 0.04), M.white, 0, -0.10, -0.12);
piece(spine, box(0.24, 0.10, 0.18), M.dark, 0, 0, 0);
piece(spine, box(0.30, 0.12, 0.22), M.white, 0, 0.06, 0);

// ---- torso ----
piece(chest, box(0.44, 0.30, 0.26), M.white, 0, 0.02, 0, 0, 0, 0, 'torso');
piece(chest, box(0.18, 0.16, 0.05), M.blue, 0, 0.04, 0.14, 0, 0, 0, 'cockpit');
piece(chest, box(0.05, 0.10, 0.03), M.yellow, 0.16, 0.10, 0.13);
piece(chest, box(0.05, 0.10, 0.03), M.yellow, -0.16, 0.10, 0.13);
piece(chest, box(0.30, 0.22, 0.10), M.blue, 0, 0.04, -0.17, 0, 0, 0, 'backpack');
piece(chest, cyl(0.035, 0.08), M.dark, 0.10, 0.00, -0.24, Math.PI / 2);
piece(chest, cyl(0.035, 0.08), M.dark, -0.10, 0.00, -0.24, Math.PI / 2);
piece(neck, cyl(0.05, 0.10), M.dark, 0, 0.02, 0);

// ---- head: helmet, face mask, eyes, V-fin, chin, ears ----
piece(head, box(0.22, 0.22, 0.24), M.white, 0, 0.10, 0, 0, 0, 0, 'helmet');
piece(head, box(0.16, 0.11, 0.03), M.dark, 0, 0.05, 0.12);
piece(head, box(0.055, 0.028, 0.02), M.eye, 0.045, 0.03, 0.125, 0, 0, 0, 'eyeL');
piece(head, box(0.055, 0.028, 0.02), M.eye, -0.045, 0.03, 0.125, 0, 0, 0, 'eyeR');
piece(head, box(0.10, 0.04, 0.04), M.red, 0, 0.00, 0.11);
piece(head, box(0.035, 0.05, 0.10), M.yellow, 0, 0.215, 0.05);
piece(head, box(0.17, 0.022, 0.022), M.red, 0.105, 0.225, 0.06, 0, -0.35, 0.42);
piece(head, box(0.17, 0.022, 0.022), M.red, -0.105, 0.225, 0.06, 0, 0.35, -0.42);
piece(head, cyl(0.045, 0.04), M.white, 0.122, 0.10, 0, 0, 0, Math.PI / 2);
piece(head, cyl(0.045, 0.04), M.white, -0.122, 0.10, 0, 0, 0, Math.PI / 2);

// ---- arms ----
for (const { s, shoulder, upper, fore, hand } of [L, R]) {
  piece(shoulder, box(0.18, 0.16, 0.22), M.white, 0.02 * s, 0, 0);
  piece(shoulder, box(0.19, 0.045, 0.23), M.blue, 0.02 * s, 0.075, 0);
  piece(upper, cyl(0.055, 0.22), M.dark, 0, -0.11, 0);
  piece(upper, box(0.12, 0.18, 0.13), M.white, 0, -0.10, 0);
  piece(fore, box(0.13, 0.24, 0.15), M.white, 0, -0.10, 0);
  piece(fore, box(0.10, 0.04, 0.12), M.blue, 0, -0.215, 0);
  piece(hand, box(0.08, 0.10, 0.09), M.dark, 0, -0.05, 0);
}

// ---- legs ----
for (const { thigh, shin, foot } of [LL, RL]) {
  piece(thigh, box(0.15, 0.34, 0.17), M.white, 0, -0.19, 0);
  piece(thigh, cyl(0.06, 0.06), M.dark, 0, -0.40, 0, 0, 0, Math.PI / 2);
  piece(shin, box(0.16, 0.36, 0.18), M.white, 0, -0.17, 0);
  piece(shin, box(0.10, 0.06, 0.04), M.yellow, 0, 0.02, 0.09);
  piece(shin, box(0.14, 0.06, 0.16), M.blue, 0, -0.37, 0);
  piece(foot, box(0.15, 0.10, 0.26), M.red, 0, -0.05, 0.04);
}

// ---- shield on the left forearm ----
piece(L.fore, box(0.30, 0.42, 0.05), M.white, 0.17, -0.06, 0.01, 0, 0, 0.06, 'shield');
piece(L.fore, box(0.30, 0.10, 0.055), M.red, 0.17, 0.14, 0.01, 0, 0, 0.06);
piece(L.fore, box(0.09, 0.09, 0.06), M.yellow, 0.17, 0.02, 0.01, 0, 0, 0.06);

// ---- one skinned mesh carries the skeleton (its own box is the pelvis) so every bone imports as a bone ----
const geo = new THREE.BoxGeometry(0.34, 0.16, 0.24);
const n = geo.attributes.position.count;
geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Array(n * 4).fill(0), 4));
geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(Array.from({ length: n }, () => [1, 0, 0, 0]).flat(), 4));
const body = new THREE.SkinnedMesh(geo, M.white);
body.name = 'gundam';
body.castShadow = true;
body.add(hip);
const gundam = new THREE.Group();
gundam.name = 'gundam';
gundam.add(body);
gundam.updateMatrixWorld(true);
const bones = [hip, spine, chest, neck, head, eyeL, eyeR];
for (const { shoulder, upper, fore, hand } of [L, R]) bones.push(shoulder, upper, fore, hand);
for (const { thigh, shin, foot } of [LL, RL]) bones.push(thigh, shin, foot);
body.bind(new THREE.Skeleton(bones));

// ---- idle: a slow breath and sway, first frame = last frame so it loops ----
const T = [0, 1.5, 3, 4.5, 6];
const q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z)).toArray();
const clip = new THREE.AnimationClip('idle', 6, [
  new THREE.VectorKeyframeTrack('hip.position', T, T.flatMap((t) => [0, 1.02 + Math.sin(t / 6 * Math.PI * 2) * 0.012, 0])),
  new THREE.QuaternionKeyframeTrack('spine.quaternion', T, T.flatMap((t) => q(0.01 * Math.sin(t / 6 * Math.PI * 2), 0, 0))),
  new THREE.QuaternionKeyframeTrack('chest.quaternion', T, T.flatMap((t) => q(0.018 * Math.sin(t / 6 * Math.PI * 2), 0.012 * Math.sin(t / 3), 0))),
  new THREE.QuaternionKeyframeTrack('head.quaternion', T, T.flatMap((t) => q(0.02 * Math.sin(t / 3), 0.05 * Math.sin(t / 6 * Math.PI * 2), 0))),
  new THREE.QuaternionKeyframeTrack('upperArm_l.quaternion', T, T.flatMap((t) => q(0, 0, 0.03 * Math.sin(t / 6 * Math.PI * 2)))),
  new THREE.QuaternionKeyframeTrack('upperArm_r.quaternion', T, T.flatMap((t) => q(0, 0, -0.03 * Math.sin(t / 6 * Math.PI * 2)))),
]);

new GLTFExporter().parse(gundam, (glb) => {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(glb));
  console.log(`wrote ${path.relative(root, out)} (${(glb.byteLength / 1024).toFixed(1)} kB)`);
}, (err) => { console.error('export failed', err); process.exitCode = 1; }, { binary: true, animations: [clip] });
