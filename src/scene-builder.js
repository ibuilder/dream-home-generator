// Converts building elements into named Three.js meshes (Z-up data to Y-up scene).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MATERIALS } from './materials.js';

const SIZE = { brick: 0.9, siding: 0.8, plank: 1.6, tile: 0.9, shingle: 1.2, seam: 1.0, noise: 1.5, stone: 1.6 };
const shade = (hex, k) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
function texture(kind, color) {
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d'); let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const fill = (k, x, y, w, h) => { g.fillStyle = shade(color, k); g.fillRect(x, y, w, h); };
  fill(1, 0, 0, n, n);
  if (kind === 'brick' || kind === 'shingle') {
    const rows = 8, cols = 4, h = n / rows, w = n / cols, gap = kind === 'brick' ? 3 : 1;
    fill(kind === 'brick' ? 1.45 : 0.6, 0, 0, n, n);
    for (let r = 0; r < rows; r++) for (let i = -1; i < cols; i++) { const k = 0.85 + ((r * 7 + ((i + cols) % cols) * 13) % 10) / 33; fill(k, i * w + (r % 2) * w / 2, r * h, w - gap, h - gap); }
  } else if (kind === 'siding') { for (let i = 0; i < 6; i++) { fill(0.72, 0, i * n / 6, n, 3); fill(0.93, 0, i * n / 6 + 3, n, 5); } }
  else if (kind === 'seam') { for (let i = 0; i < 2; i++) { fill(0.65, i * n / 2, 0, 4, n); fill(1.25, i * n / 2 + 4, 0, 4, n); } }
  else if (kind === 'plank') { for (let i = 0; i < 8; i++) { const y = i * n / 8; fill(0.88 + ((i * 5) % 8) / 32, 0, y, n, n / 8); fill(0.6, 0, y, n, 1.5); fill(0.6, (i * 97) % n, y, 1.5, n / 8); for (let k = 0; k < 5; k++) { g.globalAlpha = 0.12; fill(0.6, 0, y + rnd() * n / 8, n, 1); g.globalAlpha = 1; } } }
  else if (kind === 'tile') { for (let i = 0; i < 3; i++) { fill(0.75, 0, i * n / 3, n, 2.5); fill(0.75, i * n / 3, 0, 2.5, n); } }
  else if (kind === 'stone') { fill(0.7, 0, 0, n, n); for (let r = 0; r < 5; r++) for (let i = -1; i < 3; i++) fill(0.88 + ((r * 3 + ((i + 3) % 3) * 5) % 7) / 25, i * n / 3 + (r % 2) * n / 6 + 1, r * n / 5 + 1, n / 3 - 4, n / 5 - 4); }
  else for (let i = 0; i < 2600; i++) { g.globalAlpha = 0.25; fill(0.8 + rnd() * 0.4, rnd() * n, rnd() * n, 2, 2); }
  g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.name = kind;
  return t;
}
const cache = {};
export function material(k) {
  return cache[k] ??= (() => {
    const m = MATERIALS[k], o = m.opacity ?? 1;
    const mat = new THREE.MeshStandardMaterial({ name: m.name, color: m.tex ? 0xffffff : m.color, roughness: m.rough ?? 0.85, metalness: 0, transparent: o < 1, opacity: o, depthWrite: o === 1, emissive: m.emissive ?? 0 });
    if (m.tex) mat.map = texture(m.tex, m.color);
    mat.userData.scale = SIZE[m.tex] || 1; return mat;
  })();
}

