/* 前の人が残した部屋：進行、カメラ、画面 */
import * as T from './three.js';
import { N, SEEDS, SPOTS, pack, unpack, toRoom, fromRoom, local, cloud, ON } from './kiroku.js';
import * as R from './room.js';
import { reads, facts, stranger, gx, cell, rot } from './hito.js';
const { SPOT, OBJ, COLORS } = R;
const $ = id => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, still ? Math.min(ms, 200) : ms));
const FULL = 80000, LOSS = 10000, yen = n => n.toLocaleString('ja-JP') + '円';
const rec = window.TG && TG.game('maenohito', { title: '前の人が残した部屋', order: 'low', auto: false, tags: ['前の人が残した部屋', 'とうがらしGAMES'] });

/* ---------- 案内：次にさわる物に名札をつける ---------- */
let tagList = [];
function setTags(l) { tagList = l; $('tags').innerHTML = l.map(t => `<button type="button" class="${t.k || ''}" tabindex="-1">${t.t}</button>`).join(''); [...$('tags').children].forEach((b, i) => { const f = l[i].f; if (f) b.onclick = f; else b.style.pointerEvents = 'none'; }); dirty = true; }
const tb = new T.Box3(), tp = new T.Vector3();
function tags() {
  cam.updateMatrixWorld(true); const put = [];
  tagList.forEach((t, i) => { const b = $('tags').children[i]; tb.setFromObject(t.g); tb.getCenter(tp); tp.y = t.under ? tb.min.y : tb.max.y; tp.project(cam); const w = b.offsetWidth / 2 + 6, x = Math.max(w, Math.min(W - w, (tp.x + 1) / 2 * W)), h = b.offsetHeight; let y = Math.max(topPad + h, (1 - tp.y) / 2 * Hh + (t.under ? h + 16 : -6));
    /* 名札どうしが重なったら、上か下へよける */
    for (const o of put) if (Math.abs(o.x - x) < o.w + w - 8 && Math.abs(o.y - y) < h + 8) y = t.under ? o.y + h + 10 : o.y - h - 10;
    put.push({ x, y, w }); b.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; });
}
/* いま何をすればいいか */
function guide() {
  const at = id => ({ g: things().find(t => t[0] === id)[1], f: () => !S.busy && touch(id) });
  if (!S.sawFreq && !S.heard) return { n: 1, t: 'テレビをさわって、大家さんの番組を映そう', l: [{ t: 'ここをさわる', k: 'go', ...at('tv') }] };
  if (!S.heard) return { n: 2, t: `ラジオをさわって、${(S.f.freq / 10).toFixed(1)} に合わせよう`, l: [{ t: 'ここをさわる', k: 'go', ...at('radio') }] };
  const l = SPOT.map((s, i) => i).filter(i => SPOT[i].c === S.f.color && !S.opened[i]);
  return { n: 3, t: l.length > 1 ? `鍵は、この${l.length}つのどれか。前の人の物を手がかりに、1つ選んで開けよう` : '残りは1つ。開けてみよう', l: [{ t: '前の人の物', k: 'hint under', under: true, ...at('left') }, { t: '前の人の記録', k: 'hint', ...at('slip') }, ...l.map(i => ({ t: SPOT[i].name, k: 'go', ...at(i) }))] };
}

/* ---------- 音 ---------- */
let ac = null, muted = false, hiss = null;
const au = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} return ac; };
function tone(f, d = .15, type = 'sine', v = .12, at = 0) { if (muted || !au()) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); }
const sfx = { tap: () => tone(520, .06, 'triangle', .08), open: () => { tone(150, .12, 'triangle', .2); tone(95, .2, 'sine', .22, .05); }, ng: () => { tone(220, .22, 'sawtooth', .05); tone(165, .38, 'sawtooth', .05, .18); }, win: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, .7, 'triangle', .11, i * .1)), put: () => { tone(190, .08, 'triangle', .18); }, stamp: () => { tone(90, .16, 'sine', .35); tone(300, .04, 'square', .05); }, door: () => { tone(320, .06, 'square', .04); tone(110, .5, 'triangle', .14, .08); } };
function noise(v) {
  if (muted) v = 0; if (!hiss && !v) return; if (!au()) return;
  if (!hiss) { const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(); s.buffer = b; s.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; hiss = ac.createGain(); hiss.gain.value = 0; s.connect(f).connect(hiss).connect(ac.destination); s.start(); }
  hiss.gain.setTargetAtTime(v * .05, ac.currentTime, .05);
}

