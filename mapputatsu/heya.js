/* まっぷたつの部屋：3Dの部屋。自分の側だけを作り、x=0 の面で切る。
   切り口は、切った立体の裏面を白一色で塗って見せている（中が詰まって見える）。 */
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
export { T };

export const W = 2.7, H = 4.4, BACK = -1.6, FRONT = 1.7;
const MARU = '"Zen Maru Gothic",sans-serif';

/* 7セグの1文字 */
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcfgd' };
export function drawDigit(g, d, x, y, w, h, on, off) {
  const t = w * 0.2, m = h / 2;
  const R = { a: [t * .6, 0, w - t * 1.2, t], g: [t * .6, m - t / 2, w - t * 1.2, t], d: [t * .6, h - t, w - t * 1.2, t],
    f: [0, t * .6, t, m - t * .9], b: [w - t, t * .6, t, m - t * .9], e: [0, m + t * .3, t, m - t * .9], c: [w - t, m + t * .3, t, m - t * .9] };
  for (const k in R) { const lit = SEG[d].includes(k); if (!lit && !off) continue; g.fillStyle = lit ? on : off; const [a, b, c, e] = R[k]; g.beginPath(); g.roundRect(x + a, y + b, c, e, t * .3); g.fill(); }
}

export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  t.redraw = d => { g.clearRect(0, 0, w, h); d(g, w, h); t.needsUpdate = true; };
  return t;
}

/* 漢字を、へんとつくりの境目（インクがいちばん薄い縦の列）がちょうど中央に来るように描く */
export function drawSplitKanji(g, ch, cx, cy, size) {
  const n = 160, c = document.createElement('canvas'); c.width = c.height = n;
  const k = c.getContext('2d', { willReadFrequently: true });
  k.font = `900 ${n * .92}px ${MARU}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(ch, n / 2, n * .54);
  const d = k.getImageData(0, 0, n, n).data;
  let best = 1e9, at = n * .42;
  for (let x = Math.round(n * .27); x < n * .56; x++) {
    let ink = 0; for (let y = 0; y < n; y++) ink += d[(y * n + x) * 4 + 3];
    ink += Math.abs(x - n * .42) * 12;
    if (ink < best) { best = ink; at = x; }
  }
  g.font = `900 ${size * .92}px ${MARU}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(ch, cx + (0.5 - at / n) * size, cy + size * .04);
}

export const TAILS = [
  [[0, 0], [.1, .12], [.13, .4], [.12, .74]],                                              // ぴん
  [[0, 0], [.16, .04], [.27, -.12], [.3, -.42]],                                           // だらん
  [[0, 0], [.18, .1], [.42, .3], [.4, .56], [.18, .58], [.14, .4], [.27, .36]],            // ぐるん
  [[0, 0], [.2, .22], [.02, .36], [.28, .5], [.1, .66], [.34, .8]],                        // ギザギザ
];
export const TAIL_NAMES = ['ぴん', 'だらん', 'ぐるん', 'ギザギザ'];
export const FACE_NAMES = ['上', '右', '下', '左'];

