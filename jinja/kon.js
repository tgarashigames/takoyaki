/* 神社からの脱出：狐の子「こん」
   景品を一つ取るたびに、こんが横取りして勝負をしかけてくる。
     一つめ…化けくらべ（境内にまぎれた偽物を三つ見やぶる）
     二つめ…面くらべ（景品を持ったこんを目で追う）
     三つめ…だるまさんがころんだ（参道を歩いて、こんにさわる）
   勝負のあいだ時計は止まり、しくじった分だけ秒が足される。
   勝負のほかに、こんは四つの場所に一度ずつかくれている。ぜんぶ見つけると結末が変わる。

   game.js（まとめ済みのファイル）からは window.__jinja を通して部品を借りる。
   game.js のほうに足してあるのは、JK.got / act / tap / tick / lock / duel / finale / story / stat / share の呼び出しだけ。
   謎と「狐の窓」は mado.js（window.MADO）。 */
(() => {
const J = window.__jinja;
if (!J || !J.T) return;
const {T, W, sfx, scene, cam} = J;
const v3 = (x, y, z) => new T.V3(x, y, z);
const $ = id => document.getElementById(id);
const S = () => J.S;
const PRIZE = {omen: $L`狐のお面`, kingyo: $L`金魚`, kata: $L`${J.forms[JKS].name}の型抜き`};
const rnd = n => Math.random() * n | 0;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;

/* ---------- 画面の部品 ---------- */
const css = document.createElement('style');
css.textContent = `
#kon{position:fixed;left:50%;bottom:calc(86px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:11;width:min(500px,calc(100vw - 20px));min-height:104px;padding:22px 18px 26px;border:0;text-align:left;cursor:pointer;color:var(--sumi);background:var(--washi),linear-gradient(#fbf3df,#f1e4c6);box-shadow:0 4px 0 #9d7f4c,0 14px 34px rgba(0,0,0,.6);font:500 17px/1.6 var(--maru)}
#kon[hidden]{display:none}
#kon b{position:absolute;left:12px;top:-14px;padding:5px 14px 4px;font:16px/1.2 var(--fude);letter-spacing:.12em;color:#fff3e0;background:var(--shu);transform:rotate(-2deg);box-shadow:0 2px 0 var(--shu2)}
#kon i{position:absolute;right:14px;bottom:8px;font:500 12px var(--maru);color:#7a5a3a}
#kon:focus-visible{outline:3px solid var(--kin)}
#konQ{align-self:center;margin-top:8px;padding:8px 16px;max-width:94%;text-align:center;font:500 16px/1.5 var(--maru);color:var(--sumi);background:var(--washi),linear-gradient(#fbf3df,#f1e4c6);box-shadow:0 3px 0 #9d7f4c;pointer-events:none!important;text-wrap:balance;word-break:auto-phrase}
#konQ:empty{display:none}
#konQ small{display:block;font-size:12.5px;color:#7a3a20}
#konD{position:fixed;left:0;right:0;top:23vh;z-index:7;text-align:center;pointer-events:none;font:clamp(30px,9vw,54px)/1.25 var(--fude);color:#fff3d6;text-shadow:0 0 16px #ff7a2a,0 3px 0 #000}
#konD.look{color:#ff5a3c;text-shadow:0 0 22px #ff1800,0 3px 0 #000}
body.duel .arr.off,body.duel .bag,body.duel #sel,body.duel .msg{visibility:hidden}
#konGo{min-width:220px;min-height:72px;font-size:26px;touch-action:none}
`;
document.head.appendChild(css);
const box = document.createElement('button');
box.id = 'kon'; box.hidden = true;
document.body.appendChild(box);
const quiz = document.createElement('div');
quiz.id = 'konQ'; quiz.setAttribute('aria-live', 'polite');
$('vname').after(quiz);
const chant = document.createElement('div');
chant.id = 'konD';
document.body.appendChild(chant);

/* ---------- 時間（ひと休み中は止まり、はじめから遊ぶと全部捨てる） ---------- */
let run = null, now = 0, jobs = [];
const wait = sec => new Promise(ok => jobs.push({t: now + sec, ok}));
const tween = (sec, f) => new Promise(ok => jobs.push({t0: now, t: now + sec, sec, f, ok}));
const until = test => new Promise(ok => jobs.push({test, ok}));
function pump() {
  const list = jobs; jobs = [];
  for (const j of list) {
    if (j.test) { if (j.test()) j.ok(); else jobs.push(j); continue; }
    if (j.f) j.f(Math.min(1, (now - j.t0) / j.sec));
    if (now >= j.t) j.ok(); else jobs.push(j);
  }
}
const still = () => until(() => !J.camS.from);

/* ---------- こんの姿 ---------- */
const std = (color, more) => new T.Std(Object.assign({color, roughness: .85}, more));
const M = {
  white: std(0xf7efe0, {emissive: 0x574e48}), red: std(0xc8321e, {emissive: 0x2a0703}), skin: std(0xf4cfae, {emissive: 0x2c1c12}),
  hair: std(0x17110f), wood: std(0x7a4f2c), fur: std(0xe59a45, {emissive: 0x33190a}), dark: std(0x1a1010), cheek: std(0xe88a78),
};
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; return o; };
const glow = J.mats.foxfire;
const redGlow = glow.clone(); redGlow.color.setHex(0xff3a10); redGlow.depthTest = false;
const blueGlow = glow.clone(); blueGlow.depthTest = false;

/* しっぽ：先が白い、ふっくらした一本。y が上がるほどうしろへ反らせる */
function makeTail(k = 1) {
  const L = .46, N = 22, cut = 16;
  const prof = i => { const t = i / N; return new T.V2(Math.max(.002, .1 * Math.pow(Math.sin(Math.PI * Math.pow(t, .72)), .8) + .018 * (1 - t)), t * L); };
  const piece = (a, b, m) => {
    const pts = []; for (let i = a; i <= b; i++) pts.push(prof(i));
    const g = new T.Lathe(pts, 24), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = y / L;
      const tuft = 1 + .07 * Math.sin(Math.atan2(z, x) * 7 + t * 9) * t; /* 毛のふさ */
      p.setXYZ(i, x * tuft, y * .92, z * tuft - .2 * Math.sin(t * 2.4));
    }
    g.computeVertexNormals();
    return mesh(g, m);
  };
  const tail = new T.Group();
  tail.add(piece(0, cut, M.fur), piece(cut, N, M.white));
  tail.scale.setScalar(k);
  return tail;
}
function makeEars(k = 1) {
  const g = new T.Group();
  for (const s of [-1, 1]) {
    const e = mesh(new T.Cone(.05, .12, 4), M.fur, s * .08, 0, 0);
    e.rotation.z = -s * .22; g.add(e);
  }
  g.scale.setScalar(k);
  return g;
}
/* 布と髪の模様 */
function paint(w, h, f, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
  const t = new T.CanvasTex(c); t.colorSpace = T.SRGB; t.wrapS = t.wrapT = 1000;
  if (rep) t.repeat.set(rep[0], rep[1]);
  return t;
}
const weave = (base, a, b) => paint(64, 64, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) { c.fillStyle = (x + y) % 4 ? a : b; c.globalAlpha = .1 + Math.random() * .12; c.fillRect(x, y, 2, 1); }
}, [5, 5]);
const hairTex = paint(256, 64, (c, w, h) => {
  c.fillStyle = '#15100f'; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x++) { c.fillStyle = Math.random() < .5 ? '#3a2c2c' : '#070505'; c.globalAlpha = Math.random() * .6; c.fillRect(x, 0, 1, h); }
});
M.cloth = std(0xffffff, {map: weave('#fbf4e6', '#d9ccb4', '#ffffff'), emissive: 0x4a423c});
M.hakama = std(0xffffff, {map: weave('#c42a1a', '#7e1208', '#ec5a40'), emissive: 0x2c0803, side: 2});
M.hair = std(0xffffff, {map: hairTex, roughness: .42});
M.gold = std(0xe2b34a, {metalness: .75, roughness: .3, emissive: 0x3a2604});
M.cloth.side = 2;

