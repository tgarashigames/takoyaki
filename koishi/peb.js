/* 小石。角のある丸い石の形と、その転がり方。長さは cm、時間は秒 */
window.Pebble = (grid) => {
  let sd = 11; const rn = () => (sd = sd*16807%2147483647)/2147483647, nz = a => { const l = Math.hypot(...a) || 1; return a.map(v => v/l); }, dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
  // 形：球を平らな面で何か所か削る
  const cut = Array.from({length: 17}, () => [nz([rn()*2 - 1, rn()*2 - 1, rn()*2 - 1]), .925 + .055*rn()]), AX = [.43, .37, .33];
  const at = d => { let k = 1.1; for (const [n, h] of cut) { const c = dot(n, d); if (c > .01) { const q = h/c, m = .07, t = Math.max(m - Math.abs(k - q), 0)/m; k = Math.min(k, q) - t*t*m*.25; } } return [d[0]*k*AX[0], d[1]*k*AX[1], d[2]*k*AX[2]]; };
  const N = 40, p = [], n = [], t = []; for (let f = 0; f < 6; f++) for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const a = Math.tan((i/N*2 - 1)*.7854), b = Math.tan((j/N*2 - 1)*.7854), s = f & 1 ? -1 : 1, dir = (a, b) => nz(f < 2 ? [s, a*s, b] : f < 4 ? [b, s, a*s] : [a*s, b, s]), P = at(dir(a, b)), Q = at(dir(a + .02, b)), R = at(dir(a, b + .02)), u = Q.map((v, k) => v - P[k]), w = R.map((v, k) => v - P[k]), m = nz([u[1]*w[2] - u[2]*w[1], u[2]*w[0] - u[0]*w[2], u[0]*w[1] - u[1]*w[0]]), o = dot(m, P) < 0 ? -1 : 1; p.push(...P); n.push(m[0]*o, m[1]*o, m[2]*o); if (i < N && j < N) { const k = f*(N + 1)*(N + 1) + j*(N + 1) + i; t.push(k, k + 1, k + N + 2, k, k + N + 2, k + N + 1); } }
  // 当たりに使う点：いちばん出っぱっているところ
  const H = []; for (let i = 0; i < 90; i++) { const z = 1 - (i + .5)/45, r = Math.sqrt(1 - z*z), d = [r*Math.cos(i*2.39996), r*Math.sin(i*2.39996), z]; let b = 0, m = -9; for (let k = 0; k < p.length; k += 3) { const q = p[k]*d[0] + p[k + 1]*d[1] + p[k + 2]*d[2]; if (q > m) { m = q; b = k; } } if (!H.some(v => Math.hypot(v[0] - p[b], v[1] - p[b + 1], v[2] - p[b + 2]) < .05)) H.push([p[b], p[b + 1], p[b + 2]]); }
  const look = (g, x, y) => { const u = Math.min(47.99, Math.max(0, (x + 6)/.25)), v = Math.min(119.99, Math.max(0, (y + 1.5)/.25)), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j*49 + i; return ((g[k]*(1 - a) + g[k + 1]*a)*(1 - b) + (g[k + 49]*(1 - a) + g[k + 50]*a)*b)/1000; };
  const floor = (x, y) => look(grid.h, x, y), side = (x, y) => look(grid.d, x, y), sole = (x, y) => look(grid.s, x, y), I = .026, e = .05;
  const B = {p: [0, 0, 0], v: [0, 0, 0], w: [0, 0, 0], q: [0, 0, 0, 1], m: new Float32Array(9), hit: 0, on: 0};
  const PH = {mu: .62, roll: 2.6, rest: .16, MU2: .35, arch: .84};
  function mat() { const [x, y, z, w] = B.q; B.m.set([1 - 2*(y*y + z*z), 2*(x*y + z*w), 2*(x*z - y*w), 2*(x*y - z*w), 1 - 2*(x*x + z*z), 2*(y*z + x*w), 2*(x*z + y*w), 2*(y*z - x*w), 1 - 2*(x*x + y*y)]); }
  const rot = a => { const m = B.m; return [m[0]*a[0] + m[3]*a[1] + m[6]*a[2], m[1]*a[0] + m[4]*a[1] + m[7]*a[2], m[2]*a[0] + m[5]*a[1] + m[8]*a[2]]; };
  function step(dt, g, tan, hold) { // g=靴から見た重力 tan=足の裏の傾き（上げているほど大きい）
    const {p, v, w} = B; for (let i = 0; i < 3; i++) v[i] += g[i]*dt; const C = [];
    for (const h of H) { const r = rot(h), x = p[0] + r[0], y = p[1] + r[1], z = p[2] + r[2], f = floor(x, y); if (z < f) { const nx = -(floor(x + e, y) - floor(x - e, y))/(2*e), ny = -(floor(x, y + e) - floor(x, y - e))/(2*e), l = Math.hypot(nx, ny, 1); C.push([r, [nx/l, ny/l, 1/l], (f - z)/l, PH.mu, 0, 0, 0]); }
      const s = side(x, y) + .12; if (s > 0) { const nx = -(side(x + e, y) - side(x - e, y)), ny = -(side(x, y + e) - side(x, y - e)), l = Math.hypot(nx, ny) || 1; C.push([r, [nx/l, ny/l, 0], s, PH.MU2, 0, 0, 0]); }
      const c = sole(x, y) + (22.5 - y)*tan; if (z > c && c < 9) C.push([r, nz([0, -tan - .02, -1]), Math.min(z - c, .1), PH.MU2, 0, 0, 0]); }
    let big = 0; for (let k = 0; k < 6; k++) for (const c of C) { const [r, n, d, mu] = c, u = [v[0] + w[1]*r[2] - w[2]*r[1], v[1] + w[2]*r[0] - w[0]*r[2], v[2] + w[0]*r[1] - w[1]*r[0]], vn = dot(u, n); if (!k) c[5] = vn < -9 ? -vn*PH.rest : 0;
      const rn_ = [r[1]*n[2] - r[2]*n[1], r[2]*n[0] - r[0]*n[2], r[0]*n[1] - r[1]*n[0]], K = 1 + dot(rn_, rn_)/I, j0 = c[4]; c[4] = Math.max(0, j0 + (c[5] + Math.min(Math.max(d - .004, 0)*24, 6) - vn)/K); const j = c[4] - j0, ap = (a, s) => { v[0] += a[0]*s; v[1] += a[1]*s; v[2] += a[2]*s; w[0] += (r[1]*a[2] - r[2]*a[1])*s/I; w[1] += (r[2]*a[0] - r[0]*a[2])*s/I; w[2] += (r[0]*a[1] - r[1]*a[0])*s/I; }; ap(n, j);
      const tv = [0, 1, 2].map(i => u[i] - n[i]*vn), tl = Math.hypot(...tv); if (tl > 1e-4) { const a = tv.map(x => x/tl), ra = [r[1]*a[2] - r[2]*a[1], r[2]*a[0] - r[0]*a[2], r[0]*a[1] - r[1]*a[0]], f = Math.min(tl/(1 + dot(ra, ra)/I), Math.max(mu*c[4] - c[6], 0)); c[6] += f; ap(a, -f); } big = Math.max(big, c[4]); }
    B.on = C.length; B.hit = Math.max(B.hit, big - 2); const k = C.length ? Math.exp(-PH.roll*dt) : 1; for (let i = 0; i < 3; i++) { w[i] = Math.max(-40, Math.min(40, w[i]*k)); v[i] *= hold ? .9 : C.length ? Math.exp(-.7*dt) : 1; }
    const sp = Math.hypot(...v); if (C.length && sp < .4 && Math.hypot(...w) < 1.5) { for (let i = 0; i < 3; i++) { v[i] *= .8; w[i] *= .8; } } if (sp > 70) for (let i = 0; i < 3; i++) v[i] *= 70/sp;
    for (let i = 0; i < 3; i++) p[i] += v[i]*dt; const [x, y, z, s] = B.q, h = dt/2; let q = [x + h*(w[0]*s + w[1]*z - w[2]*y), y + h*(w[1]*s + w[2]*x - w[0]*z), z + h*(w[2]*s + w[0]*y - w[1]*x), s - h*(w[0]*x + w[1]*y + w[2]*z)], l = Math.hypot(...q); B.q = q.map(a => a/l); mat();
    if (p[2] < floor(p[0], p[1]) - .2 || p[2] > 9 || !(sp < 1e4)) { p[2] = floor(p[0], p[1]) + .4; v.fill(0); w.fill(0); }
  }
  mat();
  return {mesh: {p: new Float32Array(p), n: new Float32Array(n), t: new Uint16Array(t)}, B, PH, step, floor, sole, side,
    put(x, y) { B.p = [x, y, floor(x, y) + .5]; B.v.fill(0); B.w.fill(0); const q = [Math.random() - .5, Math.random() - .5, Math.random() - .5, Math.random() - .5], l = Math.hypot(...q); B.q = q.map(a => a/l); mat(); },
    // お手本用：力を使わずに、転がしながらそこへ動かす
    roll(x, y, h) { const dx = (x - B.p[0])/.37, dy = (y - B.p[1])/.37, [a, b, c, d] = B.q, u = -dy/2, w = dx/2, q = [a + u*d + w*c, b + w*d - u*c, c + u*b - w*a, d - u*a - w*b], l = Math.hypot(...q); B.q = q.map(v => v/l); B.p = [x, y, floor(x, y) + h]; mat(); },
    // 踏んだときの余り：＋なら足の裏に当たって痛い。土踏まずの外は、体重で足が広がるのですきまがない
    press(avg) { let hi = -9, lo = 9; for (const h of H) { const r = rot(h); hi = Math.max(hi, r[2]); lo = Math.min(lo, r[2]); } const [x, y] = B.p, arch = y > 6.8 && y < 16.2 && x < 1.2, c = sole(x, y) - floor(x, y); return (avg ? .68 : hi - lo) - (arch ? Math.min(c*PH.arch, 2) : Math.min(c, .35)); }};
};
