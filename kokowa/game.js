import * as THREE from './three.module.min.js';
import { Person, clamp, mix, INK, mesh, mat } from './obachan.js';
import { buildShop, tigerCloth, clerkCloth, sleeve, ecoBag, wallet, billTex, noteTex, WALLX } from './shop.js';
import { RIVALS } from './rivals.js';
const $ = i => document.getElementById(i), V = (x, y, z) => new THREE.Vector3(x, y, z), { sin, cos, PI, min, max, abs, exp, random, floor, tan, hypot } = Math, TAU = PI * 2;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, film = /film/.test(location.search), rand = (a, b) => a + random() * (b - a), ease = (r, dt) => 1 - exp(-dt * r);
const RED = '#e8112d', YEL = '#ffd90f', PAP = '#fffdf2', FONT = '"Dela Gothic One","Hiragino Kaku Gothic StdN","Noto Sans JP",sans-serif';

/* ---------- 画面 ---------- */
const R = new THREE.WebGLRenderer({ canvas: $('v'), antialias: true, powerPreference: 'high-performance' });
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.05;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#e9c17c');
{ /* やわらかい部屋の光を映りこませる */
  const e = new THREE.Scene(); e.background = new THREE.Color('#b59a86'); const p = (x, y, z, w, h, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  p(0, 6, 1, 6, 5, '#fff4e0', 6); p(-6, 2, 4, 4, 5, '#ffe2c0', 4); p(6, 1, 2, 3, 5, '#a8d4ff', 3); p(0, -5, 0, 12, 12, '#a03a28', .5); const g = new THREE.PMREMGenerator(R); scene.environment = g.fromScene(e, .05).texture; scene.environmentIntensity = .62; g.dispose();
}
scene.add(new THREE.HemisphereLight('#fff2dc', '#b0503a', .75));
const key = new THREE.DirectionalLight('#fff0d4', 2.5); key.position.set(-3.6, 7, 6); key.target.position.set(.6, .5, -.4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 1, far: 18 }); key.shadow.bias = -.0006; key.shadow.normalBias = .03; key.shadow.radius = 5; scene.add(key, key.target);
const rim = new THREE.DirectionalLight('#ffb27a', 1.1); rim.position.set(4, 4, -2); scene.add(rim);
const cam = new THREE.PerspectiveCamera(42, 1, .05, 80);
const fx = $('fx'), c = fx.getContext('2d'); let W = 400, H = 700, S = 1, aspect = .5, ratio = min(devicePixelRatio || 1, 2);
function size() { const w = innerWidth, h = innerHeight, d = min(devicePixelRatio || 1, 2); R.setPixelRatio(ratio); R.setSize(w, h, false); cam.aspect = aspect = w / h; cam.updateProjectionMatrix(); fx.width = w * d; fx.height = h * d; S = min(w / 400, h / 680); W = w / S; H = h / S; S *= d; }
addEventListener('resize', size); size();

/* 漢字の字形は必要な分だけ届くので、使う字をそろえてから描き始める（届かなくても2.5秒で始める） */
const CHARS = [...new Set((await Promise.all(['game.js', 'rivals.js', 'shop.js', 'index.html'].map(f => fetch(f).then(r => r.text()).catch(() => '')))).join(''))].filter(h => h > '\u2fff').join('') + '¥0123456789,ー'; // このゲームのファイルに出てくる字
await Promise.race([document.fonts.load('40px "Dela Gothic One"', CHARS).catch(() => { }), new Promise(f => setTimeout(f, 2500))]);
/* ---------- 役者 ---------- */
const shop = buildShop(scene);
const me = new Person(scene, { side: -1, x: -1.12, turn: 1.25, yaw: .12, map: tigerCloth(1.25), sleeve: sleeve('#ffc42e', '#ffcda4', ['#7a3a16', '#c8741a']), hair: '#8b4fd0', style: 'perm', shoe: '#e8112d', earring: '#ffd23a', bag: ecoBag, fat: 1.0, face: { lip: '#d8203c', shadow: '#58c4ff', brow: '#5a2a78', mole: 74 } });
const yos = RIVALS.map(v => { const L = { ...v.look, map: v.look.map(), sleeve: v.look.sleeve() }, p = new Person(scene, L); p.wal = wallet(v.wallet); p.wal.visible = false; scene.add(p.wal); p.g.visible = false; return p; });
let yo = yos[0], wal = yo.wal; // いまの相手
const bo = new Person(scene, { side: -1, x: 1.5, z: -2.12, turn: 1.75, yaw: -.55, clerk: 1, skin: '#f6c79a', map: clerkCloth(), sleeve: sleeve('#fffdf2', '#f6c79a'), hair: '#2c2230', style: 'cap', fat: .8, headS: .96, face: {} });
/* 伝票 */
const bill = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 14, 4), mat('#fff', .75, { map: billTex(), side: THREE.DoubleSide, emissive: '#fff', emissiveIntensity: .12 })); bill.castShadow = true; bill.frustumCulled = false; scene.add(bill);
const note = new THREE.Mesh(new THREE.PlaneGeometry(.62, .31, 8, 1), mat('#fff', .7, { map: noteTex(), side: THREE.DoubleSide, emissive: '#fff', emissiveIntensity: .15 })); note.visible = false; scene.add(note);
const wad = new THREE.Mesh(note.geometry, note.material); wad.scale.setScalar(.8); wad.visible = false; scene.add(wad);
/* 破片とほこり */
const bits = Array.from({ length: 34 }, (_, i) => { const m = mesh(new THREE.BoxGeometry(.2, .16, .1), mat(['#ffdc97', '#a4582c', '#fff4d8'][i % 3], .8), .014); m.visible = false; m.u = { v: V(), w: V(), t: 0 }; scene.add(m); return m; });
const puffM = new THREE.MeshStandardMaterial({ color: '#fff6e4', roughness: 1 }), puffs = Array.from({ length: 26 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), puffM); m.visible = false; m.u = { v: V(), t: 0, d: 1, s: 1 }; scene.add(m); return m; }); let pi = 0;
function puff(x, y, z, s = .16, vx = 0, vy = .5) { const m = puffs[pi++ % puffs.length]; m.visible = true; m.position.set(x, y, z); m.u.v.set(vx + rand(-.6, .6), vy * rand(.5, 1.4), rand(-.4, .6)); m.u.t = 0; m.u.d = rand(.35, .7); m.u.s = s * rand(.7, 1.3); }

/* ---------- 音 ---------- */
let ac, out, nb, on = true, str, clock = 0; const now = () => film ? clock : ac.currentTime;
function audio() { try { if (!ac) { ac = film ? new OfflineAudioContext(1, 44100 * 150, 44100) : new (window.AudioContext || webkitAudioContext)(); const k = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = on ? .6 : 0; out.connect(k); k.connect(ac.destination); nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = random() * 2 - 1; const o = ac.createOscillator(), o2 = ac.createOscillator(), q = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; o2.type = 'triangle'; q.type = 'bandpass'; q.Q.value = 5; g.gain.value = 0; o.connect(q); o2.connect(q); q.connect(g); g.connect(out); o.start(); o2.start(); str = { o, o2, q, g }; } if (!film && ac.state !== 'running') ac.resume().catch(() => { }); } catch (e) { } }
function tone(f, d = .1, type = 'square', v = .2, f2 = f, del = 0) { if (!ac) return; const t = now() + del, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(max(20, f2), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .02); }
function noise(d = .3, v = .4, f = 1200, f2 = 100, del = 0) { if (!ac) return; const t = now() + del, s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; s.loop = true; q.type = 'lowpass'; q.frequency.setValueAtTime(f, t); q.frequency.exponentialRampToValueAtTime(max(30, f2), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(q); q.connect(g); g.connect(out); s.start(t); s.stop(t + d + .02); }
/* おばちゃん声：のこぎり波を2つの帯域に通して、母音っぽくしゃべらせる */
const VOW = [[850, 1500], [340, 2500], [400, 1300], [560, 2100], [520, 950]];
function babble(n, base, up = 1.15, v = .5, del = 0) { if (!ac) return; let t = now() + del; for (let i = 0; i < n; i++) { const d = rand(.075, .12) * (i === n - 1 ? 2.1 : 1), o = ac.createOscillator(), g = ac.createGain(), k = VOW[floor(random() * 5)], f = base * (1 + .16 * sin(i * 1.7)) * mix(1, up, i / n); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * .92, t); o.frequency.linearRampToValueAtTime(f * 1.08, t + d * .5); o.frequency.linearRampToValueAtTime(f * (i === n - 1 ? up : .95), t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.setValueAtTime(v, t + d * .65); g.gain.linearRampToValueAtTime(.0001, t + d); for (const [z, m] of [[k[0], 1], [k[1], .6]]) { const q = ac.createBiquadFilter(), h = ac.createGain(); q.type = 'bandpass'; q.frequency.value = z; q.Q.value = 7; h.gain.value = m; o.connect(q); q.connect(h); h.connect(g); } g.connect(out); o.start(t); o.stop(t + d + .02); t += d; } }
function scream(base, d, f2, v = .7) { if (!ac) return; const t = now(), o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(base * 1.5, t + d * .2); o.frequency.exponentialRampToValueAtTime(f2, t + d); l.frequency.value = 13; lg.gain.value = base * .07; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(v, t); g.gain.linearRampToValueAtTime(.001, t + d); for (const [z, m] of [[900, 1], [1550, .7], [2900, .3]]) { const q = ac.createBiquadFilter(), h = ac.createGain(); q.type = 'bandpass'; q.frequency.value = z; q.Q.value = 5; h.gain.value = m; o.connect(q); q.connect(h); h.connect(g); } g.connect(out); o.start(t); l.start(t); o.stop(t + d); l.stop(t + d); }
const drum = v => { tone(130, .2, 'sine', v, 48); noise(.05, v * .4, 900, 200); }, buzz = n => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) { } };
$('snd').onclick = () => { on = !on; audio(); if (out) out.gain.value = on ? .6 : 0; $('snd').textContent = on ? '音 あり' : '音 なし'; $('snd').setAttribute('aria-pressed', on); };

