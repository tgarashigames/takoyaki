/* 花火のあいだだけ：停電した射的屋。当てると花火が上がり、光っている一瞬だけ棚が見える。
   何を撃つかは、暗くなってから札がめくれてわかる。だから光っているうちに棚ごと覚える。
   落とした1つだけが別の景品に入れかわるので、覚えた棚を頭の中で書きかえながら撃ちつづける */
import * as A from './snd.js';
const $ = id => document.getElementById(id), cv = $('cv'), c = cv.getContext('2d'), lm = document.createElement('canvas'), l = lm.getContext('2d');
const rnd = (a, b) => a + Math.random()*(b - a), pick = a => a[Math.random()*a.length | 0], cl = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a)*k, TAU = 6.2832;
const SHAPE = {neko: ['ねこ', 1], usagi: ['うさぎ', 1.08], robo: ['ロボット', 1.05], car: ['くるま', .64], box: ['キャラメル', .86], ame: ['キャンディ', 1]}, COL = {aka: ['#ff5a3c', '赤い'], ao: ['#5aa0ff', '青い'], ki: ['#ffd23c', '黄色い']};
const ALL = Object.keys(SHAPE).flatMap(s => Object.keys(COL).map(k => s + '_' + k)), IM = {}; for (const k of ALL) { IM[k] = new Image(); IM[k].src = 'img/' + k + '.webp'; }
/* 記録は、打ち上げた花火の数。2026-12-30 に遊び方が変わったので、ランキングは新しい mg_shateki2 を使う（前の点数は mg_shateki に残してある） */
const L = $L, rec = TG.game('shateki', {title: L`射的`, board: 'shateki2', tags: TGL.tags('코르크사격', 'CorkShooting') || ['射的', 'とうがらしGAMES'], format: s => s == null ? '―' : L`${Math.round(s)}発`});
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, SND = 'shateki-mute'; try { if (localStorage.getItem(SND)) A.setMute(true); } catch (e) {}

/* ---------- 難しさ。n は当てた数 ---------- */
const STEPS = [
  {n: 0, rows: 2, per: 2, sp: 0, light: 1.3, time: 8}, {n: 3, rows: 2, per: 3, sp: 0, light: 1.3, time: 7}, {n: 7, rows: 2, per: 3, sp: .05, light: 1.25, time: 7}, {n: 12, rows: 3, per: 3, sp: .05, light: 1.25, time: 6.5},
  {n: 18, rows: 3, per: 3, sp: .085, light: 1.15, time: 6}, {n: 25, rows: 3, per: 4, sp: .07, light: 1.15, time: 6, tick: .5}, {n: 33, rows: 3, per: 4, sp: .1, light: 1.05, time: 5.5, tick: .3, flip: .3}, {n: 43, rows: 3, per: 4, sp: .13, light: .95, time: 5, tick: .1, flip: .4}, {n: 55, rows: 3, per: 4, sp: .16, light: .85, time: 5, tick: 0, flip: .5}];
const step = n => STEPS.filter(s => s.n <= n).pop();

/* ---------- 盤 ---------- */
let W = 390, H = 800, D = 2, Y0, Y1, rows = [], falls = [], fw = [], parts = [], corks = [], glows = [], shells = [];
let mode = 'ready', hits, life, streak, now, newbie, timer, light, lightMax, lightCol, darkT, bestDark, st, tAll = 0, gun = {x: 0, y: 0, k: 0}, shake = 0, cardK = 1, fin = null, dropT = 0, launched = [];
const rowY = i => Y0 + (Y1 - Y0)*(i + 1)/rows.length - 6, itemH = () => Math.min((Y1 - Y0)/Math.max(3, rows.length)*.74, W/4.2*1.35);
const size = k => { const [s] = k.split('_'), h = itemH()*SHAPE[s][1], im = IM[k]; return [im.naturalWidth ? h*im.naturalWidth/im.naturalHeight : h*.65, h]; };
const span = () => W*1.02 + (st.sp ? W*.16 : 0);
const px = (r, i) => { const S = span(); return (((i + .5)/r.it.length + r.off)%1 + 1)%1*S - (S - W)/2; };
const onShelf = () => rows.flatMap(r => r.it).filter(Boolean);
/* 棚に同じものは2つ置かない。はじめは形も色もばらばらに、進むと色ちがいを混ぜる */
function fresh() { const on = onShelf(), a = ALL.filter(k => !on.includes(k)); if (hits < 9) { const b = a.filter(k => !on.some(o => o.split('_')[0] === k.split('_')[0])); if (b.length) return pick(b); } return pick(a); }
function build() { const dirs = [1, -1, 1]; rows = Array.from({length: st.rows}, (_, i) => ({it: Array(st.per).fill(null), off: rnd(0, st.sp ? 1 : 0), d: dirs[i]*(Math.random() < .5 ? 1 : -1), s: rnd(.85, 1.2)})); for (const r of rows) for (let i = 0; i < r.it.length; i++) r.it[i] = fresh(); }
const visible = () => rows.flatMap(r => r.it.map((k, i) => ({k, x: px(r, i)}))).filter(o => o.x > W*.1 && o.x < W*.9).map(o => o.k);
const choose = (...no) => pick(visible().filter(k => !no.includes(k))) || pick(onShelf().filter(k => !no.includes(k)));