/* だるま8人の顔。似ているが、言葉で言い分けられる程度にはちがう */
const FACES = [
  { brow: 'sad', eye: 'dot', mouth: 'frown' }, { brow: 'mad', eye: 'dot', mouth: 'frown' },
  { brow: 'sad', eye: 'side', mouth: 'smile' }, { brow: 'mad', eye: 'line', mouth: 'smile' },
  { brow: 'flat', eye: 'line', mouth: 'o' }, { brow: 'sad', eye: 'swirl', mouth: 'o' },
  { brow: 'flat', eye: 'wide', mouth: 'line' }, { brow: 'mad', eye: 'side', mouth: 'teeth' },
];
export function drawDaruma(g, w, h, k) {
  const f = FACES[k], c = w / 2; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = '#17302f';
  g.save(); g.fillStyle = '#fff3dc'; g.beginPath(); g.ellipse(c, h * .5, w * .46, h * .44, 0, 0, 7); g.fill(); g.restore();
  for (const s of [-1, 1]) {
    const x = c + s * w * .19, y = h * .46;
    g.lineWidth = w * .06; g.beginPath();
    const slope = f.brow === 'sad' ? .07 : f.brow === 'mad' ? -.07 : 0;
    g.moveTo(x - w * .11, h * .24 + s * slope * h * -1); g.lineTo(x + w * .11, h * .24 + s * slope * h); g.stroke();
    g.lineWidth = w * .035;
    if (f.eye === 'dot') { g.beginPath(); g.arc(x, y, w * .05, 0, 7); g.fill(); }
    if (f.eye === 'line') { g.beginPath(); g.moveTo(x - w * .1, y); g.lineTo(x + w * .1, y); g.stroke(); }
    if (f.eye === 'wide' || f.eye === 'side') {
      g.save(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, w * .11, 0, 7); g.fill(); g.stroke(); g.restore();
      g.beginPath(); g.arc(x + (f.eye === 'side' ? w * .06 : 0), y, w * .035, 0, 7); g.fill();
    }
    if (f.eye === 'swirl') { g.beginPath(); for (let a = 0; a < 15; a += .3) g.lineTo(x + Math.cos(a) * a * w * .0075, y + Math.sin(a) * a * w * .0075); g.stroke(); }
  }
  const y = h * .7; g.lineWidth = w * .045; g.beginPath();
  if (f.mouth === 'frown') g.arc(c, y + h * .09, w * .13, Math.PI * 1.15, Math.PI * 1.85);
  if (f.mouth === 'smile') g.arc(c, y - h * .07, w * .14, Math.PI * .15, Math.PI * .85);
  if (f.mouth === 'line') { g.moveTo(c - w * .12, y); g.lineTo(c + w * .12, y); }
  if (f.mouth === 'o') g.ellipse(c, y, w * .055, h * .07, 0, 0, 7);
  if (f.mouth === 'teeth') { g.rect(c - w * .15, y - h * .05, w * .3, h * .1); for (const q of [-.05, .05]) { g.moveTo(c + w * q, y - h * .05); g.lineTo(c + w * q, y + h * .05); } }
  g.stroke();
}

