// 2D drawings cut from the model: plans, elevations, section, schedules, and the full sheet set.
import { Pen } from './pen.js';
import { MATERIALS } from './materials.js';
export const ftin = (m) => { const i = Math.round(m / 0.0254); return `${Math.floor(i / 12)}'-${i % 12}"`; };
const sf = (m2) => `${Math.round(m2 * 10.7639)} SF`, FT = 3.28084;
const box2 = (e) => e.box, crosses = (e, z) => e.box && e.box.z <= z && e.box.z + e.box.h >= z;

// Marks used on plans and in schedules
export function marks(h) {
  if (h.marks) return h.marks; const win = [], doors = [], keys = {}; let n = {};
  for (const e of h.els) for (const v of e.voids) {
    const w = e.axis === 'x' ? v.w : v.d;
    if (v.kind === 'window' || v.kind === 'bay') { const k = `${v.kind}|${w.toFixed(2)}|${v.h.toFixed(2)}`; let t = keys[k]; if (!t) win.push(t = keys[k] = { mark: 'W' + (win.length + 1), w, h: v.h, n: 0, type: v.kind === 'bay' ? 'Bay' : h.spec.windows, sill: v.z - h.levels[e.st].z }); t.n++; v.mark = t.mark; }
    else if (v.kind && v.kind !== 'opening') { const L = e.st - h.groundLevel + 1, p = L < 1 ? 'B' : L; n[p] = (n[p] || 0) + 1; v.mark = `${p}${String(n[p]).padStart(2, '0')}`; doors.push({ mark: v.mark, name: v.fill.name.replace(/ door$/i, ''), level: h.levels[e.st].name, w, h: v.h, type: { int: 'Interior swing', entry: 'Entry, insulated', slider: 'Sliding glass', garage: 'Overhead sectional' }[v.kind] }); }
  }
  return h.marks = { win, doors };
}

