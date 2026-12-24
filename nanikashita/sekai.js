/* いま、なにかした？：2つの世界。小島（左の人）と風呂場（右の人）。
   種明かし：小島は、風呂場の湯ぶねの中にある。K が大きさの比で、島・アヒル・鍵は両方の世界で同じ作り。 */
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
export { T };
const K = .078, DEEP = 3.1;

const mats = {};
const mat = c => mats[c] || (mats[c] = new T.MeshLambertMaterial({ color: c }));
const flat = c => mats['f' + c] || (mats['f' + c] = new T.MeshLambertMaterial({ color: c, flatShading: true }));
function put(parent, geo, m, x = 0, y = 0, z = 0, tap) {
  const q = new T.Mesh(geo, typeof m === 'object' ? m : mat(m)); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true;
  if (tap) q.userData.tap = tap; parent.add(q); return q;
}
const box = (w, h, d) => new T.BoxGeometry(w, h, d);
const cyl = (a, b, h, n = 24) => new T.CylinderGeometry(a, b, h, n);
const ball = (r, n = 24) => new T.SphereGeometry(r, n, Math.round(n * .7));
const grp = (p, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
const tagAll = (g, tap) => g.traverse(o => { if (o.isMesh) o.userData.tap = tap; });
const ease = (a, b, k) => a + (b - a) * k;
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };

/* ---- 両方の世界に出てくる物 ---- */
const SPOT = { // 灯台守が立つ場所
  home: [.25, .42, 1.0], crank: [.98, .42, .62], horn: [-.95, .42, .95], winch: [.45, .3, 1.42], key: [-1.05, -DEEP + .02, 2.75], duck: [1.1, .4, .3],
};
function makeIsland() {
  const g = new T.Group();
  const rock = (r, x, y, z, sx, sy, sz, c, ry = 0) => { const q = put(g, new T.IcosahedronGeometry(r, 1), flat(c), x, y, z, 'isle'); q.scale.set(sx, sy, sz); q.rotation.y = ry; };
  rock(1, 0, -.35, 0, 1.75, .75, 1.6, 0x6b6f7a); rock(1, -.2, -1.5, .1, 1.95, 1.3, 1.7, 0x565b68, .6); rock(1, .1, -2.7, 0, 2.2, 1.1, 1.95, 0x454a57, 1.3);
  rock(.4, 1.45, -.2, .5, 1, .9, 1, 0x7d818c); rock(.34, -1.5, -.2, -.1, 1, 1, 1, 0x7d818c, 1);
  const grass = put(g, cyl(1.28, 1.42, .16, 11), flat(0x7fa650), 0, .33, 0, 'isle'); grass.scale.z = .95;
  /* 灯台 */
  const L = grp(g, 0, .4, -.35);
  put(L, cyl(.42, .6, 2.3), 0xf6efe2, 0, 1.15, 0, 'crank');
  for (const [y, r] of [[.5, .558], [1.35, .491]]) put(L, cyl(r - .028, r + .01, .42), 0xd8402b, 0, y, 0, 'crank');
  put(L, box(.3, .5, .1), 0x3d2a22, 0, .25, .56, 'crank'); put(L, cyl(.09, .09, .06), 0x26405a, 0, 1.78, .43).rotation.x = Math.PI / 2;
  put(L, cyl(.58, .5, .1), 0x2b3140, 0, 2.34, 0, 'crank');
  const glass = put(L, cyl(.3, .3, .42), new T.MeshBasicMaterial({ color: 0x39455c }), 0, 2.6, 0, 'crank');
  put(L, new T.ConeGeometry(.46, .36, 24), 0xd8402b, 0, 2.99, 0, 'crank'); put(L, ball(.06, 10), 0xe9b53a, 0, 3.19, 0);
  const beam = grp(L, 0, 2.6, 0);
  const bm = new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: .32, depthWrite: false, side: T.DoubleSide });
  for (const s of [1, -1]) { const c = new T.Mesh(new T.ConeGeometry(1.1, 9, 24, 1, true), bm); c.rotation.z = s * Math.PI / 2; c.position.x = s * 4.6; beam.add(c); }
  /* 灯台のハンドル */
  const crank = grp(g, 1.02, .42, .1); put(crank, box(.3, .42, .26), 0x3c5876, 0, .21, 0);
  const wheel = grp(crank, 0, .5, .2); put(wheel, new T.TorusGeometry(.19, .035, 10, 24), 0xe9b53a); for (let i = 0; i < 3; i++) put(wheel, cyl(.022, .022, .36, 8), 0xe9b53a).rotation.z = i * Math.PI / 3; tagAll(crank, 'crank');
  /* 霧笛 */
  const horn = grp(g, -.98, .42, .35); put(horn, cyl(.11, .15, .42), 0x3c5876, 0, .21, 0);
  const bell = grp(horn, 0, .52, .1); const hb = put(bell, new T.LatheGeometry([[.05, 0], [.07, .3], [.13, .48], [.3, .62], [.27, .6], [.1, .46], [.03, .3]].map(p => new T.Vector2(...p)), 28), new T.MeshLambertMaterial({ color: 0xe9b53a, side: T.DoubleSide }), 0, 0, -.2); hb.rotation.x = Math.PI / 2 - .15; tagAll(horn, 'horn');
  /* 巻き上げ機と鎖 */
  const winch = grp(g, .3, .3, 1.28); for (const s of [-1, 1]) put(winch, box(.07, .36, .3), 0x3c5876, s * .27, .14, 0);
  const drum = grp(winch, 0, .2, 0); put(drum, cyl(.13, .13, .5), 0x9a6a3c).rotation.z = Math.PI / 2; put(drum, box(.05, .34, .05), 0xe9b53a, .33, .1, 0); put(drum, box(.18, .05, .05), 0xe9b53a, .42, .26, 0); tagAll(winch, 'winch');
  const chain = grp(g, .3, .42, 1.46), link = new T.TorusGeometry(.055, .018, 6, 12);
  const links = [...Array(34)].map((_, i) => { const q = put(chain, link, 0xaeb6c2, 0, -i * .105, i * .02, 'winch'); q.rotation.y = i % 2 ? Math.PI / 2 : 0; q.scale.y = 1.25; return q; });
  /* 灯台守 */
  const man = grp(g, ...SPOT.home); const inner = grp(man);
  put(inner, new T.ConeGeometry(.17, .42, 16), 0xf4c430, 0, .24, 0); put(inner, ball(.095, 16), 0xf3c9a1, 0, .48, 0); put(inner, new T.ConeGeometry(.15, .14, 16), 0xf4c430, 0, .57, -.01);
  for (const s of [-1, 1]) { put(inner, cyl(.028, .028, .1, 8), 0x26405a, s * .06, .03, 0); put(inner, ball(.013, 8), 0x1a1a22, s * .035, .485, .088); }
  const arm = grp(inner, .11, .36, 0); put(arm, cyl(.028, .035, .2, 8), 0xf4c430, .04, .08, 0).rotation.z = -.4;
  let ang = 0, on = 0, go = [...SPOT.home];
  return {
    g, glass, beam, wheel, bell, drum, man,
    tick(S, t, dt) {
      on = ease(on, S.lamp ? 1 : 0, Math.min(1, dt * 3)); ang = t / 1700;
      beam.visible = on > .03; beam.rotation.y = -ang; bm.opacity = .3 * on * (.2 + .8 * Math.abs(Math.cos(ang))) * (S.light ? .35 : 1); glass.material.color.setHSL(.13, on * .95, .29 + on * .47);
      if (S.ride && this.duck) { if (man.parent !== this.duck) { this.duck.add(man); man.scale.setScalar(1 / 2.35); man.position.set(-.3, 1.12, 0); man.rotation.y = -Math.PI / 2; } arm.rotation.z = Math.sin(t / 120) * .5 + .3; }
      const to = S.ride ? [man.position.x, man.position.y, man.position.z] : SPOT[S.kp] || SPOT.home;
      const d = Math.hypot(to[0] - man.position.x, to[2] - man.position.z), k = Math.min(1, dt * 4);
      man.position.set(ease(man.position.x, to[0], k), ease(man.position.y, to[1], k), ease(man.position.z, to[2], k));
      inner.position.y = d > .06 ? Math.abs(Math.sin(t / 70)) * .1 : 0; if (!S.ride) arm.rotation.z = S.peek ? Math.sin(t / 120) * .5 + .3 : -.3;
      bell.scale.setScalar(1 + Math.max(0, 1 - (t - (this.hornT || -9e9)) / 900) * .25 * (1 + Math.sin(t / 25) * .3));
      drum.rotation.x = ease(drum.rotation.x, -S.wind * 1.1, k);
      const jig = Math.max(0, 1 - (t - (this.jigT || -9e9)) / 700); links.forEach((q, i) => { q.position.x = Math.sin(t / 28 + i) * .05 * jig * Math.min(1, i / 6); });
      chain.scale.y = S.free ? ease(chain.scale.y, .16, k) : 1;
    },
  };
}
function makeDuck() {
  const g = new T.Group(), Y = 0xffd21f;
  const b = put(g, ball(.5, 32), Y, 0, .33, 0); b.scale.set(1.12, .72, .85); const tl = put(g, new T.ConeGeometry(.2, .4, 16), Y, .5, .52, 0); tl.rotation.z = -.9;
  for (const s of [-1, 1]) { const w = put(g, ball(.24, 20), 0xf5bd10, .1, .42, s * .37); w.scale.set(1.2, .7, .4); }
  put(g, ball(.32, 28), Y, -.32, .86, 0); const bk = put(g, ball(.15, 18), 0xf0762b, -.64, .82, 0); bk.scale.set(1, .42, 1);
  for (const s of [-1, 1]) { put(g, ball(.052, 14), 0x15151c, -.53, .95, s * .17); put(g, ball(.018, 8), new T.MeshBasicMaterial({ color: 0xffffff }), -.572, .972, s * .175); }
  tagAll(g, 'duck'); return g;
}
function makeKey() {
  const g = new T.Group(), m = new T.MeshLambertMaterial({ color: 0xe0a526 });
  put(g, new T.TorusGeometry(.3, .075, 12, 28), m, -.62, 0, 0).rotation.x = Math.PI / 2; put(g, cyl(.07, .07, 1.2, 14), m, .25, 0, 0).rotation.z = Math.PI / 2;
  put(g, box(.13, .12, .3), m, .75, 0, .17); put(g, box(.11, .12, .22), m, .52, 0, .13); tagAll(g, 'key'); return g;
}
/* アヒルのいる所。湯が減ると、島の横へ流れ着く */
const duckAt = w => [1.75 + (1 - w) * 1.0, -1.75 + (1 - w) * 2.2];
const KEY_AT = [-1.05, 2.45];
const lines = (n, len, spread) => { const p = []; for (let i = 0; i < n; i++) { const [x, y, z] = spread(); p.push(x, y, z, x, y + len, z); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); return g; };

