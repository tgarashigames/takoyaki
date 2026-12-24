/* まっぷたつの部屋：進行・カメラ・音・画面の文字。
   通信はしない。相手とのつながりは「同じ合言葉のリンク」「同じ時刻」「ふたりの会話」の3つだけ。
   URLの # のうしろが  <合言葉>-a（左半分） / <合言葉>-b（右半分）  になる。 */
import { makeNazo, newSeed, sameLoop, catAt, BEAT_MS, DARUMA_KINDS } from './nazo.js';
import { T, W, H, BACK, buildRoom, FACE_NAMES, TAIL_NAMES } from './heya.js';

const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- どの部屋の、どちら側か ---------- */
let m = location.hash.match(/^#([a-z0-9]{3,12})-([ab])(-test|-ryo)?$/);
const invited = !!m && m[2] === 'b';
if (!m) { m = [0, newSeed(), 'a']; history.replaceState(null, '', '#' + m[1] + '-a'); }
addEventListener('hashchange', () => location.reload());
const seed = m[1], side = m[2], testing = m[3] === '-test', both = m[3] === '-ryo', s = side === 'a' ? -1 : 1;
const other = side === 'a' ? 'b' : 'a', LR = { a: '左', b: '右' };
const nazo = makeNazo(seed);
const page = location.href.split('#')[0];
const inviteUrl = page + '#' + seed + '-' + other;
document.body.classList.add(side);
$('side').textContent = LR[side] + '半分';
document.querySelector('meta[name=theme-color]').content = side === 'a' ? '#f2b91d' : '#4fb0dc';

/* ---------- 保存 ---------- */
const KEY = 'mapputatsu-' + seed + '-' + side;
let st = { chest: false, cat: false, daruma: false, code: false, open: false, sec: 0, lower: null, dial: [0, 0, 0, 0] };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
if (!st.lower) st.lower = nazo.daruma[other].map((k, i) => (k + 3 + i) % DARUMA_KINDS);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const ready = () => st.chest && st.cat && st.daruma;

/* ---------- 2台の時計合わせ：端末の時計が大きくずれているときだけ、サイトの応答の時刻に寄せる ---------- */
let skew = 0;
const now = () => Date.now() + skew;
(async () => {
  try {
    const t0 = Date.now(), r = await fetch(location.pathname, { method: 'HEAD', cache: 'no-store' }), t1 = Date.now();
    const d = Date.parse(r.headers.get('date')), age = +(r.headers.get('age') || 0) * 1000;
    if (!d || t1 - t0 > 3000) return;
    const est = d + age + 500 - (t0 + t1) / 2;
    if (Math.abs(est) > 1500) skew = est;
  } catch (e) {}
})();

/* ---------- 音 ---------- */
let ac = null, snd = true;
try { snd = localStorage.getItem('mapputatsu-snd') !== '0'; } catch (e) {}
function tone(f, t = .12, type = 'triangle', v = .16, at = 0, to = f) {
  if (!snd || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(to, n + t);
  g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + t); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + t);
}
const sfx = {
  tap: () => tone(420, .07, 'triangle', .12), pull: () => tone(170, .16, 'triangle', .22, 0, 240),
  no: () => { tone(190, .14, 'square', .06); tone(140, .2, 'square', .06, .13); },
  ok: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .28, 'triangle', .15, i * .09)),
  tick: () => tone(880, .08, 'sine', .14), go: () => tone(1320, .4, 'sine', .2),
  open: () => [262, 330, 392, 523, 659, 784].forEach((f, i) => tone(f, .7, 'triangle', .13, i * .12)),
};
addEventListener('pointerdown', () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch (e) {} }, { capture: true });
const sndLabel = () => { $('bSnd').textContent = snd ? '音あり' : '音なし'; $('bSnd').setAttribute('aria-pressed', snd); };
$('bSnd').onclick = () => { snd = !snd; try { localStorage.setItem('mapputatsu-snd', snd ? '1' : '0'); } catch (e) {} sndLabel(); };
sndLabel();