function makeKon() {
  const g = new T.Group();
  const lathe = (pts, m, seg = 32, a = 0, len = Math.PI * 2) => mesh(new T.Lathe(pts.map(p => new T.V2(p[0], p[1])), seg, a, len), m);
  /* 袴：ひだを寄せて、すそへ広げる */
  const hk = lathe([[.118, .575], [.13, .5], [.155, .4], [.182, .28], [.205, .17], [.21, .125], [.2, .12]], M.hakama, 96);
  const p = hk.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = (.575 - y) / .455, a = Math.atan2(x, z);
    const k = 1 + (.018 + .055 * d) * (Math.abs((a * 16 / Math.PI / 2 % 1 + 1) % 1 - .5) * 4 - 1);
    p.setXYZ(i, x * k, y, z * k * .92);
  }
  hk.geometry.computeVertexNormals(); g.add(hk);
  /* 白衣 */
  const top = lathe([[.122, .53], [.135, .6], [.138, .67], [.122, .73], [.085, .775], [.05, .8], [.046, .83]], M.cloth);
  top.scale.z = .84; g.add(top);
  for (const s of [-1, 1]) { /* 衿の重ね */
    const c = mesh(new T.Box(.022, .2, .012), M.red, s * .032, .715, .098); c.rotation.set(-.38, 0, s * .36); g.add(c);
    const w = mesh(new T.Box(.016, .2, .012), M.white, s * .05, .712, .094); w.rotation.set(-.38, 0, s * .36); g.add(w);
  }
  const obi = mesh(new T.Cyl(.128, .13, .05, 32), M.red, 0, .56, 0); obi.scale.z = .92; g.add(obi);
  for (const s of [-1, 1]) { /* 前で結んだひもと鈴 */
    const loop = mesh(new T.Sphere(.034, 14, 10), M.red, s * .038, .562, .128); loop.scale.set(1.15, .62, .4); loop.rotation.z = s * .3; g.add(loop);
    const st = mesh(new T.Box(.016, .17, .006), M.red, s * .022, .47, .142); st.rotation.set(-.14, 0, s * .1); g.add(st);
    g.add(mesh(new T.Cyl(.028, .028, .1, 10), M.white, s * .07, .08, 0));
    const foot = mesh(new T.Sphere(.04, 14, 10), M.white, s * .07, .055, .03); foot.scale.set(.85, .6, 1.5); g.add(foot);
    g.add(mesh(new T.Box(.075, .022, .165), M.wood, s * .07, .025, .025));
    const arm = new T.Group();
    arm.position.set(s * .115, .735, 0);
    const sl = mesh(new T.Cyl(.05, .1, .27, 20, 1, true), M.cloth, 0, -.135, 0), hem = mesh(new T.Cyl(.1, .102, .018, 20, 1, true), M.hakama, 0, -.262, 0);
    sl.scale.z = hem.scale.z = .62;
    const hand = mesh(new T.Sphere(.03, 12, 10), M.skin, 0, -.285, .01); hand.scale.set(.85, 1.15, .85);
    arm.add(sl, hem, hand);
    arm.rotation.z = s * .3;
    g.add(arm); arm.name = s < 0 ? 'armL' : 'armR';
  }
  g.add(mesh(new T.Sphere(.022, 14, 12), M.gold, 0, .535, .15));
  const head = new T.Group();
  head.name = 'head'; head.position.y = .92;
  head.add(mesh(new T.Sphere(.14, 24, 18), M.skin));
  /* おかっぱ：頭にかぶさる丸みと、顔をよけて垂れる横と後ろ */
  const cap = mesh(new T.Sphere(.158, 32, 22), M.hair, 0, .024, -.026);
  const bob = lathe([[.15, .06], [.163, .0], [.17, -.07], [.166, -.13], [.15, -.15]], M.hair, 40, .72, Math.PI * 2 - 1.44);
  bob.position.z = -.012; M.hair.side = 2;
  head.add(cap, bob);
  for (const s of [-1, 1]) {
    const e = mesh(new T.Sphere(.017, 10, 8), M.dark, s * .05, -.005, .133); e.scale.y = 1.35;
    const c = mesh(new T.Sphere(.02, 10, 8), M.cheek, s * .082, -.045, .108); c.scale.z = .4;
    head.add(e, c);
  }
  const mo = mesh(new T.Sphere(.02, 10, 8), M.red, 0, -.06, .125); mo.scale.set(1.2, .6, .5);
  head.add(mo);
  const mask = J.mask(); mask.name = 'mask';
  mask.position.set(0, -.005, .11); head.add(mask);
  const eyes = new T.Group(); eyes.name = 'eyes'; eyes.visible = false;
  for (const s of [-1, 1]) { const e = new T.Sprite(blueGlow); e.scale.set(.2, .2, 1); e.position.set(s * .05, .03, .2); e.renderOrder = 6; eyes.add(e); }
  head.add(eyes);
  g.add(head);
  const tail = makeTail(); tail.name = 'tail'; tail.position.set(0, .3, -.15);
  g.add(tail);
  g.scale.setScalar(1.12);
  return g;
}
const part = (k, n) => k.getObjectByName(n);
const eyes = (k, on, red) => { const e = part(k, 'eyes'); e.visible = !!on; e.children.forEach(s => s.material = red ? redGlow : blueGlow); };
const kon = makeKon();
kon.visible = false; scene.add(kon);
const faceTo = (o, p) => { o.rotation.y = Math.atan2(p.x - o.position.x, p.z - o.position.z); };
function unmask(on) {
  const m = part(kon, 'mask');
  if (on) { m.position.set(.15, .06, .0); m.rotation.set(0, 1.2, -.25); }
  else { m.position.set(0, -.005, .11); m.rotation.set(0, 0, 0); }
}

