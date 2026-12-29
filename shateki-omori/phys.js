/* 棚の上の箱1つだけの、小さな物理。箱の中の重りの場所で重心がずれる。
   長さは 1 = 10cm。棚の上の面が y=0、奥が -z、手前が +z。描画とは切りはなしてあり、node でも動く（tools/sim.mjs） */
const env = (k, d) => +(globalThis.process?.env?.[k] || d);
export const BOX = {w: 2.1, h: 1.75, d: 1.25}, SHELF = {w: 5.4, d: 1.9, t: .22}, G = 42, HIT = env('HIT', 4), MU = env('MU', .3);
const HZ = 480, DT = 1/HZ, IT = 10, MB = .35;
const add = (a, b, k = 1) => [a[0] + b[0]*k, a[1] + b[1]*k, a[2] + b[2]*k], dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const cross = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]], len = a => Math.hypot(...a);
const mul = (m, v) => [dot(m[0], v), dot(m[1], v), dot(m[2], v)], tmul = (m, v) => [0, 1, 2].map(i => m[0][i]*v[0] + m[1][i]*v[1] + m[2][i]*v[2]);
const inv3 = m => { const [a, b, c] = m, x = cross(b, c), y = cross(c, a), z = cross(a, b), d = 1/dot(a, x); return [0, 1, 2].map(i => [x[i]*d, y[i]*d, z[i]*d]); };
const rotOf = ([x, y, z, w]) => [[1 - 2*(y*y + z*z), 2*(x*y - z*w), 2*(x*z + y*w)], [2*(x*y + z*w), 1 - 2*(x*x + z*z), 2*(y*z - x*w)], [2*(x*z - y*w), 2*(y*z + x*w), 1 - 2*(x*x + y*y)]];