/* ---------- 状態 ---------- */
const G = { st: 'title', t: 0, T: 0, x: 0, pull: 0, op: 'talk', ot: 0, od: 2, n: 0, time: 0, arm: 0, ext: 0, ev: 0, by: 1.35, slip: 0, shake: 0, wins: 0, beat: 0, ts: 1, told: 0, off: 0, holder: 0 };
const say = [], words = []; // ふきだし・飛び出す字
function talk(who, text, d = 1.6, big = 0) { for (const b of say) if (b.who === who) b.d = min(b.d, b.t + .08); say.push({ who, text, t: 0, d, big }); const n = min(9, max(2, text.replace(/[！？!?、…〜ーっ]/g, '').length)); who.voice = n * .1; babble(n, who === me ? 330 : who === yo ? 420 : 170, who === bo ? .9 : 1.3, who === bo ? .35 : .55); if (big || who === bo) $('say').textContent = text; }
function pop(text, x, y, z, f = YEL, d = .8, rot = 0) { words.push({ text, x, y, z, f, d, rot, t: 0 }); }
const LM = ['ここは私が！', 'あかんあかん！', 'この前もやん！', '出さして！', '今日はうちの番！'];
const pick = a => a[floor(random() * a.length)], CR = .68; // CR=会心の瞬間
const RUN = { i: 0, rv: RIVALS[0], time: 0, crits: 0, lost: 0, arm: 1 }, seen = {}; // 3人ぬきを通した記録・一度返せた手
const next = a => a[(a.i = ((a.i ?? -1) + 1)) % a.length];

/* ---------- 指 ---------- */
let ptr = null, keyP = false;
$('v').addEventListener('pointerdown', e => { audio(); if (ptr) return; ptr = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, log: [[performance.now(), e.clientX, e.clientY]] }; try { $('v').setPointerCapture(e.pointerId); } catch (_) { } if (G.st === 'title') begin(); });
$('v').addEventListener('pointermove', e => { if (!ptr || e.pointerId !== ptr.id) return; ptr.x = e.clientX; ptr.y = e.clientY; const n = performance.now(), L = ptr.log ||= []; L.push([n, ptr.x, ptr.y]); while (n - L[0][0] > 170) L.shift(); const dx = ptr.x - L[0][1], dy = abs(ptr.y - L[0][2]); if (dx > 38 && dx > dy * 1.15) { flick(); ptr.x0 = ptr.x; ptr.y0 = ptr.y; ptr.log = []; } });
const upP = e => { if (ptr && e.pointerId === ptr.id) ptr = null; }; $('v').addEventListener('pointerup', upP); $('v').addEventListener('pointercancel', upP);
addEventListener('keydown', e => { if (e.target.tagName === 'BUTTON') return; if (e.code === 'ArrowRight' && !e.repeat) { flick(); return; } if (e.code === 'Space' || e.code === 'ArrowLeft') { e.preventDefault(); audio(); if (G.st === 'title') begin(); else keyP = true; } }); addEventListener('keyup', () => keyP = false); addEventListener('blur', () => { keyP = false; ptr = null; });
const want = () => { if (keyP) return 1; if (!ptr) return 0; const L = min(130, innerWidth * .3); return clamp((max(ptr.x0 - ptr.x, ptr.y - ptr.y0, hypot(min(0, ptr.x - ptr.x0), max(0, ptr.y - ptr.y0))) - 8) / L); };

/* ---------- 流れ ---------- */
function go(s) { G.st = s; G.t = 0; }
function setUp(all = true) {
  if (all) { Object.assign(RUN, { i: 0, time: 0, crits: 0, lost: 0, arm: 1 }); shop.wall(); } RUN.rv = RIVALS[RUN.i]; for (const p of yos) { p.g.visible = false; p.wal.visible = false; } yo = yos[RUN.i]; wal = yo.wal; later.length = 0; G.stuff = G.imp = G.mv = G.wp = G.pump = G.flu = G.crit = G.hold = G.vd = G.pc = G.bn2 = G.last = 0; G.pump0 = 1; wad.visible = false;
  G.x = 0; G.pull = 0; G.ext = G.ev = 0; G.op = 'talk'; G.ot = 0; G.od = 2.4; G.n = 0; G.time = 0; G.arm = 0; G.ts = 1; G.holder = 0; G.off = G.sp = G.zz = G.gu = G.a = G.dodge = G.hit = G.posed = G.noted = G.done = G.star = G.stuck = 0; G.slip = 0; say.length = words.length = 0; note.visible = false; scene.add(note); bill.visible = true; G.by = yo.H < .8 ? 1.12 : 1.35; hands(); me.reset(); me.bag.visible = true; yo.reset(); yo.floor = true; yo.grav = 11; yo.bagP = V(1, 1, .2); bo.reset(); for (let i = 0; i < 90; i++) { me.step(1 / 120); yo.step(1 / 120); bo.step(1 / 120); } $('res').hidden = true; bits.forEach(b => b.visible = false);
}
function hands() { const x = bill.bx = G.x * .95 + G.ext, w = .3 + abs(G.ext) * .1; me.c.h[0].set(x - w, G.by, .13); me.c.h[1].set(x - w, G.by - .06, -.13); yo.c.h[0].set(x + w, G.by, .13); yo.c.h[1].set(x + w, G.by - .06, -.13); }
function begin() { if (G.st !== 'title') return; go('card'); tone(1320, .12, 'sine', .2); tone(1760, .25, 'sine', .2, 1760, .1); }
$('again').onclick = () => { audio(); const w = G.st === 'win'; $('res').hidden = true; if (w) RUN.i = 0; G.fresh = w; go('card'); };
function opp(s, d) { G.op = s; G.ot = 0; G.od = d; }
function win() { go('win'); G.wins++; say.length = words.length = 0; G.ts = .22; pop('ズッ…', 200, H * .3, 46, PAP, .5); scream(520, .5, 900, .4); }
function lose() { go('lose'); say.length = words.length = 0; G.ts = .22; }

