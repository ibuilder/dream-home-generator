import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { buildHouse, rowKey } from './house-builder.js';
import { toIFC, toIFCJSON } from './ifc-exporter.js';
import { Viewer, feetInches } from './viewer.js';
import { Tools } from './tools.js';
import { Pen, toSVG, toPDF } from './pen.js';
import { plan, makeSheets, sitePlan, siteBounds, ftin } from './drawings.js';
import { price, amenityCost, AMENITIES, RATES } from './budget.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], form = $('#brief'), KEY = 'dream-home-2';
const NUM = ['sqft', 'stories', 'bedrooms', 'bathrooms', 'ceiling', 'electrical', 'garage', 'dormers'], MONEY = ['target', 'region', 'profit', 'contingency', 'grade'], LOT = { lotW: 'w', lotD: 'd', setF: 'front', setR: 'rear', setS: 'side', cover: 'cover', dist: 'dist', shift: 'shift' }, TEXT = ['pname', 'paddr'];
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US'), round = (n) => { const k = n > 1e5 ? 1000 : 100; return usd(Math.round(n / k) * k); };
const fields = () => [...form.elements].filter((f) => f.name);
let step = 0, rates = {}, final = null, rev = 0, adjust = { rows: {}, hall: 0 }, viewer, house, cost;
function all() { const o = {}; for (const f of fields()) o[f.name] = f.type === 'checkbox' ? f.checked : NUM.includes(f.name) ? Number(f.value) : f.value; return o; }
const spec = () => { const o = all(); const l = {}; for (const k in LOT) { l[LOT[k]] = Number(o[k]) || 0; delete o[k]; } for (const k of [...MONEY, ...TEXT]) delete o[k]; return { ...o, adjust, lot: l.w > 0 && l.d > 0 ? l : null }; };
const opts = () => { const n = (k, d) => form[k].value === '' ? d : Number(form[k].value); return { grade: form.grade.value, region: n('region', 100), profit: n('profit', 18), contingency: n('contingency', 10), rates }; };
const store = () => { try { localStorage.setItem(KEY, JSON.stringify({ f: all(), rates, adjust })); } catch { /* storage blocked */ } };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { rates = s.rates || {}; adjust = s.adjust || adjust; for (const f of fields()) if (f.name in s.f) { f.type === 'checkbox' ? f.checked = s.f[f.name] : f.value = s.f[f.name]; if (f.tagName === 'SELECT' && f.selectedIndex < 0) f.selectedIndex = 0; } } } catch { /* first visit */ }

try { viewer = new Viewer($('#viewer')); } catch { $('#problem').hidden = false; $('#problem').textContent = 'This browser could not start 3D graphics (WebGL). Try another browser or turn on hardware acceleration.'; throw new Error('WebGL unavailable'); }
const tools = new Tools(viewer, $('#overlay'), $('#marks'), (n) => { $('#marks-empty').hidden = n > 0; $('#clear').hidden = !n; $('#mark-n').textContent = n ? `(${n})` : ''; if (n) $('#markbox').open = true; });