let warn = -9, sayT; function say(t, s = 2.2) { clearTimeout(sayT); $('say').textContent = t; $('say').classList.remove('off'); if (s) sayT = setTimeout(() => $('say').classList.add('off'), s*1000); }
const name = k => { const [s, q] = k.split('_'); return L`${L(COL[q][1])}${L(SHAPE[s][0])}`; };
function start() {
  hits = 0; life = 3; streak = 0; st = STEPS[0]; falls = []; glows = []; corks = []; shells = []; parts = []; fw = []; launched = []; fin = null; bestDark = 0; dropT = 0; build(); now = choose(); newbie = null; timer = st.time; light = 99; lightMax = 99; lightCol = '#ffd9a0'; darkT = 0; mode = 'first'; $('end').classList.remove('on'); $('box').className = 'first'; say(L`まずは「${name(now)}」ば撃ってみんね`, 0);
}
/* ---------- 撃つ ---------- */
cv.addEventListener('pointerdown', e => { e.preventDefault(); A.wake(); if (mode !== 'play' && mode !== 'first') return; const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (y < Y0 - 30 || y > Y1 + 24) return; if (corks.length) return; if (!now) { if (tAll - warn > 1) { warn = tAll; say(L`まだ見とって。暗くなったら撃つとよ`, 1.4); } return; } gun.x = x; gun.y = y; gun.k = 1; A.pon(); corks.push({x, y, t: 0}); });
cv.addEventListener('contextmenu', e => e.preventDefault());
function find(x, y) { let b = null, bd = 1e9; rows.forEach((r, ri) => r.it.forEach((k, i) => { if (!k) return; const X = px(r, i), [w, h] = size(k), dx = Math.abs(x - X), dy = Math.abs(y - (rowY(ri) - h/2)); if (dx < w/2 + 13 && dy < h/2 + 16 && dx + dy*.5 < bd) { bd = dx + dy*.5; b = {k, r, i, x: X, y: rowY(ri), h}; } })); return b; }
function impact(x, y) {
  const o = find(x, y); try { navigator.vibrate && navigator.vibrate(o && o.k === now ? 14 : [20, 30, 20]); } catch (e) {}
  if (o && o.k === now) return good(o, x);
  if (mode === 'first') { if (o) o.r.wob = {i: o.i, t: .5}; say(L`まずは「${name(now)}」ば撃ってみんね`, 0); return; }
  life--; streak = 0; shake = calm ? 0 : 9; A.wrong(); glows.push({x, y, t: 0, T: .6, r: W*.3, c: '#ffe0b8'});
  if (o) o.r.wob = {i: o.i, t: .5};
  if (life <= 0) return over(); say(o ? L`そりゃ「${name(o.k)}」ばい` : L(pick(['空振りばい', 'なんもなかとこばい', '夜風に当たったばい'])));
}
function good(o, x) {
  hits++; streak++; if (mode === 'play' && darkT > bestDark) bestDark = darkT;
  const col = COL[o.k.split('_')[1]][0]; falls.push({k: o.k, x: o.x, y: o.y, vx: (o.x < x ? -1 : 1)*rnd(40, 90), vy: -260, r: 0, vr: rnd(-7, 7), t: 0}); o.r.it[o.i] = null; o.r.it[o.i] = fresh();
  if (o.r.it[o.i] === o.k) o.r.it[o.i] = fresh();
  const up = step(hits), lv = up !== st, first = mode === 'first'; launched.push(o.k); A.hit(streak - 1); A.boom(lv ? 1.5 : .75 + Math.min(streak, 12)*.03);
  burst(o.k, rnd(W*.22, W*.78), rnd(H*.13, Y0*.72), lv ? 1.55 : .8 + Math.min(streak, 12)*.035);
  if (lv) { st = up; build(); if (life < 3) life++; say(L(hits === 3 ? '景品ば増やしたばい' : hits === 7 ? '棚が動きだしたばい' : hits === 12 ? '棚ば1段増やしたばい' : pick(['もっと速う回すばい', 'まだついてこれるね？', 'おいも見えとらんとよ']))); }
  else if (streak && streak%5 === 0) say(pick([L`${streak}連発！`, L`なんで見えとうと！？`, L`よう覚えとうねえ`, L`お客さん、猫やろ`]), 1.6); else $('say').classList.add('off');
  if (st.flip && !lv && Math.random() < st.flip) pick(rows).d *= -1;
  now = null; newbie = lv ? null : o.r.it[o.i]; cardK = 0; timer = st.time; darkT = 0; light = lightMax = (lv ? st.light + 1 : st.light) + (first ? .8 : 0); lightCol = col;
  if (first) { mode = 'play'; $('box').className = ''; rec.start(); setTimeout(() => { if (mode === 'play') { A.off(); say(L`ありゃ、停電ばい。花火が明るかうちに、棚ば覚えんね`, 3.4); } }, 500); }
}
function over() {
  mode = 'end'; A.lose(); $('box').className = 'over';
  /* 打ち上げた花火を、最後にもう一度まとめて上げる */
  fin = {q: launched.slice(-30), t: -.5, gap: cl(3.6/Math.max(1, launched.length), .12, .4)}; light = lightMax = 1.6; lightCol = '#ffd9a0';
  setTimeout(() => {
    const q = rec.finish(hits); $('e1').textContent = L`打ち上げた花火`; $('e2').innerHTML = `${hits}<small>${L`発`}</small>`; $('e3').textContent = q.isNew && !q.firstRecord ? L`自己ベスト！` : q.isNew ? '' : L`自己ベスト ${q.best}発`;
    $('e4').textContent = bestDark > 1.5 ? L`いちばん長くて、暗やみで${bestDark.toFixed(1)}秒覚えとった` : L(hits < 5 ? '夜は暗かけんね。もういっちょ' : hits < 15 ? 'よか花火やったばい' : hits < 30 ? 'お客さん、夜目がきくねえ' : 'あんた、花火師にならんね'); if (TG.ui.next) TG.ui.next(rec, $('end')); $('end').classList.add('on');
  }, 900);
}
$('share').onclick = () => rec.share(L`停電した射的屋で、花火を${hits}発打ち上げたばい。` + (bestDark > 1.5 ? '\n' + L`暗やみで${bestDark.toFixed(1)}秒、棚ば覚えとった。` : ''), {image: photo(launched)});
$('rank').onclick = () => TG.ui.ranking(rec);
/* 画面を離れて戻ったら、覚え直せるように、もう一度だけ光らせる */
document.addEventListener('visibilitychange', () => { if (!document.hidden && mode === 'play') { light = lightMax = st.light + .5; lightCol = '#ffd9a0'; now = null; cardK = 0; timer = st.time; dropT = 0; } });
$('go').onclick = () => { A.wake(); start(); };
const muteUI = () => { $('mute').classList.toggle('off', A.snd.mute); $('mute').setAttribute('aria-label', A.snd.mute ? L`音を出す` : L`音を消す`); };
$('mute').onclick = () => { A.wake(); A.setMute(!A.snd.mute); try { A.snd.mute ? localStorage.setItem(SND, 1) : localStorage.removeItem(SND); } catch (e) {} muteUI(); }; muteUI();

