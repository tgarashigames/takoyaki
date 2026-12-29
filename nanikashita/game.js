/* いま、なにかした？：進行・カメラ・音・文字。
   URLの # のうしろは  <部屋>-a（小島） / <部屋>-b（風呂場）。
   どちらの画面にも「相手のせいだ」とは書かない。気づくのは、話しているふたり。 */
import { makeLink } from './link.js';
import { T, makeSea, makeBath } from './sekai.js';

const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let m = location.hash.match(/^#([a-z0-9]{3,12})-([ab])(-test)?$/);
if (!m) m = [0, 'new', 'a', /-test$/.test(location.hash) ? '-test' : ''];
addEventListener('hashchange', () => location.reload());
const side = m[2], fresh = m[0] === 0, isle = side === 'a';
document.body.classList.add(side);

/* lamp 灯台 / light 電気 / shower シャワー / horn 霧笛 / duck アヒル / wind 巻き上げ / pull 鎖を引く / plug 栓が抜けた
   free 鍵の鎖をほどいた / key 鍵を拾った / ride アヒルに乗った / lift 持ち上げた / door 扉 / peek のぞきこみ / kp 灯台守の場所 */
const FIRST = { crank: 0, lamp: 0, light: 0, shower: 1, horn: 0, duck: 0, wind: 0, pull: 0, plug: 0, free: 0, key: 0, ride: 0, lift: 0, door: 0, peek: 0, poke: 0, quack: 0, kp: 'home' };
const link = makeLink(m[1], side, FIRST), S = link.S;

/* ---------- 音 ---------- */
let ac = null, snd = true, noise = null, hiss = null;
function tone(f, t = .12, type = 'triangle', v = .15, at = 0, to = f) {
  if (!snd || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(to, n + t); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + t); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + t);
}
const sfx = {
  tap: () => tone(420, .07), crank: () => tone(240, .1, 'square', .05), click: () => { tone(1500, .03, 'square', .07); tone(700, .05, 'square', .06, .04); }, no: () => tone(150, .18, 'square', .06),
  hornNear: () => { tone(98, 1.5, 'sawtooth', .16); tone(147, 1.5, 'sawtooth', .08); }, hornFar: () => { tone(98, 1.3, 'sine', .22); for (let i = 0; i < 7; i++) tone(300 + i * 60, .09, 'sine', .08, .2 + i * .13, 700); },
  quack: () => tone(640, .16, 'sawtooth', .09, 0, 380), splash: () => { tone(120, .5, 'triangle', .28, 0, 45); tone(900, .3, 'sine', .05, .05, 200); }, chain: () => { for (let i = 0; i < 4; i++) tone(900 + i * 170, .04, 'square', .035, i * .05); },
  drain: () => { tone(90, .3, 'triangle', .3, 0, 500); for (let i = 0; i < 16; i++) tone(170 + Math.random() * 130, .2, 'sine', .1, .4 + i * .27, 90); }, ok: () => [523, 659, 784].forEach((f, i) => tone(f, .3, 'triangle', .13, i * .09)), open: () => [262, 392, 523, 659, 784].forEach((f, i) => tone(f, .8, 'triangle', .12, i * .13)),
};
addEventListener('pointerdown', () => {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume();
    if (!noise) { const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noise = ac.createBufferSource(); noise.buffer = b; noise.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = isle ? 900 : 2600; f.Q.value = .5; hiss = ac.createGain(); hiss.gain.value = 0; noise.connect(f).connect(hiss).connect(ac.destination); noise.start(); }
  } catch (e) {}
}, { capture: true });
const sndLabel = () => { $('bSnd').textContent = snd ? $L`音あり` : $L`音なし`; $('bSnd').setAttribute('aria-pressed', snd); }; $('bSnd').onclick = () => { snd = !snd; sndLabel(); };

/* ---------- 3D ---------- */
const gl = new T.WebGLRenderer({ canvas: $('gl'), antialias: true }); gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap;
let W = isle ? makeSea() : makeBath(), moved = false;
const cam = new T.PerspectiveCamera(38, 1, .05, 120);
const VIEW = isle ? { main: { c: [0, 1.35, 0], w: 4.5, h: 6.6, up: .13 }, low: { c: [.1, -.35, .4], w: 6.4, h: 9.6, up: .17 }, bath: { c: [.42, 1.18, -.9], w: 1.5, h: 2.6, up: .05 } }
  : { main: { c: [.02, 1.45, -.1], w: 2.95, h: 3.5, up: .2 }, tub: { c: [0, .42, .55], w: 1.0, h: 1.0, up: 1.02 } };