// --- plan ---
// V maps metres to output units: s scale, ox/oy origin; output y runs down the page
export function plan(p, V, h, st, o = {}) {
  marks(h); const { s, ox, oy } = V, X = (x) => ox + x * s, Y = (y) => oy - y * s, t = o.t ?? 0.09, layer = o.layer || 'arch', arch = layer === 'arch';
  const z0 = h.levels[st].z, cut = z0 + 1.2, ground = st === h.groundLevel, ink = arch ? '#111' : '#9a9a9a', thin = arch ? '#666' : '#c4c4c4';
  const R = (b, q) => p.rect(X(b.x), Y(b.y + b.d), b.w * s, b.d * s, q), L = (x1, y1, x2, y2, q) => p.line(X(x1), Y(y1), X(x2), Y(y2), q), T = (x, y, str, q) => p.text(X(x), Y(y) + t * 0.45, str, { h: t, ...q });
  const parts = (e, q, zmax = 1.6) => { for (const b of e.parts) { if (b.s === 'mesh' || b.z > z0 + zmax) continue; b.s === 'cyl' ? p.circ(X(b.x), Y(b.y), b.r * s, q) : R(b, q); } };
  if (ground && arch && !o.simple) for (const e of h.els) { if (['Patio', 'Front porch', 'Rear porch'].includes(e.name) || (!o.sheet && ['Driveway', 'Front walk'].includes(e.name))) parts(e, { w: 0.006, s: thin }); if (e.name === 'Deck') { const b = e.parts[0]; R({ x: b.x, y: h.D, w: b.w, d: 3.6 }, { w: 0.006, s: thin }); } if (/^(Rear p|P)orch column|^Patio (table|chairs)/.test(e.name)) parts(e, { w: 0.006, s: ink }); }
  if (ground && arch && !o.simple) for (const [x, y, w, d] of h.canopies) p.rect(X(x), Y(y + d), w * s, d * s, { w: 0.006, s: '#888', d: [0.12, 0.08] });
  if (o.color) for (const r of h.spaces) if (r.st === st) R({ x: r.x0, y: r.y0, w: r.x1 - r.x0, d: r.y1 - r.y0 }, { w: 0, f: { bath: '#dbe9ec', half: '#dbe9ec', utility: '#e4e4e0', garage: '#ecebe7', hall: '#f3ede2', stair: '#f3ede2', entry: '#f3ede2', bed: '#e3e8d8', primary: '#d8e2c8', kitchen: '#f3dfc2', dining: '#f6e8d2', living: '#f6e8d2' }[r.type] || '#e8e1ee' });
  // fixtures and furniture
  if (!o.simple) for (const e of h.els) if (e.st === st && e.parts[0].y < h.D + 0.1 && !/^Patio/.test(e.name)) {
    if (['IfcSanitaryTerminal', 'IfcElectricAppliance', 'IfcBoiler', 'IfcUnitaryEquipment'].includes(e.c)) parts(e, { w: 0.008, s: arch ? '#333' : thin });
    else if (e.c === 'IfcFurniture' && (arch || /cabinet|island|countertop/.test(e.name)) && !/wall cabinets/.test(e.name)) parts(e, { w: 0.005, s: thin });
  }
  // stairs
  const flight = (e, word) => { for (const b of e.parts) R(b, { w: 0.007, s: ink }); const a = e.parts[0], n = (e.parts.length - 1) / 2, c = word === 'UP' ? a : e.parts[2 * n]; const x = c.x + c.w / 2, y1 = c.y, y2 = c.y + n * c.d * 0.8; L(x, y1 + 0.1, x, y2, { w: 0.008, s: ink }); p.poly([[X(x - 0.08), Y(y2 - 0.15)], [X(x), Y(y2)], [X(x + 0.08), Y(y2 - 0.15)]], { w: 0.008, s: ink }); if (!o.simple) T(x, y1 - 0.2, word, { s: ink }); };
  const own = h.els.find((e) => e.c === 'IfcStair' && e.st === st), below = h.els.find((e) => e.c === 'IfcStair' && e.st === st - 1);
  if (own) { flight(own, 'UP'); if (below && !o.simple) { const c = below.parts[below.parts.length - 1]; T(c.x + c.w / 2, c.y - 0.2, 'DN', { s: ink }); } } else if (below) flight(below, 'DN');
  // walls, broken at openings
  for (const e of h.els) {
    if (e.c !== 'IfcWall' || e.st !== st || e.foundation || !crosses(e, cut)) continue; if (layer === 'frame' && e.name.startsWith('Garage')) continue;
    const b = box2(e), ax = e.axis === 'x', a0 = ax ? b.x : b.y, a1 = a0 + (ax ? b.w : b.d), seg = (u, v) => ax ? { x: u, y: b.y, w: v - u, d: b.d } : { x: b.x, y: u, w: b.w, d: v - u };
    const vs = e.voids.map((v) => [ax ? v.x : v.y, ax ? v.x + v.w : v.y + v.d, v]).sort((m, n) => m[0] - n[0]); let u = a0;
    for (const v of [...vs, [a1, a1]]) { if (v[0] - u > 1e-3) R(seg(u, v[0]), { w: 0.004, s: arch ? '#111' : '#b5b5b5', f: arch ? '#2b2b2b' : '#c9c9c9' }); u = v[1]; }
    for (const [u0, u1, v] of vs) {
      const g = seg(u0, u1), mid = ax ? g.y + g.d / 2 : g.x + g.w / 2, along = (off, q) => ax ? L(u0, mid + off, u1, mid + off, q) : L(mid + off, u0, mid + off, u1, q), half = (ax ? g.d : g.w) / 2, c = (u0 + u1) / 2;
      const tag = (off, r, square) => { if (o.simple || !arch || !v.mark) return; const [x, y] = ax ? [c, mid + off] : [mid + off, c]; square ? p.poly([0, 1, 2, 3, 4, 5].map((i) => [X(x) + r * Math.cos(i * Math.PI / 3), Y(y) + r * Math.sin(i * Math.PI / 3)]), { close: true, w: 0.007, f: '#fff' }) : p.circ(X(x), Y(y), r, { w: 0.007, f: '#fff' }); p.text(X(x), Y(y) + t * 0.33, v.mark, { h: t * 0.72 }); };
      if (v.kind === 'window' || v.kind === 'bay') { R(g, { w: 0.007, s: ink, f: '#fff' }); along(0, { w: 0.007, s: ink }); if (v.kind === 'bay') { const k = e.outer * 0.5; ax ? p.poly([[X(u0), Y(mid)], [X(u0), Y(mid + k)], [X(u1), Y(mid + k)], [X(u1), Y(mid)]], { w: 0.01, s: ink }) : 0; } tag((e.outer || 1) * (half + 0.3 + (v.kind === 'bay' ? 0.45 : 0)), t * 1.25, true); }
      else if (v.kind === 'opening') { along(half, { w: 0.005, s: thin, d: [0.05, 0.04] }); along(-half, { w: 0.005, s: thin, d: [0.05, 0.04] }); }
      else if (v.kind === 'slider') { R(g, { w: 0.007, s: ink, f: '#fff' }); ax ? (L(u0, mid + 0.04, c + 0.05, mid + 0.04, { w: 0.012, s: ink }), L(c - 0.05, mid - 0.04, u1, mid - 0.04, { w: 0.012, s: ink })) : 0; tag(-(half + 0.35), t * 1.15); }
      else if (v.kind === 'garage') { along(half, { w: 0.007, s: ink, d: [0.08, 0.05] }); along(-half, { w: 0.007, s: ink, d: [0.08, 0.05] }); tag(half + 0.45, t * 1.15); }
      else { // swing door: leaf and quarter arc
        const hi = v.hinge === 'hi', P = hi ? u1 : u0, w = u1 - u0, dir = hi ? -1 : 1, base = mid + v.side * half, arc = [];
        for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2, du = P + dir * w * Math.cos(a), dv = base + v.side * w * Math.sin(a); arc.push(ax ? [X(du), Y(dv)] : [X(dv), Y(du)]); }
        p.poly(arc, { w: 0.005, s: thin }); ax ? L(P, base, P, base + v.side * w, { w: 0.014, s: ink }) : L(base, P, base + v.side * w, P, { w: 0.014, s: ink }); tag(v.side * (half + 0.42), t * 1.15);
      }
    }
  }
  for (const e of h.els) if (e.c === 'IfcRailing' && e.st === st) R(e.parts[0], { w: 0.007, s: ink });
  // room names
  if (!o.simple) for (const r of h.spaces) {
    if (r.st !== st) continue; const w = (r.x1 - r.x0) * s, cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2, name = arch ? r.name.replace(/^(Level \d|Basement) Hall/, 'Hall').toUpperCase() : r.name.replace(/^(Level \d|Basement) Hall/, 'Hall');
    if (!arch && (layer === 'fnd' || layer === 'frame')) continue; if (r.type === 'stair') continue;
    const max = Math.max(4, Math.floor(w / (t * 0.98))), rows = []; for (const wd of name.split(' ')) { const last = rows[rows.length - 1]; last && (last + ' ' + wd).length <= max ? rows[rows.length - 1] = last + ' ' + wd : rows.push(wd); }
    const hall = r.type === 'hall', extra = arch && !hall ? [`${ftin(r.x1 - r.x0)} x ${ftin(r.y1 - r.y0)}`, sf(r.area)] : [], n = rows.length + extra.length, y0 = Y(cy) - (n - 1) * t * 0.85 + t * 0.4 + (arch ? 0 : t * 5);
    [...rows, ...extra].forEach((str, i) => { const k = i < rows.length, hh = t * (k ? 1 : 0.78); if (arch) p.rect(X(cx) - str.length * hh * 0.5, y0 + i * t * 1.7 - hh * 1.15, str.length * hh, hh * 1.5, { w: 0, f: o.color ? '#ffffffcc' : '#fff' }); p.text(X(cx), y0 + i * t * 1.7, str, { h: hh, b: arch && k, s: arch ? '#111' : '#888' }); });
  }
  if (o.dims) planDims(p, { X, Y, L, t }, h, st);
}
function chain(p, C, vals, at, axis, from) { // dimension string in model units
  const { X, Y, t } = C; vals = [...new Set(vals.map((v) => +v.toFixed(3)))].sort((a, b) => a - b); if (vals.length < 2) return; const q = { w: 0.006, s: '#333' };
  const pt = (u) => axis === 'x' ? [X(u), Y(at)] : [X(at), Y(u)], a = pt(vals[0]), b = pt(vals[vals.length - 1]); p.poly([a, b], q);
  vals.forEach((u, i) => { const [x, y] = pt(u), k = t * 0.45; p.line(x - k, y + k, x + k, y - k, { w: 0.013 }); if (from !== undefined) { const f = axis === 'x' ? [x, Y(from)] : [X(from), y], g = Math.sign(axis === 'x' ? y - f[1] : x - f[0]); axis === 'x' ? p.line(x, f[1] + g * t, x, y + g * k, { w: 0.004, s: '#777' }) : p.line(f[0] + g * t, y, x + g * k, y, { w: 0.004, s: '#777' }); }
    if (i) { const w = vals[i - 1], c = pt((u + w) / 2), str = ftin(u - w), len = Math.hypot(pt(u)[0] - pt(w)[0], pt(u)[1] - pt(w)[1]), hh = Math.min(t, len / (str.length * 0.72)); if (hh < t * 0.45) return; axis === 'x' ? p.text(c[0], c[1] - t * 0.45, str, { h: hh }) : p.text(c[0] - t * 0.45, c[1], str, { h: hh, r: -90 }); } });
}
function planDims(p, C, h, st) {
  const ground = st === h.groundLevel, rows = h.spaces.filter((r) => r.st === st && !['hall', 'garage'].includes(r.type)), cx = (front) => { const r = rows.filter((q) => (q.y0 < h.hall[1]) === front).sort((a, b) => a.x0 - b.x0); return [0, ...r.slice(1).map((q, i) => (q.x0 + r[i].x1) / 2), h.W]; };
  const open = (y) => { const w = h.els.find((e) => e.c === 'IfcWall' && e.st === st && e.axis === 'x' && !e.foundation && e.box && Math.abs(e.box.y - y) < 0.01 && e.box.w > h.W - 0.1); return [0, ...w.voids.map((v) => v.x + v.w / 2), h.W]; };
  const f = ground ? -h.porch - 0.7 : -0.9, gx = ground ? h.x0 : 0, gX = ground ? h.x1 : h.W, step = Math.max(0.55, C.t * 2.3 / Math.abs(C.X(1) - C.X(0)));
  if (st >= h.groundLevel) { chain(p, C, open(0), f, 'x', 0); chain(p, C, open(h.D - 0.2), h.D + 0.8, 'x', h.D); }
  chain(p, C, cx(true), f - step, 'x', 0); chain(p, C, ground ? [h.x0, 0, h.W, h.x1] : [0, h.W], f - 2 * step, 'x', 0); chain(p, C, cx(false), h.D + 0.8 + step, 'x', h.D);
  const ys = [0, h.hall[0] + 0.06, h.hall[2] + 0.06, h.D], left = h.garLeft; chain(p, C, ys, left ? gX + 0.8 : gx - 0.8, 'y', left ? h.W : 0); chain(p, C, [0, h.D], left ? gX + 0.8 + step : gx - 0.8 - step, 'y', left ? h.W : 0);
  if (ground && h.garW) chain(p, C, [0, h.garD], left ? h.x0 - 0.8 : h.x1 + 0.8, 'y', left ? h.x0 : h.x1);
}

