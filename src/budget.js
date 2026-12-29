// Takes quantities off the model and prices them. Every rate can be edited in the app.
// Rates are planning allowances in US dollars, tuned so an average home lands near NAHB's
// 2024 Cost of Construction Survey ($428,215, with its share per stage) plus an assumed 8% to reach 2026.
import { MATERIALS } from './materials.js';
import { buildHouse } from './house-builder.js';
const SF = 10.7639;
export const STAGES = ['Site and permits', 'Foundation', 'Framing', 'Exterior', 'Mechanical, electrical, plumbing', 'Interior', 'Outdoor and extras'];
// id: [stage, label, unit, rate, 'finish' if the grade affects it]
export const RATES = {
  permits: [0, 'Permits, design and fees', 'sf', 5.5], site: [0, 'Site prep and utility connections', 'ls', 19000],
  slab: [1, 'Footings, stem walls and slab', 'sf', 28], garSlab: [1, 'Garage foundation and slab', 'sf', 15], basement: [1, 'Basement excavation, walls and slab', 'sf', 45],
  extFrame: [2, 'Exterior wall framing and sheathing', 'sf', 11], intFrame: [2, 'Interior wall framing', 'sf', 5], floorFrame: [2, 'Floor framing', 'sf', 11], roofFrame: [2, 'Roof framing', 'sf', 11], stairs: [2, 'Stairs', 'ea', 4200],
  ext_vinyl: [3, 'Vinyl siding', 'sf', 7], ext_wood: [3, 'Wood siding', 'sf', 13], ext_stucco: [3, 'Stucco', 'sf', 11.5], ext_brick: [3, 'Brick veneer', 'sf', 18], ext_stone: [3, 'Stone veneer', 'sf', 32],
  roof_asphalt: [3, 'Asphalt shingle roofing', 'sf', 5.5], roof_metal: [3, 'Metal roofing', 'sf', 13], roof_tile: [3, 'Tile roofing', 'sf', 16], roof_slate: [3, 'Slate roofing', 'sf', 28], roof_flat: [3, 'Membrane roofing', 'sf', 11],
  windows: [3, 'Windows', 'sf', 68, 'finish'], bay: [3, 'Bay window premium', 'ea', 2800], extDoors: [3, 'Exterior and patio doors', 'ea', 2800, 'finish'], garDoors: [3, 'Garage doors with openers', 'ea', 2300], stoop: [3, 'Front stoop', 'sf', 22], porch: [3, 'Covered front porch', 'sf', 62], rearPorch: [3, 'Covered rear porch roof', 'sf', 44], porchRail: [3, 'Porch railing', 'lf', 58], shutters: [3, 'Shutters, per window', 'pair', 270], dormers: [3, 'Dormers', 'ea', 6500], extTrim: [3, 'Exterior trim boards and casings', 'sf', 1.3], paint: [3, 'Custom siding colour', 'sf', 1.1],
  plumb: [4, 'Plumbing rough-in, per fixture group', 'ea', 6200], electric: [4, 'Wiring, devices and lighting', 'sf', 9.5], amp_100: [4, '100 A service', 'ls', 2200], amp_150: [4, '150 A service', 'ls', 2800], amp_200: [4, '200 A service', 'ls', 3500], amp_400: [4, '400 A service', 'ls', 8500],
  wh_tank: [4, 'Tank water heater', 'ls', 1900], wh_tankless: [4, 'Tankless water heater', 'ls', 3800], 'wh_heat-pump': [4, 'Heat pump water heater', 'ls', 4000], wh_solar: [4, 'Solar water heating', 'ls', 9500],
  hvac_central: [4, 'Central air and furnace', 'sf', 8.5], 'hvac_heat-pump': [4, 'Ducted heat pump', 'sf', 9.5], 'hvac_mini-split': [4, 'Mini-splits', 'sf', 9], hvac_radiant: [4, 'Radiant floor heating (no cooling)', 'sf', 14],
  insul: [5, 'Insulation', 'sf', 3.2], drywall: [5, 'Drywall and paint', 'sf', 3.3, 'finish'], trim: [5, 'Trim', 'sf', 3.6, 'finish'], intDoors: [5, 'Interior doors', 'ea', 480, 'finish'],
  floor_hardwood: [5, 'Hardwood flooring', 'sf', 13, 'finish'], floor_tile: [5, 'Tile flooring', 'sf', 15, 'finish'], floor_carpet: [5, 'Carpet', 'sf', 5, 'finish'], floor_laminate: [5, 'Laminate flooring', 'sf', 7, 'finish'], floor_vinyl: [5, 'Vinyl plank flooring', 'sf', 7.5, 'finish'], wetFloor: [5, 'Bathroom tile floors', 'sf', 17, 'finish'],
  kitchen: [5, 'Cabinets and appliances', 'ls', 23000, 'finish'], top_granite: [5, 'Granite countertops', 'sf', 75, 'finish'], top_quartz: [5, 'Quartz countertops', 'sf', 85, 'finish'], top_marble: [5, 'Marble countertops', 'sf', 115, 'finish'], 'top_butcher-block': [5, 'Butcher block countertops', 'sf', 55, 'finish'], top_concrete: [5, 'Concrete countertops', 'sf', 95, 'finish'],
  bath: [5, 'Full bathroom fixtures and tile', 'ea', 7800, 'finish'], half: [5, 'Powder room fixtures', 'ea', 2800, 'finish'], bsmtFinish: [5, 'Basement finishing', 'sf', 24, 'finish'],
  drive: [6, 'Driveway and front walk', 'sf', 10], landscape: [6, 'Basic landscaping', 'ls', 8500], patio: [6, 'Stone patio', 'sf', 24], deck: [6, 'Wood deck', 'sf', 40], pool: [6, 'In-ground concrete pool', 'sf', 190],
  office: [6, 'Office built-ins', 'ls', 2500, 'finish'], game: [6, 'Game room table and lighting', 'ls', 4500], theater: [6, 'Theater screen, sound and seating', 'ls', 14000], thermostat: [6, 'Smart thermostat', 'ls', 350], lighting: [6, 'Smart lighting, per fixture', 'ea', 110], security: [6, 'Security system', 'ls', 2400],
};
export const GRADES = { value: 0.8, standard: 1, premium: 1.45 };

