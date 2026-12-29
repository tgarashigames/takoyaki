/* 椅子の上の服（手で積む版）：布の動きと、山の計算。画面は持たない（node でも動く）
   服は、やわらかい丸の集まりで、ほかの服や椅子に当たると、こすれて止まる */
(function (root) {
  const W = 390, YUKA = 520, SEAT = 392;
  /* q=[x,y,太さ] の丸で形を作り、k の強さで元の形へ戻ろうとする（小さいほどくたっとする）。絵は game.js が、この丸に合わせてゆがめる */
  const S = (a) => a.concat(a.filter(p => p[0]).map(p => [-p[0], p[1], p[2]]));
  const FUKU = {
    tee:  {q: S([[13,-14,12],[13,8,12],[14,28,12],[34,-9,10]]), k: .05, m: 1, v: 3, c: '#f6f1e4', d: '#d94f3a', name: 'Tシャツ', t: 'くせがない。'},
    denim:{q: S([[11,-34,11],[13,-14,12],[15,7,11],[17,27,11],[18,42,10]]), k: .16, m: 1.9, v: 4, c: '#3d64a0', d: '#e9ad55', name: 'ジーンズ', t: 'かたくて重い。土台になる。'},
    knit: {q: S([[13,-14,13],[13,9,13],[14,28,13],[35,-8,11],[42,12,10],[45,30,10]]), k: .05, m: 1.2, v: 3, c: '#cf5a3e', d: '#f0c9a8', name: 'セーター', t: 'あたたかい。ふれている服のだるさ1.5倍。'},
    sock: {q: [[-7,-18,9],[-7,-3,9],[-4,12,10],[11,15,9]], k: .08, m: .5, v: 2, c: '#f4c542', d: '#fff7da', name: '靴下', t: '片方だけ。もう片方にふれると8倍。'},
    muff: {q: [...Array(14)].map((_, i) => [(i - 6.5) * 11, 0, 7.5]), k: .004, m: .8, v: 3, c: '#6f9c58', d: '#e9f0d0', name: 'マフラー', t: '長くて、すべりにくい。', mu: 1.6},
    down: {q: S([[16,-17,17],[16,8,17],[16,28,15],[42,-10,14],[48,13,13]]), k: .1, m: .9, v: 7, c: '#34507a', d: '#5f82b5', name: 'ダウン', t: 'かさばる。高さをかせげる。'},
    suit: {q: S([[13,-15,12],[13,7,12],[15,28,12],[33,-9,10],[39,11,9],[41,29,9]]), k: .14, m: 1.3, v: 9, c: '#4b4c5c', d: '#767890', name: 'スーツ', t: 'すべる。上に3着のせると4倍。', mu: .55}
  };
  const NEKO = {q: [[-20,3,14],[0,0,16],[20,2,15]], k: .12, m: 1.6, v: 0, c: '#2b2930', d: '#2b2930', name: 'ねこ', t: 'ふれている服のだるさ3倍。', mu: 1.3};
  for (const d of [...Object.values(FUKU), NEKO]) { const n = d.q.length, X = d.q.reduce((a, p) => a + p[0], 0) / n, Z = d.q.reduce((a, p) => a + p[1], 0) / n; d.ox = X; d.oy = Z; d.q = d.q.map(p => [p[0] - X, p[1] - Z, p[2]]); d.n = n; d.L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const l = Math.hypot(d.q[i][0] - d.q[j][0], d.q[i][1] - d.q[j][1]); if (l < 29) d.L.push([i, j, l]); } }
  /* 椅子（横から見た形）。[x1,y1,x2,y2,太さ] */
  const ISU = [[104, SEAT - 5, 264, SEAT + 4, 8], [264, SEAT + 4, 277, 254, 7]];
  /* 言いわけで足せる丸椅子（左、右） */
  const MARU = [[8, SEAT - 3, 80, SEAT - 3, 7], [304, SEAT - 3, 376, SEAT - 3, 7]];
  function make(seed) {
    let dai = ISU.slice();
    let q = (seed || Date.now()) % 2147483646 + 1; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647;
    const G = []; let id = 0, mu = .9;
    const add = (kind, x, y, vx, vy, rot) => { const d = kind === 'neko' ? NEKO : FUKU[kind], a = rot || 0, C = Math.cos(a), Z = Math.sin(a);
      const P = d.q.map(q => { const X = x + q[0] * C - q[1] * Z, Y = y + q[0] * Z + q[1] * C; return {x: X, y: Y, px: X - (vx || 0) / 480, py: Y - (vy || 0) / 480, r: q[2]}; });
      const g = {id: ++id, kind, d, P, held: null, rot: a, a, t: 0, down: 0, old: 0, over: 0, touch: new Set(), inc: 0}; G.push(g); return g; };
    /* 形へ戻す：いちばん合う向き a を出して、少しだけ寄せる */
    function shape(g) { const P = g.P, n = P.length, Q = g.d.q; let cx = 0, cy = 0; for (const p of P) { cx += p.x; cy += p.y; } cx /= n; cy /= n; let A = 0, B = 0; for (let i = 0; i < n; i++) { const X = P[i].x - cx, Z = P[i].y - cy; A += Q[i][0] * X + Q[i][1] * Z; B += Q[i][0] * Z - Q[i][1] * X; } let a = Math.atan2(B, A), k = g.d.k * KS; if (g.held) { a = g.rot; cx = g.held.x; cy = g.held.y; k = .3; } g.a = a; const C = Math.cos(a), S = Math.sin(a); for (let i = 0; i < n; i++) { const p = P[i]; p.x += (cx + Q[i][0] * C - Q[i][1] * S - p.x) * k; p.y += (cy + Q[i][0] * S + Q[i][1] * C - p.y) * k; } }
    const pushSeg = (p, r, s, f, nari) => { const dx = s[2] - s[0], dy = s[3] - s[1], t = Math.max(0, Math.min(1, ((p.x - s[0]) * dx + (p.y - s[1]) * dy) / (dx * dx + dy * dy))), nx = p.x - s[0] - dx * t, ny = p.y - s[1] - dy * t, D = Math.hypot(nx, ny) || 1e-6, R = r + s[4]; if (D >= R) return; const e = R - D, ux = nx / D, uy = ny / D; p.x += ux * e; p.y += uy * e; rub(p, null, ux, uy, e, f, 1, 0, nari); };
    /* こすれ：ずれようとする分を、押しこまれた深さに応じて打ち消す */
    function rub(a, b, ux, uy, e, f, wa, wb, nari) { let vx = a.x - a.px, vy = a.y - a.py; if (b) { vx -= b.x - b.px; vy -= b.y - b.py; } const vn = vx * ux + vy * uy; vx -= vn * ux; vy -= vn * uy; const l = Math.hypot(vx, vy); if (l < 1e-9) return; const lim = f * e + KAMI + (nari || 0), k = l < lim ? 1 : lim / l; a.x -= vx * k * wa; a.y -= vy * k * wa; if (b) { b.x += vx * k * wb; b.y += vy * k * wb; } }
    const KS = .01, NARI = .03, KAMI = .012, LK = .6;
    /* NARI：ひと晩ほっといた服（old）どうしは、しわがなじんで、ずれにくい */
    const cell = 36;
    function sub(h) {
      const all = []; for (const g of G) { const c = g.held ? .97 : .9985; g.P.forEach((p, i) => { let vx = p.x - p.px, vy = p.y - p.py; const s = Math.hypot(vx, vy) < .025 && !g.held ? .88 : c; vx *= s; vy *= s; const v = Math.hypot(vx, vy); if (v > 5) { vx *= 5 / v; vy *= 5 / v; } p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + 900 * h * h; p.g = g; p.i = i; all.push(p); }); }
      for (const g of G) { for (const l of g.d.L) con(g.P[l[0]], g.P[l[1]], l[2], LK); shape(g); }
      const H = new Map(); for (const p of all) { const k = Math.floor(p.x / cell) + Math.floor(p.y / cell) * 1000; let a = H.get(k); if (!a) H.set(k, a = []); a.push(p); }
      for (const p of all) { const cx = Math.floor(p.x / cell), cy = Math.floor(p.y / cell); for (let ax = -1; ax < 2; ax++) for (let ay = -1; ay < 2; ay++) { const a = H.get(cx + ax + (cy + ay) * 1000); if (a) for (const o of a) { if (o.g.id <= p.g.id || o.g.held || p.g.held) continue; const R = p.r + o.r, dx = p.x - o.x, dy = p.y - o.y, d2 = dx * dx + dy * dy; if (d2 >= R * R) continue; const D = Math.sqrt(d2) || 1e-6, e = (R - D) * .8, ux = dx / D, uy = dy / D, wa = o.g.d.m / (p.g.d.m + o.g.d.m), wb = 1 - wa; p.x += ux * e * wa; p.y += uy * e * wa; o.x -= ux * e * wb; o.y -= uy * e * wb; rub(p, o, ux, uy, e, mu * (p.g.d.mu || 1) * (o.g.d.mu || 1), wa, wb, Math.min(2, p.g.old, o.g.old) * NARI); } } }
      for (const p of all) { if (p.g.held) continue; const r = p.r, f = mu * 1.1 * (p.g.d.mu || 1); for (const s of dai) pushSeg(p, r, s, f, Math.min(2, p.g.old) * NARI); if (p.y > YUKA - r) { const e = p.y - YUKA + r; p.y = YUKA - r; rub(p, null, 0, -1, e, 1.2, 1, 0); } if (p.x < -90) p.x = -90; if (p.x > W + 90) p.x = W + 90; }
    }
    function con(a, b, L, k) { const dx = b.x - a.x, dy = b.y - a.y, D = Math.hypot(dx, dy) || 1e-6; const e = (D - L) / D * .5 * k; a.x += dx * e; a.y += dy * e; b.x -= dx * e; b.y -= dy * e; }
    /* 1/60秒すすめる。落ちた服を返す */
    function step() { for (let i = 0; i < 8; i++) sub(1 / 480); const lost = []; for (let i = G.length; i--;) { const g = G[i]; g.t++; if (g.held) continue; const low = g.P.filter(p => p.y > YUKA - p.r - 8).length; g.down = low >= 1 ? g.down + 1 : 0; if (g.down > 45) { G.splice(i, 1); lost.push(g); } } return lost; }
    /* 山の計算：上に何着のっているか、何にふれているか */
    function count(all) {
      const up = new Map(); for (const g of G) { g.touch = new Set(); up.set(g, new Set()); }
      for (let i = 0; i < G.length; i++) for (let j = i + 1; j < G.length; j++) { const a = G[i], b = G[j]; if (a.held || b.held) continue; let y = 0, c = 0; for (const p of a.P) for (const o of b.P) { const dx = p.x - o.x, dy = p.y - o.y, R = p.r + o.r + 2.5; if (Math.abs(dx) < R && dx * dx + dy * dy < R * R) { y += dy; c++; } } if (!c) continue; a.touch.add(b); b.touch.add(a); if (y / c > 2) up.get(a).add(b); else if (y / c < -2) up.get(b).add(a); }
      let sum = 0; for (const g of G) { g.ue = up.get(g).size; const seen = new Set(), st = [...up.get(g)]; while (st.length) { const x = st.pop(); if (x === g || seen.has(x)) continue; seen.add(x); st.push(...up.get(x)); } g.over = [...seen].filter(x => x.kind !== 'neko').length; let m = 1 + g.over; for (const o of g.touch) { if (o.kind === 'knit') m *= 1.5; if (o.kind === 'neko') m *= 3; } if (g.kind === 'sock' && [...g.touch].some(o => o.kind === 'sock')) m *= 8; if (g.kind === 'suit' && g.over >= 3) m *= 4; g.inc = g.held ? 0 : g.d.v * m; sum += g.inc; }
      return sum * (all || 1);
    }
    const top = () => { let y = SEAT; for (const g of G) if (!g.held && g.t > 30 && g.P.every(p => Math.hypot(p.x - p.px, p.y - p.py) < .25)) for (const p of g.P) y = Math.min(y, p.y - p.r); return Math.max(0, Math.round((SEAT - y) / 2.9)); };   // cm
    const busy = () => { let v = 0; for (const g of G) for (const p of g.P) v = Math.max(v, Math.hypot(p.x - p.px, p.y - p.py)); return v; };
    const naji = () => { for (const g of G) if (g.kind !== 'neko' && !g.held) g.old++; };   // ひと晩たった
    return {naji, isu: n => { dai = [...ISU, ...MARU.slice(0, n)]; }, G, add, step, count, top, busy, rnd, get mu() { return mu; }, set mu(v) { mu = v; }};
  }
  const O = {make, MARU, FUKU, NEKO, ISU, W, YUKA, SEAT}; root.YAMA = O; if (typeof module !== 'undefined') module.exports = O;
})(typeof window !== 'undefined' ? window : globalThis);