// --- design ---
function build(keep) {
  const s = spec(), box = $('#problem');
  if (!(s.sqft >= 500 && s.sqft <= 12000)) { box.hidden = false; box.textContent = 'Enter a square footage between 500 and 12,000.'; return false; }
  const h = buildHouse(s);
  if (!h.ok) {
    box.hidden = false; box.replaceChildren(`Those rooms need about ${h.needSqft.toLocaleString()} sq ft on ${s.stories} ${s.stories > 1 ? 'stories' : 'story'}. The model still shows the last home that fit. `);
    if (h.needSqft <= 12000) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-sm btn-dark mt-2 d-block'; b.textContent = `Use ${h.needSqft.toLocaleString()} sq ft`; b.onclick = () => { form.sqft.value = h.needSqft; build(); }; box.append(b); }
    return false;
  }
  box.hidden = true; house = h; tools.clear(); viewer.load(h, keep === true); store(); placeWalls(); site(h);
  $('#walls-reset').hidden = !adjust.hall && !Object.keys(adjust.rows).length;
  const opt = (v, t) => new Option(t, v), floors = h.levels.slice(0, -1);
  $('#level').replaceChildren(opt(-1, 'Whole house'), ...floors.map((l, i) => opt(i, l.name)));
  $('#room').replaceChildren(opt('', 'Go to a room'), ...floors.map((l, i) => { const g = document.createElement('optgroup'); g.label = l.name; h.spaces.forEach((r, k) => r.st === i && g.append(opt(k, r.name))); return g; }));
  $('#summary').textContent = `${s.sqft.toLocaleString()} sq ft, ${feetInches(h.W)} × ${feetInches(h.D)}`;
  planKey = ''; miniKey = ''; money(); if (step === 2) cards(); sync(); return true;
}
function money() {
  cost = price(house, opts()); const s = house.spec;
  $('#total').innerHTML = `<b>${round(cost.total)}</b><small>${usd(cost.total / s.sqft)} per sq ft</small>`;
  if (step === 1 || step === 4) amenities(); if (step === 6) budget();
}
function amenities() { // also fills the rear porch price on the Facade step
  const s = house.spec, o = opts(); if (house.amen !== JSON.stringify(o)) { house.amen = JSON.stringify(o); for (const k in AMENITIES) { const c = amenityCost(s, k, o), el = $(`[data-cost="${k}"]`); el.textContent = 'need' in c ? (c.on ? `needs ${c.need.toLocaleString()} sq ft` : `without it: ${c.need.toLocaleString()} sq ft`) : k === 'garage' && !s.garage ? `2 cars +${round(c.cost)}` : `+${round(c.cost)}`; } }
}
function budget() {
  const t = Number(form.target.value), v = $('#verdict'), diff = t - cost.total; v.replaceChildren(Object.assign(document.createElement('b'), { textContent: round(cost.total) }));
  v.append(t ? diff >= 0 ? `${round(diff)} under your target.` : `${round(-diff)} over your target. ` : 'Set a target to see where you stand.');
  if (t && diff < 0) { const cuts = Object.keys(AMENITIES).filter((k) => house.spec[k]).map((k) => [k, amenityCost(house.spec, k, opts()).cost]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3); if (cuts.length) { const p = document.createElement('div'); p.className = 'mt-2'; p.append('Ways to cut: '); cuts.forEach(([k, c]) => { const b = document.createElement('button'); b.type = 'button'; b.disabled = !!final; b.className = 'btn btn-sm btn-outline-dark me-1 mb-1'; b.textContent = `Drop ${AMENITIES[k].toLowerCase()} (${round(c)})`; b.onclick = () => { form[k].type === 'checkbox' ? form[k].checked = false : form[k].value = 0; build(); }; p.append(b); }); v.append(p); } }
  const rows = [...cost.stages, { name: 'Builder overhead and profit', cost: cost.profit }, { name: 'Contingency', cost: cost.cont }], max = Math.max(...rows.map((r) => r.cost));
  $('#stages').innerHTML = rows.map((r) => `<div class="stagebar"><span>${r.name}</span><span>${round(r.cost)}</span><i style="--w:${100 * r.cost / max}%"></i></div>`).join('');
  if (!$('#lines').contains(document.activeElement)) $('#lines').replaceChildren(...cost.lines.map((l) => { const tr = document.createElement('tr'), i = Object.assign(document.createElement('input'), { type: 'number', min: 0, step: 'any', value: l.rate, className: 'form-control form-control-sm', disabled: !!final }); i.setAttribute('aria-label', `Rate for ${l.label}`); const c = document.createElement('td'); c.textContent = usd(l.cost); i.oninput = (e) => { e.stopPropagation(); const n = Number(i.value); n === RATES[l.id][3] || i.value === '' ? delete rates[l.id] : rates[l.id] = n; money(); c.textContent = usd(cost.lines.find((x) => x.id === l.id)?.cost || 0); store(); }; const td = document.createElement('td'); td.append(i); tr.append(Object.assign(document.createElement('td'), { textContent: l.label }), Object.assign(document.createElement('td'), { textContent: `${Math.round(l.qty * 10) / 10 >= 20 ? Math.round(l.qty).toLocaleString() : Math.round(l.qty * 10) / 10} ${l.unit}` }), td, c); return tr; }));
}