// --- elevations: outside faces drawn far to near ---
export function elevation(p, V, h, side, t = 0.09) {
  const { s, ox, oy } = V, G = -0.15, M = { front: [(x, y) => x, (x, y) => y, [0, -1]], rear: [(x) => -x, (x, y) => -y, [0, 1]], left: [(x, y) => -y, (x) => x, [-1, 0]], right: [(x, y) => y, (x) => -x, [1, 0]] }[side];
  const [U, DEP, N] = M, X = (u) => ox + u * s, Y = (z) => oy - z * s, faces = [], buried = [];
  const quad = (u0, u1, z0, z1, dep, e, m) => { if (z0 < G) { buried.push([u0, u1, z0, Math.min(z1, G)]); if (z1 <= G) return; z0 = G; } faces.push({ dep, m, e, pts: [[u0, z0], [u1, z0], [u1, z1], [u0, z1]] }); };
  for (const e of h.els) {
    const ext = e.foundation || e.c === 'IfcFooting' || (e.c === 'IfcWall' && (e.props.IsExternal || e.pre === 'PARAPET')) || e.c === 'IfcWindow' || (e.c === 'IfcDoor' && e.void.kind !== 'int') || e.c === 'IfcRoof' || e.pre === 'CLADDING' || e.c === 'IfcColumn' || e.c === 'IfcSolarDevice' || e.c === 'IfcShadingDevice' || e.c === 'IfcBeam' || e.pre === 'MOLDING' || e.name.startsWith('Porch railing') || ['Condenser', 'Outdoor heat pump unit', 'Deck', 'Patio', 'Front porch', 'Rear porch', 'Garage slab'].includes(e.name);
    if (!ext) continue;
    if (e.c === 'IfcDoor') { const v = e.void, a = U(v.x, v.y), b = U(v.x + v.w, v.y + v.d), u0 = Math.min(a, b), u1 = Math.max(a, b), d = Math.min(DEP(v.x, v.y), DEP(v.x + v.w, v.y + v.d)) - 0.01; if (u1 - u0 < 0.5) continue; quad(u0, u1, v.z, v.z + v.h, d, e, 'trim');
      const w = u1 - u0, n = v.kind === 'garage' ? 4 : 0; for (let i = 1; i < n; i++) faces.push({ dep: d - 0.001, line: true, pts: [[u0, v.z + i * v.h / n], [u1, v.z + i * v.h / n]] }); if (v.kind === 'slider') faces.push({ dep: d - 0.001, line: true, pts: [[u0 + w / 2, v.z], [u0 + w / 2, v.z + v.h]] }); if (v.kind === 'entry') for (const [a0, b0, c0, d0] of [[0.15, 0.45, 0.1, 0.42], [0.55, 0.85, 0.1, 0.42], [0.15, 0.45, 0.5, 0.92], [0.55, 0.85, 0.5, 0.92]]) quad(u0 + a0 * w, u0 + b0 * w, v.z + c0 * v.h, v.z + d0 * v.h, d - 0.002, e, 'trim'); continue; }
    for (const b of e.parts) {
      if (b.s === 'mesh') { for (const f of b.f) { const q = f.map((i) => b.v[i]), a = q[0], c = q[1], d = q[2], e1 = c.map((n, i) => n - a[i]), e2 = d.map((n, i) => n - a[i]), nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], l = Math.hypot(nx, ny, e1[0] * e2[1] - e1[1] * e2[0]); if ((nx * N[0] + ny * N[1]) / l < 0.05) continue; faces.push({ dep: q.reduce((k, r) => k + DEP(r[0], r[1]), 0) / q.length - (e.c === 'IfcSolarDevice' ? 1 : 0), m: b.m, e, pts: q.map((r) => [U(r[0], r[1]), r[2]]) }); } continue; }
      const [x0, y0, x1, y1] = b.s === 'cyl' ? [b.x - b.r, b.y - b.r, b.x + b.r, b.y + b.r] : [b.x, b.y, b.x + b.w, b.y + b.d], a = U(x0, y0), c = U(x1, y1);
      const v = e.void, lift = e.c === 'IfcWindow' && e.void ? (Math.abs(e.void.host.axis === 'x' ? N[1] : N[0]) ? 0.25 : 0) : 0; if (e.c === 'IfcWindow' && e.void && !lift) continue;
      quad(Math.min(a, c), Math.max(a, c), b.z, b.z + b.h, Math.min(DEP(x0, y0), DEP(x1, y1)) - lift, e, b.m);
    }
  }
  for (const [a, b, c, d] of buried) p.rect(X(a), Y(d), (b - a) * s, (d - c) * s, { w: 0.005, s: '#999', d: [0.08, 0.06] });
  faces.sort((a, b) => b.dep - a.dep);
  const gap = { siding: 0.15, shingle: 0.18, brick: 0.12, seam: 0, stone: 0.3 };
  for (const f of faces) {
    const P = f.pts.map(([u, z]) => [X(u), Y(z)]); if (f.line) { p.poly(P, { w: 0.006, s: '#444' }); continue; }
    const fine = f.e.c === 'IfcShadingDevice' || f.e.c === 'IfcRailing'; p.poly(P, { close: true, w: fine ? 0.003 : 0.011, s: fine ? '#555' : '#111', f: f.m === 'glass' ? '#e3ebee' : '#fff' });
    const g = gap[MATERIALS[f.m]?.tex]; if (!g || !(f.e.c === 'IfcWall' || f.e.c === 'IfcRoof' || f.e.pre === 'CLADDING')) continue;
    const zs = f.pts.map((q) => q[1]), lo = Math.min(...zs), hi = Math.max(...zs); if (hi - lo < 0.35) continue;
    for (let z = lo + g; z < hi - 0.01; z += g) { const xs = []; f.pts.forEach((a, i) => { const b = f.pts[(i + 1) % f.pts.length]; if ((a[1] - z) * (b[1] - z) < 0) xs.push(a[0] + (z - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }); if (xs.length === 2) p.line(X(xs[0]), Y(z), X(xs[1]), Y(z), { w: 0.003, s: '#b0b0b0' }); }
  }
  const us = faces.flatMap((f) => f.pts.map((q) => q[0])), u0 = Math.min(...us), u1 = Math.max(...us);
  p.line(X(u0 - 1.2), Y(G), X(u1 + 1.2), Y(G), { w: 0.03 }); p.text(X(u0 - 1.2), Y(G) + t * 1.8, 'GRADE', { h: t * 0.9, a: 'start' });
  const lv = [...h.levels.filter((l) => l.z >= 0).map((l) => [l.name === 'Roof' ? 'TOP OF WALL' : `${l.name.toUpperCase()} FLOOR`, l.z]), ['ROOF PEAK', h.peak]];
  for (const [n, z] of lv) { p.line(X(u1 + 0.3), Y(z), X(u1 + 3), Y(z), { w: 0.006, d: [0.12, 0.05, 0.03, 0.05] }); p.text(X(u1 + 0.6), Y(z) - t * 0.5, `${n}  +${ftin(z)}`, { h: t * 0.85, a: 'start' }); }
  return [u0, u1];
}

export function section(p, V, h, t = 0.09) { // looking toward -x, front of house at left
  const st = h.spaces.find((r) => r.type === 'stair') || h.spaces.find((r) => r.type === 'living'), c = h.mirrored ? st.x1 - 0.5 : st.x0 + 0.5, { s, ox, oy } = V, X = (y) => ox + y * s, Y = (z) => oy - z * s;
  p.poly([[X(-1.8), Y(-0.15)], [X(0), Y(-0.15)]], { w: 0.03 }); p.poly([[X(h.D), Y(-0.15)], [X(h.D + 1.8), Y(-0.15)]], { w: 0.03 });
  const dark = { IfcWall: '#3a3a3a', IfcSlab: '#8b8b8b', IfcFooting: '#b9b9b9' };
  for (const e of h.els) for (const b of e.parts) {
    if (b.s === 'mesh') { if (e.c !== 'IfcRoof') continue; const pts = []; for (const f of b.f) f.forEach((i, k) => { const a = b.v[i], d = b.v[f[(k + 1) % f.length]]; if ((a[0] - c) * (d[0] - c) < 0) { const q = (c - a[0]) / (d[0] - a[0]); pts.push([a[1] + q * (d[1] - a[1]), a[2] + q * (d[2] - a[2])]); } });
      if (pts.length < 3) continue;
      const my = pts.reduce((k, q) => k + q[0], 0) / pts.length, mz = pts.reduce((k, q) => k + q[1], 0) / pts.length; pts.sort((a, d) => Math.atan2(a[1] - mz, a[0] - my) - Math.atan2(d[1] - mz, d[0] - my));
      const uq = pts.filter((q, i) => !i || Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) > 1e-3); p.poly(uq.map(([y, z]) => [X(y), Y(z)]), { close: true, w: 0.022, f: '#fff' }); if (/^(Gable|Hip) roof$/.test(e.name)) p.text(X(my), Y(h.levels.at(-1).z) - t * 2.2, 'ROOF FRAMING AND ATTIC INSULATION BY ENGINEER / LOCAL CODE', { h: t * 0.85 }); continue; }
    if (b.s === 'cyl' || !(b.x < c && b.x + b.w > c)) continue; if (['IfcCovering', 'IfcLightFixture', 'IfcController', 'IfcBuildingElementProxy', 'IfcWindow', 'IfcDoor', 'IfcFurniture', 'IfcRailing'].includes(e.c)) continue; if (b.y > h.D + 4) continue;
    if (e.c === 'IfcWall' && b.m === 'drywall' && e.parts.length > 1) continue;
    let zs = [[b.z, b.z + b.h]]; if (e.axis === 'x') for (const v of e.voids) if (v.x < c && v.x + v.w > c) zs = zs.flatMap(([a, d]) => [[a, Math.min(d, v.z)], [Math.max(a, v.z + v.h), d]]).filter(([a, d]) => d - a > 1e-3);
    let ys = [[b.y, b.y + b.d]]; if (e.axis === 'z') for (const v of e.voids) if (v.x < c && v.x + v.w > c) ys = ys.flatMap(([a, d]) => [[a, Math.min(d, v.y)], [Math.max(a, v.y + v.d), d]]).filter(([a, d]) => d - a > 1e-3);
    const f = dark[e.c]; for (const [z0, z1] of zs) for (const [y0, y1] of ys) { if (e.c === 'IfcWall' && y1 - y0 > 1) continue; p.rect(X(y0), Y(z1), (y1 - y0) * s, (z1 - z0) * s, { w: f ? 0.012 : 0.006, s: f ? '#111' : '#666', f: f || '#fff' }); }
  }
  for (const r of h.spaces) if (r.x0 < c && r.x1 > c && r.type !== 'stair') p.text(X((r.y0 + r.y1) / 2), Y(r.z + r.h - 0.35), r.name.toUpperCase(), { h: t * 0.85 });
  const x = h.D + 2.2, C = { X, Y, t }, bot = Math.min(...h.els.filter((e) => e.c === 'IfcFooting').map((e) => e.parts[0].z));
  for (const l of [...h.levels.map((q) => [q.name === 'Roof' ? 'TOP OF WALL' : `${q.name.toUpperCase()} FLOOR`, q.z]), ['ROOF PEAK', h.peak], ['BOTTOM OF FOOTING', bot]]) { p.line(X(h.D + 0.9), Y(l[1]), X(x + 3.4), Y(l[1]), { w: 0.006, d: [0.12, 0.05, 0.03, 0.05] }); p.text(X(x + 0.7), Y(l[1]) - t * 0.5, `${l[0]}  ${l[1] < 0 ? '-' : '+'}${ftin(Math.abs(l[1]))}`, { h: t * 0.85, a: 'start' }); }
  chain(p, C, [bot, ...h.levels.map((l) => l.z), h.peak], x, 'y'); chain(p, C, [0, h.hall[0] + 0.06, h.hall[2] + 0.06, h.D], bot - 0.7, 'x', bot);
  return c;
}

