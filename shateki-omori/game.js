import * as T from './three.module.min.js';
import {makeWorld, dirTo, MUZZLE, BOX, SHELF} from './phys.js';
import {ITEMS} from './items.js';
import * as A from './snd.js';
const $ = id => document.getElementById(id), CORKS = 3, KEY = 'tg-shateki-omori';
const rnd = (a, b) => a + Math.random()*(b - a), pick = a => a[Math.random()*a.length | 0], cl = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a)*k;
let S = {got: {}, box: 0, bag: [], cur: null, tries: 0}; try { S = {...S, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- 舞台 ---------- */
const cv = $('cv'), R = new T.WebGLRenderer({canvas: cv, antialias: true, powerPreference: 'high-performance'});
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
const sc = new T.Scene(); sc.background = new T.Color('#120a0c');
const cam = new T.PerspectiveCamera(36, 1, .1, 60), LOOK = new T.Vector3(0, .62, -.3), EYE = new T.Vector3(0, 3.7, 9);
sc.add(new T.HemisphereLight('#ffcf9a', '#3a1c18', 1.05));
const key = new T.SpotLight('#ffdfae', 260, 24, .62, .55, 2); key.position.set(-2.4, 7.4, 5.2); key.target.position.set(0, .3, 0); key.castShadow = true; key.shadow.mapSize.set(1536, 1536); key.shadow.bias = -.0006; key.shadow.normalBias = .02; key.shadow.camera.near = 3; key.shadow.camera.far = 16; sc.add(key, key.target);
const warm = new T.PointLight('#ff7a3a', 26, 14, 2); warm.position.set(3.2, 3.6, 2.4); sc.add(warm);
const back = new T.PointLight('#ff3a1e', 9, 8, 2); back.position.set(0, .8, -2.4); sc.add(back);
function canvasTex(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
const wood = (base, dark) => canvasTex(512, 256, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.strokeStyle = Math.random() < .7 ? dark : '#ffdca814'; c.globalAlpha = rnd(.05, .3); c.lineWidth = rnd(.5, 2.4); const y = Math.random()*h, a = rnd(-5, 5); c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w*.3, y + a, w*.6, y - a, w, y + rnd(-3, 3)); c.stroke(); } });
const std = (o) => new T.MeshStandardMaterial({roughness: .7, ...o});
const mesh = (g, m, x = 0, y = 0, z = 0, cast = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; return o; };
/* 棚。ふちを赤い布で巻いてある */
const wt = wood('#9a6236', '#4a2a14'); wt.wrapS = wt.wrapT = T.RepeatWrapping; wt.repeat.set(2, 1);
sc.add(mesh(new T.BoxGeometry(SHELF.w + 4, SHELF.t, SHELF.d), std({map: wt, roughness: .55}), 0, -SHELF.t/2, 0));
sc.add(mesh(new T.BoxGeometry(SHELF.w + 4, .36, .05), std({color: '#b9271a', roughness: .9}), 0, -.2, SHELF.d/2 + .03));
{ const e = mesh(new T.BoxGeometry(SHELF.w + 4, .012, .05), std({color: '#ffe9b8', roughness: .8}), 0, .004, -SHELF.d/2 + .025, false); sc.add(e); }
/* 下の段と、うしろの幕 */
const wt2 = wood('#6d4224', '#2c170a'); sc.add(mesh(new T.BoxGeometry(10, .22, 2.2), std({map: wt2}), 0, -3.1, .2));
const maku = canvasTex(1024, 512, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i%2 ? '#e9d9b8' : '#a81f16'; c.fillRect(i*w/8, 0, w/8 + 1, h); } for (let x = 0; x < w; x += 4) { c.fillStyle = `rgba(20,4,2,${.18 + .16*Math.sin(x/w*50)})`; c.fillRect(x, 0, 4, h); } });
sc.add(mesh(new T.PlaneGeometry(13, 12), std({map: maku, roughness: 1, color: '#8a6a62'}), 0, 1.2, -3.2, false));
/* となりの景品。前からある屋台の絵を立て札のように置く */
const tl = new T.TextureLoader();
const sprite = (n, x, y, z, h) => tl.load('img/' + n + '.webp', t => { t.colorSpace = T.SRGBColorSpace; const w = h*t.image.width/t.image.height, m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({map: t, transparent: true, alphaTest: .4, roughness: .9})); m.position.set(x, y + h/2, z); m.castShadow = true; sc.add(m); });
sprite('robo_aka', -1.35, -3, .5, 1.5); sprite('neko_ki', .15, -3, .4, 1.35); sprite('usagi_ao', 1.5, -3, .5, 1.6);
const lan = []; for (const [x, y, z] of [[-1.95, 3.05, -1.4], [1.95, 3.0, -1.4], [0, 3.3, -2.2]]) tl.load('img/chochin.webp', t => { t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(.62, .62*t.image.height/t.image.width).translate(0, -.6, 0), new T.MeshBasicMaterial({map: t, transparent: true, color: '#ffd9b0'})); m.position.set(x, y, z); sc.add(m); lan.push(m); });