// --- layout choices, each with its own small plans ---
const LAYOUTS = { classic: ['Classic', 'Separate living and dining rooms, kitchen at the back.'], open: ['Open plan', 'Kitchen, dining and living share one great room at the back.'], main: ['Main-floor suite', 'Primary bedroom and bath on the main floor.'] };
const thumb = (h, st) => { const p = new Pen(); plan(p, { s: 1, ox: 0, oy: 0 }, h, st, { simple: true, color: true, t: 0.3 }); const g = st === h.groundLevel, x = g ? h.x0 : 0, w = (g ? h.x1 : h.W) - x; return `<svg viewBox="${x - 0.6} ${-h.D - 0.6} ${w + 1.2} ${h.D + 1.2}">${toSVG(p.c, true).replace(/stroke-width="[\d.]+"/g, 'stroke-width=".6"')}</svg>`; };
function cards() {
  const s = spec(); $('#layouts').replaceChildren(...Object.entries(LAYOUTS).map(([k, [t, d]]) => {
    const b = document.createElement('button'), h = buildHouse({ ...s, layout: k }); b.type = 'button'; b.className = 'plan-card'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', form.layout.value === k); b.disabled = !!final;
    const name = k === 'main' && s.stories === 1 ? 'Split bedrooms' : t, desc = k === 'main' && s.stories === 1 ? 'Primary suite at one end, other bedrooms at the other.' : d;
    b.innerHTML = `<strong>${name}</strong><small>${desc}</small>` + (h.ok ? `<div class="thumbs">${h.levels.slice(0, -1).map((l, i) => l.z >= 0 ? thumb(h, i) : '').join('')}</div><small>${h.ok ? round(price(h, opts()).total) : ''}</small>` : `<small>Needs about ${h.needSqft.toLocaleString()} sq ft</small>`);
    b.onclick = () => { form.layout.value = k; build(); }; return b;
  }));
}

// --- 2D plan laid over the plan camera, so pan, zoom, measure and notes all line up ---
let planKey = '', miniKey = '';
const draw2d = (st, o, h = house) => { const p = new Pen(); plan(p, { s: 1, ox: 0, oy: 0 }, h, st, o); return toSVG(p.c, true); };
viewer.onFrame.push(() => {
  if (!house) return; const v = viewer, svg = $('#plan2d');
  if (v.mode === 'plan') { const c = v.ortho, w = (c.right - c.left) / c.zoom, h = (c.top - c.bottom) / c.zoom; svg.setAttribute('viewBox', `${c.position.x - w / 2} ${c.position.z - h / 2} ${w} ${h}`); if (planKey !== String(v.level)) { planKey = String(v.level); svg.innerHTML = draw2d(v.level, { dims: true, color: true, t: 0.2 }, trial || house); } return; }
  const y = v.persp.position.y - 1.6, st = v.mode === 'walk' ? house.levels.slice(0, -1).reduce((a, l, i) => l.z <= y + 0.6 ? i : a, 0) : v.level < 0 ? house.groundLevel : v.level, m = $('#mini svg');
  if (miniKey !== String(st)) { miniKey = String(st); const g = st === house.groundLevel, x = g ? house.x0 : 0, w = (g ? house.x1 : house.W) - x; m.setAttribute('viewBox', `${x - 0.8} ${-house.D - 0.8} ${w + 1.6} ${house.D + 1.6}`); m.innerHTML = draw2d(st, { simple: true, color: true, t: 0.3 }).replace(/stroke-width="[\d.]+"/g, 'stroke-width=".7"') + '<path id="you" d="M0-.75L.5.5L0 .25L-.5.5Z" fill="#c4472b" stroke="#fff" stroke-width=".1"/>'; }
  const you = m.querySelector('#you'); you.style.display = v.mode === 'walk' ? '' : 'none'; if (v.mode === 'walk') you.setAttribute('transform', `translate(${v.persp.position.x} ${v.persp.position.z}) rotate(${-v.yaw * 180 / Math.PI})`);
});