/* ---------- 花火。落とした景品の形にひらく ---------- */
const arc = (x, y, r, a, b, n) => Array.from({length: n}, (_, i) => { const t = mix(a, b, i/n); return [x + Math.cos(t)*r, y + Math.sin(t)*r]; });
const line = (...p) => p.slice(1).flatMap((q, i) => { const o = p[i], n = Math.max(2, Math.hypot(q[0] - o[0], q[1] - o[1])/.11 | 0); return Array.from({length: n}, (_, j) => [mix(o[0], q[0], j/n), mix(o[1], q[1], j/n)]); });
const FORM = {
  neko: [...arc(0, .1, .72, -.35, Math.PI + .35, 30), ...line([-.68, -.14], [-.62, -.85], [-.22, -.55], [.22, -.55], [.62, -.85], [.68, -.14]), [-.27, .05], [.27, .05], [0, .28], ...line([-.95, .2], [-.5, .25]), ...line([.95, .2], [.5, .25])],
  usagi: [...arc(0, .35, .55, 0, TAU, 28), ...line([-.4, -.05], [-.48, -.9], [-.18, -.95], [-.1, -.18]), ...line([.4, -.05], [.48, -.9], [.18, -.95], [.1, -.18]), [-.2, .28], [.2, .28], [0, .48]],
  robo: [...line([-.6, -.45], [.6, -.45], [.6, .5], [-.6, .5], [-.6, -.45]), ...line([0, -.45], [0, -.85]), [0, -.95], ...arc(-.25, -.08, .13, 0, TAU, 7), ...arc(.25, -.08, .13, 0, TAU, 7), ...line([-.3, .27], [.3, .27]), ...line([-.85, -.1], [-.85, .2]), ...line([.85, -.1], [.85, .2])],
  car: [...line([-.95, .3], [-.95, -.05], [-.55, -.1], [-.35, -.5], [.35, -.5], [.6, -.1], [.95, -.02], [.95, .3], [-.95, .3]), ...arc(-.5, .36, .2, 0, TAU, 10), ...arc(.5, .36, .2, 0, TAU, 10)],
  box: [...line([-.6, -.8], [.6, -.8], [.6, .8], [-.6, .8], [-.6, -.8]), ...line([-.28, -.28], [.28, -.28], [.28, .28], [-.28, .28], [-.28, -.28])],
  ame: [...Array.from({length: 40}, (_, i) => { const a = i*.36, r = .08 + i*.0145; return [Math.cos(a)*r, Math.sin(a)*r - .25]; }), ...line([0, .45], [0, 1])]};
