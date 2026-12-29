// Turns the form answers into a building: storeys, rooms and elements.
// Pure data, no Three.js. Metres, Z up, front of the house at y = 0.
import { MATERIALS } from './materials.js';
const EXT = 0.2, INT = 0.12, SLAB = 0.3, HALL = 1.15, STAIR_W = 2.2, TREAD = 0.254;
const SQFT = 0.09290304;

const ROOM = { // minimum clear width, share of spare width
  living: [3.4, 1.7], kitchen: [2.8, 1.2], dining: [2.6, 1], bed: [2.7, 1.1], primary: [3.2, 1.5],
  bath: [1.7, 0.3], half: [1.4, 0.15], office: [2.3, 0.8], utility: [1.9, 0.3], game: [3.6, 1.6],
  theater: [3.6, 1.5], loft: [2.4, 1], storage: [1.8, 0.8], entry: [1.7, 0.2], stair: [STAIR_W, 0],
};
const panelOf = (pts, m, t = 0.12) => ({ s: 'mesh', v: [...pts, ...pts.map(([x, y, z]) => [x, y, z - t])], f: [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]], m });
const box = (x, y, z, w, d, h, m) => ({ s: 'box', x, y, z, w, d, h, m });
const cyl = (x, y, z, r, h, m) => ({ s: 'cyl', x, y, z, r, h, m });

function program(spec) {
  const levels = Array.from({ length: spec.stories }, () => []);
  const upper = levels.slice(1), g = levels[0], base = spec.basement ? [] : null;
  const add = (l, type, name) => l.push({ type, name });
  const mainPrimary = spec.layout === 'main' && upper.length;
  add(g, 'living', 'Living Room'); add(g, 'kitchen', 'Kitchen'); add(g, 'dining', 'Dining Room');
  for (let i = 0; i < spec.bedrooms; i++)
    add(mainPrimary && !i ? g : upper.length ? upper[(mainPrimary ? i - 1 : i) % upper.length] : g, i ? 'bed' : 'primary', i ? `Bedroom ${i + 1}` : 'Primary Bedroom');
  const full = Math.floor(spec.bathrooms), half = spec.bathrooms % 1 > 0;
  for (let i = 0; i < full; i++) {
    const toGround = !upper.length || (mainPrimary ? i === 0 : full >= 3 && i === full - 1);
    add(toGround ? g : upper[(mainPrimary ? i - 1 : i) % upper.length], 'bath', i ? `Bathroom ${i + 1}` : 'Primary Bath');
  }
  if (half) add(g, 'half', 'Powder Room');
  if (spec.office) add(g, 'office', 'Home Office');
  const fun = base || levels[levels.length - 1];
  if (spec.gameRoom) add(fun, 'game', 'Game Room');
  if (spec.theater) add(fun, 'theater', 'Home Theater');
  add(base || g, 'utility', 'Utility Room');
  return { levels, base };
}

const OPEN = ['living', 'kitchen', 'dining'];
function splitRows(rooms, ground, stair, plan) {
  const front = [], rear = [];
  const w = (r) => r.reduce((a, b) => a + ROOM[b.type][0] + INT, 0);
  if (stair) rear.push({ type: 'stair', name: 'Stair' });
  if (ground) front.push({ type: 'entry', name: 'Entry' });
  const rest = [];
  const great = plan === 'open' ? ['kitchen', 'dining', 'living'] : ['kitchen'];
  for (const t of great) rear.push(...rooms.filter((r) => r.type === t));
  for (const r of rooms) if (!great.includes(r.type)) r.type === 'living' ? front.push(r) : rest.push(r);
  rest.sort((a, b) => ROOM[b.type][0] - ROOM[a.type][0]);
  for (const r of rest) (w(front) <= w(rear) ? front : rear).push(r);
  const real = (row) => row.some((r) => r.type !== 'stair' && r.type !== 'entry');
  if (!real(front)) front.push({ type: ground === null ? 'storage' : 'loft', name: ground === null ? 'Storage' : 'Loft' });
  if (!real(rear)) rear.push({ type: ground === null ? 'storage' : 'loft', name: ground === null ? 'Storage 2' : 'Sitting Area' });
  if (ground) { // one room, entry, then the rest
    const e = front.shift(); front.splice(1, 0, e);
  }
  if (plan === 'main' && !stair) { // one storey: primary suite at one end, other bedrooms at the other
    const rank = (r) => r.type === 'primary' || r.name === 'Primary Bath' ? 9 : r.type === 'bed' || r.type === 'bath' ? 0 : r.type === 'entry' ? 4 : 5;
    front.sort((a, b) => rank(a) - rank(b)); rear.sort((a, b) => rank(a) - rank(b));
  }
  return { front, rear };
}

// Dragged walls are kept as shares of the row, keyed by its rooms, so they survive a size change
export const rowKey = (i, front, row) => `${i}|${front ? 'f' : 'r'}|${row.map((r) => r.name).join(',')}`;
function sizeRow(row, usable, shares) {
  const free = usable - INT * (row.length - 1);
  const min = row.reduce((a, r) => a + ROOM[r.type][0], 0);
  if (min > free + 1e-6) return false;
  const weight = row.reduce((a, r) => a + ROOM[r.type][1], 0) || 1;
  for (const r of row) { r.min = ROOM[r.type][0]; r.w = r.min + (free - min) * ROOM[r.type][1] / weight; }
  if (shares?.length === row.length) {
    row.forEach((r, i) => { r.w = r.type === 'stair' ? STAIR_W : Math.max(r.min, shares[i] * free); });
    const over = row.reduce((a, r) => a + r.w, 0) - free, slack = row.reduce((a, r) => a + (r.type === 'stair' ? 0 : r.w - r.min), 0), grow = row.filter((r) => r.type !== 'stair');
    for (const r of grow) r.w -= over > 0 ? over * (r.w - r.min) / slack : over / grow.length;
  }
  let x = EXT;
  for (const r of row) {
    r.x0 = x; r.x1 = x + r.w; x = r.x1 + INT;
  }
  return true;
}

function layout(spec) {
  const ceil = spec.ceiling * 0.3048, H = ceil + SLAB;
  const hasStair = spec.stories > 1 || spec.basement;
  let n = Math.round(H / 0.18); if (n % 2) n++;
  const m = n / 2 - 1;
  const minRow = hasStair ? Math.max(2.9, m * TREAD + 0.95) : 2.9;
  const minD = 2 * minRow + HALL + 2 * INT + 2 * EXT;
  const A = spec.sqft * SQFT / spec.stories;
  const D = Math.max(minD, Math.min(15, Math.sqrt(A / ({ wide: 1.9, compact: 1 }[spec.shape] || 1.35)))), W = A / D;
  const both = D - 2 * EXT - 2 * INT - HALL, minF = 2.6, minR = hasStair ? m * TREAD + 0.95 : 2.6; // the stair sits in the rear row
  const rdF = Math.max(minF, Math.min(both - minR, both / 2 + (spec.adjust?.hall || 0))), rdR = both - rdF;
  const { levels, base } = program(spec);
  const storeys = [];
  const push = (rooms, i, name) => {
    const rows = splitRows(rooms, i < 0 ? null : i === 0, hasStair, spec.layout);
    const sh = spec.adjust?.rows || {};
    if (!sizeRow(rows.front, W - 2 * EXT, sh[rowKey(i, true, rows.front)]) || !sizeRow(rows.rear, W - 2 * EXT, sh[rowKey(i, false, rows.rear)])) return false;
    storeys.push({ name, z: i * H, i, ...rows });
    return true;
  };
  if (base && !push(base, -1, 'Basement')) return null;
  for (let i = 0; i < levels.length; i++) if (!push(levels[i], i, `Level ${i + 1}`)) return null;
  return { W, D, H, ceil, rdF, rdR, hallRange: [minF - both / 2, both / 2 - minR], storeys, hasStair, n, m };
}