function step(dt0) {
  clock += dt0; G.hold = max(0, G.hold - dt0); const dt = dt0 * G.ts * (G.hold > 0 ? .12 : 1); for (let i = later.length; i--;) if ((later[i].d -= dt0) <= 0) later.splice(i, 1)[0].f(); G.T += dt; G.t += dt; const T = G.T, m = me.c, y = yo.c, P = G.pull;
  for (const p of [me, yo, bo]) { p.voice = max(0, (p.voice || 0) - dt); p.c.talk = p.voice > 0 ? 1 + floor(T * 11) % 2 : 0; }
  G.ev += (((G.extT || 0) - G.ext) * 170 - G.ev * 14) * dt; G.ext += G.ev * dt; G.shake *= exp(-dt * 6);
  bo.c.hop = .2; bo.c.h[0].set(1.72, 1.14, -1.72); bo.c.h[1].set(1.28, 1.14, -1.82); bo.c.crouch = .1; bo.c.look = clamp((bill.bx ?? 0) * .9 - .3, -1, 1); bo.c.yaw = -.6 + clamp(bill.bx ?? 0, -1, 1) * .35;
  shop.paw.rotation.x = -.35 + sin(T * 3.2) * .55; shop.lan.forEach((l, i) => l.rotation.z = sin(T * 1.3 + i) * .03 + sin(T * 40) * G.shake * .1);
  if (G.st === 'title' || G.st === 'intro') {
    const k = sin(T * 2.3), a = G.st === 'title' ? 1 : .3; G.extT = k * .16 * a; m.lean = .1 - k * .2 * a; y.lean = .1 + k * .2 * a; m.pitch = y.pitch = -.05 + abs(k) * .1; m.face = y.face = 'calm'; m.talk = y.talk = 0; m.nod = .05 + .06 * sin(T * 4.6); y.nod = .05 + .06 * cos(T * 4.6); hands();
    if (G.st === 'intro') { m.nod = y.nod = 0; if (G.t > .5 && !G.a) { G.a = 1; talk(me, 'ここは私が！', 1.2); } if (G.t > .95 && G.a === 1) { G.a = 2; talk(yo, 'いや、私が！', 1.1); } if (G.t > .5) { m.face = 'talk'; m.lean = .35; } if (G.t > .95) { y.face = 'talk'; y.lean = .4; } if (G.t > 1.7) { G.a = 0; go('play'); opp('talk', RUN.i ? .9 : 1.5); G.sp = 1; pop('はっけよい', 200, H * .72, 54, YEL, .7, -.05); drum(.7); } }
  } else if (G.st === 'card') { if (G.t > .28 && !G.sw) { G.sw = 1; const all = G.fresh; setUp(false); if (all) { G.fresh = 0; setUp(true); } G.st = 'card'; G.t = .28; G.sw = 1; drum(.9); tone(196, .5, 'square', .14, 196); tone(294, .5, 'square', .12, 294, .12); setTimeout0(.35, () => babble(6, RUN.rv.voice, 1.3, .5)); } if (G.sw) { const q = G.t - .28, v = RUN.rv, k = v.fin === 'wall' ? 0 : v.fin === 'plant' ? 1 : 2; y.face = ['win', 'smirk', q > .7 ? 'heave' : 'calm'][k]; y.lean = [.1, .2, .1][k] + sin(T * [8, 3, 5][k]) * [.14, .1, .04][k]; y.infl = k === 2 && q > .7 ? .5 : 0; y.red = k === 2 && q > .7 ? .8 : 0; y.trem = k === 2 && q > .7 ? .6 : 0; y.hop = k ? 0 : abs(sin(T * 8)) * .08; y.crouch = 0; m.face = 'talk'; m.lean = -.05; if (k === 0) { yo.c.h[1].set(yo.p.neck.x - .3, yo.p.neck.y + .75, .55); wal.visible = true; } if (k === 1) yo.c.h[1].set(yo.p.head.x + .5, yo.p.head.y + .25, .3); if (q > 1.6) wal.visible = false; }
    if (G.t > 2.15) { G.sw = 0; hands(); go('intro'); talk(bo, 'お会計、3,280円です', 1); }
  } else if (G.st === 'play') play(dt);
  else if (G.st === 'win') winStep(dt);
  else if (G.st === 'lose') loseStep(dt);
  me.step(dt); yo.step(dt); bo.step(dt);
  if (yo.bag) yo.bagP.set(yo.bag.position.x + sin(yo.bagA.x) * .3, yo.bag.position.y - .3, yo.bag.position.z + .15); if (wal.visible) { wal.position.copy(yo.p.h1); wal.position.y += .16; wal.position.z += .1; wal.rotation.set(0, -.5, sin(T * 11) * .2); } if (wad.visible) { wad.position.copy(me.p.h1); wad.position.y += .12; wad.position.x += .12; wad.rotation.set(-.2, -.5, .5 + sin(T * 40) * .2); }
  for (const b of bits) if (b.visible) { b.u.t += dt; b.u.v.y -= 11 * dt; b.position.addScaledVector(b.u.v, dt); if (b.position.y < .07) { b.position.y = .07; b.u.v.y *= -.35; b.u.v.x *= .7; b.u.v.z *= .7; b.u.w.multiplyScalar(.6); } b.rotation.x += b.u.w.x * dt; b.rotation.y += b.u.w.y * dt; b.rotation.z += b.u.w.z * dt; }
  for (const q of puffs) if (q.visible) { q.u.t += dt; const k = q.u.t / q.u.d; if (k >= 1) { q.visible = false; continue; } q.position.addScaledVector(q.u.v, dt); q.u.v.multiplyScalar(exp(-dt * 3)); q.scale.setScalar(max(.001, q.u.s * sin(PI * min(1, k * .8 + .2)))); }
  for (const l of [say, words]) for (let i = l.length; i--;) { l[i].t += dt0; if (l[i].t > l[i].d) l.splice(i, 1); }
  if (str) { const q = now(), ln = max(...me.lens, ...yo.lens), a = G.st === 'play' ? clamp((ln - 1.15) * .5) * (.35 + .65 * max(P, G.op === 'heave' ? 1 : 0)) : 0; str.g.gain.setTargetAtTime(a * .22, q, .05); const f = 90 + ln * 130 + sin(T * 31) * 14; str.o.frequency.setTargetAtTime(f, q, .03); str.o2.frequency.setTargetAtTime(f * 2.02, q, .03); str.q.frequency.setTargetAtTime(f * 3.4, q, .04); }
  if (G.st === 'play') { G.beat -= dt; if (G.beat < 0) { const h = /heave|tell|wallet|toilet/.test(G.op); G.beat = (h ? .19 : .42) - abs(G.x) * .08; G.bn = (G.bn || 0) + 1; drum(G.bn % 4 ? .3 : .55); if (G.bn % 2) tone([220, 262, 294, 330, 392][(G.bn * 3) % 5] * (h ? 1.5 : 1), .12, 'triangle', .09); } }
}

/* 相手の手。どれも、始まりの体の動きで見分けて返す
   heave=踏んばり（赤くふくらむ）→ゆるめる / wallet=財布を出す→右へはじいて千円をねじこむ
   fake=力むフリ（にやけて、赤くならない）→引き続ける / toilet=トイレに逃げる→何度も引いて引き戻す */
function nextMove() { const v = RUN.rv, k = G.mv++; G.sp = 0; let m = v.moves[k] || pick(v.pool); if (m === G.last && k >= v.moves.length) m = pick(v.pool); G.last = m; G.n++;
  if (m === 'heave') { opp('tell', v.tell * mix(1, .8, min(1, G.n * .1))); noise(.55, .3, 500, 3500); }
  else if (m === 'fake') { opp('fake', v.tell + .55); noise(.4, .2, 500, 2500); tone(500, .3, 'sine', .08, 700); }
  else if (m === 'wallet') { opp('wallet', v.wal); wal.visible = true; talk(yo, 'もう出すで！', 1.2); tone(1200, .08, 'triangle', .25); tone(1600, .12, 'triangle', .25, 1600, .07); }
  else { opp('toilet', 2.7); G.pump = 0; talk(yo, 'ちょっとトイレ…', 1.7); } }
function rest() { const v = RUN.rv; G.gu = G.flu = G.zz = G.crit = 0; wal.visible = false; opp('talk', rand(...v.talk)); }
function reel(flu, d = 1.55) { G.gu = G.crit = 0; G.flu = flu; wal.visible = false; opp('stagger', d); }
const good = k => { seen[k] = (seen[k] || 0) + 1; };
function flick() { // 千円をねじこむ
  if (G.st !== 'play' || G.stuff > 0) return; G.stuff = .5; me.vib = .1; noise(.12, .3, 5000, 1500);
  if (G.op === 'wallet') { good('wallet'); reel(1); G.imp -= .06; pop('ズボッ！', 200, H * .72, 72, RED, .9, -.08); talk(me, 'とっとき！', .9); setTimeout0(.22, () => { talk(yo, 'いらんいらん！', 1.3); }); noise(.2, .6, 1200, 200); tone(200, .16, 'sine', .5, 90); buzz(50); G.shake = .7; yo.v.head.x += 7; yo.v.chest.x += 4; }
  else { G.imp += .09; pop('ヒラッ', 270, H * .6, 44, PAP, .7, .1); tone(700, .25, 'sine', .12, 300); }
}
const later = []; function setTimeout0(d, f) { later.push({ d, f }); }