// --- drag walls on the 2D plan ---
let walls = [], trial = null;
const clone = (a) => ({ rows: { ...a.rows }, hall: a.hall });
function placeWalls() { // one handle per movable wall on every level
  const sel = document.activeElement?.dataset?.wall; walls.forEach((w) => w.el.remove()); walls = [];
  const add = (id, st, axis, label, at, set) => { const el = document.createElement('button'); el.type = 'button'; el.className = 'wall' + (axis === 'y' ? ' y' : ''); el.dataset.wall = id; el.setAttribute('aria-label', `${label}. Drag, or use the arrow keys.`); const w = { el, st, axis, at, set }; $('#overlay').append(el); walls.push(w); bindWall(w); if (id === sel) el.focus({ preventScroll: true }); };
  house.rows.forEach((s, st) => {
    for (const front of [true, false]) { const row = front ? s.front : s.rear, key = rowKey(s.i, front, row), free = row.reduce((a, r) => a + r.w, 0);
      row.slice(1).forEach((b, i) => { const a = row[i]; if (a.type === 'stair' || b.type === 'stair') return;
        add(`${key}#${i}`, st, 'x', `Wall between ${a.name} and ${b.name}`, (h) => { const r = (front ? h.rows[st].front : h.rows[st].rear)[i], x = r.x1 + 0.06, y = front ? 0.2 + (h.hall[0] - 0.2) * 0.72 : h.hall[3] + (h.D - 0.2 - h.hall[3]) * 0.28; return [h.mirrored ? h.W - x : x, y]; },
          (d) => { d = Math.max(a.min - a.w, Math.min(b.w - b.min, snap(a.w + (house.mirrored ? -d : d)) - a.w)); const n = clone(adjust); n.rows[key] = row.map((r, k) => (r.w + (k === i ? d : k === i + 1 ? -d : 0)) / free); return n; }); }); }
    add(`hall${st}`, st, 'y', 'Hall position', (h) => [h.W * 0.5, (h.hall[1] + h.hall[2]) / 2], (d) => { const n = clone(adjust), [lo, hi] = house.hallRange, now = Math.max(lo, Math.min(hi, adjust.hall)); n.hall = Math.max(lo, Math.min(hi, snap(now + d))); return n; });
  });
}
const snap = (m) => Math.round(m / 0.0254) * 0.0254; // whole inches
function bindWall(w) {
  let from = null, next = null; const perPx = () => (viewer.ortho.top - viewer.ortho.bottom) / viewer.ortho.zoom / viewer.el.clientHeight;
  const tryIt = (d) => { next = w.set(d); const h = buildHouse({ ...spec(), adjust: next }); if (!h.ok) { next = null; return; } trial = h; planKey = ''; };
  const done = () => { from = null; trial = null; planKey = ''; if (next) { adjust = next; next = null; build(true); } };
  w.el.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); w.el.setPointerCapture(e.pointerId); from = [e.clientX, e.clientY]; });
  w.el.addEventListener('pointermove', (e) => { if (from) tryIt(w.axis === 'x' ? (e.clientX - from[0]) * perPx() : (from[1] - e.clientY) * perPx()); });
  w.el.addEventListener('pointerup', () => from && done()); w.el.addEventListener('pointercancel', () => { if (from) { next = null; done(); } });
  w.el.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: 1, ArrowDown: -1 }[e.key]; if (!d || (w.axis === 'x') !== /Left|Right/.test(e.key)) return; e.preventDefault(); tryIt(d * 0.0762); done(); });
}
viewer.onFrame.push(() => { const on = viewer.mode === 'plan' && tools.tool === 'walls' && !showing; for (const w of walls) { w.el.hidden = !on || w.st !== viewer.level; if (w.el.hidden) continue; const [x, y] = w.at(trial || house), c = viewer.ortho, k = viewer.el.clientHeight / (c.top - c.bottom) * c.zoom; w.el.style.transform = `translate(${viewer.el.clientWidth / 2 + (x - c.position.x) * k - 20}px,${viewer.el.clientHeight / 2 + (-y - c.position.z) * k - 20}px)`; } });