export function buildRoom(side, nazo) {
  const s = side === 'a' ? -1 : 1;
  const plane = new T.Plane(new T.Vector3(s, 0, 0), 0);
  const clip = [plane];
  const scene = new T.Scene();
  const taps = [];
  const mats = new Map();
  const mat = c => { if (!mats.has(c)) mats.set(c, new T.MeshLambertMaterial({ color: c, clippingPlanes: clip, clipShadows: true })); return mats.get(c); };
  const white = new T.MeshBasicMaterial({ color: 0xffffff, side: T.BackSide, clippingPlanes: clip });
  const texMat = (t, o = {}) => new T.MeshLambertMaterial({ map: t, clippingPlanes: clip, ...o });

  function mesh(geo, m, x, y, z, parent = scene, o = {}) {
    const q = new T.Mesh(geo, typeof m === 'object' ? m : mat(m)); q.position.set(x, y, z);
    q.castShadow = o.cast !== false; q.receiveShadow = true;
    if (o.cut) q.add(new T.Mesh(geo, white));
    if (o.tap) { q.userData.tap = o.tap; taps.push(q); }
    parent.add(q); return q;
  }
  const box = (w, h, d) => new T.BoxGeometry(w, h, d);
  const group = (name, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.userData.view = name; scene.add(g); return g; };

  /* ---- 光 ---- */
  scene.add(new T.HemisphereLight(0xffffff, 0xb98f62, 1.75));
  const sun = new T.DirectionalLight(0xfff0d0, 2.1);
  sun.position.set(-s * 2.4, 6.5, 6); sun.target.position.set(s * 1.3, 1.2, -1); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.002; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 });
  scene.add(sun, sun.target);

  /* ---- 部屋の殻 ---- */
  const wall = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#2b7a75'; g.fillRect(0, 0, w, h); g.fillStyle = '#337f7a';
    for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 30, h);
  });
  wall.wrapS = wall.wrapT = T.RepeatWrapping; wall.repeat.set(2, 1);
  const wood = canvasTex(512, 512, (g, w, h) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = ['#c98a4b', '#c1813f', '#d09456'][i * 5 % 3]; g.fillRect(0, i * 64, w, 64); g.fillStyle = '#9d6530'; g.fillRect(0, i * 64, w, 3); g.fillRect((i * 197) % w, i * 64, 3, 64); }
  });
  const D = FRONT - BACK, mid = (FRONT + BACK) / 2;
  mesh(box(W * 2 + .4, H + .5, .22), texMat(wall), 0, H / 2 - .02, BACK - .11, scene, { cut: 1, cast: false });
  mesh(box(W * 2 + .4, .26, D + .22), texMat(wood), 0, -.13, mid - .11, scene, { cut: 1, cast: false });
  mesh(box(W * 2 + .4, .2, D * .5), 0xf0e2c4, 0, H + .1, BACK + D * .25 - .1, scene, { cut: 1, cast: false });
  mesh(box(.2, H, D), 0x24706b, s * (W + .1), H / 2, mid, scene, { cast: false });
  mesh(box(W * 2, .16, .06), 0xf0e2c4, 0, .08, BACK + .03, scene, { cut: 1, cast: false });
  const rug = canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#e4572e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd9a0'; g.lineWidth = 12; g.strokeRect(20, 20, w - 40, h - 40);
    g.fillStyle = '#ffd9a0'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(64 + i * 64, h / 2, 14, 0, 7); g.fill(); }
  });
  mesh(box(3.7, .05, 1.7), texMat(rug), 0, .025, .75, scene, { cut: 1, cast: false });

  /* ---- 看板（中央・上）：はじめは漢字、自分の側の3つを解くと数字に変わる ---- */
  const sign = group('sign', 0, 3.12, BACK + .1);
  mesh(box(1.12, 1.92, .14), 0x7a4524, 0, 0, 0, sign, { cut: 1, tap: 'sign' });
  const signTex = canvasTex(400, 720, () => {});
  const face = mesh(new T.PlaneGeometry(.98, 1.764), new T.MeshBasicMaterial({ map: signTex, clippingPlanes: clip }), 0, 0, .075, sign, { cast: false, tap: 'sign' });
  const drawSign = digits => signTex.redraw((g, w, h) => {
    if (digits) {
      g.fillStyle = '#17302f'; g.fillRect(0, 0, w, h);
      nazo.digits.forEach((d, i) => drawDigit(g, d, w / 2 - 48, 26 + i * 172, 96, 150, '#ffcf3a', '#21403e'));
    } else {
      g.fillStyle = '#fff3dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#17302f';
      nazo.kanji.forEach((c, i) => drawSplitKanji(g, c, w / 2, 185 + i * 350, 330));
    }
  });

  /* 解いた数だけ点く豆電球 */
  const bulbs = [0, 1, 2].map(i => mesh(new T.SphereGeometry(.065, 16, 12), new T.MeshBasicMaterial({ color: 0x1b4a47 }), s * .74, 3.42 - i * .3, BACK + .07, scene, { cast: false }));

  /* ---- 扉（中央・下） ---- */
  mesh(box(1.5, 2.1, .1), 0xf0e2c4, 0, 1.05, BACK + .04, scene, { cut: 1 });
  const outside = mesh(new T.PlaneGeometry(1.24, 1.96), new T.MeshBasicMaterial({ color: 0xffffff, clippingPlanes: clip }), 0, .98, BACK + .1, scene, { cast: false });
  const door = group('door', s * .62, 0, BACK + .15);
  mesh(box(.62, 1.96, .08), 0xe4572e, -s * .31, .98, 0, door, { tap: 'door' });
  mesh(box(.012, 1.96, .082), new T.MeshBasicMaterial({ color: 0xffffff }), -s * .616, .98, 0, door, { cast: false });
  const wheels = [0, 1, 2, 3].map(i => {
    const t = canvasTex(128, 128, () => {});
    const q = mesh(box(.3, .27, .06), 0xfff3dc, -s * .3, 1.62 - i * .31, .06, door, { tap: 'wheel' + i });
    mesh(new T.PlaneGeometry(.26, .24), new T.MeshBasicMaterial({ map: t, transparent: true }), 0, 0, .031, q, { cast: false });
    q.setDigit = d => t.redraw((g, w, h) => drawDigit(g, d, 40, 16, 48, 96, '#17302f', '#efe0c0'));
    return q;
  });
  const knob = mesh(new T.SphereGeometry(.07, 20, 14), 0xf2b91d, -s * .5, .42, .1, door, { tap: 'knob' });

  /* ---- たんす ---- */
  const chest = group('chest', s * 1.72, 0, BACK + .36);
  mesh(box(1.5, 1.44, .56), 0x8a5029, 0, .74, -.02, chest, { tap: 'chest' });
  mesh(box(1.62, .07, .66), 0x6d3c1c, 0, 1.49, 0, chest, { tap: 'chest' });
  const drawers = nazo.drawers[side].map((ch, i) => {
    const q = mesh(box(.68, .31, .42), 0xd39a5b, (i % 2 ? .36 : -.36), 1.27 - (i >> 1) * .345, .1, chest, { tap: 'drawer' + i });
    const t = canvasTex(256, 116, (g, w, h) => {
      g.fillStyle = '#fff3dc'; g.fillRect(63, 4, 130, 108); g.fillStyle = '#17302f'; g.font = `900 92px ${MARU}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, w / 2, h * .55);
    });
    mesh(new T.PlaneGeometry(.64, .29), new T.MeshBasicMaterial({ map: t, transparent: true }), 0, 0, .212, q, { cast: false });
    for (const k of [-1, 1]) mesh(new T.SphereGeometry(.028, 10, 8), 0x4c2a13, k * .25, 0, .22, q, { cast: false });
    q.userData.z = .1; q.userData.to = .1; return q;
  });

  /* ---- だるまの棚 ---- */
  const shelf = group('shelf', s * 1.72, 1.86, BACK + .2);
  const darumaGeo = new T.LatheGeometry(new T.SplineCurve([[0, -.2], [.12, -.2], [.19, -.13], [.21, -.02], [.18, .1], [.1, .19], [0, .22]].map(p => new T.Vector2(...p))).getPoints(28).map(p => p.setX(Math.max(0, p.x))), 40);
  const darumaTex = [...Array(8).keys()].map(k => canvasTex(200, 180, (g, w, h) => drawDaruma(g, w, h, k)));
  const row = (y, name, color) => {
    mesh(box(1.62, .06, .42), 0x8a5029, 0, y - .23, 0, shelf, { tap: 'shelf' });
    return [0, 1, 2].map(i => {
      const q = mesh(darumaGeo, color, (i - 1) * .5, y, .02, shelf, { tap: name + i });
      const f = mesh(new T.PlaneGeometry(.31, .28), new T.MeshBasicMaterial({ transparent: true }), 0, -.005, .222, q, { cast: false });
      q.setFace = k => { f.material.map = darumaTex[k]; f.material.needsUpdate = true; };
      return q;
    });
  };
  const upper = row(.66, 'upper', 0xd8412f), lower = row(.06, 'lower', 0x3f7fc0);
  nazo.daruma[side].forEach((k, i) => upper[i].setFace(k));

  /* ---- 猫の錠前 ---- */
  const lock = group('lock', s * 1.72, 3.52, BACK + .08);
  mesh(box(1.56, .98, .14), 0xf0e2c4, 0, 0, 0, lock, { tap: 'lock' });
  const clue = canvasTex(560, 120, (g, w, h) => {
    g.fillStyle = '#17302f'; g.font = `700 41px ${MARU}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(side === 'a' ? 'しっぽが ふくらんだら 顔は？' : '目を つぶったら しっぽは？', w / 2, h / 2);
  });
  mesh(new T.PlaneGeometry(1.46, .313), new T.MeshBasicMaterial({ map: clue, transparent: true }), 0, .33, .075, lock, { cast: false });
  const keys = [0, 1, 2, 3].map(i => {
    const q = mesh(box(.33, .33, .1), 0x1f6562, (i - 1.5) * .37, -.01, .1, lock, { tap: 'key' + i });
    const t = canvasTex(128, 128, (g, w) => {
      g.strokeStyle = '#fff'; g.lineWidth = 13; g.lineCap = g.lineJoin = 'round'; g.beginPath();
      if (side === 'a') { g.translate(64, 64); g.rotate(i * Math.PI / 2); g.moveTo(0, 36); g.lineTo(0, -34); g.moveTo(-26, -8); g.lineTo(0, -36); g.lineTo(26, -8); }
      else {
        const P = new T.CatmullRomCurve3(TAILS[i].map(p => new T.Vector3(p[0], p[1], 0))).getPoints(40), xs = P.map(p => p.x), ys = P.map(p => p.y);
        const mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, k = 86 / Math.max(.6, Math.max(...ys) - Math.min(...ys));
        P.forEach(p => g.lineTo(64 + (p.x - mx) * k, 64 - (p.y - my) * k));
      }
      g.stroke();
    });
    mesh(new T.PlaneGeometry(.29, .29), new T.MeshBasicMaterial({ map: t, transparent: true }), 0, 0, .052, q, { cast: false });
    return q;
  });
  const lamps = [0, 1, 2].map(i => mesh(new T.SphereGeometry(.05, 14, 10), new T.MeshBasicMaterial({ color: 0xb9ab8d }), (i - 1) * .22, -.33, .08, lock, { cast: false }));

  /* ---- 猫とちゃぶ台 ---- */
  const cat = group('cat', 0, 0, .62);
  const table = new T.Group(); cat.add(table);
  mesh(new T.CylinderGeometry(1.12, 1.12, .1, 56), 0x8a5029, 0, .56, 0, table, { cut: 1, tap: 'cat' });
  mesh(new T.CylinderGeometry(.07, .09, .52, 16), 0x6d3c1c, s * .68, .27, .3, table);
  mesh(new T.CylinderGeometry(.07, .09, .52, 16), 0x6d3c1c, s * .68, .27, -.4, table);
  const neko = buildCat(mesh, clip, cat, s);
  neko.root.traverse(o => { if (o.isMesh) { o.userData.tap = 'cat'; taps.push(o); } });

  /* ---- つり下げ電灯・植木 ---- */
  const lampProfile = [[.0, .34], [.07, .34], [.12, .26], [.42, .02], [.44, -.04], [0, -.04]].map(p => new T.Vector2(...p));
  const lamp = new T.Group(); lamp.position.set(0, 3.72, .75); scene.add(lamp);
  mesh(new T.LatheGeometry(lampProfile, 40), 0xf2b91d, 0, 0, 0, lamp, { cut: 1, cast: false });
  mesh(new T.CylinderGeometry(.022, .022, .5, 8), 0x17302f, 0, .55, 0, lamp, { cast: false });
  const pot = new T.Group(); pot.position.set(s * 2.3, 0, .35); scene.add(pot);
  mesh(new T.CylinderGeometry(.24, .17, .36, 24), 0xfff3dc, 0, .18, 0, pot);
  for (let i = 0; i < 7; i++) {
    const a = i * .9, l = mesh(new T.SphereGeometry(.13, 14, 10), i % 2 ? 0x5d9c3f : 0x74b24a, Math.cos(a) * .16, .62 + (i % 3) * .16, Math.sin(a) * .16, pot);
    l.scale.set(.6, 2.1, .3); l.rotation.set(Math.sin(a) * .5, -a, -Math.cos(a) * .5);
  }

  return { s, scene, taps, plane, neko, cat, table, lamp, pot, sign, face, drawSign, bulbs, door, wheels, knob, chest, drawers, shelf, upper, lower, lock, keys, lamps, outside, sun };
}

/* 頭が -x、しっぽが +x。左の部屋には前半分、右の部屋には後ろ半分だけが残る */
function buildCat(mesh, clip, parent, s) {
  const FUR = 0xe98a35, BELLY = 0xfff0d8, STRIPE = 0xb85f1b;
  const root = new T.Group(); root.position.y = .61; parent.add(root);
  const body = new T.Group(); body.position.y = .5; root.add(body);
  const R = .29;
  const torso = mesh(new T.CapsuleGeometry(R, .82, 10, 32), FUR, 0, 0, 0, body); torso.rotation.z = Math.PI / 2; torso.scale.set(1.06, 1, 1);
  for (const x of [-.4, -.2, .2, .4]) { const q = mesh(new T.TorusGeometry(R * 1.035, .022, 8, 24, Math.PI), STRIPE, x, 0, 0, body, { cast: false }); q.rotation.y = Math.PI / 2; }

  /* 切り口：金太郎飴のように、中に魚がいる */
  const capTex = canvasTex(256, 256, (g, w) => {
    g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill();
    g.strokeStyle = '#ffd9a8'; g.lineWidth = 12; g.beginPath(); g.arc(128, 128, 108, 0, 7); g.stroke();
    g.fillStyle = '#4fb0dc'; g.beginPath(); g.ellipse(118, 128, 52, 28, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(160, 128); g.lineTo(196, 98); g.lineTo(196, 158); g.fill();
    g.fillStyle = '#17302f'; g.beginPath(); g.arc(90, 122, 6, 0, 7); g.fill();
  });
  const cap = mesh(new T.CircleGeometry(R * 1.0, 40), new T.MeshBasicMaterial({ map: capTex, transparent: true, side: T.DoubleSide }), s * .004, 0, 0, body, { cast: false });
  cap.rotation.y = Math.PI / 2; cap.scale.y = 1.06;

  const legs = [[-.46, .14], [-.46, -.14], [.46, .14], [.46, -.14]].map(([x, z]) => {
    const p = new T.Group(); p.position.set(x, -.16, z); body.add(p);
    mesh(new T.CapsuleGeometry(.082, .2, 6, 14), FUR, 0, -.13, 0, p);
    const paw = mesh(new T.SphereGeometry(.095, 16, 12), BELLY, -.02, -.275, 0, p); paw.scale.set(1.15, .6, 1);
    return p;
  });

  const head = new T.Group(); head.position.set(-.66, .3, .12); body.add(head);
  const skull = mesh(new T.SphereGeometry(.33, 32, 24), FUR, 0, 0, 0, head); skull.scale.set(1.1, .92, .92);
  const muz = mesh(new T.SphereGeometry(.13, 20, 14), BELLY, 0, -.1, .25, head, { cast: false }); muz.scale.set(1.25, .8, .7);
  const nose = mesh(new T.SphereGeometry(.03, 12, 8), 0xe4572e, 0, -.05, .345, head, { cast: false }); nose.scale.set(1.3, .8, .7);
  for (const k of [-1, 1]) {
    const ear = mesh(new T.ConeGeometry(.12, .22, 4), FUR, k * .21, .3, 0, head); ear.rotation.set(0, .78, -k * .28);
    for (const y of [-.07, -.12]) { const h = mesh(new T.CylinderGeometry(.006, .006, .26, 5), 0x7a4524, k * .24, y, .24, head, { cast: false }); h.rotation.set(0, k * .5, Math.PI / 2 + k * (y + .09) * 5); }
    const st = mesh(new T.BoxGeometry(.03, .12, .02), STRIPE, k * .07, .23, .235, head, { cast: false }); st.rotation.x = -.7;
  }
  const open = new T.Group(), shut = new T.Group(); head.add(open, shut);
  for (const k of [-1, 1]) {
    const e = mesh(new T.SphereGeometry(.06, 18, 14), 0x17302f, k * .135, .05, .27, open, { cast: false }); e.scale.set(.85, 1.2, .5);
    mesh(new T.SphereGeometry(.018, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, clippingPlanes: clip }), k * .135 + .02, .085, .305, open, { cast: false });
    const c = mesh(new T.TorusGeometry(.062, .015, 8, 16, Math.PI), 0x17302f, k * .135, .07, .292, shut, { cast: false }); c.rotation.set(-.15, k * .35, Math.PI);
  }

  const tail = new T.Group(); tail.position.set(.62, .14, 0); body.add(tail);
  const tails = TAILS.map(p => {
    const curve = new T.CatmullRomCurve3(p.map(([x, y]) => new T.Vector3(x, y, 0)));
    const g = new T.Group(); tail.add(g);
    const thin = mesh(new T.TubeGeometry(curve, 40, .058, 12), FUR, 0, 0, 0, g);
    const puff = new T.Group(); g.add(puff);
    const pts = curve.getPoints(15), spike = new T.ConeGeometry(.06, .17, 6);
    mesh(new T.TubeGeometry(curve, 40, .1, 12), FUR, 0, 0, 0, puff);
    pts.forEach((q, i) => { if (i) for (let a = 0; a < 6; a++) {
      const t = curve.getTangentAt(i / 15), n = new T.Vector3(-t.y, t.x, 0), b = new T.Vector3(0, 0, 1), an = a * Math.PI / 3 + i * .5;
      const d = n.multiplyScalar(Math.cos(an)).add(b.multiplyScalar(Math.sin(an))).addScaledVector(t, .35).normalize();
      const c = mesh(spike, i % 4 === 0 ? STRIPE : FUR, q.x + d.x * .13, q.y + d.y * .13, d.z * .13, puff, { cast: false });
      c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d);
    } });
    const end = curve.getPoint(1); mesh(new T.SphereGeometry(.062, 14, 10), BELLY, end.x, end.y, 0, g, { cast: false });
    return { g, thin, puff };
  });

  const yaw = [0, .75, 0, -.75], pitch = [-.62, 0, .5, 0];
  let hy = 0, hp = 0;
  return {
    root, body, cap,
    pose(st, ms, dt) {
      hy += (yaw[st.face] - hy) * Math.min(1, dt * 9); hp += (pitch[st.face] - hp) * Math.min(1, dt * 9);
      head.rotation.set(hp, hy + .32, 0);  // 左の人のカメラの方へ、少し向けておく
      open.visible = !st.shut; shut.visible = st.shut;
      tails.forEach((t, i) => { t.g.visible = i === st.tail; t.thin.visible = !st.puff; t.puff.visible = st.puff; });
      tail.rotation.z = Math.sin(ms / 420) * .05; tail.scale.setScalar(st.puff ? 1.08 + Math.sin(ms / 40) * .02 : 1);
      const br = 1 + Math.sin(ms / 900) * .012; body.scale.set(1, br, br);
      legs.forEach(l => (l.rotation.z = 0));
    },
    /* 最後の場面：2台のスマホをまたいで歩く。位置は時計だけで決まる */
    walk(ms, calm) {
      const T0 = 14000, u = (ms % T0) / T0, half = u < .5, k = half ? u * 2 : u * 2 - 1;
      const x = (half ? 1 : -1) * (3.4 - 6.8 * k);
      root.position.x = x; root.rotation.y = half ? 0 : Math.PI;
      const w = ms / 150;
      legs.forEach((l, i) => (l.rotation.z = calm ? 0 : Math.sin(w + (i === 1 || i === 2 ? Math.PI : 0)) * .5));
      body.position.y = .5 + (calm ? 0 : Math.abs(Math.sin(w)) * .025);
      head.rotation.set(0, half ? -.45 : .45, 0); open.visible = true; shut.visible = false;
      tails.forEach((t, i) => { t.g.visible = i === 0; t.thin.visible = true; t.puff.visible = false; });
      tail.rotation.z = Math.sin(ms / 300) * .18;
    },
  };
}