function play(dt) {
  const m = me.c, y = yo.c, T = G.T, v = RUN.rv, H1 = yo.H; G.time += dt; G.ot += dt; const w0 = want(), edge = w0 > .5 && G.wp <= .5; G.pump0 = w0 < .35 ? 1 : G.pump0; const pumped = w0 > .6 && G.pump0; if (pumped) G.pump0 = 0; G.wp = w0;
  G.pull += (w0 - G.pull) * ease(16, dt); const P = G.pull, hard = P > .32; let dx = 0, yoff = 0; G.extT = -.16 * P; y.kick = m.kick = 0; y.hop = m.hop = 0; y.yaw = v.look.yaw; y.nod = 0; G.stuff = max(0, G.stuff - dt); let h1 = null;
  if (G.op === 'talk') {
    dx = P > .05 ? -P * .07 + .02 * v.pow : .06 * v.pow; y.lean = .3 - P * .5 + sin(T * 3) * .07; y.crouch = .15 + P * .3; y.trem = P * .35; y.infl = 0; y.red = P * .5; y.face = P > .5 ? 'strain' : 'talk'; y.pitch = 0;
    if (G.ot > .15 && !G.sp) { G.sp = 1; if (!yo.voice) talk(yo, next(v.say), 1.5); } if (G.ot > G.od) nextMove();
  } else if (G.op === 'tell') {
    const k = G.ot / G.od; dx = -P * .06; y.lean = -.12 + k * .1; y.crouch = .3 + k * .75; y.infl = k * 1.25; y.red = k * .9; y.face = 'inhale'; y.trem = k * .5; y.pitch = -.15; G.extT = -.1 * P + .05;
    if (G.ot > G.od) { opp('heave', 1.3); y.infl = .15; talk(yo, next(v.shout), 1.2, 1); scream(v.voice, .8, v.voice * 1.3, .4); G.shake = .5; G.dodge = 0; }
  } else if (G.op === 'fake') {
    const d = v.tell, k = min(1, G.ot / d); y.crouch = .2 + k * .3; y.red = 0; y.trem = 0; y.pitch = -.1; dx = -P * .06;
    if (G.ot < d) { y.infl = k * 1.15; y.face = 'smirk'; y.lean = .05 + sin(T * 9) * .13; }
    else { y.infl = 0; if (!G.sp) { G.sp = 1; if (P > .4) { good('fake'); G.imp -= .11; G.fk = 1; pop('プシュ〜', 270, H * .7, 54, YEL, .8, .08); talk(yo, 'バレた？', .9); noise(.5, .3, 4000, 600); y.face = 'shock'; } else { G.imp += .19 * v.pow; G.fk = 0; pop('なんてな！', 200, H * .72, 58, RED, .9, -.06); tone(330, .1, 'square', .2); tone(247, .25, 'square', .2, 220, .1); noise(.3, .4, 2600, 700); buzz(60); me.v.head.x += 8; G.shake = .5; } } y.face = G.fk ? 'shock' : 'win'; y.lean = G.fk ? -.3 : .75; G.extT = G.fk ? -.3 : .3; }
    if (G.ot > G.od) rest();
  } else if (G.op === 'wallet') {
    const k = G.ot / G.od; dx = -P * .05; y.lean = .12 + sin(T * 7) * .06; y.crouch = 0; y.infl = .2; y.red = 0; y.trem = 0; y.face = 'win'; y.pitch = .1; h1 = [yo.p.neck.x - .5, yo.p.neck.y + .72 + sin(T * 11) * .07, .5];
    if (k > .82) h1 = [1.9, 1.5, -.7];
    if (k >= 1) { G.imp += .3 * v.pow; pop('チャリーン！', 200, H * .72, 60, RED, .9, .05); tone(1700, .1, 'square', .2); tone(2300, .4, 'square', .2, 2300, .09); buzz(80); G.shake = .5; rest(); talk(yo, '半分払たで〜', 1.2); }
  } else if (G.op === 'toilet') {
    const k = G.ot / G.od, q = G.pump / 3; if (pumped) { G.pump++; pop('グイッ', 130 + G.pump * 45, H * (.76 - G.pump * .03), 40 + G.pump * 9, YEL, .5, -.1); noise(.15, .4, 2500, 400); tone(200 + G.pump * 90, .15, 'square', .15, 400 + G.pump * 90); buzz(30); G.shake = .4; yo.v.chest.x -= 5; yo.v.head.x -= 7; }
    yoff = (.35 + k * 1.15) * (1 - q * .8); dx = .02; y.yaw = 1.25; y.lean = -.32; y.crouch = .15; y.infl = 0; y.red = 0; y.trem = 0; y.face = G.pump ? 'shock' : 'smirk'; y.hop = abs(sin(T * 14)) * .12; y.kick = .3 * abs(sin(T * 14)); y.pitch = 0; G.extT = -.2 * P + .2;
    if (G.pump >= 3) { good('toilet'); talk(me, 'どこ行くねん！', 1.1); G.imp -= .06; reel(1, 1.5); } else if (k >= 1) { G.imp += .32 * v.pow; pop('先に払われた！', 200, H * .72, 48, RED, 1, .04); tone(1700, .1, 'square', .2); tone(2300, .4, 'square', .2, 2300, .09); buzz(80); rest(); talk(yo, 'もう払といたで', 1.3); }
  } else if (G.op === 'heave') {
    y.infl = .12; y.red = 1; y.face = 'heave'; y.trem = 1; y.crouch = .85;
    if (hard) { G.dodge = max(0, G.dodge - dt); dx = .36 * v.pow; y.lean = .88; G.extT = .22; if (random() < dt * 26) puff(m.foot + rand(-.2, .3), .08, rand(-.2, .4), .13, -.8); if (!G.zz) { G.zz = 1; pop('ズザザッ', 130, H * .74, 46, PAP, .8, -.12); noise(.9, .3, 2600, 700); buzz(60); } G.shake = max(G.shake, .4); }
    else { G.dodge += dt; dx = .05; y.lean = .5 + G.dodge * 2.2; G.extT = .2 + G.dodge * 1.6; if (G.dodge > .3) { good('heave'); reel(0); G.zz = 0; pop('スカッ', 200, H * .72, 60, PAP, .5, .1); tone(900, .3, 'sine', .25, 260); } }
    if (G.ot > G.od && G.op === 'heave') rest();
  } else if (G.op === 'stagger') {
    const w = sin(T * 13), k = clamp(P * 1.4), late = clamp((G.ot - CR) * 2.2); dx = -P * .19 * v.gain; y.infl = 0; y.red *= .96; y.trem = .15; y.face = 'shock'; y.crouch = .2; y.kick = mix(G.flu ? .1 : 1, .25 + .3 * abs(w), k); y.pitch = mix(.25, -.3, k); y.hop = k * abs(sin(T * 15)) * .1;
    y.lean = mix(G.flu ? .1 + w * .3 : (G.ot < CR ? 1.25 : mix(1.25, .7, late)) + w * .08, -.42, k); G.extT = mix(G.flu ? .1 : mix(1.05, .5, late), -.3, k); yoff = G.flu ? 0 : .45 * (1 - k);
    if (edge && !G.gu) { G.gu = 1; if (abs(G.ot - CR) < .15) { G.crit = 1; good('crit'); RUN.crits++; G.imp -= .16 * v.gain; G.hold = .16; G.flash = .5; G.shake = 1; pop('会心！', 200, H * .7, 88, YEL, .9, -.08); tone(150, .4, 'sine', .7, 50); [1047, 1319, 1568].forEach((f, i) => tone(f, .18, 'square', .13, f, i * .05)); buzz([30, 30, 60]); me.vib = .2; talk(me, 'もろたァ！', .8); } else { pop(G.ot < CR ? 'はやい！' : 'グイーッ', 200, H * .73, 56, G.ot < CR ? PAP : RED, .7, -.1); noise(.2, .4, 3000, 400); buzz(30); } }
    if (k > .4 && random() < dt * 20) puff(y.foot, .08, rand(-.2, .4), .13, -.6);
    if (G.flu) { const a = T * 19; h1 = [yo.bagP.x + sin(a) * .16, yo.bagP.y + .16 + cos(a * 1.3) * .1, yo.bagP.z + .12]; } else if (P < .6) { const a = T * 16; h1 = [yo.p.neck.x + .75 + cos(a) * .35, yo.p.neck.y + .25 + sin(a) * .42, -.45]; }
    if (G.ot > (G.crit ? 1.25 : G.od)) rest();
  }
  /* 自分 */
  const slip = (G.op === 'heave' && hard) || G.imp > .08, op = G.op;
  m.lean = slip ? -.5 + sin(T * 17) * .08 : mix(-.12, G.crit ? .95 : .74, P) - (op === 'stagger' && P < .3 ? .2 : 0) - (op === 'heave' ? .28 : 0) - (G.stuff > .2 ? .4 : 0); m.crouch = slip ? .2 : .1 + P * .8; m.trem = P * .55; m.red = P * .75; m.kick = slip ? .35 + .3 * sin(T * 17) : 0; m.pitch = slip ? -.4 : 0; m.hop = slip ? abs(sin(T * 17)) * .06 : 0;
  m.face = slip ? 'shock' : G.stuff > 0 ? 'win' : P > .25 ? 'strain' : /tell|heave|toilet|wallet/.test(op) ? 'shock' : 'talk'; if (op === 'stagger' && P < .25) m.face = 'win'; m.yaw = .12;
  if (op === 'talk' && P > .6 && G.ot > .8 && !me.voice && random() < dt * .7) talk(me, next(LM), 1.2);
  G.x += dx * dt + G.imp * (1 - exp(-7 * dt)); G.imp *= exp(-7 * dt);
  m.foot += ((-1.12 + G.x * .55) - m.foot) * ease(9, dt); y.foot += ((1.12 + G.x * .55 + yoff) - y.foot) * ease(9, dt);
  G.by = (H1 < .8 ? 1.12 : 1.33) + (op === 'heave' ? .06 : 0) + P * .05 + sin(T * 70) * .012 * max(P, y.trem); hands(); if (h1) yo.c.h[1].set(...h1);
  wad.visible = G.stuff > .16; if (G.stuff > .16) me.c.h[1].set(yo.bagP.x - .05, yo.bagP.y + .12, yo.bagP.z + .2);
  bo.c.face = /heave|toilet/.test(op) || G.stuff ? 'shock' : abs(G.x) > .45 ? 'worry' : 'calm'; RUN.arm = max(RUN.arm, ...me.lens, ...yo.lens);
  if (G.x <= -1) win(); else if (G.x >= 1) lose();
}