const toScene = (x, y, z) => [x, z, -y];
function geometryFromFaces(faces) { // faces: [[points], outwardNormal?]
  const pos = [], nor = [], a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3();
  for (const [pts, out] of faces) {
    const p = pts.map((q) => new THREE.Vector3(...toScene(...q)));
    n.crossVectors(a.subVectors(p[1], p[0]), b.subVectors(p[2], p[0])).normalize();
    if (out && n.dot(new THREE.Vector3(...toScene(...out))) < 0) { p.reverse(); n.negate(); }
    for (let i = 1; i < p.length - 1; i++) for (const q of [p[0], p[i], p[i + 1]]) { pos.push(q.x, q.y, q.z); nor.push(n.x, n.y, n.z); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
}

// A box with rectangular holes, as clean outward faces only.
function boxGeometry(p, voids = [], axis = 'z') {
  const O = [p.x, p.y, p.z], S = [p.w, p.d, p.h], [A, B, C] = { x: [0, 2, 1], y: [1, 2, 0], z: [0, 1, 2] }[axis];
  const vs = voids.map((v) => { const o = [v.x, v.y, v.z], s = [v.w, v.d, v.h]; return [o[A], o[A] + s[A], o[B], o[B] + s[B]]; });
  const cuts = (i, j, k) => [...new Set([O[i], O[i] + S[i], ...vs.flatMap((v) => [v[j], v[k]])].map((n) => +n.toFixed(5)))].filter((n) => n >= O[i] - 1e-4 && n <= O[i] + S[i] + 1e-4).sort((a, b) => a - b);
  const as = cuts(A, 0, 1), bs = cuts(B, 2, 3), solid = (i, j) => { if (i < 0 || j < 0 || i >= as.length - 1 || j >= bs.length - 1) return false; const a = (as[i] + as[i + 1]) / 2, b = (bs[j] + bs[j + 1]) / 2; return !vs.some((v) => a > v[0] && a < v[1] && b > v[2] && b < v[3]); };
  const P = (a, b, c) => { const q = []; q[A] = a; q[B] = b; q[C] = c; return q; }, c0 = O[C], c1 = O[C] + S[C], faces = [];
  for (let i = 0; i < as.length - 1; i++) for (let j = 0; j < bs.length - 1; j++) {
    if (!solid(i, j)) continue; const [a0, a1, b0, b1] = [as[i], as[i + 1], bs[j], bs[j + 1]];
    faces.push([[P(a0, b0, c0), P(a1, b0, c0), P(a1, b1, c0), P(a0, b1, c0)], P(0, 0, -1)], [[P(a0, b0, c1), P(a1, b0, c1), P(a1, b1, c1), P(a0, b1, c1)], P(0, 0, 1)]);
    if (!solid(i - 1, j)) faces.push([[P(a0, b0, c0), P(a0, b1, c0), P(a0, b1, c1), P(a0, b0, c1)], P(-1, 0, 0)]);
    if (!solid(i + 1, j)) faces.push([[P(a1, b0, c0), P(a1, b1, c0), P(a1, b1, c1), P(a1, b0, c1)], P(1, 0, 0)]);
    if (!solid(i, j - 1)) faces.push([[P(a0, b0, c0), P(a1, b0, c0), P(a1, b0, c1), P(a0, b0, c1)], P(0, -1, 0)]);
    if (!solid(i, j + 1)) faces.push([[P(a0, b1, c0), P(a1, b1, c0), P(a1, b1, c1), P(a0, b1, c1)], P(0, 1, 0)]);
  }
  return geometryFromFaces(faces);
}
function partGeometry(p, e) {
  let g;
  if (p.s === 'box') g = boxGeometry(p, e.voids, e.axis);
  else if (p.s === 'mesh') g = geometryFromFaces(p.f.map((f) => [f.map((i) => p.v[i])]));
  else { g = new THREE.CylinderGeometry(p.r, p.r, p.h, 24).toNonIndexed(); g.translate(...toScene(p.x, p.y, p.z + p.h / 2)); g.deleteAttribute('uv'); }
  const P = g.attributes.position, N = g.attributes.normal, uv = new Float32Array(P.count * 2), k = material(p.m).userData.scale;
  for (let i = 0; i < P.count; i++) { // textures mapped in real-world size
    const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)), nz = Math.abs(N.getZ(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const [u, v] = ny > 0.75 && ny >= nx && ny >= nz ? [x, -z] : nx > nz ? [z, y] : [x, y];
    uv[2 * i] = u / k; uv[2 * i + 1] = v / k;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g;
}

export function buildScene(house) {
  const root = new THREE.Group(); root.name = 'Dream Home';
  const groups = house.levels.map((l) => { const g = new THREE.Group(); g.name = l.name; root.add(g); return g; });
  for (const e of house.els) {
    const by = {}; for (const p of e.parts) (by[p.m] ??= []).push(partGeometry(p, e));
    for (const k in by) {
      const mesh = new THREE.Mesh(by[k].length > 1 ? mergeGeometries(by[k]) : by[k][0], material(k));
      mesh.name = Object.keys(by).length > 1 ? `${e.name} (${MATERIALS[k].name})` : e.name;
      mesh.userData = { ifcClass: e.c, element: e.name }; mesh.castShadow = k !== 'glass' && k !== 'water'; mesh.receiveShadow = true;
      groups[e.garageRoof ? groups.length - 1 : e.st].add(mesh);
    }
  }
  return { root, groups };
}

export function buildGround(house) { // lawn with cut-outs for the house, garage and pool
  const s = new THREE.Shape([[-60, -60], [90, -60], [90, 90], [-60, 90]].map((p) => new THREE.Vector2(...p)));
  // the garage touches the house, so join their outlines into one hole
  const [h, ...rest] = house.holes, V = (pts) => new THREE.Path(pts.map((p) => new THREE.Vector2(...p)));
  const g = house.garW ? rest.shift() : null;
  const W = h[2], D = h[3];
  s.holes.push(V(!g ? [[0, 0], [W, 0], [W, D], [0, D]] : g[0] < 0 ? [[g[0], 0], [W, 0], [W, D], [0, D], [0, g[3]], [g[0], g[3]]] : [[0, 0], [W + g[2], 0], [W + g[2], g[3]], [W, g[3]], [W, D], [0, D]]));
  for (const r of rest) s.holes.push(V([[r[0], r[1]], [r[0] + r[2], r[1]], [r[0] + r[2], r[1] + r[3]], [r[0], r[1] + r[3]]]));
  const geo = new THREE.ShapeGeometry(s); geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x86a36a, roughness: 1, side: THREE.DoubleSide }));
  m.position.y = -0.15; m.receiveShadow = true; m.name = 'Lawn'; return m;
}
