// Camera modes: orbit (3D), floor plan, and first-person walkthrough.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildScene, buildGround } from './scene-builder.js';

const EYE = 1.62, STEP = 0.45;
export const feetInches = (m) => { let i = Math.round(m / 0.0254); return `${Math.floor(i / 12)}'-${i % 12}"`; };

export class Viewer {
  constructor(el) {
    this.el = el; this.mode = 'orbit'; this.level = -1; this.keys = {}; this.move = { f: 0, s: 0 }; this.onFrame = [];
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.15;
    this.canvas = this.renderer.domElement; this.canvas.setAttribute('aria-label', '3D model of the home'); el.prepend(this.canvas);
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0xcfdfe6); this.scene.fog = new THREE.Fog(0xcfdfe6, 60, 160);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c6, 2.3));
    this.sun = new THREE.DirectionalLight(0xfff1dc, 2.6); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.normalBias = 0.05; this.scene.add(this.sun, this.sun.target);
    this.persp = new THREE.PerspectiveCamera(50, 1, 0.05, 400); this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400); this.camera = this.persp;
    this.orbit = new OrbitControls(this.persp, this.canvas); this.orbit.enableDamping = true; this.orbit.maxPolarAngle = Math.PI * 0.495;
    this.plan = new OrbitControls(this.ortho, this.canvas); this.plan.enableRotate = false; this.plan.screenSpacePanning = true; this.plan.enabled = false;
    this.plan.mouseButtons.LEFT = THREE.MOUSE.PAN; this.plan.touches.ONE = THREE.TOUCH.PAN;
    this.ray = new THREE.Raycaster(); this.clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0); this.clock = new THREE.Clock();
    new ResizeObserver(() => this.resize()).observe(el); this.resize(); this.bindWalk();
    this.renderer.setAnimationLoop(() => this.tick());
  }
  load(house, keep) { // keep: hold the current level and plan zoom (used after a wall is dragged)
    const at = this.level, cam = this.ortho.clone(), aim = this.plan.target.clone();
    if (this.root) { this.scene.remove(this.root, this.ground); this.root.traverse((o) => o.geometry?.dispose()); this.ground.geometry.dispose(); }
    this.house = house; const b = buildScene(house); this.root = b.root; this.groups = b.groups; this.ground = buildGround(house);
    this.scene.add(this.root, this.ground);
    const cx = house.W / 2, cz = -house.D / 2, r = Math.max(house.W + house.garW, house.D) + 8;
    this.sun.position.set(cx + 18, 34, cz + 30); this.sun.target.position.set(cx, 0, cz);
    Object.assign(this.sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 110 }); this.sun.shadow.camera.updateProjectionMatrix();
    if (this.lotLines) { this.scene.remove(this.lotLines); this.lotLines.traverse((o) => o.geometry?.dispose()); this.lotLines = null; }
    if (house.lot) { const l = house.lot, loop = (x, y, w, d, color) => new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[x, y], [x + w, y], [x + w, y + d], [x, y + d]].map(([a, b]) => new THREE.Vector3(a, -0.1, -b))), new THREE.LineBasicMaterial({ color })); this.lotLines = new THREE.Group(); this.lotLines.add(loop(l.x, l.y, l.w, l.d, 0x1f2a2c), loop(l.x + l.side, l.y + l.front, l.w - 2 * l.side, l.d - l.front - l.rear, 0xa3271b)); this.scene.add(this.lotLines); }
    this.level = this.mode === 'plan' && at >= 0 && at < house.levels.length - 1 ? at : -1; this.setMode(this.mode === 'plan' ? 'plan' : 'orbit');
    if (keep) { this.ortho.copy(cam); this.plan.target.copy(aim); this.plan.update(); } else this.home();
  }
  home() {
    const h = this.house; if (!h) return;
    const c = new THREE.Vector3((h.x0 + h.x1) / 2, h.peak * 0.4, -h.D / 2), r = Math.hypot(h.W + h.garW, h.D, h.peak) * 0.5;
    const d = r / Math.sin(THREE.MathUtils.degToRad(25)) / Math.min(1, this.persp.aspect) * 0.92;
    this.orbit.target.copy(c); this.persp.position.copy(c).add(new THREE.Vector3(0.55, 0.42, 1).normalize().multiplyScalar(d)); this.orbit.update();
    this.fitPlan();
  }
  fitPlan() {
    const h = this.house; if (!h) return; const a = this.el.clientWidth / this.el.clientHeight, L = this.level;
    const g = L < 0 || L === h.groundLevel, xa = g ? h.x0 : 0, xb = g ? h.x1 : h.W, w = xb - xa + 6, y0 = g ? -h.porch - 3.4 : -3.4, d = h.D + 2.6 - y0, hh = Math.max(d, w / a) / 2, cx = (xa + xb) / 2, cy = (y0 + h.D + 2.6) / 2;
    Object.assign(this.ortho, { left: -hh * a, right: hh * a, top: hh, bottom: -hh, zoom: 1 }); this.ortho.up.set(0, 0, -1); this.ortho.position.set(cx, 60, -cy); this.plan.target.set(cx, 0, -cy); this.ortho.updateProjectionMatrix(); this.plan.update();
  }
  setMode(m) {
    const was = this.mode; this.mode = m; this.camera = m === 'plan' ? this.ortho : this.persp;
    this.orbit.enabled = m === 'orbit'; this.plan.enabled = m === 'plan';
    this.persp.fov = m === 'walk' ? 72 : 50; this.persp.updateProjectionMatrix();
    if (m === 'plan' && this.level < 0) this.level = this.house.groundLevel;
    this.setLevel(m === 'walk' ? -1 : this.level);
    if (m === 'plan') this.fitPlan(); if (m === 'orbit' && was !== 'orbit') this.home();
    if (m === 'walk') this.enterFront();
    this.resize();
  }
  setLevel(i) { // -1 shows the whole house; otherwise everything above that level is lifted off
    this.level = i; const h = this.house, plan = this.mode === 'plan';
    this.groups.forEach((g, k) => { g.visible = i < 0 || (plan ? k === i : k <= i); });
    this.ground.visible = !(i >= 0 && h.levels[i].z < 0);
    this.renderer.clippingPlanes = plan ? [this.clip] : []; if (plan) this.clip.constant = h.levels[i].z + 1.35;
    this.scene.background.set(plan ? 0x2c3839 : 0xcfdfe6); // shows through cut exterior walls as solid fill
    if (plan) this.fitPlan();
  }
  resize() {
    const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return;
    this.renderer.setSize(w, h, false); this.persp.aspect = w / h; this.persp.updateProjectionMatrix(); if (this.mode === 'plan') this.fitPlan();
  }
  // --- walkthrough ---
  enterFront() { const h = this.house; this.persp.position.set(h.entryX, EYE, 4.5); this.yaw = 0; this.pitch = 0; }
  goTo(s) { // stand inside a room near its hall door, looking toward the exterior wall
    if (this.mode !== 'walk') this.setMode('walk'); const front = s.y0 < this.house.hall[1] && s.type !== 'hall';
    if (s.type === 'hall') { this.persp.position.set(s.x1 - 0.8, s.z + EYE, -(s.y0 + s.y1) / 2); this.yaw = Math.PI / 2; }
    else { const q = this.house.mirrored ? -1 : 1; this.persp.position.set(q > 0 ? s.x1 - 0.55 : s.x0 + 0.55, s.z + EYE, -(front ? s.y1 - 0.5 : s.y0 + 0.5)); this.yaw = q * (front ? Math.PI - 0.45 : 0.45); }
    this.pitch = -0.12;
  }
  bindWalk() {
    const typing = (e) => /INPUT|SELECT|TEXTAREA/.test(e.target.tagName);
    addEventListener('keydown', (e) => { if (this.mode === 'walk' && !typing(e)) { this.keys[e.code] = true; if (/Arrow|Space/.test(e.code)) e.preventDefault(); } });
    addEventListener('keyup', (e) => { this.keys[e.code] = false; }); addEventListener('blur', () => { this.keys = {}; });
    let p = null;
    this.canvas.addEventListener('pointerdown', (e) => { if (this.mode === 'walk') { p = [e.clientX, e.clientY, e.pointerId]; this.canvas.setPointerCapture(e.pointerId); } });
    this.canvas.addEventListener('pointermove', (e) => { if (!p || p[2] !== e.pointerId) return; this.yaw += (e.clientX - p[0]) * 0.0042; this.pitch = Math.max(-1.3, Math.min(1.3, this.pitch + (e.clientY - p[1]) * 0.0042)); p = [e.clientX, e.clientY, p[2]]; });
    for (const t of ['pointerup', 'pointercancel']) this.canvas.addEventListener(t, () => { p = null; });
  }
  hit(o, d, far) { this.ray.set(o, d); this.ray.near = 0; this.ray.far = far; return this.ray.intersectObjects([this.root, this.ground], true).find((x) => x.object.material.name !== 'Water'); }
  walk(dt) {
    const k = this.keys, c = this.persp, pos = c.position;
    if (k.KeyQ) this.yaw += 1.6 * dt; if (k.KeyE) this.yaw -= 1.6 * dt;
    let f = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) + this.move.f, s = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0) + this.move.s;
    const l = Math.hypot(f, s);
    if (l > 0.05) {
      const v = Math.min(1, l) * (k.ShiftLeft ? 4.2 : 2.3) * dt / l, sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
      const step = [(-sin * f + cos * s) * v, (-cos * f - sin * s) * v], feet = pos.y - EYE;
      for (const ax of [0, 1]) { // each axis on its own, so you slide along walls
        if (!step[ax]) continue; const d = new THREE.Vector3(ax ? 0 : Math.sign(step[ax]), 0, ax ? Math.sign(step[ax]) : 0);
        const side = new THREE.Vector3(d.z, 0, d.x).multiplyScalar(0.16);
        const blocked = [STEP, 1.2].some((y) => [-1, 1].some((q) => this.hit(new THREE.Vector3(pos.x, feet + y, pos.z).addScaledVector(side, q), d, 0.24 + Math.abs(step[ax]))));
        if (!blocked) pos.setComponent(ax ? 2 : 0, pos.getComponent(ax ? 2 : 0) + step[ax]);
      }
    }
    const down = this.hit(new THREE.Vector3(pos.x, pos.y - EYE + STEP + 0.05, pos.z), new THREE.Vector3(0, -1, 0), 8);
    if (down) { const y = down.point.y + EYE; pos.y += (y - pos.y) * Math.min(1, dt * 12); }
    c.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
  }
  tick() {
    const dt = Math.min(0.05, this.clock.getDelta()); if (!this.house || this.paused) return;
    if (this.mode === 'walk') this.walk(dt); else (this.mode === 'plan' ? this.plan : this.orbit).update();
    this.renderer.render(this.scene, this.camera); this.onFrame.forEach((f) => f());
  }
  project(p) { const v = p.clone().project(this.camera), w = this.el.clientWidth, h = this.el.clientHeight; return { x: (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * h, on: v.z < 1 && v.z > -1 }; }
  pick(e) {
    const r = this.canvas.getBoundingClientRect(), m = new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    this.ray.near = 0; this.ray.far = 1000; this.ray.setFromCamera(m, this.camera);
    const vis = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
    return this.ray.intersectObjects([this.root, this.ground], true).find((h) => vis(h.object) && (this.mode !== 'plan' || h.point.y <= this.clip.constant));
  }
}