// --- site ---
function site(h) {
  const l = h.lot; $('#sitebox').hidden = !l; if (!l) return; const [a, b, c, d] = siteBounds(h), p = new Pen(), svg = $('#site');
  sitePlan(p, { s: 1, ox: 0, oy: 0 }, h, Math.max(b - a, d - c) / 45); svg.setAttribute('viewBox', `${a} ${-d} ${b - a} ${d - c}`); svg.innerHTML = toSVG(p.c, true).replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${Math.min(2, w)}"`);
  const z = $('#zoning'), list = (t, cls, items) => { if (!items.length) return; const s = document.createElement('strong'); s.textContent = t; s.className = cls; const ul = document.createElement('ul'); ul.append(...items.map((i) => Object.assign(document.createElement('li'), { textContent: i }))); z.append(s, ul); };
  z.replaceChildren(); if (l.issues.length) list('Does not fit the numbers you entered', 'bad', l.issues); else z.append(Object.assign(document.createElement('strong'), { textContent: 'Fits the numbers you entered.' }));
  list('Also check', '', l.notes); z.append(Object.assign(document.createElement('p'), { className: 'small text-secondary', textContent: `Yards: front ${ftin(Math.max(0, l.yards.front))}, rear ${ftin(Math.max(0, l.yards.rear))}, left ${ftin(Math.max(0, l.yards.left))}, right ${ftin(Math.max(0, l.yards.right))}. Lot coverage ${l.coverage.toFixed(1)}%.` }));
}
{ // drag the house on the lot
  const svg = $('#site'); let s = null;
  svg.addEventListener('pointerdown', (e) => { if (final || !house.lot) return; e.preventDefault(); svg.setPointerCapture(e.pointerId); const v = svg.viewBox.baseVal; s = { x: e.clientX, y: e.clientY, k: Math.max(v.width / svg.clientWidth, v.height / svg.clientHeight) / 0.3048, dist: house.lot.dist / 0.3048, shift: house.lot.shift / 0.3048 }; });
  svg.addEventListener('pointermove', (e) => { if (!s) return; const r = (n) => Math.round(n * 2) / 2; form.shift.value = r(s.shift + (e.clientX - s.x) * s.k); form.dist.value = Math.max(1, r(s.dist - (e.clientY - s.y) * s.k)); s.moved = true; const h = buildHouse(spec()); if (h.ok) { site(h); } });
  for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, () => { if (s?.moved) build(); s = null; });
}