/* ---------- 舞台 ---------- */
const cv = $('view'), ren = new T.WebGLRenderer({ canvas: cv, antialias: true });
ren.toneMapping = T.NeutralToneMapping; ren.toneMappingExposure = 1.12; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap;
const scene = new T.Scene(); scene.background = R.paint(16, 512, (x, w, h) => { const s = x.createLinearGradient(0, 0, 0, h * .62); s.addColorStop(0, '#f3b377'); s.addColorStop(1, '#e58a5f'); x.fillStyle = s; x.fillRect(0, 0, w, h); });
const cam = new T.PerspectiveCamera(20, 1, 1, 120);
scene.add(new T.HemisphereLight('#fff1dc', '#a08a78', 1.55));
const sun = new T.DirectionalLight('#ffd2a0', 3.7); sun.position.set(8, 6.6, 4.2); sun.target.position.set(-.5, 0, -.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 2.5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
Object.assign(sun.shadow.camera, { left: -5.4, right: 5.4, top: 5.4, bottom: -5.4, near: 1, far: 24 }); scene.add(sun, sun.target);
const shell = R.shell(); scene.add(shell);
const sp = R.spots(); sp.forEach(s => scene.add(s));
const tv = R.tv(), ra = R.radio(), dr = R.door(); scene.add(tv.g, ra.g, dr.g);
const key = R.key(); key.visible = false; scene.add(key);
let pil = null, slp = null, left = null, ghost = null;
/* 選んだ物の足もとの輪 */
const ring = new T.Mesh(new T.RingGeometry(.36, .42, 48), new T.MeshBasicMaterial({ color: '#d2301f', transparent: true, opacity: .9 })); ring.rotation.x = -Math.PI / 2; ring.visible = false; scene.add(ring);
const arrow = new T.Group(); { const m = new T.MeshBasicMaterial({ color: '#d2301f' }), a = new T.Mesh(new T.PlaneGeometry(.07, .5), m), b = new T.Mesh(new T.CircleGeometry(.17, 3), m); a.rotation.x = b.rotation.x = -Math.PI / 2; a.position.z = .72; b.rotation.z = -Math.PI / 2; b.position.z = 1.02; arrow.add(a, b); arrow.visible = false; scene.add(arrow); }

/* 置ける高さ：上から見た高さの表 */
const H = []; { scene.updateMatrixWorld(true); const rc = new T.Raycaster(), solid = [shell, ...sp, tv.g, ra.g]; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { rc.set(new T.Vector3(gx(i), 2.3, gx(j)), new T.Vector3(0, -1, 0)); const h = rc.intersectObjects(solid, true)[0]; H.push(h ? Math.max(0, h.point.y) : 0); } }
const high = (x, z) => H[x * N + z];
function makeLeft(o) { const g = R.obj(o.obj, o.pose); g.position.set(gx(o.x), high(o.x, o.z), gx(o.z)); g.rotation.y = rot(o.rot); return g; }

/* ---------- カメラ ---------- */
const HOME = { az: .7, el: .56, k: 1, x: -.15, y: .75, z: -.15 }, C = { ...HOME, az: .95, k: 1.25 }, G = { ...HOME };
let W = 1, Hh = 1, pad = 0, padG = 0, topPad = 60, dirty = true;
function size() { W = innerWidth; Hh = innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); ren.setSize(W, Hh, false); dirty = true; }
addEventListener('resize', size);
function camera() {
  /* 下の紙に隠れない範囲の真ん中に部屋を置く */
  const vh = Math.max(200, Hh - pad - topPad); cam.aspect = W / Hh; cam.fov = 20;
  const tan = Math.tan(cam.fov * Math.PI / 360), dW = 4.55 / (tan * W / Hh), dH = 3.8 / (tan * vh / Hh), d = Math.max(dW, dH) * C.k;
  cam.position.set(C.x + Math.sin(C.az) * Math.cos(C.el) * d, C.y + Math.sin(C.el) * d, C.z + Math.cos(C.az) * Math.cos(C.el) * d);
  cam.near = Math.max(.5, d - 14); cam.far = d + 14; cam.lookAt(C.x, C.y, C.z); cam.setViewOffset(W, Hh, 0, (pad - topPad) / 2, W, Hh); cam.updateProjectionMatrix();
}
const look = (x, y, z, k, az) => { G.x = x; G.y = y; G.z = z; G.k = k; if (az != null) G.az = az; };
const home = () => look(HOME.x, HOME.y, HOME.z, 1);

/* ---------- 動き ---------- */
const tw = new Set();
function tween(ms, fn) { return new Promise(res => { if (still) ms = Math.min(ms, 60); tw.add({ t: 0, ms, fn, res }); }); }
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, back = t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;
let last = 0, clock = 0;
function step(dt) {
  clock += dt; const f = still ? 1 : 1 - Math.exp(-dt * 6);
  for (const k in G) { const d = G[k] - C[k]; if (Math.abs(d) > 1e-4) { C[k] += d * f; dirty = true; } }
  if (Math.abs(padG - pad) > .3) { pad += (padG - pad) * f; dirty = true; } else pad = padG;
  for (const a of [...tw]) { a.t += dt * 1000; const p = Math.min(1, a.t / a.ms); a.fn(p); dirty = true; ren.shadowMap.needsUpdate = true; if (p >= 1) { tw.delete(a); a.res(); } }
  if (key.visible) { key.rotation.y += dt * 2; dirty = true; }
  if (S.open === 'tv' && !still) { tvDraw(); dirty = true; }
  if (dirty) { camera(); ren.render(scene, cam); tags(); dirty = false; }
}
ren.shadowMap.autoUpdate = false;
const shade = () => { ren.shadowMap.needsUpdate = true; dirty = true; };
function loop(t) { const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (!window.__stop) step(dt); requestAnimationFrame(loop); }

/* ---------- いまの部屋 ---------- */
const S = { mode: 'title', open: null, room: null };
function setRoom(o, own) {
  Object.assign(S, { room: o, own: !!own, f: facts(o), miss: 0, opened: {}, sawFreq: false, heard: false, ant: 90, dial: 760, open: null, sec: 0, sawPil: false, sawSlip: false, sawLeft: false });
  for (const g of [pil, slp, left, ghost]) if (g) scene.remove(g); ghost = null;
  pil = R.pillar(o.miss); slp = R.slip(o.react); left = makeLeft(o); scene.add(pil, slp, left);
  sp.forEach((g, i) => { g.rotation.set(0, SPOT[i].ry || 0, 0); g.position.set(...SPOT[i].at); g.scale.setScalar(1); }); dr.hinge.rotation.y = 0; key.visible = false; ring.visible = arrow.visible = false;
  tvDraw(); needle(); money(); shade();
}
function money() { $('yen').textContent = yen(FULL - S.miss * LOSS); }