export function takeoff(h) {
  const q = {}, s = h.spec, add = (k, n) => { if (n) q[k] = (q[k] || 0) + n; }, SQ = (m2) => m2 * SF;
  const area = (e) => (e.axis === 'x' ? e.box.w : e.box.d) * e.box.h - e.voids.reduce((a, v) => a + (e.axis === 'x' ? v.w : v.d) * v.h, 0);
  const foot = h.W * h.D, live = foot * s.stories, slope = Math.sqrt(1 + h.pitch ** 2), roof = (h.W + 2 * h.overhang) * (h.D + 2 * h.overhang) * slope + (h.garW ? h.garW * h.garD : 0);
  add('permits', SQ(live)); add('site', 1); add('slab', SQ(foot)); add('garSlab', SQ(h.garW * h.garD)); if (s.basement) { add('basement', SQ(foot)); add('bsmtFinish', SQ(foot)); }
  const stairs = h.els.filter((e) => e.c === 'IfcStair').length; add('stairs', stairs); add('floorFrame', SQ(foot * (s.stories - 1 + (s.basement ? 1 : 0)))); add('roofFrame', SQ(roof));
  let wallIn = 0;
  for (const e of h.els) {
    if (e.c === 'IfcWall' && e.box) {
      const a = SQ(area(e)), under = h.levels[e.st].z < 0;
      if (e.props.IsExternal) { if (!under) { add('extFrame', a); { const full = h.accent && MATERIALS[s.accentMat] && e.mat === s.accentMat, low = e.low ? a * e.low / e.box.h : 0; if (full) add('ext_' + s.accentMat, a); else { add('ext_' + s.exterior, a - low); if (low) add('ext_' + s.accentMat, low); if (h.extMat !== s.exterior) add('paint', a - low); } if (s.trim) add('extTrim', a); } add('insul', a); wallIn += a; } } else if (!under) { add('intFrame', a); wallIn += 2 * a; }
    }
    for (const v of e.voids) {
      const w = e.axis === 'x' ? v.w : v.d;
      if (v.kind === 'window' || v.kind === 'bay') { add('windows', SQ(w * v.h)); if (v.kind === 'bay') add('bay', 1); }
      if (v.kind === 'entry' || v.kind === 'slider') add('extDoors', 1); if (v.kind === 'garage') add('garDoors', w > 4 ? 1.35 : 0.8); if (v.kind === 'int') add('intDoors', 1);
    }
    if (e.name === 'Front porch') add(h.porchType === 'stoop' ? 'stoop' : 'porch', SQ(e.parts.reduce((x, p) => x + p.w * p.d, 0))); if (e.name === 'Rear porch') add('stoop', SQ(e.parts[0].w * e.parts[0].d)); if (e.name === 'Rear porch roof') add('rearPorch', SQ(6 * 3.6)); if (e.name.startsWith('Porch railing')) add('porchRail', Math.max(e.parts[0].w, e.parts[0].d) * 3.28084); if (e.c === 'IfcShadingDevice') add('shutters', 1); if (/^Dormer \d+ roof/.test(e.name)) add('dormers', 1); if (e.name === 'Driveway' || e.name === 'Front walk') add('drive', SQ(e.parts[0].w * e.parts[0].d));
    if (e.name === 'Patio') add('patio', SQ(e.parts[0].w * e.parts[0].d)); if (e.name === 'Deck') add('deck', SQ(e.parts[0].w * 3.6)); if (e.name === 'Pool water') add('pool', SQ(e.parts[0].w * e.parts[0].d));
    if (/countertop|island/.test(e.name)) { const p = e.parts[e.parts.length - 1]; add('top_' + s.countertops, SQ(p.w * p.d)); }
  }
  add('roof_' + s.roof, SQ(roof)); add('insul', SQ(foot)); add('drywall', wallIn + SQ(live)); add('trim', SQ(live));
  const wet = h.spaces.filter((r) => r.type === 'bath' || r.type === 'half'), wetA = wet.reduce((a, r) => a + r.area, 0);
  add('wetFloor', SQ(wetA)); add('floor_' + s.flooring, SQ(h.spaces.filter((r) => h.levels[r.st].z >= 0 && !['bath', 'half', 'garage', 'stair', 'utility'].includes(r.type)).reduce((a, r) => a + r.area, 0)));
  const full = Math.floor(s.bathrooms), half = s.bathrooms % 1 ? 1 : 0; add('bath', full); add('half', half); add('plumb', full + half * 0.5 + 2); add('kitchen', 1);
  const cond = SQ(live + (s.basement ? foot : 0)); add('electric', cond); add('amp_' + s.electrical, 1); add('wh_' + s.waterHeater, 1); add('hvac_' + s.hvac, cond);
  add('landscape', 1); if (s.office) add('office', 1); if (s.gameRoom) add('game', 1); if (s.theater) add('theater', 1);
  if (s.smartThermostat) add('thermostat', 1); if (s.smartLighting) add('lighting', h.els.filter((e) => e.c === 'IfcLightFixture').length); if (s.security) add('security', 1);
  return q;
}
export function price(h, o = {}) { // o: rates overrides, grade, region %, contingency %, profit %
  const q = takeoff(h), g = GRADES[o.grade] ?? 1, loc = (o.region ?? 100) / 100, lines = [];
  for (const id in RATES) { if (!q[id]) continue; const [stage, label, unit, base, fin] = RATES[id], rate = o.rates?.[id] ?? base; lines.push({ id, stage, label, unit, qty: q[id], rate, cost: q[id] * rate * (fin ? g : 1) * loc }); }
  const direct = lines.reduce((a, l) => a + l.cost, 0), profit = direct * (o.profit ?? 18) / 100, cont = (direct + profit) * (o.contingency ?? 10) / 100;
  return { lines, stages: STAGES.map((n, i) => ({ name: n, cost: lines.filter((l) => l.stage === i).reduce((a, l) => a + l.cost, 0) })), direct, profit, cont, total: direct + profit + cont };
}
// What each option adds: price the home with and without it.
export const AMENITIES = { basement: 'Finished basement', garage: 'Garage', pool: 'Swimming pool', deck: 'Deck', patio: 'Patio', rearPorch: 'Covered rear porch', theater: 'Home theater', gameRoom: 'Game room', office: 'Home office', smartLighting: 'Smart lighting', security: 'Security system', smartThermostat: 'Smart thermostat' };
export function amenityCost(spec, key, o) {
  const on = buildHouse({ ...spec, [key]: key === 'garage' ? spec.garage || 2 : true }), off = buildHouse({ ...spec, [key]: key === 'garage' ? 0 : false });
  if (!on.ok) return { need: on.needSqft, on: true }; if (!off.ok) return { need: off.needSqft }; return { cost: price(on, o).total - price(off, o).total };
}