let view = 'main', vw, vh; const cur = {}, goal = {};
function aim() {
  const v = VIEW[view], title = document.body.classList.contains('title'), low = title ? .3 : .15, room = 1 - low - .06, tan = Math.tan(cam.fov * Math.PI / 360);
  Object.assign(goal, { x: v.c[0], y: v.c[1], z: v.c[2], d: Math.max(v.h / 2 / tan / room, v.w / 2 / tan / (vw / vh)), up: v.up, lift: low - .06 });
}
function resize() { vw = innerWidth; vh = innerHeight; gl.setSize(vw, vh, false); cam.aspect = vw / vh; aim(); if (cur.x === undefined || document.body.classList.contains('title')) Object.assign(cur, goal); }
addEventListener('resize', resize);
function place(t, dt) {
  const k = calm ? 1 : 1 - Math.exp(-dt * 4); for (const q in goal) cur[q] += (goal[q] - cur[q]) * k;
  let y = cur.y; if (isle && !moved && S.lift) y = Math.max(y, W.duckObj.position.y + 1.5);
  cam.position.set(cur.x, y + Math.sin(cur.up) * cur.d, cur.z + Math.cos(cur.up) * cur.d); cam.lookAt(cur.x, y, cur.z);
  cam.updateProjectionMatrix(); cam.projectionMatrix.elements[9] -= cur.lift; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
}

/* ---------- ことば ---------- */
let oddT = 0;
const say = t => { $('msg').textContent = t; $('msg').classList.remove('odd'); };
/* 自分が何もしていないのに起きたこと。黄色い札で出す */
const odd = t => { $('msg').textContent = t; $('msg').classList.add('odd'); clearTimeout(oddT); oddT = setTimeout(() => $('msg').classList.remove('odd'), 5000); };
const pulse = (k = 'horn') => link.set(k, S[k] + 1);
const go = v => { view = v; $('bBack').hidden = v !== 'tub'; aim(); if (!isle) link.set('peek', v === 'tub' ? 1 : 0); };
$('bBack').onclick = () => { sfx.tap(); go('main'); };
let mine = 0;                       // 自分が最後に鎖を動かした時刻
let theirs = 0;                     // 相手が最後に鎖を動かした時刻
const both = () => { if (!S.plug && Math.abs(mine - theirs) < 6000 && mine && theirs) link.set('plug', 1); };