function burstAt(x, y, z, n = 16) { bits.forEach(b => { b.visible = true; b.position.set(x + rand(-.3, .1), y + rand(-1, 1.1), z + rand(-.7, .7)); b.u.v.set(rand(-5.5, -.5), rand(0, 5), rand(-2, 2.5)); b.u.w.set(rand(-9, 9), rand(-9, 9), rand(-9, 9)); b.scale.setScalar(rand(.4, 1.3)); }); for (let i = 0; i < n; i++) puff(x - .2, y + rand(-1, 1), z + rand(-.9, .9), .32, -2.4, .8); }
const boom = s => { G.shake = 2; G.ts = calm ? 1 : .35; pop(s, 200, H * .2, 76, RED, 1, .06); noise(.8, .9, 1500, 50); tone(95, .7, 'sine', .8, 32); noise(.5, .4, 5000, 900, .05); buzz(200); };
function winStep(dt) {
  const m = me.c, y = yo.c, t = G.t, T = G.T, v = RUN.rv, fin = v.fin, u = t - G.vd;
  if (t < .16) { G.extT = -1.0; m.lean = 1.0; m.crouch = 1; m.face = 'heave'; m.trem = 1; y.lean = -.75; y.face = 'shock'; y.kick = .8; y.hop = .15; y.yaw = v.look.yaw; hands(); RUN.arm = max(RUN.arm, ...yo.lens); return; }
  if (!G.off) { G.off = 1; G.ts = 1; G.holder = -1; m.grip = 0; G.vd = { wall: 0, plant: 1.05, pin: 1.35 }[fin]; if (fin === 'wall') yo.kick(12.5, 4.2, 0, -3.2); else if (fin === 'plant') { yo.kick(1.6, 8.2, .25, -5); yo.grav = 13; } else { yo.kick(10, 7, 0, -9); yo.grav = 2; } yo.v.h0.set(-3, 5, 1); yo.v.h1.set(-3, 5, -1); me.vib = .3; G.shake = 1.1; pop('スポーン！', 200, H * .22, 66, YEL, .7, -.08); noise(.3, .6, 6000, 500); tone(300, .35, 'square', .3, 1300); scream(v.voice * 1.6, fin === 'pin' ? 1.9 : 1.1, 260, .55); buzz([40, 40, 120]); me.v.hip.x -= 4; me.v.head.x -= 7; y.face = 'shock'; m.kick = 0; }
  const cp = yo.p.chest;
  if (fin === 'pin' && !G.hit) { // 店じゅうを跳ねまわる
    const setV = (vx, vy) => { for (const k in yo.v) { const r = yo.p[k].y - yo.p.hip.y; yo.v[k].x = vx - G.bn2 * r * 3; yo.v[k].y = vy; yo.v[k].z = -yo.p.hip.z * 2; } }, last = u > .15; G.bn2 ||= 1; const vx = yo.v.hip.x, vy = yo.v.hip.y; let b = 0;
    if (cp.x > 3.35 && vx > 0 && !last) { setV(-12, rand(-8, 8)); b = 1; } else if (cp.x < -1.7 && vx < 0) { setV(13, rand(-3, 7)); b = 1; } else if (cp.y > 3.9 && vy > 0) { setV(vx, -11); b = 1; } else if (cp.y < .6 && vy < 0) { setV(vx || 9, 11); b = 1; } if (b) { G.bn2 *= -1; G.pc = (G.pc || 0) + 1; pop('ボヨン', rand(90, 310), H * rand(.3, .66), 38 + G.pc * 4, G.pc % 2 ? YEL : PAP, .4, rand(-.2, .2)); tone(180 + G.pc * 60, .22, 'sine', .5, 420 + G.pc * 80); puff(cp.x, cp.y, .2, .25); G.shake = .7; } if (last && vx < 10) setV(15, 1);
  }
  if (!G.hit && fin !== 'plant' && cp.x > WALLX - .35 && (fin === 'wall' || u > .15)) {
    G.hit = 1; const hy = clamp(cp.y - .15, 1.3, 2.7), hz = fin === 'pin' ? 1.45 : .1; G.src = V(WALLX, hy, hz); shop.wall(shop.holeAt(hy, hz), fin === 'pin' ? .68 : 1); yo.floor = false; yo.grav = 1.5; for (const k in yo.v) { yo.p[k].z += (hz - .1) * .8; yo.v[k].x = 17 + rand(-2, 2); yo.v[k].y = 5 + rand(-1, 1); yo.v[k].z = 1.4; } boom('ドゴォン！'); burstAt(WALLX - .1, hy, hz); shop.menu.forEach((q, i) => q.rotation.z = sin(i * 9) * .16);
  }
  if (fin === 'plant') { // 頭から床に刺さる
    if (!G.hit && t > .3 && yo.v.hip.y < 0 && cp.y < 1.0) { G.hit = 1; G.px = clamp(yo.p.hip.x, 1.7, 2.5); G.src = V(G.px, 1.7, .3); boom('ズボォッ！'); burstAt(G.px + .1, .8, .3, 12); }
    if (G.hit) { const X = G.px, h = yo.H, a = T * 9, wb = sin(T * 34) * .12 * exp(-max(0, t - .9) * 3), q = yo.p; yo.rag = false; yo.pin = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, PI)); q.head.set(X, -.42, .3); q.neck.set(X, -.05, .3); q.chest.set(X + wb * .4, .26 * h, .3); q.hip.set(X + wb, .84 * h, .3); q.f0.set(X - .42 + sin(a) * .22 + wb * 2, 1.95 * h + cos(a) * .1, .5); q.f1.set(X + .42 + sin(a + 2) * .24 + wb * 2, 1.95 * h + sin(a) * .12, .1); q.h0.set(X - .75, .1, .75); q.h1.set(X + .75, .1, .1); }
  }
  if (G.hit) G.ts += (1 - G.ts) * ease(5, dt / max(.1, G.ts));
  bo.c.face = 'shock'; G.x += (-.9 - G.x) * ease(3, dt);
  if (!G.star && yo.p.hip.x > 13.5) { G.star = 1; G.starP = yo.p.hip.clone().project(cam); yo.g.visible = false; tone(2100, .5, 'sine', .22, 3100); tone(3150, .6, 'sine', .14, 4200, .08); pop('キラッ', clamp((G.starP.x * .5 + .5) * W, 60, W - 60), (.5 - G.starP.y * .5) * H - 40, 30, PAP, .8); }
  /* 決めポーズ */
  const k = clamp((u - 1.75) * 3), hx = m.foot; m.lean = mix(.5, .2, k); m.curl = -.2 * k; m.crouch = mix(.9, .05, k); m.trem = 0; m.red = 0; m.face = u < 1.75 ? 'shock' : 'win'; m.yaw = mix(.12, -.3, k); m.hop = u > 1.8 && u < 2.1 ? sin((u - 1.8) / .3 * PI) * .35 : 0; m.infl = k * .35;
  G.by = me.p.h0.y; m.h[0].set(hx + .35, mix(1.3, 2.75, k) + sin(T * 9) * .04 * k, .25); m.h[1].set(hx - .62, mix(1.2, 1.15, k), -.2);
  if (u > 1.85 && !G.posed) { G.posed = 1; talk(me, 'ここは私が！！', 1.4, 1); drum(.9); [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, 'square', .12, f, .1 + i * .09)); }
  /* 千円が飛んで戻ってくる */
  if (u > 2.9 && !G.noted) { G.noted = 1; note.visible = true; G.nt = 0; tone(500, .45, 'sine', .15, 1400); say.push({ who: 'hole', text: v.end, t: 0, d: 1.7 }); babble(7, 520, 1.4, .3); }
  if (G.noted === 1) { G.nt += dt * 2.1; const a = clamp(G.nt), h = me.p.head; note.position.set(mix(G.src.x + (fin === 'plant' ? 0 : 1), h.x + .3, a), mix(G.src.y, h.y, a) + sin(a * PI) * .8, mix(G.src.z, .45, a)); note.rotation.set(T * 9, T * 13, T * 7); note.scale.setScalar(1.2); if (a >= 1) { G.noted = 2; me.skull.add(note); note.position.set(.04, .02, .6); note.rotation.set(-.08, 0, .16); note.scale.setScalar(1.35); me.v.head.x -= 6; me.v.head.y += 2; me.v.chest.x -= 3; G.shake = .5; noise(.12, .7, 5000, 800); tone(240, .12, 'square', .2, 110); pop('ペチッ', 140, H * .33, 54, YEL, .8, -.1); buzz(40); } }
  if (G.noted === 2) { m.face = 'shock'; m.infl = 0; m.lean = .35; m.h[0].set(hx + .5, 1.75, .3); }
  if (u > 4.5 && !G.done) { if (RUN.i < RIVALS.length - 1) { RUN.time += G.time; RUN.i++; G.done = 1; go('card'); } else { RUN.time += G.time; finish(true); } }
}