// --- views ---
let sheets = null, sheetNo = 0, showing = false;
function sync() {
  const mode = showing ? 'sheets' : viewer.mode;
  $$('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode)); $$('[data-tool]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tool === tools.tool));
  $('#level').value = viewer.level; $('#level').hidden = mode === 'walk' || showing; $('#level').options[0].disabled = mode === 'plan';
  for (const q of ['#tools', '#room', '#reset']) $(q).hidden = showing; $('#pad').hidden = mode !== 'walk'; $('[data-tool="walls"]').hidden = mode !== 'plan' || !!final; if ((mode !== 'plan' || final) && tools.tool === 'walls') { tools.set('walls'); $$('[data-tool]').forEach((b) => b.setAttribute('aria-pressed', false)); } $('#plan2d').toggleAttribute('hidden', mode !== 'plan'); $('#mini').hidden = mode === 'plan' || showing; $('#sheetview').hidden = !showing; $('#overlay').hidden = showing; viewer.paused = showing;
  const touch = matchMedia('(pointer: coarse)').matches, zoom = touch ? 'pinch to zoom' : 'scroll to zoom';
  $('#hint').textContent = showing ? `Drag to pan, ${zoom}.` : tools.tool === 'measure' ? 'Tap two points. Corners snap.' : tools.tool === 'walls' ? 'Drag a handle to move that wall.' : tools.tool === 'note' ? 'Tap to pin a note, then type it in the list.' : mode === 'walk' ? (touch ? 'Drag to look. Hold the arrows to walk.' : 'Drag to look. W A S D or arrows to walk, Shift to hurry.') : mode === 'plan' ? `Drag to pan, ${zoom}.` : `Drag to turn, ${zoom}.`;
}
function show(m) { showing = m === 'sheets'; if (!showing) { if (m === 'orbit') viewer.level = -1; viewer.setMode(m); } else openSheet(sheetNo); sync(); }
function openSheet(i) { sheetNo = i; const s = $('#sheetview svg'); s.innerHTML = '<rect width="36" height="24" fill="#fff"/>' + toSVG(sheets[i].pen.c); view = [0, 0, 36, 24]; s.setAttribute('viewBox', view.join(' ')); $$('#sheets button').forEach((b, k) => b.toggleAttribute('aria-current', k === i)); }
let view = [0, 0, 36, 24];
{ // pan and zoom for sheets
  const s = $('#sheetview svg'), pts = new Map(), set = () => s.setAttribute('viewBox', view.join(' ')), k = () => Math.max(view[2] / s.clientWidth, view[3] / s.clientHeight);
  const zoom = (f, x, y) => { const r = s.getBoundingClientRect(), q = k(), cx = view[0] + view[2] / 2 + (x - r.left - r.width / 2) * q, cy = view[1] + view[3] / 2 + (y - r.top - r.height / 2) * q, w = Math.min(40, Math.max(2, view[2] * f)), g = w / view[2]; view = [cx - (cx - view[0]) * g, cy - (cy - view[1]) * g, w, view[3] * g]; set(); };
  s.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(e.deltaY * 0.0015), e.clientX, e.clientY); }, { passive: false });
  s.addEventListener('pointerdown', (e) => { s.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); });
  s.addEventListener('pointermove', (e) => { const a = pts.get(e.pointerId); if (!a) return; const b = [e.clientX, e.clientY]; if (pts.size === 1) { view[0] -= (b[0] - a[0]) * k(); view[1] -= (b[1] - a[1]) * k(); set(); } else { const o = [...pts].find(([id]) => id !== e.pointerId)[1], d = (p) => Math.hypot(p[0] - o[0], p[1] - o[1]); zoom(d(a) / Math.max(1, d(b)), (b[0] + o[0]) / 2, (b[1] + o[1]) / 2); } pts.set(e.pointerId, b); });
  for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, (e) => pts.delete(e.pointerId));
}