/* ---------- 小島でさわる ---------- */
const actSea = {
  crank() {
    link.set('kp', 'crank'); if (S.lamp) { sfx.tap(); say($L`灯台は、ちゃんと回っている。`); return; }
    sfx.crank(); W.isle.wheel.rotation.z -= .9; link.set('crank', S.crank + 1);
    if (S.crank >= 4) { link.set('lamp', 1); sfx.ok(); say($L`灯台がついた。これで、だれか気づいてくれるだろうか。`); } else say($L`ハンドルが重い。もう少し回せば、灯台がつきそうだ。`);
  },
  horn() {
    link.set('kp', 'horn'); if (S.shower) { sfx.no(); say($L`霧笛のらっぱに、雨水がたまっている。この雨がやまないと鳴らせない。`); return; }
    pulse('horn'); if (!S.duck) setTimeout(() => link.set('duck', 1), 500); say($L`ボォォォ。だれか、聞こえているか。`);
  },
  winch() {
    if (S.free) { say($L`鎖は巻き終わった。`); return; }
    link.set('kp', 'winch'); if (S.plug) { say($L`鎖の先は、海の底で何かにからまっている。`); return; }
    if (!S.duck) { sfx.no(); say($L`巻き上げ機は、さびついて動かない。大きなゆれでもあれば外れそうだが。`); return; }
    mine = performance.now(); pulse('wind'); say(S.wind < 3 ? $L`鎖を巻いた。先に、何かとても重い物がついている。` : $L`あと少しなのに、手を止めると戻ってしまう。だれかが一緒に引いてくれたら。`); both();
  },
  duck() { if (!S.plug) { sfx.quack(); pulse('quack'); say($L`巨大なアヒル。なぜ空から。`); return; } if (S.lift) return; if (!S.free) { say($L`海の底に、金色の大きな物が落ちている。先にあちらを調べよう。`); return; } link.set('ride', 1); link.set('kp', 'duck'); sfx.quack(); say($L`アヒルの背中によじ登った。見晴らしがいい。あとは、運を天にまかせよう。`); },
  key() { if (S.key) return; link.set('kp', 'key'); if (S.free) { say($L`大きな鍵だ。重くて、1人では運べない。`); return; } sfx.chain(); setTimeout(() => { link.set('free', 1); sfx.ok(); }, 700); say($L`家ほどもある鍵に、鎖がからまっていた。ほどいておいた。`); },
  sea() { say(S.plug ? $L`海がなくなった。` : S.shower ? $L`荒れた海。船は1そうも見えない。` : $L`海は静かだ。水が、少しぬるい。`); },
  floor() { say($L`海の底が白い。つるつるして、岩でも砂でもない。`); }, plug() { say($L`黒くて丸い、大きなゴムのかたまり。海の底の穴を、これがふさいでいたらしい。`); },
  isle() { say($L`小さな島だ。灯台と、霧笛と、巻き上げ機。船はない。`); },
};
/* ---------- 風呂場でさわる ---------- */
const seen = () => S.lamp || S.light;
const actBath = {
  cord() { if (!seen()) return dark(); sfx.click(); link.set('light', S.light ? 0 : 1); say(S.light ? $L`電気がついた。知らない風呂場だ。` : $L`電気を消した。`); },
  shower() { if (!seen()) return dark(); sfx.crank(); link.set('shower', S.shower ? 0 : 1); say(S.shower ? $L`シャワーを出した。` : $L`シャワーを止めた。急に静かになった。`); },
  shelf() { if (!seen()) return dark(); say(S.duck ? $L`棚に残っているのは、石けんと歯ブラシだけ。` : $L`高い棚に、アヒルがいる。手が届かない。下から強くゆらせば落ちそうだ。`); },
  chain() { if (!S.light) return dark(); if (S.plug) { say($L`鎖の先は、もう何にもつながっていない。`); return; } mine = performance.now(); sfx.chain(); W.tugT = tNow; pulse('pull'); say(S.pull < 3 ? $L`栓の鎖だ。引いても、びくともしない。` : $L`1人の力では抜けない。向こう側からも押し上げてくれたら。`); both(); },
  tub() { if (!S.light) return dark(); if (S.plug) { peek(); return; } sfx.splash(); pulse('poke'); say($L`湯に指を入れてみた。にごっていて、底は見えない。`); },
  isle() { if (!S.plug) return actBath.tub(); if (view !== 'tub') { peek(); return; } sfx.tap(); say(S.ride ? $L`小さな人が、アヒルの上で手をふっている。` : $L`小さな灯台。その足もとで、だれかがこちらを見上げている。`); },
  key() { if (view !== 'tub' && !S.key) { peek(); return; } if (S.key) return; if (!S.free) { sfx.no(); say($L`鍵だ。糸のように細い鎖がからまっていて、取れない。ちぎったら、だれかに怒られそうな気がする。`); return; } link.set('key', 1); sfx.ok(); say($L`鍵を拾った。`); setTimeout(() => go('main'), 1500); },
  duck() { if (!S.duck) return actBath.shelf(); if (S.lift) return; if (S.ride && (view === 'tub' || S.key)) { link.set('lift', 1); sfx.quack(); go('main'); say(S.key ? $L`アヒルを、そっと持ち上げた。背中に小さな人が乗っている。` : $L`アヒルを、そっと持ち上げた。鍵はまだ湯ぶねの中だ。`); return; } if (S.plug && view !== 'tub') { peek(); return; } sfx.quack(); pulse('quack'); say($L`アヒルをつついた。`); },
  door() { if (!seen()) return dark(); if (!S.key) { sfx.no(); say($L`扉には鍵がかかっている。鍵穴はあるのに、鍵がない。`); return; } if (!S.lift) { say($L`鍵は合う。でも、だれかを置いていく気がする。`); return; } link.set('door', 1); },
};
const dark = () => { sfx.no(); say(S.lamp ? $L`うす暗くて、手もとがよく見えない。先に部屋の明かりをつけたい。` : $L`まっくらで、何も見えない。シャワーの音だけがする。`); };
const peek = () => { go('tub'); say(S.key ? $L`小さな島が、湯ぶねの底に残っている。` : $L`湯ぶねの底に、島がある。灯台がある。……だれか、いる。`); };