/* ---------- 箱 ---------- */
const face = (kind) => canvasTex(kind === 's' ? 375 : 630, kind === 't' ? 375 : 525, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2347c8'); g.addColorStop(1, '#5a1fa8'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w/2, h*.52); for (let i = 0; i < 24; i++) { c.rotate(Math.PI/12); c.fillStyle = i%2 ? '#ffffff12' : '#0000'; c.beginPath(); c.moveTo(0, 0); c.lineTo(70, 700); c.lineTo(-70, 700); c.fill(); } c.restore();
  c.textAlign = 'center'; c.textBaseline = 'middle'; const F = (s, t, x, y, col, st) => { c.font = `${s}px "Dela Gothic One","Hiragino Sans",sans-serif`; if (st) { c.lineWidth = s*.2; c.lineJoin = 'round'; c.strokeStyle = st; c.strokeText(t, x, y); } c.fillStyle = col; c.fillText(t, x, y); };
  if (kind === 's') { F(58, 'ゲーム機', w/2, h*.3, '#ffe14a', '#1a1040'); F(34, '重さ 軽い', w/2, h*.56, '#fff'); F(24, '（当社調べ）', w/2, h*.67, '#fffb'); }
  else if (kind === 't') F(84, '最新ゲーム機', w/2, h/2, '#ffe14a', '#1a1040');
  else { F(92, 'ゲーム機', w/2, h*.17, '#ffe14a', '#1a1040');
    c.fillStyle = '#0d0b1c'; c.beginPath(); c.roundRect(w*.2, h*.36, w*.6, h*.4, 46); c.fill(); c.fillStyle = '#e8ecf8'; c.beginPath(); c.roundRect(w*.215, h*.375, w*.57, h*.37, 40); c.fill();
    c.fillStyle = '#17304a'; c.beginPath(); c.roundRect(w*.35, h*.42, w*.3, h*.28, 10); c.fill(); c.fillStyle = '#7fe0c0'; c.beginPath(); c.moveTo(w*.35, h*.7); c.lineTo(w*.44, h*.56); c.lineTo(w*.5, h*.62); c.lineTo(w*.57, h*.5); c.lineTo(w*.65, h*.7); c.fill();
    c.fillStyle = '#2b2f45'; c.fillRect(w*.262, h*.535, 46, 15); c.fillRect(w*.262 + 15.5, h*.535 - 15.5, 15, 46); c.fillStyle = '#e8402b'; c.beginPath(); c.arc(w*.7, h*.6, 13, 0, 7); c.fill(); c.fillStyle = '#ffc93a'; c.beginPath(); c.arc(w*.745, h*.52, 13, 0, 7); c.fill();
    F(30, '重りは入っていません', w/2, h*.88, '#fff'); }
  c.strokeStyle = '#ffffff30'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6); });
const boxG = new T.Group(); sc.add(boxG); let boxM, mats;
function paintBox() { const f = face('f'), s = face('s'), t = face('t'), m = x => std({map: x, roughness: .38}); mats = [m(s), m(s), m(t), std({color: '#b08a5c'}), m(f), m(f)]; if (boxM) boxM.material = mats; }
paintBox(); boxM = mesh(new T.BoxGeometry(BOX.w, BOX.h, BOX.d), mats); boxG.add(boxM);
document.fonts && document.fonts.load('40px "Dela Gothic One"', 'ゲーム機最新重りは入っていません軽い当社調べ').then(paintBox).catch(() => {});
/* 当てた跡。前の回の跡もうすく残るので、ねらいを直せる */
const dentT = canvasTex(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 2, 32, 32, 30); g.addColorStop(0, '#120a20'); g.addColorStop(.45, '#120a20cc'); g.addColorStop(.6, '#fff8'); g.addColorStop(.75, '#fff0'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
let dents = [];
function dent(h) { const m = new T.Mesh(new T.PlaneGeometry(.26, .26), new T.MeshBasicMaterial({map: dentT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2})), n = new T.Vector3(...h.ln); m.position.set(...h.l).addScaledVector(n, .006); m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), n); m.userData.now = 1; boxG.add(m); dents.push(m); }
const fadeDents = all => { dents = dents.filter(d => { if (all || !d.userData.now) { boxG.remove(d); return false; } d.userData.now = 0; d.material.opacity = .32; return true; }); };

