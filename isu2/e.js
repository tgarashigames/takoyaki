/* 椅子の上の服（手で積む版）：服とねこの絵。
   形はすべて「服を平らに広げた図」で描き、yama.js の丸のずれに合わせて、点ごとにゆがめる */
(function (root) {
  'use strict';
  const F = YAMA.FUKU, N = YAMA.NEKO, SEN = '#2a2433';
  const mir = a => a.concat(a.slice().reverse().map(p => [-p[0], p[1]]));
  const KATA = {
    tee: mir([[0, -22], [9, -27], [21, -26], [33, -21], [45, -10], [38, 3], [26, -2], [26, 20], [27, 40], [0, 41]]),
    denim: mir([[0, -46], [22, -46], [25, -28], [26, -8], [28, 18], [30, 52], [18, 54], [7, 52], [5, 24], [2, -6]]),
    knit: mir([[0, -24], [10, -29], [24, -27], [39, -19], [50, -2], [55, 20], [57, 40], [46, 43], [35, 40], [32, 18], [27, 2], [27, 26], [27, 42], [0, 43]]),
    down: mir([[0, -30], [14, -36], [31, -32], [50, -23], [61, -4], [62, 26], [48, 30], [34, 25], [33, 36], [28, 44], [0, 45]]),
    suit: mir([[0, -12], [7, -28], [23, -28], [37, -20], [46, -2], [50, 20], [51, 38], [41, 41], [32, 37], [29, 16], [26, 0], [27, 22], [29, 41], [0, 43]]),
    sock: [[-16, -28], [2, -28], [3, -12], [4, 2], [14, 5], [22, 12], [18, 24], [4, 25], [-10, 23], [-16, 10], [-17, -8]],
    muff: [[-80, -7.5], [-56, -8], [-28, -8], [0, -8], [28, -8], [56, -8], [80, -7.5], [80, 7.5], [56, 8], [28, 8], [0, 8], [-28, 8], [-56, 8], [-80, 7.5]]
  };
  /* 色ちがい：[地, 柄, 差し色] */
  const IRO = {
    tee: [['#f4ecd8', '#d8432b', '#d8432b'], ['#f7c948', '#fff6da', '#e0862e'], ['#a9d6cf', '#f7fbf4', '#2f7d78']],
    denim: [['#3f68a6', '#f0b45c', '#2c4c80'], ['#8fb2d3', '#fff0cf', '#6489b0'], ['#2e3c5e', '#e07a4f', '#1f2943']],
    knit: [['#d6573c', '#f7e3c4', '#b23f2a'], ['#e9dcc0', '#c96f4a', '#cfbf9c'], ['#4f8a6d', '#f3e4b8', '#376650']],
    sock: [['#f6c63f', '#fffbe9', '#e2553a'], ['#f3a7b4', '#fff5ee', '#6a4c93']],
    muff: [['#6f9e55', '#f0efcf', '#40683a'], ['#c8414b', '#26344f', '#f0c674']],
    down: [['#2f4d7c', '#4c70a6', '#f08a3c'], ['#e08a2e', '#f3ab58', '#38415f'], ['#6b4d8c', '#8d6fb0', '#f2d06b']],
    suit: [['#454859', '#5d6176', '#c8414b'], ['#7c6a5a', '#94816f', '#2f7d78']]
  };
  /* 角をなめらかにして、点を増やす */
  function maru(a, close, n) { const o = [], L = a.length, G = i => close ? a[(i + L) % L] : a[Math.max(0, Math.min(L - 1, i))]; for (let i = 0; i < (close ? L : L - 1); i++) { const p = G(i - 1), q = G(i), r = G(i + 1), s = G(i + 2); for (let k = 0; k < n; k++) { const t = k / n, u = t * t, v = u * t; const h = j => { const m0 = (r[j] - p[j]) * .38, m1 = (s[j] - q[j]) * .38; return (2 * v - 3 * u + 1) * q[j] + (v - 2 * u + t) * m0 + (3 * u - 2 * v) * r[j] + (v - u) * m1; }; o.push([h(0), h(1)]); } } if (!close) o.push(a[L - 1]); return o; }
  const line = (x0, y0, x1, y1, n) => [...Array(n + 1)].map((_, i) => [x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]);
  /* 図の点 → いちばん近い丸3つに結びつける */
  function bind(d, pts) { return pts.map(p => { const w = d.q.map((q, i) => { const X = p[0] - d.ox - q[0], Z = p[1] - d.oy - q[1]; return [i, 1 / Math.pow(X * X + Z * Z + 12, 2), X, Z]; }).sort((a, b) => b[1] - a[1]).slice(0, 3); const s = w[0][1] + w[1][1] + (w[2] ? w[2][1] : 0); w.forEach(q => q[1] /= s); return w; }); }
  const ZU = {};
  for (const k in KATA) { const d = F[k], z = ZU[k] = {o: bind(d, maru(KATA[k], true, 4)), l: []}, L = (c, w, a, op) => z.l.push({c, w, p: bind(d, a), ...(op || {})}), C = (c, w, a, op) => L(c, w, maru(a, false, 4), op);
    const two = f => { f(1); f(-1); };
    if (k === 'tee') { for (let y = -12; y < 40; y += 11) L(1, 4.5, line(-30, y, 30, y, 8)); two(s => { L(1, 4, line(s * 44, -4, s * 34, 6, 2)); C('f', 2, [[s * 25, -3], [s * 18, 6], [s * 16, 18]]); }); C(2, 4.5, [[-10, -27], [-6, -20], [0, -18], [6, -20], [10, -27]]); C('f', 2, [[-12, 38], [-8, 26], [-10, 16]]); }
    if (k === 'denim') { L(2, 7, line(-24, -43, 24, -43, 6)); L(1, 1.5, line(-24, -38, 24, -38, 6), {dash: 1}); two(s => { L(1, 1.4, line(s * 23, -34, s * 26, 48, 9), {dash: 1}); C(1, 1.5, [[s * 24, -24], [s * 16, -26], [s * 12, -36]], {dash: 1}); L(1, 1.6, line(s * 8, 47, s * 29, 47, 3), {dash: 1}); L(1, 3, line(s * 12, -46, s * 12, -40, 1)); C('h', 7, [[s * 15, 6], [s * 16, 16], [s * 17, 26]]); C('f', 2, [[s * 4, -8], [s * 12, -10], [s * 18, -6]]); }); C(1, 1.5, [[0, -38], [6, -26], [1, -14]], {dash: 1}); L(1, 4.5, [[0, -43], [.1, -43]]); }
    if (k === 'knit') { for (let y = -4; y <= 6; y += 10) { const a = []; for (let x = -30; x <= 30; x += 5) a.push([x, y + ((x / 5) & 1 ? 4 : -4)]); L(1, 2.6, a); } L(1, 2.6, line(-28, 14, 28, 14, 8)); L(1, 2.6, line(-28, -12, 28, -12, 8)); for (let x = -24; x <= 24; x += 5) L(2, 2, line(x, 34, x, 43, 1)); L(2, 2, line(-28, 33, 28, 33, 6)); two(s => { for (let i = 0; i < 4; i++) L(2, 2, line(s * (37 + i * 5.5), 33, s * (37 + i * 5.5), 43, 1)); L(1, 2.6, line(s * 30, 8, s * 54, 4, 3)); L(1, 2.6, line(s * 31, 16, s * 55, 12, 3)); C('f', 2, [[s * 27, 2], [s * 25, -8], [s * 27, -15]]); }); C(2, 7, [[-11, -28], [-6, -22], [0, -20], [6, -22], [11, -28]]); for (let y = 20; y < 32; y += 6) for (let x = -20 + (y % 4) * 2; x < 24; x += 9) L(1, 1.8, [[x - 2, y - 2], [x, y + 1], [x + 2, y - 2]]); }
    if (k === 'down') { for (const y of [-18, -3, 12, 27]) { C('d', 2.4, [[-34, y], [-20, y + 4], [-1, y + 1]]); C('d', 2.4, [[34, y], [20, y + 4], [1, y + 1]]); C(1, 5, [[-28, y + 9], [-18, y + 11], [-8, y + 9]]); C(1, 5, [[28, y + 9], [18, y + 11], [8, y + 9]]); } two(s => { for (const y of [-12, 3, 17]) C('d', 2.4, [[s * 35, y + 4], [s * 48, y + 4], [s * 63, y - 2]]); C(1, 4, [[s * 44, -2], [s * 53, -3]]); C('d', 2, [[s * 34, 26], [s * 32, 6], [s * 34, -10]]); }); L(2, 3, line(0, -24, 0, 45, 9)); C('d', 9, [[-15, -33], [-8, -25], [0, -23], [8, -25], [15, -33]]); }
    if (k === 'suit') { for (let x = -24; x <= 24; x += 8) L(1, 1, line(x, -26, x, 42, 7)); z.l.push({fill: '#fbf7ea', p: bind(d, [[-7, -28], [7, -28], [0, 8]])}, {fill: 2, p: bind(d, [[-2.6, -21], [2.6, -21], [4, -2], [0, 5], [-4, -2]])}); two(s => { z.l.push({fill: 'd', p: bind(d, [[s * 7, -29], [s * 17, -19], [s * 12, -14], [s * 15, -11], [0, 10]])}); L('d', 1.6, line(s * 41, 34, s * 50, 32, 2)); C('d', 1.6, [[s * 27, 2], [s * 24, -10], [s * 26, -18]]); L('d', 2, line(s * 10, 22, s * 21, 20, 3)); }); L('d', 1.8, line(0, 10, 0, 43, 5)); for (const y of [14, 23]) L('#d9c27a', 4, [[4, y], [4.1, y]]); }
    if (k === 'sock') { for (const y of [-23, -14, -5]) L(1, 4, line(-19, y, 6, y, 4)); z.l.push({fill: 2, p: bind(d, maru([[13, 3], [24, 8], [24, 26], [11, 27]], true, 3))}, {fill: 2, p: bind(d, maru([[-19, 6], [-8, 10], [-6, 26], [-20, 26]], true, 3))}); }
    if (k === 'muff') { for (let x = -66; x <= 66; x += 22) L(1, 6, line(x, -9, x, 9, 3)); for (let x = -55; x <= 55; x += 22) L(2, 1.6, line(x, -9, x, 9, 3)); z.fr = []; for (const s of [-1, 1]) for (let i = -2; i <= 2; i++) z.fr.push(bind(d, [[s * 79, i * 3.1], [s * 90, i * 3.9]])); }
  }
  const K = {};
  const shade = (h, k) => K[h + k] || (K[h + k] = '#' + [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16), t = [30, 24, 48][(i - 1) / 2]; return Math.round(k < 1 ? v * k + t * (1 - k) : v + (255 - v) * (k - 1)).toString(16).padStart(2, '0'); }).join(''));
  /* 丸ごとの向き：となりの丸との角度のずれ */
  function rots(g) { const d = g.d, P = g.P, A = P.map(() => [0, 0]); for (const l of d.L) { const a = d.q[l[0]], b = d.q[l[1]], X = b[0] - a[0], Z = b[1] - a[1], U = P[l[1]].x - P[l[0]].x, V = P[l[1]].y - P[l[0]].y, c = X * U + Z * V, s = X * V - Z * U; A[l[0]][0] += c; A[l[0]][1] += s; A[l[1]][0] += c; A[l[1]][1] += s; } const ca = Math.cos(g.a || 0) * 200, sa = Math.sin(g.a || 0) * 200; return A.map(q => { const c = q[0] + ca, s = q[1] + sa, l = Math.hypot(c, s) || 1; return [c / l, s / l]; }); }
  function trace(x, g, R, pts, close) { x.beginPath(); for (let i = 0; i < pts.length; i++) { let X = 0, Z = 0; for (const w of pts[i]) { const p = g.P[w[0]], r = R[w[0]]; X += w[1] * (p.x + r[0] * w[2] - r[1] * w[3]); Z += w[1] * (p.y + r[1] * w[2] + r[0] * w[3]); } i ? x.lineTo(X, Z) : x.moveTo(X, Z); } if (close) x.closePath(); }
  function fuku(x, g) {
    if (g.kind === 'neko') return neko(x, g);
    const z = ZU[g.kind], I = IRO[g.kind], c = I[(g.s || 0) % I.length], R = rots(g), col = k => k === 'f' ? shade(c[0], .72) : k === 'd' ? shade(c[0], .55) : k === 'h' ? shade(c[0], 1.25) : typeof k === 'string' ? k : c[k];
    x.lineJoin = x.lineCap = 'round';
    if (z.fr) { x.lineWidth = 3.6; x.strokeStyle = SEN; for (const f of z.fr) { trace(x, g, R, f); x.stroke(); } x.lineWidth = 1.8; x.strokeStyle = c[1]; for (const f of z.fr) { trace(x, g, R, f); x.stroke(); } }
    x.save(); x.translate(0, 3.5); x.globalAlpha *= .22; trace(x, g, R, z.o, true); x.fillStyle = SEN; x.fill(); x.restore();
    trace(x, g, R, z.o, true); x.strokeStyle = SEN; x.lineWidth = 4; x.stroke(); x.fillStyle = c[0]; x.fill();
    x.save(); x.clip();
    for (const l of z.l) { trace(x, g, R, l.p, l.fill !== undefined); if (l.fill !== undefined) { x.fillStyle = col(l.fill); x.fill(); continue; } if (l.dash) { x.setLineDash([3.2, 3]); x.lineCap = 'butt'; } x.strokeStyle = col(l.c); x.lineWidth = l.w; x.stroke(); if (l.dash) { x.setLineDash([]); x.lineCap = 'round'; } }
    const ga = x.globalAlpha; x.lineWidth = 11; x.strokeStyle = SEN; x.globalAlpha = ga * .17; x.translate(-2, -4); trace(x, g, R, z.o, true); x.stroke(); x.translate(4, 8); x.globalAlpha = ga * .3; x.lineWidth = 5; x.strokeStyle = '#fff'; trace(x, g, R, z.o, true); x.stroke();
    x.restore();
  }
  function neko(x, g) {
    const [a, m, b] = g.P, t = performance.now() / 1000, br = Math.sin(t * 2) * 1.2, an = Math.atan2(b.y - a.y, b.x - a.x);
    x.save(); x.translate(m.x, m.y); x.rotate(an); x.lineJoin = x.lineCap = 'round';
    const body = () => { x.beginPath(); x.moveTo(-36, 16); x.bezierCurveTo(-40, -8, -18, -20 - br, 4, -19 - br); x.bezierCurveTo(30, -18 - br, 42, -4, 36, 16); x.closePath(); };
    const tail = () => { x.beginPath(); x.moveTo(32, 11); x.bezierCurveTo(48, 12, 46 + Math.sin(t * 1.3) * 5, 32, 36 + Math.sin(t * 1.3) * 7, 36); };
    x.strokeStyle = SEN; x.lineWidth = 12; tail(); x.stroke(); x.strokeStyle = '#3b3547'; x.lineWidth = 8.5; tail(); x.stroke();
    x.strokeStyle = SEN; x.lineWidth = 4; body(); x.stroke(); x.fillStyle = '#3b3547'; x.fill(); x.fillStyle = '#55506a'; x.beginPath(); x.ellipse(8, -11 - br, 18, 4, .08, 0, 7); x.fill();
    const hd = () => { x.beginPath(); x.moveTo(-43, -6); x.lineTo(-42, -23); x.lineTo(-32, -16); x.quadraticCurveTo(-25, -18, -19, -16); x.lineTo(-10, -23); x.lineTo(-8, -6); x.bezierCurveTo(-7, 12, -44, 12, -43, -6); x.closePath(); };
    x.lineWidth = 4; hd(); x.stroke(); x.fillStyle = '#3b3547'; x.fill(); x.fillStyle = '#e58a93'; for (const k of [-39, -13]) { x.beginPath(); x.moveTo(k - 2, -14); x.lineTo(k, -20); x.lineTo(k + 3, -14); x.fill(); } x.beginPath(); x.arc(-26, -1, 1.7, 0, 7); x.fill();
    x.strokeStyle = '#ffd166'; x.lineWidth = 1.8; for (const k of [-34, -18]) { x.beginPath(); x.arc(k, -6, 3.6, .3, 2.84); x.stroke(); } x.strokeStyle = '#fff8'; x.lineWidth = 1; for (const k of [-1, 1]) for (const j of [0, 3]) { x.beginPath(); x.moveTo(-26 + k * 9, 1 + j); x.lineTo(-26 + k * 20, -1 + j * 1.8); x.stroke(); }
    x.restore();
  }
  /* 止まっている服は、1回描いた絵を使いまわす。px は画面の細かさ、y0〜y1 は見えている高さ */
  function hayai(x, g, px, y0, y1) {
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const p of g.P) { a = Math.min(a, p.x - p.r); b = Math.min(b, p.y - p.r); c = Math.max(c, p.x + p.r); d = Math.max(d, p.y + p.r); } if (d + 24 < y0 || b - 24 > y1) return;
    if (g.kind === 'neko') return fuku(x, g);
    const o = g.eC; if (o && o.px === px && g.P.every((p, i) => Math.abs(p.x - o.q[i][0]) < .45 && Math.abs(p.y - o.q[i][1]) < .45)) { x.drawImage(o.cv, o.x, o.y, o.w, o.h); return; }
    let v = 0; for (const p of g.P) v = Math.max(v, Math.abs(p.x - p.px) + Math.abs(p.y - p.py)); if (v > .05) { g.eC = null; return fuku(x, g); }
    const cv = document.createElement('canvas'), w = c - a + 48, h = d - b + 48; cv.width = Math.ceil(w * px); cv.height = Math.ceil(h * px); const k = cv.getContext('2d'); k.scale(px, px); k.translate(24 - a, 24 - b); fuku(k, g); g.eC = {cv, px, x: a - 24, y: b - 24, w: cv.width / px, h: cv.height / px, q: g.P.map(p => [p.x, p.y])}; x.drawImage(cv, a - 24, b - 24, g.eC.w, g.eC.h);
  }
  /* 平らに広げた1着（下の札に出す） */
  function hira(kind, s, rot) { const d = F[kind], C = Math.cos(rot || 0), S = Math.sin(rot || 0), P = kind === 'muff' ? d.q.map((q, i) => { const t = (i - 6.5) / 6.5; return {x: t * 42, y: Math.cos(t * 7) * 13}; }) : d.q.map(q => ({x: q[0], y: q[1]})); return {kind, d, s, a: rot || 0, P: P.map(p => ({x: p.x * C - p.y * S, y: p.x * S + p.y * C}))}; }
  root.E = {fuku, hayai, hira, IRO, shade, SEN};
})(window);