// --- steps ---
function go(i, focus = true) {
  step = Math.max(0, Math.min(7, i)); $$('[data-step]').forEach((s) => { s.hidden = Number(s.dataset.step) !== step; });
  $$('[data-go]').forEach((b, k) => { b.classList.toggle('done', k < step); k === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
  $('#back').style.visibility = step ? '' : 'hidden'; $('#next').style.visibility = step < 7 ? '' : 'hidden';
  if (house) { if (step === 4 && !showing && viewer.mode === 'plan') show('orbit'); if (step === 2) { cards(); if (!showing && viewer.mode === 'orbit') show('plan'); } money(); }
  if (focus) { $('.panel .body').scrollTop = 0; $(`[data-step="${step}"] h2`).focus({ preventScroll: true }); if (matchMedia('(max-width: 800px)').matches) $('.panel').scrollIntoView(); }
}
$$('[data-go]').forEach((b) => { b.onclick = () => go(Number(b.dataset.go)); }); $('#back').onclick = () => go(step - 1); $('#next').onclick = () => go(step + 1);
let t; form.addEventListener('input', (e) => { const n = e.target.name; if (!n || final) return; if (TEXT.includes(n)) return store(); clearTimeout(t); t = setTimeout(() => { if (MONEY.includes(n)) { house.amen = ''; money(); store(); } else build(); }, 250); });
form.addEventListener('submit', (e) => { e.preventDefault(); if (step < 7) go(step + 1); });
$('#resize').onclick = () => { show('plan'); if (tools.tool !== 'walls') tools.set('walls'); sync(); if (matchMedia('(max-width: 800px)').matches) scrollTo({ top: 0 }); };
$('#walls-reset').onclick = () => { adjust = { rows: {}, hall: 0 }; build(); };
// --- facade looks: each fills in the Facade step, and everything stays editable ---
const LOOKS = {
  'Classic shutters': { exterior: 'brick', sidingColor: 'default', accent: 'none', shutters: 'panel', shutterColor: 'black', shutterSides: 'front', porch: 'portico', columns: 'round', porchRail: false, dormers: 3, trim: true, doorColor: 'red', roof: 'asphalt', windows: 'double-hung' },
  Farmhouse: { exterior: 'vinyl', sidingColor: 'white', accent: 'none', shutters: 'board', shutterColor: 'black', shutterSides: 'front', porch: 'wrap', columns: 'square', porchRail: true, dormers: 0, trim: true, doorColor: 'black', roof: 'metal', windows: 'double-hung' },
  Craftsman: { exterior: 'wood', sidingColor: 'sage', accent: 'base', accentMat: 'stone', shutters: 'none', porch: 'front', columns: 'tapered', porchRail: true, dormers: 2, trim: true, doorColor: 'natural', roof: 'asphalt', windows: 'double-hung' },
  Coastal: { exterior: 'vinyl', sidingColor: 'blue', accent: 'none', shutters: 'louver', shutterColor: 'white', shutterSides: 'all', porch: 'front', columns: 'square', porchRail: true, dormers: 2, trim: true, doorColor: 'navy', roof: 'metal', windows: 'double-hung' },
  'Modern mix': { exterior: 'stucco', sidingColor: 'white', accent: 'first', accentMat: 'wood', shutters: 'none', porch: 'stoop', columns: 'square', porchRail: false, dormers: 0, trim: false, doorColor: 'charcoal', roof: 'metal', windows: 'picture' },
};
$('#looks').append(...Object.entries(LOOKS).map(([n, v]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-sm btn-outline-dark'; b.textContent = n; b.onclick = () => { for (const k in v) form[k].type === 'checkbox' ? form[k].checked = v[k] : form[k].value = v[k]; build(); if (viewer.mode !== 'orbit' && !showing) show('orbit'); }; return b; }));
$('#rates-reset').onclick = () => { rates = {}; money(); store(); };
$$('[data-mode]').forEach((b) => { b.onclick = () => show(b.dataset.mode); }); $('#mini').onclick = () => { const l = viewer.mode === 'walk' ? Number(miniKey) : viewer.level; viewer.level = l; show('plan'); };
$$('[data-tool]').forEach((b) => { b.onclick = () => { tools.set(b.dataset.tool); sync(); }; });
$('#level').onchange = (e) => { tools.cancel(); viewer.setLevel(Number(e.target.value)); };
$('#room').onchange = (e) => { if (e.target.value !== '') { viewer.goTo(house.spaces[e.target.value]); sync(); } e.target.value = ''; e.target.blur(); };
$('#reset').onclick = () => { viewer.mode === 'walk' ? viewer.enterFront() : viewer.home(); };
$('#clear').onclick = () => tools.clear();
document.querySelectorAll('#pad button').forEach((b) => {
  const [k, v] = b.dataset.move.split(':'); const stop = () => { viewer.move[k] = 0; };
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); viewer.move[k] = Number(v); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, stop); b.addEventListener('contextmenu', (e) => e.preventDefault());
});


// --- finalize ---
function lock(on) { for (const f of fields()) f.disabled = on; $$('#looks button').forEach((b) => { b.disabled = on; }); $('#rates-reset').disabled = $('#resize').disabled = $('#walls-reset').disabled = on; $('#draft').hidden = on; $('#final').hidden = !on; $('[data-mode="sheets"]').hidden = !on; }
$('#finalize').onclick = () => {
  clearTimeout(t); if (!build()) { go(0); return; }
  final = { name: form.pname.value.trim() || 'Dream Home', address: form.paddr.value.trim(), rev: ++rev }; store(); sheets = makeSheets(house, final); sheetNo = 0; lock(true);
  $('#issued').textContent = `${final.name}: revision ${rev}, ${sheets.length} sheets`;
  $('#sheets').replaceChildren(...sheets.map((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.append(Object.assign(document.createElement('b'), { textContent: s.no }), s.title); b.onclick = () => { show('sheets'); openSheet(i); if (matchMedia('(max-width: 800px)').matches) scrollTo({ top: 0 }); }; return b; }));
  show('sheets'); if (matchMedia('(max-width: 800px)').matches) scrollTo({ top: 0 });
};
$('#unlock').onclick = () => { final = null; lock(false); show('orbit'); go(0); };
function save(data, name, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); $('#saved').textContent = `${name} created.`; }
const guard = (f) => async () => { try { await f(); } catch (e) { console.error(e); $('#saved').textContent = `Export failed: ${e.message}`; } };
$('#x-pdf').onclick = guard(async () => save(await toPDF(sheets, 36, 24, final.name), 'dream-home-drawings.pdf'));
$('#x-csv').onclick = guard(() => { const q = (v) => `"${String(v).replace(/"/g, '""')}"`, r = [['Stage', 'Item', 'Quantity', 'Unit', 'Unit rate', 'Cost'], ...cost.lines.map((l) => [cost.stages[l.stage].name, l.label, l.qty.toFixed(1), l.unit, l.rate, l.cost.toFixed(0)]), ['', 'Direct cost', '', '', '', cost.direct.toFixed(0)], ['', 'Builder overhead and profit', '', '', '', cost.profit.toFixed(0)], ['', 'Contingency', '', '', '', cost.cont.toFixed(0)], ['', 'Total', '', '', '', cost.total.toFixed(0)]]; save(r.map((x) => x.map(q).join(',')).join('\r\n'), 'dream-home-budget.csv', 'text/csv'); });
$('#x-ifc').onclick = guard(() => save(toIFC(house, tools.export()), 'dream-home.ifc', 'application/x-step'));
$('#x-json').onclick = guard(() => save(toIFCJSON(house, tools.export()), 'dream-home.ifc.json', 'application/json'));
$('#x-glb').onclick = guard(async () => { const v = viewer.groups.map((g) => g.visible); viewer.groups.forEach((g) => { g.visible = true; }); try { save(await new GLTFExporter().parseAsync(viewer.root, { binary: true }), 'dream-home.glb', 'model/gltf-binary'); } finally { viewer.groups.forEach((g, i) => { g.visible = v[i]; }); } });

if (!build()) { form.reset(); adjust = { rows: {}, hall: 0 }; build(); }
go(0, false);
window.dreamHome = { viewer, tools, get house() { return house; }, get cost() { return cost; } };