export function buildHouse(spec) {
  const L = layout(spec);
  if (!L) {
    let need = spec.sqft;
    while (need < 40000 && !layout({ ...spec, sqft: need })) need += 50;
    return { ok: false, needSqft: need };
  }
  const { W, D, H, ceil, rdF, rdR, storeys, hasStair, n, m } = L;
  const g = spec.basement ? 1 : 0;
  const els = [], spaces = [];
  const y1 = EXT, hy0 = EXT + rdF, hy1 = hy0 + INT, hy2 = hy1 + HALL, hy3 = hy2 + INT, yr = D - EXT;
  const extMat = MATERIALS[`${spec.exterior}_${spec.sidingColor}`] ? `${spec.exterior}_${spec.sidingColor}` : spec.exterior, topI = spec.stories - 1;
  const add = (c, name, st, parts, o = {}) => { const e = { c, name, st, parts, voids: [], props: {}, ...o }; els.push(e); return e; };
  const modern = spec.homeType === 'modern';

  // --- walls, with doors and windows cut into them ---
  // Front accent: a second material on the base course, the first floor or the whole front
  const accent = spec.accent && spec.accent !== 'none' && spec.accentMat !== spec.exterior ? spec.accent : null;
  const frontMat = (ground) => accent === 'front' || (accent === 'first' && ground) ? spec.accentMat : extMat, base = accent === 'base' ? 0.95 : 0;
  const extWall = (name, st, axis, x, y, len, z, h, outer, mat, low = 0) => {
    const li = 0.05, lo = EXT - li, a = axis === 'x', first = outer < 0;
    const p = (off, t, mm) => a ? box(x, y + off, z, len, t, h, mm) : box(x + off, y, z, t, len, h, mm);
    if (low) return add('IfcWall', name, st, [{ ...p(0, lo, spec.accentMat), h: low }, { ...p(0, lo, mat), z: z + low, h: h - low }, p(lo, li, 'drywall')], { axis, mat, outer, low, box: { x, y, z, w: len, d: EXT, h }, pre: 'SOLIDWALL', props: { IsExternal: true } });
    return add('IfcWall', name, st, first ? [p(0, lo, mat), p(lo, li, 'drywall')] : [p(0, li, 'drywall'), p(li, lo, mat)],
      { axis, mat, outer, box: a ? { x, y, z, w: len, d: EXT, h } : { x, y, z, w: EXT, d: len, h }, pre: 'SOLIDWALL', props: { IsExternal: true } });
  };
  const intWall = (name, st, axis, x, y, len, z, h = ceil, t = INT) => {
    const b = axis === 'x' ? box(x, y, z, len, t, h, 'drywall') : box(x, y, z, t, len, h, 'drywall');
    return add('IfcWall', name, st, [b], { axis, mat: 'drywall', box: b, pre: 'PARTITIONING', props: { IsExternal: false } });
  };
  // at = start along the wall; returns the void
  const cut = (wall, at, z, w, h) => {
    const b = wall.box, v = wall.axis === 'x' ? { x: at, y: b.y, z, w, d: b.d, h } : { x: b.x, y: at, z, w: b.w, d: w, h };
    wall.voids.push(v); return v;
  };
  // builds boxes in wall coordinates: a along, t across (0..1 of thickness centre offset), z up
  const inWall = (wall, v) => (a, off, z, w, th, h, mat) => {
    const c = wall.axis === 'x' ? v.y + v.d / 2 : v.x + v.w / 2;
    return wall.axis === 'x' ? box(v.x + a, c + off - th / 2, v.z + z, w, th, h, mat) : box(c + off - th / 2, v.y + a, v.z + z, th, w, h, mat);
  };
  const windowIn = (wall, at, sill, w, h, name, bay) => {
    const v = cut(wall, at, sill, w, h), p = inWall(wall, v), f = 0.06, s = wall.outer; v.kind = bay ? 'bay' : 'window';
    const parts = [];
    if (bay) {
      const o = s * 0.5; // glazed box projecting 0.5 m
      parts.push(p(0, o, 0, w, f, 0.08, 'trim'), p(0, o, h - 0.08, w, f, 0.08, 'trim'), p(0.04, o, 0.08, w - 0.08, 0.02, h - 0.16, 'glass'));
      for (const a of [0, w / 3 - f / 2, 2 * w / 3 - f / 2, w - f]) parts.push(p(a, o, 0.08, f, f, h - 0.16, 'trim'));
      parts.push(p(0, o / 2, -0.06, w, 0.56, 0.06, 'trim'), p(0, o / 2, h, w, 0.56, 0.06, 'trim'));
      parts.push(p(0, o / 2, 0, 0.02, 0.44, h, 'glass'), p(w - 0.02, o / 2, 0, 0.02, 0.44, h, 'glass'));
    } else {
      parts.push(p(0, 0, 0, w, 0.1, f, 'trim'), p(0, 0, h - f, w, 0.1, f, 'trim'), p(0, 0, f, f, 0.1, h - 2 * f, 'trim'), p(w - f, 0, f, f, 0.1, h - 2 * f, 'trim'));
      parts.push(p(f, 0, f, w - 2 * f, 0.02, h - 2 * f, 'glass'));
      if (/hung/.test(spec.windows)) parts.push(p(f, 0, h / 2 - 0.025, w - 2 * f, 0.06, 0.05, 'trim'));
      if (spec.windows === 'double-hung') parts.push(p(w / 2 - 0.012, 0, f, 0.024, 0.035, h - 2 * f, 'trim'));
      if (spec.windows === 'casement') parts.push(p(w / 2 - 0.03, 0, f, 0.06, 0.06, h - 2 * f, 'trim'));
    }
    if (spec.trim && !bay) { const c = 0.09, o = s * 0.11; parts.push(p(-c, o, -c, w + 2 * c, 0.03, c, 'trim'), p(-c, o, h, w + 2 * c, 0.03, c * 1.3, 'trim'), p(-c, o, 0, c, 0.03, h, 'trim'), p(w, o, 0, c, 0.03, h, 'trim')); }
    v.fill = add('IfcWindow', name, wall.st, parts, { pre: 'WINDOW', size: [w, h], props: { IsExternal: true, WindowStyle: spec.windows } });
  };
  const doorIn = (wall, at, z, w, h, name, kind) => {
    const v = cut(wall, at, z, w, h); Object.assign(v, { kind, hinge: 'lo', side: kind === 'entry' ? 1 : wall.swing || 1 }); if (kind === 'opening') return;
    const p = inWall(wall, v), f = 0.05, parts = [p(0, 0, 0, f, 0.14, h, 'trim'), p(w - f, 0, 0, f, 0.14, h, 'trim'), p(f, 0, h - f, w - 2 * f, 0.14, f, 'trim')];
    if (kind === 'slider') parts.push(p(f, 0.03, 0.03, w / 2, 0.03, h - 0.1, 'glass'), p(w / 2 - 0.03, 0, 0, 0.06, 0.08, h - f, 'trim'));
    else if (kind === 'garage') { for (let i = 0; i < 4; i++) parts.push(p(f, 0, i * (h - f) / 4, w - 2 * f, 0.05, (h - f) / 4 - 0.015, 'trim')); }
    else { // leaf stands open at 90 degrees, so the walkthrough is not blocked
      const side = kind === 'entry' ? 1 : wall.swing || 1, lw = w - 2 * f, b = wall.box, along = wall.axis === 'x';
      const off = side > 0 ? (along ? b.d : b.w) / 2 : -(along ? b.d : b.w) / 2 - lw;
      const mat = kind === 'entry' ? (MATERIALS[`entry_${spec.doorColor}`] ? `entry_${spec.doorColor}` : 'entry') : 'door', c = along ? v.y + v.d / 2 : v.x + v.w / 2;
      parts.push(along ? box(v.x + f, c + off, z, 0.04, lw, h - f, mat) : box(c + off, v.y + f, z, lw, 0.04, h - f, mat));
    }
    v.fill = add('IfcDoor', name, wall.st, parts, { pre: kind === 'garage' ? 'GATE' : 'DOOR', size: [w, h], props: { IsExternal: kind !== 'int' } });
  };

  const garW = [0, 3.8, 6.3, 9.3, 12.3][spec.garage], garD = Math.max(6.4, hy2 + 0.5);
  const porchType = spec.porch || { craftsman: 'front', colonial: 'portico', mediterranean: 'portico' }[spec.homeType] || 'stoop', porch = porchType === 'front' || porchType === 'wrap' ? 2.4 : 1.6, wrap = porchType === 'wrap' ? porch : 0;
  let backDoor = null, entryX = W / 2, util = null;

  storeys.forEach((s, st) => {
    const z = s.z, under = s.i < 0, ground = s.i === 0, mat = under ? 'concrete' : extMat;
    const F = extWall(`${s.name} front wall`, st, 'x', 0, 0, W, z, H, -1, under ? mat : frontMat(ground), ground ? base : 0);
    const R = extWall(`${s.name} rear wall`, st, 'x', 0, yr, W, z, H, 1, mat);
    const Lw = extWall(`${s.name} left wall`, st, 'y', 0, EXT, D - 2 * EXT, z, H, -1, mat);
    const Rw = extWall(`${s.name} right wall`, st, 'y', W - EXT, EXT, D - 2 * EXT, z, H, 1, mat);
    const slab = add('IfcSlab', `${s.name} floor`, st, st === 0
      ? [box(EXT, EXT, z - SLAB, W - 2 * EXT, D - 2 * EXT, SLAB, 'concrete')]
      : [box(EXT, EXT, z - SLAB, W - 2 * EXT, D - 2 * EXT, 0.016, 'drywall'), box(EXT, EXT, z - SLAB + 0.016, W - 2 * EXT, D - 2 * EXT, SLAB - 0.016, 'concrete')], // ceiling board of the storey below
      { axis: 'z', mat: 'concrete', pre: st === 0 ? 'BASESLAB' : 'FLOOR' });
    slab.box = box(EXT, EXT, z - SLAB, W - 2 * EXT, D - 2 * EXT, SLAB);
    if (hasStair && st > 0) slab.voids.push({ x: EXT, y: hy3 - INT, z: z - SLAB, w: STAIR_W, d: yr - hy3 + INT, h: SLAB });

    const head = Math.min(2.15, ceil - 0.2), tall = modern || spec.windows === 'picture';
    const addWindows = (wall, from, to, type, label, small) => {
      if (under || ['utility', 'stair', 'theater', 'entry', 'storage'].includes(type)) return;
      const len = to - from;
      if (small || type === 'bath' || type === 'half') { const w = Math.min(0.7, len - 0.4); if (w > 0.35) windowIn(wall, from + (len - w) / 2, z + head - 0.65, w, 0.65, `${label} window`); return; }
      let w = tall ? 1.7 : 1.1; const k = Math.max(1, Math.floor(len / (w + 1.5))); w = Math.min(w, len / k - 0.5);
      if (w < 0.45) return;
      const h = type === 'kitchen' ? 1.0 : tall ? 1.75 : 1.35, bay = spec.windows === 'bay' && ground && wall === F && type === 'living';
      if (bay) { const bw = Math.min(2.4, len - 0.6); windowIn(wall, from + (len - bw) / 2, z + 0.55, bw, head - 0.55, `${label} bay window`, true); return; }
      for (let i = 0; i < k; i++) windowIn(wall, from + (i + 0.5) * len / k - w / 2, z + head - h, w, h, `${label} window ${i + 1}`);
    };

    for (const [row, front] of [[s.front, true], [s.rear, false]]) {
      const rd = front ? rdF : rdR, ya = front ? y1 : hy3, yb = front ? hy0 : yr, wallY = front ? hy0 : hy2;
      row.forEach((r, i) => {
        const wet = ['bath', 'half', 'utility'].includes(r.type), label = r.name, last = i === row.length - 1;
        const joined = spec.layout === 'open' && ground && OPEN.includes(r.type) && OPEN.includes(row[i + 1]?.type);
        if (i < row.length - 1 && !joined) intWall(`${s.name} partition ${label}`, st, 'y', r.x1, front ? ya : wallY, rd + INT, z);
        if (r.type !== 'stair' && r.type !== 'entry') {
          const hw = intWall(`${label} hall wall`, st, 'x', r.x0, wallY, r.w, z); hw.swing = front ? -1 : 1;
          const open = ['living', 'kitchen', 'dining', 'loft'].includes(r.type);
          const dw = open ? Math.min(1.8, r.w - 0.8) : 0.86;
          doorIn(hw, r.x1 - dw - 0.1, z, dw, Math.min(2.08, ceil - 0.1), `${label} door`, open ? 'opening' : 'int');
        }
        const ext = front ? F : R;
        if (ground && r.type === 'entry') {
          entryX = (r.x0 + r.x1) / 2; doorIn(ext, entryX - 0.5, z, 1.0, 2.13, 'Front door', 'entry');
        } else if (ground && r.type === 'kitchen') {
          const w = 1.8; backDoor = { x: r.x1 - w - 0.15, w }; doorIn(ext, backDoor.x, z, w, 2.08, 'Patio door', 'slider');
          if (r.w > 3.9) windowIn(ext, r.x0 + 0.75, z + head - 1.0, Math.min(1.2, r.w - 3), 1.0, 'Kitchen window');
        } else addWindows(ext, r.x0, r.x1, r.type, label);
        const sideOk = !wet && r.type !== 'kitchen';
        if (last && sideOk) addWindows(Rw, ya, yb, r.type, `${label} side`);
        if (i === 0 && sideOk && !(ground && garW)) addWindows(Lw, ya, yb, r.type, `${label} side`);

        // floor finish and the room itself
        const fm = under || r.type === 'utility' ? (r.type === 'utility' ? 'concrete' : 'floor_' + spec.flooring) : wet ? 'floor_tile' : 'floor_' + spec.flooring;
        const noFloor = r.type === 'stair' && st > 0;
        if (!noFloor) add('IfcCovering', `${label} floor finish`, st, [box(r.x0, ya, z, r.w, rd, 0.012, fm)], { pre: 'FLOORING', mat: fm });
        const sp = { name: label, type: r.type, st, x0: r.x0, x1: r.x1, y0: ya, y1: yb, z, h: ceil, area: r.w * rd };
        spaces.push(sp);
        furnish(sp, front, st);
        if (r.type === 'utility') util = { ...sp, front };
        const lit = r.type !== 'stair';
        if (lit) add('IfcLightFixture', `${label} light`, st, [cyl((r.x0 + r.x1) / 2, (ya + yb) / 2, z + ceil - 0.07, 0.17, 0.07, 'light')], { pre: 'POINTSOURCE', props: { SmartControl: spec.smartLighting } });
      });
    }
    // hall
    add('IfcCovering', `${s.name} hall floor finish`, st, [box(EXT, hy0, z, W - 2 * EXT, hy3 - hy0, 0.011, 'floor_' + spec.flooring)], { pre: 'FLOORING', mat: 'floor_' + spec.flooring });
    spaces.push({ name: `${s.name} Hall`, type: 'hall', st, x0: EXT, x1: W - EXT, y0: hy1, y1: hy2, z, h: ceil, area: (W - 2 * EXT) * HALL });
    const hc = (hy1 + hy2) / 2;
    if (ground && garW) doorIn(Lw, hc - 0.45, z, 0.9, 2.05, 'Garage entry door', 'int');
    else if (!under) windowIn(Lw, hc - 0.35, z + head - 1.2, 0.7, 1.2, `${s.name} hall window left`);
    if (!under) windowIn(Rw, hc - 0.35, z + head - 1.2, 0.7, 1.2, `${s.name} hall window right`);
    for (let k = 1; k <= Math.max(1, Math.round(W / 6)); k++) add('IfcLightFixture', `${s.name} hall light ${k}`, st, [cyl(k * W / (Math.max(1, Math.round(W / 6)) + 1), hc, z + ceil - 0.07, 0.14, 0.07, 'light')], { pre: 'POINTSOURCE', props: { SmartControl: spec.smartLighting } });

    // stair up from this storey
    if (hasStair) {
      const x = EXT, cw = (STAIR_W - 0.1) / 2, r = H / n, yS = hy3, yL = yS + m * TREAD, goesUp = s.i < topI;
      if (goesUp) {
        const parts = [];
        for (let k = 1; k <= m; k++) { const t = Math.min(0.22, k * r); parts.push(box(x, yS + (k - 1) * TREAD, z + k * r - t, cw, TREAD, t, 'timber')); }
        parts.push(box(x, yL, z + (m + 1) * r - 0.22, STAIR_W, yr - yL, 0.22, 'timber'));
        for (let k = 1; k <= m; k++) parts.push(box(x + cw + 0.1, yL - k * TREAD, z + (m + 1 + k) * r - 0.22, cw, TREAD, 0.22, 'timber'));
        add('IfcStair', `Stair ${s.name} to ${storeys[st + 1].name}`, st, parts, { pre: 'HALF_TURN_STAIR', props: { NumberOfRiser: n, RiserHeight: +r.toFixed(4), TreadLength: TREAD } });
        intWall(`${s.name} stair spine`, st, 'y', x + cw, yS, yL - yS, z, H, 0.1);
      } else {
        const rail = (nm, b) => add('IfcRailing', nm, st, [{ ...b, z: z + 0.95, h: 0.06, m: 'timber' }, ...posts(b)], { pre: 'GUARDRAIL' });
        const posts = (b) => { const o = [], a = b.w > b.d, len = a ? b.w : b.d, k = Math.ceil(len / 0.14); for (let i = 0; i <= k; i++) { const u = i * (len - 0.03) / k; o.push(box(a ? b.x + u : b.x + 0.015, a ? b.y + 0.015 : b.y + u, z, 0.03, 0.03, 0.95, 'black')); } return o; };
        rail(`${s.name} stair guard`, { s: 'box', x, y: yS - 0.06, w: cw + 0.05, d: 0.06 });
        rail(`${s.name} stair centre guard`, { s: 'box', x: x + cw + 0.02, y: yS, w: 0.06, d: yL - yS });
      }
    }
  });

  // --- furniture and fixtures: u along the room, v from the exterior wall inward ---
  function furnish(sp, front, st) {
    const w = sp.x1 - sp.x0, rd = sp.y1 - sp.y0, z = sp.z + 0.012, b = (u, v, zz, bw, bd, h, mm) => box(sp.x0 + u, front ? sp.y0 + v : sp.y1 - v - bd, z + zz, bw, bd, h, mm);
    const F = (name, parts, pre = 'USERDEFINED') => add('IfcFurniture', `${sp.name} ${name}`, st, parts, { pre, tag: name });
    const T = (name, parts, pre) => add('IfcSanitaryTerminal', `${sp.name} ${name}`, st, parts, { pre });
    const top = 'top_' + spec.countertops;
    if (sp.type === 'primary' || sp.type === 'bed') {
      const bw = sp.type === 'primary' ? 1.93 : w > 3 ? 1.52 : 1.0, u = Math.max(0.1, (w - bw) / 2);
      F('bed', [b(u, 0.08, 0, bw, 0.08, 1.0, 'timber'), b(u, 0.16, 0.05, bw, 2.0, 0.25, 'timber'), b(u + 0.03, 0.16, 0.3, bw - 0.06, 1.97, 0.25, 'linen'), b(u + 0.12, 0.2, 0.55, bw - 0.24, 0.4, 0.12, 'porcelain')], 'BED');
      if (u > 0.6) F('nightstand', [b(u - 0.52, 0.08, 0, 0.45, 0.4, 0.55, 'timber')], 'TABLE');
    } else if (sp.type === 'living' || sp.type === 'loft') {
      const sw = Math.min(2.1, w - 0.8);
      F('sofa', [b((w - sw) / 2, 0.35, 0.08, sw, 0.9, 0.35, 'fabric'), b((w - sw) / 2, 0.35, 0.43, sw, 0.22, 0.42, 'fabric'), b((w - sw) / 2, 0.57, 0.43, 0.18, 0.68, 0.2, 'fabric'), b((w + sw) / 2 - 0.18, 0.57, 0.43, 0.18, 0.68, 0.2, 'fabric')], 'SOFA');
      F('coffee table', [b(w / 2 - 0.5, 1.6, 0.36, 1.0, 0.5, 0.05, 'timber'), b(w / 2 - 0.42, 1.68, 0, 0.84, 0.34, 0.36, 'black')], 'TABLE');
    } else if (sp.type === 'dining') {
      const tw = Math.min(1.8, w - 1.4), u = (w - tw) / 2, v = rd / 2 - 0.45, p = [b(u, v, 0.71, tw, 0.9, 0.04, 'timber'), b(u + 0.15, v + 0.4, 0, 0.1, 0.1, 0.71, 'timber'), b(u + tw - 0.25, v + 0.4, 0, 0.1, 0.1, 0.71, 'timber')];
      F('table', p, 'TABLE');
      const c = []; for (let i = 0; i < Math.max(1, Math.floor(tw / 0.6)); i++) for (const s of [-0.42, 0.92]) c.push(b(u + 0.1 + i * 0.6, v + s, 0, 0.42, 0.4, 0.45, 'fabric'));
      F('chairs', c, 'CHAIR');
    } else if (sp.type === 'kitchen') {
      const len = rd - 0.95 - 0.85;
      F('base cabinets', [b(0, 0.05, 0.1, 0.6, len, 0.77, 'cabinet'), b(0, 0.05, 0, 0.53, len, 0.1, 'black')]);
      F('countertop', [b(0, 0.02, 0.87, 0.64, len + 0.03, 0.04, top)]);
      els[els.length - 1].props.Countertop = spec.countertops;
      F('wall cabinets', [b(0, 0.3, 1.45, 0.35, len - 0.3, 0.75, 'cabinet')]);
      add('IfcElectricAppliance', 'Refrigerator', st, [b(0, len + 0.1, 0, 0.75, 0.8, 1.78, 'steel')], { pre: 'REFRIGERATOR' });
      T('sink', [b(0.12, 0.05 + len * 0.35, 0.905, 0.4, 0.6, 0.012, 'steel')], 'SINK');
      if (w > 3.7 && rd > 3.4) F('island', [b(1.65, rd / 2 - 0.75, 0, 0.75, 1.4, 0.87, 'cabinet'), b(1.6, rd / 2 - 0.8, 0.87, 0.9, 1.5, 0.04, top)]);
    } else if (sp.type === 'bath' || sp.type === 'half') {
      if (sp.type === 'bath') T('tub', [b(0.02, 0.02, 0, Math.min(1.65, w - 0.04), 0.75, 0.12, 'porcelain'), b(0.02, 0.02, 0.12, Math.min(1.65, w - 0.04), 0.07, 0.4, 'porcelain'), b(0.02, 0.7, 0.12, Math.min(1.65, w - 0.04), 0.07, 0.4, 'porcelain'), b(0.02, 0.09, 0.12, 0.07, 0.61, 0.4, 'porcelain'), b(Math.min(1.67, w - 0.02) - 0.07, 0.09, 0.12, 0.07, 0.61, 0.4, 'porcelain')], 'BATH');
      T('toilet', [b(0.02, 1.0, 0.38, 0.2, 0.42, 0.38, 'porcelain'), b(0.2, 1.03, 0, 0.46, 0.36, 0.42, 'porcelain')], 'TOILETPAN');
      T('vanity', [b(0, 1.65, 0, 0.5, 0.75, 0.82, 'cabinet'), b(0, 1.63, 0.82, 0.52, 0.79, 0.04, 'top_quartz'), b(0.1, 1.82, 0.86, 0.34, 0.42, 0.02, 'porcelain')], 'WASHHANDBASIN');
    } else if (sp.type === 'office') {
      const dw = Math.min(1.5, w - 0.4);
      F('desk', [b(0.15, 0.1, 0.7, dw, 0.7, 0.04, 'timber'), b(0.15, 0.1, 0, 0.05, 0.7, 0.7, 'black'), b(0.1 + dw, 0.1, 0, 0.05, 0.7, 0.7, 'black'), b(0.15 + dw / 2 - 0.3, 0.2, 0.78, 0.6, 0.03, 0.36, 'black')], 'DESK');
      F('chair', [b(0.15 + dw / 2 - 0.25, 0.95, 0.4, 0.5, 0.5, 0.1, 'fabric'), b(0.15 + dw / 2 - 0.25, 1.4, 0.5, 0.5, 0.07, 0.5, 'fabric'), b(0.12 + dw / 2, 1.15, 0, 0.06, 0.06, 0.4, 'black')], 'CHAIR');
    } else if (sp.type === 'game') {
      const tw = Math.min(2.4, w - 1.2), v = rd / 2 - 0.65;
      F('billiard table', [b((w - tw) / 2, v, 0.55, tw, 1.3, 0.25, 'timber'), b((w - tw) / 2 + 0.1, v + 0.1, 0.8, tw - 0.2, 1.1, 0.01, 'felt'), b((w - tw) / 2 + 0.1, v + 0.15, 0, 0.14, 1.0, 0.55, 'timber'), b((w + tw) / 2 - 0.24, v + 0.15, 0, 0.14, 1.0, 0.55, 'timber')], 'TABLE');
    } else if (sp.type === 'theater') {
      const sw = Math.min(3, w - 0.8);
      add('IfcAudioVisualAppliance', 'Theater screen', st, [b((w - sw) / 2, 0.02, 0.8, sw, 0.05, Math.min(1.5, sw * 0.5625), 'black')], { pre: 'DISPLAY' });
      const c = []; for (let i = 0; i < Math.floor(sw / 0.8); i++) { const u = (w - sw) / 2 + i * 0.8 + 0.1; c.push(b(u, rd - 1.75, 0, 0.65, 0.65, 0.42, 'fabric'), b(u, rd - 1.15, 0, 0.65, 0.15, 0.95, 'fabric')); }
      F('seating', c, 'CHAIR');
    }
  }

  // --- utilities ---
  {
    const u = util, z = u.z + 0.012, uw = u.x1 - u.x0, st = u.st;
    const at = (a, v, zz, w, d, h, mm) => box(u.x0 + a, u.front ? u.y0 + v : u.y1 - v - d, z + zz, w, d, h, mm);
    const cy = (a, v, r, zz, h, mm) => cyl(u.x0 + a, u.front ? u.y0 + v : u.y1 - v, z + zz, r, h, mm);
    const amp = spec.electrical, ph = { 100: 0.6, 150: 0.75, 200: 0.9, 400: 1.1 }[amp];
    add('IfcElectricDistributionBoard', `${amp} A electrical panel`, st, [at(0, 1.6, 1.75 - ph, 0.11, amp === 400 ? 0.6 : 0.37, ph, 'grey')], { pre: 'DISTRIBUTIONBOARD', props: { RatedCurrentAmps: amp, NominalVoltage: '120/240 V' } });
    const wh = spec.waterHeater, names = { tank: 'Tank water heater', tankless: 'Tankless water heater', 'heat-pump': 'Heat pump water heater', solar: 'Solar water heater tank' };
    const wp = wh === 'tankless' ? [at(0.15, 0, 1.1, 0.45, 0.25, 0.7, 'trim')] : wh === 'heat-pump' ? [cy(0.4, 0.4, 0.29, 0, 1.25, 'trim'), cy(0.4, 0.4, 0.3, 1.25, 0.4, 'grey')] : [cy(0.4, 0.4, 0.28, 0, 1.45, 'trim'), cy(0.4, 0.4, 0.05, 1.45, 0.4, 'steel')];
    add('IfcBoiler', names[wh], st, wp, { pre: 'WATER', props: { WaterHeaterType: wh } });
    const hv = spec.hvac, right = uw - 0.75;
    const inside = { central: 'Gas furnace', 'heat-pump': 'Air handler', 'mini-split': 'Branch box', radiant: 'Radiant boiler and manifold' }[hv];
    add('IfcUnitaryEquipment', inside, st, [hv === 'mini-split' || hv === 'radiant' ? at(right, 0, 0.9, 0.6, 0.3, 0.8, 'grey') : at(right, 0.1, 0, 0.6, 0.7, 1.4, 'grey')], { pre: hv === 'radiant' ? 'USERDEFINED' : 'AIRHANDLER', tag: inside, props: { HVACSystem: hv } });
    if (hv !== 'radiant') add('IfcUnitaryEquipment', hv === 'central' ? 'Condenser' : 'Outdoor heat pump unit', spec.basement ? 1 : 0, [box(W + 0.5, D * (wrap ? 0.82 : 0.25), -0.15, 0.85, 0.85, 0.08, 'concrete'), box(W + 0.55, D * (wrap ? 0.82 : 0.25) + 0.05, -0.07, 0.75, 0.75, 0.8, 'grey')], { pre: 'AIRCONDITIONINGUNIT', props: { HVACSystem: hv } });
    if (hv === 'mini-split') for (const s of spaces.filter((s) => ['living', 'primary', 'bed', 'office', 'loft'].includes(s.type)))
      add('IfcUnitaryEquipment', `${s.name} wall unit`, s.st, [box(s.x0, (s.y0 + s.y1) / 2 - 0.42, s.z + 2.0, 0.22, 0.85, 0.28, 'trim')], { pre: 'SPLITSYSTEM' });
  }
  if (spec.smartThermostat) add('IfcController', 'Smart thermostat', g, [box(entryX + 1.2 > W - 1 ? W / 2 : W * 0.6, hy2 - 0.025, 1.45, 0.1, 0.025, 0.1, 'black')], { pre: 'PROGRAMMABLE' });
  if (spec.security) {
    add('IfcAudioVisualAppliance', 'Front security camera', g, [box(entryX + 0.75, -0.16, 2.35, 0.09, 0.16, 0.09, 'black')], { pre: 'CAMERA' });
    add('IfcAudioVisualAppliance', 'Rear security camera', g, [box(backDoor.x - 0.2, D, 2.35, 0.09, 0.16, 0.09, 'black')], { pre: 'CAMERA' });
    add('IfcController', 'Security keypad', g, [box(entryX - 0.8, EXT, 1.35, 0.14, 0.025, 0.18, 'black')], { pre: 'PROGRAMMABLE' });
  }

  // --- foundations (assumed 36 in. frost depth without a basement) ---
  const bz = spec.basement ? storeys[0].z : 0, stem = spec.basement ? SLAB : 0.66;
  const strip = (nm, x, y, w, d, top, h) => { // foundation wall with a footing under it
    const along = w > d, fw = 0.5, c = along ? y + d / 2 : x + w / 2;
    add('IfcWall', `${nm} foundation wall`, spec.basement && top < 0 ? 0 : g, [box(x, y, top - h, w, d, h, 'concrete')], { pre: 'SOLIDWALL', mat: 'concrete', foundation: true, props: { IsExternal: true } });
    add('IfcFooting', `${nm} strip footing`, spec.basement && top < 0 ? 0 : g, [along ? box(x - 0.15, c - fw / 2, top - h - 0.25, w + 0.3, fw, 0.25, 'concrete') : box(c - fw / 2, y + 0.15, top - h - 0.25, fw, d - 0.3, 0.25, 'concrete')], { pre: 'STRIP_FOOTING', mat: 'concrete' });
  };
  strip('Front', 0, 0, W, EXT, bz, stem); strip('Rear', 0, yr, W, EXT, bz, stem); strip('Left', 0, EXT, EXT, D - 2 * EXT, bz, stem); strip('Right', W - EXT, EXT, EXT, D - 2 * EXT, bz, stem);
  add('IfcFooting', 'Hall bearing footing front', 0, [box(EXT, hy0 + INT / 2 - 0.25, bz - SLAB - 0.25, W - 2 * EXT, 0.5, 0.25, 'concrete')], { pre: 'STRIP_FOOTING', mat: 'concrete' });
  add('IfcFooting', 'Hall bearing footing rear', 0, [box(EXT, hy2 + INT / 2 - 0.25, bz - SLAB - 0.25, W - 2 * EXT, 0.5, 0.25, 'concrete')], { pre: 'STRIP_FOOTING', mat: 'concrete' });
  if (garW) { strip('Garage front', -garW, 0, garW, EXT, 0, 0.66); strip('Garage rear', -garW, garD - EXT, garW, EXT, 0, 0.66); strip('Garage left', -garW, EXT, EXT, garD - 2 * EXT, 0, 0.66); }

  // --- roof ---
  const Zt = spec.stories * H, rs = storeys.length;
  const flat = modern || spec.roof === 'flat', rm = 'roof_' + spec.roof;
  add('IfcSlab', 'Top ceiling', rs, [box(EXT, EXT, Zt - SLAB, W - 2 * EXT, D - 2 * EXT, SLAB, 'drywall')], { pre: 'ROOF', mat: 'drywall' });
  const form = flat ? 'flat' : { ranch: 'hip', mediterranean: 'hip', colonial: 'gable', craftsman: 'gable' }[spec.homeType];
  const pitch = { ranch: 0.33, mediterranean: 0.36, colonial: 0.67, craftsman: 0.45 }[spec.homeType] || 0;
  const o = { craftsman: 0.7, ranch: 0.6, mediterranean: 0.5 }[spec.homeType] ?? 0.35;
  let peak = Zt;
  if (form === 'flat') {
    add('IfcRoof', 'Flat roof', rs, [box(EXT, EXT, Zt, W - 2 * EXT, D - 2 * EXT, 0.12, rm)], { pre: 'FLAT_ROOF' });
    [['front', 0, 0, W, EXT], ['rear', 0, yr, W, EXT], ['left', 0, EXT, EXT, D - 2 * EXT], ['right', W - EXT, EXT, EXT, D - 2 * EXT]].forEach(([k, x, y, w, d]) =>
      add('IfcWall', `Parapet ${k}`, rs, [box(x, y, Zt, w, d, 0.45, extMat), box(x - (k === 'left' ? 0.03 : 0), y - (k === 'front' ? 0.03 : 0), Zt + 0.45, w + (k === 'left' || k === 'right' ? 0.03 : 0), d + (k === 'front' || k === 'rear' ? 0.03 : 0), 0.05, 'grey')], { pre: 'PARAPET', mat: extMat }));
    peak = Zt + 0.5;
  } else {
    const t = 0.16, x0 = -o, x1 = W + o, ya = -o, yb = D + o, half = form === 'gable' ? (yb - ya) / 2 : Math.min(x1 - x0, yb - ya) / 2;
    const rise = half * pitch, zr = Zt + t + rise; peak = zr;
    let v, f;
    const base = [[x0, ya, Zt], [x1, ya, Zt], [x1, yb, Zt], [x0, yb, Zt], [x0, ya, Zt + t], [x1, ya, Zt + t], [x1, yb, Zt + t], [x0, yb, Zt + t]];
    const sides = [[3, 2, 1, 0], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
    if (form === 'gable') { const c = (ya + yb) / 2; v = [...base, [x0, c, zr], [x1, c, zr]]; f = [...sides, [4, 5, 9, 8], [6, 7, 8, 9], [5, 6, 9], [7, 4, 8]]; }
    else if (x1 - x0 >= yb - ya + 0.01) { const c = (ya + yb) / 2; v = [...base, [x0 + half, c, zr], [x1 - half, c, zr]]; f = [...sides, [4, 5, 9, 8], [6, 7, 8, 9], [5, 6, 9], [7, 4, 8]]; }
    else if (yb - ya >= x1 - x0 + 0.01) { const c = (x0 + x1) / 2; v = [...base, [c, ya + half, zr], [c, yb - half, zr]]; f = [...sides, [4, 5, 8], [5, 6, 9, 8], [6, 7, 9], [7, 4, 8, 9]]; }
    else { v = [...base, [(x0 + x1) / 2, (ya + yb) / 2, zr]]; f = [...sides, [4, 5, 8], [5, 6, 8], [6, 7, 8], [7, 4, 8]]; }
    add('IfcRoof', form === 'gable' ? 'Gable roof' : 'Hip roof', rs, [{ s: 'mesh', v, f, m: rm }], { pre: form === 'gable' ? 'GABLE_ROOF' : 'HIP_ROOF' });
    if (form === 'gable') for (const [nm, xa, xb] of [['left', x0 - 0.03, x0], ['right', x1, x1 + 0.03]]) {
      const c = (ya + yb) / 2, q = half - 0.45, zb = Zt + t + 0.04, zt = zb + q * pitch;
      const tri = (x) => [[x, c - q, zb], [x, c + q, zb], [x, c, zt]];
      add('IfcCovering', `Gable end ${nm}`, rs, [{ s: 'mesh', v: [...tri(xa), ...tri(xb)], f: [[0, 2, 1], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]], m: extMat }], { pre: 'CLADDING', mat: extMat });
    }
  }
  if (spec.waterHeater === 'solar') { // collectors on the rear slope, or tilted on a flat roof
    const k = Math.min(3, Math.max(1, Math.floor((W - 3) / 1.3)));
    for (let i = 0; i < k; i++) {
      const xa = W / 2 - k * 0.6 + i * 1.2, xb = xa + 1.1, sl = flat ? -0.4 : pitch;
      const yA = flat ? D / 2 : D + o - 2.3, yB = flat ? D / 2 + 1.7 : D + o - 0.7;
      const zf = (y) => flat ? Zt + 0.95 + (y - yA) * sl : Zt + 0.16 + (D + o - y) * sl + 0.06;
      const q = (dz) => [[xa, yA, zf(yA) + dz], [xb, yA, zf(yA) + dz], [xb, yB, zf(yB) + dz], [xa, yB, zf(yB) + dz]];
      add('IfcSolarDevice', `Solar thermal collector ${i + 1}`, rs, [{ s: 'mesh', v: [...q(0), ...q(0.08)], f: [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], m: 'solar' }], { pre: 'SOLARCOLLECTOR' });
    }
  }

  // --- dormers on the front slope ---
  if (spec.dormers && (form === 'gable' || (form === 'hip' && W > D + 1))) {
    const slope = (y) => Zt + 0.16 + (y + o) * pitch, yf = 0.9, zb = slope(yf), h = Math.min(1.25, slope(D / 2) - zb - 0.55), w = 1.5, usable = form === 'hip' ? W - D * 0.8 : W;
    if (h > 0.65 && usable > spec.dormers * 1.9) for (let i = 0; i < spec.dormers; i++) {
      const c = W / 2 + (i - (spec.dormers - 1) / 2) * usable / spec.dormers, x = c - w / 2, nm = `Dormer ${i + 1}`, e = 0.15, zr = zb + h + (w / 2 + e) * 0.6, yb = yf + (zr - zb + 0.1) / pitch;
      add('IfcWall', `${nm} walls`, rs, [box(x, yf, zb - 0.25, w, (h + 0.25) / pitch, h + 0.25, extMat)], { pre: 'SOLIDWALL', mat: extMat, props: { IsExternal: true } });
      const side = (s) => { const a = [[c + s * (w / 2 + e), yf - e, zb + h], [c, yf - e, zr], [c, yb, zr], [c + s * (w / 2 + e), yb, zb + h]]; return panelOf(s < 0 ? a : [a[1], a[0], a[3], a[2]], rm, 0.08); };
      add('IfcRoof', `${nm} roof`, rs, [side(-1), side(1)], { pre: 'GABLE_ROOF' });
      const t = (y) => [[x, y, zb + h - 0.02], [x + w, y, zb + h - 0.02], [c, y, zr - 0.13]]; add('IfcCovering', `${nm} gable`, rs, [{ s: 'mesh', v: [...t(yf), ...t(yf + 0.3)], f: [[0, 1, 2], [5, 4, 3], [0, 3, 4, 1], [1, 4, 5, 2], [2, 5, 3, 0]], m: extMat }], { pre: 'CLADDING', mat: extMat });
      const ww = 0.8, hh = h - 0.2, X = c - ww / 2, Y = yf - 0.05, Z = zb + 0.12, f = 0.06, q = (a, z, bw, bh, m, k = 0) => box(X + a, Y - k, Z + z, bw, 0.05 + k, bh, m);
      add('IfcWindow', `${nm} window`, rs, [q(0, 0, ww, f, 'trim', 0.02), q(0, hh - f, ww, f, 'trim', 0.02), q(0, f, f, hh - 2 * f, 'trim', 0.02), q(ww - f, f, f, hh - 2 * f, 'trim', 0.02), q(f, f, ww - 2 * f, hh - 2 * f, 'glass'), q(f, hh / 2 - 0.02, ww - 2 * f, 0.04, 'trim', 0.01), q(ww / 2 - 0.012, f, 0.024, hh - 2 * f, 'trim', 0.01)], { pre: 'WINDOW', size: [ww, hh], props: { IsExternal: true, WindowStyle: 'dormer' } });
    }
  }
  // --- corner and band boards ---
  if (spec.trim && /^(vinyl|wood|stucco)/.test(extMat)) {
    const t = 0.03, c = 0.12, z = 0, h = Zt, B = []; for (const [x, y] of [[-t, -t], [W - c, -t], [-t, D], [W - c, D]]) B.push(box(x, y, z, c + t, t, h, 'trim')); for (const [x, y] of [[-t, 0], [W, 0], [-t, D - c], [W, D - c]]) B.push(box(x, y, z, t, c, h, 'trim'));
    add('IfcCovering', 'Corner boards', g, B, { pre: 'MOLDING', mat: 'trim' });
    for (let i = 1; i <= spec.stories; i++) { const zz = i * H - (i === spec.stories ? 0.26 : 0.14); add('IfcCovering', i === spec.stories ? 'Frieze board' : `Band board ${i}`, g + i - 1, [box(-t, -t, zz, W + 2 * t, t, 0.2, 'trim'), box(-t, D, zz, W + 2 * t, t, 0.2, 'trim'), box(-t, 0, zz, t, D, 0.2, 'trim'), box(W, 0, zz, t, D, 0.2, 'trim')], { pre: 'MOLDING', mat: 'trim' }); }
  }
  // --- garage ---
  const lot = lotSize(spec, porch), drive = lot ? Math.max(1, lot.dist) : 6, walk = Math.min(6, drive);
  const holes = [[0, 0, W, D]], canopies = [];
  if (garW) {
    const x = -garW, gh = 2.75;
    add('IfcSlab', 'Garage slab', g, [box(x, 0, -0.15, garW, garD, 0.15, 'concrete')], { pre: 'BASESLAB', mat: 'concrete' });
    const gf = extWall('Garage front wall', g, 'x', x, 0, garW, 0, gh, -1, frontMat(true), base);
    extWall('Garage rear wall', g, 'x', x, garD - EXT, garW, 0, gh, 1, extMat);
    const gl = extWall('Garage left wall', g, 'y', x, EXT, garD - 2 * EXT, 0, gh, -1, extMat);
    windowIn(gl, garD / 2 - 0.5, 1.1, 1.0, 0.9, 'Garage window');
    const bays = spec.garage === 1 ? [2.7] : spec.garage === 2 ? [4.9] : spec.garage === 3 ? [4.9, 2.6] : [4.9, 4.9];
    const gap = (garW - bays.reduce((a, b) => a + b, 0)) / (bays.length + 1); let gx = x + gap;
    bays.forEach((w, i) => { doorIn(gf, gx, 0, w, 2.15, `Garage door ${i + 1}`, 'garage'); gx += w + gap; });
    add('IfcRoof', 'Garage roof', g, [box(x - 0.3, -0.3, gh, garW + 0.3, garD + 0.6, 0.2, rm)], { pre: 'FLAT_ROOF', garageRoof: true });
    add('IfcLightFixture', 'Garage light', g, [cyl(x + garW / 2, garD / 2, gh - 0.07, 0.2, 0.07, 'light')], { pre: 'POINTSOURCE', props: { SmartControl: spec.smartLighting } });
    spaces.push({ name: `${spec.garage}-Car Garage`, type: 'garage', st: g, x0: x + EXT, x1: 0, y0: EXT, y1: garD - EXT, z: 0, h: gh, area: (garW - EXT) * (garD - 2 * EXT) });
    add('IfcSlab', 'Driveway', g, [box(x + 0.3, -drive, -0.17, garW - 0.6, drive, 0.06, 'concrete')], { pre: 'PAVING', mat: 'concrete' });
    holes.push([x, 0, garW, garD]);
  }

  // --- shutters, sized to fit between neighbouring openings ---
  if (spec.shutters && spec.shutters !== 'none') for (const e of [...els]) {
    if (e.c !== 'IfcWall' || !e.outer || !e.box || (spec.shutterSides !== 'all' && !(e.axis === 'x' && e.outer < 0))) continue;
    const ax = e.axis === 'x', a0 = ax ? e.box.x : e.box.y, a1 = a0 + (ax ? e.box.w : e.box.d), V = e.voids.map((v) => ({ v, a: ax ? v.x : v.y, b: ax ? v.x + v.w : v.y + v.d })).sort((p, q) => p.a - q.a), face = ax ? (e.outer < 0 ? e.box.y : e.box.y + EXT) : (e.outer < 0 ? e.box.x : e.box.x + EXT), cs = spec.trim ? 0.09 : 0, m = MATERIALS[`shutter_${spec.shutterColor}`] ? `shutter_${spec.shutterColor}` : 'shutter_black';
    V.forEach(({ v, a, b }, i) => {
      if (v.kind !== 'window') return; const L = i ? (a - V[i - 1].b) / 2 : a - a0 - 0.13, R = i < V.length - 1 ? (V[i + 1].a - b) / 2 : a1 - b - 0.13, w = Math.min((b - a) / 2, 0.45, L - cs - 0.02, R - cs - 0.02), h = v.h; if (w < 0.16) return;
      const T = 0.04, P = (u, z, l, hh, t) => { const n = e.outer < 0 ? face - t : face; return ax ? box(u, n, v.z + z, l, t, hh, m) : box(n, u, v.z + z, t, l, hh, m); };
      const one = (u) => { const f = 0.05, parts = [P(u, 0, w, h, 0.02)];
        if (spec.shutters === 'board') { const k = Math.max(2, Math.round(w / 0.13)); for (let j = 0; j < k; j++) parts.push(P(u + j * w / k + 0.004, 0, w / k - 0.008, h, 0.032)); parts.push(P(u + 0.01, h * 0.14, w - 0.02, 0.08, 0.055), P(u + 0.01, h * 0.86 - 0.08, w - 0.02, 0.08, 0.055)); return parts; }
        parts.push(P(u, 0, f, h, T), P(u + w - f, 0, f, h, T), P(u + f, 0, w - 2 * f, f, T), P(u + f, h - f, w - 2 * f, f, T), P(u + f, h / 2 - f / 2, w - 2 * f, f, T));
        for (const [z0, z1] of [[f, h / 2 - f / 2], [h / 2 + f / 2, h - f]]) if (spec.shutters === 'panel') { if (z1 - z0 > 0.1 && w > 0.2) parts.push(P(u + f + 0.025, z0 + 0.025, w - 2 * f - 0.05, z1 - z0 - 0.05, 0.034)); } else { const k = Math.max(1, Math.floor((z1 - z0) / 0.055)); for (let j = 0; j < k; j++) parts.push(P(u + f, z0 + j * (z1 - z0) / k + 0.008, w - 2 * f, 0.026, 0.034)); }
        return parts; };
      add('IfcShadingDevice', `${v.fill.name} shutters`, e.st, [...one(a - cs - w - 0.01), ...one(b + cs + 0.01)], { pre: 'SHUTTER', mat: m, props: { ShutterStyle: spec.shutters } });
    });
  }

  // --- porch, patio, deck, pool ---
  {
    const style = spec.homeType, wide = porchType === 'front' || porchType === 'wrap', pd = porch, pw = wide ? W + wrap : 2.6, px = wide ? 0 : Math.max(0, Math.min(W - pw, entryX - pw / 2)), side = wrap ? D * 0.62 : 0;
    const slabs = [box(px, -pd, -0.15, pw, pd, 0.15, 'concrete')]; if (wrap) slabs.push(box(W, 0, -0.15, wrap, side, 0.15, 'concrete'));
    add('IfcSlab', 'Front porch', g, slabs, { pre: 'LANDING', mat: 'concrete' });
    if (walk - pd > 0.3) add('IfcSlab', 'Front walk', g, [box(entryX - 0.6, -walk, -0.17, 1.2, walk - pd, 0.06, 'concrete')], { pre: 'PAVING', mat: 'concrete' });
    // sloped roof panel with thickness; corners listed counter-clockwise from above
    const panel = panelOf;
    const colStyle = spec.columns || (style === 'craftsman' ? 'tapered' : 'round'), pierMat = MATERIALS[spec.accentMat] && accent ? spec.accentMat : 'stone', top = 2.4;
    const column = (nm, cx, cy) => { // centre point
      add('IfcFooting', `${nm} pad footing`, g, [box(cx - 0.3, cy - 0.3, -0.91, 0.6, 0.6, 0.25, 'concrete'), box(cx - 0.15, cy - 0.15, -0.66, 0.3, 0.3, 0.51, 'concrete')], { pre: 'PAD_FOOTING', mat: 'concrete' });
      if (colStyle === 'round') { add('IfcColumn', nm, g, [cyl(cx, cy, 0, 0.1, top, 'trim')], { pre: 'COLUMN' }); return; }
      if (colStyle === 'square') { add('IfcColumn', nm, g, [box(cx - 0.09, cy - 0.09, 0, 0.18, 0.18, top, 'trim'), box(cx - 0.12, cy - 0.12, 0, 0.24, 0.24, 0.15, 'trim'), box(cx - 0.12, cy - 0.12, top - 0.1, 0.24, 0.24, 0.1, 'trim')], { pre: 'COLUMN' }); return; }
      add('IfcColumn', `${nm} pier`, g, [box(cx - 0.22, cy - 0.22, 0, 0.44, 0.44, 0.9, pierMat), box(cx - 0.25, cy - 0.25, 0.9, 0.5, 0.5, 0.07, 'concrete')], { pre: 'COLUMN' });
      const q = (r, z) => [[cx - r, cy - r, z], [cx + r, cy - r, z], [cx + r, cy + r, z], [cx - r, cy + r, z]];
      add('IfcColumn', nm, g, [{ s: 'mesh', v: [...q(0.08, top), ...q(0.14, 0.97)], f: [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]], m: 'trim' }], { pre: 'COLUMN' });
    };
    const rails = []; const rail = (x1, y1, x2, y2) => { const ax = Math.abs(x2 - x1) > Math.abs(y2 - y1), len = ax ? x2 - x1 : y2 - y1; if (len < 0.4) return; const b = (o, z, l, t, h) => ax ? box(x1 + o, y1 - t / 2, z, l, t, h, 'trim') : box(x1 - t / 2, y1 + o, z, t, l, h, 'trim'); const parts = [b(0, 0.87, len, 0.08, 0.05), b(0, 0.1, len, 0.05, 0.05)], k = Math.round(len / 0.13); for (let i = 1; i < k; i++) parts.push(b(i * len / k - 0.015, 0.15, 0.03, 0.03, 0.72)); rails.push(parts); };
    const inset = colStyle === 'tapered' ? 0.27 : 0.17;
    const run = (nm, ends, at) => { let n = 0; for (const [a, b] of ends) column(`${nm} ${++n}`, ...at(a, b)); };
    if (porchType === 'portico') {
      run('Porch column', [[px + inset, 0], [px + pw - inset, 0]], (a) => [a, -pd + inset]); const e = 0.2, zb = top + 0.18;
      add('IfcBeam', 'Porch beam', g, [box(px, -pd, top, pw, 0.18, 0.18, 'trim'), box(px, -pd + 0.18, top, 0.18, pd - 0.18, 0.18, 'trim'), box(px + pw - 0.18, -pd + 0.18, top, 0.18, pd - 0.18, 0.18, 'trim')], { pre: 'BEAM' });
      if (!flat && spec.stories > 1) { // gabled portico
        const xa = px - e, xb = px + pw + e, ya = -pd - e, c = px + pw / 2, zr = zb + (xb - xa) / 2 * 0.5;
        add('IfcRoof', 'Porch roof', g, [panel([[xa, ya, zb + 0.12], [c, ya, zr + 0.12], [c, 0, zr + 0.12], [xa, 0, zb + 0.12]], rm), panel([[c, ya, zr + 0.12], [xb, ya, zb + 0.12], [xb, 0, zb + 0.12], [c, 0, zr + 0.12]], rm)], { pre: 'GABLE_ROOF' });
        const t = (yy) => [[xa + 0.2, yy, zb], [xb - 0.2, yy, zb], [c, yy, zr - 0.1]]; add('IfcCovering', 'Porch pediment', g, [{ s: 'mesh', v: [...t(-pd), ...t(-pd + 0.06)], f: [[0, 1, 2], [5, 4, 3], [0, 3, 4, 1], [1, 4, 5, 2], [2, 5, 3, 0]], m: 'trim' }], { pre: 'CLADDING', mat: 'trim' });
      } else add('IfcRoof', 'Porch roof', g, [panel([[px - e, -pd - e, zb + 0.12], [px + pw + e, -pd - e, zb + 0.12], [px + pw + e, 0, zb + 0.2], [px - e, 0, zb + 0.2]], rm)], { pre: 'SHED_ROOF' });
      canopies.push([px - e, -pd - e, pw + 2 * e, pd + e]);
    } else if (wide) {
      const e = 0.25, zl = top + 0.3, zt = Math.min(3.05, H - 0.02), X = pw, ya = -pd - e, xb = W + wrap + (wrap ? e : 0.0), n = Math.max(2, Math.round((pw - 2 * inset) / 2.7)), xs = [];
      for (let i = 0; i <= n; i++) xs.push(inset + i * (pw - 2 * inset) / n);
      let near = xs.reduce((a, c, i) => Math.abs(c - entryX) < Math.abs(xs[a] - entryX) ? i : a, 0); // keep the front door clear
      if (Math.abs(xs[near] - entryX) < 0.85 && near > 0 && near < n) xs[near] = entryX + (xs[near] < entryX ? -0.85 : 0.85);
      let k = 0; for (const x of xs) column(`Porch column ${++k}`, x, -pd + inset);
      if (spec.porchRail) { for (let i = 0; i < n; i++) { const a = xs[i] + inset - 0.05, b = xs[i + 1] - inset + 0.05; if (a < entryX + 0.6 && b > entryX - 0.6) { rail(a, -pd + inset, entryX - 0.7, -pd + inset); rail(entryX + 0.7, -pd + inset, b, -pd + inset); } else rail(a, -pd + inset, b, -pd + inset); } rail(inset - 0.05, -pd + 2 * inset, inset - 0.05, -0.02); }
      const beams = [box(0, -pd, top, pw, 0.18, 0.2, 'trim')];
      if (wrap) { const ny = Math.max(1, Math.round((side + pd - 2 * inset) / 2.7)), ys = []; for (let i = 1; i <= ny; i++) ys.push(-pd + inset + i * (side + pd - 2 * inset) / ny); ys.forEach((y) => column(`Porch column ${++k}`, pw - inset, y)); if (spec.porchRail) [-pd + inset, ...ys].slice(0, -1).forEach((y, i) => rail(pw - inset, y + inset - 0.05, pw - inset, ys[i] - inset + 0.05)); beams.push(box(pw - 0.18, -pd + 0.18, top, 0.18, side + pd - 0.18, 0.2, 'trim')); }
      else if (spec.porchRail) rail(pw - inset + 0.05, -pd + 2 * inset, pw - inset + 0.05, -0.02);
      add('IfcBeam', 'Porch beam', g, beams, { pre: 'BEAM' });
      const roofs = [wrap ? panel([[0, ya, zl], [xb, ya, zl], [W, 0, zt], [0, 0, zt]], rm) : panel([[0, ya, zl], [W, ya, zl], [W, 0, zt], [0, 0, zt]], rm)];
      if (wrap) roofs.push(panel([[W, 0, zt], [xb, ya, zl], [xb, side + e, zl], [W, side + e, zt]], rm)); add('IfcRoof', 'Porch roof', g, roofs, { pre: 'SHED_ROOF' });
      canopies.push([0, ya, xb, pd + e]); if (wrap) canopies.push([W, 0, wrap + e, side + e]);
    }
    if (rails.length) rails.forEach((parts, i) => add('IfcRailing', `Porch railing ${i + 1}`, g, parts, { pre: 'GUARDRAIL' }));
    let y = D; const w0 = Math.min(W, 6), bx = Math.max(0, Math.min(W - w0, backDoor.x + backDoor.w / 2 - w0 / 2));
    if (spec.deck) {
      const parts = []; for (let i = 0; i < Math.round(3.6 / 0.15); i++) parts.push(box(bx, y + i * 0.15, -0.04, w0, 0.142, 0.03, 'timber'));
      parts.push(box(bx, y, -0.15, w0, 0.1, 0.11, 'timber'), box(bx, y + 3.5, -0.15, w0, 0.1, 0.11, 'timber'));
      add('IfcSlab', 'Deck', g, parts, { pre: 'FLOOR', mat: 'timber' }); y += 3.6;
    }
    if (spec.patio) {
      add('IfcSlab', 'Patio', g, [box(bx, y, -0.15, w0, 3.6, spec.deck ? 0.05 : 0.14, 'stone')], { pre: 'PAVING', mat: 'stone' });
      const z = spec.deck ? -0.1 : -0.01, c = bx + w0 / 2;
      add('IfcFurniture', 'Patio table', g, [cyl(c, y + 1.9, z + 0.7, 0.6, 0.04, 'timber'), cyl(c, y + 1.9, z, 0.05, 0.7, 'black')], { pre: 'TABLE' });
      add('IfcFurniture', 'Patio chairs', g, [[-1.05, 1.7], [0.65, 1.7], [-0.2, 0.75], [-0.2, 2.65]].map(([a, b]) => box(c + a, y + b, z, 0.42, 0.42, 0.44, 'timber')), { pre: 'CHAIR' });
      y += 3.6;
    }
    if (spec.rearPorch) { // covered porch over the first 3.6 m behind the house
      const d = 3.6, zl = top + 0.3, zt = Math.min(3.05, H - 0.02), e = 0.25, n = Math.max(2, Math.round(w0 / 3));
      if (!spec.deck && !spec.patio) { add('IfcSlab', 'Rear porch', g, [box(bx, D, -0.15, w0, d, 0.14, 'concrete')], { pre: 'PAVING', mat: 'concrete' }); y += d; }
      for (let i = 0; i <= n; i++) column(`Rear porch column ${i + 1}`, bx + inset + i * (w0 - 2 * inset) / n, D + d - inset);
      add('IfcBeam', 'Rear porch beam', g, [box(bx, D + d - 0.18, top, w0, 0.18, 0.2, 'trim')], { pre: 'BEAM' });
      add('IfcRoof', 'Rear porch roof', g, [panel([[bx - e, D, zt], [bx + w0 + e, D, zt], [bx + w0 + e, D + d + e, zl], [bx - e, D + d + e, zl]], rm)], { pre: 'SHED_ROOF' }); canopies.push([bx - e, D, w0 + 2 * e, d + e]);
    }
    if (spec.pool) {
      y += 1.2; const pl = 8.5, pwid = 4.2, x = W / 2 - pl / 2, t = 0.25, dp = 1.5;
      add('IfcSlab', 'Pool deck', g, [box(x - 1.1, y - 1.1, -0.15, pl + 2.2, 1.1 - t, 0.06, 'stone'), box(x - 1.1, y + pwid + t, -0.15, pl + 2.2, 1.1 - t, 0.06, 'stone'), box(x - 1.1, y - t, -0.15, 1.1 - t, pwid + 2 * t, 0.06, 'stone'), box(x + pl + t, y - t, -0.15, 1.1 - t, pwid + 2 * t, 0.06, 'stone')], { pre: 'PAVING', mat: 'stone' });
      add('IfcBuildingElementProxy', 'Swimming pool shell', g, [box(x - t, y - t, -dp - t, pl + 2 * t, pwid + 2 * t, t, 'concrete'), box(x - t, y - t, -dp, pl + 2 * t, t, dp - 0.09, 'concrete'), box(x - t, y + pwid, -dp, pl + 2 * t, t, dp - 0.09, 'concrete'), box(x - t, y, -dp, t, pwid, dp - 0.09, 'concrete'), box(x + pl, y, -dp, t, pwid, dp - 0.09, 'concrete')], { pre: 'USERDEFINED', tag: 'Swimming pool' });
      add('IfcBuildingElementProxy', 'Pool water', g, [box(x, y, -dp, pl, pwid, dp - 0.25, 'water')], { pre: 'USERDEFINED', tag: 'Water' });
      holes.push([x - t, y - t, pl + 2 * t, pwid + 2 * t]); y += pwid + 1.5;
    }
  }
  const levels = [...storeys.map((s) => ({ name: s.name, z: s.z })), { name: 'Roof', z: Zt }];
  const house = { ok: true, spec, els, spaces, levels, holes, W, D, H, ceil, peak, garW, garD: garW ? garD : 0, groundLevel: g, entryX, form, pitch, overhang: form === 'flat' ? 0 : o, porch, hall: [hy0, hy1, hy2, hy3], x0: -garW, x1: W + wrap, garLeft: garW > 0 && !spec.mirror, porchType, canopies, extMat, accent, hasStair, hallRange: L.hallRange, rows: storeys.map((s) => ({ i: s.i, front: s.front, rear: s.rear })) };
  for (const e of els) for (const v of e.voids) { v.host = e; if (v.fill) v.fill.void = v; }
  if (spec.mirror) mirror(house);
  if (lot) house.lot = placeLot(house, lot);
  return house;
}