/* ---------- 3D ---------- */
await Promise.race([
  Promise.all([document.fonts.load('900 100px "Zen Maru Gothic"', nazo.kanji.join('') + nazo.drawers[side].join('')), document.fonts.load('700 40px "Zen Maru Gothic"', 'しっぽがふくらんだら顔は？目をつぶ'), document.fonts.load('400 50px "Dela Gothic One"', 'まっぷたつの部屋')]),
  new Promise(r => setTimeout(r, 4000)),
]).catch(() => {});

const gl = new T.WebGLRenderer({ canvas: $('gl'), antialias: true, preserveDrawingBuffer: false });
gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
gl.localClippingEnabled = true; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap;
const R = buildRoom(side, nazo);
const bgMine = new T.Color(side === 'a' ? 0xf2b91d : 0x4fb0dc), bgEnd = new T.Color(0x1f6562);
R.scene.background = bgMine.clone();
const cam = new T.PerspectiveCamera(32, 1, .1, 60);

/* 見る場所ごとの、中心と収めたい大きさ。中央の物（看板・猫）は切り口が見えるよう、少し外側から見る */
const VIEWS = {
  room: { c: [s * 1.2, 2.02, -.2], w: 3.3, h: 5.2, yaw: .3, pitch: .06 },
  sign: { c: [s * .3, 3.12, BACK + .2], w: 1.05, h: 2.1, yaw: .22, pitch: 0 },
  chest: { c: [s * 1.72, .78, BACK + .6], w: 1.75, h: 1.7, yaw: .06, pitch: .1 },
  shelf: { c: [s * 1.72, 2.2, BACK + .3], w: 1.75, h: 1.4, yaw: .06, pitch: .04 },
  lock: { c: [s * 1.72, 3.5, BACK + .1], w: 1.72, h: 1.2, yaw: .05, pitch: 0 },
  cat: { c: [s * .56, 1.32, .62], w: 1.5, h: 1.6, yaw: .42, pitch: .08 },
  door: { c: [s * .36, 1.05, BACK + .2], w: 1.0, h: 2.05, yaw: .1, pitch: 0 },
  end: { c: [0, 1.62, 0], w: .1, h: 4.5, yaw: 0, pitch: 0 },
};
let view = 'room', vw = 1, vh = 1;
const cur = {}, goal = {};
function aim() {
  const v = VIEWS[view], title = document.body.classList.contains('title'), end = view === 'end';
  const tan = Math.tan(cam.fov * Math.PI / 360), low = title ? .4 : end ? 0 : .17, top = title ? .02 : end ? 0 : .08, room = 1 - low - top;
  const dist = Math.max(v.h / 2 / tan / room, v.w / 2 / tan / (vw / vh));
  Object.assign(goal, { x: v.c[0], y: v.c[1], z: v.c[2], dist, yaw: -s * v.yaw, pitch: v.pitch, shift: end ? s : 0, lift: low - top });
}
function resize() {
  vw = innerWidth; vh = innerHeight; gl.setSize(vw, vh, false); cam.aspect = vw / vh; aim();
  if (cur.x === undefined || document.body.classList.contains('title')) Object.assign(cur, goal);
}
addEventListener('resize', resize);

function placeCam(dt) {
  const k = calm ? 1 : 1 - Math.exp(-dt * (view === 'end' ? 2.2 : 7));
  for (const q in goal) cur[q] += (goal[q] - cur[q]) * k;
  const cy = Math.cos(cur.pitch);
  cam.position.set(cur.x + Math.sin(cur.yaw) * cy * cur.dist, cur.y + Math.sin(cur.pitch) * cur.dist, cur.z + Math.cos(cur.yaw) * cy * cur.dist);
  cam.lookAt(cur.x, cur.y, cur.z); cam.updateProjectionMatrix();
  /* 最後は x=0 の切り口を画面のふちにぴったり重ねる。2台を並べると1枚の部屋になる */
  cam.projectionMatrix.elements[8] += cur.shift;
  cam.projectionMatrix.elements[9] -= cur.lift;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
}

