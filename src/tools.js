// Measuring and markup notes. Both are placed by tapping the model.
import * as THREE from 'three';
import { feetInches } from './viewer.js';

export class Tools {
  constructor(viewer, layer, list, onChange) {
    Object.assign(this, { viewer, layer, list, onChange, tool: null, measures: [], notes: [], start: null });
    this.group = new THREE.Group(); viewer.scene.add(this.group);
    const c = viewer.canvas; let d = null;
    c.addEventListener('pointerdown', (e) => { d = [e.clientX, e.clientY]; });
    c.addEventListener('pointerup', (e) => { if (d && Math.hypot(e.clientX - d[0], e.clientY - d[1]) < 6) this.tap(e); d = null; }); // a drag is not a tap
    viewer.onFrame.push(() => this.position()); this.render();
  }
  set(tool) { this.tool = this.tool === tool ? null : tool; this.cancel(); this.viewer.canvas.style.cursor = this.tool ? 'crosshair' : ''; return this.tool; }
  cancel() { if (this.start) { this.group.remove(this.start.dot); this.start = null; } }
  clear() { this.cancel(); this.group.clear(); this.measures.forEach((m) => m.el.remove()); this.notes.forEach((n) => n.el.remove()); this.measures = []; this.notes = []; this.render(); }
  dot(p, color) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), new THREE.MeshBasicMaterial({ color, depthTest: false })); m.renderOrder = 9; m.position.copy(p); this.group.add(m); return m; }
  label(cls, text) { const el = document.createElement('div'); el.className = cls; el.textContent = text; this.layer.append(el); return el; }
  snap(hit, e) { // snap to a nearby corner of the face that was tapped
    const r = this.viewer.canvas.getBoundingClientRect(), P = hit.object.geometry.attributes.position; let best = hit.point, d = 14;
    if (hit.object.name === 'Lawn') return hit.point.clone();
    for (let i = 0; i < P.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(P, i); if (v.distanceTo(hit.point) > 1.5) continue; const s = this.viewer.project(v), q = Math.hypot(s.x - e.clientX + r.left, s.y - e.clientY + r.top); if (q < d) { d = q; best = v; } }
    return best.clone();
  }
  tap(e) {
    if (this.tool !== 'measure' && this.tool !== 'note') return; const hit = this.viewer.pick(e); if (!hit) return;
    if (this.tool === 'note') {
      const p = hit.point.clone(), n = { p, text: '', on: hit.object.userData.element || 'Lawn', dot: this.dot(p, 0xc4472b) };
      n.el = this.label('pin', ''); this.notes.push(n); this.render(); this.list.querySelector(`[data-note="${this.notes.length - 1}"]`)?.focus({ preventScroll: true }); return;
    }
    const p = this.snap(hit, e); if (!this.start) { this.start = { p, dot: this.dot(p, 0x0f5c63) }; return; }
    if (this.viewer.mode === 'plan') p.y = this.start.p.y; // plan dimensions are horizontal
    const a = this.start, line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([a.p, p]), new THREE.LineBasicMaterial({ color: 0x0f5c63, depthTest: false })); line.renderOrder = 9; this.group.add(line);
    this.measures.push({ a: a.p, b: p, length: a.p.distanceTo(p), objs: [a.dot, this.dot(p, 0x0f5c63), line], el: this.label('dim', feetInches(a.p.distanceTo(p))) }); this.start = null; this.render();
  }
  position() {
    const put = (el, p) => { const s = this.viewer.project(p); el.style.display = s.on ? '' : 'none'; el.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-50%)`; };
    for (const m of this.measures) put(m.el, m.a.clone().lerp(m.b, 0.5)); for (const n of this.notes) put(n.el, n.p);
  }
  render() {
    this.list.replaceChildren(); const row = (...k) => { const li = document.createElement('li'); li.append(...k); this.list.append(li); };
    const del = (what, f) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-sm btn-link'; b.textContent = 'Remove'; b.setAttribute('aria-label', `Remove ${what}`); b.onclick = () => { f(); this.render(); }; return b; };
    this.measures.forEach((m, i) => { const s = document.createElement('span'); s.textContent = `${feetInches(m.length)} (${m.length.toFixed(2)} m)`; row(s, del('measurement', () => { this.group.remove(...m.objs); m.el.remove(); this.measures.splice(i, 1); })); });
    this.notes.forEach((n, i) => {
      n.el.textContent = i + 1; const t = document.createElement('input'); t.className = 'form-control form-control-sm'; t.value = n.text; t.placeholder = `Note on ${n.on}`; t.setAttribute('aria-label', `Note ${i + 1}`); t.dataset.note = i; t.oninput = () => { n.text = t.value; };
      const b = document.createElement('b'); b.textContent = i + 1; row(b, t, del(`note ${i + 1}`, () => { this.group.remove(n.dot); n.el.remove(); this.notes.splice(i, 1); }));
    });
    this.onChange?.(this.measures.length + this.notes.length);
  }
  export() { return this.notes.map((n) => ({ text: n.text || `Note on ${n.on}`, at: [n.p.x, -n.p.z, n.p.y] })); } // back to Z-up
}