/* ---------- テレビとラジオ ---------- */
const TVW = 320, TVH = 240, n0 = document.createElement('canvas'); n0.width = 160; n0.height = 120;
const clear = () => Math.max(0, 1 - Math.max(0, Math.abs(S.ant - S.f.ant) - 4) / 26);
function tvDraw() {
  const x = tv.cv.getContext('2d'), q = S.f ? clear() : 0;
  x.fillStyle = '#f3d9a4'; x.fillRect(0, 0, TVW, TVH); x.fillStyle = '#d98a63'; for (let i = 0; i < 8; i++) x.fillRect(i * 44, 0, 20, TVH);
  /* 大家さん */
  x.fillStyle = '#5a3a56'; x.beginPath(); for (const [a, b, r] of [[82, 84, 34], [120, 62, 36], [158, 84, 34], [76, 116, 26], [164, 116, 26]]) { x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); } x.fill();
  x.fillStyle = '#f1c59b'; x.beginPath(); x.ellipse(120, 112, 42, 47, 0, 0, 7); x.fill(); x.fillStyle = '#7f9a55'; x.beginPath(); x.ellipse(120, 236, 86, 78, 0, 0, 7); x.fill();
  x.strokeStyle = '#2c2030'; x.lineWidth = 4; x.beginPath(); x.arc(102, 108, 14, 0, 7); x.moveTo(152, 108); x.arc(138, 108, 14, 0, 7); x.moveTo(116, 108); x.lineTo(124, 108); x.moveTo(104, 138); x.quadraticCurveTo(120, 148, 136, 138); x.stroke();
  x.fillStyle = '#2c2030'; for (const a of [102, 138]) { x.beginPath(); x.arc(a, 109, 4, 0, 7); x.fill(); }
  x.save(); x.translate(214, 164); x.rotate(-.06); x.fillStyle = '#fffdf2'; x.fillRect(-88, -46, 180, 96); x.strokeStyle = '#3558a6'; x.lineWidth = 4; x.strokeRect(-88, -46, 180, 96); x.fillStyle = '#3558a6'; x.textAlign = 'center'; x.font = '700 20px "BIZ UDPMincho",serif'; x.fillText('大家さんラジオ', 2, -18); x.font = '700 52px "BIZ UDPMincho",serif'; x.fillText(S.f ? (S.f.freq / 10).toFixed(1) : '', 2, 34); x.restore();
  if (q < .98) { const y = n0.getContext('2d'), im = y.createImageData(160, 120); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 235; im.data[i] = v; im.data[i + 1] = v; im.data[i + 2] = v * .96 + 8; im.data[i + 3] = 255; } y.putImageData(im, 0, 0); x.globalAlpha = Math.min(1, 1.12 - q); x.drawImage(n0, 0, 0, TVW, TVH); x.globalAlpha = 1; }
  tv.tex.needsUpdate = true; tv.ant.rotation.y = (S.ant - 90) * Math.PI / 180;
}
function needle() { ra.needle.position.x = .035 + (S.dial - 760) / 140 * .15; ra.knob.rotation.y = S.dial / 20; }
const station = () => S.f.stations.find(s => Math.abs(s.f - S.dial) <= 3);
/* 目あてのことができたら、次へ進むボタンを出す */
function offer(on, t, f) { $('sB').hidden = !on; $('sB').disabled = false; $('sB').textContent = t; sheetAct = f; $('sheet').classList.toggle('done', !!on); }
const SAY = { landlord: () => `「大家さんラジオです。今回の鍵は、${COLORS[S.f.color]}ものの中です。大家はうそをつきません」`, uranai: s => `「星占いの時間です。今日のラッキーカラーは${COLORS[s.c].replace(/い$/, '').replace('黄色', '黄')}！」　…鍵の話はしていない。`, uranai2: s => `「お買い得です！ ${COLORS[s.c]}ものが、ぜんぶ半額！」　…安売りの宣伝だ。`, tenki: () => '「あすは晴れ。洗濯びよりでしょう」　…天気予報だ。' };