/* 風呂の栓が抜けたあとの水位と、アヒルが落ちてくる動き。どちらの世界でも同じ時間で進む */
function flow(o, S, dt) {
  o.water = S.plug ? Math.max(0, o.water - dt / 5) : 1;
  o.duck = S.duck ? Math.min(1, o.duck + dt / 1.1) : 0;
  o.day = ease(o.day, S.light ? 1 : 0, Math.min(1, dt * 7)); o.rain = ease(o.rain, S.shower ? 1 : 0, Math.min(1, dt * 4));
}

/* ================= 小島 ================= */
export function makeSea() {
  const scene = new T.Scene(), o = { scene, water: 1, duck: 0, day: 0, rain: 1 };
  const night = new T.Color(0x101a2c), day = new T.Color(0xf4cdc6), seaN = new T.Color(0x1d4258), seaD = new T.Color(0x58b7a4);
  scene.background = night.clone(); scene.fog = new T.Fog(night.clone(), 7, 24);
  const hemi = new T.HemisphereLight(0xffffff, 0x4b5b70, .9), sun = new T.DirectionalLight(0xffffff, 1); sun.position.set(4, 9, 7); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 26 }); sun.shadow.normalBias = .04; scene.add(hemi, sun);
  const isle = makeIsland(); scene.add(isle.g);
  const geo = new T.PlaneGeometry(64, 64, 52, 52); geo.rotateX(-Math.PI / 2);
  const sea = put(scene, geo, new T.MeshLambertMaterial({ color: 0x1d4258, flatShading: true, transparent: true, opacity: .95 }), 0, 0, 0, 'sea'); sea.castShadow = false;
  /* 海の底と水平線の向こう：白くてつるつるした、ほうろう */
  const enamel = new T.MeshLambertMaterial({ color: 0xfbfaf6, side: T.DoubleSide });
  put(scene, new T.CircleGeometry(30, 48), enamel, 0, -DEEP, 0, 'floor').rotation.x = -Math.PI / 2;
  const rim = put(scene, new T.LatheGeometry([[15, -DEEP], [18.6, -DEEP + .5], [20.4, -1], [21, 1.5], [21.4, 4], [22.3, 4.6], [23.4, 4.2]].map(p => new T.Vector2(...p)), 60), enamel, 0, 0, 0); rim.castShadow = false;
  const hole = put(scene, new T.CircleGeometry(.62, 30), new T.MeshBasicMaterial({ color: 0x23262e }), .3, -DEEP + .015, 3.0); hole.rotation.x = -Math.PI / 2;
  const plug = grp(scene, .3, -DEEP, 3.0); put(plug, cyl(.72, .6, .34, 30), 0x2c2f38, 0, .17, 0, 'plug'); put(plug, new T.TorusGeometry(.17, .045, 8, 18), 0xaeb6c2, 0, .46, 0, 'plug');
  const key = makeKey(); key.position.set(KEY_AT[0], -DEEP + .1, KEY_AT[1]); key.rotation.y = .5; scene.add(key);
  const duck = makeDuck(); duck.scale.setScalar(2.35); duck.rotation.y = .75; scene.add(duck); isle.duck = duck;
  /* 太陽…のような電球 */
  const bulb = grp(scene, 3.4, 11.4, -15); put(bulb, ball(1.25, 28), new T.MeshBasicMaterial({ color: 0xfff6d8, fog: false })); put(bulb, cyl(.6, .75, 1.2), new T.MeshBasicMaterial({ color: 0xb58d5a, fog: false }), 0, 1.6, 0); put(bulb, cyl(.09, .09, 9, 8), new T.MeshBasicMaterial({ color: 0x4a4550, fog: false }), 0, 6.5, 0);
  /* 雨 */
  const rm = new T.LineBasicMaterial({ color: 0xb9d4e6, transparent: true, opacity: .5 }), rain = [0, 1].map(() => { const l = new T.LineSegments(lines(260, .55, () => [(Math.random() - .5) * 13, Math.random() * 14, Math.random() * 13 - 7]), rm); scene.add(l); return l; });
  /* 巨人の顔・手・指 */
  const skin = new T.MeshLambertMaterial({ color: 0xf6c7a2, emissive: 0x5a3626, fog: false }), dark = new T.MeshBasicMaterial({ color: 0x23202a, fog: false });
  const face = grp(scene, 0, -20, -24); put(face, ball(6.2, 40), skin).scale.set(1, .95, .8); const towel = put(face, ball(6.35, 40), new T.MeshLambertMaterial({ color: 0xffffff, fog: false }), 0, .7, -.5); towel.scale.set(1.02, .95, .8);
  put(face, ball(5.2, 36), skin, 0, -.6, 1.6).scale.set(1.02, .82, .8);
  const eyes = [-1, 1].map(s => { put(face, ball(1.05, 24), new T.MeshLambertMaterial({ color: 0xffffff, fog: false }), s * 2.05, .4, 5.0); return put(face, ball(.55, 20), dark, s * 1.95, .2, 5.75); });
  put(face, ball(.5, 18), new T.MeshLambertMaterial({ color: 0xeaa882, fog: false }), 0, -1, 5.75); const mouth = put(face, ball(.62, 20), dark, 0, -2.5, 5.0); mouth.scale.set(1, 1, .5);
  const hand = grp(scene, 0, 30, 0); for (const [x, z, r] of [[-.75, 0, -.22], [.75, .2, .22], [.6, -.75, .18]]) { const f = put(hand, new T.CapsuleGeometry(.42, 2.8, 8, 20), skin, x, 1.7, z); f.rotation.z = -r; } put(hand, ball(1.7, 28), skin, 0, 4.4, 0).scale.set(1.15, 1, .9); put(hand, cyl(1.05, 1.2, 14, 24), skin, 0, 11.6, 0);
  const finger = grp(scene, -1.8, 30, -1.6); put(finger, new T.CapsuleGeometry(.5, 14, 8, 24), skin, 0, 7.4, 0);
  const pos = geo.attributes.position, base = pos.array.slice();
  let bump = 0, faceY = -20, keyUp = 0, lift = 0;
  Object.assign(o, {
    isle, duckObj: duck, pokeT: -9e9, hornT: -9e9, handT: -9e9,
    tick(S, t, dt) {
      const was = o.duck; flow(o, S, dt); if (was < .8 && o.duck >= .8) bump = 1.6;
      bump *= Math.exp(-dt * 1.2);
      const bright = o.day, y0 = -(1 - o.water) * (DEEP + .5);
      scene.background.copy(night).lerp(day, bright); scene.fog.color.copy(scene.background); scene.fog.near = ease(7, 26, 1 - o.water); scene.fog.far = ease(ease(24, 34, bright), 90, 1 - o.water);
      hemi.intensity = ease(1.25, 1.9, bright); sun.intensity = ease(1.0, 1.9, bright); sun.color.setHex(bright > .5 ? 0xfff2da : 0x9db8e6);
      sea.material.color.copy(seaN).lerp(seaD, bright); sea.position.y = y0; sea.visible = o.water > .02;
      const amp = (.07 + o.rain * .1 + bump * .19) * Math.min(1, o.water * 2);
      if (sea.visible) { for (let i = 0; i < pos.count; i++) { const x = base[i * 3], z = base[i * 3 + 2]; pos.array[i * 3 + 1] = Math.sin(x * .9 + t / 620) * amp + Math.cos(z * 1.1 + x * .4 + t / 480) * amp; } pos.needsUpdate = true; }
      isle.tick(S, t, dt);
      rm.opacity = .5 * o.rain; rain.forEach((l, i) => { l.visible = o.rain > .03; l.position.y = -((t / 900 * 14 + i * 14) % 28) + 12; });
      bulb.visible = bright > .3;
      /* アヒル */
      duck.visible = S.duck > 0; const f = o.duck, fy = f < .8 ? 24 * (1 - (f / .8) ** 2) : 0;
      if (S.lift) lift += dt; const up = lift > .9 ? (lift - .9) ** 2 * 7 : 0;
      const pk = Math.max(0, 1 - (t - (o.quackT || -9e9)) / 700);
      const [dx, dz] = duckAt(o.water); duck.position.set(dx + pk * Math.sin(t / 45) * .2, Math.max(-DEEP, y0 - .35) + fy + Math.sin(t / 560) * .08 * o.water + up, dz); duck.rotation.z = Math.sin(t / 700) * .05 * o.water + pk * Math.sin(t / 60) * .2; duck.rotation.x = Math.sin(t / 610) * .05 * o.water;
      /* 栓 */
      const off = S.plug ? Math.min(1, (o.plugK = (o.plugK || 0) + dt * 1.6)) : 0; plug.position.set(.3 + off * 1.25, -DEEP + Math.sin(off * Math.PI) * .6, 3.0 + off * .35);
      /* 鍵と手 */
      const h = (t - o.handT) / 1000; hand.visible = h < 3.4 || (S.lift && lift < 3);
      if (h < 3.4) { const y = h < 1.1 ? ease(26, -DEEP - .1, 1 - (1 - h / 1.1) ** 3) : h < 1.5 ? -DEEP - .1 : -DEEP - .1 + ((h - 1.5) * 5) ** 2 * .5; hand.position.set(KEY_AT[0], y, KEY_AT[1]); keyUp = h > 1.4 ? y + DEEP + .1 : 0; }
      else if (S.lift) hand.position.set(dx + .5, Math.max(duck.position.y + 1.1, 26 * (1 - lift / .8) + duck.position.y), dz - .5);
      key.visible = !S.key || (h > 0 && h < 3.2); key.position.y = -DEEP + .1 + keyUp;
      const p = (t - o.pokeT) / 1000; finger.visible = p < 1.3; if (p < 1.3) { finger.position.y = p < .25 ? 14 * (1 - p / .25) - 1 : p < .6 ? -1 : -1 + (p - .6) ** 2 * 40; if (p > .2 && !o.poked) { bump = 1.1; o.poked = true; } }
      /* のぞきこむ顔 */
      faceY = ease(faceY, S.peek && o.water < .4 && !S.lift ? 5.4 : -20, Math.min(1, dt * 2.4)); face.position.y = faceY; face.visible = faceY > -13; face.rotation.z = Math.sin(t / 1300) * .05;
      const look = S.ride ? duck.position : isle.man.position; eyes.forEach((e, i) => { e.position.x = (i ? 1.95 : -1.95) + look.x * .14; });
      o.lift = lift;
    },
  });
  return o;
}