/* こんに当てる灯り。いつも一つだけ置いて、いないときは明るさを0にする（灯りの数が変わると描画がつかえるため） */
const key = new T.Light(0xffc890, 0, 5, 1.5);
scene.add(key);

/* 足もとの霧と、提灯から舞う火の粉 */
const mistTex = paint(128, 128, c => {
  for (let i = 0; i < 26; i++) {
    const x = 30 + Math.random() * 68, y = 46 + Math.random() * 36, r = 12 + Math.random() * 20;
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(190,205,235,.16)'); g.addColorStop(1, 'rgba(190,205,235,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  }
});
const mist = [], sparks = [];
for (const [x, z] of [[-3, 4], [3.4, 1], [-3.6, -4], [3.2, -6.5], [0, -9.4], [-6.5, .5], [-12.6, -1.8], [-8, 3.2], [7, -1.6], [13.2, 2.4], [10.4, -2.4], [3.6, 11.2], [-3.8, 11]]) {
  const m = new T.Sprite(new T.SpriteMat({map: mistTex, transparent: true, depthWrite: false, opacity: .5}));
  m.scale.set(6.5, 1.9, 1); m.userData = {x, z, ph: Math.random() * 6}; scene.add(m); mist.push(m);
}
const sparkMat = glow.clone(); sparkMat.color.setHex(0xff9a40);
for (let i = 0; i < 34; i++) {
  const s = new T.Sprite(sparkMat), at = [[0, 9], [0, -10], [10.5, 0], [-10.2, 0]][i % 4];
  s.scale.setScalar(.035 + Math.random() * .035);
  s.userData = {x: at[0] + (Math.random() - .5) * 7, z: at[1] + (Math.random() - .5) * 7, ph: Math.random() * 9, v: .16 + Math.random() * .2};
  scene.add(s); sparks.push(s);
}
function air(t) {
  for (const m of mist) { const u = m.userData; m.position.set(u.x + Math.sin(t * .11 + u.ph) * 1.4, .5, u.z); const near = Math.min(1, Math.max(0, (cam.position.distanceTo(m.position) - 2.5) / 3.5)); m.material.opacity = (.24 + Math.sin(t * .3 + u.ph) * .08) * near; }
  for (const s of sparks) { const u = s.userData, h = (t * u.v + u.ph) % 3.6; s.position.set(u.x + Math.sin(t * .8 + u.ph) * .35, .3 + h, u.z + Math.cos(t * .6 + u.ph) * .3); s.visible = h < 3.2; }
}

/* 景品を手に持たせる */
const held = new T.Sprite(new T.SpriteMat({transparent: true}));
held.scale.set(.46, .46, 1); held.visible = false; scene.add(held);
const texs = {};
function hold(k, item) {
  if (!item) { held.visible = false; return; }
  if (!texs[item]) {
    const im = new Image(), tx = texs[item] = new T.CanvasTex(im);
    tx.colorSpace = T.SRGB; im.onload = () => { tx.needsUpdate = true; }; im.src = J.thumbs[item] || '';
  }
  held.material.map = texs[item]; held.material.needsUpdate = true;
  held.visible = true; held.userData.k = k;
}

/* どろん */
const puffs = [];
function puff(p, big = 1) {
  for (let i = 0; i < 9; i++) {
    const s = new T.Sprite(glow.clone());
    s.position.copy(p); s.scale.setScalar(.2);
    s.userData = {v: v3((Math.random() - .5) * 1.6, Math.random() * 1.4, (Math.random() - .5) * 1.6).multiplyScalar(big), t: 0, big};
    scene.add(s); puffs.push(s);
  }
}
const chest = o => o.position.clone().add(v3(0, .7, 0));
function show(p, look) {
  kon.position.copy(p); kon.visible = true; faceTo(kon, look || cam.position);
  puff(chest(kon)); sfx.fox();
}
function vanish() { if (kon.visible) puff(chest(kon)); kon.visible = false; hold(null); }

/* いまの場所で、目の前に立たせる位置 */
function front(d) {
  const s = J.stations[S().view], dir = s.look.clone().sub(s.pos); dir.y = 0; dir.normalize();
  return v3(s.pos.x, 0, s.pos.z).add(dir.multiplyScalar(d));
}

/* 目の前にあらわれて、カメラもこんを見る。終わったら home() で元の向きへ */
function appear() {
  show(front(2.4), null);
  const p = J.stations[S().view].pos.clone(); p.y = 1.35;
  J.move({pos: p, look: kon.position.clone().add(v3(0, .5, 0))}, .5);
}
const home = () => J.move(J.stations[S().view], .6);

/* ---------- せりふ ---------- */
let next = null;
box.onclick = () => { if (next) { const f = next; next = null; sfx.tap(); f(); } };
async function talk(...lines) {
  $('msg').classList.remove('on');
  for (const l of lines) {
    box.innerHTML = $L`<b>こん</b><span></span><i>タップでつぎへ</i>`;
    box.children[1].textContent = l;
    box.hidden = false; box.focus({preventScroll: true});
    kon.userData.nod = now;
    await new Promise(ok => { next = ok; });
  }
  box.hidden = true;
}
const ask = (t, sub) => { quiz.textContent = t || ''; if (sub) { const s = document.createElement('small'); s.textContent = sub; quiz.appendChild(s); } };
let toastT = 0;
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 1500); }
function miss(sec) { S().pen += sec; run.miss++; run.bad++; toast($L`化かされた！ ＋${sec}秒`); }

