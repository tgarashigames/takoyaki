/* 動き。長さは cm、時間は秒。x=右 y=上 z=手前（背中がわ）。
   上着は点とひもの布の計算。右手は背中と上着のあいだを動き、袖に入ると、袖の輪(ring)が腕に通っていく。
   S.L = 指先から袖の付け根までの長さ（＝どれだけ通ったか）。0 なら、まだ外 */
// keys.bin：[数, 腕の通った長さ×100…, 点の場所×100…]
window.CoatKeys = a => { const n = a[0], l = [], p = new Float32Array(a.length - 1 - n); for (let i = 0; i < n; i++) l.push(a[1 + i]/100); for (let i = 0; i < p.length; i++) p[i] = a[1 + n + i]/100; return {l, p}; };
window.CoatSim = (D, ev = () => {}) => {
  const cl = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, x) => { x = cl((x - a)/(b - a), 0, 1); return x*x*(3 - 2*x); }, hyp = Math.hypot, mix = (a, b, t) => a + (b - a)*t;
  const N = D.cv.length/3, R0 = Float32Array.from(D.cv, v => v/200), X = R0.slice(), PX = R0.slice(), G = new Float32Array(N*3), im = new Float32Array(N).fill(1), nQ = D.cq.length/4, Q = D.cq;
  const [NR, NK] = D.meta.nring, ring = (j, k) => D.rr[j*NK + (k + NK)%NK], ringL = (j, k) => D.rl[j*NK + k], [nb, nbr] = D.meta.nb, BK = (i, j) => D.cb[i*nbr + j], SEG = 3;
  const [SR, ER, WR, SL, EL, WL] = D.meta.arm, L1 = hyp(...ER.map((v, i) => v - SR[i])), L2 = hyp(...WR.map((v, i) => v - ER[i])), LH = 17.3, REACH = L1 + L2 - .4, SLEEVE = (NR - 1)*SEG, FULL = L1 + L2 + LH;
  // 役割：0 身ごろ、1 右袖、2 左袖、3 えり
  const role = new Uint8Array(N); for (let i = 0; i < N; i++) role[i] = D.cu[i*3 + 2]/100; const rid = new Int8Array(N).fill(-1); for (let j = 0; j < NR; j++) for (let k = 0; k < NK; k++) rid[ring(j, k)] = j;
  const pin = i => { im[i] = 0; }; for (const i of D.rl) pin(i); for (const i of D.fl) pin(i); for (let i = 0; i < N; i++) if (role[i] === 0 && (D.cu[i*3]/200 < -18.5 || R0[i*3] < -10.5 && R0[i*3 + 1] > 1)) pin(i); for (const i of [1, 2, 3]) pin(BK(i, 0));
  const frt = new Uint8Array(N); D.fr.forEach((i, n) => { const c = n/D.meta.nf[1] | 0, j = n%D.meta.nf[1]; if (rid[i] < 0 && (j > 0 || c > 4)) frt[i] = 1; });   // 右の前身ごろ
  { const [cr, cw] = D.meta.nco; for (let r = 1; r < cr; r++) for (let c = 7; c < cw; c++) frt[D.co[r*cw + c]] = 1; }   // 前のえりも
  // 張り。たての糸、よこの糸、ななめ、折れにくさ
  const BEND = .30, BF = .10, cons = [], seen = new Set(), adj = Array.from({length: N}, () => []), dist = (a, b) => hyp(R0[a*3] - R0[b*3], R0[a*3 + 1] - R0[b*3 + 1], R0[a*3 + 2] - R0[b*3 + 2]);
  const add = (a, b, s, c, f = 1) => { const k = a < b ? a*N + b : b*N + a; if (a === b || seen.has(k)) return; seen.add(k); if (!im[a] && !im[b]) return; cons.push([a, b, dist(a, b)*f, s, c]); };
  const eg = new Map(), ek = (a, b) => a < b ? a*N + b : b*N + a;
  for (let q = 0; q < nQ; q++) { const v = [0, 1, 2, 3].map(k => Q[q*4 + k]); for (let k = 0; k < 4; k++) { const a = v[k], b = v[(k + 1)%4]; add(a, b, 1, .55); adj[a].push([b, dist(a, b)]); adj[b].push([a, dist(a, b)]); const e = ek(a, b); if (!eg.has(e)) eg.set(e, []); eg.get(e).push([a, b, v[(k + 3)%4], v[(k + 2)%4]]); } }
  for (let q = 0; q < nQ; q++) { const v = [0, 1, 2, 3].map(k => Q[q*4 + k]); add(v[0], v[2], .35, .16); add(v[1], v[3], .35, .16); }
  for (const l of eg.values()) if (l.length === 2) { const [p, q] = l, s = p[0] === q[0], c = role[p[0]] === 3 || role[p[2]] === 3; add(p[2], s ? q[2] : q[3], c ? .5 : .04, c ? .5 : BEND); add(p[3], s ? q[3] : q[2], c ? .5 : .04, c ? .5 : BEND); }
  const far = (a, b, k) => { if (a !== undefined && b !== undefined) add(a, b, 0, k); }; for (let i = 0; i < nb; i++) for (let j = 0; j < nbr; j++) { if (j + 4 < nbr) far(BK(i, j), BK(i, j + 4), BF); if (i + 4 < nb) far(BK(i, j), BK(i + 4, j), BF); } { const [fa, fb] = D.meta.nf, F = (i, j) => D.fr[i*fb + j]; for (let i = 0; i < fa; i++) for (let j = 1; j + 4 < fb; j++) far(F(i, j), F(i, j + 4), BF); }
  for (let j = 1; j < NR; j++) for (let k = 0; k < NK; k++) { if (j + 4 < NR) far(ring(j, k), ring(j + 4, k), BF*1.2); if (k < NK/2) add(ring(j, k), ring(j, k + 9), 0, .22, .66); add(ring(j, k), ring(j, k + 5), 0, .16, .72); }
  for (let i = cons.length - 1; i > 0; i--) { const j = (i*7919 + 13)%(i + 1); [cons[i], cons[j]] = [cons[j], cons[i]]; }
  const M = cons.length, CA = Int32Array.from(cons, c => c[0]*3), CB = Int32Array.from(cons, c => c[1]*3), CL = Float32Array.from(cons, c => c[2]), CS = Float32Array.from(cons, c => c[3]), CC = Float32Array.from(cons, c => c[4]);
  // 左肩からの、布にそった長さ。のびすぎを止める
  const geo = new Float32Array(N).fill(1e9), par = new Int32Array(N).fill(-1); { const q = []; for (let i = 0; i < N; i++) if (!im[i] && role[i] === 0 && R0[i*3 + 1] > -16) { geo[i] = 0; par[i] = i; q.push(i); } while (q.length) { let b = 0; for (let i = 1; i < q.length; i++) if (geo[q[i]] < geo[q[b]]) b = i; const a = q.splice(b, 1)[0]; for (const [c, d] of adj[a]) if (geo[a] + d < geo[c] - 1e-4) { if (geo[c] > 1e8) q.push(c); geo[c] = geo[a] + d; par[c] = par[a]; } } }
  // 体の背中がわの高さ
  const [hx, hy, HW, HH] = D.meta.hm0, hmz = (x, y) => { x = cl(x - hx, 0, HW - 1.001); y = cl(y - hy, 0, HH - 1.001); const i = x | 0, j = y | 0, f = x - i, g = y - j, a = D.hm[j*HW + i], b = D.hm[j*HW + i + 1], c = D.hm[(j + 1)*HW + i], d = D.hm[(j + 1)*HW + i + 1]; return ((a*(1 - f) + b*f)*(1 - g) + (c*(1 - f) + d*f)*g)/100; };
  // 袖の輪の、もとの形（腕の中心から見た、外・手前・上への差）
  const RO = new Float32Array(NR*NK*3); { for (let j = 0; j < NR; j++) { let c = [0, 0, 0]; for (let k = 0; k < NK; k++) for (let m = 0; m < 3; m++) c[m] += R0[ring(j, k)*3 + m]/NK; for (let k = 0; k < NK; k++) { const o = (j*NK + k)*3, i = ring(j, k)*3; for (let m = 0; m < 3; m++) RO[o + m] = R0[i + m] - c[m]; } } }
  const thk = new Float32Array(N); for (let j = 1; j < NR; j++) for (let k = 0; k < NK; k++) { const q = (j*NK + k)*3; thk[ring(j, k)] = .9 + .9*RO[q + 2]/(hyp(RO[q], RO[q + 2]) || 1); }
  const wall = []; for (let j = 1; j < NR; j++) { for (let k = 0; k < NK; k++) { const q = (j*NK + k)*3; if (RO[q + 2] < 1.2) continue; let b = -1, m = 9; for (let n = 0; n < NK; n++) { const p = (j*NK + n)*3; if (RO[p + 2] < -.8 && Math.abs(RO[p] - RO[q]) < m) { m = Math.abs(RO[p] - RO[q]); b = n; } } if (b >= 0) wall.push([ring(j, k)*3, ring(j, b)*3, j]); } }
  const R00 = [0, 0, 0]; for (let k = 0; k < NK; k++) for (let m = 0; m < 3; m++) R00[m] += R0[ring(0, k)*3 + m]/NK;
  // 布の計算（src/drape.js）で出しておいた、腕の通った長さごとの形。ここへゆるく引く。袖の付け根がずれたぶんは、近い布ほどついてくる
  const KL = D.keys ? D.keys.l : [0], KN = KL.length, KP = D.keys ? D.keys.p : D.start || R0, KC = Array.from({length: KN}, (_, q) => { const c = [0, 0, 0]; for (let k = 0; k < NK; k++) for (let m = 0; m < 3; m++) c[m] += KP[q*N*3 + ring(0, k)*3 + m]/NK; return c; }), HT = new Float32Array(N*3), hwt = new Float32Array(N), near = new Float32Array(N), tuckd = new Uint8Array(N);
  { const d = new Float32Array(N).fill(1e9), q = []; for (let k = 0; k < NK; k++) { d[ring(0, k)] = 0; q.push(ring(0, k)); } while (q.length) { let b = 0; for (let i = 1; i < q.length; i++) if (d[q[i]] < d[q[b]]) b = i; const a = q.splice(b, 1)[0]; for (const [c, l] of adj[a]) if (d[a] + l < d[c] - 1e-4) { if (d[c] > 1e8) q.push(c); d[c] = d[a] + l; } }
    for (let i = 0; i < N; i++) { near[i] = im[i] ? Math.exp(-((d[i]/24)**2)) : 0; hwt[i] = im[i] && rid[i] < 0 ? 1 : rid[i] === 0 ? .8 : rid[i] > 0 && role[i] === 1 ? .35 : 0; } }
  function guide(c) { const L = Math.max(0, S.mode === 'in' ? Math.min(S.L, mix(21, 61, ss(11.5, 18.5, c[0]))) : S.L);   // 腕が右へ出るまでは、前身ごろは開いたまま
    let q = 0; while (q < KN - 2 && KL[q + 1] < L) q++; const q1 = Math.min(q + 1, KN - 1), f = q1 > q ? cl((L - KL[q])/(KL[q1] - KL[q]), 0, 1) : 0, a = q*N*3, b = q1*N*3, e = [0, 1, 2].map(m => cl(c[m] - mix(KC[q][m], KC[q1][m], f), -14, 14)); for (let i = 0; i < N; i++) { const o = i*3, w = near[i]; for (let m = 0; m < 3; m++) HT[o + m] = mix(KP[a + o + m], KP[b + o + m], f) + e[m]*w; } }
  const S = {under: 0}, A = {p: [], cum: []};    // A=腕の線：指先から肩まで
  const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], nz = a => { const l = hyp(a[0], a[1], a[2]) || 1; return [a[0]/l, a[1]/l, a[2]/l]; }, dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2], cross = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
  // 指先 T と向き ang（画面の上での角度、0=下、+は右）から、手首、ひじを決める
  function ik() {
    const s = [SR[0] + S.sh[0], SR[1] + S.sh[1], SR[2] + S.sh[2]], u = nz([Math.sin(S.ang), -Math.cos(S.ang), S.tz]); let w = [S.H[0] - u[0]*LH, S.H[1] - u[1]*LH, S.z - u[2]*LH]; w[2] = Math.max(w[2], S.wz);
    let d = sub3(w, s), l = hyp(...d); if (l > REACH) { d = d.map(v => v*REACH/l); w = [s[0] + d[0], s[1] + d[1], s[2] + d[2]]; l = REACH; } if (l < 9) { d = nz(d).map(v => v*9); l = 9; w = [s[0] + d[0], s[1] + d[1], s[2] + d[2]]; }
    const n = nz(d), a = (L1*L1 - L2*L2 + l*l)/(2*l), h = Math.sqrt(Math.max(L1*L1 - a*a, 0)); let p = [.62, -.55, mix(.35, .85, ss(8, 28, w[0]))]; const k = dot(p, n); p = nz([p[0] - n[0]*k, p[1] - n[1]*k, p[2] - n[2]*k]);
    const e = [s[0] + n[0]*a + p[0]*h, s[1] + n[1]*a + p[1]*h, s[2] + n[2]*a + p[2]*h], f = [w[0] + u[0]*LH, w[1] + u[1]*LH, w[2] + u[2]*LH]; S.s = s; S.e = e; S.w = w; S.u = u; S.tip = f;
    // なめらかな線にして、指先からの長さで引けるようにする
    const P = [f, [w[0] + u[0]*7, w[1] + u[1]*7, w[2] + u[2]*7], w, e, s], q = []; const seg = (a, b, n) => { for (let i = 0; i < n; i++) q.push([mix(a[0], b[0], i/n), mix(a[1], b[1], i/n), mix(a[2], b[2], i/n)]); }; seg(P[0], P[1], 5); seg(P[1], P[2], 4); seg(P[2], P[3], 11); seg(P[3], P[4], 11); q.push(P[4].slice());
    for (let it = 0; it < 4; it++) { let pr = q[0]; for (let i = 1; i < q.length - 1; i++) { const c = q[i], o = c.slice(); for (let m = 0; m < 3; m++) c[m] = (pr[m] + 2*c[m] + q[i + 1][m])/4; pr = o; } }
    A.p = q; A.cum[0] = 0; for (let i = 1; i < q.length; i++) A.cum[i] = A.cum[i - 1] + hyp(...sub3(q[i], q[i - 1])); A.len = A.cum[q.length - 1];
  }
  const at = d => { const c = A.cum, n = c.length; if (d <= 0) { const t = nz(sub3(A.p[0], A.p[1])); return [A.p[0][0] - t[0]*d, A.p[0][1] - t[1]*d, A.p[0][2] - t[2]*d]; } if (d >= A.len) { const t = nz(sub3(A.p[n - 1], A.p[n - 3])), e = d - A.len; return [A.p[n - 1][0] + t[0]*e, A.p[n - 1][1] + t[1]*e, A.p[n - 1][2] + t[2]*e]; } let i = 1; while (c[i] < d) i++; const f = (d - c[i - 1])/(c[i] - c[i - 1] || 1), a = A.p[i - 1], b = A.p[i]; return [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)]; };
  const rad = d => d < 7 ? mix(1.2, 3.6, ss(-1, 7, d)) : d < 17 ? mix(3.6, 3.0, ss(9, 17, d)) : d < 40 ? mix(3.0, 5.2, ss(17, 38, d)) : mix(5.2, 6.4, ss(40, 58, d));
  function reset(o = {}) {
    Object.assign(S, {H: [29.5, -47], V: [0, 0], want: [29.5, -47], ang: -.1, z: 6, tz: .05, wz: -4, sh: [0, 0, 0], L: 0, under: 0, inT: 0, tw: 0, td: [0, -1, 0], jam: 0, slip: 0, slipV: 0, seat: 0, mode: 'find', snags: 0, falls: 0, knocks: 0, misses: 0, missed: true, knT: 0, stuck: false, atCuff: false, off: 0, dL: 0, outT: 0, fallT: 0, t: 0, pull: 0, swing: 0, tail: [0, -1], mouth: [0, 0], md: [0, -1], push: 0, open: 0, cuff: 0, load: 0, pain: 0, said: false, ouch: 0, ouchT: 0, keep: 0, shr: 0, shake: 0, kink: 0, th: 0, thv: 0, vx0: 0, k1: Math.random() < .5 ? -.85 : 1, k2: Math.random() < .5 ? -1 : .85}, o); ik();
    if (D.start) { X.set(D.start); PX.set(D.start); } S.mouth0 = KC[0];
  }
  const cen = (j, o = [0, 0, 0]) => { o[0] = o[1] = o[2] = 0; for (let k = 0; k < NK; k++) { const i = ring(j, k)*3; o[0] += X[i]/NK; o[1] += X[i + 1]/NK; o[2] += X[i + 2]/NK; } return o; };
  const cenAt = l => { const j = cl(l/SEG, 0, NR - 1.001), a = j | 0, f = j - a, p = cen(a), q = cen(a + 1); return [mix(p[0], q[0], f), mix(p[1], q[1], f), mix(p[2], q[2], f)]; };
  // 身ごろの高さの地図：袖は、身ごろの手前にのる
  const GX = -36, GY = -118, GC = 3, GW = 32, GH = 46, gz = new Float32Array(GW*GH), gb = new Float32Array(GW*GH);
  function layer() { gz.fill(-40); gb.fill(99); for (let q = 0; q < nQ; q++) { if (role[Q[q*4]] || role[Q[q*4 + 1]] || role[Q[q*4 + 2]] || role[Q[q*4 + 3]] || rid[Q[q*4]] >= 0 && rid[Q[q*4 + 1]] >= 0) continue; let x = 0, y = 0, z = 0; for (let k = 0; k < 4; k++) { const i = Q[q*4 + k]*3; x += X[i]/4; y += X[i + 1]/4; z += X[i + 2]/4; put(X[i], X[i + 1], X[i + 2]); } put(x, y, z); if (!frt[Q[q*4]] && !frt[Q[q*4 + 1]] && !frt[Q[q*4 + 2]] && !frt[Q[q*4 + 3]] && im[Q[q*4]]) { low(x, y, z); for (let k = 0; k < 4; k++) { const i = Q[q*4 + k]*3; low(X[i], X[i + 1], X[i + 2]); } } } }
  function put(x, y, z) { const i = Math.round((x - GX)/GC), j = Math.round((y - GY)/GC); if (i >= 0 && j >= 0 && i < GW && j < GH) { const k = j*GW + i; if (z > gz[k]) gz[k] = z; } }
  function low(x, y, z) { const i = Math.round((x - GX)/GC), j = Math.round((y - GY)/GC); if (i >= 0 && j >= 0 && i < GW && j < GH) { const k = j*GW + i; if (z < gb[k]) gb[k] = z; } }
  const und = (x, y) => gb[cl(Math.round((y - GY)/GC), 0, GH - 1)*GW + cl(Math.round((x - GX)/GC), 0, GW - 1)];
  const lay = (x, y) => { const i = cl((x - GX)/GC, 0, GW - 1.01), j = cl((y - GY)/GC, 0, GH - 1.01), a = i | 0, b = j | 0, f = i - a, g = j - b, k = b*GW + a; return Math.min(1e3, (gz[k]*(1 - f) + gz[k + 1]*f)*(1 - g) + (gz[k + GW]*(1 - f) + gz[k + GW + 1]*f)*g); };
  const SUB = 7, hist = [];
  function cloth(dt) {
    const h = dt/SUB, da = Math.exp(-h*(S.mode === 'fall' ? 2.5 : LV.air)), g = -981*h*h*.8; layer();
    // 左肩：ずり落ちると、下と外へ
    const sl = S.slip, sx = -1.2*sl, sy = -7.5*sl - .5; for (let i = 0; i < N; i++) if (!im[i]) { const o = i*3; X[o] = PX[o] = R0[o] + sx; X[o + 1] = PX[o + 1] = R0[o + 1] + sy; X[o + 2] = PX[o + 2] = R0[o + 2] + .4*sl; }
    // 袖の輪の行き先
    const T = tgt, on = S.L > 0; let nT = 0; if (on) { const tl = S.td; for (let j = 0; j < NR; j++) { let d = S.L - j*SEG; if (d < 0) d *= 1 - .62*S.jam; if (d < -AH) break; nT = j + 1; let c, t; if (d >= 0) { c = at(d); t = nz(sub3(at(d - 2), at(d + 2))); const m = ss(6, 0, d); t = nz([mix(t[0], tl[0], m*.5), mix(t[1], tl[1], m*.5), mix(t[2], tl[2], m*.5)]); } else { c = [S.tip[0] - tl[0]*d, S.tip[1] - tl[1]*d, S.tip[2] - tl[2]*d]; t = tl; }
      let zz = [0, 0, 1], k = dot(zz, t); zz = nz([zz[0] - t[0]*k, zz[1] - t[1]*k, zz[2] - t[2]*k]); let xx = cross(zz, t); const w = S.tw*(1 - ss(14, 46, S.L)), cw = Math.cos(w), sw = Math.sin(w), x2 = xx.map((v, m) => v*cw + zz[m]*sw), z2 = zz.map((v, m) => v*cw - xx[m]*sw);
      const inn = ss(0, 4, S.inT*12); T.w[j] = (d >= 0 ? ss(-3, 3, d)*.5 + .5 : ss(-AH, -1, d)*.5)*(j === 0 ? .6 : 1)*inn; T.r[j] = d >= -1 ? rad(d) + .5 : 0; T.c.set(c, j*3); T.t.set(t, j*3); T.z.set(z2, j*3); T.x.set(x2, j*3); } }
    // 腕と手を、画面に平らな影として押し当てる
    guide(on ? tgt.c : S.mouth0); const hold = (on ? LV.lead : LV.hold)*(S.mode === 'fall' ? ss(.4, 1, S.fallT) : 1);
    const caps = [[S.tip, at(8), 1.3, 3.0], [at(8), S.w, 3.3, 2.7], [S.w, S.e, 2.9, 4.4], [S.e, S.s, 4.6, 5.8]]; if (on) caps.push([S.tip, [S.tip[0] + S.td[0]*17, S.tip[1] + S.td[1]*17, S.tip[2] - 1], 3.2, 4.2]); const hvx = S.V[0]*h, hvy = S.V[1]*h;
    for (let it = 0; it < SUB; it++) {
      for (let i = 0; i < N; i++) if (im[i]) { const o = i*3; for (let m = 0; m < 3; m++) { const x = X[o + m]; let v = (x - PX[o + m])*(role[i] === 3 && !on ? da*.45 : da); v = cl(v, -1.3, 1.3); PX[o + m] = x; X[o + m] = x + v + (m === 1 ? g : m === 2 && rid[i] > 0 ? g*.45 : 0); } }
      for (let c = 0; c < M; c++) { const a = CA[c], b = CB[c], dx = X[b] - X[a], dy = X[b + 1] - X[a + 1], dz = X[b + 2] - X[a + 2], l = Math.sqrt(dx*dx + dy*dy + dz*dz) + 1e-6, e = l - CL[c], wa = im[a/3 | 0], wb = im[b/3 | 0], k = (e > 0 ? CS[c] : CC[c])*e/l/(wa + wb); X[a] += dx*k*wa; X[a + 1] += dy*k*wa; X[a + 2] += dz*k*wa; X[b] -= dx*k*wb; X[b + 1] -= dy*k*wb; X[b + 2] -= dz*k*wb; }
      if (on) for (let j = 0; j < nT; j++) { const w = T.w[j]*.30, cx = T.c[j*3], cy = T.c[j*3 + 1], cz = T.c[j*3 + 2], tx = T.t[j*3], ty = T.t[j*3 + 1], tz = T.t[j*3 + 2]; for (let k = 0; k < NK; k++) { const o = ring(j, k)*3, q = (j*NK + k)*3, rx = RO[q], rz = RO[q + 2], s = .92; const gx = cx + (T.x[j*3]*rx + T.z[j*3]*rz)*s, gy = cy + (T.x[j*3 + 1]*rx + T.z[j*3 + 1]*rz)*s + (j === 0 ? RO[q + 1]*.6 : 0), gz_ = cz + (T.x[j*3 + 2]*rx + T.z[j*3 + 2]*rz)*s; X[o] += (gx - X[o])*w; X[o + 1] += (gy - X[o + 1])*w; X[o + 2] += (gz_ - X[o + 2])*w;
        // 腕より内がわへは入らない
        let ex = X[o] - cx, ey = X[o + 1] - cy, ez = X[o + 2] - cz; const al = ex*tx + ey*ty + ez*tz; ex -= al*tx; ey -= al*ty; ez -= al*tz;
        // 輪のへこみ（腕をまたいで反対がわに残った布）は、正しい側へまわす
        { const px = T.x[j*3]*rx + T.z[j*3]*rz, py = T.x[j*3 + 1]*rx + T.z[j*3 + 1]*rz, pz = T.x[j*3 + 2]*rx + T.z[j*3 + 2]*rz, pl = Math.sqrt(px*px + py*py + pz*pz) + 1e-5, el = Math.sqrt(ex*ex + ey*ey + ez*ez) + 1e-5, cs = (ex*px + ey*py + ez*pz)/(pl*el); if (T.r[j] > 0 && cs < .6) { const f = (S.mode === 'in' ? LV.dent : 0)*T.w[j]*(.6 - cs), n = Math.max(T.r[j], el)/pl, mx = (px*n - ex)*f, my = (py*n - ey)*f, mz = (pz*n - ez)*f; X[o] += mx; X[o + 1] += my; X[o + 2] += mz; PX[o] += mx*.9; PX[o + 1] += my*.9; PX[o + 2] += mz*.9; ex += mx; ey += my; ez += mz; } }
        const r = Math.sqrt(ex*ex + ey*ey + ez*ez) + 1e-5, need = T.r[j]*T.w[j]; if (r < need) { const f = (need - r)/r; X[o] += ex*f; X[o + 1] += ey*f; X[o + 2] += ez*f; } } }
      if (S.mode === 'fall' && S.fallT > .3 && D.start) { const w = ss(.3, .9, S.fallT)*.035; for (let i = 0; i < N; i++) if (im[i]) { const o = i*3; for (let m = 0; m < 3; m++) { const e = (D.start[o + m] - X[o + m])*w; X[o + m] += e; PX[o + m] += e*.9; } } }
      if (S.seat > 0) { const w = S.seat*.05; for (let i = 0; i < N; i++) if (im[i] && rid[i] < 0 || rid[i] === 0) { const o = i*3; for (let m = 0; m < 3; m++) X[o + m] += (R0[o + m] - X[o + m])*w; } }
      if (hold > 0) for (let i = 0; i < N; i++) if (hwt[i] > 0 && !(on && rid[i] >= 0)) { const o = i*3, w = hwt[i]*hold; for (let m = 0; m < 3; m++) { const e = (HT[o + m] - (m === 1 ? 7.5*S.slip : 0) - X[o + m])*w; X[o + m] += e; PX[o + m] += e*.9; } }
      for (const [a, b, j] of wall) { if (on && S.L - j*SEG > 3) continue; const e = 1.5 - (X[a + 2] - X[b + 2]); if (e > 0) { X[a + 2] += e*.5; X[b + 2] -= e*.5; PX[a + 2] += e*.45; PX[b + 2] -= e*.45; } }
      for (let i = 0; i < N; i++) if (im[i]) {
        const o = i*3, r = rid[i], thr = on && r >= 0 && r < nT; let x = X[o], y = X[o + 1], z = X[o + 2];
        if (geo[i] < 1e8 && !thr && !on) { const p = par[i]*3, dx = x - X[p], dy = y - X[p + 1], dz = z - X[p + 2], l = Math.sqrt(dx*dx + dy*dy + dz*dz), m = geo[i]*1.02 + .3; if (l > m) { const f = m/l, q = .85; const nx = X[p] + dx*f, ny = X[p + 1] + dy*f, nz_ = X[p + 2] + dz*f; PX[o] += (nx - x)*q; PX[o + 1] += (ny - y)*q; PX[o + 2] += (nz_ - z)*q; x = nx; y = ny; z = nz_; } }
        const fr = frt[i]; let zb = fr ? -15 : hmz(x, y) + (thr ? .3 : 1.3) + (thr ? 0 : thk[i]), hit = 0; if (r > 0 && !thr) { const q = lay(x, y) + .6 + thk[i]; if (q > zb && q < zb + 14) zb = Math.max(zb, Math.min(q, z + LV.lift)); }
        if (!thr && !(r > 0 && on) && !tuckd[i]) for (let c = 0; c < caps.length; c++) { const [a, b, r0, r1] = caps[c], bx = b[0] - a[0], by = b[1] - a[1], l2 = bx*bx + by*by + .01, t = cl(((x - a[0])*bx + (y - a[1])*by)/l2, 0, 1), qx = x - a[0] - bx*t, qy = y - a[1] - by*t, R = mix(r0, r1, t) + .5, d2 = qx*qx + qy*qy, W = R + 2.2; if (d2 < W*W) { const zc = mix(a[2], b[2], t), d = Math.sqrt(d2), top = d < R*.8 ? zc + thk[i] + Math.sqrt(R*R - d2) : zc + R*.6 - (d - R*.8)*1.35 + thk[i]; if (on) { const da = c > 3 ? -1 : CD[c] + CD[c + 4]*t; if (c > 3 || da < S.L - 1) { const lo = Math.max(zc - R*.75, hmz(x, y) + .6); if (d < R && z > lo) { PX[o + 2] += (lo - z)*.9; z = lo; } continue; } } if (z < top) { const e = (top - z)*LV.armz; PX[o + 2] += e*LV.dead; z += e; if (c < 2) hit = Math.max(hit, 1 - d/W); } } }   // 袖に入った所では、身ごろは手の下
        if (z < zb) { const e = (zb - z)*(R0[o + 1] > 0 ? LV.neck : 1); PX[o + 2] += e*LV.dead; z += e; const f = .06; x -= (x - PX[o])*f; y -= (y - PX[o + 1])*f; } if (z < (fr ? -15 : -9)) z = fr ? -15 : -9;
        if (hit > 0) { const f = hit*(on ? .10 : LV.rub); x += (hvx - (x - PX[o]))*f; y += (hvy - (y - PX[o + 1]))*f; }
        X[o] = x; X[o + 1] = y; X[o + 2] = z;
      }
    }
  }
  const CD = [0, 8, LH, LH + L2, 8, LH - 8, L2, L1];   // 指先からの長さ
  const tgt = {w: new Float32Array(NR), r: new Float32Array(NR), c: new Float32Array(NR*3), t: new Float32Array(NR*3), x: new Float32Array(NR*3), z: new Float32Array(NR*3)};
  const AH = 15;
  // ---- 手と袖のやりとり。長さは cm、角度はラジアン
  // enterR=袖の付け根とみなす近さ enterA=入る向きのゆるさ fast=これより速いと布がつまる ok=押す向きのずれの許し jam=1cm 押すごとに布がつまる量 cuff=袖口を押しぬく時間
  const LV = {air: 9, dead: .95, rub: .06, lift: .1, armz: .5, neck: .45, tuck: .25, hold: .06, lead: .10, ache: .50, hurt: .50, jerk: .55, heal: .55, pass: .60, climb: 1.5, enterR: 4.6, enterA: .95, side: .6, fast: 34, knock: 70, ok: .40, jam0: .008, jamA: .30, jamV: .085, kink: 1.1, swing: 6.2, damp: .38, trail: .034, back: .13, rest: .55, slip: .045, cuff: .50, span: 43.5, dent: .25};
  // 背中へ回すほど、上へ上げるほどきつい。腰のあたりなら楽
  const strain = (x, y) => x > 15 ? 0 : ss(15, 6, x)*(.20 + .62*ss(11, -9, x) + .62*ss(-44, -20, y))*(1 - .55*ss(6, 26, S.L));
  function joint(dt, sp) {
    const l = S.load = strain(S.H[0], S.H[1]), k = S.mode === 'find' || S.mode === 'in' ? 1 : 0;
    if (k && l > LV.ache) S.pain += dt*((l - LV.ache)*LV.hurt + Math.max(0, sp - 42)/42*l*LV.jerk + Math.hypot(S.want[0] - S.H[0], S.want[1] - S.H[1])*.05*l); else S.pain -= dt*LV.heal*(l < .3 ? 1 : .55); S.pain = cl(S.pain, 0, 1);
    if (S.pain > .42 && !S.said) { S.said = true; ev('ache'); } if (S.pain < .2) S.said = false;
    if (S.pain >= 1 && k) { S.ouch++; S.mode = 'ouch'; S.ouchT = 0; S.keep = S.L; ev('ouch'); }
    // 肩がすくみ、ふるえる
    const t = S.t*44, tr = S.pain*S.pain*.34 + (S.mode === 'ouch' ? .5*Math.exp(-S.ouchT*3) : 0), q = 1 - Math.exp(-dt*9), up = S.mode === 'ouch' ? 4.2*Math.exp(-S.ouchT*1.6) : 2.9*S.pain + 1.0*l;
    S.shr += (up - S.shr)*q; S.sh[0] = -.25*S.shr + tr*Math.sin(t*1.13); S.sh[1] = S.shr + tr*Math.sin(t); S.sh[2] = .35*S.shr; S.shake = tr;
  }
  function hand(dt) {
    // 指の行き先を、おくれて追う
    const k = 1 - Math.exp(-dt*16), ox = S.H[0], oy = S.H[1]; let dx = (S.want[0] - S.H[0])*k, dy = (S.want[1] - S.H[1])*k; const mv = 170*dt, l = hyp(dx, dy); if (l > mv) { dx *= mv/l; dy *= mv/l; }
    if (S.L > 0 && (S.mode === 'in')) { const f = dx*S.tail[0] + dy*S.tail[1]; if (f > 0) { const h = S.stuck ? .22 : S.L >= SLEEVE - 2.6 ? .16 : 1 - .55*S.jam; dx -= S.tail[0]*f*(1 - h); dy -= S.tail[1]*f*(1 - h); } }   // つまるほど、重い
    if (S.mode !== 'ouch') { const l0 = S.load, l1 = strain(S.H[0] + dx*3, S.H[1] + dy*3); if (l1 > l0) { const g = mix(1, .30, ss(.45, 1.15, l0) ) * (1 - .35*S.pain); dx *= g; dy *= g; } }   // 関節の限界に近いほど、重くて動かない
    S.H[0] += dx + S.shake*.5*Math.sin(S.t*47); S.H[1] += dy + S.shake*.5*Math.sin(S.t*53 + 1); { const lo = S.L > 0 ? -17 : mix(-11, -4, ss(-22, -8, S.H[1])); if (S.H[0] < lo) S.H[0] = lo; }
    const c0 = cen(0), c3 = cen(3), md = nz([c3[0] - c0[0], c3[1] - c0[1], 0]); S.mouth = c0; S.md = md; const sp = hyp(S.V[0], S.V[1]);
    // 手の向き
    let ta; const fa = Math.atan2(S.w[0] - S.e[0], -(S.w[1] - S.e[1])), da = hyp(S.H[0] - c0[0], S.H[1] - c0[1]);
    if (S.L <= 0) { const m = Math.atan2(S.V[0], -S.V[1]), q = ss(8, 40, sp); ta = fa*.55; ta = mix(ta, cl(m, fa - .3, fa + 1.6), q*.6); ta = mix(ta, Math.atan2(md[0], -md[1]), ss(13, 5, da)*.7); }
    else ta = Math.atan2(S.tail[0], -S.tail[1])*.8;
    S.ang += (cl(ta, -1.9, 1.5) - S.ang)*(1 - Math.exp(-dt*7));
    // 手の高さ：背中と上着のあいだ
    const zt = Math.max(hmz(S.H[0], S.H[1]), hmz(S.H[0] - Math.sin(S.ang)*9, S.H[1] + Math.cos(S.ang)*9), -3) + 2.6 + 6.5*ss(0, 7, S.L); S.z += (zt - S.z)*(1 - Math.exp(-dt*12)); S.wz = Math.max(hmz(S.w[0], S.w[1]), -5) + 3.2;
    ik(); S.H[0] = S.tip[0]; S.H[1] = S.tip[1]; S.V[0] = mix(S.V[0], (S.H[0] - ox)/dt, .5); S.V[1] = mix(S.V[1], (S.H[1] - oy)/dt, .5);
    // さわっていない間に行き先が離れすぎないように
    const gx = S.want[0] - S.H[0], gy = S.want[1] - S.H[1], gl = hyp(gx, gy); if (gl > 5) { S.want[0] = S.H[0] + gx*5/gl; S.want[1] = S.H[1] + gy*5/gl; }
    return [S.H[0] - ox, S.H[1] - oy];
  }
  // 入った瞬間の、袖のねじれを覚えておく（着るほど、ほどける）
  function enter() { S.L = .5; S.inT = 0; S.mode = 'in'; const m = S.md; S.th = cl(Math.atan2(m[0], -m[1]), -.9, .9); S.thv = 0; S.vx0 = S.V[0]; S.td = nz([m[0], m[1], 0]); S.tail = [m[0], m[1]]; let a = 0, b = 0; const t = S.td, zz = [0, 0, 1], xx = cross(zz, t); for (let j = 1; j < 5; j++) { const c = cen(j); for (let k = 0; k < NK; k++) { const i = ring(j, k)*3, q = (j*NK + k)*3, e = [X[i] - c[0], X[i + 1] - c[1], X[i + 2] - c[2]], ex = dot(e, xx), ez = dot(e, zz), rx = RO[q], rz = RO[q + 2]; a += rx*ex + rz*ez; b += rx*ez - rz*ex; } } S.tw = Math.atan2(b, a); ev('enter'); }
  function rule(d, dt) {
    const sp = hyp(S.V[0], S.V[1]);
    if (S.L <= 0) {
      const m = S.mouth, r = hyp(S.H[0] - m[0], S.H[1] - m[1]), sd = nz([S.md[0] - LV.side, S.md[1], 0]), an = Math.acos(cl((S.V[0]*sd[0] + S.V[1]*sd[1])/(sp || 1), -1, 1)); S.near = r;   // 右から、前身ごろの下をくぐって下へ
      if (r < LV.enterR && sp > 5 && an < LV.enterA && sp < LV.knock) enter(); else if (r < LV.enterR + 2 && sp > LV.knock && !(S.knT > S.t)) { S.knT = S.t + .5; S.knocks++; for (let j = 0; j < NR; j++) for (let k = 0; k < NK; k++) { const i = ring(j, k)*3; PX[i] -= S.V[0]*.0011*(1 + j*.05); PX[i + 1] -= S.V[1]*.0006; PX[i + 2] -= .05; } ev('knock'); }
      if (S.H[1] < m[1] - 9 && Math.abs(S.H[0] - m[0]) < 13) { if (!S.missed) { S.missed = true; S.misses++; ev('miss'); } } else if (S.H[1] > m[1] - 3) S.missed = false;
      return;
    }
    // 垂れた袖の向き th：振り子のように揺れ、横へ急ぐと遅れてついてくる。途中に2か所、曲がったところ(kink)がある
    S.inT += dt; const w = LV.swing, ax = cl((S.V[0] - S.vx0)/dt, -1500, 1500); S.vx0 = S.V[0]; S.kink = LV.kink*(S.k1*Math.exp(-(((S.L - 14)/5.5)**2)) + S.k2*Math.exp(-(((S.L - 31)/6)**2))); { const q = Math.exp(-dt/22*Math.min(1, Math.abs(S.kink)*1.5)); S.k1 *= q; S.k2 *= q; }
    S.thv += (-w*w*(S.th - S.kink) - 2*LV.damp*w*S.thv - ax*LV.trail)*dt; S.th = cl(S.th + S.thv*dt, -1.35, 1.35); S.td = [Math.sin(S.th), -Math.cos(S.th), 0]; S.tail = [S.td[0], S.td[1]];
    const a = d[0]*S.tail[0] + d[1]*S.tail[1], dl = hyp(d[0], d[1]), off = dl > .02 ? Math.acos(cl(a/dl, -1, 1)) : 0, was = S.L; S.off = off;
    const gap = hyp(S.want[0] - S.H[0], S.want[1] - S.H[1]), held = S.stuck;
    if (S.mode === 'in') {
      if (a > .01 && off < 1.35) {
        const j = a*(LV.jam0 + Math.max(0, off - LV.ok)*LV.jamA + Math.max(0, sp - LV.fast)/LV.fast*LV.jamV); if (!held) S.jam = Math.min(1, S.jam + j);
        if (S.jam >= 1 && !held) { S.stuck = true; S.snags++; S.k1 *= .86; S.k2 *= .86; ev('snag', off > .6 ? 'dir' : 'fast'); }
        if (!S.stuck) S.L += a*LV.pass*(1 - .5*S.jam)*ss(.80, .38, off); else S.slip += a*LV.slip;
      } else if (a < 0) { S.jam = Math.max(0, S.jam + a*LV.back); S.L = Math.max(S.L + a*(.05 + .5*ss(45, 80, sp)), .3); }
      else if (dl > .05) S.jam = Math.min(1, S.jam + dl*.01);
      S.jam = Math.max(0, S.jam - dt*LV.rest*(dl < .06 ? 1 : .15)); if (S.stuck && S.jam < .45) { S.stuck = false; ev('loose'); }
      // 左肩から遠くへ引っぱると、袖は腕をのぼる
      const c = at(S.L), e = hyp(c[0] + 17, c[1] - 3 + S.slip*7) - LV.span; if (e > 0) { if (!S.stuck) { S.L += Math.min(e, 5)*dt*LV.climb*(1 - S.jam); S.jam = Math.min(1, S.jam + Math.max(0, sp - LV.fast*.7)*dt*.05); } else S.slip += e*dt*.10; }
      S.pull = Math.max(0, e);
      // 袖口：いちど止まる。まっすぐ押しつづけると、ぬける
      const lim = SLEEVE - 1.5; if (S.L > 32 && !S.stuck && gap > 2.5 && off < 1) S.L += dt*1.2; if (S.L >= lim - 1.2) { S.L = Math.min(S.L, lim); const g = [S.want[0] - S.H[0], S.want[1] - S.H[1]], gg = g[0]*S.tail[0] + g[1]*S.tail[1], good = (gap > .8 && gg > gap*.72) || a > .1 && off < .7; if (!S.atCuff) { S.atCuff = true; ev('cuff'); } S.cuff = cl(S.cuff + (good && !S.stuck ? dt/LV.cuff : -dt*1.2), 0, 1); if (S.cuff >= 1) { S.mode = 'out'; S.outT = 0; ev('pop'); } }
      if (S.L < lim - 4) S.atCuff = false;
      if (S.slip >= 1) { S.falls++; S.mode = 'fall'; S.fallT = 0; ev('fall'); }
      if (!S.stuck) S.slip = Math.max(0, S.slip - dt*.05);
    }
    S.dL = S.L - was;
  }
  // 袖口をぬけたあと：腕を下ろして、肩まで着る
  function after(dt) {
    if (S.mode === 'ouch') { S.ouchT += dt; S.stuck = false; S.jam *= Math.exp(-dt*5); const out = S.keep < 9; if (out) S.L = Math.max(0, S.L - dt*60); else S.L = Math.max(S.keep - 7, S.L - dt*26); const k = 1 - Math.exp(-dt*(S.ouchT < .3 ? 13 : 5)), tx = out ? 25 : 17, ty = out ? -38 : -47; S.want[0] += (tx - S.want[0])*k; S.want[1] += (ty - S.want[1])*k; S.pain = Math.max(.25, S.pain - dt*.8); if (S.ouchT > 1.05) { S.mode = S.L > 0 ? 'in' : 'find'; S.atCuff = false; S.missed = true; } return; }
    if (S.mode === 'out') { S.outT += dt; S.jam = 0; S.stuck = false; S.L += (FULL - 1.5 - S.L)*(1 - Math.exp(-dt*(S.outT < .25 ? 9 : 5))); const k = 1 - Math.exp(-dt*5); S.want[0] += (25.5 - S.want[0])*k; S.want[1] += (-62 - S.want[1])*k; S.seat = ss(.15, .9, S.outT); S.slip *= Math.exp(-dt*5); if (S.outT > .95) { S.mode = 'done'; ev('done'); } }
    else if (S.mode === 'done') { S.outT += dt; S.L += (FULL - 1.5 - S.L)*(1 - Math.exp(-dt*5)); }
    else if (S.mode === 'fall') { S.fallT += dt; S.L = Math.max(0, S.L - dt*150); S.jam *= Math.exp(-dt*6); S.stuck = false; S.slip = S.fallT < .35 ? Math.min(1.35, S.slip + dt*1.6) : S.slip + (.12 - S.slip)*(1 - Math.exp(-dt*5)); S.want[0] += (22 - S.want[0])*(1 - Math.exp(-dt*5)); S.want[1] += (-40 - S.want[1])*(1 - Math.exp(-dt*5)); if (S.fallT > 1.1) { S.L = 0; S.mode = 'find'; S.atCuff = false; S.missed = true; S.cuff = 0; ev('again'); } }
  }
  function step(dt) { S.t += dt; const d = hand(dt); joint(dt, hyp(S.V[0], S.V[1])); if (S.mode === 'find' || S.mode === 'in') rule(d, dt); else after(dt); if (S.L <= 0) S.under = S.mode === 'ouch' ? S.under*Math.exp(-dt*6) : 0; else S.under = Math.max(S.under, ss(22, 34, S.L)*.999); if (S.mode === 'fall') S.under = ss(22, 34, S.L); cloth(dt); }
  reset(); return {S, X, PX, HT, hwt, lay, R0, N, step, cloth, hand, reset, LV, ring, NR, NK, cen, cenAt, at, A, cons: M, C: [CA, CB, CL, CS, CC], geo, im, hmz, role, rid, consts: {SLEEVE, FULL, L1, L2, LH}};
};