/* ---------- 銃とコルク ---------- */
const gun = new T.Group(), gunIn = new T.Group(); gun.add(gunIn); sc.add(gun);
{ const st = std({map: wood('#8a4a24', '#2f1408'), roughness: .35}), me = std({color: '#767e8e', metalness: .35, roughness: .34}), br = std({color: '#d9a83c', metalness: .8, roughness: .3});
  const b = mesh(new T.CylinderGeometry(.085, .1, 2.2, 24), me); b.rotation.x = Math.PI/2; b.position.z = -1.1; const r = mesh(new T.TorusGeometry(.088, .02, 10, 28), br, 0, 0, -2.18), si = mesh(new T.BoxGeometry(.03, .09, .06), br, 0, .13, -2.1);
  const s = mesh(new T.CapsuleGeometry(.17, 1.9, 6, 18), st); s.rotation.x = Math.PI/2; s.scale.set(.82, 1, 1); s.position.set(0, -.13, -.35); const s2 = mesh(new T.BoxGeometry(.07, .1, .3), br, 0, .1, -.1);
  gunIn.add(b, r, si, s, s2); }
const corkM = std({color: '#d9a869', roughness: .95}), corkG = new T.CylinderGeometry(.085, .068, .2, 16).rotateX(Math.PI/2);
const loaded = mesh(corkG, corkM, 0, 0, -2.22); gunIn.add(loaded);
let corks = [], bits = [];
const reti = new T.Group(); { const m = new T.MeshBasicMaterial({color: '#fff', depthTest: false, transparent: true}), k = new T.MeshBasicMaterial({color: '#1a0508', depthTest: false, transparent: true, opacity: .6}); const a = new T.Mesh(new T.RingGeometry(.125, .185, 40), k), b = new T.Mesh(new T.RingGeometry(.14, .168, 40), m), c = new T.Mesh(new T.CircleGeometry(.026, 16), new T.MeshBasicMaterial({color: '#ff4a2e', depthTest: false, transparent: true})); [a, b, c].forEach((o, i) => o.renderOrder = 20 + i); reti.add(a, b, c); } reti.visible = false; sc.add(reti);

/* ---------- 進みかた ---------- */
const W = makeWorld(); let item, corksN = CORKS, shots = 0, mode = 'play', aim = null, reload = 0, slow = 1, shake = 0, kick = 0, tAll = 0, waitEnd = 0, ghost = null, beatT = 0;
const LINE = {
  start: ['コルク3発。落としたら、箱ごと持ってってよかよ', 'さあ、よう見てねろうて'], box: ['新品のゲーム機たい。重り？ 入っとらんよ', '次の箱も、軽かよ。軽か軽か', '今度こそ、ただのゲーム機たい'],
  hit: ['…風やろ', '今のは…風やね', '重り？ 入っとらんよ', '床が ななめやけんね', '箱が がんばっとるだけたい', 'ええ当たり！ …落ちんねえ'],
  cat: ['今のは、おいの声たい。にゃー', '猫？ おらんよ', '腹が鳴っただけたい'], coin: ['ジャラ？ 聞こえんやったよ', '鈴たい、鈴'], roll: ['ごろごろ？ 雷やろ', '遠くで太鼓が鳴りよるね'], man: ['…しーっ', '中で だれか押しとる？ まさか'], metal: ['ええ音の箱やろ', 'カーン？ 祭りの鐘たい'],
  miss: ['おーい、箱はこっちばい', '棚は痛かって言いよる'], near: ['あぶなか！ …やなくて、惜しか！', 'ひやっとした…'], fail: ['もう1回で落ちるばい。たぶん', '惜しかねえ。重りは入っとらんよ', 'コルクが軽かとよ']};