/* ================= 風呂場 ================= */
export function makeBath() {
  const scene = new T.Scene(), o = { scene, water: 1, duck: 0, day: 0, rain: 1 };
  const bg0 = new T.Color(0x050507), bg1 = new T.Color(0xe7a9a0); scene.background = bg0.clone();
  const hemi = new T.HemisphereLight(0xffffff, 0xc98f86, 0), lampL = new T.PointLight(0xffeccb, 0, 12, 1.1); lampL.position.set(.15, 2.75, .7); lampL.castShadow = true; lampL.shadow.mapSize.set(1024, 1024); lampL.shadow.normalBias = .02; lampL.shadow.radius = 4;
  const glow = new T.PointLight(0xffdf8a, 0, 6, 1.2); glow.position.set(0, .95, .35); scene.add(hemi, lampL, glow);
  const tile = (a, b, rx, ry) => { const t = tex(256, 256, (g, w) => { g.fillStyle = b; g.fillRect(0, 0, w, w); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i * 7 + j * 5) % 6 ? a[0] : a[1]; g.beginPath(); g.roundRect(i * 64 + 3, j * 64 + 3, 58, 58, 6); g.fill(); } }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return new T.MeshLambertMaterial({ map: t }); };
  put(scene, box(4.4, 3.4, .1), tile(['#f4cdc6', '#f0c0b8'], '#fff6f0', 6, 4.6), 0, 1.7, -1.05);
  put(scene, box(.1, 3.4, 4), tile(['#f4cdc6', '#f0c0b8'], '#fff6f0', 6, 4.6), -1.75, 1.7, .9); put(scene, box(.1, 3.4, 4), tile(['#f4cdc6', '#f0c0b8'], '#fff6f0', 6, 4.6), 1.75, 1.7, .9);
  put(scene, box(4.4, .1, 5), tile(['#5f8f9c', '#6b9ba8'], '#cfe0e2', 7, 8), 0, -.05, 1.4);
  /* 扉 */
  put(scene, box(.98, 2.2, .08), 0xfff6f0, 1.08, 1.1, -.99); const outside = put(scene, new T.PlaneGeometry(.8, 2.04), new T.MeshBasicMaterial({ color: 0xffffff }), 1.08, 1.03, -.945);
  const door = grp(scene, 1.48, 0, -.92); put(door, box(.8, 2.04, .06), 0x3f7f8d, -.4, 1.03, 0); put(door, box(.52, .62, .03), 0xbfe0df, -.4, 1.5, .03); put(door, ball(.05, 16), 0xe0a526, -.7, .98, .07); put(door, cyl(.03, .03, .02, 14), 0x1d1d24, -.7, .84, .036).rotation.x = Math.PI / 2; tagAll(door, 'door');
  /* 棚 */
  put(scene, box(.95, .05, .32), 0xb9784a, -.12, 2.02, -.84, 'shelf'); const cup = grp(scene, .2, 2.05, -.84); put(cup, cyl(.07, .06, .16), 0x3f7f8d, 0, .08, 0, 'shelf'); put(cup, cyl(.012, .012, .26, 8), 0xd8402b, .02, .2, 0).rotation.z = -.2;
  const soap = put(scene, box(.17, .07, .1), 0xffffff, .02, 2.08, -.8, 'shelf'); soap.rotation.y = .3;
  /* 電球とひも */
  put(scene, cyl(.008, .008, .5, 6), 0x3a3440, .15, 3.2, .3); put(scene, cyl(.05, .06, .1), 0xb58d5a, .15, 2.92, .3); const bulb = put(scene, ball(.1, 20), new T.MeshBasicMaterial({ color: 0x4d4a50 }), .15, 2.8, .3, 'cord'); bulb.castShadow = false;
  const cord = grp(scene, .5, 0, .3); put(cord, cyl(.009, .009, .9, 6), 0xfff6f0, 0, 2.75, 0); put(cord, ball(.05, 14), 0xd8402b, 0, 2.28, 0); put(cord, box(.3, .95, .2), new T.MeshBasicMaterial({ visible: false }), 0, 2.45, 0); tagAll(cord, 'cord');
  /* シャワー */
  const sh = grp(scene); const pipe = new T.TubeGeometry(new T.CatmullRomCurve3([[-1.12, .95, -.95], [-1.12, 2.2, -.95], [-1.1, 2.42, -.6], [-1.0, 2.38, -.12]].map(p => new T.Vector3(...p))), 40, .028, 10); put(sh, pipe, 0xc9d2d8); const headS = put(sh, cyl(.05, .15, .12), 0xc9d2d8, -.98, 2.31, -.03); headS.rotation.x = -.5;
  const valve = grp(sh, -1.12, 1.18, -.9); for (let i = 0; i < 2; i++) put(valve, cyl(.03, .03, .26, 10), 0xd8402b).rotation.z = i * Math.PI / 2 + .4; put(valve, ball(.055, 14), 0xc9d2d8, 0, 0, .02); put(sh, box(.46, 1.5, .1), new T.MeshBasicMaterial({ visible: false }), -1.12, 1.75, -.88); tagAll(sh, 'shower');
  const wm = new T.LineBasicMaterial({ color: 0xe6f7ff, transparent: true, opacity: .7 }); const drops = new T.LineSegments(lines(110, .2, () => { const a = Math.random() * 7, r = Math.random() * .14; return [Math.cos(a) * r, Math.random() * 1.55, Math.sin(a) * r]; }), wm); drops.position.set(-.95, .7, .08); scene.add(drops);
  /* 湯ぶね：楕円の器 */
  const tub = grp(scene, 0, 0, .55), SZ = .56, white = new T.MeshLambertMaterial({ color: 0xfdfcf8, side: T.DoubleSide });
  const shell = put(tub, new T.LatheGeometry([[0, .32], [.9, .32], [1.08, .38], [1.17, .56], [1.2, .84], [1.24, .9], [1.3, .88], [1.27, .8], [1.2, .5], [1.05, .22], [.7, .14], [0, .14]].reverse().map(p => new T.Vector2(...p)), 64), white, 0, 0, 0, 'tub'); shell.scale.z = SZ;
  for (const [x, z] of [[-.8, .28], [.8, .28], [-.8, -.28], [.8, -.28]]) put(tub, ball(.09, 14), 0xe0a526, x, .08, z).scale.set(1, 1.2, 1);
  const water = put(tub, new T.CircleGeometry(1.17, 48), new T.MeshLambertMaterial({ color: 0x58b7a4 }), 0, .72, 0, 'tub'); water.rotation.x = -Math.PI / 2; water.scale.y = SZ; water.castShadow = false;
  /* 栓の鎖（ふちから湯の中へ） */
  const chain = grp(tub, .42, .93, .56 * 1.2); const lk = new T.TorusGeometry(.026, .008, 6, 10); const links = [...Array(9)].map((_, i) => { const q = put(chain, lk, 0x9aa3ae, 0, -Math.max(0, i - 2) * .046, i < 3 ? .05 - i * .045 : -.09); q.rotation.y = i % 2 ? 1.57 : 0; return q; }); put(chain, box(.4, .5, .3), new T.MeshBasicMaterial({ visible: false }), 0, .02, .04); put(chain, ball(.04, 14), 0xd8402b, 0, -.02, .09); tagAll(chain, 'chain');
  const mini = grp(tub, 0, .32 + DEEP * K, 0); mini.scale.setScalar(K); const isle = makeIsland(); mini.add(isle.g); tagAll(isle.g, 'isle');
  const hole = put(mini, new T.CircleGeometry(.62, 24), new T.MeshBasicMaterial({ color: 0x23262e }), .3, -DEEP + .06, 3.0); hole.rotation.x = -Math.PI / 2; const plug = put(mini, cyl(.72, .6, .34, 24), 0x2c2f38, 1.55, -DEEP + .2, 3.3);
  const key = makeKey(); key.rotation.y = .5; mini.add(key); const duck = makeDuck(); duck.scale.setScalar(2.35 * K); scene.add(duck); isle.duck = duck;
  const bub = [...Array(16)].map(() => { const q = put(tub, ball(.05, 12), new T.MeshLambertMaterial({ color: 0xd9f5ec, transparent: true, opacity: .8 }), 0, 0, 0); q.castShadow = false; q.userData = { x: (Math.random() - .5) * 1.5, z: (Math.random() - .5) * .7, p: Math.random() }; return q; });
  let jig = 0, keyK = 0, liftK = 0;
  Object.assign(o, {
    isle, key, hornT: -9e9, tugT: -9e9, quackT: -9e9,
    tick(S, t, dt) {
      flow(o, S, dt); const L = S.lamp && o.water > .3 ? 1 : 0, sweep = Math.max(0, Math.sin(t / 850));
      scene.background.copy(bg0).lerp(bg1, o.day); hemi.intensity = ease(L * (.12 + sweep * .2), 1.25, o.day); lampL.intensity = o.day * 6.5; glow.intensity = L * (1.2 + sweep * 3.4) * (1 - o.day * .85);
      water.material.emissive.setHex(0xffd86b).multiplyScalar(L * (.25 + sweep * .55) * (1 - o.day * .8)); bulb.material.color.setHex(S.light ? 0xfff3cf : S.lamp ? 0x4d4a50 : 0x060608);
      const shake = Math.max(0, 1 - (t - o.hornT) / 1500); scene.position.set(Math.sin(t / 17) * .018 * shake, Math.cos(t / 14) * .012 * shake, 0);
      wm.opacity = .7 * o.rain; drops.visible = o.rain > .04; drops.position.y = .62 - (t / 260 * .2) % .2; valve.rotation.z = ease(valve.rotation.z, S.shower ? 1.5 : 0, Math.min(1, dt * 6));
      water.visible = o.water > .03; water.position.y = .35 + .37 * o.water; { const r = .84 + .16 * o.water; water.scale.set(r, r * SZ, 1); }
      mini.visible = o.water < .97; isle.tick(S, t, dt);
      plug.visible = !!S.plug;
      const tug = Math.max(0, 1 - (t - o.tugT) / 700); jig = tug; links.forEach((q, i) => { q.position.x = Math.sin(t / 25 + i) * .02 * jig; }); chain.position.y = .93 + tug * .04 * Math.abs(Math.sin(t / 60));
      bub.forEach(q => { const u = (t / 900 + q.userData.p) % 1; q.visible = shake > .05 && o.water > .5; q.position.set(q.userData.x, .7 + u * .12, q.userData.z); q.scale.setScalar(Math.sin(u * Math.PI)); });
      /* アヒル：棚から湯ぶねへ。持ち上げたら手前に */
      const f = o.duck, w = water.position.y - .03, [ax, az] = duckAt(o.water), tx = ax * K, tz = .55 + az * K, H = o.rider ? [.36, .93, 2.45] : [.1, 1.15, 1.35], fy = Math.max(.33, w);
      if (S.lift) liftK = Math.min(1, liftK + dt * 1.1); const lk2 = liftK * liftK * (3 - 2 * liftK), pk = Math.max(0, 1 - (t - o.quackT) / 700);
      const x0 = -.36 + (f ? 0 : shake * Math.sin(t / 30) * .02), a = f < .8 ? f / .8 : 1;
      duck.position.set(ease(ease(x0, tx, a), H[0], lk2), ease(f ? ease(2.05, fy, a * a) + Math.sin(a * Math.PI) * .25 + Math.sin(t / 560) * .008 * o.water : 2.05, H[1], lk2), ease(ease(-.84, tz, a), H[2], lk2));
      duck.rotation.set(0, o.rider ? -1.45 : f ? .75 : 1.1, f ? a * Math.PI * 2 + pk * Math.sin(t / 60) * .25 : 0);
      /* 鍵 */
      if (S.key) keyK = Math.min(1, keyK + dt * 1.3); const kk = keyK * keyK * (3 - 2 * keyK), kx = S.door ? 10.2 : 11, ky = S.door ? 5.1 : 4.2, kz = S.door ? -18.6 : 9;
      key.position.set(ease(KEY_AT[0], kx, kk), ease(-DEEP + .1, ky, kk), ease(KEY_AT[1], kz, kk)); key.rotation.x = S.key ? Math.PI / 2 * kk : 0; key.visible = o.water < .4 && !(S.door && keyK >= 1);
      door.rotation.y = ease(door.rotation.y, S.door ? 1.75 : 0, Math.min(1, dt * 2));
      white.emissive.setScalar(.34 * o.day); outside.visible = !!S.door; o.duckObj = duck;
    },
  });
  return o;
}