function burst(k, x, y, s = 1, quiet) {
  const [f, q] = k.split('_'), col = COL[q][0], R = Math.min(W*.27, Y0*.42)*s; fw.push({x, y, t: 0, col, R});
  for (const p of FORM[f]) parts.push({x, y, tx: p[0]*R, ty: p[1]*R, t: 0, T: rnd(1.15, 1.6), c: '#fff4d6', c2: col, s: 2});
  const n = quiet ? 26 : 46; for (let i = 0; i < n; i++) { const a = i/n*TAU + rnd(-.04, .04), r = R*rnd(1.32, 1.5); parts.push({x, y, tx: Math.cos(a)*r, ty: Math.sin(a)*r, t: 0, T: rnd(.8, 1.3), c: col, c2: col, s: 1.6, tail: 1}); }
}
/* ---------- 結果の絵（1200×675） ---------- */
function shell(g, k, x, y, R) {
  const [f, q] = k.split('_'), col = COL[q][0]; g.globalCompositeOperation = 'lighter'; glow(g, x, y, R*1.9, col, .5); g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = Math.max(1.5, R*.03);
  for (let i = 0; i < 40; i++) { const a = i/40*TAU, r = R*(i%2 ? 1.5 : 1.36); g.beginPath(); g.moveTo(x + Math.cos(a)*r*.86, y + Math.sin(a)*r*.86); g.lineTo(x + Math.cos(a)*r, y + Math.sin(a)*r); g.stroke(); }
  g.fillStyle = '#fff4d6'; for (const p of FORM[f]) { g.beginPath(); g.arc(x + p[0]*R, y + p[1]*R, Math.max(1.4, R*.035), 0, TAU); g.fill(); } g.globalCompositeOperation = 'source-over';
}
function photo(list, W2 = 1200, H2 = 675) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = W2; cv.height = H2; const q = g.createLinearGradient(0, 0, 0, H2); q.addColorStop(0, '#05060f'); q.addColorStop(1, '#1b1d4a'); g.fillStyle = q; g.fillRect(0, 0, W2, H2);
  let s = 7; const rn = () => (s = (s*16807)%2147483647)/2147483647; for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(223,230,255,${.3 + rn()*.6})`; g.fillRect(rn()*W2, rn()*H2*.7, 2, 2); }
  /* 花火を、数に合わせた大きさのますに1つずつ */
  const sky = H2 - 215, a = list.slice(-60), n = Math.max(1, a.length), nx = Math.max(1, Math.ceil(Math.sqrt(n*W2/sky))), ny = Math.ceil(n/nx), w = W2/nx, h = sky/ny, R = Math.min(w, h)*.34;
  a.forEach((k, i) => { const row = i/nx | 0, inRow = Math.min(nx, n - row*nx); shell(g, k, (i%nx + .5)*W2/inRow + (rn() - .5)*w*.18, (row + .5)*h + (rn() - .5)*h*.12 + 8, R*(.85 + rn()*.3)); });
  /* 屋台 */
  const y = H2 - 205, m = 14, u = W2/m; for (let i = 0; i < m; i++) { g.fillStyle = i%2 ? '#e9d9b8' : '#b3261a'; g.beginPath(); g.moveTo(i*u, y); g.lineTo((i + 1)*u, y); g.lineTo((i + 1)*u, y + 22); g.arc((i + .5)*u, y + 22, u/2, 0, Math.PI); g.fill(); } g.fillStyle = '#2a1512'; g.fillRect(0, y - 9, W2, 11); g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#0b0708'; g.fillRect(0, y, W2, H2); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0b0708'; g.fillRect(0, y + 22 + u/2, W2, H2);
  const F = (t, x, yy, z, col, al = 'left') => { g.font = `${z}px "Dela Gothic One","Hiragino Sans","Noto Sans KR",sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = z*.24; g.strokeStyle = '#0b0708'; g.strokeText(t, x, yy, W2*.62); g.fillStyle = col; g.fillText(t, x, yy, W2*.62); };
  F(L`${list.length}発`, 40, H2 - 96, 80, '#ffd23c'); F(L`停電した射的屋で、打ち上げた花火`, 42, H2 - 30, 26, '#fff3da'); F('とうがらしGAMES', W2 - 40, H2 - 70, 30, '#fff3da', 'right'); F('tgarashigames.com/shateki/', W2 - 40, H2 - 26, 24, '#e9d9b8', 'right'); return cv;
}
/* ---------- 描く ---------- */
let sky, wood, stars = [];
function resize() {
  const r = $('box').getBoundingClientRect(); W = r.width; H = r.height; D = Math.min(2, devicePixelRatio || 1); cv.width = W*D; cv.height = H*D; lm.width = W/3 | 0; lm.height = H/3 | 0; Y0 = H*.31; Y1 = H*.8; gun.x = gun.x || W/2; gun.y = gun.y || H*.5;
  sky = c.createLinearGradient(0, 0, 0, Y0); sky.addColorStop(0, '#05060f'); sky.addColorStop(1, '#131538'); wood = c.createLinearGradient(0, Y0, 0, Y1); wood.addColorStop(0, '#6d3a2c'); wood.addColorStop(1, '#4a2a24'); stars = Array.from({length: 46}, () => [Math.random()*W, Math.random()*Y0, rnd(.4, 1.3), rnd(0, 6)]);
}
addEventListener('resize', resize);
const put = (k, x, y, h, rot = 0) => { const im = IM[k]; if (!im.naturalWidth) return; const w = h*im.naturalWidth/im.naturalHeight; if (rot) { c.save(); c.translate(x, y - h/2); c.rotate(rot); c.drawImage(im, -w/2, -h/2, w, h); c.restore(); } else c.drawImage(im, x - w/2, y - h, w, h); };
const glow = (g, x, y, r, col, a = 1) => { r = Math.max(0, r); const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.fillStyle = q; g.fillRect(x - r, y - r, r*2, r*2); g.globalAlpha = 1; };
function bright() { if (mode === 'first') return 1; if (light <= 0) return 0; const k = light/lightMax; return cl(k*2.6, 0, 1)**1.4; }
function draw() {
  c.setTransform(D, 0, 0, D, 0, 0); if (shake > .3 && !calm) c.translate(rnd(-shake, shake)*.6, rnd(-shake, shake)*.6);
  const B = bright(), rh = (Y1 - Y0)/rows.length;
  /* 棚と景品 */
  c.fillStyle = wood; c.fillRect(0, Y0, W, H - Y0); c.fillStyle = 'rgba(0,0,0,.16)'; for (let x = 0; x < W; x += 26) c.fillRect(x, Y0, 2, Y1 - Y0);
  rows.forEach((r, i) => { const y = rowY(i); const g = c.createLinearGradient(0, y - rh*.8, 0, y); g.addColorStop(0, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, y - rh + 14, W, rh*.7);
    c.fillStyle = '#d23a26'; c.fillRect(0, y - 1, W, 13); c.fillStyle = '#8e2114'; c.fillRect(0, y + 9, W, 4);
    r.it.forEach((k, j) => { if (!k) return; const x = px(r, j), [w, h] = size(k), a = r.wob && r.wob.i === j ? Math.sin(tAll*40)*r.wob.t*.35 : 0; c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x, y, w*.5, 4, 0, 0, TAU); c.fill(); put(k, x, y + 1, h, a); }); });
  for (const f of falls) put(f.k, f.x, f.y, size(f.k)[1], f.r);
  /* 光の地図をかけ算して、光の当たるところだけ見せる */
  const lw = lm.width, k = lw/W; l.globalCompositeOperation = 'source-over'; l.fillStyle = '#010104'; l.fillRect(0, 0, lw, lm.height); l.globalCompositeOperation = 'lighter';
  if (B > 0) { l.globalAlpha = B; l.fillStyle = mode === 'first' ? '#ffe9c8' : '#c8bdb0'; l.fillRect(0, 0, lw, lm.height); l.globalAlpha = B*.34; l.fillStyle = lightCol; l.fillRect(0, 0, lw, lm.height); l.globalAlpha = 1; }
  for (const g of glows) glow(l, g.x*k, g.y*k, g.r*k, g.c, (1 - g.t/g.T)**.7);
  c.globalCompositeOperation = 'multiply'; c.imageSmoothingEnabled = true; c.drawImage(lm, 0, Y0*k, lw, lm.height - Y0*k, -12, Y0, W + 24, H - Y0); c.globalCompositeOperation = 'source-over';
  /* 棚のふちの目もり。暗くても少しだけ見えて、棚の動きを追う手がかりになる */
  const tk = st.tick ?? 1; if (tk > 0 || B > 0) rows.forEach((r, i) => { const y = rowY(i) + 5, n = st.per*3, S = span(); c.fillStyle = `rgba(255,190,130,${.34*tk + .3*B})`; for (let j = 0; j < n; j++) { const x = ((j/n + r.off)%1 + 1)%1*S - (S - W)/2; c.fillRect(x - 1.5, y - 2, 3, 5); } });
  c.fillStyle = `rgba(210,70,45,.28)`; rows.forEach((r, i) => c.fillRect(0, rowY(i) + 11, W, 1.5));
  /* 夜空と花火 */
  c.fillStyle = sky; c.fillRect(-12, -12, W + 24, Y0 + 12); for (const s of stars) { c.globalAlpha = .4 + .3*Math.sin(tAll*1.5 + s[3]); c.fillStyle = '#dfe6ff'; c.fillRect(s[0], s[1], s[2], s[2]); } c.globalAlpha = 1;
  c.globalCompositeOperation = 'lighter'; for (const f of fw) { glow(c, f.x, f.y, f.R*(1.5 + f.t*2), f.col, cl(.75 - f.t*1.1, 0, 1)); if (f.t < .1 && !fin) glow(c, f.x, f.y, f.R*.8, '#fff', 1 - f.t*10); }
  c.lineCap = 'round'; for (const p of parts) { const u = p.t/p.T, e = 1 - (1 - Math.min(1, p.t*2.1))**4, gy = 26*p.t*p.t, x = p.x + p.tx*e, y = p.y + p.ty*e + gy; c.globalAlpha = cl((1 - u)*1.6, 0, 1)*(u > .6 ? rnd(.5, 1) : 1); c.fillStyle = c.strokeStyle = u < .3 ? p.c : p.c2;
    if (p.tail) { const e2 = 1 - (1 - Math.min(1, Math.max(0, p.t - .06)*2.1))**4; c.lineWidth = p.s; c.beginPath(); c.moveTo(p.x + p.tx*e2, p.y + p.ty*e2 + gy*.8); c.lineTo(x, y); c.stroke(); } else { c.beginPath(); c.arc(x, y, p.s, 0, TAU); c.fill(); } } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  /* 屋根ののれん */
  const n = 8, nw = W/n; for (let i = 0; i < n; i++) { c.fillStyle = i%2 ? '#e9d9b8' : '#b3261a'; c.beginPath(); c.moveTo(i*nw - (i ? 0 : 12), Y0 - 14); c.lineTo((i + 1)*nw + (i === n - 1 ? 12 : 0), Y0 - 14); c.lineTo((i + 1)*nw, Y0 + 5); c.arc((i + .5)*nw, Y0 + 5, nw/2, 0, Math.PI); c.fill(); } c.fillStyle = `rgba(4,4,14,${.62*(1 - B)})`; c.fillRect(-12, Y0 - 15, W + 24, 21 + nw/2 | 0); c.fillStyle = '#2a1512'; c.fillRect(-12, Y0 - 20, W + 24, 8);
  if (mode === 'first') { const o = rows.flatMap((r, i) => r.it.map((q, j) => ({q, x: px(r, j), y: rowY(i)}))).find(o => o.q === now); if (o) { const h = size(now)[1]; c.strokeStyle = '#fff'; c.lineWidth = 3.5; c.beginPath(); c.arc(o.x, o.y - h/2, h*.62 + Math.sin(tAll*6)*4, 0, TAU); c.stroke(); } }
  /* コルクと銃 */
  gun.k = Math.max(0, gun.k - .08); const gx = W*.17, gy = H + 26, a = cl(Math.atan2(gun.x - gx, gy - gun.y), -.5, 1.1); c.save(); c.translate(gx, gy); c.rotate(a); c.translate(0, gun.k*14); let g = c.createLinearGradient(-9, 0, 9, 0); g.addColorStop(0, '#15161c'); g.addColorStop(.4, '#7d8492'); g.addColorStop(1, '#15161c'); c.fillStyle = g; c.fillRect(-7, -H*.2 + 6, 14, H*.2); c.fillStyle = '#d9a83c'; c.fillRect(-8, -H*.2 + 11, 16, 3); g = c.createLinearGradient(-13, 0, 13, 0); g.addColorStop(0, '#43200f'); g.addColorStop(.4, '#a8663a'); g.addColorStop(1, '#3c1f10'); c.fillStyle = g; c.fillRect(-12, -H*.2 + 40, 24, H*.2); c.restore();
  for (const q of corks) { const u = q.t/.07, sx = gx + Math.sin(a)*H*.2, sy = gy - Math.cos(a)*H*.2, x = mix(sx, q.x, u), y = mix(sy, q.y, u), r = mix(12, 6, u); c.fillStyle = '#e0b678'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  /* 下：いま撃つもの、次、線香花火、残りのコルク */
  if (mode === 'play' || mode === 'first') {
    const cy = Y1 + 14, ch = Math.min(H - Y1 - 24, 128), cw = ch*.9, x0 = W/2 - cw/2, e = 1 - (1 - cardK)**3, sx = now ? Math.abs(Math.cos((1 - e)*Math.PI)) : 1, face = now && e > .5;
    c.save(); c.translate(W/2, 0); c.scale(Math.max(.04, sx), 1); c.translate(-W/2, 0); c.shadowColor = '#000a'; c.shadowBlur = 10; c.fillStyle = face ? '#f7ecd3' : '#a3240f'; c.beginPath(); c.roundRect(x0, cy, cw, ch, 10); c.fill(); c.shadowBlur = 0; c.lineWidth = 4; c.strokeStyle = face ? '#d9381e' : '#f1e4c6'; c.stroke();
    if (face) { put(now, W/2, cy + ch*.94, fit(now, cw*.84, ch*.74)); label(L`これ撃て`, W/2, cy + 14, '#8e2114', 15); } else { label('？', W/2, cy + ch*.45, '#f1e4c6', ch*.42); label(L`棚ば覚えろ`, W/2, cy + ch*.84, '#f1e4c6', 14); } c.restore();
    /* 線香花火：玉が落ちる前に撃つ */
    const fx = W - 38, fy = cy - 2, len = ch*.62, u = cl(timer/st.time, 0, 1); if (mode === 'play') { const by = fy + len*mix(1, .45, 1 - u) + dropT*dropT*600; c.strokeStyle = '#b98a5a'; c.lineWidth = 2; c.beginPath(); c.moveTo(fx + 6, fy - 8); c.quadraticCurveTo(fx + 3, fy + 10, fx, by); c.stroke(); c.globalCompositeOperation = 'lighter'; glow(c, fx, by, 26 + 8*Math.sin(tAll*9), '#ff8a30', .7); const m = u < .3 ? 5 : 13; c.lineWidth = 1.2; c.strokeStyle = '#ffdf9a'; for (let i = 0; i < m; i++) { const q = rnd(0, TAU), r1 = rnd(6, 12), r2 = r1 + rnd(4, u < .3 ? 8 : 18); c.beginPath(); c.moveTo(fx + Math.cos(q)*r1, by + Math.sin(q)*r1); c.lineTo(fx + Math.cos(q)*r2, by + Math.sin(q)*r2); c.stroke(); } c.globalCompositeOperation = 'source-over'; c.fillStyle = u < .3 && Math.sin(tAll*22) > 0 ? '#fff' : '#ff9a3c'; c.beginPath(); c.arc(fx + (u < .3 ? rnd(-1.5, 1.5) : 0), by, 5.5, 0, TAU); c.fill(); }
    for (let i = 0; i < 3; i++) { const x = W - 74 + i*22, y = H - 30; c.globalAlpha = i < life ? 1 : .18; c.fillStyle = '#c6955a'; c.beginPath(); c.roundRect(x, y, 16, 20, [3, 3, 6, 6]); c.fill(); c.fillStyle = '#f3d6a0'; c.beginPath(); c.ellipse(x + 8, y + 2, 8, 3.5, 0, 0, TAU); c.fill(); } c.globalAlpha = 1;
    if (mode === 'play') { c.font = '30px "Dela Gothic One",sans-serif'; c.textAlign = 'left'; c.lineWidth = 6; c.strokeStyle = '#05060f'; c.lineJoin = 'round'; c.strokeText(L`${hits}発`, 14, Y0 - 30); c.fillStyle = '#fff3da'; c.fillText(L`${hits}発`, 14, Y0 - 30); }
  }
}
const fit = (k, w, h) => { const im = IM[k]; return Math.min(h, w*(im.naturalHeight || 1)/(im.naturalWidth || 1)); };
function label(t, x, y, col, s) { c.font = `${s}px "Dela Gothic One",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y + 1, Math.min(H - Y1 - 24, 128)*.82); c.textBaseline = 'alphabetic'; }

let last = 0, spk = 0;
function tick(t) {
  requestAnimationFrame(tick); const dt = Math.max(0, Math.min(.04, (t - last)/1000 || 0)); last = t; tAll += dt; shake *= Math.exp(-dt*12); cardK = Math.min(1, cardK + dt*5);
  for (const q of corks) { q.t += dt; if (q.t >= .07) { q.done = 1; if (mode !== 'end') impact(q.x, q.y); } } corks = corks.filter(q => !q.done);
  if (mode !== 'first') light = Math.max(0, light - dt);
  /* 暗くなったら、札をめくる。入れかわったばかりの景品も、ときどき聞く */
  if (mode === 'play' && !now && light <= 0) { const v = visible(); now = newbie && v.includes(newbie) && Math.random() < .35 ? newbie : choose(newbie); cardK = 0; timer = st.time; darkT = 0; A.flip(); }
  if (mode === 'play') {
    for (const r of rows) r.off += r.d*r.s*st.sp*dt; if (now) { darkT += dt; timer -= dt; } spk -= dt; if (spk <= 0) { A.spark(timer < st.time*.3 ? .1 : .035); spk = timer < st.time*.3 ? .05 : rnd(.08, .2); }
    if (timer <= 0) { dropT += dt; if (dropT > .35) { dropT = 0; life--; streak = 0; A.drop(); if (life <= 0) over(); else { timer = st.time; light = lightMax = st.light; lightCol = '#ffb070'; now = null; cardK = 0; say(L`線香花火が落ちたばい。もう1回だけ見せちゃる`); } } } }
  for (const r of rows) if (r.wob && (r.wob.t -= dt) <= 0) r.wob = null;
  for (const f of falls) { f.t += dt; f.x += f.vx*dt; f.y += f.vy*dt; f.vy += 1300*dt; f.r += f.vr*dt; } falls = falls.filter(f => f.t < 1);
  for (const g of glows) g.t += dt; glows = glows.filter(g => g.t < g.T); for (const f of fw) f.t += dt; fw = fw.filter(f => f.t < .8); for (const p of parts) p.t += dt; parts = parts.filter(p => p.t < p.T);
  if (fin && (fin.t += dt) > fin.gap && fin.q.length) { fin.t = 0; const k = fin.q.shift(); burst(k, rnd(W*.12, W*.88), rnd(H*.12, H*.42), rnd(.7, 1.15), 1); A.boom(.4, 0); light = lightMax = .9; }
  draw();
}
resize(); start(); requestAnimationFrame(tick);
document.fonts && document.fonts.load('30px "Dela Gothic One"', '発これ撃て棚ば覚えろ打ち上げた花火祭りばやし射的とうがらしGAMEStgarashigames.com/？0123456789').catch(() => {});
window.__shateki = {photo, shell, burst, get s() { return {mode, hits, life, light, darkT, now, bestDark}; }, at(k) { for (const [i, r] of rows.entries()) { const j = r.it.indexOf(k); if (j >= 0) return [px(r, j), rowY(i) - size(k)[1]/2]; } }, W: () => W, set(n) { hits = n; st = step(n); build(); now = null; light = lightMax = 1.5; }};