/* ---------- 変化が届いたとき。remote は相手がやったこと ---------- */
let tNow = 0;
link.on((k, v, old, remote) => {
  if (remote !== 'past') {
  if (k === 'horn') { W.hornT = tNow; if (isle) W.isle.hornT = tNow; (isle ? sfx.hornNear : sfx.hornFar)(); }
  if (k === 'duck') { setTimeout(sfx.splash, 880); setTimeout(() => { if (isle) odd($L`空から、巨大なアヒルが落ちてきた。大ゆれで、巻き上げ機のさびが外れた。`); else odd($L`風呂場じゅうがゆれて、棚のアヒルが湯ぶねに落ちた。`); }, 1000); }
  if (k === 'plug') { sfx.drain(); W.tugT = tNow; if (isle) { odd($L`鎖の先で、何かが抜けた。……海が、減っていく。`); setTimeout(() => go('low'), 1500); setTimeout(() => say($L`海の底は白くてつるつるだった。金色の大きな物が落ちている。`), 6500); } else { odd($L`栓が抜けた！ 湯が減っていく。`); setTimeout(() => say($L`湯ぶねの底に、何かある。`), 5500); } }
  }
  if (remote === 'past') { if (k === 'plug') { W.water = 0; if (view === 'main' && isle) go('low'); } if (k === 'lift' && isle) toBath(); return; }
  if (!remote) return;
  if (isle) {
    if (k === 'light') { sfx.click(); odd(v ? $L`カチッと音がして、いきなり朝になった。` : $L`カチッと音がして、いきなり夜になった。`); }
    if (k === 'shower') odd(v ? $L`晴れていたのに、どしゃ降りになった。` : $L`雨が、蛇口をしめたようにぴたりとやんだ。`);
    if (k === 'poke') { W.pokeT = tNow; W.poked = false; setTimeout(sfx.splash, 220); odd($L`空から太い柱が下りてきて、海をかきまぜた。`); }
    if (k === 'quack') { W.quackT = tNow; sfx.quack(); odd($L`アヒルが、ひとりでにゆれた。`); }
    if (k === 'pull') { theirs = performance.now(); W.isle.jigT = tNow; sfx.chain(); if (tNow - (link.hinted || -9e9) > 2500) odd($L`鎖が、海の中から引っぱり返された。`); link.hinted = tNow; both(); }
    if (k === 'peek' && v && S.plug && !S.lift) odd($L`空のふちから、だれかがのぞいている。`);
    if (k === 'key') { W.handT = tNow; odd($L`巨大な手が下りてきて、鍵をつまんでいった。`); }
    if (k === 'lift') { odd($L`アヒルごと、空へ持ち上げられていく。`); setTimeout(() => $('flash').classList.add('on'), 2500); setTimeout(toBath, 3300); }
  } else {
    if (k === 'lamp') odd($L`湯ぶねの底で、何かが光って回りはじめた。まわりがぼんやり見える。`);
    if (k === 'horn' && S.duck) odd($L`湯ぶねの底から、低い音とあぶくがのぼってきた。`);
    if (k === 'wind') { theirs = performance.now(); W.tugT = tNow; sfx.chain(); if (tNow - (link.hinted || -9e9) > 2500) odd($L`さわっていないのに、栓の鎖がびくびく動いた。`); link.hinted = tNow; both(); }
    if (k === 'quack') { W.quackT = tNow; sfx.quack(); odd($L`アヒルが、ひとりでにゆれた。`); }
    if (k === 'free') odd($L`鍵にからまっていた鎖が、するするとほどけた。`); if (k === 'ride') odd($L`小さな人が、アヒルによじ登って手をふっている。`);
  }
});
link.on((k, v, old, how) => { if (k === 'door') { sfx.open(); setTimeout(end, 2200); } });