function loseStep(dt) {
  const m = me.c, y = yo.c, t = G.t, T = G.T;
  if (t < .16) { G.extT = 1.0; m.lean = -.8; m.face = 'shock'; m.kick = .7; y.lean = 1.05; y.crouch = 1; y.face = 'heave'; hands(); RUN.arm = max(RUN.arm, ...me.lens); return; }
  if (!G.off) { G.off = 1; G.ts = 1; G.holder = 1; y.grip = 0; yo.vib = .3; G.from = {}; for (const k in me.p) G.from[k] = me.p[k].clone(); pop('スポーン！', 200, H * .76, 66, YEL, .6, -.08); noise(.3, .6, 6000, 500); tone(300, .35, 'square', .3, 1300); scream(620, .7, 1000, .55); yo.v.head.x += 7; G.shake = .8; y.trem = 0; y.red = 0; y.infl = 0; y.kick = 0; buzz(80); }
  /* 画面にべちゃっと貼りつく */
  const f = V(0, 0, -1).applyQuaternion(cam.quaternion), r = V(1, 0, 0).applyQuaternion(cam.quaternion), u = V(0, 1, 0).applyQuaternion(cam.quaternion), a = clamp((t - .16) / .62), dn = max(0, t - 1.25) ** 1.7 * .6, D = 2.75;
  const at = (x, yy, d = 0) => cam.position.clone().addScaledVector(f, D + d).addScaledVector(r, x).addScaledVector(u, yy + .3 - dn), wob = exp(-max(0, t - .78) * 5) * sin(t * 40) * .06;
  const Q = { head: at(0, .02), neck: at(.0, -.42 - wob, .1), chest: at(.02, -.68 - wob, .22), hip: at(.0, -1.2, .3), h0: at(.72, .1 + dn * .5, -.3), h1: at(-.72, .22 + dn * .7, -.3), f0: at(.55, -1.6, .2), f1: at(-.55, -1.6, .2), el: at(0, 0) };
  const b = a * a; for (const k in me.p) { const s = G.from[k] || Q[k]; me.p[k].lerpVectors(s, Q[k], b); me.p[k].y += sin(a * PI) * .9; } if (a < 1) { me.pin = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, a * TAU * 1.0)).premultiply(new THREE.Quaternion().slerpQuaternions(new THREE.Quaternion(), cam.quaternion, a)); m.face = 'shock'; } else { me.pin = cam.quaternion.clone(); m.face = 'squash'; me.flat = .5; me.bag.visible = false; me.sq.x = .84 - wob * 2; }
  if (a >= 1 && !G.stuck) { G.stuck = 1; pop('ベチャッ', 200, H * .8, 76, RED, 1, .06); noise(.25, .9, 1400, 90); tone(180, .2, 'sine', .7, 50); buzz(160); G.flash = 1; } if (G.stuck && t > 1.3 && G.stuck < 2) { G.stuck = 2; tone(880, 1.5, 'triangle', .12, 420); }
  const k = clamp((t - 1) * 3); y.lean = mix(.5, .15, k); y.crouch = .1; y.face = 'win'; y.yaw = -.7; wal.visible = wad.visible = false; y.h[0].set(y.foot + .8, mix(1.3, 2.6, k) + sin(T * 9) * .04, .25); y.h[1].set(y.foot - .55, 1.1, -.2); G.by = yo.p.h0.y; bo.c.face = 'worry';
  if (t > 1.6 && !G.posed) { G.posed = 1; talk(yo, RUN.rv.win, 1.8, 1); } if (t > 3.7 && !G.done) finish(false);
}
const RANK = () => RUN.lost ? RUN.lost < 3 ? 'なんとか払えた人' : '根性の会計係' : RUN.crits > 7 ? 'レジ前の女王' : RUN.crits > 3 ? 'おごりの達人' : '払いたがり';
function finish(w) { G.done = 1; if (!w) { RUN.lost++; RUN.time += G.time; } $('rank').hidden = !w; $('rank').textContent = '称号：' + RANK(); const D = w ? [['3人ぬき', RUN.time.toFixed(1) + '秒'], ['会心', RUN.crits + '回'], ['負け', RUN.lost + '回']] : [['相手', (RUN.i + 1) + '人目'], ['粘った', G.time.toFixed(1) + '秒'], ['会心', RUN.crits + '回']]; D.forEach(([k, v], i) => { $('k' + i).textContent = k; $('r' + i).textContent = v; }); $('again').textContent = w ? '最初から' : RUN.rv.name + 'に再挑戦'; $('res').hidden = false; $('say').textContent = D.map(a => a.join('')).join('、'); tone(1320, .12, 'sine', .15); }