export function makeWorld() {
  const S = [BOX.w/2, BOX.h/2, BOX.d/2], X = SHELF.w/2, Z = SHELF.d/2;
  const W = {item: null, pos: [0, 0, 0], q: [0, 0, 0, 1], v: [0, 0, 0], w: [0, 0, 0], M: 1, off: [0, 0, 0], knock: 0, still: 0, touch: 0};
  let R, Ii;                                /* 向きの行列、慣性の逆（箱の中の座標） */
  function mass() {
    const P = W.item, M = W.M = MB + P.m, c = W.off = [P.x, P.y, P.z].map(v => v*P.m/M), I = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    const pt = (m, r) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) I[i][j] += m*((i === j ? dot(r, r) : 0) - r[i]*r[j]); };
    pt(MB, c); pt(P.m, [P.x - c[0], P.y - c[1], P.z - c[2]]);
    for (let i = 0; i < 3; i++) { const a = S[(i + 1)%3], b = S[(i + 2)%3]; I[i][i] += (MB/3 + P.m*(P.r ?? .1))*(a*a + b*b); }
    Ii = inv3(I);
  }
  W.put = item => { W.item = {...item}; mass(); W.q = [0, 0, 0, 1]; R = rotOf(W.q); W.pos = add([0, S[1], .3], W.off); W.v = [0, 0, 0]; W.w = [0, 0, 0]; W.still = 0; act = null; };
  /* 中身が動いたら、箱の見た目の場所はそのままで重心だけ動かす */
  W.shift = (x, y, z) => { const c = W.center(); Object.assign(W.item, {x, y, z}); mass(); W.pos = add(c, mul(R, W.off)); W.still = 0; };
  W.center = () => add(W.pos, mul(R, W.off), -1);
  W.toWorld = l => add(W.center(), mul(R, l));
  W.normal = n => mul(R, n);
  const Iw = v => mul(R, mul(Ii, tmul(R, v)));
  function imp(r, J) { W.v = add(W.v, J, 1/W.M); W.w = add(W.w, Iw(cross(r, J))); }
  W.ray = (o, d) => {
    const O = tmul(R, add(o, W.center(), -1)), D = tmul(R, d); let t0 = -1e9, t1 = 1e9, ax = 0;
    for (let i = 0; i < 3; i++) { if (Math.abs(D[i]) < 1e-9) { if (Math.abs(O[i]) > S[i]) return null; continue; }
      let a = (-S[i] - O[i])/D[i], b = (S[i] - O[i])/D[i]; if (a > b) [a, b] = [b, a]; if (a > t0) { t0 = a; ax = i; } if (b < t1) t1 = b; }
    if (t0 > t1 || t0 < 0) return null;
    const n = [0, 0, 0]; n[ax] = -Math.sign(D[ax]); return {t: t0, l: add(O, D, t0), p: add(o, d, t0), n: mul(R, n), ln: n};
  };
  W.hit = (h, d, k = 1) => { W.still = 0; react(h); imp(add(h.p, W.pos, -1), d.map((a, i) => HIT*k*(.7*a - .3*h.n[i]))); };
  /* 撃たれると動く中身。cat は反対がわへ寝なおす、roll は撃たれたほうへ転がる、man は中から押しもどす */
  let act = null; W.on = () => {};
  function react(h) { const P = W.item; if (P.act) act = {t: P.act === 'roll' ? .02 : .45, k: P.act, x: P.act === 'roll' ? Math.sign(h.l[0] || 1)*Math.abs(P.x) : -P.x}; }
  function acts(dt) {
    if (!act || (act.t -= dt) > 0) return;
    if (act.k === 'man') { if (W.pos[1] > 0 && W.pos[2] > -.8 && W.touch) { W.still = 0; W.v = add(W.v, [0, .6, 1.7]); W.on('man'); } act = null; return; }
    const P = W.item, s = Math.sign(act.x - P.x)*dt*(act.k === 'cat' ? 3 : 4); W.shift(Math.abs(act.x - P.x) <= Math.abs(s) ? act.x : P.x + s, P.y, P.z); if (P.x === act.x) act = null;
  }
  /* 触れている点。箱の角と棚の面、棚のふちと箱の面 */
  function contacts() {
    const cs = [], c = W.center();
    for (let k = 0; k < 8; k++) { const r = mul(R, [k & 1 ? S[0] : -S[0], k & 2 ? S[1] : -S[1], k & 4 ? S[2] : -S[2]]), p = add(c, r);
      if (p[1] < .004 && p[1] > -SHELF.t && Math.abs(p[0]) < X && Math.abs(p[2]) < Z) cs.push({p, n: [0, 1, 0], d: -p[1]}); }
    for (const [o, d, L] of [[[-X, 0, -Z], [1, 0, 0], 2*X], [[-X, 0, Z], [1, 0, 0], 2*X], [[-X, 0, -Z], [0, 0, 1], 2*Z], [[X, 0, -Z], [0, 0, 1], 2*Z]]) {
      const O = tmul(R, add(o, c, -1)), D = tmul(R, d); let a = 0, b = L, no = 0;
      for (let i = 0; i < 3 && !no; i++) { const e = S[i] + .003; if (Math.abs(D[i]) < 1e-9) { if (Math.abs(O[i]) > e) no = 1; continue; }
        let s = (-e - O[i])/D[i], t = (e - O[i])/D[i]; if (s > t) [s, t] = [t, s]; a = Math.max(a, s); b = Math.min(b, t); }
      if (no || b - a < .02) continue;
      /* ふちが、下を向いた箱のどの面からめりこんだか */
      const m = add(O, D, (a + b)/2); let best = 1e9, n, ax, sg;
      for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const nw = mul(R, [0, 1, 2].map(j => j === i ? s : 0)); if (nw[1] > -.25) continue; const dp = S[i] - s*m[i]; if (dp < best) { best = dp; n = nw.map(v => -v); ax = i; sg = s; } }
      if (!n || best > .3) continue;
      for (const t of [a + .01, b - .01]) { const l = add(O, D, t); cs.push({p: add(c, mul(R, l)), n, d: S[ax] - sg*l[ax]}); }
    }
    return cs;
  }
  function sub() {
    if (W.still > .25) return;
    W.v[1] -= G*DT; const cs = contacts(); W.touch = cs.length;
    for (const k of cs) { k.r = add(k.p, W.pos, -1); k.a = 0; k.f = [0, 0, 0];
      const vn = dot(add(W.v, cross(W.w, k.r)), k.n); if (-vn > W.knock) W.knock = -vn; k.b = Math.max(vn < -1.2 ? -.12*vn : 0, Math.min(2, Math.max(0, k.d - .004)*40));
      const rn = cross(k.r, k.n); k.m = 1/(1/W.M + dot(rn, Iw(rn))); }
    for (let it = 0; it < IT; it++) for (const k of cs) {
      let u = add(W.v, cross(W.w, k.r)); const a = Math.max(0, k.a + (k.b - dot(u, k.n))*k.m); imp(k.r, k.n.map(v => v*(a - k.a))); k.a = a;
      u = add(W.v, cross(W.w, k.r)); u = add(u, k.n, -dot(u, k.n)); const s = len(u); if (s < 1e-7) continue;
      const t = u.map(v => v/s), rt = cross(k.r, t), mt = 1/(1/W.M + dot(rt, Iw(rt))); let f = add(k.f, t, -s*mt); const fl = len(f), mx = MU*k.a; if (fl > mx) f = f.map(v => v*mx/fl);
      imp(k.r, add(f, k.f, -1)); k.f = f;
    }
    W.w = W.w.map(v => v*(1 - .15*DT)); W.pos = add(W.pos, W.v, DT);
    const [x, y, z, w] = W.q, [a, b, c] = W.w.map(v => v*DT/2), q = [x + a*w + b*z - c*y, y + b*w + c*x - a*z, z + c*w + a*y - b*x, w - a*x - b*y - c*z], l = Math.hypot(...q);
    W.q = q.map(v => v/l); R = rotOf(W.q);
    W.still = cs.length >= 3 && len(W.v) + len(W.w)*.6 < .16 ? W.still + DT : 0;
    if (W.still > .25) { W.v = [0, 0, 0]; W.w = [0, 0, 0]; }
  }
  W.step = dt => { acts(dt); for (let n = Math.round(dt*HZ); n > 0; n--) sub(); };
  W.fallen = () => W.pos[1] < -1;
  W.yaw = () => Math.atan2(R[0][2], R[2][2]);
  return W;
}
export const MUZZLE = [0, .2, 7.2];
export const dirTo = p => { const d = add(p, MUZZLE, -1), l = len(d); return d.map(v => v/l); };
