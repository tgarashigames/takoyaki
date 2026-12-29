/* 椅子の上の服（手で積む版）：画面と遊びの流れ。布の動きは yama.js */
(() => {
  'use strict';
  const Y = YAMA, $ = i => document.getElementById(i), cv = $('cv'), c = cv.getContext('2d'), KEY = 'tg-isu2', KINDS = Object.keys(Y.FUKU), MAXL = 6;
  const IW = [
    {id: 'is', t: '椅子が足りないだけ', d: '丸椅子をならべる（2脚まで）', base: 2500, max: 2, k: 5},
    {id: 'mu', t: '動かすと、崩れるから', d: '服がすべりにくくなる', base: 2000},
    {id: 'x', t: '明日やる', d: 'ぜんぶのだるさ 1.5倍', base: 2700},
    {id: 'te', t: 'まだ1回しか着てない', d: '毎日の服が 2着ふえる', base: 3300},
    {id: 'fl', t: '床も、まあ椅子みたいなもの', d: '落ちた服を 2着ゆるす', base: 4800}
  ];
  let w, st, held = null, night = null, sum = 0, last = 0, tick = 0, cam = 0, note = 0, hour = 10, bye = [], neko = null;
  const fresh = reb => ({v: 2, dar: 0, day: 1, te: 8, lost: 0, up: {is: 0, mu: 0, x: 0, te: 0, fl: 0}, reb: reb || 0, best: (st && st.best) || 0, top: 0, hand: [], at: Date.now(), G: []});
  const draft = () => { const a = KINDS.slice(), o = []; while (o.length < 3) { const k = a.splice(Math.random() * a.length | 0, 1)[0]; o.push({k, s: iro(k), r: 0}); } return o; };
  const iro = k => Math.random() * E.IRO[k].length | 0;
  const all = () => Math.pow(1.5, st.up.x) * (1 + st.reb / 100), limit = () => MAXL + st.up.fl * 2;
  function open(s) { st = s; w = Y.make(Math.random() * 1e9 | 0); w.mu = .9 + st.up.mu * .15; w.isu(st.up.is); for (const g of st.G) { const n = w.add(g.k, 0, 0); n.s = g.s; n.old = g.o || 0; n.t = 99; g.p.forEach((q, i) => { const o = n.P[i]; o.x = o.px = q[0]; o.y = o.py = q[1]; }); if (g.k === 'neko') neko = n; } if (st.hand.length !== 3) st.hand = draft(); }
  function save() { st.G = w.G.filter(g => !g.held).map(g => ({k: g.kind, s: g.s, o: g.old, p: g.P.map(p => [+p.x.toFixed(1), +p.y.toFixed(1)])})); st.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  const say = (t, s) => { $('msg').textContent = t; note = s || 4; };

  /* ---------- 音 ---------- */
  let ac, nb, quiet = false; try { quiet = localStorage.getItem('tg-isu-mute') === '1'; } catch (e) {}
  function fusa(f, l, v) { if (quiet) return; try { if (!ac) { ac = new (window.AudioContext || webkitAudioContext)(); nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime, a = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); a.buffer = nb; b.type = 'bandpass'; b.Q.value = .7; b.frequency.setValueAtTime(f * 1.6, t); b.frequency.exponentialRampToValueAtTime(f * .5, t + l); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + l * .2); g.gain.exponentialRampToValueAtTime(.0008, t + l); a.connect(b).connect(g).connect(ac.destination); a.start(t, Math.random() * .4, l); } catch (e) {} }
  const face = () => { $('snd').setAttribute('aria-label', quiet ? '音を出す' : '音を消す'); $('snd').innerHTML = `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5v5h3.5L11 17V5L6.5 8.5z"/>${quiet ? '<path d="M14.5 8.5l5 5m0-5l-5 5"/>' : '<path d="M14.5 8.2a4 4 0 0 1 0 5.6"/>'}</svg>`; };
  $('snd').onclick = () => { quiet = !quiet; try { localStorage.setItem('tg-isu-mute', quiet ? '1' : '0'); } catch (e) {} face(); }; face();

  const fuku = E.fuku, TAU = Math.PI * 2;
  /* ---------- 部屋。時刻で、窓と部屋の色が変わる ---------- */
  const mixc = (a, b, t) => 'rgb(' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)).join() + ')';
  const SORA = [[0, '#101b3a', '#1d2c55'], [5, '#2b3566', '#d98a7a'], [7, '#8ec9e8', '#fbe3b8'], [15, '#7cc0e6', '#d8effa'], [18, '#e07a4f', '#f8c46a'], [20, '#1b2650', '#4a4480'], [24, '#101b3a', '#1d2c55']];
  const TEN = -330;
  const yoru = h => h < 5 ? 1 : h < 7 ? (7 - h) / 2 : h < 17.5 ? 0 : h < 20.5 ? (h - 17.5) / 3 : 1;
  function room() {
    const n = yoru(hour), T = performance.now() / 1000, M = (a, b) => mixc(a, b, n), R = (x, y, W, H, col, r) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, W, H, r || 0); c.fill(); }, S = (col, w, f) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); f(); c.stroke(); }, sen = '#2a2433';
    c.lineCap = c.lineJoin = 'round';
    /* 壁紙：細い縞と小さな花 */
    R(-80, TEN, 550, 504 - TEN, M('#a7cdc2', '#4d6d84')); const y0 = Math.max(TEN, Math.floor((cam - 40) / 56) * 56), y1 = Math.min(500, cam + view.h + 40); c.fillStyle = M('#9bc4b8', '#466580'); for (let x = -70; x < 470; x += 44) c.fillRect(x, y0, 22, 504 - y0);
    c.fillStyle = M('#d5e8dc', '#6b8ba0'); for (let y = y0, r = Math.round(y0 / 56); y < Math.min(y1, 480); y += 56, r++) for (let x = -59 + (r & 1) * 44; x < 470; x += 88) for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(x + Math.cos(k * 1.57 + .78) * 3.4, y + 20 + Math.sin(k * 1.57 + .78) * 3.4, 2.3, 0, TAU); c.fill(); }
    /* 天井と、その上 */
    if (cam < TEN + 10) { R(-80, TEN - 2000, 550, 2000, '#1b2448'); c.fillStyle = '#ffeeb0'; for (let i = 0; i < 70; i++) { c.beginPath(); c.arc((i * 97) % 390, TEN - 40 - (i * 61) % 900, 1 + i % 3 * .6, 0, TAU); c.fill(); } R(-80, TEN - 16, 550, 18, M('#e8c08a', '#8a7064')); S(sen, 3, () => { c.moveTo(-80, TEN + 2); c.lineTo(470, TEN + 2); }); }
    /* 腰板と床 */
    R(-80, 432, 550, 74, M('#f4ead2', '#8f97a6')); for (let x = -60; x < 460; x += 52) S(M('#dccfae', '#7a8396'), 2.5, () => { c.roundRect(x, 446, 38, 40, 3); }); R(-80, 426, 550, 9, M('#fffaf0', '#a9b0bf'), 2);
    R(-80, 504, 550, 600, M('#c97f4e', '#6b4a58')); for (let i = 0; i < 6; i++) { const y = 504 + i * 15 + i * i * 3; S(M('#b26a3d', '#5a3d4c'), 2, () => { c.moveTo(-80, y); c.lineTo(470, y); for (let x = -70 + i % 2 * 60; x < 470; x += 130) { c.moveTo(x, y); c.lineTo(x - 5, y + 15 + i * 4); } }); }
    c.fillStyle = M('#e4694a', '#8a4555'); c.beginPath(); c.ellipse(190, 524, 168, 17, 0, 0, TAU); c.fill(); S(M('#f8dfae', '#b39a94'), 3, () => c.ellipse(190, 524, 152, 13, 0, 0, TAU));
    /* 窓とカーテン */
    c.save(); c.translate(0, 24);
    let i = 0; while (hour > SORA[i + 1][0]) i++; const t = (hour - SORA[i][0]) / (SORA[i + 1][0] - SORA[i][0]), g = c.createLinearGradient(0, 118, 0, 270); g.addColorStop(0, mixc(SORA[i][1], SORA[i + 1][1], t)); g.addColorStop(1, mixc(SORA[i][2], SORA[i + 1][2], t));
    const wk = M('#fffaf0', '#a9b0bf'); R(8, 112, 100, 164, sen, 5); R(10.5, 114.5, 95, 159, wk, 4); c.fillStyle = g; c.fillRect(17, 121, 82, 145);
    c.save(); c.beginPath(); c.rect(17, 121, 82, 145); c.clip(); const h6 = (hour + 6) % 24; if (n > .4) { c.fillStyle = '#ffeeb0'; const mx = 20 + h6 * 5.6, my = 172 - Math.sin(h6 / 13 * 3.1) * 30; c.beginPath(); c.arc(mx, my, 9, 0, TAU); c.fill(); for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(20 + k * 37 % 78, 126 + k * 23 % 66, 1.1, 0, TAU); c.fill(); } } else { c.fillStyle = '#fff'; for (const [x, y, z] of [[30, 150, 1], [80, 170, .7]]) { const X = 17 + (x + T * 1.5 * z) % 110 - 14; c.beginPath(); c.ellipse(X, y, 13 * z, 5 * z, 0, 0, TAU); c.ellipse(X + 5 * z, y - 4 * z, 7 * z, 6 * z, 0, 0, TAU); c.fill(); } }
    const mc = M('#6fa27c', '#1d2d48'); c.fillStyle = mc; for (const [x, w, y] of [[14, 22, 232], [37, 18, 218], [56, 26, 236], [83, 20, 226]]) c.fillRect(x, y, w, 60); c.fillStyle = M('#e8604a', '#2a3a58'); c.beginPath(); c.moveTo(35, 219); c.lineTo(46, 208); c.lineTo(57, 219); c.fill(); c.fillStyle = n > .5 ? '#ffd977' : '#cfe8e2'; for (const [x, y] of [[20, 240], [42, 226], [62, 244], [71, 244], [88, 234], [42, 240]]) c.fillRect(x, y, 5, 6); c.restore();
    R(55, 121, 5, 145, wk); R(17, 190, 82, 5, wk); S(sen, 2, () => { c.rect(17, 121, 82, 145); });
    const cu = (x, d) => { const w = Math.sin(T * .9 + d) * 3; c.beginPath(); c.moveTo(x, 104); c.lineTo(x + d * 30, 104); c.bezierCurveTo(x + d * 27, 170, x + d * 14, 200, x + d * 13 + w, 238); c.bezierCurveTo(x + d * 14 + w, 262, x + d * 18 + w, 276, x + d * 17 + w, 292); c.lineTo(x - d * 5, 292); c.closePath(); c.fillStyle = M('#f3b23e', '#9a7257'); c.fill(); S(sen, 3, () => { c.moveTo(x, 104); c.lineTo(x + d * 30, 104); c.bezierCurveTo(x + d * 27, 170, x + d * 14, 200, x + d * 13 + w, 238); c.bezierCurveTo(x + d * 14 + w, 262, x + d * 18 + w, 276, x + d * 17 + w, 292); c.lineTo(x - d * 5, 292); c.closePath(); }); for (const k of [8, 17]) S(M('#d58f24', '#7f5b4b'), 2, () => { c.moveTo(x + d * k, 110); c.quadraticCurveTo(x + d * k * .8, 190, x + d * k * .5 + w * .6, 284); }); }; cu(-2, 1); cu(118, -1); S(sen, 7, () => { c.moveTo(-12, 103); c.lineTo(126, 103); }); S(M('#e8c08a', '#a08878'), 4, () => { c.moveTo(-12, 103); c.lineTo(126, 103); });
    /* 時計と、日めくり */
    c.translate(6, 0);
    c.fillStyle = sen; c.beginPath(); c.arc(154, 140, 20, 0, TAU); c.fill(); c.fillStyle = M('#e4694a', '#8a4555'); c.beginPath(); c.arc(154, 140, 17.5, 0, TAU); c.fill(); c.fillStyle = M('#fffaf0', '#c5c9d6'); c.beginPath(); c.arc(154, 140, 13.5, 0, TAU); c.fill(); for (const [v, l, w] of [[hour / 12, 7, 3], [hour % 1, 10.5, 2]]) S(sen, w, () => { c.moveTo(154, 140); c.lineTo(154 + Math.sin(v * TAU) * l, 140 - Math.cos(v * TAU) * l); });
    R(137, 180, 34, 42, sen, 3); R(139, 182, 30, 38, M('#fffaf0', '#c5c9d6'), 2); R(139, 182, 30, 9, M('#e4694a', '#8a4555'), 2); c.fillStyle = sen; c.textAlign = 'center'; c.font = '900 17px "Zen Maru Gothic",sans-serif'; c.fillText(st.day, 154, 212); c.restore();
    /* だれも使わないハンガー */
    c.save(); c.translate(0, 50);
    S(sen, 8, () => { c.moveTo(298, 128); c.lineTo(400, 128); }); S(M('#e8c08a', '#a08878'), 4.5, () => { c.moveTo(298, 128); c.lineTo(400, 128); }); for (const [x, a, co] of [[322, .05, '#e4694a'], [342, -.05, '#f3b23e'], [360, .04, '#4f8a9a']]) { c.save(); c.translate(x, 129); c.rotate(a + Math.sin(T * .7 + x) * .012); for (const [q, w] of [[sen, 7], [M(co, E.shade(co, .62)), 3.6]]) S(q, w * .6, () => { c.arc(0, 0, 5, 3.4, 7.3); c.lineTo(0, 14); }), S(q, w, () => { c.moveTo(-24, 35); c.quadraticCurveTo(-18, 18, 0, 14); c.quadraticCurveTo(18, 18, 24, 35); c.closePath(); }); c.restore(); }
    c.restore();
    /* 棚：積むと、見えてくる */
    R(268, 14, 140, 9, sen, 2); R(270, 16, 140, 5, M('#e8c08a', '#a08878'), 1); for (const [x, w, h, co] of [[284, 11, 42, '#e4694a'], [297, 9, 36, '#f3b23e'], [308, 13, 46, '#4f8a9a'], [323, 9, 39, '#f4ead2']]) { R(x - 1.5, 14 - h - 1.5, w + 3, h + 2, sen, 2); R(x, 14 - h, w, h - 1, M(co, E.shade(co, .62)), 1); } c.fillStyle = sen; c.beginPath(); c.arc(360, -5, 20, 0, TAU); c.fill(); c.fillStyle = M('#7db56a', '#456a5a'); c.beginPath(); c.arc(360, -5, 17.5, 0, TAU); c.fill(); c.fillStyle = M('#e4694a', '#8a4555'); c.beginPath(); c.arc(360, -23, 5, 0, TAU); c.fill();
    R(22, -98, 84, 112, sen, 3); R(25, -95, 78, 106, M('#f4ead2', '#9aa0b0'), 1); c.fillStyle = M('#e4694a', '#8a4555'); c.beginPath(); c.arc(64, -52, 25, 0, TAU); c.fill(); c.fillStyle = M('#2f7d78', '#2c4a5c'); c.beginPath(); c.moveTo(25, 4); c.lineTo(52, -44); c.lineTo(70, -16); c.lineTo(82, -32); c.lineTo(103, 4); c.lineTo(103, 11); c.lineTo(25, 11); c.fill();
    /* 椅子の影と、椅子 */
    c.fillStyle = '#2a243340'; c.beginPath(); c.ellipse(190, 522, 112, 9, 0, 0, TAU); c.fill();
    const I = Y.ISU, ki = M('#f0a93a', '#a47a55'), kk = M('#c97f27', '#7c5a48'), hi = M('#ffd98a', '#c9a183'), L = [[132, 394, 126, 516, kk, 10], [236, 398, 242, 516, kk, 10], [116, 392, 106, 520, ki, 12], [252, 398, 264, 520, ki, 12], [112, 462, 257, 462, ki, 7], ...I.map(q => [...q.slice(0, 4), ki, q[4] * 2])];
    Y.MARU.slice(0, st.up.is).forEach((q, i) => { const a = q[0] + 8, b = q[2] - 8, co = i ? M('#4f9a94', '#3f5f6e') : M('#e4694a', '#8a4555'); L.unshift([a + 4, 396, a - 4, 518, kk, 8], [b - 4, 396, b + 4, 518, kk, 8], [a + 1, 470, b - 1, 470, kk, 5]); L.push([q[0], q[1], q[2], q[3], co, 15]); });
    for (const q of L) S(sen, q[5] + 5, () => { c.moveTo(q[0], q[1]); c.lineTo(q[2], q[3]); }); for (const q of L) S(q[4], q[5], () => { c.moveTo(q[0], q[1]); c.lineTo(q[2], q[3]); }); S(hi, 3, () => { c.moveTo(106, 383.5); c.lineTo(250, 391.5); }); S(hi, 2.5, () => { c.moveTo(262, 376); c.lineTo(273, 256); });
  }
  function draw() {
    const D = Math.min(2.5, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (cv.width !== Math.round(W * D) || cv.height !== Math.round(H * D)) { cv.width = Math.round(W * D); cv.height = Math.round(H * D); }
    const s = Math.min(W / 390, 1.25), vh = H / s; let ty = 392; for (const g of w.G) if (!g.held) for (const p of g.P) ty = Math.min(ty, p.y); const base = 552 - vh, want = Math.min(base, ty - (held ? 190 : 150)); cam += (want - cam) * .08; if (!isFinite(cam) || !last) cam = want;
    view = {s, h: vh, x: (W - 390 * s) / 2, y: -cam * s}; c.setTransform(D * s, 0, 0, D * s, D * view.x, D * view.y); room();
    const o = w.G.filter(g => !g.held); for (const g of bye) { c.globalAlpha = Math.max(0, Math.min(1, g.a)); fuku(c, g); c.globalAlpha = 1; } for (const g of o) E.hayai(c, g, D * s, cam, cam + vh);
    const n = yoru(hour); if (n > 0) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = mixc('#ffffff', '#93a0d0', n * .8); c.fillRect(-80, cam - 10, 550, vh + 20); c.restore(); }
    if (held && !held.no) { let x = held.g.held.x, y = 392; for (const g of o) for (const p of g.P) if (Math.abs(p.x - x) < p.r + 4) y = Math.min(y, p.y - p.r); c.strokeStyle = '#fff9'; c.setLineDash([3, 7]); c.lineWidth = 2; c.beginPath(); c.moveTo(x, held.g.held.y + 20); c.lineTo(x, y); c.stroke(); c.setLineDash([]); fuku(c, held.g); }
  }
  let view = {s: 1, x: 0, y: 0, h: 500};

  /* ---------- つかんで、はなす ---------- */
  function tray() {
    $('te').textContent = ''; st.hand.forEach((h, i) => { const d = Y.FUKU[h.k], b = document.createElement('button'), m = document.createElement('canvas'); b.type = 'button'; b.disabled = st.te < 1 || !!night || st.over; b.setAttribute('aria-label', d.name + '。' + d.t + '押すと向きが変わる'); m.width = 220; m.height = 132; const pic = () => { const x = m.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 220, 132); x.translate(110, 64); const f = E.hira(h.k, h.s, h.r); let X = 0, Z = 0; f.P.forEach((p, j) => { X = Math.max(X, Math.abs(p.x) + d.q[j][2] + 6); Z = Math.max(Z, Math.abs(p.y) + d.q[j][2] + 6); }); const z = Math.min(1.75, 106 / X, 62 / Z); x.scale(z, z); fuku(x, f); }; pic(); b.append(m, d.name); $('te').append(b);
      const turn = () => { h.r = (h.r + Math.PI / 2) % TAU; pic(); fusa(1500, .12, .12); say(d.name + '：' + d.t, 9); };
      b.onclick = e => { if (e.detail === 0 && !b.disabled) turn(); };
      b.onpointerdown = e => { if (b.disabled || held) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} const g = w.add(h.k, 195, cam + 60, 0, 0, h.r); g.s = h.s; g.held = {x: 195, y: cam + 60}; held = {g, h, turn, id: e.pointerId, no: true, x0: e.clientX, y0: e.clientY}; move(e); const q = g.held; g.P.forEach(p => { p.x += q.x - 195; p.y += q.y - cam - 60; p.px = p.x; p.py = p.y; }); say(d.name + '：' + d.t, 9); }; });
  }
  function move(e) { if (!held || e.pointerId !== held.id) return; const r = cv.getBoundingClientRect(), y = e.clientY - r.top; held.no = y > r.height - 6; held.g.held.x = Math.max(16, Math.min(374, (e.clientX - r.left - view.x) / view.s)); held.g.held.y = (y - view.y) / view.s - 62; }
  function drop(e) { if (!held || e.pointerId !== held.id) return; const h = held; held = null; if (h.no || e.type === 'pointercancel') { w.G.splice(w.G.indexOf(h.g), 1); if (e.type === 'pointerup' && Math.hypot(e.clientX - h.x0, e.clientY - h.y0) < 12) h.turn(); return; } h.g.held = null; h.g.t = 0; st.te--; st.hand = draft(); fusa(1100, .3, .25); tray(); hud(); }
  addEventListener('pointermove', move); addEventListener('pointerup', drop); addEventListener('pointercancel', drop);

  /* ---------- ほっとく：1日を9秒で見せる ---------- */
  function sleep() {
    if (night || held || st.over) return; const n = 2 + Math.min(4, st.day >> 1), ev = [...Array(n)].map((_, i) => ({t: 1.3 + i * (5.6 / n), k: KINDS[Math.random() * KINDS.length | 0]}));
    if (neko) { ev.push({t: .4, k: 'bye'}); } else if (st.day > 1 && (w.G.some(g => g.kind === 'knit') ? Math.random() < .8 : Math.random() < .25)) ev.push({t: 6.6, k: 'neko'});
    night = {t: 0, ev, gain: 0, lost: 0, n, cat: ev.some(e => e.k === 'neko'), h0: hour}; $('iw').disabled = $('ho').disabled = true; tray(); say('ほっといている。', 3); if (!quiet) fusa(500, .8, .15);
  }
  function nightStep(dt) {
    const N = night; N.t += dt; hour = (N.h0 + Math.min(24, N.t / 9 * 24)) % 24; const g = sum * all() * (N.t < 9 ? 24 * dt / 9 : 0); N.gain += g; st.dar += g;
    for (const e of N.ev) if (!e.done && N.t >= e.t) { e.done = true; let ty = 392; for (const g of w.G) for (const p of g.P) ty = Math.min(ty, p.y); if (e.k === 'bye') { const i = w.G.indexOf(neko); if (i >= 0) { w.G.splice(i, 1); neko.a = 1; bye.push(neko); } neko = null; say('ねこが、どこかへ行った。', 3); } else if (e.k === 'neko') { neko = w.add('neko', 190, ty - 40, 0, 0); say('ねこが来た。', 3); } else { const g = w.add(e.k, 150 + Math.random() * 80, ty - 80, (Math.random() - .5) * 60, 0, (Math.random() - .5) * 3); g.s = iro(e.k); fusa(1300, .35, .22); say('昨日の自分が、' + Y.FUKU[e.k].name + 'をのせた。', 3); } }
    if (N.t > 9 && (w.busy() < .12 || N.t > 13)) { night = null; w.naji(); const hi = Math.min(2, st.lost); st.lost -= hi; st.day++; const add = 6 + st.up.te * 2; st.te += add; $('iw').disabled = $('ho').disabled = false; save(); tray(); hud(); if (st.lost < limit()) sheet(`<h2>1日、ほっといた。</h2><p>だるさ <b>+${num(N.gain)}</b><br>勝手にのった服 ${N.n}着、落ちた服 ${N.lost}着${N.cat ? '<br>ねこが来た。ふれている服は、だるさ3倍。' : ''}${hi ? '<br>落ちた服を ' + hi + '着、見なかったことにした。' : ''}<br>ひと晩たった服は、しわがなじむ。<br>今日の服 ${add}着。</p><button class="go" type="button" data-x>積む</button>`); }
  }
  /* ---------- 母 ---------- */
  function haha() { night = null; st.over = true; held = null; $('iw').disabled = $('ho').disabled = true; tray(); save(); fusa(260, .9, .5); setTimeout(hahaP, 1300); w.G.forEach((g, i) => { g.a = 1.4 + i * .03; g.vx = 5 + Math.random() * 3; bye.push(g); }); w.G.length = 0; neko = null; say('足音がする。', 9); }
  function hahaP() { const r = Math.max(5, Math.round(st.top / 3 + Math.sqrt(st.dar) / 6)), b = st.top > st.best; const best = Math.max(st.best, st.top), S = st; sheet(`<h2>「あんた、片づけといたよ。」</h2><p>服が${limit()}着落ちて、母が来た。</p><p>いちばん高いとき <b>${S.top}cm</b>${b ? '（新記録）' : '（記録 ' + best + 'cm）'}<br>放置 ${S.day}日目まで</p><p>リバウンドで、次の椅子はだるさ <b>+${r}%</b></p><button class="go" type="button" data-n>次の椅子に、かける</button>`); $('p').querySelector('[data-n]').onclick = () => { const s = fresh(S.reb + r); s.best = best; neko = null; bye = []; hour = 10; open(s); $('p').hidden = true; $('iw').disabled = $('ho').disabled = false; tray(); hud(); save(); say('服を引っぱって、椅子の上ではなす。', 6); }; }
  function sheet(h) { $('p').firstElementChild.innerHTML = h; $('p').hidden = false; const x = $('p').querySelector('[data-x]'); if (x) x.onclick = () => { $('p').hidden = true; }; }
  const cost = u => Math.round(u.base * Math.pow(u.k || 2.4, st.up[u.id])), num = n => n < 1e4 ? Math.floor(n).toLocaleString('en-US') : n < 1e8 ? (n / 1e4).toFixed(n < 1e5 ? 2 : 1) + '万' : (n / 1e8).toFixed(2) + '億';
  $('iw').onclick = function shop() { sheet(`<h2>言いわけ</h2><p>だるさ ${num(st.dar)}</p>${IW.map((u, i) => `<button class="iw" type="button" data-i="${i}" ${cost(u) > st.dar || st.up[u.id] >= (u.max || 99) ? 'disabled' : ''}><b>「${u.t}」${st.up[u.id] ? ' ×' + st.up[u.id] : ''}</b><small>${u.d}</small><span>${st.up[u.id] >= (u.max || 99) ? '済み' : num(cost(u))}</span></button>`).join('')}<button type="button" data-x>閉じる</button>`); $('p').querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const u = IW[b.dataset.i]; st.dar -= cost(u); st.up[u.id]++; w.mu = .9 + st.up.mu * .15; w.isu(st.up.is); if (u.id === 'te') st.te += 2; fusa(700, .2, .2); tray(); hud(); save(); shop(); }); };
  $('ho').onclick = sleep;
  function hud() { $('dar').textContent = num(st.dar); $('inc').textContent = '1時間に ' + num(sum * all()); $('day').textContent = st.day + '日目　服のこり ' + st.te; $('cm').textContent = w.top() + 'cm'; $('ochi').textContent = `落ちた ${st.lost}/${limit()}`; $('box').className = yoru(hour) > .4 ? 'yoru' : ''; $('ho').textContent = st.te ? '1日、ほっとく' : '服がない。ほっとく'; }
  const MEYASU = [[15, '食パン'], [30, '炊飯器'], [45, '電子レンジ'], [60, '柴犬'], [80, 'こたつ2台'], [100, '4歳児'], [120, '改札'], [140, 'ドラム式洗濯機'], [160, '母'], [185, '冷蔵庫'], [210, 'ドア'], [245, '天井']];
  function loop(t) {
    requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || .016); acc += dt; let k = 0;
    while (acc > 1 / 60 && k++ < 3) { acc -= 1 / 60; if ($('p').hidden || !st.over) for (const g of w.step()) { if (g === neko) { neko = null; g.a = 1; bye.push(g); say('ねこが、下りた。', 3); continue; } g.a = 1; bye.push(g); if (st.over) continue; st.lost++; if (night) night.lost++; fusa(300, .5, .35); say(`${g.d.name}が、床に落ちた。`, 4); if (st.lost >= limit()) haha(); } if (night && !st.over) nightStep(1 / 60); }
    if (k > 3) acc = 0; bye.forEach(g => { g.a -= dt * 1.2; if (g.vx) for (const p of g.P) { p.x += g.vx * dt * 60; p.y -= dt * 90; } }); bye = bye.filter(g => g.a > 0);
    if (++tick % 12 === 0) { sum = w.count(); if (neko && neko.ue && neko.t > 90 && !held && !st.over) { w.G.splice(w.G.indexOf(neko), 1); let ty = 392; for (const g of w.G) for (const p of g.P) ty = Math.min(ty, p.y); neko = w.add('neko', 190, ty - 30, 0, -60); say('ねこが、下からはい出てきた。', 4); } if (!night && !held && !st.over && w.busy() < .2) { const y = w.top(); if (y > st.top) { const m = MEYASU.filter(q => q[0] > st.top && q[0] <= y).pop(); st.top = y; if (m) { say(m[1] + 'より、高くなった。', 5); fusa(900, .5, .2); } } } hud(); if (note > 0 && (note -= .2) <= 0 && !night) $('msg').textContent = st.te ? '引っぱって積む。押すと向きが変わる。' : '服がなくなった。ほっとくと、また出てくる。'; } if (tick % 300 === 0 && !night && !held && !st.over) save();
    draw(); last = t;
  }
  let acc = 0; let s0 = null; try { s0 = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} const away = s0 && s0.v === 2 && !s0.over ? Date.now() - s0.at : 0; open(s0 && s0.v === 2 && !s0.over ? s0 : fresh(s0 && s0.reb)); if (s0 && s0.best) st.best = s0.best;
  tray(); sum = w.count(); hud(); say(st.G.length ? '下じきになった服ほど、だるさを生む。' : '服を引っぱって、椅子の上ではなす。', 8); if (location.hash === '#test') window.T = {get cam() { return cam; }, get s() { return view.s; }, get w() { return w; }, get st() { return st; }, sleep}; if (away > 8 * 3600e3) setTimeout(sleep, 600); requestAnimationFrame(loop);
})();
