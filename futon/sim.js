/* 動き。長さは cm、x=右、y=奥、z=上。カバーは x -75..75、y 0..210 で、口は手前（y=0）。
   カバーの上の布 P（NU×NV）だけを布として解く。中の布団 D（DU×DV）は、カバーの中を平らにすべる布として解き、厚み T にして上の布を持ちあげる。
   つまんでいる所 S.pinch も、上の布を持ちあげる。振っている間は、T はカバーの布目（u,v）にのっている */
window.FutonSim = on => {
  const W = 150, L = 210, NU = 37, NV = 51, SU = W/(NU - 1), SV = L/(NV - 1), N = NU*NV, DU = 19, DV = 27, DW = 154, DL = 208, dU = DW/(DU - 1), dV = DL/(DV - 1), M = DU*DV;
  const GX = 41, GY = 73, G = 4, X0 = -80, Y0 = -72, T0 = 10.5, LOOSE = 1.02;
  const P = new Float32Array(N*3), Q = new Float32Array(N*3), V = new Float32Array(N*3), Nn = new Float32Array(N*3), D = new Float32Array(M*2), E = new Float32Array(M*2), Vd = new Float32Array(M*2);
  const T = new Float32Array(GX*GY), H = new Float32Array(GX*GY), mass = new Float32Array(M), cl = (v, a, b) => v < a ? a : v > b ? b : v, hyp = Math.hypot, sm = (a, b, x) => { x = cl((x - a)/(b - a), 0, 1); return x*x*(3 - 2*x); };
  // すみ：0=奥左 1=奥右 2=手前左 3=手前右
  const CI = [(DV - 1)*DU, M - 1, 0, DU - 1], TIP = [[-W/2 + 1.5, L - 1.5], [W/2 - 1.5, L - 1.5], [-W/2 + 1.5, 8], [W/2 - 1.5, 8]];
  const LV = {seat: 5, magnet: 9, safe: 130, yank: 13, out: 40, slip: 60, visc: 9, mu: 110, reach: 75, near: 18, early: .42, now: .43, lateAt: .88, fall: 36};
  const S = {P, D, T, H, NU, NV, DU, DV, GX, GY, G, X0, Y0, W, L, mode: 'in', t: 0, c: null, hand: null, pinch: 0, corners: null, hz: 0, hy: 0, shakes: 0, drops: 0};
  // 縫い目のところは綿がうすい：カバーの上からでも、中の布団のます目が分かる
  for (let j = 0; j < DV; j++) for (let i = 0; i < DU; i++) { const a = i % 6 === 0 && i && i < DU - 1, b = (j - 1) % 6 === 0 && j > 1 && j < DV - 2; mass[j*DU + i] = (a ? .42 : 1.12)*(b ? .42 : 1.12); }
  let seed = 7; const rnd = () => (seed = (seed*16807) % 2147483647)/2147483647;

  function reset(o = {}) {
    seed = o.seed || (Math.random()*1e9 | 0) + 1; S.mode = 'in'; S.t = 0; S.hand = null; S.shakes = 0; S.drops = 0; S.slips = 0; S.air = 0; S.puff = [1, 1, 1, 1]; S.airK = 0; S.pv = [0, 0, 0, 0]; S.rev = null; S.snap = null;
    const rot = (rnd() < .5 ? -1 : 1)*(.13 + .10*rnd()), sx = .62, sy = .56, ox = (rnd() - .5)*10, oy = 44 + rnd()*6;
    for (let j = 0; j < DV; j++) for (let i = 0; i < DU; i++) { // 押しこんだだけの布団。まるまって、少し曲がっている
      const k = (j*DU + i)*2, u = (i/(DU - 1) - .5)*DW, v = (j/(DV - 1) - .5)*DL, a = rot + .25*Math.sin(v*.03 + rot*9)*sm(-60, 90, v), q = 1 - .18*Math.sin(j*.9 + i*.25);
      let x = u*sx*q + 5*Math.sin(v*.07 + 2) + 2*(rnd() - .5), y = v*sy + 6*Math.sin(u*.055 + v*.04) + 2*(rnd() - .5); D[k] = ox + x*Math.cos(a) - y*Math.sin(a); D[k + 1] = oy + x*Math.sin(a) + y*Math.cos(a);
    }
    inside(); E.set(D); Vd.fill(0);
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const k = (j*NU + i)*3; P[k] = -W/2 + i*SU; P[k + 1] = j*SV; P[k + 2] = 26 + 2*rnd(); } Q.set(P); V.fill(0);
    S.corners = CI.map((id, k) => ({k, id, gap: 99, seat: false, T: 0, home: TIP[k]}));
    S.lead = {x: 0, y: 90}; S.pinch = 0; S.hv = 0; S.want = null;
    for (let i = 0; i < 40; i++) duvet(1/60); for (let i = 0; i < 70; i++) { field(); cover(1/60); } V.fill(0); gaps(true);
  }
  function inside() { for (let i = 0; i < M; i++) { const k = i*2; D[k] = cl(D[k], -W/2 + 1.5, W/2 - 1.5); D[k + 1] = cl(D[k + 1], -58, L - 1.5); if (D[k + 1] < 8 && S.mode !== 'in') D[k + 1] += (8 - D[k + 1])*.2; if (D[k + 1] < 2) D[k] = cl(D[k], -67, 67); }
    if (S.corners) for (const c of S.corners) if (c.k > 1 && c.seat) for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const k = (j*DU + (c.k === 2 ? i : DU - 1 - i))*2 + 1, m = 9 - Math.max(0, i - 3)*4.5; if (D[k] < m) D[k] += (m - D[k])*.3; } }

  // ---- 中の布団
  const drag = {id: -1, x: 0, y: 0, lag: 0}, pin = new Float32Array(M);
  function link(a, b, l, ks, kc) {
    const i = a*2, j = b*2, dx = D[j] - D[i], dy = D[j + 1] - D[i + 1], d = Math.sqrt(dx*dx + dy*dy) + 1e-6, wa = 1 - pin[a], wb = 1 - pin[b], w = wa + wb; if (w < 1e-4) return;
    const c = d > l ? (d - l)*ks : d < l*.36 ? (d - l*.36)*.5 + (l*.36 - l)*kc : (d - l)*kc, f = c/d/w; D[i] += dx*f*wa; D[i + 1] += dy*f*wa; D[j] -= dx*f*wb; D[j + 1] -= dy*f*wb;
  }
  function duvet(h) {
    if (S.mode === 'rest' && S.rt > .3 || S.mode === 'done') { Vd.fill(0); return; }
    const air = S.mode === 'shake' || S.mode === 'fall' || S.mode === 'rest' && S.rt < .3, kc = air ? .10 : .006, hd = S.hand;
    for (let i = 0; i < M*2; i++) { E[i] = D[i]; D[i] += Vd[i]*h; }
    pin.fill(0); for (const c of S.corners || []) if (c.seat) { const k = c.id*2, f = 1 - Math.exp(-h*16); pin[c.id] = 1; D[k] = E[k] + (c.home[0] - E[k])*f; D[k + 1] = E[k + 1] + (c.home[1] - E[k + 1])*f; }
    if (hd && hd.id >= 0) { pin[hd.id] = .92; const k = hd.id*2; D[k] = hd.gx; D[k + 1] = hd.gy; }
    if (air) for (const c of S.corners) if (c.go) { const k = c.id*2, r = Math.min(1, h*c.rate/Math.max(1, hyp(c.go[0] - E[k], c.go[1] - E[k + 1]))); pin[c.id] = 1; D[k] = E[k] + (c.go[0] - E[k])*r; D[k + 1] = E[k + 1] + (c.go[1] - E[k + 1])*r; }
    if (air) for (const c of S.corners) if (c.fold) { const f = 1 - Math.exp(-h*7); for (const [b, x, y] of c.fold) { pin[b] = .9; D[b*2] = E[b*2] + (x - E[b*2])*f; D[b*2 + 1] = E[b*2 + 1] + (y - E[b*2 + 1])*f; } }
    for (const c of S.corners || []) if (c.fly) { const k = c.id*2, f = 1 - Math.exp(-h*13); pin[c.id] = .97; D[k] = E[k] + (c.fly.x - E[k])*f; D[k + 1] = E[k + 1] + (c.fly.y - E[k + 1])*f; if ((c.fly.t += h) > .32 || S.hand && S.hand.c === c) c.fly = null; }
    const dg = hyp(dU, dV);
    for (let it = 0; it < 9; it++) {
      const f = it & 1;
      for (let q = 0; q < DV; q++) { const j = f ? DV - 1 - q : q; for (let r = 0; r < DU; r++) { const i = f ? DU - 1 - r : r, a = j*DU + i;
        if (i < DU - 1) link(a, a + 1, dU, .95, kc); if (j < DV - 1) link(a, a + DU, dV, .95, kc); if (i < DU - 1 && j < DV - 1) { link(a, a + DU + 1, dg*1.05, .5, kc*.5); link(a + 1, a + DU, dg*1.05, .5, kc*.5); } } }
      inside();
    }
    const mk = LV.mu*h*h*(air ? .05 : 1), vs = Math.exp(-LV.visc*h*(air ? .4 : 1));
    for (let i = 0; i < M; i++) { const k = i*2; let dx = D[k] - E[k], dy = D[k + 1] - E[k + 1]; const d = Math.sqrt(dx*dx + dy*dy); if (d < 1e-7) { Vd[k] = Vd[k + 1] = 0; continue; } const s = pin[i] > .5 ? 1 : Math.max(0, 1 - mk/d)*vs; dx *= s; dy *= s; D[k] = E[k] + dx; D[k + 1] = E[k + 1] + dy; const sp = Math.min(1, 160*h/Math.max(d, 1e-6)); Vd[k] = dx/h*sp*.86; Vd[k + 1] = dy/h*sp*.86; }
  }
  function gaps(quiet) {
    for (const c of S.corners) { const x = D[c.id*2], y = D[c.id*2 + 1]; c.gap = hyp(x - c.home[0], y - c.home[1]); if (!c.seat && !c.fly && c.gap < LV.seat && S.mode === 'in') { c.seat = true; if (S.hand && S.hand.c === c) { S.hand = null; S.want = null; } if (!quiet) { S.pv[c.k] += 5; on('seat', c.k); } } }
  }

  // ---- 指。カバーの上から、いちばん近い布団の角をつまむ。入った角（seat）は、もう動かない
  function touch(x, y) {
    let b = null, bd = LV.reach; for (const c of S.corners) { if (c.seat) continue; const d = hyp(D[c.id*2] - x, D[c.id*2 + 1] - y); if (d < bd) { bd = d; b = c; } }
    if (!b) { if (y > 4 && y < L && Math.abs(x) < W/2) on('empty'); return false; }
    S.hand = {id: b.id, c: b, gx: D[b.id*2], gy: D[b.id*2 + 1], lag: 0}; S.lead = {x: S.hand.gx, y: S.hand.gy}; S.want = {x, y, ox: S.hand.gx - x, oy: S.hand.gy - y, late: 0}; on('grab', b.k); return true;
  }
  function drop() { if (S.hand) on('let'); S.hand = null; S.want = null; }
  function carry(h) {
    const w = S.want, l = S.lead, hd = S.hand, x0 = l.x, y0 = l.y; S.pinch += ((hd ? 1 : 0) - S.pinch)*(1 - Math.exp(-h*14));
    if (w && hd) {
      const f = Math.exp(-h*5), c = hd.c, g = c.gap; w.ox *= f; w.oy *= f; let tx = cl(w.x + w.ox, -W/2 + 1.5, W/2 - 1.5), ty = cl(w.y + w.oy, 1.5, L - 1.5), fd = hyp(tx - c.home[0], ty - c.home[1]);
      if (fd < LV.magnet || g < LV.magnet && fd < LV.magnet*2) { tx = c.home[0]; ty = c.home[1]; } // 近くまで来たら、角がすっと入る
      const dx = tx - l.x, dy = ty - l.y, d = hyp(dx, dy), s = Math.min(1, 380*h/Math.max(d, 1e-6), 1 - Math.exp(-h*20)); l.x += dx*s; l.y += dy*s;
      const k = hd.id*2; hd.gx = l.x; hd.gy = l.y; hd.lag = hyp(D[k] - l.x, D[k + 1] - l.y); w.late = hd.lag > LV.slip*.6 ? w.late + h : 0; if (hd.lag > LV.slip || w.late > .8) { S.hand = null; S.want = null; S.slips++; on('slip'); }
    }
    S.hv = hyp(l.x - x0, l.y - y0)/h; S.strain = 0;
    // 張ってきた所（角の近く）で急ぐと、隣の入れた角が引っぱられる。ゆるめれば戻る
    const act = S.hand && S.hand.c, load = act ? Math.max(0, (S.hv - LV.safe)/200)*sm(95, 35, act.gap) : 0;
    for (const c of S.corners) { c.st = Math.max(0, (c.st || 0) - 1.3*h); if (c.seat && act && (c.k ^ act.k) !== 3) { c.st += load*LV.yank*Math.pow(.75, S.drops)*h; /* 抜けるたびに、少しゆるくする */ S.strain = Math.max(S.strain, c.st); } if (c.seat || c.st > 0) { S.puff[c.k] += ((1 - .8*Math.min(1, c.st)) - S.puff[c.k])*(1 - Math.exp(-h*22)); } }
    const p = S.corners.filter(c => c.seat && c.st >= 1).sort((a, b) => b.st - a.st)[0];
    if (p) { for (const c of S.corners) c.st = 0; p.seat = false; p.gap = LV.out; S.drops++; const dx = -p.home[0]*1.2, dy = 105 - p.home[1], q = hyp(dx, dy); p.fly = {t: 0, x: p.home[0] + dx/q*LV.out, y: p.home[1] + dy/q*LV.out}; on('pop', p.k); }
    else if (S.strain > .35) on('strain', 0, S.strain);
  }
  // ---- 厚み
  const R = 8.6, R2 = R*R, KN = T0/(M*3.1416*R2/3/(DW*DL));
  function field() {
    T.fill(0);
    for (let i = 0; i < M; i++) { const x = (D[i*2] - X0)/G, y = (D[i*2 + 1] - Y0)/G, r = R/G, x0 = Math.max(0, Math.ceil(x - r)), x1 = Math.min(GX - 1, Math.floor(x + r)), y0 = Math.max(0, Math.ceil(y - r)), y1 = Math.min(GY - 1, Math.floor(y + r)), m = mass[i]*KN; for (let b = y0; b <= y1; b++) for (let a = x0; a <= x1; a++) { const q = 1 - ((a - x)*(a - x) + (b - y)*(b - y))*G*G/R2; if (q > 0) T[b*GX + a] += m*q*q; } }
    for (let b = 0; b < GY; b++) for (let a = 0; a < GX; a++) { const k = b*GX + a, x = X0 + a*G, y = Y0 + b*G; let t = T[k]; t = 27*(1 - Math.exp(-t/27)); let p = 1; for (let c = 0; c < 4; c++) if (S.puff[c] !== 1) { const d = hyp(x - TIP[c][0], y - TIP[c][1]); p *= 1 + (S.puff[c] - 1)*sm(46, 8, d); } T[k] = H[k] = t*p; }
    if (S.pinch > .03) { const bx = S.lead.x, by = S.lead.y, r = 15, z = 13*S.pinch; for (let b = Math.max(0, Math.ceil((by - r - Y0)/G)); b <= Math.min(GY - 1, (by + r - Y0)/G); b++) for (let a = Math.max(0, Math.ceil((bx - r - X0)/G)); a <= Math.min(GX - 1, (bx + r - X0)/G); a++) { const q = hyp(X0 + a*G - bx, Y0 + b*G - by)/r; if (q < 1) H[b*GX + a] += z*(1 - q)*(1 - q*.5); } }
  }
  const samp = (F, x, y) => { x = cl((x - X0)/G, 0, GX - 1.001); y = cl((y - Y0)/G, 0, GY - 1.001); const i = x | 0, j = y | 0, a = x - i, b = y - j, k = j*GX + i; return (F[k]*(1 - a) + F[k + 1]*a)*(1 - b) + (F[k + GX]*(1 - a) + F[k + GX + 1]*a)*b; };

  // ---- カバーの布
  const W_ = new Float32Array(N).fill(1);
  function dist(a, b, l, k) { const i = a*3, j = b*3, dx = P[j] - P[i], dy = P[j + 1] - P[i + 1], dz = P[j + 2] - P[i + 2], wa = W_[a], wb = W_[b], w = wa + wb; if (w === 0) return; const d = Math.sqrt(dx*dx + dy*dy + dz*dz) + 1e-6, f = (d - l)*k/d/w; P[i] += dx*f*wa; P[i + 1] += dy*f*wa; P[i + 2] += dz*f*wa; P[j] -= dx*f*wb; P[j + 1] -= dy*f*wb; P[j + 2] -= dz*f*wb; }
  function normals() { for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const k = (j*NU + i)*3, l = (j*NU + Math.max(0, i - 1))*3, r = (j*NU + Math.min(NU - 1, i + 1))*3, d = (Math.max(0, j - 1)*NU + i)*3, u = (Math.min(NV - 1, j + 1)*NU + i)*3; const ax = P[r] - P[l], ay = P[r + 1] - P[l + 1], az = P[r + 2] - P[l + 2], bx = P[u] - P[d], by = P[u + 1] - P[d + 1], bz = P[u + 2] - P[d + 2]; let x = ay*bz - az*by, y = az*bx - ax*bz, z = ax*by - ay*bx; const q = 1/(Math.sqrt(x*x + y*y + z*z) + 1e-6); Nn[k] = x*q; Nn[k + 1] = y*q; Nn[k + 2] = z*q; } }
  function cover(h) {
    const air = S.mode === 'shake' || S.mode === 'fall', LU = SU*LOOSE, LV_ = SV*LOOSE, LD = hyp(LU, LV_), settle = S.settle === undefined ? 1 : S.settle; normals();
    for (let a = 0; a < N; a++) {
      const k = a*3, i = a % NU, j = a/NU | 0; Q[k] = P[k]; Q[k + 1] = P[k + 1]; Q[k + 2] = P[k + 2]; const vn = V[k]*Nn[k] + V[k + 1]*Nn[k + 1] + V[k + 2]*Nn[k + 2], c = 1 - Math.exp(-(air ? (S.drag || 3.2) : 13)*h);
      V[k] -= Nn[k]*vn*c; V[k + 1] -= Nn[k + 1]*vn*c; V[k + 2] -= Nn[k + 2]*vn*c; const g = air ? .996 : .9; V[k] *= g; V[k + 1] *= g; V[k + 2] *= g; V[k + 2] -= 981*h*(air ? 1 : .8); if (air) steer(i, j, k, h);
      P[k] += V[k]*h; P[k + 1] += V[k + 1]*h; P[k + 2] += V[k + 2]*h; W_[a] = 1;
    }
    if (air) hold(h); else edge(h, .5);
    const IT = air ? 7 : 6;
    for (let it = 0; it < IT; it++) {
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j*NU + i; if (i < NU - 1) dist(a, a + 1, LU, .9); if (j < NV - 1) dist(a, a + NU, LV_, .9); }
      for (let j = 0; j < NV - 1; j++) for (let i = 0; i < NU - 1; i++) { const a = j*NU + i; dist(a, a + NU + 1, LD, .3); dist(a + 1, a + NU, LD, .3); }
      const kb = air ? .10 : .045; for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j*NU + i; if (i < NU - 2) dist(a, a + 2, LU*2, kb); if (j < NV - 2) dist(a, a + NU*2, LV_*2, kb); }
      if (air) hold(0); else edge(h, .15);
    }
    for (let a = 0; a < N; a++) {
      const k = a*3, i = a % NU, j = a/NU | 0, rim = i === 0 || i === NU - 1 || j === NV - 1; let z; if (air) z = samp(T, -W/2 + i*SU, j*SV)*(rim ? .5 : 1) + .5; else z = rim ? .8 : samp(H, P[k], P[k + 1]) + .5;
      let f = 0; if (P[k + 2] < z) { P[k + 2] = air ? z : Math.min(z, P[k + 2] + Math.max(.6, (z - P[k + 2])*.5)); f = 1; }
      if (f) { const m = air ? .55 : .35; P[k] = Q[k] + (P[k] - Q[k])*(1 - m); P[k + 1] = Q[k + 1] + (P[k + 1] - Q[k + 1])*(1 - m); }
      const q = 1/h, vm = air ? 900 : 300; V[k] = cl((P[k] - Q[k])*q, -vm, vm); V[k + 1] = cl((P[k + 1] - Q[k + 1])*q, -vm, vm); V[k + 2] = cl((P[k + 2] - Q[k + 2])*q, -vm, vm); if (f && V[k + 2] > 60) V[k + 2] = 60;
    }
  }
  // ふち：下の布に縫ってあるので、床の上でもとの場所にいようとする
  function edge(h, s) { const one = (a, i, j) => { const k = a*3, hx = -W/2 + i*SU, hy = j*SV, q = s*.22; P[k] += (hx - P[k])*q; P[k + 1] += (hy - P[k + 1])*q; P[k + 2] += (.8 - P[k + 2])*s; }; for (let j = 0; j < NV; j++) { one(j*NU, 0, j); one(j*NU + NU - 1, NU - 1, j); } for (let i = 1; i < NU - 1; i++) { one((NV - 1)*NU + i, i, NV - 1); P[i*3 + 1] -= P[i*3 + 1]*s*.10; P[(i + NU)*3 + 1] += (SV - P[(i + NU)*3 + 1])*s*.06; } }
  // 手：手前の2つのすみを持つ
  function hold() { for (const i of [0, 1, 2, NU - 3, NU - 2, NU - 1]) { const k = i*3, x = -W/2 + i*SU; P[k] = x*S.hx; P[k + 1] = S.hy; P[k + 2] = S.hz + (i === 0 || i === NU - 1 ? -1.5 : 0); W_[i] = 0; } }

  // ---- 振る
  // 手前から奥へ走る波と、奥へのばす力。折り重ならずに、もとの場所へ落ちる
  function steer(i, j, k, h) {
    const v = j/(NV - 1), fall = S.mode === 'fall', f = S.ft || 0, hy = S.hy + j*SV*(fall ? .985 : .93), ks = fall ? 95 : 42*v + 6, kd = fall ? 9 : 2.6, e = 1 - Math.exp(-kd*h);
    if (!fall && S.up > 0) V[k + 2] += 1500*Math.sin(Math.PI*Math.min(1, v*1.05))*(sm(0, .1, S.up)*(1 - sm(.26, .48, S.up)))*h; // 空気をはらんで、しぼむ
    V[k + 1] += (hy - P[k + 1])*ks*h; V[k + 1] -= V[k + 1]*e*.6; V[k] += (-W/2 + i*SU - P[k])*(fall ? 80 : 14)*h; V[k] -= V[k]*e*.6;
    if (fall && f < .62) { const q = (j*SV - 20 - f*430)/26, u = i/(NU - 1); V[k + 2] += 2600*(.35 + .65*S.q)*Math.exp(-q*q)*h*(1 + .25*Math.sin(u*9 + S.shakes)); }
  }
  const mid = () => { let z = 0, n = 0; for (let j = 18; j < 34; j += 3) for (let i = 6; i < NU - 6; i += 4) { z += P[(j*NU + i)*3 + 2]; n++; } return z/n; };
  function out() { drop(); S.mode = 'shake'; S.st = 0; S.hz = 6; S.hy = 0; S.hx = 1; S.wantZ = null; S.up = 0; S.peak = 0; S.snapped = false; S.mz = 0; S.mv = 0; S.airK = 0; for (const c of S.corners) { c.go = null; c.fold = null; c.g0 = c.gap; } }
  function lift(z) { S.wantZ = z; }
  function shake(h) {
    if (S.mode !== 'shake' && S.mode !== 'fall') return;
    S.st += h; const st = S.st, k = sm(0, .5, st);  S.pinch = 0; S.airK = Math.min(1, S.airK + h*3);
    const mz = mid(); S.mv += ((mz - S.mz)/h - S.mv)*.3; S.mz = mz; let z = 88; if (S.wantZ !== null && k === 1) z = S.wantZ; const hz0 = S.hz;
    if (S.mode === 'shake') { if (k < 1) S.hz = 6 + 82*k; else S.hz += cl(z - S.hz, -1500*h, 950*h)*(1 - Math.exp(-h*26)); S.hy = -14*k; S.hx = 1 - .10*k; }
    const v = (S.hz - hz0)/h; S.hv2 = v;
    if (S.mode === 'shake' && k === 1) {
      if (S.hz > 150) { S.up += h; S.top = Math.max(S.top || 0, S.hz); } else if (S.hz < 90 && !S.snapped) { if (S.up > 0 && v > -200) { S.up = 0; S.top = 0; } }
      if (S.up > 0 && v < -200) { S.snapped = true; S.mode = 'fall'; S.ft = 0; S.shakes++; S.q = good(); verdict(); on('snap', S.q); }
    } else if (S.mode === 'fall') { S.ft += h; const f = S.ft; S.hz += ((f < .28 ? 52 : 4 + samp(T, 0, 2)*.5) - S.hz)*(1 - Math.exp(-h*(f < .28 ? 30 : 9))); S.hy += ((f < .28 ? -18 : 0) - S.hy)*(1 - Math.exp(-h*8)); S.hx += ((f < .28 ? .92 : 1) - S.hx)*(1 - Math.exp(-h*8)); }
  }
  // ふくらむまで待って振りおろすと、そろう。早すぎると、1か所だけ外れる。しぼんでからでも、外れる
  function good() { return cl(S.up/LV.now, 0, 1); }
  function verdict() {
    const e = .07*(S.shakes - 1); S.early = S.up < LV.early - e; S.late = S.up > LV.lateAt + e; S.miss = []; const fell = S.early || S.late; let w = null, far = []; for (const c of S.corners) { c.was = c.gap = Math.max(c.gap, c.g0); c.miss = c.gap > LV.near; if (!c.miss && c.k < 2) far.push(c); }
    if (fell && !S.corners.some(c => c.miss)) { w = far.sort((a, b) => b.gap - a.gap)[S.t*60 % 2 | 0] || far[0]; w.miss = true; w.was = 99; }
    for (const c of S.corners) {
      c.go = null; c.fold = null; if (!c.miss) { c.go = c.home.slice(); c.rate = 260; continue; } S.miss.push(c.k); if (c.gap > 45) { c.go = [D[c.id*2], D[c.id*2 + 1]]; c.rate = 220; continue; } // 運んでいない角は、振っても近づかない
      // 角が内がわに折れこむ。cut の線で、三角に折りかえす
      const cut = LV.fall, sx = c.k & 1 ? -1 : 1, sy = c.k > 1 ? 1 : -1, i0 = c.k & 1 ? DU - 1 : 0, j0 = c.k > 1 ? 0 : DV - 1; c.fold = [];
      for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) { const u = x*dU, v = y*dV, m = (u + v)*.7071; if (m > cut + 12) continue; const e = m < cut ? 2*(cut - m)*.94*.7071 : 0; c.fold.push([(j0 + sy*y)*DU + i0 + sx*x, c.home[0] + sx*(u*.95 + e), c.home[1] + sy*(v*.96 + e)]); }
    }
  }
  // 落ちたあと。カメラが上にもどり、空気がぬけて、すみが1つずつふくらむ。最後の1つは、いちばんあぶなかった所
  function land(h) {
    if (S.mode === 'fall' && S.ft > .95) { S.mode = 'rest'; S.rt = 0; S.order = S.corners.slice().sort((a, b) => a.miss - b.miss || a.was - b.was); S.ri = 0; for (const c of S.corners) c.seat = false; }
    if (S.mode === 'fall') { for (const k of [0, 1, 2, 3]) S.puff[k] += (.12 - S.puff[k])*(1 - Math.exp(-h*9)); return; }
    if (S.mode !== 'rest') return; S.rt += h; S.airK = Math.max(0, S.airK - h*2.4);
    const at = [.45, .70, .95, 1.75], c = S.order[S.ri]; if (c && S.rt > at[S.ri]) { S.ri++; c.open = true; if (c.miss) on('flat', c.k); else { S.pv[c.k] = 9; on('puff', c.k, S.ri); } }
    for (const c of S.corners) { const k = c.k, to = c.open && !c.miss ? 1 : c.open ? 1 : .12; S.pv[k] += ((to - S.puff[k])*150 - S.pv[k]*11)*h; S.puff[k] = Math.max(.05, S.puff[k] + S.pv[k]*h); }
    if (S.ri > 3 && S.rt > 2.35) { for (const c of S.corners) { c.open = false; if (!c.miss) c.seat = true; } S.puff.fill(1); S.mode = S.miss.length ? 'in' : 'done'; for (const c of S.corners) { c.go = null; c.fold = null;  } on('result', S.miss.length); }
  }

  return {S, LV, out, lift, shake, land, mid, reset, touch, drop, duvet, carry, field, cover, gaps, samp, TIP, CI, cl, sm, Nn, V,
    move(x, y) { if (S.want) { S.want.x = x; S.want.y = y; } }};
};