/* ---------- ことば ---------- */
const say = t => { $('msg').textContent = t; };
let toastT = 0;
const toast = (t, ms = 1800) => { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), ms); };
const LINES = {
  room: () => st.code ? '扉の鍵が外れた。扉にさわって、ふたりで同時に引こう。'
    : ready() ? `看板が数字に変わった。相手の看板も変わったら、${LR.a}と${LR.b}を合わせて扉へ。`
    : `見えているのは${LR[side]}半分だけ。気になる物にさわって、何が見えるか相手に話そう。`,
  sign: () => ready() ? `数字が4つ、${LR[side]}半分だけ光っている。` : `漢字が2つ。${LR[side]}半分しか読めない。`,
  chest: () => st.chest ? 'このたんすは、もう解けている。' : '看板の漢字と同じ引き出しを、2つ開けよう。',
  shelf: () => st.daruma ? '下の3人は、相手の上の3人とおそろい。' : '下の青い3人を、相手の上の赤い3人と同じ顔・同じ並びにしよう。さわると顔が変わる。',
  lock: () => st.cat ? 'この錠前は、もう外れている。' : side === 'a' ? 'しっぽは相手にしか見えない。ふくらんだ瞬間を教えてもらい、その時の顔の向きを3回分、順に押そう。' : '目は相手にしか見えない。つぶった瞬間を教えてもらい、その時のしっぽの形を3回分、順に押そう。',
  cat: () => side === 'a' ? '猫の前半分。顔の向きがころころ変わる。ときどき目をつぶる。' : '猫のうしろ半分。しっぽの形がころころ変わる。ときどきふくらむ。',
  door: () => st.code ? 'せーの、で取っ手を引こう。相手の画面でも同じ合図が出ている。' : ready() ? '4つの数字を上から合わせよう。' : '4けたの錠がかかっている。数字はまだどこにもない。',
};
const line = () => say((LINES[view] || LINES.room)());

function go(v) {
  view = v; $('bBack').hidden = v === 'room' || v === 'end';
  const away = v !== 'room' && v !== 'cat' && v !== 'end';
  R.cat.visible = R.lamp.visible = R.pot.visible = !away;
  aim(); line();
}
$('bBack').onclick = () => { sfx.tap(); go('room'); };

/* ---------- ヒント：まだ解けていないものから順に、押すたびに1段くわしくなる ---------- */
const hintN = {};
const HINTS = {
  chest: ['看板の漢字は、へんとつくりの間で切れている。見えている方の形を、相手に言葉で伝えよう。', () => `あなたに見えているのは漢字の${LR[side]}側。同じ形の引き出しが4つずつあるので、相手に残りの形を聞けば1つにしぼれる。`],
  cat: ['猫は1匹。左の人が見ている顔と、右の人が見ているしっぽは、同じ時に動いている。', () => side === 'a' ? '相手が「ふくらんだ！」と言った時の顔の向きを覚えて、上の錠前の矢印を押す。3回で1周。どこから始めてもいい。' : '相手が「つぶった！」と言った時のしっぽの形を覚えて、上の錠前のボタンを押す。3回で1周。どこから始めてもいい。'],
  daruma: ['相手の部屋にも同じ棚がある。赤いだるまの顔を、眉、目、口の順に聞いてみよう。', '答えは相手の「上の段」と同じ3人。左から順にそろえると、ひとりでに鍵が外れる。'],
  code: ['相手の3つの謎も終わると、相手の看板も数字に変わる。まだなら手伝おう。', '左半分だけでは6と8、5と9が同じに見える。右半分だけでは5と6、8と9が同じに見える。ふたりの形を重ねよう。'],
  pull: ['「せーの」の合図は、ふたりの画面で同時に出る。声を合わせて、合図の瞬間に取っ手を押そう。'],
};
$('bHint').onclick = () => {
  sfx.tap();
  const here = { chest: 'chest', shelf: 'daruma', lock: 'cat', cat: 'cat' }[view];
  const key = here && !st[here] ? here : !st.chest ? 'chest' : !st.cat ? 'cat' : !st.daruma ? 'daruma' : !st.code ? 'code' : 'pull';
  const list = HINTS[key], h = list[Math.min(hintN[key] || 0, list.length - 1)];
  hintN[key] = (hintN[key] || 0) + 1; say(typeof h === 'function' ? h() : h);
};