/* ---------- 下の紙 ---------- */
let sheetAct = null;
function sheet(o) {
  if (!o) { $('sheet').hidden = true; padG = $('foot').hidden ? 0 : $('foot').offsetHeight; dirty = true; return; }
  setTags([]); $('foot').hidden = true; $('sheet').hidden = false; $('sT').textContent = o.t; $('sC').textContent = o.tag || ''; $('sC').hidden = !o.tag; $('sC').dataset.c = o.tagc ?? ''; $('sP').textContent = o.p || '';
  $('sheet').classList.remove('done'); $('sR').hidden = !o.range; if (o.range) { const r = o.range, i = $('sI'); i.min = r.min; i.max = r.max; i.step = r.step || 1; i.value = r.v; $('sL').textContent = r.label; $('sO').textContent = r.out(r.v); i.oninput = () => { r.set(+i.value); $('sO').textContent = r.out(+i.value); dirty = true; }; }
  $('sN').hidden = !o.note; $('sN').textContent = o.note || ''; $('sB').hidden = !o.b; $('sB').textContent = o.b || ''; $('sB').disabled = !!o.off; sheetAct = o.f || null; $('sX').hidden = !!o.lock; $('sX').textContent = o.x || 'もどる';
  padG = $('sheet').offsetHeight; dirty = true;
}
function foot(t, n) { $('fN').textContent = n ? `${n}／3` : ''; $('fN').hidden = !n; setTags([]); $('sheet').hidden = true; $('foot').hidden = false; $('fT').textContent = t; padG = $('foot').offsetHeight; dirty = true; }
$('sB').onclick = () => { const f = sheetAct; f && f(); };
$('sX').onclick = () => { sfx.tap(); close(); };
function close() { S.open = null; noise(0); ring.visible = false; home(); const g = guide(); foot(g.t, g.n); setTags(g.l); }
function focus(g, k = .42, dy = .2, az) { const b = new T.Box3().setFromObject(g), c = b.getCenter(new T.Vector3()); look(c.x, c.y + dy * .3, c.z, k, az); return b; }
const mark = (g, r = 1) => { const p = g.position; ring.position.set(p.x, p.y + .015, p.z); ring.scale.setScalar(r); ring.visible = true; };

const TRUST = ['何も押していない。', '「謝」。そのまた前の人に、感謝して出ていったらしい。', '「恨」。そのまた前の人に、だまされたらしい。', '「？」。そのまた前の人の置き方が、わからなかったらしい。'];
function touch(id) {
  if (S.mode !== 'play') return; sfx.tap(); S.open = id; noise(0); ring.visible = false;
  if (typeof id === 'number') {
    const s = SPOT[id], g = sp[id]; focus(g, .4); mark(g, id === 3 ? 1.6 : 1);
    if (S.opened[id]) return sheet({ t: s.name, tag: COLORS[s.c], tagc: s.c, p: 'はずれの紙：' + s.ng });
    return sheet({ t: s.name, tag: COLORS[s.c], tagc: s.c, p: s.look, b: s.act, note: 'はずれると敷金から1万円', f: () => tryOpen(id) });
  }
  if (id === 'left') { S.sawLeft = true; focus(left, .5); const o = S.room, po = pose(o.obj, o.pose); return sheet({ t: OBJ[o.obj].name, p: `前の人が${po ? po + '、' : ''}置いていった。${OBJ[o.obj].dir ? '向きにも、わけがあるのかもしれない。' : 'この場所に、わけがあるのかもしれない。'}` }); }
  if (id === 'pillar') { S.sawPil = true; look(.56, 1.35, -2.9, .3, .35); return sheet({ t: '柱のきず', p: S.room.miss ? `「正」の字が、${S.room.miss}画。前の人は${S.room.miss}回はずしたらしい。` : 'きずはない。前の人は、一度もはずさずに出たらしい。' }); }
  if (id === 'slip') { S.sawSlip = true; look(1.28, 1.45, -2.9, .26, .3); return sheet({ t: '前の人の記録', p: `はずした回数は${S.room.miss}回。判子は${TRUST[S.room.react]}` }); }
  if (id === 'door') { look(1.9, 1.1, -2.9, .5, .4); return sheet({ t: '玄関', p: '鍵がかかっている。貼り紙がある。「出るときは、物をひとつだけ残すこと。書き置きは禁止。大家」' }); }
  if (id === 'tv') {
    look(-2.4, .85, -.55, .36, 1.12);
    const msg = () => { const q = clear(); if (q > .93 && !S.sawFreq) { S.sawFreq = true; tone(880, .2, 'triangle', .1); } offer(q > .93, 'ラジオを調べる', () => touch('radio')); $('sP').textContent = q > .93 ? `大家さんが映った。「大家さんラジオ ${(S.f.freq / 10).toFixed(1)}」と書いた札を持っている。` : q > .3 ? '誰かが映っている。もう少し。' : 'ザーッ。砂あらしだ。'; noise(1 - q); };
    sheet({ t: 'テレビ', p: '', range: { min: 0, max: 180, v: S.ant, label: '下のつまみを左右に動かして、アンテナを回す', out: v => '', set: v => { S.ant = v; tvDraw(); shade(); msg(); } } }); msg(); return;
  }
  if (id === 'radio') {
    look(-.3, .62, -.1, .3, .62);
    const msg = () => { const s = station(); if (s && s.t === 'landlord' && !S.heard) { S.heard = true; sfx.win(); } offer(S.heard && s && s.t === 'landlord', '鍵をさがす', close); $('sP').textContent = s ? SAY[s.t](s) : 'ザーッ…'; noise(s ? 0 : .8); };
    sheet({ t: 'ラジオ', p: '', range: { min: 760, max: 900, v: S.dial, label: S.sawFreq ? `つまみを動かして ${(S.f.freq / 10).toFixed(1)} に合わせる` : 'つまみを左右に動かして局をさがす', out: v => (v / 10).toFixed(1), set: v => { S.dial = v; needle(); msg(); } } }); msg();
  }
}
const pose = (o, p) => p === 0 ? '' : (o === 1 || o === 2) && p === 1 ? '立てて' : R.POSE[p];