/* ---------- 伝票の形・カメラ ---------- */
function billPose() {
  const p = bill.geometry.attributes.position, T = G.T; let ax, ay, az, bx, by, bz, hh = .42, sag;
  if (!G.holder) { const a = me.p.h0, b = yo.p.h0; ax = a.x - .06; ay = (a.y + me.p.h1.y) / 2; az = .04; bx = b.x + .06; by = (b.y + yo.p.h1.y) / 2; bz = .04; } else { const h = (G.holder < 0 ? me : yo).p.h0, s = G.holder; ax = h.x - .36; bx = h.x + .36; ay = by = h.y + .26; az = bz = h.z + .02; hh = .54; }
  const L = Math.hypot(bx - ax, by - ay), ten = max(G.pull, yo.c.trem); sag = G.holder ? 0 : .06 * (1 - ten); const sh = hh * clamp(.78 / L, .62, 1.05), dx = (bx - ax) / L, dy = (by - ay) / L; let i = 0;
  for (let r = 0; r <= 4; r++) for (let k = 0; k <= 14; k++, i++) { const u = k / 14, v = .5 - r / 4, pin = sin(u * PI), w = sin(u * 9 - T * (G.holder ? 7 : 40)) * (G.holder ? .025 : .018 * ten), n = v * sh * (1 - .22 * pin * ten * (G.holder ? 0 : 1)); p.setXYZ(i, ax + (bx - ax) * u - dy * n, ay + (by - ay) * u + dx * n - sag * pin, az + (bz - az) * u + w + pin * .04 * (1 - ten) + (G.holder ? sin(u * 3 + v * 2) * .03 : 0)); }
  p.needsUpdate = true; bill.geometry.computeVertexNormals();
}
const C = { x: 0, y: 1.3, z: 0, yaw: .66, pitch: .1, d: 8, roll: 0 };
/* 2人が必ず画面に入る位置と距離を出す */
function fit(t) {
  const cy = cos(t.yaw), sy = sin(t.yaw), k = tan(cam.fov * PI / 360) * min(aspect, .85), A = []; for (const p of [me, yo]) for (const [n, m] of [['head', .58], ['hip', .7], ['f1', .3]]) { const q = p.p[n]; A.push([q.x * cy + q.z * sy, -q.x * sy + q.z * cy, m]); }
  let c0 = 0, D = 7; for (let i = 0; i < 6; i++) { let l = 1e9, h = -1e9; for (const [a, b, m] of A) { const g = D / (D - b); l = min(l, (a - m) * g); h = max(h, (a + m) * g); } c0 = (l + h) / 2; D = (h - l) / 2 / k; }
  t.D = clamp(D * 1.02, 6.0, 11); t.x = c0 * cy; t.z = c0 * sy; t.y = 1.72;
}
function camera(dt) {
  let t = { x: .05 + G.x * .3 + G.ext * .1, y: 1.62, z: -.1, yaw: .62, pitch: .1, w: 3.75, roll: 0 }, r = G.st === 'play' ? 6.5 : 3.5;
  if (G.st === 'title' || G.st === 'play' || G.st === 'intro' || (G.st === 'win' && !G.off)) fit(t);
  if (G.st === 'card' && G.sw) { Object.assign(t, { x: yo.c.foot, y: 1.25 * yo.H + .02, z: 0, yaw: .6, pitch: .03, w: 2.1 + yo.H * .4, D: 0 }); t.D = (t.w / 2) / (tan(cam.fov * PI / 360) * min(aspect, .8)); r = G.t < .45 ? 60 : 3; }
  if (G.st === 'title') { t.yaw = .62 + sin(G.T * .4) * .05; }
  if (G.st === 'play') { const h = G.op === 'heave' || G.op === 'stagger'; t.roll = (yo.c.lean - me.c.lean) * -.035; }
  if (G.st === 'win') { const u = G.t - G.vd, f = RUN.rv.fin; if (G.t < .16) r = 8; else if (u < 1.7) { r = 9; if (f === 'plant') Object.assign(t, { x: 1.55, y: 1.45, yaw: .62, w: 3.9 }); else if (f === 'pin' && u < .2) Object.assign(t, { x: 1.0, y: 2.1, yaw: .72, w: 5.4 }); else Object.assign(t, { x: 2.6, y: 2, z: f === 'pin' ? .75 : -.1, yaw: 1.08, w: 4 }); } else if (u < 2.8) { t.x = me.p.hip.x + .1; t.y = 1.75; t.w = 3.1; t.yaw = .1; t.pitch = .04; r = 8; } else { t.x = me.p.hip.x + .25; t.y = G.done ? 1.25 : 1.75; t.w = 3.1; t.yaw = .3; r = 5; } }
  if (G.st === 'lose' && G.off) { t = { ...C }; t.w = null; }
  const e = ease(r, dt); if (t.D) C.d += (t.D - C.d) * e; for (const k of ['x', 'y', 'z', 'yaw', 'pitch', 'roll']) C[k] += (t[k] - C[k]) * e; const th = tan(cam.fov * PI / 360); if (t.w && !t.D) C.d += (max(t.w / (2 * th * min(aspect, .8)), 5.4) - C.d) * e;
  const s = calm ? 0 : G.shake * .05, q = G.T * 60; cam.position.set(C.x - sin(C.yaw) * cos(C.pitch) * C.d + sin(q * 1.1) * s, C.y + sin(C.pitch) * C.d + sin(q * 1.7) * s, C.z + cos(C.yaw) * cos(C.pitch) * C.d); cam.lookAt(C.x + sin(q * 1.3) * s, C.y + cos(q) * s, C.z); cam.rotateZ(C.roll + sin(q * .9) * s * .3); cam.updateMatrixWorld();
}