/* 小島の人が、風呂場の大きさを知る場面。アヒルの背中から見た風呂場に切りかわる */
function toBath() {
  if (moved) return; const day = W.day; moved = true; W = makeBath(); Object.assign(W, { rider: true, day, water: 0, duck: 1, rain: S.shower ? 1 : 0 }); view = 'bath'; aim(); Object.assign(cur, goal);
  $('flash').classList.remove('on'); say($L`ここは……風呂場だ。海だと思っていたのは、湯ぶねだった。`);
}
function end() {
  document.body.classList.add('end'); $('flash').classList.add('on'); setTimeout(() => $('flash').classList.remove('on'), 900);
  $('finCard').innerHTML = `<h2>${$L`ふたりで外へ出られた`}</h2><p>${$L`${isle ? $L`あなたの嵐は、だれかのシャワーでした。` : $L`あなたの湯ぶねは、だれかの海でした。`}次は、相手に部屋を作ってもらうと反対側になります。`}</p><div class="acts"><button class="go" id="fX">${$L`Xで話す`}</button><button class="sub" id="fNew">${$L`もう一度遊ぶ`}</button></div>`;
  $('fX').onclick = () => { const text = (isle ? $L`嵐の小島に閉じ込められてたら、空から巨大なアヒルが降ってきた。向こうは「何もしてない」と言っている。` : $L`風呂場に閉じ込められて、シャワーを止めただけ。なぜか電話の向こうがさわいでいる。`) + $L`\n#いまなにかした`; window.open('https://x.com/intent/post?text=' + encodeURIComponent(text), '_blank', 'noopener'); };
  $('fNew').onclick = () => { if (window.parent !== window) window.parent.postMessage({ nanikashitaNew: 1 }, '*'); else location.href = base; };
  setTimeout(() => { $('fin').hidden = false; }, 1200);
}

/* ---------- ヒント ---------- */
$('bHint').onclick = () => {
  sfx.tap(); const h = isle
    ? !S.lamp ? $L`まずは明かり。灯台の横にある、金色のハンドルを何度か回そう。` : S.shower ? $L`この雨では何もできない。やむのを待つ間、相手に「そっちはどんな様子？」と聞いてみよう。` : !S.duck ? $L`雨がやんだ。左の霧笛を鳴らしてみよう。`
      : !S.plug ? $L`手前の巻き上げ機を何度も回そう。1人では重い。相手のほうで、何か動いていないか聞いてみよう。` : !S.free ? $L`海の底に落ちている、金色の物を調べよう。` : !S.ride ? $L`この島を出るなら、乗り物がいる。アヒルなら人が乗れそうだ。` : $L`あとは相手しだい。アヒルに乗ったことを伝えよう。`
    : !seen() ? $L`何も見えない。相手に、明かりになる物がないか聞いてみよう。` : !S.light ? $L`光の中に、天井から下がったひもが見える。引いてみよう。` : S.shower ? $L`シャワーが出しっぱなしだ。左の赤い栓で止められる。` : !S.duck ? $L`扉の鍵は見当たらない。相手が大きな音を出せたら、何か変わるかもしれない。`
      : !S.plug ? $L`湯ぶねの底が気になる。手前の栓の鎖を引こう。相手と同じころに引くのがこつ。` : !S.key ? (S.free ? $L`湯ぶねをのぞいて、鍵を拾おう。` : $L`湯ぶねをのぞいて、鍵を調べよう。鎖は、下にいる人ならほどけそうだ。`) : !S.lift ? (S.ride ? $L`小さな人が乗ったアヒルを、持ち上げよう。` : $L`出る前に、湯ぶねの底の人に声をかけよう。何かに乗ってくれたら運べる。`) : $L`扉を開けよう。`;
  say(h);
};

/* ---------- さわる ---------- */
const ray = new T.Raycaster(), pt = new T.Vector2(); let down = null;
const act = name => { const f = (isle ? actSea : actBath)[name]; f && f(); };
$('gl').addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
$('gl').addEventListener('pointerup', e => {
  if (!down || moved || S.door || document.body.classList.contains('title') || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 14) return;
  const name = pick(e.clientX, e.clientY); if (name) act(name);
});
/* 指は太いので、背景に当たったときは、すぐまわりに押せる物がないかも見る */
const BACK = ['sea', 'floor', 'isle', 'tub', 'shelf', undefined, null];
function pick(x, y) {
  const c = pickAt(x, y); if (!BACK.includes(c)) return c;
  for (const d of [9, 18]) for (let i = 0; i < 8; i++) { const q = pickAt(x + Math.cos(i * Math.PI / 4) * d, y + Math.sin(i * Math.PI / 4) * d); if (!BACK.includes(q)) return q; }
  return c;
}
function pickAt(x, y) {
  pt.set(x / vw * 2 - 1, 1 - y / vh * 2); ray.setFromCamera(pt, cam);
  const shown = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const hit = ray.intersectObjects(W.scene.children, true).find(h => h.object.userData.tap && shown(h.object)); return hit && hit.object.userData.tap;
}