async function black(f) {
  $('cineBlk').classList.add('on'); await wait(.45);
  f(); await wait(.15);
  $('cineBlk').classList.remove('on'); await wait(.35);
}
function music() { S().secret ? sfx.near() : sfx.far(); }
function jump(view) { S().view = view; J.cut(J.stations[view]); J.label(); }
const arrows = on => ['aL', 'aR'].forEach(id => $(id).classList.toggle('off', !on));

/* ---------- 一つめ：化けくらべ ---------- */
/* しっぽや耳や目玉は、狐の窓の中でだけ見える */
const hide = o => { o.userData.onlyB = 1; o.visible = false; return o; };
const FAKES = [
  {view: 0, riddle: $L`今夜は、空がにぎやかだね。`, got: $L`月がふたつあるわけ、ないか。`, r: .7, make() {
    const g = new T.Group();
    g.position.set(-.35, 2.95, 15.6); g.scale.setScalar(.14); /* 鳥居の向こうに、低く浮かべる */
    const face = new T.Group(); g.add(face);
    const bas = c => new T.Basic({color: c, fog: false});
    face.add(new T.Mesh(new T.Circle(4, 40), bas(0xfff3d0)));
    for (const s of [-1, 1]) {
      const ear = new T.Mesh(new T.Cone(1.2, 2.6, 3), bas(0xfff3d0)); ear.position.set(s * 2.3, 3.9, -.1); ear.rotation.z = -s * .45; face.add(hide(ear));
      const eye = new T.Mesh(new T.Circle(.38, 16), bas(0x8a5a20)); eye.position.set(s * 1.3, .5, .1); eye.scale.y = .45; face.add(hide(eye)); eye.name = 'eye';
    }
    const nose = new T.Mesh(new T.Circle(.3, 3), bas(0x8a5a20)); nose.position.set(0, -.7, .1); nose.rotation.z = -Math.PI / 2; face.add(hide(nose));
    face.lookAt(0, 1.6, 7.4);
    g.userData.live = t => { face.children.forEach(c => { if (c.name === 'eye') c.scale.y = t % 3 < .18 ? .06 : .45; }); };
    return g;
  }},
  {view: 1, riddle: $L`おさいせん、いつもの二倍いれていいよ。`, got: $L`賽銭箱がふたつは、よくばりすぎた。`, r: .6, aim: .4, make() {
    const g = new T.Group(); g.position.set(-1.75, 0, -7.5); g.rotation.y = .25;
    g.add(mesh(new T.Box(.95, .55, .5), J.mats.woodD, 0, .3, 0), mesh(new T.Box(1.05, .07, .6), J.mats.wood, 0, .6, 0));
    for (let i = -4; i <= 4; i++) g.add(mesh(new T.Box(.04, .05, .52), J.mats.woodL, i * .11, .65, 0));
    const tail = makeTail(1.5); tail.position.set(.5, .15, -.1); tail.rotation.y = -1.2; g.add(hide(tail));
    const ears = makeEars(1.3); ears.position.set(0, .72, -.2); g.add(hide(ears));
    g.userData.live = t => { tail.rotation.z = Math.sin(t * 5) * .35; };
    return g;
  }},
  {view: 2, riddle: $L`ぶらぶら、ぴかぴか。見られてるのは、そっち。`, got: $L`目玉はしまったつもりだったのに。`, r: .5, aim: 0, make() {
    const g = new T.Group(); g.position.set(10.9, 2.25, 1.6);
    const l = J.lantern(J.mats.lanW, 1.5); g.add(l);
    const eye = new T.Group(); g.add(hide(eye));
    const e1 = mesh(new T.Sphere(.1, 18, 14), M.white, 0, .08, .24), e2 = mesh(new T.Sphere(.052, 14, 10), M.dark, 0, .08, .315);
    eye.add(e1, e2);
    const to = mesh(new T.Box(.13, .3, .025), M.red, 0, -.3, .22); to.rotation.x = -.25; g.add(hide(to));
    const tail = makeTail(1.1); tail.position.set(0, -.2, -.2); g.add(hide(tail));
    g.userData.live = t => { g.rotation.z = Math.sin(t * 1.7) * .1; to.scale.y = 1 + Math.sin(t * 4) * .2; tail.rotation.z = Math.sin(t * 6) * .4; eye.scale.y = t % 4 > .15 ? 1 : .1; };
    return g;
  }},
  {view: 3, riddle: $L`兄がいて、弟がいて……あとは、だれ？`, got: $L`石のふりは、しっぽがかゆくなる。`, r: .75, aim: .9, make() {
    const g = J.statue(false); g.position.set(-10.2, 0, .9); g.scale.setScalar(.72);
    g.traverse(o => { delete o.userData.act; });
    const tail = makeTail(1.7); tail.position.set(.25, 1.05, -.1); tail.rotation.y = -1; g.add(hide(tail));
    g.userData.live = t => { tail.rotation.z = Math.sin(t * 5) * .4; };
    g.userData.moss.forEach(m => { m.visible = false; }); g.userData.mossM.visible = false; g.userData.insc.visible = false;
    return g;
  }},
];
let fake = null;
function dropFake() { if (fake) scene.remove(fake.o); fake = null; }