/* ---------- 開ける ---------- */
async function shake(i) {
  const g = sp[i], y = g.position.y, r = g.rotation.y, id = SPOT[i].id;
  sfx.open();
  await tween(620, p => { const s = Math.sin(p * Math.PI); if (id === 'reizo') g.door && (g.door.scale.x = 1, g.rotation.y = r + Math.sin(p * 25) * .03 * (1 - p)); else if (id === 'denwa') g.lift.position.y = s * .3; else { g.position.y = y + s * .5; g.rotation.x = s * -.5; g.rotation.y = r + Math.sin(p * 20) * .1 * (1 - p); } });
  g.position.y = y; g.rotation.set(0, r, 0); if (g.lift) g.lift.position.y = 0;
}
async function tryOpen(i) {
  if (S.busy) return; S.busy = true; $('sB').disabled = true; await shake(i);
  if (i === S.room.ans) return found(i);
  S.miss++; S.opened[i] = 1; sfx.ng(); money(); $('dep').classList.remove('hit'); void $('dep').offsetWidth; $('dep').classList.add('hit');
  sheet({ t: 'はずれ', p: `大家さんの紙が入っていた。「${SPOT[i].ng}　敷金から1万円いただきます」`, x: 'ほかをさがす' }); S.busy = false;
}
async function found(i) {
  S.mode = 'found'; const s = SPOT[i], x = s.at[0] + (s.at[0] < -2 ? .5 : 0), z = s.at[2] + (s.at[2] < -2 ? .5 : 0), y0 = s.at[1];
  key.visible = true; ring.visible = false; look(x, y0 + .8, z, .4); sfx.win();
  tween(900, p => { const e = back(p); key.position.set(s.at[0] + (x - s.at[0]) * p, y0 + e * (s.h + .25), s.at[2] + (z - s.at[2]) * p); key.scale.setScalar(.4 + p * 1.1); });
  S.time = Math.round((Date.now() - S.t0) / 1000);
  sheet({ t: '鍵があった', p: `${s.name}の中に、${S.miss ? `${S.miss}回はずして、ようやく` : '一度もはずさずに'}見つけた。返ってくる敷金は ${yen(FULL - S.miss * LOSS)}。`, b: '玄関を開ける', lock: true, f: settle }); S.busy = false;
}

/* ---------- 前の人の答え合わせと判子 ---------- */
const plain = i => SPOT[i].name;
function verdict() {
  const o = S.room, w = reads(o), n = OBJ[o.obj].name; if (!w) return { k: 'odd', t: `前の人の${n}は、どこも指していなかったようです。鍵は${plain(o.ans)}でした。` };
  const p = w.how === 'near' ? `${plain(w.spot)}のそばにありました` : `${plain(w.spot)}のほうを向いていました`;
  return w.spot === o.ans ? { k: 'true', t: `前の人の${n}は、${p}。鍵も${plain(o.ans)}。本当のことを教えていました。` } : { k: 'lie', t: `前の人の${n}は、${p}。でも鍵は${plain(o.ans)}。だまされるところでした。`.replace('だまされるところでした', S.opened[w.spot] ? '見事にだまされました' : 'うそでした') };
}
async function settle() {
  S.mode = 'settle'; sheet({ t: '玄関', p: 'カチャリ。', lock: true }); look(1.7, 1, -2.4, .62, .5); sfx.door();
  tween(700, p => { const e = ease(p); key.position.lerp(new T.Vector3(2.2, 1.1, -2.6), e * .3); key.scale.setScalar(1.5 - e); }); await wait(700); key.visible = false;
  await tween(900, p => { dr.hinge.rotation.y = -ease(p) * 1.45; });
  const v = S.verdict = verdict(); sheet(null); setTags([]); $('foot').hidden = true; padG = 0; $('vT').textContent = v.t; $('settle').showModal ? $('settle').showModal() : 0;
}
document.querySelectorAll('#stamps button').forEach(b => b.onclick = async () => { if (S.mode !== 'settle') return; S.mode = 'stamped'; S.react = +b.dataset.r; b.classList.add('on'); sfx.stamp(); await wait(750); b.classList.remove('on'); $('settle').close(); hide(); });
$('settle').addEventListener('cancel', e => e.preventDefault());

/* ---------- 次の鍵がかくれる ---------- */
async function hide() {
  S.mode = 'hide'; home(); G.az = .7; let a; do a = Math.floor(Math.random() * SPOTS); while (a === S.room.ans);
  S.next = { obj: 0, x: 19, z: 20, rot: 2, pose: 0, ans: a, miss: S.miss, react: S.react, seed: Math.floor(Math.random() * SEEDS) };
  tween(700, p => { dr.hinge.rotation.y = -(1 - ease(p)) * 1.45; }); sheet({ t: '鍵がひとりでに動きだした', p: '次の人のために、かくれる場所を選んでいる。', lock: true });
  const s = SPOT[a], from = new T.Vector3(2.1, 1.1, -2.5), to = new T.Vector3(s.at[0], s.at[1] + s.h * .6, s.at[2]); key.visible = true; key.scale.setScalar(1.7);
  await tween(2300, p => { const e = ease(p); key.position.lerpVectors(from, to, e); key.position.y += Math.sin(e * Math.PI) * 1.7; key.scale.setScalar(p > .85 ? 1.7 * (1 - (p - .85) / .15) + .01 : 1.7); });
  key.visible = false; sfx.open(); tween(420, p => { sp[a].scale.setScalar(1 + Math.sin(p * Math.PI) * .18); }); mark(sp[a], a === 3 ? 1.6 : 1);
  sheet({ t: `次の鍵は、${s.name}の中`, tag: COLORS[s.c], tagc: s.c, p: `知っているのは、あなただけ。次の人がラジオで聞けるのは「${COLORS[s.c]}もの」までです。`, b: '残す物を選ぶ', lock: true, f: placing });
}