/* ---------- はじめ ---------- */
const inside = !link.nested, base = location.href.split('#')[0], tail = m[3] || '';
const place0 = isle ? $L`あなたは、嵐の小島にいる` : $L`あなたは、暗い部屋にいる`;
const lead = (isle ? $L`船はない。` : $L`水の音がする。`) + $L`もう1人は、まったく別の場所に閉じ込められている。電話をつないだまま、それぞれ脱出してください。`;
const card = (p, btn) => { $('card').innerHTML = `<h2>${place0}</h2><p>${p}</p><div class="acts">${btn}</div>`; };
const START = $L`<button class="go" id="iGo">目をさます</button>`;
const failed = e => card(e && e.message === 'full' ? $L`この部屋には、もう2人いる。新しい部屋を作って遊んでください。` : e && (e.message === 'none' || e.message === 'side') ? $L`この部屋は見つからなかった。リンクをもう一度送ってもらってください。` : $L`いまはつながらない。電波を確かめて、もう一度試してください。`, '<button class="go" id="iAgain">' + (e && e.message ? $L`新しい部屋を作る` : $L`もう一度`) + '</button>') || ($('iAgain').onclick = () => { location.href = base; });
function wake() { card(lead, START); $('iGo').onclick = start; }
if (!inside) wake();
else if (fresh) {          // 部屋を作る前
  card(lead, $L`<button class="go" id="iNew">もう1人を呼ぶ</button>`);
  $('iNew').onclick = async () => { $('iNew').disabled = true; $('iNew').textContent = $L`部屋を作っています…`; try { const id = await link.create(); location.hash = id + '-a' + tail; } catch (e) { failed(); } };
} else {
  card($L`つないでいます…`, '');
  link.onlost = () => say($L`電波がとぎれている。相手に届いていないかもしれない。`);
  let met = false;
  link.enter(() => { met = true; wake(); }).then(() => {
    if (met) return; const url = base + '#' + m[1] + '-b' + tail, text = $L`閉じ込められた。電話しながら、いっしょに脱出して。`;
    card($L`このリンクを、もう1人に送ってください。相手が開くと始まります。`, $L`<button class="go" id="iSend">リンクを送る</button>`);
    $('iSend').onclick = async () => {
      if (navigator.share) { try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(text + '\n' + url); $('iSend').textContent = $L`コピーしました`; } catch (e) { $('card').querySelector('p').textContent = $L`このリンクを送ってください： ` + url; $('card').style.userSelect = $('card').style.webkitUserSelect = 'text'; }
    };
  }).catch(failed);
}
function start() {
  document.body.classList.remove('title'); if (S.plug) view = isle ? 'low' : 'main'; aim();
  if (S.plug) W.water = 0; if (isle && S.lift) toBath(); if (S.door) end();
  if (!moved) say(isle ? $L`嵐の夜の、小さな島。気になる物にさわってみよう。` : S.light ? $L`知らない風呂場だ。気になる物にさわってみよう。` : S.lamp ? $L`湯ぶねが、ぼんやり光っている。` : $L`まっくらで、何も見えない。シャワーの音だけがする。`);
}
let last = performance.now();
function frame(t) {
  requestAnimationFrame(frame); const dt = Math.min(.1, (t - last) / 1000); last = t; tNow = t;
  W.tick(S, t, dt); place(t, dt); if (hiss) hiss.gain.value = snd ? W.rain * (isle && !moved ? .16 : .07) : 0;
  gl.render(W.scene, cam);
}
sndLabel(); resize(); $('load').hidden = true; requestAnimationFrame(frame);
if (m[3]) window.__n = { S, act, get view() { return view; }, get W() { return W; }, at(tap) { // その物が実際に押せる画面上の点を探す
    for (let y = 75; y < vh - 130; y += 6) for (let x = 6; x < vw; x += 6) if (pickAt(x, y) === tap) return [x, y];
    return null; } };