/* ---------- 部屋の見た目を、いまの進み具合に合わせる ---------- */
function paint() {
  [st.chest, st.cat, st.daruma].forEach((on, i) => R.bulbs[i].material.color.set(on ? 0xffd83a : 0x1b4a47));
  R.drawSign(ready());
  R.wheels.forEach((w, i) => w.setDigit(st.dial[i]));
  R.lower.forEach((q, i) => q.setFace(st.lower[i]));
  if (st.cat) R.lamps.forEach(l => l.material.color.set(0xffb400));
  if (st.chest) nazo.kanji.forEach(c => (R.drawers[nazo.drawers[side].indexOf(c)].userData.to = .3));
  R.knob.material = R.knob.material.clone(); R.knob.material.color.set(st.code ? 0xffd83a : 0x8d7a52);
}
function solved(key, text) {
  st[key] = true; save(); sfx.ok(); paint(); toast(text, 2400);
  const all = ready() && key !== 'code';
  setTimeout(() => { if (view === 'end') return; go(all ? 'sign' : key === 'code' ? 'door' : 'room'); }, 1500);
}

/* ---------- さわる ---------- */
let picked = [], pressed = [], busy = 0;
const flash = (q, dz = -.03) => { q.position.z += dz; setTimeout(() => (q.position.z -= dz), 110); };
function act(name) {
  if (performance.now() < busy) return;
  const n = +name.slice(-1), base = name.replace(/\d$/, '');
  const home = { drawer: 'chest', upper: 'shelf', lower: 'shelf', key: 'lock', wheel: 'door', knob: 'door' }[base] || base;
  if (view !== home) { sfx.tap(); go(home); return; }

  if (base === 'drawer' && !st.chest) {
    const q = R.drawers[n]; if (picked.includes(n)) return;
    picked.push(n); q.userData.to = .3; sfx.pull();
    if (picked.length < 2) return;
    const ok = nazo.kanji.every(c => picked.some(i => nazo.drawers[side][i] === c));
    busy = performance.now() + 750;
    const list = picked; picked = [];
    setTimeout(() => {
      if (ok) solved('chest', 'たんすの奥で、かちっと鳴った');
      else { sfx.no(); list.forEach(i => (R.drawers[i].userData.to = .1)); say('中はからっぽ。引き出しがひとりでに閉まった。'); }
    }, 600);
  }
  if (base === 'lower' && !st.daruma) {
    st.lower[n] = (st.lower[n] + 1) % DARUMA_KINDS; R.lower[n].setFace(st.lower[n]); R.lower[n].userData.wob = 1; sfx.tap(); save();
    if (st.lower.every((k, i) => k === nazo.daruma[other][i])) { busy = performance.now() + 1000; solved('daruma', '下の3人が、そろってうなずいた'); }
  }
  if (base === 'upper') { R.upper[n].userData.wob = 1; sfx.tap(); }
  if (base === 'key' && !st.cat) {
    flash(R.keys[n]); sfx.tap(); pressed.push(n);
    R.lamps.forEach((l, i) => l.material.color.set(i < pressed.length ? 0xffb400 : 0xb9ab8d));
    say(pressed.map(k => (side === 'a' ? FACE_NAMES : TAIL_NAMES)[k]).join('、'));
    if (pressed.length < 3) return;
    const ok = sameLoop(pressed, side === 'a' ? nazo.cat.ansA : nazo.cat.ansB);
    pressed = []; busy = performance.now() + 700;
    setTimeout(() => {
      if (ok) solved('cat', '錠前が外れた。猫は知らん顔');
      else { sfx.no(); R.lamps.forEach(l => l.material.color.set(0xb9ab8d)); say('ちがうようだ。猫はずっと同じ動きをくり返している。もう一度。'); }
    }, 550);
  }
  if (base === 'wheel' && !st.code) {
    if (!ready()) { sfx.no(); say('かたくて回らない。先に、部屋の3つの電球をつけよう。'); return; }
    st.dial[n] = (st.dial[n] + 1) % 10; R.wheels[n].setDigit(st.dial[n]); sfx.tap(); save();
    clearTimeout(act.t);
    act.t = setTimeout(() => { if (st.dial.every((d, i) => d === nazo.digits[i])) solved('code', '扉の鍵が外れた'); }, 700);
  }
  if (base === 'knob') {
    if (!st.code) { sfx.no(); say(LINES.door()); return; }
    /* 合図の瞬間から前後に少しだけ余裕を持たせる（2台の時計の差と、指の遅れの分） */
    const t = now() % BEAT_MS, late = t < BEAT_MS / 2 ? t : t - BEAT_MS;
    if (late > -350 && late < 900) finish(); else { sfx.no(); toast('ずれた。「せーの！」の瞬間に'); }
  }
}

