/* 神社からの脱出：「狐の窓」
   指を組んで作った窓からのぞくと、化かされる前の境内（祭りの夜）が見える。
   見えるだけでなく、窓の中のものにはさわれる。謎はぜんぶ、この窓ひとつで解く。

     射的   手水鉢の底の五円玉 → 窓の中の店の人に払う → 窓の中だけを動くお面を撃つ
     金魚   絵馬の表（窓の中だけ）を読む → 道具箱の駒を合わせる → 窓の中だけにいる金魚をすくう
     型抜き 太鼓の上の撥 → 本当にともっている提灯を見分けて打つ → 狐の台座の文から形を当てる
     最後   こんの、ほんとの居場所（窓の中では、右の台座に狐がいない）

   描き方：いつもの絵（A）を描いたあと、物の出し入れを切り替えて（B）、窓の四角だけを小さな絵に描き、丸く抜いて重ねる。 */
(() => {
const J = window.__jinja;
if (!J || !J.T || !J.T.Ortho) return;
const {T, W, sfx, scene, cam, renderer: R} = J;
const $ = id => document.getElementById(id);
const v3 = (x, y, z) => new T.V3(x, y, z);
const S = () => J.S;
const rnd = n => Math.random() * n | 0;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- 窓の部品 ---------- */
const css = document.createElement('style');
css.textContent = `
#mado{position:fixed;left:0;top:0;pointer-events:none;will-change:transform;filter:drop-shadow(0 0 10px rgba(110,205,255,.75))}
#mado svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}
#madoB{position:absolute;right:0;bottom:4px;width:78px;height:78px;border-radius:50%;border:2px solid #9fe0ff;cursor:pointer;padding:0;color:#eaf8ff;background:radial-gradient(circle at 50% 38%,rgba(70,140,190,.85),rgba(12,22,44,.9) 72%);font:13px/1.15 var(--fude);letter-spacing:.04em;box-shadow:0 0 16px rgba(110,205,255,.45);touch-action:manipulation}
#madoB[hidden]{display:none}
#madoB svg{display:block;width:34px;height:26px;margin:0 auto 2px}
#madoB.on{background:radial-gradient(circle at 50% 38%,#ffb45a,#b8401c 72%);border-color:#ffd9a0;box-shadow:0 0 18px rgba(255,160,70,.6)}
#madoB:focus-visible{outline:3px solid var(--kin);outline-offset:2px}
#madoB.call{animation:madoCall 1.1s ease-in-out infinite}
@media (max-height:480px){#madoB{right:58px}}
@keyframes madoCall{50%{transform:scale(1.13);box-shadow:0 0 30px rgba(140,220,255,.95)}}
`;
document.head.appendChild(css);
const ring = document.createElement('div');
ring.id = 'mado'; ring.hidden = true;
/* 狐の顔の輪郭：耳のついた丸 */
ring.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke-linejoin="round"><path d="M34 30 L26 -22 L74 5 M166 30 L174 -22 L126 5" fill="rgba(14,26,48,.9)" stroke="#bfeaff" stroke-width="4"/><circle cx="100" cy="100" r="98" stroke="#0d1830" stroke-width="9"/><circle cx="100" cy="100" r="98" stroke="#bfeaff" stroke-width="3.5"/></g><g id="madoAim" stroke="#fff3c4" stroke-width="2.5" fill="none"><circle cx="100" cy="100" r="26"/><path d="M100 62V86M100 114V138M62 100H86M114 100H138"/></g></svg>`;
const hud = document.querySelector('.hud');
hud.before(ring); /* 文字やボタンの下じきになるように */
const btn = document.createElement('button');
btn.id = 'madoB'; btn.hidden = true; btn.setAttribute('aria-pressed', 'false');
btn.innerHTML = $L`<svg viewBox="0 0 34 26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M6 9 4 1l8 4M28 9l2-8-8 4"/><circle cx="17" cy="15" r="9.5"/></svg>狐の窓`;
document.querySelector('.hud .mid').appendChild(btn);

const L = {on: false, k: 0, x: innerWidth / 2, y: innerHeight * .44, r: 100};
const radius = () => Math.round(Math.min(innerWidth * .29, innerHeight * .25, 170));
function clamp() {
  L.r = radius();
  L.x = Math.max(L.r * .6, Math.min(innerWidth - L.r * .6, L.x));
  L.y = Math.max(L.r * .9, Math.min(innerHeight - 130, L.y));
}
function toggle(on) {
  if (on === L.on) return;
  L.on = on; clamp();
  btn.classList.toggle('on', on); btn.classList.remove('call'); btn.setAttribute('aria-pressed', on);
  btn.lastChild.textContent = on ? $L`とじる` : $L`狐の窓`;
  if (on) { sfx.near(); sfx.fox(); } else if (S().secret) sfx.near(); else sfx.far();
  if (on && !S().f.peeked) {
    S().f.peeked = 1;
    J.say($L`窓の中だけ、祭りがつづいている。窓は指で動かせる。中に見えるものは、タップするとさわれる。`, $L`狐の窓`);
  }
}
btn.onclick = () => { if (S().st !== 'play') return; toggle(!L.on); };

/* ---------- B（祭りの夜）だけにあるもの ---------- */
const onlyB = [], spark = (p, k = .5) => { const s = new T.Sprite(J.mats.foxfire); s.scale.set(k, k, 1); s.position.copy(p); s.visible = false; scene.add(s); return s; };
const world = (o, x, y, z) => { o.updateMatrixWorld(true); return o.localToWorld(v3(x, y, z)); };

/* 五円玉 */
const coin = W.cho.userData.cork, coinP = world(coin, 0, 0, 0);
coin.scale.multiplyScalar(1.8); coin.traverse(o => { if (o.material) { o.material = o.material.clone(); if (o.material.emissive) o.material.emissive.setHex(0x8a5a10); } });
const coinGlow = spark(coinP.clone().add(v3(0, .16, 0)), .26);
/* 撥 */
const bachi = new T.Group();
for (const s of [-1, 1]) {
  const m = new T.Mesh(new T.Cyl(.02, .026, .46, 10), J.mats.woodL); m.rotation.set(Math.PI / 2, 0, s * .22); m.position.x = s * .07; bachi.add(m);
}
bachi.position.set(2, 1.62, -7.6); bachi.rotation.y = -.3; bachi.visible = false; scene.add(bachi);
const bachiGlow = spark(bachi.position.clone().add(v3(0, .05, 0)), .75);
/* 射的の店の人と値札 */
const KEEP = v3(-.1, .95, .02);
const keepX = () => S().f.paid ? -1 : -.1; /* 払うと、わきへよける */
const keeper = new T.Sprite(J.crowd.children[0].material.clone());
keeper.material.color.setHex(0x2c1812); keeper.scale.set(.92, 1.84, 1); keeper.position.copy(KEEP); keeper.visible = false; W.shateki.add(keeper);
const price = new T.Mesh(new T.Plane(.38, .143), new T.Std({map: J.sign($L`一回 五円`, {w: 256, h: 96, size: 46}), roughness: .9, emissive: 0x3a2a18}));
price.position.set(-.2, 1.13, .5); price.rotation.x = -.25; price.visible = false; W.shateki.add(price);
const keepGlow = new T.Sprite(J.mats.foxfire); keepGlow.scale.set(.4, .4, 1); keepGlow.position.set(-.1, 1.45, .12); keepGlow.visible = false; W.shateki.add(keepGlow);
/* 拝殿の前にも人を立たせる */
[[-1.9, -8.6], [1.1, -9.2], [-.9, -9.6], [3.9, -9.4], [-4.6, -9],
  [-1.3, 15.2], [.35, 16], [1.35, 14.8], [-.5, 17], [-8.9, -1.9], [-12.6, -2.2], [-10.4, -5], [-7.4, -3.6]].forEach(([x, z], i) => {
  const src = J.crowd.children[(i * 3 + 1) % 21], c = src.clone();
  c.material = src.material.clone(); c.position.set(x, src.scale.y / 2, z); c.userData = {ph: i}; c.name = 'mine'; J.crowd.add(c);
});

/* 絵馬の表。上に順番の印、下に金魚。一枚は書き置き */
const EMA = W.ema.userData.emas.map(e => {
  const c = document.createElement('canvas'); c.width = 272; c.height = 240;
  const t = new T.CanvasTex(c); t.colorSpace = T.SRGB; t.anisotropy = 4;
  e.front.material = new T.Std({map: t, transparent: true, alphaTest: .5, roughness: .8, emissive: 0x33261a});
  return {c, t, e};
});
function paintEma(m, kind, no) {
  const g = m.c.getContext('2d'); g.clearRect(0, 0, 272, 240);
  g.beginPath(); g.moveTo(10, 78); g.lineTo(136, 8); g.lineTo(262, 78); g.lineTo(262, 232); g.lineTo(10, 232); g.closePath();
  g.fillStyle = '#e0bb82'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#7a5428'; g.stroke();
  g.fillStyle = '#2a1510'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (kind) {
    g.font = '58px "Dela Gothic One",serif'; g.fillText('一二三'[no], 136, 66);
    J.drawFish(g, 142, 162, 2.5, kind, false);
  } else {
    g.font = '30px "Kiwi Maru",serif';
    ['どうぐばこの', 'きんぎょの', 'じゅんばん', '　　　こん'].forEach((l, i) => g.fillText(l, 136, 84 + i * 39));
  }
  m.t.needsUpdate = true;
}

/* 狐の台座の文 */
const RIDDLE = {
  ume: ['雪のなかで', '五枚ひらく', '香りはすれど', '声はなし'],
  hyotan: ['大きな丸に', '小さな丸', '中身をぬけば', '酒が入る'],
  kasa: ['骨はあるのに', '肉はなし', '空が泣いたら', 'ひらくもの'],
  hoshi: ['角は五つ', '夜にまたたき', '手をのばせど', 'とどかない'],
};
/* 窓の中でだけ、青くともる文字 */
function glowPlate(lines) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 270; const g = c.getContext('2d');
  g.fillStyle = '#2a3040'; g.fillRect(0, 0, 512, 270); g.strokeStyle = '#5b7f9c'; g.lineWidth = 5; g.strokeRect(10, 10, 492, 250);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d8f6ff'; g.shadowColor = '#4fc3ff'; g.shadowBlur = 16;
  lines.forEach((l, i) => { g.font = (i ? 41 : 34) + 'px "Dela Gothic One",serif'; g.fillText(l, 256, [54, 130, 206][i], 470); });
  const t = new T.CanvasTex(c); t.colorSpace = T.SRGB; t.anisotropy = 4; return t;
}
const plateL = W.foxL.children.find(o => o.isMesh && o !== W.foxL.userData.carve && Math.abs(o.position.z - .293) < .002);
const plateA = J.carve(['兄', 'いつも', 'ここに居る']), plateB = glowPlate(['お気に入り', RIDDLE[JKS].slice(0, 2).join('　'), RIDDLE[JKS].slice(2).join('　')]);
plateL.material.map = plateA; plateL.scale.set(1.12, 1.12, 1);
W.foxL.userData.carve.visible = false;
W.foxR.userData.insc.material.map = J.carve(['弟', 'ときどき', '留守にする']);
const foxBody = W.foxR.children.find(o => o.isGroup), foxBodyL = W.foxL.children.find(o => o.isGroup);
/* 窓の中では、こんは石の狐の姿 */
const stone = foxBody.clone(true); stone.visible = false; scene.add(stone);
stone.traverse(o => { delete o.userData.act; });

/* 軒の七つの提灯 */
const lamps = W.lan.filter(l => Math.abs(l.base.z + 11.3) < .01).sort((a, b) => a.base.x - b.base.x).map(l => {
  l.o.scale.setScalar(1.12); l.base.y = 3.66;
  const glow = scene.children.find(c => c.isSprite && Math.abs(c.position.z + 11.3) < .01 && Math.abs(c.position.x - l.base.x) < .01);
  if (glow) { glow.position.y = 3.66; glow.scale.setScalar(1.15); }
  return {body: l.o.children[0], lit: l.o.children[0].material, glow};
});
const deadLamp = new T.Std({color: 0x3a2622, roughness: 1});

/* のっぺらぼうの板 */
const blank = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#f1d9b8'; g.fillRect(0, 0, 32, 32); const t = new T.CanvasTex(c); t.colorSpace = T.SRGB; return t; })();
const faceOf = b => b.material[2];
W.kata.traverse(o => { if (o.isMesh && Math.abs(o.position.z + .62) < .001 && Array.isArray(o.material)) o.material.forEach(m => { if (m.map) m.map = blank; }); });

/* ---------- A と B の切り替え ---------- */
/* いつも（A）の状態。毎回描く前にそろえる */
function dressA() {
  const s = S(), f = s.f;
  W.hoju.visible = false; W.foxL.userData.key.visible = false; W.kg.ladle.visible = false;
  const u = W.foxR.userData; u.moss.forEach(m => { m.visible = false; }); u.mossM.visible = false; u.cav.visible = false; u.hoju.visible = false;
  coin.visible = false; W.cho.userData.shine.visible = false;
  W.ema.userData.emas.forEach(e => { e.piv.rotation.y = Math.PI; });
  J.fishes.forEach(x => { x.visible = false; });
  if (!f.omen) W.sg.P.omen.visible = false;
  for (const b of W.kt.boards) faceOf(b).map = s.focus === 'kataBoard' || f.kata ? b.userData.tex : blank;
}
/* 祭りの夜（B）にして、もどす手順を返す */
function dressB() {
  const s = S(), f = s.f, undo = [];
  const set = (o, k, v) => { const old = o[k]; o[k] = v; undo.push(() => { o[k] = old; }); };
  const vis = (o, v) => set(o, 'visible', v);
  /* 灯りと空気 */
  for (const l of W.lights) set(l, 'intensity', l.intensity * 1.5);
  set(W.hai.userData.naiL, 'intensity', 3); set(W.hai.userData.doorC.position, 'x', 2); vis(W.hai.userData.lock, false);
  const fog = scene.fog.color.getHex(); scene.fog.color.setHex(0x2a1420); undo.push(() => scene.fog.color.setHex(fog));
  vis(W.fires, true);
  /* 開いている木戸と、にぎわう人 */
  const [d0, d1] = W.kido.userData.doors;
  set(d0.rotation, 'y', 1.45); set(d1.rotation, 'y', -1.45); vis(W.kido.userData.bar, false); vis(W.outside, true); set(W.beyond.material, 'opacity', .5);
  vis(J.crowd, true);
  for (const c of J.crowd.children) {
    const d = Math.hypot(c.position.x - cam.position.x, c.position.z - cam.position.z);
    if (d < (s.focus ? 4.5 : 2.4)) vis(c, false);
  }
  /* 謎 */
  if (!f.goen) { vis(coin, true); vis(coinGlow, true); }
  if (!f.bachiGot) { vis(bachi, true); vis(bachiGlow, true); }
  keeper.position.x = keepX(); vis(keeper, true); vis(price, true); if (!f.paid && f.goen) vis(keepGlow, true);
  for (const e of W.ema.userData.emas) set(e.piv.rotation, 'y', 0);
  lamps.forEach((l, i) => { if (P.beat[i] === 'ka') { set(l.body, 'material', deadLamp); if (l.glow) vis(l.glow, false); } });
  set(plateL.material, 'map', plateB); plateL.material.color.multiplyScalar(2.2); undo.push(() => plateL.material.color.multiplyScalar(1 / 2.2));
  J.fishes.forEach(x => { const u = x.userData; if (!u.gone) u.goneAt = 0; else if (!u.goneAt) u.goneAt = now; vis(x, !u.gone || now - u.goneAt < .6); });
  for (const b of W.kt.boards) set(faceOf(b), 'map', b.userData.tex);
  if (!f.omen) vis(W.sg.P.omen, true);
  if (!f.home) {
    vis(foxBody, false);
    const k = window.JK && JK.kon;
    if (k && k.visible) {
      vis(k, false); vis(stone, true);
      stone.position.copy(k.position); stone.rotation.y = k.rotation.y; stone.scale.setScalar(1.15);
    }
  }
  const fake = window.JK && JK.fake;
  if (fake) fake.o.traverse(o => { if (o.userData.onlyB) vis(o, true); });
  return () => { for (let i = undo.length - 1; i >= 0; i--) undo[i](); };
}

/* ---------- 窓を描く ---------- */
let now = 0, target = null, quad = null, flat = null, ortho = null;
const mask = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, '#fff'); r.addColorStop(.965, '#fff'); r.addColorStop(1, '#000');
  g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  return new T.CanvasTex(c);
})();
function draw() {
  if (L.k < .02 || S().st !== 'play') return;
  const w = innerWidth, h = innerHeight, r = L.r * L.k, px = Math.round(L.r * 2 * Math.min(R.getPixelRatio(), 1.5));
  if (!target) {
    target = new T.Target(px, px, {type: T.Half});
    flat = new T.Mesh(new T.Plane(1, 1), new T.Basic({map: target.texture, alphaMap: mask, color: new T.Color(1.75, 1.42, 1.12), transparent: true, depthTest: false, depthWrite: false, fog: false}));
    quad = new T.Group(); quad.add(flat);
    ortho = new T.Ortho(0, 1, 1, 0, -1, 1);
  }
  if (target.width !== px) target.setSize(px, px);
  const undo = dressB(), shadow = R.shadowMap.autoUpdate, clear = R.autoClear;
  cam.setViewOffset(w, h, L.x - r, L.y - r, r * 2, r * 2);
  R.shadowMap.autoUpdate = false;
  R.setRenderTarget(target); R.clear(); R.render(scene, cam);
  R.setRenderTarget(null);
  cam.clearViewOffset(); undo();
  ortho.right = w; ortho.top = h; ortho.updateProjectionMatrix();
  flat.position.set(L.x, h - L.y, 0); flat.scale.set(r * 2, r * 2, 1);
  R.autoClear = false; R.render(quad, ortho);
  R.autoClear = clear; R.shadowMap.autoUpdate = shadow;
}

/* ---------- 指：窓の中を引くと窓が動き、中をたたくと祭りの夜にさわる ---------- */
let drag = null;
const inside = (x, y) => L.on && L.k > .8 && Math.hypot(x - L.x, y - L.y) < L.r;
const gl = $('gl');
addEventListener('pointerdown', e => {
  if (e.target !== gl || S().st !== 'play' || !inside(e.clientX, e.clientY)) return;
  e.stopPropagation(); e.preventDefault();
  drag = {id: e.pointerId, x: e.clientX, y: e.clientY, lx: L.x, ly: L.y, moved: false};
}, true);
addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  e.stopPropagation();
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 9) drag.moved = true;
  if (drag.moved) { L.x = drag.lx + dx; L.y = drag.ly + dy; clamp(); }
}, true);
addEventListener('pointerup', e => {
  if (!drag || e.pointerId !== drag.id) return;
  e.stopPropagation();
  const d = drag; drag = null;
  if (!d.moved) tapB(e.clientX, e.clientY);
}, true);
addEventListener('pointercancel', () => { drag = null; }, true);
addEventListener('resize', clamp);
/* キーボード：窓が開いているあいだ、WASD で動かし、Enter でまん中にさわる */
addEventListener('keydown', e => {
  if (!L.on || S().st !== 'play') return;
  const m = {w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0]}[e.key.toLowerCase()];
  if (m) { L.x += m[0] * 24; L.y += m[1] * 24; clamp(); e.preventDefault(); }
  if (e.key === 'Enter' && (e.target === document.body)) tapB(L.x, L.y);
});

function near(p, r, x, y) {
  const q = p.clone().project(cam);
  if (q.z > 1) return 1e9;
  const px = (q.x + 1) / 2 * innerWidth, py = (1 - q.y) / 2 * innerHeight;
  const rad = Math.max(30, r / cam.position.distanceTo(p) * innerHeight / 2 / Math.tan(cam.fov * Math.PI / 360));
  const d = Math.hypot(px - x, py - y) / rad;
  return d < 1 ? d : 1e9;
}
const say = (t, w) => J.say(t, w);

function spotsB() {
  const s = S(), f = s.f, v = s.view, o = s.focus, list = [];
  const add = (p, r, go) => list.push({p, r, go});
  if (v === 3 && (!o || o === 'chozuF') && !f.goen) add(coinP, .22, () => {
    f.goen = 1; sfx.splash(); J.give('zeni');
    say($L`窓の中へ手を入れて、手水鉢の底から五円玉を拾った。窓をとじても、手の中に残っている。`);
  });
  if (v === 1 && (!o || o === 'taiko') && !f.bachiGot) add(bachi.position, .3, () => {
    f.bachiGot = 1; J.give('bachi');
    say($L`窓の中へ手を入れて、太鼓の上に置いてあった撥を取った。`);
  });
  if (v === 2 && (!o || o === 'shateki')) add(world(W.shateki, keepX(), 1.3, .05), .5, keeperTalk);
  if (v === 1 && !o) add(world(W.ema, 0, 1.2, 0), .8, () => { J.focus('ema'); say($L`絵馬の表が、こちらを向いている。窓を動かして、一枚ずつ見よう。`); });
  if (v === 1 && o === 'ema') add(world(W.ema, 0, 1.2, 0), .8, () => { sfx.tap(); say($L`一、二、三と印のついた金魚の絵。「どうぐばこの きんぎょの じゅんばん　こん」。`); });
  if (v === 1 && !o) add(v3(0, 3.66, -11.3), .9, () => { sfx.tap(); say($L`窓の中では、ともっている提灯と、消えている提灯がある。左から七つ。`); });
  if (v === 3 && (!o || o === 'fox')) {
    add(world(W.foxL, 0, .7, .3), .45, () => {
      if (s.focus !== 'fox') { J.focus('fox'); say($L`左の狐の台座。窓の中では、文字がちがう。`); return; }
      sfx.tap(); say($L`「お気に入り」……「${$L(RIDDLE[JKS].join('　'))}」`);
    });
    add(world(W.foxL, 0, 1.45, 0), .5, () => { sfx.tap(); say($L`左の狐は、窓の中でも、ちゃんとここにいる。`); });
  }
  if (v === 3 && (!o || o === 'foxR') && !f.home) add(world(W.foxR, 0, 1.3, 0), .6, () => {
    if (P.finale) { found(); return; }
    f.empty = 1; sfx.fox(); say($L`右の台座に、だれもいない。……窓の外では、石の狐がすわっているのに。`);
  });
  return list;
}
function keeperTalk() {
  const s = S(), f = s.f;
  if (s.focus !== 'shateki') J.focus('shateki');
  if (f.omen) return say($L`「もう、欲しいもんはないだろう」`, $L`店の人`);
  if (f.paid) return say($L`「さあ、撃った撃った」　お面は、窓の中だけを動いている。`, $L`店の人`);
  if (!s.inv.includes('zeni')) return say($L`「一回、五円だよ」`, $L`店の人`);
  f.paid = 1; J.take('zeni'); sfx.coin();
  say($L`窓の中へ五円玉をわたすと、店の人が銃にコルクを込めてくれた。「お面は、逃げ足が速いよ」`, $L`店の人`);
  gun();
}
function tapB(x, y) {
  const s = S();
  const best = spotsB().map(o => ({o, d: near(o.p, o.r, x, y)})).filter(a => a.d < 1).sort((a, b) => a.d - b.d)[0];
  const free = !s.busy && !J.camS.from;
  /* 謎のものと、かくれているこんが重なったら、指に近いほうの謎を先に */
  if (!(best && best.d < .5 && free && !(window.JK && JK.duel)) && window.JK && JK.tap(x, y)) return;
  if (!free) return;
  if (best) { best.o.go(); return; }
  const h = J.pick(x, y);
  if (h) {
    if (s.focus === 'kingyoTub' && h.a === 'water') { fish(h.h); return; }
    if (s.view === 0 && !s.focus && (h.a === 'kido' || h.a === 'torii') && !s.f.open) { say($L`窓の中の木戸は、開いている。でも、くぐれるほど大きな窓じゃない。`); return; }
    P.lens = true; J.act(h.a, h.h); P.lens = false; return;
  }
  for (const c of J.crowd.children) if (near(c.position, .5, x, y) < 1) { say([$L`窓の中の人は、こちらに気づかない。`, $L`笑い声だけが、すこし遠くに聞こえる。`, $L`焼きそばのにおいまで、窓からこぼれてきた。`][rnd(3)], $L`祭りの夜`); return; }
}
function fish(h) {
  if (S().f.kingyo) return say($L`水槽の金魚は、もうすくわなくていい。`);
  if (!S().inv.includes('poi')) return say($L`窓の中では、金魚が泳いでいる。でも、すくうポイがない。`);
  J.scoop(h);
}

/* ---------- 射的：窓のまん中で、動くお面をとらえる ---------- */
const omen = W.sg.P.omen;
let shot = null;
function gun() {
  J.acts($L`<button class="btn" id="madoFire">撃つ</button>`);
  $('madoFire').onclick = fire;
}
function omenPos() {
  const h = omen.userData.home, hit = P.hits, sp = [1.15, 1.75][hit] || 1.75, wide = cam.aspect < 1 ? .52 : 1;
  const x = .72 * Math.sin(P.shotT * sp) + .12 * Math.sin(P.shotT * sp * 2.7);
  const up = hit ? Math.abs(Math.sin(P.shotT * 3.1)) * .2 : 0;
  return v3(x * wide, h.y + up, h.z + .1);
}
function fire() {
  const s = S();
  if (shot || s.busy || s.st !== 'play') return;
  if (!L.on) { say($L`お面が見えない。狐の窓を開いて、窓のまん中でねらおう。`); return; }
  sfx.shot(); shot = 1;
  const at = omen.getWorldPosition(v3(0, 0, 0)), q = at.clone().project(cam);
  const x = (q.x + 1) / 2 * innerWidth, y = (1 - q.y) / 2 * innerHeight;
  const ok = Math.hypot(x - L.x, y - L.y) < Math.max(26, L.r * .34);
  const b = W.sg.gun; b.position.z += .06;
  setTimeout(() => {
    b.position.z -= .06; shot = null;
    if (S() !== s || s.st !== 'play') return;
    if (!ok) {
      sfx.no();
      const k = W.sg.P.kuma.getWorldPosition(v3(0, 0, 0)).project(cam);
      if (Math.hypot((k.x + 1) / 2 * innerWidth - L.x, (1 - k.y) / 2 * innerHeight - L.y) < L.r * .3) { J.unlock('kuma'); say($L`くまに当たった。びくともしない。コルクは跳ね返ってきた。`); }
      else say($L`はずれ。窓のまん中に、お面が来たときに撃とう。`);
      return;
    }
    if (++P.hits < 2) { sfx.plink(); sfx.fox(); say($L`当たった！……と思ったら、お面はひらりと跳ねて、動きが速くなった。もう一発。`); return; }
    s.f.omen = 1; J.acts(''); sfx.plink();
    omen.visible = false; J.give('omen');
    say($L`お面が、窓の中からぽとりと落ちてきた！`);
  }, 220);
}

/* ---------- いつもの境内（A）をさわったとき。true を返すと、もとの動きはしない ---------- */
function act(a, h) {
  const s = S(), f = s.f, lens = P.lens;
  if (P.finale) return finaleAct(a);
  if (a.startsWith('board_') && s.focus === 'kata' && !lens && !f.kata) { sfx.tap(); say(f.pin ? $L`どの板も、のっぺりして何の形もない。……ように見える。` : $L`何の形もない、のっぺりした板だ。針も一本もない。`); return true; }
  switch (a) {
    case 'shateki':
      if (s.focus !== 'shateki') J.focus('shateki');
      if (f.omen) say($L`棚には、もう欲しい景品はない。`);
      else if (f.paid) { gun(); say($L`お面は、窓の中だけを動いている。窓のまん中でとらえて撃とう。`); }
      else say($L`射的の屋台。棚のまん中が、ぽっかり空いている。銃はあるのに、店の人がいない。`);
      return true;
    case 'chozu':
      if (s.focus === 'chozuF' && f.goen) return false;
      if (s.focus !== 'chozuF') J.focus('chozuF');
      say($L`手水鉢。きれいな水がたまっている。底には、何も見当たらない。`);
      return true;
    case 'kitsuneL':
      if (s.focus !== 'fox') J.focus('fox');
      fox100(); say($L`左の狐。台座に「兄　いつも ここに居る」と彫ってある。`); return true;
    case 'kitsuneR': case 'kitsuneRDai':
      if (s.focus !== 'foxR') J.focus('foxR');
      fox100(); say(f.home ? $L`右の狐。目に、ほんのり青い火がともっている。` : $L`右の狐。台座に「弟　ときどき 留守にする」と彫ってある。`); return true;
    case 'ema':
      if (s.focus !== 'ema') J.focus('ema');
      say($L`絵馬はどれも裏を向いて、しっかり結ばれている。`); return true;
    case 'haiden': say($L`古い拝殿。軒に提灯が七つ、どれもおなじようにともっている。`); return true;
    case 'tobira': case 'naijin': case 'kagami': case 'bachi':
      say($L`拝殿の格子戸は、固く閉まっている。`); return true;
    case 'hoju': case 'hishaku': return true;
    case 'toro': say($L`拝殿の前の石灯籠。火袋の中で、灯りがゆれている。`); return true;
    case 'bachiB': say($L`古い木箱。中はからっぽだ。`); return true;
    case 'taiko': case 'taikoHead': case 'taikoRim':
      if (s.inv.includes('bachi') && !f.bachi) { J.setBachi(); return true; }
      if (s.focus === 'taiko' && !f.bachi) { sfx.ka(); say($L`ぺちっ。手でたたいても、いい音は出ない。撥があれば……`); return true; }
      return false;
    case 'katanuki':
      if (s.inv.includes('hari') && !f.pin) { J.setPin(); return true; }
      return false;
    case 'kingyo': case 'water':
      if (s.focus === 'kingyoTub' && !f.kingyo && !lens) { say($L`水だけの水槽。金魚は、一匹もいない。`); return true; }
      return false;
    case 'dai': return false;
  }
  return false;
}
function fox100() { const s = S(); s.foxRun = (s.foxRun || 0) + 1; if (s.foxRun === 100) J.unlock('tatari'); }

/* ---------- 最後の謎 ---------- */
let foundCb = null;
function finaleAct(a) {
  const s = S();
  if (a === 'kitsuneR' || a === 'kitsuneRDai') { found(); return true; }
  if (['exit', 'dai', 'kido'].includes(a) || a.startsWith('board_') || a.startsWith('dial')) { say($L`木戸は、まだ閉まっている。こんの居場所をさがそう。`); return true; }
  sfx.fox(); say($L`「そこじゃないよ」と、くすくす笑う声がした。`, $L`こん`); s.f.miss = (s.f.miss || 0) + 1;
  return true;
}
function found() { P.finale = false; const f = foundCb; foundCb = null; if (f) f(); }

/* ---------- はじめから遊ぶたびに、答えを決めなおす ---------- */
const P = {S: null, lens: false, finale: false, beat: [], hits: 0, shotT: 0};
function reset(s) {
  P.S = s; P.finale = false; P.hits = 0; foundCb = null; shot = null; drag = null;
  L.on = false; L.k = 0; L.x = innerWidth / 2; L.y = innerHeight * .44; clamp();
  btn.hidden = true; btn.classList.remove('on', 'call'); btn.lastChild.textContent = $L`狐の窓`;
  Object.assign(s.f, {ladle: 1, coin: 1, saisen: 1, suzu: 1});
  /* 金魚の駒：色のちがう三匹 */
  const three = shuffle(['shiro', 'kuro', 'ao', 'momo', 'kin', 'murasaki', 'koaka']).slice(0, 3);
  M.lock = three.map(k => J.fishNames.indexOf(k)).join();
  const slots = shuffle([0, 1, 2, -1]);
  slots.forEach((n, i) => paintEma(EMA[i], n < 0 ? null : three[n], n));
  /* 太鼓：灯っている提灯は三つから五つ、同じ音は三つまで続く */
  do { P.beat = Array.from({length: 7}, () => Math.random() < .55 ? 'don' : 'ka'); }
  while (/dondondondon|kakakaka/.test(P.beat.join('')) || ![3, 4, 5].includes(P.beat.filter(x => x === 'don').length));
  J.beat = P.beat.slice();
  dressA();
}

const M = window.MADO = {
  lock: '', act, draw, P, L, RIDDLE,
  /* こんに教わると使えるようになる */
  teach() { S().f.mado = 1; btn.classList.add('call'); },
  close() { toggle(false); },
  finale(cb) { P.finale = true; foundCb = cb; },
  spots: spotsB, tapB, omenPos,
  tick(dt, t) {
    const s = S(); now = t;
    if (s.st === 'play' && P.S !== s) reset(s);
    if (s.st === 'menu') { dressA(); }
    if (!P.S) return;
    const ok = s.st === 'play' && s.f.mado && !(window.JK && JK.lock);
    btn.hidden = !(s.f.mado && !(window.JK && JK.lock));
    if (s.st === 'play' && !ok && L.on) toggle(false);
    if (s.st === 'end') { L.on = false; L.k = 0; }
    L.k += ((L.on ? 1 : 0) - L.k) * Math.min(1, dt * 12); if (!L.on && L.k < .02) L.k = 0;
    ring.hidden = L.k < .05 || s.st !== 'play';
    if (!ring.hidden) {
      const r = L.r * L.k;
      ring.style.width = ring.style.height = r * 2 + 'px';
      ring.style.transform = `translate(${L.x - r}px,${L.y - r}px)`;
      $('madoAim').style.display = s.focus === 'shateki' && s.f.paid && !s.f.omen ? '' : 'none';
    }
    if (s.st !== 'play') return;
    dressA();
    /* 台座の文が窓に入ったら、読んだことにする */
    if (L.on && s.focus === 'fox' && !J.camS.from) {
      const q = plateL.getWorldPosition(v3(0, 0, 0)).project(cam);
      if (Math.hypot((q.x + 1) / 2 * innerWidth - L.x, (1 - q.y) / 2 * innerHeight - L.y) < L.r * .7) s.f.foxMark = 1;
    }
    if (s.focus === 'shateki' && s.f.paid && !s.f.omen) {
      if (!shot) P.shotT += dt;
      const p = omenPos(); omen.position.copy(p); omen.rotation.z = Math.sin(P.shotT * 5) * .12;
      if (!$('madoFire') && !s.busy) gun();
    }
  },
};
})();