async function bake(item) {
  await talk($L`それ、いいなあ。……もーらった！`);
  J.take(item); hold(kon, item); sfx.no();
  await talk($L`返してほしい？ じゃあ、化けくらべ。`, $L`境内に、ひとつ多いものがある。それがわたし。三つ見やぶったら返したげる。`, $L`……窓でのぞけば、しっぽくらいは見えるかもね。`);
  vanish(); home(); arrows(true); JK.lock = false;
  const order = [];
  let last = S().view;
  for (let i = 0; i < 3; i++) { /* いまいる場所の外から選ぶ */
    const f = shuffle(FAKES.filter(f => !order.includes(f) && f.view !== last))[0];
    order.push(f); last = f.view;
  }
  for (let i = 0; i < 3; i++) {
    const f = order[i], o = f.make();
    scene.add(o);
    fake = {f, o, done: null};
    ask($L`「${f.riddle}」`, $L`ひとつ多いものをさがしてタップ　${i + 1}／3`);
    await new Promise(ok => { fake.done = ok; });
    const p = o.position.clone().add(v3(0, f.aim || 0, 0));
    puff(p); sfx.plink(); dropFake();
    JK.lock = true; ask('');
    await still(); appear(); await wait(.5);
    await talk(i < 2 ? f.got : $L`${f.got}……三つとも見やぶられた。`);
    if (i < 2) { vanish(); home(); JK.lock = false; }
  }
  if (!run.miss) J.unlock('bake');
  await talk($L`いいもん。まだ、あと二回あるし。`);
}

/* ---------- 二つめ：面くらべ ---------- */
let choose = null, kids = [];
const slotX = (i, n) => (i - (n - 1) / 2) * (cam.aspect > 1 ? 1.15 : n > 3 ? .8 : 1);
const NAMES = {3: [$L`左`, $L`まん中`, $L`右`], 4: [$L`一`, $L`二`, $L`三`, $L`四`]};
function clearKids() { kids.forEach(k => scene.remove(k)); kids = []; choose = null; }
function lineUp(n) {
  clearKids();
  for (let i = 0; i < n; i++) {
    const k = makeKon(); k.position.set(slotX(i, n), 0, -5.1); k.userData.slot = i;
    scene.add(k); kids.push(k); puff(chest(k));
  }
}
async function menkurabe(item) {
  await talk($L`また取ったの？ ……もーらった！`);
  J.take(item); hold(kon, item); sfx.no();
  await talk($L`こんどは面くらべ。景品を持ってるわたしを、目で追って。`);
  await black(() => { vanish(); jump(1); });
  const stages = [[3, 4, .72], [3, 6, .46], [4, 7, .4]];
  for (let s = 0; s < stages.length; s++) {
    const [n, swaps, sec] = stages[s];
    for (;;) {
      lineUp(n); sfx.fox();
      const real = kids[rnd(n)];
      hold(real, item); held.userData.up = 1;
      ask($L`景品を持っているこんを覚えて`, (s + 1) + '／3');
      await wait(1.7);
      await tween(.35, t => { held.userData.up = 1 - t; }); held.visible = false;
      const night = s === 2;
      if (night) { ask($L`灯りを消すよ。目の光をよく見て`, '3／3'); kids.forEach(k => eyes(k, true)); sfx.wind(); await tween(.7, t => { W.lightMul = 1 - t * .85; }); }
      else ask($L`目をはなさないで`, (s + 1) + '／3');
      let prev = '';
      for (let c = 0; c < swaps; c++) {
        let a, b;
        do { a = kids[rnd(n)]; b = kids[rnd(n)]; } while (a === b || [a.userData.slot, b.userData.slot].sort().join() === prev);
        prev = [a.userData.slot, b.userData.slot].sort().join();
        const xa = a.position.x, xb = b.position.x;
        sfx.ka();
        await tween(sec, t => {
          const e = ease(t), d = Math.sin(t * Math.PI) * .75;
          a.position.x = xa + (xb - xa) * e; b.position.x = xb + (xa - xb) * e;
          a.position.z = -5.1 + d; b.position.z = -5.1 - d;
        });
        [a.userData.slot, b.userData.slot] = [b.userData.slot, a.userData.slot];
        await wait(.07);
      }
      if (night) { await tween(.5, t => { W.lightMul = .15 + t * .85; }); kids.forEach(k => eyes(k, false)); }
      ask($L`景品を持っているのは、どのこん？`, $L`こんをタップ`);
      J.acts('<div class="row">' + NAMES[n].map(t => `<button class="sm" style="background:rgba(20,12,6,.8);min-width:62px">${t}</button>`).join('') + '</div>');
      const pick = await new Promise(ok => {
        choose = ok;
        [...$('acts').querySelectorAll('button')].forEach((b, i) => { b.onclick = () => choose && choose(kids.find(k => k.userData.slot === i)); });
      });
      choose = null; J.acts('');
      hold(real, item); held.userData.up = 1;
      if (pick === real) { sfx.get(); ask($L`あたり！`); await wait(1); break; }
      sfx.no(); miss(10); ask($L`ざんねん、こっちでした`); await wait(1.7);
    }
  }
  ask(''); clearKids(); hold(null);
  appear(); await wait(.5);
  if (!run.miss) J.unlock('men');
  await talk($L`……目、いくつついてるの。`, $L`つぎは、ぜったい負けないから。`);
}