function mirror(h) { // flip left to right
  const W = h.W, seen = new Set();
  const fx = (b) => { if (!b || seen.has(b)) return; seen.add(b); if (b.s === 'mesh') { b.v = b.v.map(([x, y, z]) => [W - x, y, z]); b.f = b.f.map((f) => [...f].reverse()); } else b.x = b.s === 'cyl' ? W - b.x : W - b.x - b.w; };
  for (const e of h.els) {
    e.parts.forEach(fx); fx(e.box); if (e.axis === 'y' && e.outer) e.outer *= -1;
    for (const v of e.voids) { fx(v); if (e.axis === 'x') v.hinge = 'hi'; else if (v.side) v.side *= -1; }
  }
  for (const s of h.spaces) [s.x0, s.x1] = [W - s.x1, W - s.x0];
  h.canopies = h.canopies.map(([x, y, w, d]) => [W - x - w, y, w, d]); h.holes = h.holes.map(([x, y, w, d]) => [W - x - w, y, w, d]); h.entryX = W - h.entryX; [h.x0, h.x1] = [W - h.x1, W - h.x0]; h.mirrored = true;
}

// --- lot, setbacks and coverage (entered in feet, kept in metres) ---
const M = 0.3048;
function lotSize(spec, porch) {
  const l = spec.lot; if (!l) return null; const f = (k) => (l[k] || 0) * M;
  return { w: f('w'), d: f('d'), front: f('front'), side: f('side'), rear: f('rear'), shift: f('shift'), dist: l.dist > 0 ? f('dist') : f('front') + porch, cover: l.cover || 0 };
}
function placeLot(h, l) {
  const x = (h.x0 + h.x1) / 2 - l.shift - l.w / 2, y = -l.dist, S = h.spec, porches = h.els.filter((e) => /porch$/.test(e.name)).flatMap((e) => e.parts), porch = { d: h.porch };
  const yards = { front: l.dist, rear: l.d - l.dist - h.D, left: h.x0 - x, right: x + l.w - h.x1 };
  const coverage = 100 * (h.W * h.D + h.garW * h.garD + porches.reduce((a, p) => a + p.w * p.d, 0)) / (l.w * l.d), issues = [], notes = [], ft = (m) => `${(m / M).toFixed(1)} ft`;
  for (const [k, need] of [['front', l.front], ['rear', l.rear], ['left', l.side], ['right', l.side]]) {
    const n = k === 'left' || k === 'right' ? `${k} side` : k;
    if (yards[k] < -0.005) issues.push(`The house crosses the ${n} property line by ${ft(-yards[k])}.`); else if (yards[k] < need - 0.005) issues.push(`The ${n} yard is ${ft(yards[k])}. The setback is ${ft(need)}.`);
  }
  if (l.cover && coverage > l.cover + 0.05) issues.push(`Buildings cover ${coverage.toFixed(1)}% of the lot. The limit is ${l.cover}%.`);
  if (yards.front - porch.d < l.front - 0.005 && yards.front >= l.front) notes.push('The front porch reaches into the front setback. Some codes allow this.');
  const back = Math.max(h.D, ...h.els.filter((e) => ['Deck', 'Patio', 'Pool deck'].includes(e.name)).flatMap((e) => e.parts.map((p) => p.y + p.d))), rearLine = l.d - l.dist;
  const px = h.els.filter((e) => e.name === 'Pool deck').flatMap((e) => e.parts), pl = Math.min(...px.map((p) => p.x)), pr = Math.max(...px.map((p) => p.x + p.w));
  if (back > rearLine + 0.005) issues.push(`The ${S.pool ? 'pool' : S.patio ? 'patio' : 'deck'} crosses the rear property line by ${ft(back - rearLine)}.`); else if (back > rearLine - l.rear + 0.005 && back > h.D) notes.push(`The ${S.pool ? 'pool' : S.patio ? 'patio' : 'deck'} is inside the rear setback. Check the rules for accessory structures.`);
  if (px.length && (pl < x || pr > x + l.w)) issues.push('The pool deck crosses a side property line.');
  return { ...l, x, y, yards, coverage, issues, notes };
}