// --- site plan, shared by the Site step and the sheet ---
export function siteBounds(h) {
  const l = h.lot, back = Math.max(h.D + 2, ...h.holes.map((r) => r[1] + r[3] + 1.5)); if (!l) return [h.x0 - 4, h.x1 + 4, -9, back + 2];
  return [Math.min(l.x, h.x0) - 3.5, Math.max(l.x + l.w, h.x1) + 1.5, Math.min(l.y, -h.porch) - 4.5, Math.max(l.y + l.d, back) + 1.5];
}
export function sitePlan(p, V, h, t) {
  const { s, ox, oy } = V, X = (x) => ox + x * s, Y = (y) => oy - y * s, R = (x, y, w, d, o) => p.rect(X(x), Y(y + d), w * s, d * s, o), T = (x, y, str, o) => p.text(X(x), Y(y) + t * 0.4, str, { h: t, ...o }), l = h.lot, C = { X, Y, t };
  if (l) R(l.x, l.y, l.w, l.d, { w: 0, f: '#f6f8f3' });
  for (const e of h.els) { const b = e.parts[0];
    if (['Driveway', 'Front walk', 'Front porch', 'Rear porch', 'Patio'].includes(e.name)) { e.parts.forEach((q) => R(q.x, q.y, q.w, q.d, { w: 0.008, s: '#555', f: '#ececea' })); if (b.w > 2 && b.d > 1.4) T(b.x + b.w / 2, b.y + b.d / 2, e.name.toUpperCase().replace('FRONT ', ''), { h: Math.min(t, b.w * s / 9) }); }
    else if (e.name === 'Deck') { R(b.x, h.D, b.w, 3.6, { w: 0.008, s: '#555', f: '#efe6da' }); T(b.x + b.w / 2, h.D + 1.8, 'DECK'); }
    else if (e.name === 'Pool deck') e.parts.forEach((q) => R(q.x, q.y, q.w, q.d, { w: 0.005, s: '#777' })); else if (e.name === 'Pool water') { R(b.x, b.y, b.w, b.d, { w: 0.014, f: '#d6e8ee' }); T(b.x + b.w / 2, b.y + b.d / 2, 'POOL'); } }
  R(0, 0, h.W, h.D, { w: 0.025, f: '#d8d8d6' }); T(h.W / 2, h.D / 2, `${h.spec.stories}-STORY HOME`, { h: Math.min(t * 1.3, h.W * s / 13), b: true });
  if (h.garW) { const x = h.garLeft ? h.x0 : h.W; R(x, 0, h.garW, h.garD, { w: 0.025, f: '#e6e6e4' }); T(x + h.garW / 2, h.garD / 2, 'GARAGE', { h: Math.min(t, h.garW * s / 8) }); }
  if (h.overhang) R(-h.overhang, -h.overhang, h.W + 2 * h.overhang, h.D + 2 * h.overhang, { w: 0.006, s: '#555', d: [0.1, 0.06] });
  if (!l) { chain(p, C, [h.x0, 0, h.W, h.x1], -7.2, 'x', -6.1); chain(p, C, [0, h.D], h.garLeft ? h.W + 2.6 : -2.6, 'y', h.garLeft ? h.W : 0); T((h.x0 + h.x1) / 2, -8.4, 'STREET', { h: t * 1.8 }); return; }
  const bw = l.w - 2 * l.side, bd = l.d - l.front - l.rear; if (bw > 0 && bd > 0) { R(l.x + l.side, l.y + l.front, bw, bd, { w: 0.012, s: '#a3271b', d: [0.14, 0.08] }); p.text(X(l.x + l.side) + t, Y(l.y + l.d - l.rear) + t * 1.6, 'SETBACK LINE', { h: t * 0.8, a: 'start', s: '#a3271b' }); }
  R(l.x, l.y, l.w, l.d, { w: 0.03, d: [0.4, 0.08, 0.08, 0.08] }); p.text(X(l.x) + t, Y(l.y + l.d) + t * 1.6, 'PROPERTY LINE', { h: t * 0.8, a: 'start' });
  chain(p, C, [l.x, h.x0, h.x1, l.x + l.w], l.y - 1.2, 'x', l.y); chain(p, C, [l.x, l.x + l.w], l.y - 2.4, 'x', l.y);
  chain(p, C, [l.y, 0, h.D, l.y + l.d], l.x - 1.2, 'y', l.x); chain(p, C, [l.y, l.y + l.d], l.x - 2.4, 'y', l.x); T(l.x + l.w / 2, l.y - 3.8, 'STREET', { h: t * 1.6 });
}

