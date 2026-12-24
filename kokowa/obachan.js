/* ぐにゃっと動く人。背骨・腕・脚は毎フレーム作り直す管で、ばねでつないだ点に沿って曲がる。 */
import * as THREE from './three.module.min.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const { sin, cos, PI, min, max, abs, sqrt, exp, atan2, floor } = Math, TAU = PI * 2;
export const clamp = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, t) => a + (b - a) * t;
export const INK = '#1c1020';
let seed = 11; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- 材質と輪郭線 ---------- */
const inkCache = {};
function inkMat(w) {
  if (inkCache[w]) return inkCache[w];
  const m = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normal * ${w.toFixed(4)};`); };
  m.customProgramCacheKey = () => 'ink' + w;
  return inkCache[w] = m;
}
export function ink(mesh, w = .022) { const o = new THREE.Mesh(mesh.geometry, inkMat(w)); o.frustumCulled = mesh.frustumCulled; mesh.add(o); return mesh; }
export const mat = (color, rough = .55, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...o });
export function mesh(geo, m, w = .022, shadow = true) { const o = new THREE.Mesh(geo, m); o.castShadow = shadow; o.receiveShadow = true; return w ? ink(o, w) : o; }
export function merge(list) { // [geometry, x,y,z, scale] をひとつの形に
  const P = [], N = [], I = []; let b = 0;
  for (const [g, x, y, z, s = 1] of list) {
    const p = g.attributes.position, n = g.attributes.normal, S = Array.isArray(s) ? s : [s, s, s];
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i) * S[0] + x, p.getY(i) * S[1] + y, p.getZ(i) * S[2] + z); N.push(n.getX(i), n.getY(i), n.getZ(i)); }
    for (let i = 0; i < g.index.count; i++) I.push(g.index.getX(i) + b); b += p.count;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
export function canvasTex(w, h, draw) { const k = document.createElement('canvas'); k.width = w; k.height = h; draw(k.getContext('2d'), w, h); const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

/* ---------- 曲がる管 ---------- */
const _T = V(), _U = V(), _W = V(), Zr = V(0, 0, 1), Xr = V(1, 0, 0);
class Tube {
  constructor(rings, segs, m, w) {
    this.n = rings; this.s = segs; const c = rings * (segs + 1), g = this.g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(c * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(c * 3), 3));
    const uv = new Float32Array(c * 2), I = [];
    for (let i = 0, k = 0; i < rings; i++) for (let j = 0; j <= segs; j++, k++) { uv[k * 2] = j / segs; uv[k * 2 + 1] = i / (rings - 1); if (i < rings - 1 && j < segs) { const a = k, b = k + 1, d = k + segs + 1; I.push(a, d, b, b, d, d + 1); } }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(I);
    this.P = Array.from({ length: rings }, () => V()); this.R = new Float32Array(rings);
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; ink(this.mesh, w);
  }
  build(mod) {
    const { P, R, n, s } = this, pos = this.g.attributes.position.array, nor = this.g.attributes.normal.array; let k = 0;
    for (let i = 0; i < n; i++) {
      const a = P[max(0, i - 1)], b = P[min(n - 1, i + 1)], L = _T.subVectors(b, a).length() || 1e-4; _T.multiplyScalar(1 / L);
      const sl = clamp((R[min(n - 1, i + 1)] - R[max(0, i - 1)]) / L, -4, 4);
      _U.crossVectors(_T, abs(_T.z) > .96 ? Xr : Zr).normalize(); _W.crossVectors(_U, _T);
      for (let j = 0; j <= s; j++, k += 3) {
        const th = j / s * TAU, cu = cos(th), sw = sin(th), rx = _U.x * cu + _W.x * sw, ry = _U.y * cu + _W.y * sw, rz = _U.z * cu + _W.z * sw;
        const r = R[i] * (mod ? mod(i, th, rx, ry, rz) : 1), q = 1 / sqrt(1 + sl * sl);
        pos[k] = P[i].x + rx * r; pos[k + 1] = P[i].y + ry * r; pos[k + 2] = P[i].z + rz * r;
        nor[k] = (rx - _T.x * sl) * q; nor[k + 1] = (ry - _T.y * sl) * q; nor[k + 2] = (rz - _T.z * sl) * q;
      }
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true;
  }
}
const prof = (pts, h) => { for (let i = 1; i < pts.length; i++) if (h <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; let t = (h - a[0]) / (b[0] - a[0]); t = t * t * (3 - 2 * t); return mix(a[1], b[1], t); } return pts[pts.length - 1][1]; };
const bump = (h, c, w) => exp(-(((h - c) / w) ** 2));

/* ---------- 顔（2Dで描いて頭に貼る） ---------- */
export class Face {
  constructor(o) { this.o = o; this.k = document.createElement('canvas'); this.k.width = this.k.height = 512; this.c = this.k.getContext('2d'); this.t = new THREE.CanvasTexture(this.k); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4; this.key = ''; }
  set(kind, look = 0, fr = 0, talk = 0) { const key = kind + (look * 6 | 0) + '/' + fr + '/' + talk; if (key === this.key) return; this.key = key; this.draw(kind, look, fr, talk); this.t.needsUpdate = true; }
  draw(kind, look, fr, talk) {
    const c = this.c, o = this.o; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 512, 512); c.translate(256, 256); c.lineCap = c.lineJoin = 'round';
    const line = (p, w, f = INK) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.lineWidth = w; c.strokeStyle = f; c.stroke(); };
    const el = (x, y, a, b, f, w = 0, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.lineWidth = w; c.strokeStyle = INK; c.stroke(); } };
    const curve = (x0, y0, x1, y1, x2, y2, w, f = INK) => { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x1, y1, x2, y2); c.lineWidth = w; c.strokeStyle = f; c.stroke(); };
    const jx = fr % 2 ? 3 : -3, G = 62, lady = !o.clerk, lip = o.lip || '#d8203c';
    if (lady) { for (const d of [-1, 1]) { const g = c.createRadialGradient(d * 104, 44, 4, d * 104, 44, 44); g.addColorStop(0, 'rgba(255,70,90,.62)'); g.addColorStop(1, 'rgba(255,70,90,0)'); c.fillStyle = g; c.fillRect(d * 104 - 50, -10, 100, 104); } }
    const brow = (a, b, w = 11) => { for (const d of [-1, 1]) curve(d * (G - 34), a, d * G, (a + b) / 2 - 16, d * (G + 38), b, w, o.brow || INK); };
    const shade = (y, h) => { if (lady) for (const d of [-1, 1]) el(d * G, y, 37, h, o.shadow || '#6db7ff'); };
    const lash = (y, k = 1) => { if (lady) for (const d of [-1, 1]) { line([d * (G + 28), y, d * (G + 47), y - 13 * k], 7); line([d * (G + 20), y - 9 * k, d * (G + 36), y - 27 * k], 7); } };
    const eyes = (a, b, pr, px = 0, py = 0) => { for (const d of [-1, 1]) { el(d * G, 0, a, b, '#fff', 7); el(d * G + px, py, pr, pr * 1.12, INK); if (pr > 6) el(d * G + px - pr * .3, py - pr * .4, pr * .34, pr * .34, '#fff'); } };
    const lines = (n = 1) => { if (lady) for (const d of [-1, 1]) curve(d * 60, 58, d * (84 + n * 6), 78, d * 78, 110, 5, 'rgba(120,40,50,.55)'); };
    const vein = (x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 4; i++) { c.rotate(PI / 2); curve(5, 20, 5, 5, 20, 5, 8, '#c4102c'); } c.restore(); };
    const teeth = (w, h, y, n = 6) => { c.beginPath(); c.moveTo(-w, y - h * .6); c.quadraticCurveTo(0, y - h * 1.15, w, y - h * .6); c.quadraticCurveTo(w * 1.14, y + h * .2, w * .9, y + h); c.quadraticCurveTo(0, y + h * .72, -w * .9, y + h); c.quadraticCurveTo(-w * 1.14, y + h * .2, -w, y - h * .6); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.save(); c.clip(); for (let i = 1; i < n; i++) line([-w + i * 2 * w / n, y - h * 2, -w + i * 2 * w / n, y + h * 2], 4, '#8a7080'); line([-w * 1.2, y + h * .06, w * 1.2, y + h * .06], 5, '#8a7080'); c.restore(); if (lady) { c.lineWidth = 20; c.strokeStyle = INK; c.stroke(); c.lineWidth = 11; c.strokeStyle = lip; } else { c.lineWidth = 7; c.strokeStyle = INK; } c.stroke(); };
    const open = (w, h, y, tong = true) => { c.beginPath(); c.ellipse(0, y, w, h, 0, 0, TAU); c.fillStyle = '#5e0c1e'; c.fill(); c.save(); c.clip(); if (tong) el(0, y + h * .8, w * .8, h * .6, '#ff7d8c'); c.fillStyle = '#fff'; c.fillRect(-w * .62, y - h - 4, w * 1.24, h * .34 + 4); c.restore(); if (lady) { c.beginPath(); c.ellipse(0, y, w, h, 0, 0, TAU); c.lineWidth = 20; c.strokeStyle = INK; c.stroke(); c.lineWidth = 11; c.strokeStyle = lip; c.stroke(); } else { c.beginPath(); c.ellipse(0, y, w, h, 0, 0, TAU); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); } };
    const grin = (w, h, y) => { c.beginPath(); c.moveTo(-w, y); c.quadraticCurveTo(0, y + 16, w, y); c.quadraticCurveTo(w * .8, y + h, 0, y + h); c.quadraticCurveTo(-w * .8, y + h, -w, y); c.closePath(); c.fillStyle = '#5e0c1e'; c.fill(); c.save(); c.clip(); el(0, y + h, w * .6, h * .45, '#ff7d8c'); c.fillStyle = '#fff'; c.fillRect(-w, y - 6, w * 2, h * .34); c.restore(); if (lady) { c.lineWidth = 19; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = lip; } else { c.lineWidth = 7; c.strokeStyle = INK; } c.stroke(); };
    const drop = (x, y, s = 1) => { c.beginPath(); c.moveTo(x, y - 26 * s); c.quadraticCurveTo(x + 20 * s, y + 6 * s, x, y + 14 * s); c.quadraticCurveTo(x - 20 * s, y + 6 * s, x, y - 26 * s); c.fillStyle = '#9fe2ff'; c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); };
    if (o.clerk) {
      if (kind === 'shock') { brow(-62, -56, 10); eyes(26, 32, 6, look * 9); open(20, 32, 92, false); drop(128, -30, 1.2); }
      else { brow(-44, -34, 10); eyes(21, 24, 11, look * 14, 2); for (const d of [-1, 1]) { c.fillStyle = o.skin; c.fillRect(d * G - 30, -34, 60, 22); line([d * G - 23, -10, d * G + 23, -10], 8); } line(kind === 'worry' ? [-20, 84, -8, 76, 6, 86, 20, 78] : [-16, 80, 16, 80], 8); if (kind === 'worry') drop(120, -20); }
      return;
    }
    if (kind === 'calm') { shade(-14, 26); for (const d of [-1, 1]) curve(d * G - 30, 4, d * G, -26, d * G + 30, 4, 11); lash(0, .8); brow(-48, -46); lines(); talk ? open(26 + talk * 8, 14 + talk * 14, 92) : grin(48, 40, 74); }
    else if (kind === 'talk') { shade(-15, 28); eyes(26, 25, 13, look * 9, 1); lash(-12); brow(-54, -48); lines(); talk ? open(28 + talk * 10, 15 + talk * 17, 92) : grin(46, 34, 76); }
    else if (kind === 'strain') { shade(-10, 26); for (const d of [-1, 1]) { line([d * (G + 30), -20 + jx, d * (G - 22), 2, d * (G + 30), 22 - jx], 12); } brow(-26, -56, 13); lines(2); teeth(62, 27, 88 + jx * .6, 7); vein(118, -84, .9); drop(-140, -20 + jx * 2); }
    else if (kind === 'inhale') { shade(-22, 30); eyes(32, 35, 7, look * 8, 0); lash(-24, 1.2); brow(-74, -58, 13); for (const d of [-1, 1]) { el(d * 92, 74, 42, 38, 'rgba(255,80,90,.45)'); curve(d * 62, 44, d * 44, 78, d * 66, 108, 6); } el(0, 88, 15, 13, '#5e0c1e', 0); c.beginPath(); c.ellipse(0, 88, 16, 14, 0, 0, TAU); c.lineWidth = 22; c.strokeStyle = INK; c.stroke(); c.lineWidth = 13; c.strokeStyle = lip; c.stroke(); vein(-112, -88, 1); }
    else if (kind === 'smirk') { shade(-14, 28); for (const d of [-1, 1]) { el(d * G, 2, 26, 15, '#fff', 0); el(d * G + look * 8, 5, 9, 9, INK); line([d * G - 30, -8, d * G + 30, -8], 12); } lash(-6, .7); curve(-(G + 38), -46, -G, -58, -(G - 34), -46, 11, o.brow || INK); curve(G - 34, -66, G, -96, G + 38, -70, 11, o.brow || INK); lines(); curve(-34, 90, 16, 104, 56, 66, 21); curve(-34, 90, 16, 104, 56, 66, 11, lip); }
    else if (kind === 'heave') { shade(-18, 34); eyes(36, 31, 6, look * 10 + jx * .6, jx * .5); lash(-18, 1.2); for (const d of [-1, 1]) line([d * (G - 40), -20, d * (G + 42), -62], 17, o.brow || INK); lines(2); teeth(82, 40, 92 + jx, 8); vein(118, -90, 1.25); vein(-112, -98, 1); }
    else if (kind === 'shock') { shade(-22, 36); eyes(36, 42, 6, look * 8); lash(-26, 1.3); brow(-86, -76, 11); open(34, 52, 104); drop(140, -30, 1.3); drop(-144, 0); }
    else if (kind === 'win') { shade(-16, 32); for (const d of [-1, 1]) curve(d * G - 34, 12, d * G, -44, d * G + 34, 12, 14); lash(2, 1); brow(-66, -56, 12); lines(2); grin(84, 74, 62); }
    else if (kind === 'squash') { for (const d of [-1, 1]) { c.beginPath(); for (let a = 0; a < 15; a += .3) c.lineTo(d * 78 + cos(a * d) * a * 2.5, -16 + sin(a * d) * a * 2.5); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); } brow(-76, -84, 11); for (const d of [-1, 1]) el(d * 128, 52, 46, 40, 'rgba(255,90,110,.5)'); open(74, 34, 98); }
    if (o.wrinkle) { for (const d of [-1, 1]) { curve(d * 100, -6, d * 122, 2, d * 130, 16, 5, 'rgba(110,50,40,.6)'); curve(d * 98, 14, d * 114, 24, d * 118, 36, 5, 'rgba(110,50,40,.6)'); } for (const y of [-104, -120]) curve(-46, y, 0, y - 9, 46, y, 5, 'rgba(110,50,40,.5)'); }
    if (o.mole) el(o.mole, 72, 7, 7, INK);
  }
}

/* ---------- 人 ---------- */
const PROF = [[0, .05], [.02, .5], [.1, .57], [.26, .6], [.42, .53], [.62, .56], [.78, .47], [.9, .27], [.97, .16], [1, .15]];
export class Person {
  /* side: -1=左（右を向く） 1=右（左を向く） */
  constructor(scene, o) {
    this.o = o; this.side = o.side; this.H = o.h || 1; // H=背の高さの倍率
    this.g = new THREE.Group(); scene.add(this.g);
    this.skin = new THREE.Color(o.skin || '#ffcda4'); this.red = new THREE.Color('#ff5a44');
    this.skinM = mat(o.skin || '#ffcda4', .5); this.stock = mat(o.leg || '#e9b98c', .6);
    this.body = new Tube(26, 28, mat('#fff', .62, { map: o.map }), .024);
    this.arms = [0, 1].map(() => { const t = new Tube(18, 12, mat('#fff', .6, { map: o.sleeve }), .02); return t; });
    this.legs = [0, 1].map(() => new Tube(8, 10, this.stock, .02));
    this.g.add(this.body.mesh, ...this.arms.map(a => a.mesh), ...this.legs.map(a => a.mesh));
    /* 靴 */
    const sg = merge([[new THREE.SphereGeometry(.17, 16, 10), 0, .05, 0, [1.35, .62, .8]], [new THREE.CylinderGeometry(.16, .17, .06, 16), 0, -.03, 0, [1.4, 1, .82]]]);
    this.shoes = [0, 1].map(() => { const s = mesh(sg, mat(o.shoe || '#c2334d', .35), .02); this.g.add(s); return s; });
    /* 手 */
    const S = new THREE.SphereGeometry(1, 12, 9), hl = [[S, 0, 0, 0, [.125, .13, .11]]]; for (let i = 0; i < 4; i++) hl.push([S, .06, .09 - i * .06, .075, [.075, .038, .05]]);
    this.hands = [0, 1].map(() => { const h = mesh(merge(hl), this.skinM, .017); this.g.add(h); return h; });
    /* 頭 */
    const H = this.head = new THREE.Group(); this.g.add(H); const hd = this.skull = new THREE.Group(); H.add(hd);
    const sk = mesh(new THREE.SphereGeometry(.5, 32, 24), this.skinM, .024); sk.scale.set(1, .96, .95); hd.add(sk);
    const jw = this.jaw = mesh(new THREE.SphereGeometry(.3, 20, 14), this.skinM, .024); jw.scale.set(1.35, .8, 1.15); jw.position.set(0, -.23, .1); hd.add(jw);
    this.face = new Face({ ...o.face, skin: o.skin || '#ffcda4', clerk: o.clerk });
    const fp = new THREE.Mesh(new THREE.SphereGeometry(.512, 36, 28, PI / 2 - 1.32, 2.64, PI / 2 - 1.12, 2.3), new THREE.MeshBasicMaterial({ map: this.face.t, transparent: true, toneMapped: false, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 }));
    fp.scale.set(1, .97, 1.0); fp.renderOrder = 3; hd.add(fp); this.fp = fp;
    /* あごのふくらみに隠れないよう、顔の板もふくらませる */
    { const p = fp.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const ax = .3 * 1.35 + .012, ay = .3 * .8 + .012, az = .3 * 1.15 + .012, u = (x / ax) ** 2 + ((y * .97 + .23) / ay) ** 2; if (u < 1) z = max(z, .1 + az * sqrt(1 - u)); p.setZ(i, z + .004); } }
    const nose = mesh(new THREE.SphereGeometry(.075, 14, 10), this.skinM, .012); nose.scale.set(1.15, .85, 1); nose.position.set(0, -.075, .5); hd.add(nose); this.nose = nose;
    for (const d of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(.1, 14, 10), this.skinM, .018); e.scale.set(.6, 1, .8); e.position.set(d * .49, -.03, 0); hd.add(e); if (o.earring) { const r = mesh(new THREE.SphereGeometry(.06, 12, 10), mat(o.earring, .2, { metalness: .4 }), .013); r.position.set(d * .53, -.17, .02); hd.add(r); } }
    this.hair = []; const cg = new THREE.SphereGeometry(1, 14, 10), hm = mat(o.hair, .7);
    if (o.style === 'perm') { const L = []; for (let i = 0; i < 46; i++) { const y = 1 - i / 45 * 1.32, r = sqrt(max(0, 1 - y * y)), a = i * 2.4, x = cos(a) * r, z = sin(a) * r; if (z > .32 && y < .5) continue; L.push([cg, x * .5, y * .47 + .06, z * .48 - .04, .155 + .03 * sin(i * 7)]); } const h = mesh(merge(L), hm, .02); this.hair.push({ m: h, y: 0, a: .35 }); hd.add(h); }
    if (o.style === 'tower') {
      const back = mesh(merge([[cg, 0, .04, -.13, [.53, .53, .47]], [cg, -.42, .16, .12, [.17, .24, .2]], [cg, .42, .16, .12, [.17, .24, .2]], [cg, -.2, .38, .27, [.28, .17, .2]], [cg, .2, .38, .27, [.28, .17, .2]]]), hm, .022); hd.add(back);
      [[.42, .47, .24], [.66, .39, .22], [.88, .29, .19], [1.06, .17, .17]].forEach(([y, r, h], i) => { const m = mesh(new THREE.SphereGeometry(1, 20, 12), hm, .03); m.scale.set(r, h, r); hd.add(m); m.children[0].scale.setScalar(1); m.children[0].material = inkMat(.055); this.hair.push({ m, y, a: .3 + i * .55 }); });
    }
    if (o.style === 'hat') { // 大きな帽子と巻き髪
      const L = [[cg, 0, .08, -.1, [.54, .5, .46]]]; for (const d of [-1, 1]) for (let i = 0; i < 4; i++) L.push([cg, d * (.45 + .04 * sin(i * 2)), .12 - i * .17, .06 - i * .03, [.15, .13, .17]]); L.push([cg, -.22, .34, .3, [.27, .13, .17]], [cg, .24, .34, .28, [.25, .13, .17]]); hd.add(mesh(merge(L), hm, .022));
      const tm = mat(o.hat, .5), g = new THREE.Group(), br = mesh(new THREE.CylinderGeometry(.92, .98, .05, 36), tm, .02), cr = mesh(new THREE.CylinderGeometry(.4, .46, .36, 28), tm, .02), bd = mesh(new THREE.CylinderGeometry(.47, .48, .1, 28), mat('#1c1020', .4), .01); cr.position.y = .2; bd.position.y = .08; g.add(br, cr, bd);
      const fe = mesh(merge([0, 1, 2, 3, 4].map(i => [cg, .42 + i * .1, .22 + sin(i * .75) * .24, .1, [.13, .1 - i * .008, .06]])), mat('#ff5d8f', .6), .014); g.add(fe); g.rotation.set(-.12, 0, -.1); hd.add(g); this.hair.push({ m: g, y: .44, a: .5 }); g.position.y = .44;
    }
    if (o.style === 'bun') { // ひっつめ髪と、てっぺんのおだんご
      hd.add(mesh(merge([[cg, 0, .07, -.1, [.53, .5, .46]], [cg, -.24, .3, .24, [.27, .14, .2]], [cg, .24, .3, .24, [.27, .14, .2]]]), hm, .022)); const b = mesh(new THREE.SphereGeometry(.21, 18, 12), hm, .022); hd.add(b); const k = mesh(new THREE.CylinderGeometry(.018, .018, .62, 8), mat('#e8112d', .3), .01), kb = mesh(new THREE.SphereGeometry(.06, 12, 8), mat('#ffd23a', .25), .01); k.rotation.z = 1.1; kb.position.y = .32; k.add(kb); b.add(k); this.hair.push({ m: b, y: .6, a: 1.1 });
    }
    if (o.style === 'cap') { const h = mesh(merge([[cg, 0, .1, -.08, [.52, .47, .48]], [cg, -.3, .3, .3, [.2, .12, .14]], [cg, .1, .33, .34, [.28, .11, .12]]]), hm, .02); hd.add(h); const b = mesh(new THREE.SphereGeometry(.56, 24, 10, 0, TAU, 0, 1.05), mat('#fffdf2', .8, { side: THREE.DoubleSide }), .02); b.position.y = .1; hd.add(b); const kn = mesh(new THREE.TorusGeometry(.49, .045, 8, 28), mat('#e8112d', .6), .015); kn.rotation.x = PI / 2; kn.position.y = .37; hd.add(kn); }
    if (o.glasses) { const gm = mat(o.glasses, .25); for (const d of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(.135, .02, 8, 24), gm, .01); r.position.set(d * .165, .0, .5); r.rotation.y = d * .3; r.scale.set(1.12, .95, 1); hd.add(r); const w = mesh(new THREE.ConeGeometry(.035, .13, 8), gm, .01); w.position.set(d * .3, .1, .44); w.rotation.z = -d * .9; hd.add(w); } const br = mesh(new THREE.CylinderGeometry(.016, .016, .07, 8), gm, .008); br.rotation.z = PI / 2; br.position.set(0, .02, .53); hd.add(br); }
    if (o.pearl) { const L = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; L.push([cg, cos(a) * .27, 0, sin(a) * .27, .05]); } this.neckl = mesh(merge(L), mat('#fff8ee', .15), .012); this.g.add(this.neckl); }
    if (o.fur) { const L = []; for (let i = 0; i < 15; i++) { const a = i / 15 * TAU; L.push([cg, cos(a) * .33, .02 * sin(i * 5), sin(a) * .33, .16]); } this.neckl = mesh(merge(L), mat(o.fur, .95), .02); this.g.add(this.neckl); }
    /* かばん */
    if (o.bag) { const b = this.bag = o.bag(); this.g.add(b); }
    /* 点 */
    const f = o.x || 0, z = this.z = o.z || 0; this.p = {}; this.v = {};
    for (const [k, y] of [['hip', .72], ['chest', 1.27], ['neck', 1.62], ['head', 2.02], ['h0', 1.2], ['h1', 1.2], ['f0', .08], ['f1', .08], ['el', .9]]) { this.p[k] = V(f, y, z); this.v[k] = V(); }
    this.jig = { x: 0, y: 0, vx: 0, vy: 0 }; this.flab = { a: 0, v: 0 }; this.bagA = { x: 0, vx: 0 }; this.hairA = { x: 0, vx: 0 }; this.sq = { x: 1, v: 0 };
    this.c = { foot: f, lean: 0, crouch: 0, curl: 0, trem: 0, infl: 0, yaw: o.yaw ?? 0, pitch: 0, grip: 1, kick: 0, face: 'calm', look: 0, red: 0, talk: 0, hop: 0, h: [V(), V()] };
    this.S = { infl: 0, red: 0, yaw: this.c.yaw, kick: 0 }; this.rag = false; this.t = 0; this.pin = null; this.vib = 0; this.lens = [1, 1]; this.vis = 1;
    this.crv = new THREE.CatmullRomCurve3([V(), V(), V(), V()], false, 'catmullrom', .5);
  }
  spring(k, tx, ty, tz, st, da, dt) { const p = this.p[k], v = this.v[k]; v.x += ((tx - p.x) * st - v.x * da) * dt; v.y += ((ty - p.y) * st - v.y * da) * dt; v.z += ((tz - p.z) * st - v.z * da) * dt; p.addScaledVector(v, dt); }
  kick(vx, vy, vz = 0, spin = 0) { this.rag = true; for (const k in this.v) { const r = this.p[k].y - this.p.hip.y; this.v[k].set(vx - spin * r, vy, vz); } }
  step(dt) {
    this.t += dt; const c = this.c, s = this.side, p = this.p, S = this.S, z = this.z, N = (f, q) => sin(this.t * f + q) * c.trem;
    const e = 1 - exp(-dt * 12); S.infl += (c.infl - S.infl) * e; S.red += (c.red - S.red) * e * .5; S.yaw += (c.yaw - S.yaw) * e * .6; S.kick += (c.kick - S.kick) * e;
    const hv = V().copy(this.v.hip);
    if (this.rag) this.ragStep(dt);
    else if (!this.pin) {
      const L = c.lean, bk = s; // うしろ = s 方向
      const cr = c.crouch, H = this.H, leg = (.66 - cr * .26) * H, hx = c.foot + bk * (sin(L) * leg * 1.25 + cr * .2), hy = .06 + cos(L) * leg + c.hop;
      this.spring('hip', hx + N(71, 0) * .02, hy, z, 260, 17, dt);
      const a1 = L * .95 - c.curl * .5, a2 = L * 1.05 - c.curl;
      this.spring('chest', p.hip.x + bk * sin(a1) * .58 * H, p.hip.y + cos(a1) * .58 * H + S.infl * .1, z + N(83, 1) * .015, 210, 13, dt);
      this.spring('neck', p.chest.x + bk * sin(a2) * .35 * H, p.chest.y + cos(a2) * .35 * H + S.infl * .06, z, 230, 13, dt);
      const a3 = L * .7 - c.curl * 1.1 + c.pitch;
      this.spring('head', p.neck.x + bk * sin(a3) * .42 + N(97, 2) * .02, p.neck.y + cos(a3) * .42 + N(113, 0) * .015, z + .06, 170, 8.5, dt);
      for (let i = 0; i < 2; i++) { const h = c.h[i], st = c.grip ? 1500 : 150; this.spring('h' + i, h.x, h.y, h.z, st, c.grip ? 60 : 9, dt); }
      const sp = .2 + abs(L) * .12;
      this.spring('f0', c.foot - bk * (sp + S.kick * .75), .08 + c.hop + S.kick * .62, z + .27, 500, 32, dt);
      this.spring('f1', c.foot + bk * sp * .7, .08 + c.hop, z - .24, 500, 32, dt);
    }
    /* お腹・二の腕・かばん・髪の遅れ */
    const ax = (this.v.hip.x - hv.x) / dt, ay = (this.v.hip.y - hv.y) / dt, J = this.jig;
    J.vx += (-J.x * 240 - J.vx * 7 - clamp(ax, -90, 90) * .9 + N(60, 0) * 30) * dt; J.vy += (-J.y * 240 - J.vy * 7 - clamp(ay, -90, 90) * .9 + N(67, 1) * 30) * dt; J.x = clamp(J.x + J.vx * dt, -.4, .4); J.y = clamp(J.y + J.vy * dt, -.4, .4);
    const hvx = this.v.head.x, F = this.flab; F.v += (-F.a * 190 - F.v * 5 + this.v.chest.x * 9 + N(50, 2) * 30) * dt; F.a = clamp(F.a + F.v * dt, -1.2, 1.2);
    const Hh = this.hairA; Hh.vx += (-Hh.x * 130 - Hh.vx * 4 - hvx * 7) * dt; Hh.x = clamp(Hh.x + Hh.vx * dt, -.55, .55);
    const B = this.bagA; B.vx += (-B.x * 40 - B.vx * 1.6 - this.v.chest.x * 5) * dt; B.x = clamp(B.x + B.vx * dt, -1.5, 1.5);
    const Q = this.sq, ds = p.head.distanceTo(p.neck) / .42; Q.v += ((clamp(ds, .7, 1.5) - Q.x) * 300 - Q.v * 9) * dt; Q.x = clamp(Q.x + Q.v * dt, .6, 1.7);
    this.vib *= exp(-dt * 3.2);
  }
  ragStep(dt) {
    const H = this.H, p = this.p, v = this.v, q = {}; for (const k in p) { q[k] = p[k].clone(); v[k].y -= (this.grav ?? 11) * dt; p[k].addScaledVector(v[k], dt); }
    const J = [['hip', 'chest', .58 * H, .5], ['chest', 'neck', .35 * H, .6], ['neck', 'head', .42, .6], ['hip', 'f0', .7 * H, .3], ['hip', 'f1', .7 * H, .3], ['neck', 'h0', 1, .16], ['neck', 'h1', 1, .16], ['hip', 'head', 1.3, .12], ['f0', 'f1', .6, .05]];
    const d = V(); for (let it = 0; it < 3; it++) for (const [a, b, L, k] of J) { d.subVectors(p[b], p[a]); const l = d.length() || 1e-4; d.multiplyScalar((l - L) / l * k * .5); p[a].add(d); p[b].sub(d); }
    for (const k in p) { const r = k === 'head' ? .45 : k === 'hip' || k === 'chest' ? .42 : .08; if (this.floor !== false && p[k].y < r) { p[k].y = r; } v[k].subVectors(p[k], q[k]).multiplyScalar(1 / dt); if (this.floor !== false && p[k].y <= r + .001) { v[k].x *= .96; v[k].z *= .96; v[k].y *= -.2; } }
  }
  pose() { // 点から形を作る
    const Hs = this.H, p = this.p, c = this.c, S = this.S, s = this.side, q = this.crv.points, d = V().subVectors(p.chest, p.hip), len = d.length(); d.multiplyScalar(1 / (len || 1));
    q[0].copy(p.hip).addScaledVector(d, -.36 * Hs); q[1].copy(p.hip); q[2].copy(p.chest); q[3].copy(p.neck);
    const n = this.body.n, tot = .36 * Hs + len + p.chest.distanceTo(p.neck), vol = clamp(sqrt(1.29 * Hs / tot), .62, 1.45), fat = this.o.fat || 1, J = this.jig, fr = this.front = s < 0 ? this.o.turn ?? -.0 : PI - (this.o.turn ?? 0);
    for (let i = 0; i < n; i++) { const h = i / (n - 1); this.crv.getPoint(h, this.body.P[i]); this.body.R[i] = prof(PROF, h) * vol * fat * (h > .93 ? 1 / fat : 1) * (1 + S.infl * .42 * bump(h, .62, .26)); const b = bump(h, .28, .22) * 1.0; this.body.P[i].x += J.x * b * .55; this.body.P[i].y += J.y * b * .4; }
    const fc = cos, B = this.o.clerk ? 0 : 1;
    this.body.build((i, th) => { const h = i / (n - 1), a = fc(th - fr); return 1 + B * (.2 * max(0, a) * bump(h, .66, .13) + .13 * max(0, a) * bump(h, .36, .14) + .2 * max(0, -a) * bump(h, .16, .15)) - (.04 + .03 * J.y) * bump(h, .49, .05) + (h < .06 ? .05 * sin(th * 9 + this.t * 2) : 0); });
    /* 腕 */
    const up = V().subVectors(p.neck, p.chest).normalize(), sh = V(), ft = V(-s, 0, 0);
    this.arms.forEach((A, i) => {
      const zs = i ? -1 : 1, h = p['h' + i]; sh.copy(p.neck).addScaledVector(up, -.17 * Hs); sh.z += zs * .37 * vol * min(1, fat) * (1 + S.infl * .3); sh.x += -s * .05;
      const dist = sh.distanceTo(h), rest = .95, ln = this.lens[i] = dist / rest, slack = max(0, rest - dist), m = V().addVectors(sh, h).multiplyScalar(.5); m.y -= slack * .75; m.z += zs * slack * .55; m.x += s * slack * .2;
      const r0 = .135 * clamp(1 / sqrt(max(ln, .55)), .5, 1.25), k = A.n, w = this.vib;
      for (let j = 0; j < k; j++) { const t = j / (k - 1), u = 1 - t, P = A.P[j]; P.set(u * u * sh.x + 2 * u * t * m.x + t * t * h.x, u * u * sh.y + 2 * u * t * m.y + t * t * h.y, u * u * sh.z + 2 * u * t * m.z + t * t * h.z);
        const wv = sin(t * PI * 3 - this.t * 38) * sin(t * PI) * w + sin(t * PI * 2) * sin(this.t * 105 + i) * c.trem * .035 * max(0, ln - .8); P.y += wv; P.z += wv * .6 * zs;
        A.R[j] = r0 * mix(1.18, .72, t) * (t > .72 && t < .79 ? 1.16 : 1) * (j === 0 || j === k - 1 ? .35 : 1); }
      const fl = this.o.clerk ? 0 : 1; A.build((j, th, rx, ry) => { const t = j / (k - 1), b = bump(t, .34, .17) * fl; return 1 + b * (.62 + abs(this.flab.a) * .5) * max(0, -ry + rx * this.flab.a) / sqrt(max(1, ln)); });
      const Hn = this.hands[i], H = Hn; H.position.copy(h); const a = A.P[k - 1], b = A.P[k - 4]; H.rotation.set(0, 0, atan2(a.y - b.y, a.x - b.x)); H.scale.set(1, s < 0 ? 1 : -1, zs > 0 ? 1 : -1); if (H.scale.y * H.scale.z < 0) { H.scale.y = 1; H.scale.z = 1; if (zs < 0) H.rotation.x = 0; }
      H.scale.multiplyScalar(this.o.handS || 1.12);
    });
    /* 脚と靴 */
    this.legs.forEach((A, i) => { const zs = i ? -1 : 1, f = p['f' + i], a = V().copy(p.hip).addScaledVector(d, -.16 * Hs); a.z += zs * .22; const dist = a.distanceTo(f), sl = max(0, .62 * Hs - dist), k = A.n; const m = V().addVectors(a, f).multiplyScalar(.5); m.x += -s * sl * .8;
      for (let j = 0; j < k; j++) { const t = j / (k - 1), u = 1 - t; A.P[j].set(u * u * a.x + 2 * u * t * m.x + t * t * f.x, u * u * a.y + 2 * u * t * m.y + t * t * (f.y + .06), u * u * a.z + 2 * u * t * m.z + t * t * f.z); A.R[j] = mix(.19, .115, t) * clamp(sqrt(.62 * Hs / max(dist, .3)), .6, 1.2); } A.build();
      const sH = this.shoes[i]; sH.position.set(f.x - s * .07, f.y, f.z); const lift = this.rag || this.pin ? atan2(a.x - f.x, a.y - f.y) * -1 : (i ? 0 : S.kick * 1.1) * -s + clamp(c.lean, 0, 1.2) * .32 * -s; sH.rotation.z = lift; });
    /* 頭 */
    { const hd = V().subVectors(p.head, p.neck), H = this.head; H.position.copy(p.head); if (this.pin) H.quaternion.copy(this.pin); else { H.rotation.set(0, 0, 0); H.rotateZ(-atan2(hd.x, hd.y)); H.rotateY(S.yaw); H.rotateX(c.nod || 0); } }
    const q2 = this.sq.x, tl = c.trem * sin(this.t * 90) * .02; this.skull.scale.set((1 / sqrt(q2)) * (1 + S.infl * .16) + tl, q2 * (1 - S.infl * .02), (1 / sqrt(q2)) * (this.flat || 1)); this.skull.scale.multiplyScalar(this.o.headS || 1.06);
    for (const h of this.hair) { const w = this.hairA.x; h.m.position.set((h.y ? w * h.a * h.a * .3 : 0), h.y - abs(w) * h.a * .12, h.y ? -.05 : 0); h.m.rotation.z = -w * h.a * .6; }
    if (this.neckl) { this.neckl.position.copy(p.neck).addScaledVector(up, -.13); this.neckl.rotation.set(.25, 0, -atan2(up.x, up.y) + J.x * .5); }
    if (this.bag) { const P = this.arms[0].P[7]; this.bag.position.copy(P); this.bag.rotation.z = this.bagA.x; }
    this.skinM.color.copy(this.skin).lerp(this.red, S.red * .62);
    this.face.set(c.face, c.look, /strain|heave/.test(c.face) ? floor(this.t * 14) % 2 : 0, c.talk);
  }
  reset() { const c = this.c, f = this.o.x, z = this.z; this.rag = false; this.pin = null; this.flat = 1; this.floor = true; this.vib = 0; this.g.visible = true; Object.assign(c, { foot: f, lean: 0, crouch: 0, curl: 0, trem: 0, infl: 0, yaw: this.o.yaw ?? 0, pitch: 0, grip: 1, kick: 0, face: 'calm', look: 0, red: 0, talk: 0, hop: 0, nod: 0 }); for (const [k, y] of [['hip', .72], ['chest', 1.27], ['neck', 1.62], ['head', 2.02], ['f0', .08], ['f1', .08]]) { this.p[k].set(f, y * (k[0] === 'f' ? 1 : this.H), z); this.v[k].set(0, 0, 0); } for (const k of ['h0', 'h1']) { this.p[k].copy(c.h[+k[1]]); this.v[k].set(0, 0, 0); } }
}