/* ---------- 三つめ：だるまさんがころんだ ---------- */
let walking = false;
const START = -2, GOAL = 6.7, KZ = 8.1;
async function daruma(item) {
  await talk($L`三つめ……。それ取られたら、帰っちゃうじゃん。`, $L`だめ。もーらった！`);
  J.take(item); hold(kon, item); sfx.no();
  await talk($L`さいごは、だるまさんがころんだ。参道を歩いて、わたしにさわれたら返す。`, $L`見てるときに動いたら、最初からね。`);
  sfx.off();
  J.acts('');
  let z = START;
  const place = () => {
    const c = J.camS;
    c.pos.set(0, 1.5 + Math.abs(Math.sin(z * 4.2)) * .035, z);
  };
  const begin = () => {
    z = START; S().view = 0; $('vname').textContent = $L`参道`;
    J.cut({pos: v3(0, 1.5, z), look: v3(0, 1.2, KZ)});
    kon.visible = true; kon.position.set(0, 0, KZ); kon.rotation.set(0, 0, 0); kon.scale.setScalar(1.35); eyes(kon, false); hold(null);
  };
  await black(begin);
  J.acts($L`<button class="btn" id="konGo">おして進む</button>`);
  const b = $('konGo');
  const on = e => { e.preventDefault(); walking = true; }, off = () => { walking = false; };
  b.addEventListener('pointerdown', on);
  ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(n => b.addEventListener(n, off));
  b.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) on(e); });
  b.addEventListener('keyup', off); b.addEventListener('contextmenu', e => e.preventDefault());
  walking = false;
  ask($L`押しているあいだ歩く。こんがふり向く前に、手をはなす`);
  let step = 0;
  /* sec のあいだ歩かせる。こんにさわれたら true */
  const walk = async sec => {
    const end = now + sec;
    let before = now;
    while (now < end) {
      await wait(0);
      const dt = Math.min(.1, now - before); before = now;
      if (walking) {
        z += dt * 1.4; step += dt; place();
        if (step > .42) { step = 0; sfx.click(); }
        if (z >= GOAL) return true;
      }
    }
    return false;
  };
  await wait(.6);
  const words = TGL.lang === 'ja' ? [...$L`だるまさんがころんだ`] : $L`だるまさんがころんだ`.match(TGL.lang === 'ko' ? /.\s?/g : /.{1,2}/g);  // どの言葉でも10〜11拍
  let won = false;
  while (!won) {
    chant.className = '';
    const near = (z - START) / (GOAL - START);
    const beat = [.3, .21, .14][Math.min(2, rnd(2) + (near > .55 ? 1 : 0))];
    const trick = Math.random() < .4 ? 5 : -1; /* 「だるまさんが」で一拍ためる */
    for (let i = 0; i < words.length && !won; i++) {
      chant.textContent = words.slice(0, i + 1).join('');
      sfx.ka();
      won = await walk(i === trick ? .7 : i > 5 ? beat * .75 : beat);
    }
    if (won) break;
    /* ふり向く。向ききるまでは動いていても見のがす */
    sfx.don(); chant.className = 'look';
    await tween(.24, t => { kon.rotation.y = Math.PI * ease(t); });
    eyes(kon, true, near > .55);
    await wait(.12);
    const lookEnd = now + .8 + Math.random() * .9;
    let caught = false;
    while (now < lookEnd && !caught) { if (walking) caught = true; else await wait(0); }
    if (caught) {
      b.disabled = true; walking = false;
      chant.textContent = $L`みーつけた`;
      sfx.slam(); sfx.fox(); eyes(kon, true, true);
      document.body.classList.add('tatari');
      const from = kon.position.z, to = z + .95;
      await tween(.16, t => { kon.position.z = from + (to - from) * t; kon.position.y = .42 * t; });
      miss(10); await wait(.95);
      chant.textContent = '';
      await black(() => { document.body.classList.remove('tatari'); begin(); });
      b.disabled = false; await wait(.5);
      continue;
    }
    eyes(kon, false);
    await tween(.2, t => { kon.rotation.y = Math.PI * (1 - ease(t)); });
  }
  walking = false; chant.textContent = ''; ask(''); J.acts('');
  sfx.get();
  await tween(.3, t => { kon.rotation.y = Math.PI * ease(t); });
  kon.scale.setScalar(1.12); eyes(kon, false);
  J.move({pos: v3(0, 1.35, KZ - 2.4), look: v3(0, .5, KZ)}, .5); await wait(.6);
  if (!run.miss) J.unlock('daruma');
  await talk($L`……さわられた。`, $L`ずるいよ。みんな景品だけもらって、すぐ帰っちゃう。`, $L`……もうちょっとだけ、遊びたかったのに。`);
  music();
}