/* ---------- 上に重ねる字と線 ---------- */
function Tx(s, x, y, z, f = PAP, o = {}) { c.save(); c.font = z + 'px ' + FONT; c.textAlign = o.a || 'center'; c.textBaseline = 'middle'; const mw = o.mw || W - 28 - z * .5, w = c.measureText(s).width, k = min(1, mw / w) * (o.k ?? 1); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(k, k); c.lineJoin = 'round'; if (o.out) { c.lineWidth = z * .42 + 6; c.strokeStyle = o.out; c.strokeText(s, 0, 0); } if (o.w !== 0) { c.lineWidth = z * .2 + 3; c.strokeStyle = INK; c.strokeText(s, 0, 0); } c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const back = t => { t = clamp(t); const s = 2.2; return 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2; }, scr = p => { const q = p.clone().project(cam); return [(q.x * .5 + .5) * W, (.5 - q.y * .5) * H]; };
function bubble(b, L) {
  const k = back(b.t / .16) * clamp((b.d - b.t) / .08), z = b.big ? 27 : 19; if (k <= .02) return; let hx, hy; if (b.who === 'hole') [hx, hy] = scr(G.src.clone().add(V(0, .6, 0))); else [hx, hy] = scr(b.who.p.head.clone().add(V(0, .55 + (b.who === yo ? [.75, .5, .25][RUN.i] : 0), 0)));
  const e = b.big ? .62 : .5; c.font = z + 'px ' + FONT; const w = c.measureText(b.text).width + (b.big ? 12 : 26), h = z + 22; let y = clamp(hy - 34 - h / 2, G.st === 'play' ? (G.op === 'toilet' ? 176 : 150) : 90, H * .7), x = clamp(hx + (b.who === me ? -20 : b.who === yo ? 10 : 0), w * e + 8, W - w * e - 8); for (const q of L) if (abs(q[1] - y) < (q[3] + h) / 2 + 4 && abs(q[0] - x) < (q[2] + w) / 2) y = max(150, q[1] - (q[3] + h) / 2 - 8) === 150 ? q[1] + (q[3] + h) / 2 + 8 : q[1] - (q[3] + h) / 2 - 8; L.push([x, y, w, h]);
  c.save(); c.translate(x, y); c.scale(k, k); const tx = clamp(hx - x, -w / 2 + 22, w / 2 - 22); c.lineJoin = 'round'; c.beginPath(); if (b.big) { const n = 22; for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * TAU, q = i % 2 ? 1.02 : 1.24; c.lineTo(cos(a) * w * .56 * q, sin(a) * h * .72 * q); } } else { c.roundRect(-w / 2, -h / 2, w, h, 13); } c.closePath(); const body = new Path2D(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.save(); c.beginPath(); c.moveTo(tx - 9, h / 2 - 3); c.lineTo(tx + 3, h / 2 + 15); c.lineTo(tx + 11, h / 2 - 3); if (!b.big) { c.lineWidth = 7; c.stroke(); c.fillStyle = PAP; c.fill(); } c.restore(); c.beginPath(); if (b.big) { const n = 22; for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * TAU, q = i % 2 ? 1.02 : 1.24; c.lineTo(cos(a) * w * .56 * q, sin(a) * h * .72 * q); } } else c.roundRect(-w / 2, -h / 2, w, h, 13); c.fillStyle = PAP; c.fill(); if (!b.big) { c.beginPath(); c.moveTo(tx - 8, h / 2 - 5); c.lineTo(tx + 3, h / 2 + 11); c.lineTo(tx + 10, h / 2 - 5); c.fill(); } Tx(b.text, 0, 1, z, b.big ? RED : INK, { w: 0, mw: 999 }); c.restore();
}
function overlay() {
  c.setTransform(S, 0, 0, S, 0, 0); c.clearRect(0, 0, W, H); const T = G.T, X = W / 2;
  /* 集中線 */
  if (!calm && ((G.st === 'play' && G.op === 'heave') || (G.st === 'win' && G.t < .9) || (G.st === 'lose' && G.t < 1))) { const s = floor(T * 18); c.fillStyle = 'rgba(28,16,32,.8)'; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU + sin(i * 91 + s) * .06, r = .78 + .16 * abs(sin(i * 37 + s * 1.7)), w = .012 + .014 * abs(sin(i * 13 + s)); c.beginPath(); c.moveTo(X + cos(a) * X * r * 1.1, H * .5 + sin(a) * H * .5 * r); c.lineTo(X + cos(a - w) * W * 1.3, H * .5 + sin(a - w) * H); c.lineTo(X + cos(a + w) * W * 1.3, H * .5 + sin(a + w) * H); c.fill(); } }
  if (G.st === 'title') { const b = 1 + sin(T * 3) * .015; Tx('ここは', X - 62, 118, 66, PAP, { rot: -.07, out: RED, k: b }); Tx('私が', X + 52, 186, 92, YEL, { rot: -.05, out: RED, k: b }); if (sin(T * 5) > -.6) Tx('タップで会計へ', X, H - 84, 26); Tx('試作', W - 40, 34, 17, PAP, {}); }
  if (G.st === 'play') {
    /* 綱引きの目盛り */
    const w = W - 60, y = 106, q = X + clamp(G.x, -1, 1) * (w / 2 - 14); c.beginPath(); c.roundRect(30, y - 9, w, 18, 9); c.fillStyle = PAP; c.fill(); c.save(); c.clip(); c.fillStyle = '#ffb52e'; c.fillRect(30, y - 9, q - 30, 18); c.fillStyle = RUN.rv.col; c.fillRect(q, y - 9, w, 18); c.restore(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); Tx('わたし', 32, y - 25, 15, PAP, { a: 'left' }); Tx(RUN.rv.name, W - 32, y - 25, 15, PAP, { a: 'right' });
    c.save(); c.translate(q, y); c.rotate(sin(T * 40) * .08 * max(G.pull, yo.c.trem)); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(-14, -18, 28, 36, 3); c.fill(); c.stroke(); c.fillStyle = RED; c.fillRect(-12, -16, 24, 9); c.fillStyle = INK; c.fillRect(-8, -1, 16, 3); c.fillRect(-8, 6, 16, 3); c.restore();
    /* 指のゴム */
    if (ptr) { const k = W / innerWidth, x0 = ptr.x0 * k, y0 = ptr.y0 * k, x1 = ptr.x * k, y1 = ptr.y * k, l = hypot(x1 - x0, y1 - y0), th = clamp(18 - l * .06, 6, 18); c.lineCap = 'round'; for (const [g, f] of [[8, INK], [0, YEL]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = th + g; c.strokeStyle = f; c.stroke(); } c.beginPath(); c.arc(x0, y0, 11, 0, TAU); c.fillStyle = PAP; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); }
    /* 合図。その手を一度返せたら、もう出さない */
    const y2 = H - 74, pul = 1 + sin(T * 16) * .05, cue = (t, f, z = 44) => Tx(t, X, y2, z, f, { k: pul, rot: -.03 }), op = G.op, blue = '#7fe3ff';
    if (/tell|heave/.test(op) && (seen.heave || 0) < 2) cue('赤い！ゆるめて！', blue, 40); else if (op === 'wallet' && !(seen.wallet > 1)) { cue('右へはじいて、ねじこめ！', YEL, 30); const k = (T * 1.6) % 1; c.save(); c.translate(X - 60 + k * 120, y2 - 58); c.globalAlpha = min(1, (1 - k) * 3); c.beginPath(); c.moveTo(-34, -9); c.lineTo(6, -9); c.lineTo(6, -23); c.lineTo(36, 0); c.lineTo(6, 23); c.lineTo(6, 9); c.lineTo(-34, 9); c.closePath(); c.fillStyle = YEL; c.fill(); c.lineWidth = 5; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke(); c.restore(); } else if (op === 'fake' && !seen.fake && G.ot < RUN.rv.tell) cue('ニセモノ！ 引き続けて！', PAP, 30); else if (op === 'toilet' && !seen.toilet) cue('逃げた！ 何回も引け！', YEL, 32); else if (op === 'stagger' && (seen.crit || 0) < 2 && !G.gu) cue(G.ot > CR - .12 ? '今や！' : '輪が重なったら引く', YEL, G.ot > CR - .12 ? 56 : 30);
    else if (op === 'talk' && !RUN.i && G.pull < .3 && G.time > .2 && G.time < 9) { Tx('押したまま、下へ引っぱる', X, y2, 25); if (!ptr) { const k = (T * .8) % 1, yy = y2 - 120 + clamp(k * 1.6) * 66; c.globalAlpha = min(1, (1 - k) * 4); c.beginPath(); c.arc(X, yy, 17, 0, TAU); c.fillStyle = YEL; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.globalAlpha = 1; } }
    /* 会心の輪と、財布の残り時間 */
    const ring = (x, yy, r, w, f) => { c.beginPath(); c.arc(x, yy, r, 0, TAU); c.lineWidth = w + 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = w; c.strokeStyle = f; c.stroke(); };
    if (op === 'stagger' && !G.gu && G.ot < CR + .16) { const [x, yy] = scr(V(bill.bx, G.by, .1)), on = abs(G.ot - CR) < .15; ring(x, yy, 30, on ? 9 : 5, on ? YEL : PAP); ring(x, yy, 30 + max(0, CR - G.ot) * 170, 5, RED); }
    if (op === 'wallet') { const [x, yy] = scr(wal.position), k = clamp(1 - G.ot / G.od); c.lineCap = 'butt'; c.beginPath(); c.arc(x, yy, 44, 0, TAU); c.lineWidth = 14; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(x, yy, 44, -PI / 2, -PI / 2 + TAU * k); c.lineWidth = 8; c.strokeStyle = k < .35 ? RED : YEL; c.stroke(); }
    if (op === 'toilet') for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(X - 34 + i * 34, 146, 11, 0, TAU); c.fillStyle = i < G.pump ? YEL : PAP; c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); }
  }
  const L = []; for (const b of say) bubble(b, L);
  for (const p of words) { const k = back(p.t / .14) * (1 + p.t * .08), al = clamp((p.d - p.t) / .15); c.globalAlpha = al; Tx(p.text, p.x * W / 400 + (calm ? 0 : sin(p.t * 70) * 3 * exp(-p.t * 6)), p.y, p.z, p.f, { rot: p.rot, k, out: p.f === RED ? PAP : null }); c.globalAlpha = 1; }
  if (G.star && G.st === 'win' && G.starT === undefined) G.starT = T; if (!G.star) G.starT = undefined; if (G.star) { const k = (T - G.starT) / .7; if (k < 1) { const [x, y] = [(G.starP.x * .5 + .5) * W, (.5 - G.starP.y * .5) * H], r = sin(k * PI) * 34; c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + k, q = i % 2 ? r * .18 : r; c.lineTo(x + cos(a) * q, y + sin(a) * q); } c.closePath(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.fill(); } }
  if (G.flash > 0) { c.fillStyle = `rgba(255,255,255,${G.flash * (calm ? 0 : .6)})`; c.fillRect(0, 0, W, H); G.flash -= .12; }
  if (G.done && G.st !== 'card') { const w = G.st === 'win'; Tx(w ? '払えた！' : '払われた…', X, 150, 62, w ? YEL : '#7fe3ff', { rot: -.05, out: w ? RED : null }); }
}
function card() { // 相手の紹介。ふたが閉まって開くと、相手の大写しと名札
  const t = G.t, v = RUN.rv, k = t < .28 ? t / .28 : clamp((.52 - t) / .22), e = 1 - (1 - k) ** 3; c.save(); c.setTransform(S, 0, 0, S, 0, 0);
  if (G.sw) { const a = back((t - .5) / .2) * clamp((2.15 - t) / .12), b = back((t - .75) / .2) * clamp((2.15 - t) / .12), y = H * .76, s = (1 - clamp(a, 0, 1)) * W; c.save(); c.translate(-s, 0); c.beginPath(); c.moveTo(-20, y - 58); c.lineTo(W + 20, y - 96); c.lineTo(W + 20, y + 78); c.lineTo(-20, y + 106); c.closePath(); c.fillStyle = v.col; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.restore();
    if (a > .02) { Tx((RUN.i + 1) + '人目  ' + v.sub, 26, y - 54, 21, PAP, { k: a, rot: -.05, a: 'left' }); Tx(v.name, W / 2, y - 4, 66, YEL, { k: a, rot: -.05 }); } if (b > .02) Tx(v.trait, W / 2, y + 57, 34, PAP, { k: b, rot: -.05, out: RED }); }
  if (k > 0) { const s = (1 - e) * (W + 80); c.lineWidth = 8; c.strokeStyle = INK; for (const [f, d] of [[RED, -1], [YEL, 1]]) { c.beginPath(); c.moveTo(-60 + d * s, H * .58); c.lineTo(W + 60 + d * s, H * .42); c.lineTo(W + 60 + d * s, d < 0 ? -10 : H + 10); c.lineTo(-60 + d * s, d < 0 ? -10 : H + 10); c.closePath(); c.fillStyle = f; c.fill(); c.stroke(); } } c.restore();
}
function draw(dt) { me.pose(); yo.pose(); bo.pose(); billPose(); camera(dt); R.render(scene, cam); overlay(); if (G.st === 'card') card(); }
function tick(d) { const n = max(1, Math.ceil(d * 120)); for (let i = 0; i < n; i++) step(d / n); draw(d); }
setUp(); for (let i = 0; i < 120; i++) step(1 / 120);
let last = 0, slow = 0, nF = 0;
function loop(t) { requestAnimationFrame(loop); const d = min(.05, (t - last) / 1000 || .016); last = t; tick(d); /* 重い端末では解像度を下げる */ if (++nF > 30) { slow = slow * .95 + d * .05; if (slow > .027 && ratio > 1) { ratio = max(1, ratio - .25); slow = .016; size(); } } }
if (film) window.K = { settle: () => { for (let i = 0; i < 60; i++) camera(.1); draw(0); }, camera, scene, R, G, RUN, seen, flick, me, get yo() { return yo; }, bo, tick, step, want, draw, begin, setUp, go, cam, C, set: p => { keyP = p; }, ptr: p => { ptr = p; }, ac: () => { audio(); return ac; } }; else requestAnimationFrame(loop);