/* ---------- 物をひとつ残す ---------- */
let icons = null;
function makeIcons() {
  if (icons) return icons; const s = new T.Scene(), c = new T.PerspectiveCamera(24, 1, .1, 20); s.add(new T.HemisphereLight('#fff', '#b9a98a', 2.4)); const l = new T.DirectionalLight('#fff2dc', 2.2); l.position.set(2, 4, 3); s.add(l);
  const pr = ren.getPixelRatio(); ren.setPixelRatio(1); ren.setSize(144, 144, false); s.background = new T.Color('#fdfaf0');
  icons = OBJ.map((_, i) => { const g = R.obj(i); if (i === 1 || i === 2) g.rotation.y = 1.1; else g.rotation.y = .35; s.add(g); const b = new T.Box3().setFromObject(g), m = b.getCenter(new T.Vector3()), r = b.getSize(new T.Vector3()).length() / 2; c.position.set(m.x, m.y + r * 1.9, m.z + r * 4.6); c.lookAt(m); ren.render(s, c); const u = cv.toDataURL('image/png'); s.remove(g); return u; });
  ren.setPixelRatio(pr); size(); return icons;
}
function placing() {
  S.mode = 'place'; scene.remove(left); sheet(null); $('foot').hidden = true; const s = SPOT[S.next.ans];
  $('pK').textContent = `次の鍵：${s.name}（${COLORS[s.c]}もの）`; $('place').hidden = false;
  $('tray').innerHTML = makeIcons().map((u, i) => `<button type="button" data-o="${i}" aria-label="${OBJ[i].name}"><img src="${u}" alt=""></button>`).join('');
  $('tray').querySelectorAll('button').forEach(b => b.onclick = () => { S.next.obj = +b.dataset.o; sfx.tap(); redo(); });
  home(); G.az = .7; mark(sp[S.next.ans], S.next.ans === 3 ? 1.6 : 1); padG = $('place').offsetHeight; S.moved = false; redo();
}
function redo() {
  if (ghost) scene.remove(ghost); const o = S.next; ghost = makeLeft(o); scene.add(ghost); $('rot').value = o.rot; const ly = o.obj === 1 || o.obj === 2;
  $('tray').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === o.obj)); $('poses').querySelectorAll('button').forEach((b, i) => { b.setAttribute('aria-pressed', i === o.pose); if (i === 0) b.textContent = ly ? 'ねかせる' : '立てる'; if (i === 1) b.textContent = ly ? '立てる' : 'たおす'; });
  arrow.visible = OBJ[o.obj].dir && !(ly && o.pose === 1); aim(); $('turn').hidden = !OBJ[o.obj].dir;
  setTags([{ g: sp[o.ans], t: '次の鍵はここ', k: 'hint' }, ...(S.moved ? [] : [{ g: ghost, t: '指で動かせる', k: 'go' }])]); shade();
}
/* 向いているほうを、床の矢印で見せる */
function aim() { const o = S.next; arrow.position.set(gx(o.x), high(o.x, o.z) + .02, gx(o.z)); arrow.rotation.y = rot(o.rot); }
$('rot').oninput = e => { S.next.rot = +e.target.value; redo(); };
$('poses').querySelectorAll('button').forEach((b, i) => b.onclick = () => { S.next.pose = i; sfx.tap(); redo(); });
$('leave').onclick = async () => {
  if (S.mode !== 'place') return; S.mode = 'leave'; sfx.put(); $('place').hidden = true; ring.visible = arrow.visible = false; setTags([]); padG = 0; look(1.2, .9, -1.4, .7, .6);
  const code = S.code = pack(S.next), parent = S.parent;
  try { await local.add(code, parent); if (ON) await cloud.add(code, parent); } catch (e) {}
  if (rec) rec.finish(S.time); await tween(700, p => { dr.hinge.rotation.y = -ease(p) * 1.45; }); sfx.door(); await wait(700); finish();
};