/* ---------- 勝負の出入り ---------- */
const DUELS = [bake, menkurabe, daruma];
async function duel(item) {
  const me = run;
  JK.lock = true; S().busy = 1;
  await wait(2.1); window.MADO.close();
  await still();
  await until(() => !$('paper'));
  J.selectItem(null);
  me.busyPeek = true; hidePeek();
  if (S().focus) J.leaveFocus();
  await wait(.1); await still();
  JK.duel = true; me.miss = 0;
  document.body.classList.add('duel'); arrows(false);
  J.camS.tyaw = J.camS.tpitch = 0;
  appear();
  await wait(.6);
  await DUELS[me.won](item);
  me.won++;
  me.back = item;
  await talk(me.won < 3 ? $L`はい、これは返す。` : $L`はい、${PRIZE[item]}。……台に、供えてきたら。`);
  J.give(item);
  vanish();
  document.body.classList.remove('duel'); arrows(true);
  JK.duel = false; JK.lock = false; S().busy = 0; me.busyPeek = false;
  if (me.won === 3) S().view = 0;
  home(); J.label();
  J.say(me.won < 3 ? $L`${PRIZE[item]}を取り返した。鳥居の台に供えよう。` : $L`景品が三つそろった。鳥居の台に供えよう。`, $L`こん`);
}

/* ---------- 最後の謎：こんの、ほんとの居場所 ---------- */
async function last(open) {
  JK.lock = true; S().busy = 1; JK.duel = true; run.busyPeek = true; hidePeek();
  document.body.classList.add('duel'); arrows(false);
  J.camS.tyaw = J.camS.tpitch = 0;
  appear(); await wait(.6);
  await talk($L`……ほんとに、三つそろえちゃった。`, $L`じゃあ、これでさいご。`, $L`わたしの、ほんとの居場所。どーこだ。`);
  vanish(); home();
  document.body.classList.remove('duel'); arrows(true);
  JK.lock = false; S().busy = 0; JK.duel = false;
  ask($L`「わたしの、ほんとの居場所。どーこだ」`, $L`境内を歩いて、ここだと思うものをタップ`);
  await new Promise(ok => window.MADO.finale(ok));
  ask('');
  window.MADO.close(); JK.lock = true; S().busy = 1; arrows(false); document.body.classList.add('duel');
  if (S().focus !== 'foxR') J.focus('foxR');
  await wait(.2); await still();
  sfx.bell();
  kon.position.set(-9.35, 0, 1.15); kon.visible = true; faceTo(kon, cam.position); puff(chest(kon));
  J.move({pos: v3(-9.0, 1.35, 3.6), look: v3(-8.95, cam.aspect > 1 ? .3 : 1, .6)}, .9); await wait(1.1);
  await talk($L`……なんで、わかったの。`, $L`弟はね、いつも石のまま留守番。お祭りの夜だけ、こっそり抜けだすんだ。`, $L`なのに、だれもわたしに気づかない。景品だけもらって、帰っちゃう。`, $L`……見つけてくれたから、もういいや。木戸、あけたげる。`);
  puff(chest(kon)); kon.visible = false; hold(null);
  S().f.home = 1; const e = W.foxR.userData.eyes; e.forEach(x => { x.visible = true; }); sfx.fox(); sfx.plink();
  await wait(1.6);
  J.leaveFocus(true); document.body.classList.remove('duel'); arrows(true);
  S().view = 0; J.move(J.stations[0], 1.4); J.label(); await wait(1.5); await still();
  JK.lock = false; S().busy = 0; run.busyPeek = false;
  open();
}

/* ---------- はじめの顔見せ ---------- */
async function hello() {
  await wait(3.2);
  await until(() => !S().busy && !S().focus && !J.camS.from && !$('paper'));
  JK.lock = true; S().busy = 1; JK.duel = true;
  document.body.classList.add('duel'); arrows(false);
  J.camS.tyaw = J.camS.tpitch = 0;
  appear(); await wait(.6);
  await talk($L`あれ。人間が、ひとりのこってる。`, $L`屋台の景品を三つ集めたら帰れるよ。……でも、見えないでしょ。ぜんぶ化かしてあるから。`, $L`しょうがないな。指をこう組んで、のぞくの。「狐の窓」っていうんだ。`, $L`わたし、こん。景品を一つ取るたびに、勝負しにくるからね。`);
  vanish(); home();
  document.body.classList.remove('duel'); arrows(true);
  JK.lock = false; S().busy = 0; JK.duel = false;
  run.met = true;
  window.MADO.teach();
  J.say($L`狐のお面の子は、くすくす笑って消えた。右下の「狐の窓」で、のぞいてみよう。`, $L`境内`);
}

/* ---------- かくれんぼ（四つの場所に一度ずつ） ---------- */
const SPOTS = [
  {p: [2.05, 0, 9.75], t: $L`あ、灯籠からはみ出てた？`},
  {p: [2.75, 0, -8.3], t: $L`太鼓のうしろ、いい場所だと思ったのに。`},
  {p: [10.2, 0, 10.4], t: $L`うしろにいたの、いつ気づいた？`},
  {p: [-7.75, 0, -.35], t: $L`石の狐のかげなら、ばれないと思った。`},
];
let peek = null;
function hidePeek() { if (peek && kon.visible && !JK.duel) kon.visible = false; peek = null; }
function peeking() {
  const v = S().view;
  if (!run.met || run.busyPeek || JK.duel || S().f.open) { return; }
  if (run.found[v]) { if (peek) hidePeek(); return; }
  if (peek === v || S().busy) return;
  hidePeek();
  peek = v;
  const s = SPOTS[v];
  kon.position.set(...s.p); kon.visible = true; eyes(kon, false); faceTo(kon, J.stations[v].pos);
}
function foundKon() {
  const v = peek, n = Object.keys(run.found).length + 1;
  run.found[v] = 1; peek = null;
  puff(chest(kon)); kon.visible = false; sfx.fox(); sfx.plink();
  J.say($L`「${SPOTS[v].t}」　かくれていたこんを見つけた。（${n}／4）`, $L`こん`);
  if (n === 4) J.unlock('kon');
}

/* ---------- タップの当たり（画面上の距離で見る） ---------- */
function hit(p, r, x, y) {
  const q = p.clone().project(cam);
  if (q.z > 1) return false;
  const b = $('gl').getBoundingClientRect();
  const px = b.left + (q.x + 1) / 2 * b.width, py = b.top + (1 - q.y) / 2 * b.height;
  const rad = r / cam.position.distanceTo(p) * b.height / 2 / Math.tan(cam.fov * Math.PI / 360);
  return Math.hypot(px - x, py - y) < Math.max(26, rad);
}
const friends = () => Object.keys(run ? run.found : {}).length;