let sayT; function say(t, s = 2.6) { clearTimeout(sayT); $('say').textContent = t; $('say').classList.remove('off'); $('otc').classList.add('a'); setTimeout(() => $('otc').classList.remove('a'), 200); if (s) sayT = setTimeout(() => $('say').classList.add('off'), s*1000); }
const hud = () => { $('hud').innerHTML = Array.from({length: CORKS}, (_, i) => `<i class="${i < corksN ? '' : 'e'}"></i>`).join(''); $('zu').textContent = `見た中身 ${Object.keys(S.got).length}/${ITEMS.length}`; };
function nextBox() {
  if (!S.bag.length) { const a = ITEMS.map(i => i.id).filter(i => !S.box || S.box > 0), seen = i => S.got[i] ? 1 : 0; S.bag = a.sort((x, y) => seen(x) - seen(y) || Math.random() - .5);
    /* 初めての人は石から。めずらしい中身は、あとのほうに回す */
    if (!S.box) S.bag = ['ishi', ...S.bag.filter(i => i !== 'ishi')]; const ra = S.bag.filter(i => ITEMS.find(q => q.id === i).rare), no = S.bag.filter(i => !ra.includes(i)); ra.forEach((r, i) => no.splice(4 + i*2 + (Math.random()*2 | 0), 0, r)); S.bag = no; }
  S.cur = {id: S.bag.shift(), sd: Math.random() < .5 ? -1 : 1}; S.box++; S.tries = 0; save(); fadeDents(true);
}
function setup(first) {
  if (!S.cur || !ITEMS.find(i => i.id === S.cur.id)) nextBox();
  item = {...ITEMS.find(i => i.id === S.cur.id)}; item.x *= S.cur.sd; W.put(item); item = W.item; fadeDents(false); S.tries++; save();
  corksN = CORKS; shots = 0; mode = 'play'; reload = 0; slow = 1; aim = null; boxG.visible = true; clearGift(); $('end').classList.remove('on'); hud(); W.knock = 0;
  say(S.tries === 1 ? (S.box === 1 ? LINE.box[0] : pick(LINE.box.slice(1))) : pick(LINE.start), 3.4);
}
/* 落ちるまでの残り。重心から棚の奥のふちまで（ミリ） */
const remain = () => Math.max(1, Math.round((W.pos[2] + SHELF.d/2)*100));

const ray = new T.Raycaster(), v2 = new T.Vector2(), pl = new T.Plane(new T.Vector3(0, 0, 1), 0), tmp = new T.Vector3();
/* 画面の点の先にあるもの（箱、なければ幕） */
function target(px, py) { const r = cv.getBoundingClientRect(); v2.set((px - r.left)/r.width*2 - 1, 1 - (py - r.top)/r.height*2); ray.setFromCamera(v2, cam); const o = ray.ray.origin.toArray(), d = ray.ray.direction.toArray(), h = W.ray(o, d); if (h) return h.p;
  pl.constant = -.3; if (ray.ray.intersectPlane(pl, tmp) && tmp.y < 0) return tmp.toArray(); pl.constant = 3; return ray.ray.intersectPlane(pl, tmp).toArray(); }
cv.addEventListener('pointerdown', e => { e.preventDefault(); A.wake(); if (mode !== 'play' || aim || !corksN) return; try { cv.setPointerCapture(e.pointerId); } catch (_) {} aim = {id: e.pointerId, x: e.clientX, y: e.clientY, t: 0, up: e.pointerType === 'mouse' ? 0 : 1, sx: e.clientX, sy: e.clientY}; });
cv.addEventListener('pointermove', e => { if (aim && aim.id === e.pointerId) { aim.x = e.clientX; aim.y = e.clientY; } });
cv.addEventListener('pointerup', e => { if (!aim || aim.id !== e.pointerId) return; if (reload > 0) { aim.fire = 1; return; } fire(); });
cv.addEventListener('pointercancel', () => aim = null); cv.addEventListener('contextmenu', e => e.preventDefault());
function fire() {
  const p = target(aim.sx, aim.sy); aim = null; if (mode !== 'play' || !corksN) return; corksN--; shots++; reload = .55; kick = 1; shake = .05; loaded.visible = false; hud(); $('hint').style.opacity = 0; A.pon(); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
  const from = loaded.getWorldPosition(new T.Vector3()), m = mesh(corkG, corkM); m.position.copy(from); sc.add(m); corks.push({m, from, to: new T.Vector3(...p), t: 0, T: .11, fly: 1, p});
  if (!corksN) waitEnd = .9;
}
function impact(c) {
  const d = dirTo(c.p), h = W.ray(MUZZLE, d); c.fly = 0; c.life = 1.6;
  if (h) { W.hit(h, d); dent(h); A.card(); A.inside(item.snd); shake = .13; slow = .12; hitT = .07;
    c.v = new T.Vector3(rnd(-1.5, 1.5), rnd(2.5, 4), rnd(3, 5)); for (let i = 0; i < 9; i++) bit(c.m.position);
    if (mode === 'play') setTimeout(() => { if (mode === 'play' && corksN) say(pick(LINE[item.snd] && Math.random() < .75 ? LINE[item.snd] : LINE.hit)); }, 650);
  } else { A.miss(); c.v = new T.Vector3(rnd(-1, 1), 1, 1.5); if (corksN) say(pick(LINE.miss)); }
}
let hitT = 0; W.on = k => A.inside(k, .7);
const bitG = new T.PlaneGeometry(.07, .05), bitM = new T.MeshStandardMaterial({color: '#f0d9ae', side: T.DoubleSide});
function bit(p) { const m = new T.Mesh(bitG, bitM); m.position.copy(p); sc.add(m); bits.push({m, v: new T.Vector3(rnd(-2, 2), rnd(.5, 3.5), rnd(.5, 3)), r: rnd(-9, 9), t: rnd(.35, .7)}); }