/* ---------- 退去証明 ---------- */
let shot = null;
function finish() {
  S.mode = 'end'; home(); C.k = G.k; for (const k in G) C[k] = G[k]; pad = padG = 0; dr.hinge.rotation.y = 0; ren.shadowMap.needsUpdate = true; camera(); ren.render(scene, cam);
  /* シェアの絵：前の人の置き方が写った部屋（答えは写らない） */
  if (ghost) ghost.visible = false; scene.add(left); ren.shadowMap.needsUpdate = true; ren.render(scene, cam); shot = document.createElement('canvas'); const h = Math.min(Hh, W * 1.25), x = shot.getContext('2d'); shot.width = 640; shot.height = Math.round(640 * h / W); x.fillStyle = '#e58a5f'; x.fillRect(0, 0, shot.width, shot.height); x.drawImage(cv, 0, (Hh - h) / 2 / Hh * cv.height, cv.width, h / Hh * cv.height, 0, 0, shot.width, shot.height);
  scene.remove(left); if (ghost) ghost.visible = true; shade();
  $('eY').textContent = yen(FULL - S.miss * LOSS); $('eM').textContent = S.miss ? S.miss + '回' : 'なし'; $('eT').textContent = `${Math.floor(S.time / 60)}分${S.time % 60}秒`; $('eV').textContent = { true: '本当だった', lie: 'うそだった', odd: '意味不明' }[S.verdict.k]; const o = S.next, po = pose(o.obj, o.pose); $('eL').textContent = `${OBJ[o.obj].name}${po ? `（${po}）` : ''}`; $('eC').textContent = toRoom(S.code); $('toast').textContent = '';
  $('end').showModal();
}
$('end').addEventListener('cancel', e => e.preventDefault());
function brag() {
  const n = OBJ[S.room.obj].name, m = yen(FULL - S.miss * LOSS), k = S.verdict.k;
  return k === 'lie' && S.miss ? `前の人が残した${n}を信じたら、敷金が8万円から${m}になった。` : k === 'lie' ? `前の人が残した${n}は、うそだった。見抜いて敷金8万円を守った。` : k === 'true' ? (S.miss ? `前の人の${n}は本当のことを言っていたのに、疑って${S.miss}回はずした。敷金は${m}。` : `前の人が残した${n}が、鍵の場所を教えてくれた。いい人だった。`) : `前の人が${n}を置いていった。最後まで意味がわからなかった。敷金は${m}。`;
}
$('share').onclick = async () => { if (!rec) return; rec.opts.url = 'https://tgarashigames.com/' + (/(^|\.)tgarashigames\.com$/.test(location.hostname) ? 'maenohito/?r=' + toRoom(S.code) : '');  /* 試作のうちは、まだ無いページへ送らない */ const r = await rec.share(brag() , { canvas: shot, cut: 1, bg: '#e58a5f', head: '返ってきた敷金', big: yen(FULL - S.miss * LOSS), sub: '前の人は、' + $('eV').textContent, ng: S.miss > 3 }); $('toast').textContent = { copied: '文をコピーしました。Xに貼りつけてください', saved: '絵を保存しました。Xの投稿に添えられます', fail: 'シェアできませんでした' }[r] || ''; };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(toRoom(S.code)); $('toast').textContent = '部屋番号をコピーしました'; } catch (e) { $('toast').textContent = '番号を書きとめて、友だちに伝えてください'; } };
$('again').onclick = () => { $('end').close(); enter(); }; $('own').onclick = () => { $('end').close(); enter(S.code); }; $('toTitle').onclick = () => { $('end').close(); title(); };

/* ---------- 入る ---------- */
async function choose() {
  if (ON) { try { const l = (await cloud.latest()).filter(d => d.code !== local.mine); if (l.length) return l[Math.floor(Math.random() * l.length)].code; } catch (e) {} }
  /* 1人目は正直、2人目はうそつき。どちらもあることを、はじめの2回でわかってもらう */
  const n = local.plays; return pack(stranger(n === 0 ? 'honest' : n === 1 ? 'lie' : null, n < 2 ? 31 + n : Math.floor(Math.random() * 1e9)));
}
async function enter(code) {
  const c = code || await choose(); S.parent = toRoom(c); setRoom(unpack(c), !!code); $('place').hidden = true; $('title').hidden = true; $('hud').hidden = false; S.mode = 'intro'; S.busy = false; topPad = 60; G.az = HOME.az; home(); sfx.door();
  foot('前の人は、もういない。'); await wait(700); if (S.mode !== 'intro') return; focus(left, .5); ring.visible = false;
  sheet({ t: '鍵をさがして、部屋を出よう', p: `${OBJ[S.room.obj].name}は、前の人が残した物。鍵の場所を教えているか、だまそうとしているかの、どちらかだ。`, b: '鍵をさがす', lock: true, f: () => { S.mode = 'play'; S.t0 = Date.now(); if (rec) rec.start(); sfx.tap(); close(); } });
}
function title() { S.mode = 'title'; noise(0); setTags([]); $('hud').hidden = true; $('sheet').hidden = $('foot').hidden = $('place').hidden = true; $('title').hidden = false; topPad = innerWidth < 900 ? document.querySelector('#title h1').offsetHeight - 14 : 20; look(HOME.x, HOME.y, HOME.z, 1.04, .7); padG = innerWidth < 900 ? $('tBox').offsetHeight : 0; after(); }
async function after() {
  const m = local.mine, b = $('after'); b.hidden = true; if (!m) return; let l = []; try { l = await local.after(m); if (ON) l = await cloud.after(m); } catch (e) {} if (!l.length) return;
  const d = l[l.length - 1]; b.textContent = `あなたが残した部屋に、${l.length}人が入りました。${d.miss ? d.miss + '回はずして' : '一度もはずさずに'}、判子は「${['―', '謝', '恨', '？'][d.react]}」。`; b.hidden = false;
}
$('go').onclick = () => enter(); $('code').onsubmit = e => { e.preventDefault(); const c = fromRoom($('num').value); if (!c) { $('cE').textContent = 'その番号の部屋は見つかりません。8文字の番号を確かめてください'; return; } $('cE').textContent = ''; $('num').blur(); enter(c); };