const ray = new T.Raycaster(), pt = new T.Vector2();
let down = null;
$('gl').addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
$('gl').addEventListener('pointerup', e => {
  if (!down || document.body.classList.contains('title') || view === 'end') return;
  if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 14) return;
  pt.set(e.clientX / vw * 2 - 1, 1 - e.clientY / vh * 2); ray.setFromCamera(pt, cam);
  const shown = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const hit = ray.intersectObjects(R.taps, false).find(h => h.point.x * s > -.001 && shown(h.object));
  if (hit) act(hit.object.userData.tap);
});

/* ---------- 終わり ---------- */
const rec = window.TG ? TG.game('mapputatsu', { title: 'まっぷたつの部屋', auto: false }) : null;
const mmss = x => Math.floor(x / 60) + '分' + String(Math.floor(x % 60)).padStart(2, '0') + '秒';
function finish(again) {
  st.open = true; save(); document.body.classList.add('end');
  if (!again) { sfx.open(); try { rec && rec.finish(Math.max(1, Math.round(st.sec))); } catch (e) {} }
  setTimeout(() => { go('end'); R.neko.cap.visible = false; R.lamp.visible = R.table.visible = false; R.sun.position.x = R.sun.target.position.x = 0; toast(`${LR[side]}のスマホです。相手のスマホと、ぴったりくっつけて`, 7000); }, again ? 0 : 1100);
  setTimeout(() => { $('fin').hidden = false; }, again ? 2500 : 9000);
  const half = side === 'a' ? '前半分' : 'うしろ半分', rest = side === 'a' ? 'うしろ半分' : '前半分';
  $('finCard').innerHTML = `<h2>ふたりで脱出できた</h2><p>${mmss(st.sec)}。2台を横に並べると、猫が画面をまたいで歩きます。</p>
    <div class="acts"><button class="go" id="fX">Xで話す</button><div class="acts two"><button class="sub" id="fHide">猫をながめる</button><button class="sub" id="fNew">反対側で遊ぶ</button></div></div>`;
  $('fX').onclick = () => {
    const text = `部屋も猫も、真っ二つに切れてた。\n猫の${half}は私が見てました。${rest}を見てた人と、${mmss(st.sec)}で脱出。\n#まっぷたつの部屋`;
    const url = 'https://x.com/intent/post?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent('https://tgarashigames.com/mapputatsu/');
    window.tgEvent && tgEvent('share', { game_id: 'mapputatsu', method: 'x' }); window.open(url, '_blank', 'noopener');
  };
  $('fHide').onclick = () => { $('fin').hidden = true; };
  $('fNew').onclick = () => { location.hash = newSeed() + '-' + other + (both ? '-ryo' : ''); };
}
$('gl').addEventListener('click', () => { if (view === 'end' && $('fin').hidden && st.shown) $('fin').hidden = false; st.shown = view === 'end'; });