// --- sheet set ---
const SCALES = [[0.5, '1/2'], [0.375, '3/8'], [0.25, '1/4'], [0.1875, '3/16'], [0.125, '1/8'], [0.09375, '3/32'], [0.0625, '1/16'], [0.03125, '1/32']];
const AREA = { x: 0.6, y: 0.6, w: 30.9, h: 22.8 };
export function makeSheets(h, info) {
  const sheets = [], S = h.spec, date = new Date().toLocaleDateString('en-US'), g = h.groundLevel, floors = h.levels.slice(0, -1), roof = h.levels.length - 1, top = h.levels[roof].z;
  const sheet = (no, title, draw) => { const p = new Pen(); let scale = 'AS NOTED'; p.setScale = (v) => { scale = v; }; p.rect(0.35, 0.35, 35.3, 23.3, { w: 0.04 }); draw(p); block(p, no, title, scale); sheets.push({ no, title, pen: p }); };
  const block = (p, no, title, scale) => {
    const x = 32, w = 3.65; p.line(x, 0.35, x, 23.65, { w: 0.03 }); const cx = x + w / 2, rule = (y) => p.line(x, y, x + w, y, { w: 0.012 });
    const fit = (str, y, hh, o = {}) => p.text(cx, y, str, { h: Math.min(hh, 3.3 / Math.max(1, str.length) / 0.72), ...o });
    fit((info.name || 'Dream Home').toUpperCase(), 1.3, 0.24, { b: true }); fit(info.address || 'Site address to be confirmed', 1.8, 0.12); rule(2.3);
    fit('PRELIMINARY', 3.0, 0.24, { b: true, s: '#b3261e' }); fit('NOT FOR CONSTRUCTION', 3.4, 0.16, { b: true, s: '#b3261e' }); fit('Requires review, engineering and seal by', 3.85, 0.1); fit('licensed professionals before permit or use', 4.05, 0.1); rule(4.4);
    p.text(x + 0.15, 4.7, 'PROFESSIONAL SEAL', { h: 0.09, a: 'start', s: '#666' }); rule(8.6); p.text(x + 0.15, 8.9, 'REVISIONS', { h: 0.09, a: 'start', s: '#666' }); p.text(x + 0.15, 9.3, `${info.rev || 1}   ${date}   Issued for review`, { h: 0.1, a: 'start' }); rule(13);
    [['DATE', date], ['SCALE', scale], ['DRAWN BY', 'Dream Home Generator'], ['LIVING AREA', `${S.sqft.toLocaleString('en-US')} SF`]].forEach(([a, b], i) => { p.text(x + 0.15, 13.4 + i * 0.75, a, { h: 0.085, a: 'start', s: '#666' }); p.text(x + 0.15, 13.7 + i * 0.75, b, { h: 0.12, a: 'start' }); }); rule(18.6);
    const words = title.toUpperCase().split(' '), rows = []; for (const q of words) rows.length && (rows.at(-1) + ' ' + q).length < 19 ? rows[rows.length - 1] += ' ' + q : rows.push(q); rows.forEach((r, i) => fit(r, 19.2 + i * 0.36, 0.19, { b: true })); rule(21.2); fit(no, 22.8, 0.62, { b: true });
  };
  // place a drawing with model bounds [u0,u1]x[v0,v1] in a paper box at the largest standard scale
  const fitView = (p, b, [u0, u1, v0, v1], title, no) => { let q = SCALES.find(([i]) => (u1 - u0) * FT * i <= b.w && (v1 - v0) * FT * i <= b.h - 0.9) || SCALES.at(-1); const s = q[0] * FT; p.setScale(`${q[1]}" = 1'-0"`);
    const V = { s, ox: b.x + b.w / 2 - (u0 + u1) / 2 * s, oy: b.y + (b.h - 0.9) / 2 + (v0 + v1) / 2 * s }, y = Math.min(b.y + b.h - 0.25, b.y + (b.h - 0.9) / 2 + (v1 - v0) / 2 * s + 0.65), x = b.x + 0.4;
    p.circ(x, y, 0.22, { w: 0.015 }); p.text(x, y + 0.06, no || 1, { h: 0.14, b: true }); p.text(x + 0.4, y - 0.02, title.toUpperCase(), { h: 0.16, b: true, a: 'start' }); p.text(x + 0.4, y + 0.22, `SCALE: ${q[1]}" = 1'-0"`, { h: 0.1, a: 'start' }); p.line(x + 0.4, y + 0.05, x + 5.5, y + 0.05, { w: 0.02 }); return V; };
  const notes = (p, x, y, title, list, w = 60) => { p.text(x, y, title, { h: 0.14, b: true, a: 'start' }); y += 0.32; list.forEach((n, i) => { const rows = ['']; for (const q of n.split(' ')) (rows.at(-1) + q).length > w ? rows.push(q) : rows[rows.length - 1] += (rows.at(-1) ? ' ' : '') + q; p.text(x, y, `${i + 1}.`, { h: 0.105, a: 'start' }); rows.forEach((r) => { p.text(x + 0.3, y, r, { h: 0.105, a: 'start' }); y += 0.2; }); y += 0.05; }); return y; };
  const north = (p, x, y) => { p.circ(x, y, 0.35, { w: 0.012 }); p.poly([[x, y - 0.35], [x - 0.12, y + 0.2], [x, y + 0.1], [x + 0.12, y + 0.2]], { close: true, f: '#111' }); p.text(x, y - 0.45, 'PLAN N', { h: 0.1 }); };
  const bounds = (st) => st === g ? [h.x0 - 2.2, h.x1 + 2.2, -h.porch - 2.6, h.D + (S.deck || S.patio ? (S.deck ? 3.7 : 0) + (S.patio ? 3.7 : 0) : S.rearPorch ? 4 : 2.2)] : [-2.6, h.W + 1.2, -2.8, h.D + 2.4];
  const layerPlans = (pre, name, layer, extra, list = floors.map((_, i) => i)) => list.forEach((st, i) => sheet(`${pre}${i + 1}`, `${floors[st].name} ${name}`, (p) => { const V = fitView(p, AREA, bounds(st), `${floors[st].name} ${name}`); plan(p, V, h, st, { layer, sheet: true, dims: layer === 'arch' || layer === 'fnd' }); extra?.(p, V, st); }));

  const { win, doors } = marks(h);
  const table = (p, x, y, title, cols, rows) => { const W = cols.reduce((a, c) => a + c[1], 0), rh = Math.min(0.26, 21 / (rows.length + 2)); p.text(x, y, title, { h: 0.15, b: true, a: 'start' }); y += 0.2; const draw = (r, k, head) => { let cx = x; p.rect(x, y + k * rh, W, rh, { w: 0.006, f: head ? '#e6e6e6' : undefined }); cols.forEach(([, w], i) => { p.text(cx + 0.07, y + k * rh + rh * 0.68, r[i], { h: Math.min(rh * 0.4, (w - 0.1) / Math.max(1, String(r[i]).length) / 0.72), a: 'start', b: head }); cx += w; if (i < cols.length - 1) p.line(cx, y + k * rh, cx, y + (k + 1) * rh, { w: 0.004 }); }); }; draw(cols.map((c) => c[0]), 0, true); rows.forEach((r, i) => draw(r, i + 1)); return y + (rows.length + 1) * rh; };

  sheet('G0.0', 'Cover sheet', (p) => {
    p.text(1, 2, (info.name || 'Dream Home').toUpperCase(), { h: Math.min(0.7, 18 / (info.name || 'Dream Home').length), b: true, a: 'start' }); p.text(1, 2.6, `${S.homeType[0].toUpperCase() + S.homeType.slice(1)} home, ${S.stories} ${S.stories > 1 ? 'stories' : 'story'}${S.basement ? ' with basement' : ''}`, { h: 0.2, a: 'start' });
    const [u0, u1] = [h.x0 - 1.5, h.x1 + 3.5], V = fitView(p, { x: 1, y: 3.4, w: 19, h: 10 }, [u0, u1, -1, h.peak + 0.5], 'Front elevation'); elevation(p, V, h, 'front', 0.08);
    const y = table(p, 21.5, 1.6, 'PROJECT DATA', [['Item', 4.2], ['Value', 5.6]], [['Living area', `${S.sqft.toLocaleString('en-US')} SF`], ['Footprint', `${ftin(h.W)} x ${ftin(h.D)}`], ['Basement', S.basement ? sf(h.W * h.D) : 'None'], ['Garage', h.garW ? `${S.garage}-car, ${sf(h.garW * h.garD)}` : 'None'], ['Bedrooms / bathrooms', `${S.bedrooms} / ${S.bathrooms}`], ['Ceiling height', `${S.ceiling}'-0"`], ['Height above main floor', ftin(h.peak)], ['Exterior / roof', `${MATERIALS[h.extMat].name}${h.accent ? ` with ${MATERIALS[S.accentMat].name.toLowerCase()} ${{ base: 'base', first: 'first floor', front: 'front' }[h.accent]}` : ''} / ${MATERIALS['roof_' + S.roof].name}`], ['Electrical service', `${S.electrical} A`], ['Water heater', S.waterHeater], ['HVAC', S.hvac]]);
    p.index = y; notes(p, 1, 15.2, 'GENERAL NOTES', ['These drawings are a preliminary design set generated from a concept model. They are not permit or construction documents.', 'An architect or engineer licensed where the home will be built must verify, complete and seal the documents as the local building department requires.', 'Structural sizes, soil bearing, frost depth, snow, wind and seismic loads, energy compliance and mechanical, electrical and plumbing design are by others.', 'Verify every dimension on site. Do not scale the drawings. Dimensions run to outside wall faces and partition centres.', 'Zoning, setbacks, easements, utilities and flood zone have not been checked.', 'Confirm adopted codes and local amendments with the building department before design is completed.'], 105);
  });
  sheet('C1.0', 'Site plan', (p) => {
    const l = h.lot, V = fitView(p, { ...AREA, x: 8.2, w: 23.2 }, siteBounds(h), 'Site plan'); sitePlan(p, V, h, 0.1); north(p, 30.7, 1.4);
    const y = notes(p, 0.9, 1.2, 'SITE NOTES', [l ? 'Lot lines and setbacks are drawn as a plain rectangle from values entered by the owner. They are not from a survey.' : 'Property lines, setbacks, easements and topography are not shown. Add them from a survey.', 'Slope finished grade away from the house on all sides.', 'Locate water, sewer or septic, gas and electric services before work starts.', S.pool ? 'Provide a pool barrier, alarms and equipment as local code requires.' : 'Confirm tree, erosion and drainage rules.'], 60);
    if (l) { const F = (m) => `${(m / 0.3048).toFixed(1)} ft`, Y = l.yards, ok = (a, b) => a >= b - 0.005 ? 'OK' : 'NO'; const y2 = table(p, 0.9, y + 0.5, 'ZONING CHECK (VALUES AS ENTERED)', [['Item', 2.5], ['Required', 1.7], ['Drawn', 1.7], ['Check', 1]], [['Front yard', F(l.front), F(Y.front), ok(Y.front, l.front)], ['Rear yard', F(l.rear), F(Y.rear), ok(Y.rear, l.rear)], ['Left side yard', F(l.side), F(Y.left), ok(Y.left, l.side)], ['Right side yard', F(l.side), F(Y.right), ok(Y.right, l.side)], ['Lot coverage', l.cover ? `${l.cover}% max` : 'Not entered', `${l.coverage.toFixed(1)}%`, l.cover ? (l.coverage <= l.cover + 0.05 ? 'OK' : 'NO') : '-'], ['Lot area', '-', sf(l.w * l.d), '-']]); if (l.issues.length + l.notes.length) notes(p, 0.9, y2 + 0.5, 'TO RESOLVE', [...l.issues, ...l.notes], 60); }
  });
  sheet('S1.0', 'Foundation plan', (p) => {
    const V = fitView(p, AREA, [h.x0 - 2.4, h.x1 + 2.4, -h.porch - 2.4, h.D + (S.rearPorch ? 4.4 : 2.6)], 'Foundation plan'), X = (x) => V.ox + x * V.s, Y = (y) => V.oy - y * V.s;
    for (const e of h.els) if (e.c === 'IfcFooting') { const b = e.parts[0]; p.rect(X(b.x), Y(b.y + b.d), b.w * V.s, b.d * V.s, { w: 0.008, s: '#555', d: [0.09, 0.05] }); }
    for (const e of h.els) if (e.foundation) { const b = e.parts[0]; p.rect(X(b.x), Y(b.y + b.d), b.w * V.s, b.d * V.s, { w: 0.02, f: '#cfcfcf' }); }
    p.text(X(h.W / 2), Y(h.hall[0] - 1.4), S.basement ? 'BASEMENT SLAB ON GRADE' : 'SLAB ON GRADE', { h: 0.15, b: true }); p.text(X(h.W / 2), Y(h.hall[0] - 1.4) + 0.25, 'THICKNESS, REINFORCING, VAPOR BARRIER BY ENGINEER', { h: 0.1 }); if (h.garW) p.text(X(h.garLeft ? h.x0 / 2 : h.W + h.garW / 2), Y(h.garD / 2), 'GARAGE SLAB, SLOPE TO DOOR', { h: 0.11 });
    planDims(p, { X, Y, t: 0.09 }, h, g);
    notes(p, 1, 1.1, 'FOUNDATION NOTES', [`Shown: 7 7/8" concrete walls on 20" x 10" strip footings. Sizes are placeholders for the engineer to confirm.`, S.basement ? `Bottom of footing about ${ftin(-(h.levels[0].z - 0.55))} below main floor.` : `Bottom of footing is drawn 3'-0" below main floor. Set the real depth from local frost and soil conditions.`, 'Interior footings support the bearing walls along the hall.', 'Obtain a soils report or confirm the presumptive bearing value.'], 60);
  });
  const framing = (no, title, st, isRoof) => sheet(no, title, (p) => {
    const o = isRoof ? h.overhang : 0, V = fitView(p, AREA, [-2.6, h.W + 2, -2.4, h.D + 2.4], title), X = (x) => V.ox + x * V.s, Y = (y) => V.oy - y * V.s, sp = isRoof ? 0.6096 : 0.4064, stair = h.spaces.find((r) => r.type === 'stair' && r.st === st);
    plan(p, V, h, isRoof ? st - 1 : st - 1, { layer: 'frame', simple: true }); const ln = (x, a, b) => p.line(X(x), Y(a), X(x), Y(b), { w: 0.007, s: '#1f4e79' });
    for (let x = 0.2; x < h.W - 0.1; x += sp) if (isRoof) ln(x, -o, h.D + o); else { ln(x, 0, h.hall[0] + 0.06); ln(x, h.hall[0] + 0.06, h.hall[2] + 0.06); if (!(stair && x > stair.x0 && x < stair.x1)) ln(x, h.hall[2] + 0.06, h.D); }
    if (stair && !isRoof) { p.rect(X(stair.x0), Y(stair.y1), (stair.x1 - stair.x0) * V.s, (stair.y1 - stair.y0) * V.s, { w: 0.02, f: '#fff' }); p.text(X((stair.x0 + stair.x1) / 2), Y((stair.y0 + stair.y1) / 2), 'STAIR OPENING', { h: 0.1 }); }
    const lab = (y, str) => { p.rect(X(h.W / 2) - 3.1, Y(y) - 0.18, 6.2, 0.36, { w: 0.008, f: '#fff' }); p.text(X(h.W / 2), Y(y) + 0.05, str, { h: 0.11 }); };
    if (isRoof) lab(h.D / 2, h.form === 'flat' ? `ROOF JOISTS OR TRUSSES @ 24" O.C., SLOPE TO DRAIN` : `ROOF TRUSSES @ 24" O.C., SPAN ${ftin(h.D)}, PITCH ${(h.pitch * 12).toFixed(0)}:12`); else { lab(h.hall[0] / 2, `FLOOR JOISTS @ 16" O.C., CLEAR SPAN ${ftin(h.hall[0] - 0.2)}`); lab((h.hall[2] + h.D) / 2, `FLOOR JOISTS @ 16" O.C., CLEAR SPAN ${ftin(h.D - h.hall[2] - 0.32)}`); }
    chain(p, { X, Y, t: 0.09 }, [0, h.W], -1.5, 'x', 0); chain(p, { X, Y, t: 0.09 }, isRoof ? [0, h.D] : [0, h.hall[0] + 0.06, h.hall[2] + 0.06, h.D], -1.4, 'y', 0);
    notes(p, 1, 1.1, 'FRAMING NOTES', ['Layout and spans only. Member sizes, headers, connections and lateral bracing are by the engineer or truss manufacturer.', isRoof ? (h.form === 'hip' ? 'Hip ends need girder and jack trusses, not shown.' : 'Provide uplift connections as the wind design requires.') : 'Double joists and headers around the stair opening.'], 70);
  });
  let k = 2; for (let st = 1; st < floors.length; st++) framing(`S${k++}.0`, `${floors[st].name} floor framing plan`, st); framing(`S${k}.0`, 'Roof framing plan', roof, true);
  layerPlans('A1.', 'floor plan', 'arch', (p) => north(p, 30.7, 1.3));
  sheet('A2.0', 'Roof plan', (p) => {
    const o = h.overhang, V = fitView(p, AREA, [h.x0 - 2.4, h.x1 + 2.4, -4, h.D + (S.rearPorch ? 4.6 : 2.6)], 'Roof plan'), X = (x) => V.ox + x * V.s, Y = (y) => V.oy - y * V.s;
    if (h.garW) { const e = h.els.find((q) => q.name === 'Garage roof').parts[0]; p.rect(X(e.x), Y(e.y + e.d), e.w * V.s, e.d * V.s, { w: 0.02, f: '#fff' }); p.text(X(h.garLeft ? h.x0 / 2 : h.W + h.garW / 2), Y(h.garD / 2), 'LOW-SLOPE GARAGE ROOF', { h: 0.11 }); }
    const r = h.els.find((q) => ['Gable roof', 'Hip roof', 'Flat roof'].includes(q.name)), b = r.parts[0]; if (b.s === 'mesh') b.f.slice(5).forEach((f) => p.poly(f.map((i) => [X(b.v[i][0]), Y(b.v[i][1])]), { close: true, w: 0.025, f: '#fff' })); else p.rect(X(0), Y(h.D), h.W * V.s, h.D * V.s, { w: 0.03, f: '#fff' });
    p.rect(X(0), Y(h.D), h.W * V.s, h.D * V.s, { w: 0.008, d: [0.1, 0.06] }); for (const e of h.els) if (e.c === 'IfcSolarDevice') p.poly([4, 5, 6, 7].map((i) => [X(e.parts[0].v[i][0]), Y(e.parts[0].v[i][1])]), { close: true, w: 0.014, f: '#e3ebee' });
    for (const [x, y, w, d] of h.canopies) p.rect(X(x), Y(y + d), w * V.s, d * V.s, { w: 0.018, f: '#fff' }); if (b.s === 'mesh') b.f.slice(5).forEach((f) => p.poly(f.map((i) => [X(b.v[i][0]), Y(b.v[i][1])]), { close: true, w: 0.025 }));
    if (h.canopies.length) { const [x, y, w] = h.canopies[0]; p.text(X(x + w / 2), Y(y) - 0.18, 'PORCH ROOF', { h: 0.1 }); }
    for (const e of h.els) if (/^Dormer \d+ roof/.test(e.name)) { for (const q of e.parts) p.poly(q.v.slice(0, 4).map(([x, y]) => [X(x), Y(y)]), { close: true, w: 0.014, f: '#fff' }); }
    p.text(X(h.W / 2), Y(h.D * 0.72), h.form === 'flat' ? 'SLOPE 1/4" PER FOOT TO DRAINS' : `SLOPE ${(h.pitch * 12).toFixed(0)}:12`, { h: 0.14, b: true }); p.text(X(h.W / 2), Y(h.D * 0.72) + 0.25, MATERIALS['roof_' + S.roof].name.toUpperCase(), { h: 0.11 });
    chain(p, { X, Y, t: 0.09 }, [-o, 0, h.W, h.W + o], h.canopies.length ? -h.porch - 0.9 : -2.2, 'x', -o); chain(p, { X, Y, t: 0.09 }, [-o, 0, h.D, h.D + o], h.garLeft ? h.W + o + 0.9 : -o - 0.9, 'y', h.garLeft ? h.W + o : -o);
  });
  const facadeNote = `EXTERIOR: ${[MATERIALS[h.extMat].name, h.accent && `${MATERIALS[S.accentMat].name} accent`, MATERIALS['roof_' + S.roof].name, S.shutters && S.shutters !== 'none' && `${S.shutters === 'board' ? 'board and batten' : S.shutters} shutters`, { stoop: 'open stoop', portico: 'portico', front: 'full front porch', wrap: 'wraparound porch' }[h.porchType], S.rearPorch && 'covered rear porch'].filter(Boolean).join(' / ')}`.toUpperCase();
  const elev = (no, a, b) => sheet(no, `${a[0].toUpperCase() + a.slice(1)} and ${b} elevations`, (p) => [a, b].forEach((q, i) => { const lat = q === 'left' || q === 'right', ub = lat ? [Math.min(-h.porch - 0.4, -h.overhang), h.D + 1 + (S.rearPorch && !S.deck && !S.patio ? 3.6 : 0) + (S.deck ? 3.6 : 0) + (S.patio ? 3.6 : 0)] : [h.x0 - 0.5, h.x1 + 0.5], u = q === 'rear' || q === 'left' ? [-ub[1], -ub[0]] : ub; const V = fitView(p, { ...AREA, y: 0.6 + i * 11.4, h: 11.4 }, [u[0] - 1.5, u[1] + 3.6, S.basement ? h.levels[0].z - 0.7 : -1.1, h.peak + 0.4], `${q} elevation`, i + 1); elevation(p, V, h, q); if (!i) p.text(31.2, 23.15, facadeNote, { h: 0.1, a: 'end' }); }));
  elev('A3.0', 'front', 'rear'); elev('A3.1', 'left', 'right');
  sheet('A4.0', 'Building section', (p) => { const V = fitView(p, AREA, [-2.2, h.D + 6.2, (S.basement ? h.levels[0].z : 0) - 2, h.peak + 0.4], h.hasStair ? 'Section through stair' : 'Building section'); section(p, V, h, 0.1);
    notes(p, 1, 1.1, 'ASSEMBLY NOTES', [`Exterior wall: ${MATERIALS[h.extMat].name.toLowerCase()}, weather barrier, sheathing, studs with insulation, drywall. Drawn 7 7/8" overall.`, 'Interior walls: studs with drywall each side. Drawn 4 3/4" overall.', 'Insulation R-values follow the adopted energy code and climate zone.', S.stories > 1 || S.basement ? `Stair: ${h.els.find((e) => e.c === 'IfcStair').props.NumberOfRiser} risers at ${(h.els.find((e) => e.c === 'IfcStair').props.RiserHeight / 0.0254).toFixed(2)}", 10" treads. Provide handrails and check headroom.` : 'Single-storey construction.'], 60); });
  sheet('A5.0', 'Schedules', (p) => {
    table(p, 0.9, 1.1, 'DOOR SCHEDULE', [['Mark', 0.8], ['Location', 3.6], ['Level', 1.3], ['Width x height', 1.9], ['Type', 2]], doors.map((d) => [d.mark, d.name, d.level, `${ftin(d.w)} x ${ftin(d.h)}`, d.type]));
    const y = table(p, 11.1, 1.1, 'WINDOW SCHEDULE', [['Mark', 0.8], ['Qty', 0.7], ['Width x height', 1.9], ['Sill height', 1.4], ['Style', 1.7]], win.map((d) => [d.mark, d.n, `${ftin(d.w)} x ${ftin(d.h)}`, ftin(d.sill), d.type]));
    notes(p, 11.1, y + 0.6, 'SCHEDULE NOTES', ['Sizes are nominal openings. Confirm rough openings with the manufacturer.', 'Bedroom windows must meet emergency escape requirements. Confirm clear opening size and sill height.', 'Confirm safety glazing near doors, stairs, tubs and showers.', 'Garage-to-house doors need the fire and self-closing rating local code requires.'], 52);
    table(p, 18.2, 1.1, 'ROOM FINISH SCHEDULE', [['Room', 3.6], ['Level', 1.3], ['Size', 2.5], ['Area', 1.2], ['Floor', 2.2], ['Ceiling', 1.1]], h.spaces.map((r) => [r.name, h.levels[r.st].name, `${ftin(r.x1 - r.x0)} x ${ftin(r.y1 - r.y0)}`, sf(r.area), ['garage', 'utility'].includes(r.type) ? 'Concrete' : ['bath', 'half'].includes(r.type) ? 'Tile' : MATERIALS['floor_' + S.flooring].name, ftin(r.h)]));
  });
  const legend = (p, title, items) => { p.rect(0.8, 0.8, 5.2, 0.45 + items.length * 0.3, { w: 0.01, f: '#fff' }); p.text(0.95, 1.08, title, { h: 0.12, b: true, a: 'start' }); items.forEach(([d, str], i) => { d(1.2, 1.38 + i * 0.3); p.text(1.6, 1.42 + i * 0.3, str, { h: 0.1, a: 'start' }); }); };
  const RED = '#a3271b', sym = (p) => ({ rec: (x, y, tag) => { p.circ(x, y, 0.07, { w: 0.011, s: RED, f: '#fff' }); p.line(x - 0.03, y - 0.1, x - 0.03, y + 0.1, { w: 0.011, s: RED }); p.line(x + 0.03, y - 0.1, x + 0.03, y + 0.1, { w: 0.011, s: RED }); if (tag) p.text(x + 0.12, y + 0.12, tag, { h: 0.06, a: 'start', s: RED }); }, light: (x, y) => { p.circ(x, y, 0.1, { w: 0.011, s: RED, f: '#fff' }); p.line(x - 0.07, y - 0.07, x + 0.07, y + 0.07, { w: 0.009, s: RED }); p.line(x - 0.07, y + 0.07, x + 0.07, y - 0.07, { w: 0.009, s: RED }); }, sw: (x, y) => p.text(x, y + 0.05, 'S', { h: 0.13, b: true, s: RED }), sd: (x, y) => { p.circ(x, y, 0.12, { w: 0.011, s: RED, f: '#fff' }); p.text(x, y + 0.035, 'SD', { h: 0.075, s: RED }); }, panel: (x, y) => p.rect(x - 0.06, y - 0.14, 0.12, 0.28, { w: 0.014, s: RED, f: RED }) });
  layerPlans('E1.', 'electrical plan', 'elec', (p, V, st) => {
    const X = (x) => V.ox + x * V.s, Y = (y) => V.oy - y * V.s, q = sym(p), vs = h.els.filter((e) => e.st === st && e.c === 'IfcWall').flatMap((e) => e.voids.filter((v) => v.z < h.levels[st].z + 0.3)), free = (x, y) => !vs.some((v) => x > v.x - 0.3 && x < v.x + v.w + 0.3 && y > v.y - 0.3 && y < v.y + v.d + 0.3);
    for (const e of h.els) if (e.c === 'IfcLightFixture' && e.st === st) q.light(X(e.parts[0].x), Y(e.parts[0].y));
    for (const r of h.spaces) { if (r.st !== st || r.type === 'stair') continue; const wet = { bath: 'GFCI', half: 'GFCI', kitchen: 'GFCI', garage: 'GFCI', utility: 'GFCI' }[r.type], one = r.type === 'half', gap = 0.12, sides = [[r.x0, r.y0 + gap, r.x1, r.y0 + gap], [r.x0, r.y1 - gap, r.x1, r.y1 - gap], [r.x0 + gap, r.y0, r.x0 + gap, r.y1], [r.x1 - gap, r.y0, r.x1 - gap, r.y1]]; let c = 0;
      for (const [a, b, d, e] of r.type === 'hall' ? sides.slice(2) : sides) { const len = Math.hypot(d - a, e - b), n = Math.max(1, Math.ceil(len / 3.2)); for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, x = a + (d - a) * f, y = b + (e - b) * f; if (!free(x, y) || (one && c)) continue; q.rec(X(x), Y(y), wet); c++; } }
      if (['bed', 'primary', 'hall'].includes(r.type)) q.sd(X((r.x0 + r.x1) / 2 + 0.75), Y((r.y0 + r.y1) / 2)); }
    for (const e of h.els) if (e.st === st && e.c === 'IfcWall') for (const v of e.voids) if (['int', 'opening', 'entry'].includes(v.kind)) { const ax = e.axis === 'x', far = v.hinge !== 'hi', sd = e.outer ? -e.outer : e.box.y < h.hall[1] ? -1 : 1; ax ? q.sw(X(far ? v.x - 0.2 : v.x + v.w + 0.2), Y(v.y + v.d / 2 + sd * 0.25)) : q.sw(X(v.x + v.w / 2 - (e.outer || 1) * 0.25), Y(v.y - 0.2)); }
    const pn = h.els.find((e) => e.c === 'IfcElectricDistributionBoard'); if (pn.st === st) { const b = pn.parts[0]; q.panel(X(b.x + b.w / 2), Y(b.y + b.d / 2)); p.text(X(b.x) + (h.mirrored ? -0.2 : 0.25), Y(b.y) + 0.05, `${S.electrical} A PANEL`, { h: 0.09, s: RED, a: h.mirrored ? 'end' : 'start' }); }
    legend(p, 'ELECTRICAL LEGEND', [[(x, y) => q.rec(x, y), 'Duplex receptacle (GFCI where tagged)'], [q.light, 'Ceiling light'], [(x, y) => q.sw(x, y), 'Switch'], [q.sd, 'Smoke / carbon monoxide alarm'], [q.panel, 'Service panel']]);
    p.text(9.5, 23, 'Schematic layout. Circuits, load calculation, AFCI/GFCI protection and final locations by a licensed electrician or engineer.', { h: 0.1, a: 'start' });
  });
  layerPlans('P1.', 'plumbing and mechanical plan', 'mech', (p, V, st) => {
    const X = (x) => V.ox + x * V.s, Y = (y) => V.oy - y * V.s, hy = (h.hall[1] + h.hall[2]) / 2, u = h.spaces.find((r) => r.type === 'utility'), ux = (u.x0 + u.x1) / 2, duct = ['central', 'heat-pump'].includes(S.hvac), BL = '#1f4e79', RD = '#a3271b', GN = '#3d6b35', rooms = h.spaces.filter((r) => r.st === st && !['hall', 'stair', 'entry', 'garage'].includes(r.type)), wet = rooms.filter((r) => ['bath', 'half', 'kitchen', 'utility'].includes(r.type)), rise = u.st === st ? null : [ux, hy];
    const L = (pts, o) => p.poly(pts.map(([x, y]) => [X(x), Y(y)]), o), xs = (list) => [...list.map((r) => (r.x0 + r.x1) / 2), ux];
    if (wet.length) { const a = xs(wet); [[0.1, BL, undefined], [-0.02, RD, [0.12, 0.05]], [-0.16, GN, [0.2, 0.06, 0.04, 0.06]]].forEach(([d, c, dash]) => { L([[Math.min(...a), hy + d], [Math.max(...a), hy + d]], { w: 0.016, s: c, d: dash }); for (const r of wet) { const x = (r.x0 + r.x1) / 2 + d * 0.8, f = r.y0 < h.hall[1]; L([[x, hy + d], [x, f ? r.y0 + 1 : r.y1 - 1]], { w: 0.016, s: c, d: dash }); } }); }
    if (duct) { const a = xs(rooms), y = hy + 0.32; L([[Math.min(...a), y], [Math.max(...a), y]], { w: 0.05, s: '#777' }); for (const r of rooms) { const x = r.x0 + (r.x1 - r.x0) * 0.72, f = r.y0 < h.hall[1], e = f ? r.y0 + 0.35 : r.y1 - 0.35; L([[x, y], [x, e]], { w: 0.022, s: '#777' }); p.rect(X(x) - 0.13, Y(e) - 0.06, 0.26, 0.12, { w: 0.012, f: '#fff' }); p.line(X(x) - 0.13, Y(e) - 0.06, X(x) + 0.13, Y(e) + 0.06, { w: 0.008 }); } }
    if (S.hvac === 'radiant') for (const r of rooms) { const pts = [], n = Math.floor((r.y1 - r.y0 - 0.6) / 0.35); for (let i = 0; i <= n; i++) { const y = r.y0 + 0.3 + i * 0.35; pts.push(...(i % 2 ? [[r.x1 - 0.3, y], [r.x0 + 0.3, y]] : [[r.x0 + 0.3, y], [r.x1 - 0.3, y]])); } L(pts, { w: 0.008, s: '#c77' }); }
    if (rise) { p.circ(X(rise[0]), Y(rise[1]), 0.16, { w: 0.016, f: '#fff' }); p.text(X(rise[0]), Y(rise[1]) + 0.04, 'R', { h: 0.12, b: true }); }
    for (const e of h.els) if (e.st === st && ['IfcBoiler', 'IfcUnitaryEquipment'].includes(e.c)) { const b = e.parts[0], x = b.s === 'cyl' ? b.x : b.x + b.w / 2, y = b.s === 'cyl' ? b.y : b.y + b.d / 2; p.circ(X(x), Y(y), 0.13, { w: 0.012, f: '#fff' }); p.text(X(x), Y(y) + 0.035, e.c === 'IfcBoiler' ? 'WH' : 'M', { h: 0.08 }); }
    legend(p, 'PLUMBING AND MECHANICAL LEGEND', [[(x, y) => p.line(x - 0.25, y, x + 0.25, y, { w: 0.016, s: BL }), 'Cold water'], [(x, y) => p.line(x - 0.25, y, x + 0.25, y, { w: 0.016, s: RD, d: [0.12, 0.05] }), 'Hot water'], [(x, y) => p.line(x - 0.25, y, x + 0.25, y, { w: 0.016, s: GN, d: [0.2, 0.06, 0.04, 0.06] }), 'Drain and vent'], ...(duct ? [[(x, y) => p.line(x - 0.25, y, x + 0.25, y, { w: 0.05, s: '#777' }), 'Supply duct and register']] : []), [(x, y) => { p.circ(x, y, 0.13, { w: 0.012 }); p.text(x, y + 0.035, 'WH', { h: 0.08 }); }, `Water heater (${S.waterHeater})`], [(x, y) => { p.circ(x, y, 0.13, { w: 0.012 }); p.text(x, y + 0.035, 'M', { h: 0.08 }); }, `HVAC equipment (${S.hvac})`], [(x, y) => { p.circ(x, y, 0.13, { w: 0.012 }); p.text(x, y + 0.04, 'R', { h: 0.1 }); }, 'Riser between levels']]);
    p.text(9.5, 23, 'Schematic routing. Pipe and duct sizes, venting, returns, gas and heating/cooling loads by licensed trades or engineer.', { h: 0.1, a: 'start' });
  });
  const c = sheets[0].pen; table(c, 21.5, c.index + 0.6, 'SHEET INDEX', [['Sheet', 1.4], ['Title', 8.4]], sheets.map((q) => [q.no, q.title]));
  return sheets;
}