/* ---------- 中身を見せる ---------- */
let gift = null, giftT = 0; const GP = new T.Vector3(0, 9, 3);
function clearGift() { if (gift) { sc.remove(gift.g); gift = null; } }
const ball = (r, c, x, y, z, sx = 1, sy = 1, sz = 1, o = {}) => { const m = mesh(new T.SphereGeometry(r, 32, 24), std({color: c, ...o}), x, y, z); m.scale.set(sx, sy, sz); return m; };
const bx = (w, h, d, c, x, y, z, o = {}) => mesh(new T.BoxGeometry(w, h, d), std({color: c, ...o}), x, y, z);
const cyl = (r, h, c, x, y, z, o = {}, r2 = r) => mesh(new T.CylinderGeometry(r2, r, h, 32), std({color: c, ...o}), x, y, z);
const MODEL = {
  ishi: g => { const G = new T.SphereGeometry(.62, 64, 48), p = G.attributes.position; for (let i = 0; i < p.count; i++) { tmp.fromBufferAttribute(p, i); const k = 1 + .07*Math.sin(tmp.x*5 + 1)*Math.cos(tmp.z*4) + .05*Math.sin(tmp.y*7 + tmp.x*3) + .006*Math.sin(tmp.x*61)*Math.sin(tmp.y*57 + tmp.z*49); p.setXYZ(i, tmp.x*k*1.12, tmp.y*k*.78, tmp.z*k); } G.computeVertexNormals(); g.add(mesh(G, std({color: '#8b8a86', roughness: .95}))); },
  kozeni: g => { const G = new T.CylinderGeometry(.13, .13, .022, 28), m = std({color: '#d8dce2', metalness: .75, roughness: .35}); for (let i = 0; i < 190; i++) { const r = Math.sqrt(Math.random())*.72, a = Math.random()*6.283, h = (1 - r/.8)*.8, o = mesh(G, m, Math.cos(a)*r, -.45 + Math.random()*h, Math.sin(a)*r); o.rotation.set(rnd(-.6, .6), 0, rnd(-.6, .6)); g.add(o); } },
  neko: g => { const c = '#e8964a', w = '#fff4e2'; g.add(ball(.55, c, 0, -.15, 0, 1.2, .68, .95, {roughness: .95}), ball(.33, c, .42, .08, .36, 1.05, .9, .95, {roughness: .95}), ball(.17, w, .5, -.02, .6, 1.1, .7, .7), ball(.1, w, .15, -.38, .52, 1.6, .7, 1), ball(.3, w, -.35, -.12, .2, .9, .9, 1.02));
    for (const s of [-1, 1]) { const e = mesh(new T.ConeGeometry(.12, .24, 4), std({color: c}), .42 + s*.19, .36, .33); e.rotation.z = -s*.25; g.add(e); const y = mesh(new T.TorusGeometry(.05, .012, 8, 16, Math.PI), std({color: '#3a1d10'}), .49 + s*.12, .1, .665); y.rotation.z = Math.PI; g.add(y); } g.add(ball(.028, '#d9566a', .51, .02, .74)); const t = mesh(new T.TorusGeometry(.55, .085, 12, 40, 2.3), std({color: c, roughness: .95}), 0, -.32, 0); t.rotation.set(Math.PI/2, 0, 2.2); g.add(t); },
  tama: g => { g.add(ball(.66, '#20246a', 0, 0, 0, 1, 1, 1, {roughness: .08, metalness: .25})); for (const [x, y] of [[-.1, .2], [.1, .2], [0, -.02]]) { const h = ball(.055, '#05060f', x, y, Math.sqrt(.43 - x*x - y*y) - .01); g.add(h); } },
  arei: g => { const o = {metalness: .7, roughness: .38}; const a = cyl(.075, 1.1, '#a8adb8', 0, 0, 0, o); a.rotation.z = Math.PI/2; g.add(a); for (const s of [-1, 1]) for (const [d, r] of [[.42, .42], [.58, .34]]) { const c = cyl(r, .15, '#33363f', s*d, 0, 0, o); c.rotation.z = Math.PI/2; g.add(c); } g.rotation.z = .3; },
  bento: g => { g.add(bx(1.5, .3, 1.05, '#17130f', 0, -.2, 0, {roughness: .25}), bx(.86, .1, .94, '#fdfaf0', -.27, -.03, 0), bx(.74, .03, .8, '#12201a', -.27, .035, 0), bx(.03, .16, .96, '#c02a1c', .2, 0, 0)); const f = mesh(new T.CapsuleGeometry(.13, .42, 6, 16), std({color: '#c47a2c', roughness: .9}), .46, .02, -.2); f.rotation.set(Math.PI/2, 0, .3); g.add(f, bx(.22, .12, .24, '#ffd54a', .34, .03, .28), bx(.22, .12, .24, '#ffd54a', .58, .03, .28), ball(.09, '#c4202a', -.27, .08, 0)); g.rotation.x = .5; },
  kara: g => { for (let i = 0; i < 5; i++) { const s = ball(.05 + i*.012, '#cbb9a0', rnd(-.4, .4), rnd(-.3, .4), rnd(-.3, .3), 1, 1, 1, {transparent: true, opacity: .55}); g.add(s); } },
  hon: g => { g.add(bx(1.7, .74, .16, '#eef1f8', 0, 0, 0, {roughness: .25})); const s = mesh(new T.PlaneGeometry(.86, .54), new T.MeshBasicMaterial({color: '#6fe6c4'}), 0, 0, .085, false); g.add(s, bx(.26, .08, .05, '#2b2f45', -.63, .06, .09), bx(.08, .26, .05, '#2b2f45', -.63, .06, .09)); for (const [x, y, c] of [[.58, 0, '#e8402b'], [.7, .14, '#ffc93a']]) { const b = cyl(.065, .06, c, x, y, .09); b.rotation.x = Math.PI/2; g.add(b); } },
  chibi: g => { g.add(ball(.3, '#f0c39a', 0, .42, 0), bx(.62, .12, .6, '#f7f3ea', 0, .56, 0), cyl(.34, .62, '#2a4c9a', 0, -.12, 0, {}, .24), ball(.055, '#e58a72', 0, .4, .3)); for (const s of [-1, 1]) { g.add(ball(.03, '#1d1210', s*.1, .47, .28), cyl(.09, .3, '#f0c39a', s*.15, -.55, 0), bx(.13, .035, .04, '#3a2418', s*.06, .335, .3)); const a = mesh(new T.CapsuleGeometry(.075, .36, 6, 14), std({color: '#f0c39a'}), s*.4, .14, .05); a.rotation.z = s*2.5; g.add(a); } }};