/* ---------- はじめの画面 ---------- */
function intro() {
  const c = $('card'), resume = st.sec > 3;
  if (both) {
    c.innerHTML = `<h2>${LR[side]}半分（確認用）</h2><p>1人で両側を見られます。${LR[other]}半分も同時に動いているので、切りかえながら試してください。</p><div class="acts"><button class="go" id="iGo">部屋に入る</button></div>`;
  } else if (invited) {
    c.innerHTML = `<h2>あなたは右半分です</h2><p>左半分は、リンクをくれた人の画面にあります。電話か、となりで話しながら遊んでください。画面は見せないで。</p><div class="acts"><button class="go" id="iGo">${resume ? 'つづきから' : '部屋に入る'}</button></div>`;
  } else {
    c.innerHTML = `<h2>右半分は、だれに見せる？</h2><p>あなたに見えるのは左半分だけ。右半分は、リンクを受け取った人に見えます。話しながら、ふたりで扉を開けてください。</p>
      <div class="acts"><button class="go" id="iSend">右半分のリンクを送る</button><button class="sub" id="iGo">${resume ? 'つづきから' : '部屋に入る'}</button></div>`;
    $('iSend').onclick = async () => {
      const text = '部屋の右半分を見てほしい。ひとりだと出られない。';
      window.tgEvent && tgEvent('share', { game_id: 'mapputatsu', method: 'invite' });
      if (navigator.share) { try { await navigator.share({ text, url: inviteUrl }); return; } catch (e) { if (e.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(text + '\n' + inviteUrl); toast('リンクをコピーしました。相手に送ってください', 3000); }
      catch (e) { c.querySelector('p').textContent = 'このリンクを相手に送ってください： ' + inviteUrl; c.style.userSelect = c.style.webkitUserSelect = 'text'; }
    };
  }
  $('iGo').onclick = () => {
    document.body.classList.remove('title'); try { rec && rec.start(); } catch (e) {}
    if (st.open) finish(true); else go('room');
  };
}

/* ---------- 毎コマ ---------- */
let last = performance.now(), saved = 0, beat = -1;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(.1, (t - last) / 1000); last = t;
  const ms = now(), playing = !document.body.classList.contains('title');
  if (playing && !st.open) { st.sec += dt; if (t - saved > 5000) { saved = t; save(); } }
  placeCam(dt);

  if (view === 'end') {
    R.neko.root.position.y = .05; R.neko.root.position.z = .75; R.neko.walk(ms, calm);
    R.scene.background.lerp(bgEnd, Math.min(1, dt * 2));
  } else R.neko.pose(catAt(nazo, ms), ms, dt);
  R.door.rotation.y += ((st.open ? s * 1.9 : 0) - R.door.rotation.y) * Math.min(1, dt * 2.5);
  for (const d of R.drawers) d.position.z += (d.userData.to - d.position.z) * Math.min(1, dt * 14);
  for (const q of [...R.upper, ...R.lower]) { q.userData.wob = (q.userData.wob || 0) * Math.exp(-dt * 4); q.rotation.z = Math.sin(t / 45) * .28 * q.userData.wob; }

  if (view === 'door' && st.code && !st.open) {
    const u = ms % BEAT_MS, n = Math.ceil((BEAT_MS - u) / 1000), key = u < 900 ? 0 : n;
    if (key !== beat) {
      beat = key;
      if (key === 0) { say('せーの！'); sfx.go(); } else if (key <= 3) { say(['', '1', '2', '3'][key]); sfx.tick(); } else line();
    }
    R.knob.scale.setScalar(u < 900 ? 1.35 : 1);
  } else beat = -1;
  gl.render(R.scene, cam);
}

paint(); resize(); intro(); $('load').hidden = true;
requestAnimationFrame(frame);
if (testing) window.__mp = {
  st, nazo, get view() { return view; }, act,
  at(name) { const q = R.taps.find(o => o.userData.tap === name), v = q.getWorldPosition(new T.Vector3()); if (name === 'sign') v.x = s * .3; if (name === 'cat') v.set(s * .6, 1.1, .62); v.project(cam); return [(v.x + 1) / 2 * vw, (1 - v.y) / 2 * vh]; },
};