/* ---------- きまり、ヒント、音 ---------- */
const HINT = () => !S.sawFreq && !S.heard ? 'テレビのアンテナを回してごらんなさい。わたしが映りますから。' : !S.heard ? `ラジオを ${(S.f.freq / 10).toFixed(1)} に合わせてごらんなさい。` : !S.sawSlip ? `${COLORS[S.f.color]}ものは3つ。あとは人を見ること。壁の「前の人の記録」に、どんな目にあった人か残っていますよ。` : `${COLORS[S.f.color]}ものは、${SPOT.filter(s => s.c === S.f.color).map(s => s.name).join('、')}。前の人の置き方を信じるか、疑うか。大家が言えるのはここまでです。`;
$('hint').onclick = () => { if (S.mode !== 'play') return; $('hT').textContent = HINT(); $('hintD').showModal(); }; $('rule').onclick = () => $('ruleD').showModal(); $('rule0').onclick = () => $('ruleD').showModal();
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$('snd').onclick = () => { muted = !muted; $('snd').setAttribute('aria-pressed', muted); $('snd').textContent = muted ? '音なし' : '音あり'; noise(0); };

/* ---------- 指 ---------- */
const rc = new T.Raycaster(), v2 = new T.Vector2(); let pd = null;
const ray = e => { v2.set(e.clientX / W * 2 - 1, 1 - e.clientY / Hh * 2); camera(); cam.updateMatrixWorld(true); rc.setFromCamera(v2, cam); };
const things = () => [...sp.map((g, i) => [i, g]), ['left', left], ['tv', tv.g], ['radio', ra.g], ['pillar', pil], ['slip', slp], ['door', dr.g]];
function pickAt(e) {
  ray(e); const l = things(); let best = null, bd = 1e9; for (const [id, g] of l) { const h = rc.intersectObject(g, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = id; } }
  if (best != null) return best;
  /* 小さい物は、近くをさわっても拾う */
  let nd = 30, nb = best; const p = new T.Vector3(); for (const [id, g] of l) { if (id === 'door' || id === 'pillar') continue; new T.Box3().setFromObject(g).getCenter(p); p.project(cam); const d = Math.hypot((p.x + 1) / 2 * W - e.clientX, (1 - p.y) / 2 * Hh - e.clientY); if (d < nd) { nd = d; nb = id; } } return nb;
}
function moveTo(e) { ray(e); const h = rc.intersectObjects([shell, ...sp, tv.g, ra.g], true).find(h => h.face && h.point.y > -.05 && Math.abs(h.point.x) < 2.95 && Math.abs(h.point.z) < 2.95); if (!h) return; const x = cell(h.point.x), z = cell(h.point.z); if (x === S.next.x && z === S.next.z) return; S.next.x = x; S.next.z = z; ghost.position.set(gx(x), high(x, z), gx(z)); aim(); if (!S.moved) { S.moved = true; redo(); } shade(); }
cv.addEventListener('pointerdown', e => { if (pd) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} pd = { id: e.pointerId, x: e.clientX, y: e.clientY, az: G.az, el: G.el, m: false }; pd.item = S.mode === 'place';  /* 物を置くあいだは、どこから引いても物が動く */ });
cv.addEventListener('pointermove', e => { if (!pd || e.pointerId !== pd.id) return; const dx = e.clientX - pd.x, dy = e.clientY - pd.y; if (!pd.m && Math.hypot(dx, dy) < 8) return; pd.m = true; if (pd.item) return moveTo(e); G.az = Math.max(.12, Math.min(1.45, pd.az - dx * .006)); G.el = Math.max(.3, Math.min(1.25, pd.el + dy * .005)); C.az = G.az; C.el = G.el; dirty = true; });
const up = e => { if (!pd || e.pointerId !== pd.id) return; const p = pd; pd = null; if (e.type === 'pointercancel') return; if (p.m) { if (p.item) sfx.put(); return; } if (S.mode === 'place') { moveTo(e); sfx.put(); return; } if (S.mode !== 'play' || S.busy) return; const id = pickAt(e); if (id != null) touch(id); else if (S.open != null) close(); };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
/* キーボード：Tabで調べる物を選ぶ */
$('keys').innerHTML = SPOT.map((s, i) => `<button type="button" data-k="${i}">${COLORS[s.c]}${s.name}</button>`).join('') + [['left', '前の人が残した物'], ['tv', 'テレビ'], ['radio', 'ラジオ'], ['pillar', '柱'], ['slip', '退去票'], ['door', '玄関']].map(([k, n]) => `<button type="button" data-k="${k}">${n}</button>`).join('');
$('keys').onclick = e => { const k = e.target.dataset.k; if (k && !S.busy) touch(/^\d/.test(k) ? +k : k); };
addEventListener('keydown', e => { if (S.mode !== 'place') return; const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || e.target === $('rot')) return; e.preventDefault(); S.next.x = Math.max(0, Math.min(N - 1, S.next.x + d[0])); S.next.z = Math.max(0, Math.min(N - 1, S.next.z + d[1])); redo(); });

/* ---------- はじまり ---------- */
size(); setRoom(stranger('honest', 31)); title();
window.__maeno = { S, step, touch, tryOpen, things, cam, G, C, enter, reads, unpack, stranger, H };
const q = new URLSearchParams(location.search).get('r'), qc = q && fromRoom(q); if (qc) { $('go').textContent = '前の人の部屋に入る'; $('go').onclick = () => enter(qc); $('tag').textContent = '知り合いが出ていった部屋です。残していった物は、親切か、いじわるか。'; }
requestAnimationFrame(loop); $('load').remove();
if (document.fonts) document.fonts.load('40px "Dela Gothic One"', '返ってきた敷金円前の人は、本当うそだった意味不明').catch(() => {});
if (document.fonts) document.fonts.load('700 30px "BIZ UDPMincho"', '退去票謝恨大家さんラジオ0123456789.').then(() => { setRoom(S.room); }).catch(() => {});