function openBox() {
  const g = new T.Group(), b = mesh(boxM.geometry, mats), th = .04, card = std({color: '#c79a62', roughness: .95, side: T.DoubleSide}); b.visible = false;
  const sh = new T.Group(), H = BOX.h, w = BOX.w, d = BOX.d; for (const [a, c, e, x, z, m] of [[w, H, th, 0, d/2, mats[4]], [w, H, th, 0, -d/2, card], [th, H, d, w/2, 0, mats[0]], [th, H, d, -w/2, 0, mats[1]]]) sh.add(mesh(new T.BoxGeometry(a, c, e), [m, m, card, card, m, m], x, 0, z)); sh.add(mesh(new T.BoxGeometry(w, th, d), card, 0, -H/2, 0));
  const lid = new T.Group(); lid.position.set(0, H/2, -d/2); lid.add(mesh(new T.BoxGeometry(w, th, d), [card, card, mats[2], card, card, card], 0, 0, d/2)); sh.add(lid); sh.scale.setScalar(.72); g.add(sh);
  const it = new T.Group(), inn = new T.Group(); MODEL[item.id](inn); it.add(inn); it.visible = false; g.add(it); const li = new T.PointLight('#fff0d8', 0, 7, 2); li.position.set(-.9, 1.3, 2.6); g.add(li); const li2 = new T.PointLight('#ff9a5a', 5, 5, 2); li2.position.set(1.8, .6, .8); g.add(li2);
  g.position.copy(GP); sc.add(g); gift = {g, sh, lid, it, li}; giftT = 0; boxG.visible = false;
}
function win() {
  mode = 'win'; aim = null; A.crash(); shake = .35; say(pick(['あっ', 'ちょっ…', '開けんでよかよ！']), 1.6); try { navigator.vibrate && navigator.vibrate([30, 40, 60]); } catch (e) {}
  const isNew = !S.got[item.id]; S.got[item.id] = (S.got[item.id] || 0) + 1; const tr = S.tries; S.cur = null; save();
  setTimeout(openBox, 700); setTimeout(() => { A.inside(item.snd); A.win(); say(item.say, 0); hud();
    show(`${tr}回目の挑戦、${shots}発目で落とした。中身は…`, item.n, item.d + (isNew ? `\n見た中身 ${Object.keys(S.got).length}/${ITEMS.length}` : ''), '次の箱', '', () => { nextBox(); setup(); }); }, 1950);
}
function fail() {
  mode = 'fail'; A.lose(); const mm = remain(); say(pick(LINE.fail), 0);
  const tip = S.tries < 2 ? '箱は、どっちに回った？ 中身は偏っとる。' : S.tries < 4 ? '重いほうは動かない。軽いほうを撃つと、よく回る。' : 'ヒント：軽いほうの、上のかどをねらう。揺れているうちに続けて撃つのも手。';
  show('重心から棚の奥のふちまで', `あと${mm}ミリ`, tip, '同じ箱に、もう3発', '別の箱にする', () => setup(), () => { nextBox(); setup(); });
}
let onGo, onSub; function show(a, b, c, go, sub, f, f2) { $('e1').textContent = a; $('e2').textContent = b; $('e3').textContent = c; $('go').textContent = go; $('sub').textContent = sub; $('sub').style.display = sub ? '' : 'none'; onGo = f; onSub = f2; $('end').classList.add('on'); }
$('go').onclick = () => { A.wake(); onGo && onGo(); }; $('sub').onclick = () => { A.wake(); onSub && onSub(); };
$('mute').onclick = () => { A.wake(); A.setMute(!A.snd.mute); $('mute').classList.toggle('off', A.snd.mute); $('mute').setAttribute('aria-label', A.snd.mute ? '音を出す' : '音を消す'); };
function big(t) { const e = $('mm'); e.textContent = t; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }

/* ---------- 毎フレーム ---------- */
function resize() { const r = $('box').getBoundingClientRect(), a = r.width/r.height; R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(r.width, r.height, false); cam.aspect = a; EYE.z = cl(3.9/2/Math.tan(18*Math.PI/180)/a, 7.6, 14.5); EYE.y = 1.1 + EYE.z*.27; cam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
let gunLow = 1.3, last = 0, scr = 0, edge = 0;
function tick(t) {
  requestAnimationFrame(tick); const dt = Math.min(.04, (t - last)/1000 || 0); last = t; tAll += dt;
  /* 当たった瞬間の一瞬の止めと、ふちで粘っているあいだのスロー */
  if (hitT > 0) { hitT -= dt; if (hitT <= 0) slow = 1; }
  const tilt = 1 - W.normal([0, 1, 0])[1], over = W.pos[2] + SHELF.d/2, mv = Math.hypot(...W.v) + Math.hypot(...W.w);
  const brink = mode === 'play' && over < .2 && over > -.3 && mv > .1 && mv < 5 && W.pos[1] > 0; edge = mix(edge, brink ? 1 : 0, 1 - Math.exp(-dt*10));
  if (hitT <= 0) slow = mix(1, .32, edge); if (brink) { beatT -= dt; if (beatT <= 0) { A.beat(); beatT = .55; } }
  if (mode === 'play' || mode === 'win') { W.knock = 0; if (dt) W.step(dt*slow); if (W.knock > 1.4 && mode === 'play') { A.land(W.knock); shake = Math.max(shake, Math.min(.08, W.knock*.012)); }
    const sl = Math.hypot(W.v[0], W.v[2]); scr -= dt; if (sl > .4 && W.touch && scr <= 0) { A.scrape(sl); scr = .07; } }
  if (mode === 'play') { if (W.fallen()) win(); else if (!corksN && !corks.some(c => c.fly)) { waitEnd -= dt; if (waitEnd < 0 && W.still > .25 || waitEnd < -7) { if (remain() < 22) say(pick(LINE.near)); fail(); } } }
  boxG.position.set(...W.center()); boxG.quaternion.set(...W.q);
  /* ねらい。押しつづけると照準が指の上へ出てくる。息で少し揺れ、ためると落ちつく */
  if (reload > 0 && (reload -= dt) <= 0 && corksN) { loaded.visible = true; A.cock(); if (aim && aim.fire) fire(); }
  if (aim) { aim.t += dt; const up = aim.up*78*cl((aim.t - .13)/.2, 0, 1), sw = cl(aim.t*2, 0, 1)*mix(5.5, 1.6, cl((aim.t - .3)/.9, 0, 1)); const k = 1 - Math.exp(-dt*26); aim.sx = mix(aim.sx, aim.x, k); aim.sy = mix(aim.sy, aim.y - up, k); aim.sx += Math.sin(tAll*2.3)*sw*dt*2; aim.sy += Math.sin(tAll*3.7)*sw*dt*2; ghost = new T.Vector3(...target(aim.sx, aim.sy)); }
  reti.visible = !!aim && mode === 'play'; if (reti.visible) { reti.position.copy(ghost); reti.quaternion.copy(cam.quaternion); reti.scale.setScalar(reload > 0 ? 1.5 : 1 + .5*Math.exp(-aim.t*9)); }
  /* 銃 */
  kick = Math.max(0, kick - dt*6); const gp = EYE.z - 2.9; gun.position.set(.62, EYE.y - 1.86 - (gunLow = mix(gunLow, mode === 'play' && corksN ? 0 : 1.3, 1 - Math.exp(-dt*7))), gp); const to = ghost || tmp.set(0, .9, 0); { const q = gun.quaternion.clone(); gun.lookAt(to); gun.rotateY(Math.PI); const n = gun.quaternion.clone(); gun.quaternion.copy(q).slerp(n, 1 - Math.exp(-dt*22)); } gunIn.position.z = kick*.3; gunIn.rotation.x = kick*.09;
  /* コルクと紙くず */
  for (const c of corks) if (c.fly) { c.t += dt; const k = cl(c.t/c.T, 0, 1); c.m.position.lerpVectors(c.from, c.to, k); c.m.lookAt(c.to); if (k >= 1) impact(c); } else { c.life -= dt; c.v.y -= 22*dt; c.m.position.addScaledVector(c.v, dt); c.m.rotation.x += dt*13; c.m.rotation.y += dt*9; if (c.life < 0) sc.remove(c.m); }
  corks = corks.filter(c => c.fly || c.life > 0);
  for (const b of bits) { b.t -= dt; b.v.y -= 9*dt; b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += b.r*dt; b.m.rotation.y += b.r*dt; if (b.t < 0) sc.remove(b.m); } bits = bits.filter(b => b.t > 0);
  if (gift) { giftT += dt; const e = x => 1 - (1 - cl(x, 0, 1))**3, inn = giftT < .35 ? e(giftT/.35) : 1; tmp.set(0, .2, .5).unproject(cam).sub(cam.position).normalize(); gift.g.position.copy(cam.position).addScaledVector(tmp, 5.6).y += (1 - inn)*2.4; const o = e((giftT - .75)/.4), wob = giftT > .4 && giftT < .75 ? Math.sin(giftT*60)*.05 : 0;
    if (giftT > .75 && !gift.op) { gift.op = 1; A.lid(); gift.it.visible = true; for (let i = 0; i < 26; i++) bit(gift.g.position); } gift.sh.rotation.set(.12, -.35*inn, wob); gift.lid.rotation.x = -2.1*o; gift.sh.position.y = -.95*o; gift.it.position.y = mix(-.6, .42, o); gift.it.scale.setScalar(mix(.3, .72, o)); gift.it.rotation.y = -.5 + Math.sin(giftT*.9)*.7; gift.li.intensity = 13*o; }
  key.intensity = mix(key.intensity, gift ? 60 : 260, 1 - Math.exp(-dt*6)); lan.forEach((l, i) => l.rotation.z = Math.sin(tAll*1.1 + i*2)*.05); warm.intensity = 26 + Math.sin(tAll*7)*1.2 + Math.sin(tAll*17)*.8;
  shake *= Math.exp(-dt*11); const s = shake; cam.position.set(EYE.x + (Math.random() - .5)*s, EYE.y + (Math.random() - .5)*s, EYE.z - edge*1.1); cam.lookAt(LOOK); if (!$('hint').dataset.x && shots > 0) $('hint').dataset.x = 1;
  R.render(sc, cam);
}
hud(); setup(true); requestAnimationFrame(tick);
window.__g = {W, S, get mode() { return mode; }, get item() { return item; }, project: l => { tmp.set(...W.toWorld(l)).project(cam); const r = cv.getBoundingClientRect(); return [r.left + (tmp.x + 1)/2*r.width, r.top + (1 - tmp.y)/2*r.height]; }, load(id, sd = 1) { S.cur = {id, sd}; S.tries = 0; setup(); }};