window.JK = {
  get fake() { return fake; }, get kids() { return kids; }, get held() { return held.userData.k; },
  lock: false, duel: false,
  got(item) {
    if (!run || !PRIZE[item] || run.back === item || run.took[item]) return;
    run.took[item] = 1;
    duel(item);
  },
  kon, act: (a, h) => window.MADO ? MADO.act(a, h) : false,
  finale(open) { last(open); },
  tap(x, y) {
    if (!run) return false;
    if (choose) {
      const k = kids.find(k => hit(k.position.clone().add(v3(0, .65, 0)), .55, x, y));
      if (k) choose(k);
      return true;
    }
    if (fake && fake.done && !JK.lock) {
      if (J.camS.from) return true;
      if (S().view === fake.f.view && hit(fake.o.position.clone().add(v3(0, fake.f.aim || 0, 0)), fake.f.r, x, y)) { const d = fake.done; fake.done = null; d(); }
      else if (J.pick(x, y)) { sfx.no(); sfx.fox(); miss(5); }
      return true;
    }
    if (JK.duel) return true;
    if (peek !== null && !S().focus && kon.visible && hit(chest(kon), .55, x, y)) { foundKon(); return true; }
    return false;
  },
  tick(dt, t) {
    if (window.MADO) MADO.tick(dt, t);
    const s = S();
    if (s.st === 'play' && (!run || run.S !== s)) { /* はじめから */
      jobs = []; next = null; box.hidden = true; ask(''); chant.textContent = ''; clearKids(); dropFake();
      kon.visible = false; hold(null); peek = null; unmask(false); eyes(kon, false); walking = false;
      kon.rotation.set(0, 0, 0); kon.scale.setScalar(1.12);
      document.body.classList.remove('duel', 'tatari'); arrows(true); $('cineBlk').classList.remove('on');
      JK.lock = JK.duel = false;
      run = {S: s, won: 0, miss: 0, bad: 0, took: {}, found: {}, met: false};
      hello();
    }
    if (!run) return;
    const play = s.st === 'play';
    if (!play) walking = false;
    box.style.visibility = quiz.style.visibility = chant.style.visibility = play ? '' : 'hidden';
    if (play) { now += dt; pump(); peeking(); }
    /* 木戸があいたら見送りに来る */
    if (play && s.f.open && !run.bye) { run.bye = 1; hidePeek(); show(v3(1.35, 0, 11.7), J.stations[0].pos); unmask(friends() === 4); }
    if (s.st === 'end' && run.bye === 1) {
      run.bye = 2; kon.visible = friends() === 4;
      kon.position.set(.55, 0, 19.2); faceTo(kon, v3(0, 0, 16.5));
    }
    if (s.st === 'menu') kon.visible = false;
    /* しぐさ */
    for (const k of kon.visible ? [kon, ...kids] : kids) {
      part(k, 'tail').rotation.z = Math.sin(t * 4 + k.position.x) * .35;
      const h = part(k, 'head');
      h.rotation.z = JK.duel ? Math.sin(t * 1.3 + k.position.x * 2) * .06 : .16 + Math.sin(t * .9) * .05;
      const nod = now - (k.userData.nod || -9);
      h.rotation.x = nod < .5 ? Math.sin(nod * Math.PI * 4) * .12 : 0;
      part(k, 'armR').rotation.z = run.bye ? 2.5 + Math.sin(t * 7) * .3 : .3;
    }
    const lit = kids.length ? null : kon.visible && kon;
    key.intensity += ((kids.length ? 7 * W.lightMul : lit ? 3.4 : 0) - key.intensity) * Math.min(1, dt * 6);
    if (kids.length) key.position.set(.6, 2.6, -2.6);
    else if (lit) { const d = cam.position.clone().sub(lit.position).setY(0).normalize(); key.position.copy(lit.position).add(v3(d.x * 1.5 + d.z * .8, 1.75, d.z * 1.5 - d.x * .8)); }
    air(t);
    if (held.visible) {
      const k = held.userData.k, up = k === kon ? .5 : held.userData.up;
      held.position.copy(k.position).add(v3(0, .75 + up * .75, .3 * Math.cos(k.rotation.y)));
    }
    if (fake && fake.o.userData.live) fake.o.userData.live(t);
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i], u = p.userData; u.t += dt;
      p.position.addScaledVector(u.v, dt);
      p.scale.setScalar((.25 + u.t * .9) * u.big); p.material.opacity = Math.max(0, 1 - u.t / .7);
      if (u.t > .7) { scene.remove(p); p.material.dispose(); puffs.splice(i, 1); }
    }
  },
  story() {
    const n = friends();
    return n === 4
      ? $L`木戸をくぐると、こんが先に立っていた。お面をずらして、はじめて顔を見せる。「ぜんぶ見つけてくれたの、あんたがはじめて」。来年もここで、と指切りをした。気づけば、いつもの夜店のにぎわいの中にいた。`
      : $L`木戸をくぐると、うしろから声がした。「……もう帰っちゃうの」。振り返っても、だれもいない。こんは境内のあちこちにかくれて、見つけてもらうのを待っていたらしい。`;
  },
  stat() {
    return `<div><small>${$L`化かされた回数`}</small><b>${$L`${run ? run.bad : 0}回`}</b></div><div><small>${$L`見つけたこん`}</small><b>${friends()} / 4</b></div>`;
  },
  share() {
    const b = run ? run.bad : 0;
    return (b ? $L`狐の子に${b}回化かされた` : $L`狐の子に一度も化かされなかった`) + (friends() === 4 ? $L`、でも友だちになれた。` : $L`。`);
  },
};
})();
