/* 動き。ファスナーの線、噛まれた裏地（布の計算）、スライダーの引っかかり。描画も音も知らない。
   長さは cm、力は「指がどれだけ先へ行ったか(cm)」で表す */
window.ZipSim = (ev = () => {}) => {
  const NP = 32, NQ = 34, DP = .18, WQ = 5.5, ME = 256, PT = .32, TOP = 24, N = NP*NQ;
  /* 手ざわり。bite=はじめに噛んでいる長さ rebite=途中でまた噛んだとき max=いちばん深く噛んだとき need=下げ始めるのに要る力 slow=布の引き方が悪いときに足す力
     speed,vmax=下がる速さ over=これより強く下げると噛む up=上げようとして噛む力 slack=引き方が悪いまま、どこまで下げようとすると噛むか
     ok,ng=引く向きのずれ(ラジアン)。ok までは平気、ng で下がらない seg=ひっかかりが変わる間隔 grip=手を離したあと、張りがゆるむ速さ tear=指からすべる張り
     gain=上げるとき、指の何倍進むか zone=はみ出した裏地の横を通るときの速さの上限 snag=そこで指がこれだけ先へ行くと噛む hit=この速さで突っこむと噛む tuck=押しこんだ裏地が、また出てくるまで */
  const LV = {bite: 1.02, rebite: .72, max: 1.9, need: .22, slow: .95, speed: 3.4, vmax: 4.2, over: 1.6, up: .80, slack: .70, upBite: .40, downBite: .20, ok: .17, ng: .36, seg: .36, turn: .55, grip: .75, out: .60, ease: .35, tear: 1.9, gain: 2.7, zone: 7.5, snag: .60, hit: 26, tuck: 2.4};
  const cl = (v, a, b) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { v = cl((v - a)/(b - a), 0, 1); return v*v*(3 - 2*v); }, ea = (dt, k) => 1 - Math.exp(-dt*k), mix = (a, b, t) => a + (b - a)*t;
  const S = {NP, NQ, LV, TOP, t: 0, ys: 0, vy: 0, b: 0, T: 0, mode: 'jam', snaps: 0, tab: null, cl: null, hold: null, lag: 0, cool: 0, kick: 0, kv: 0, tilt: 0, tv: 0, free: 0, cy: 0, shake: [0, 0], sv: 0, pull: 0, u: [0, -1, .1], rel: 0, strain: 0,
    edge: new Float32Array(ME*8), es0: 0, ds: .125, cloth: new Float32Array(N*4), tuft: new Float32Array(N*4), tufts: [], anchor: 0, side: -1, y0: 0, err: 0, ok: false};
  const P = new Float64Array(N*3), Q = new Float64Array(N*3), F0 = new Float64Array(N), wide = new Float32Array(NP), tall = new Float32Array(NQ), MP = 1.2, MQ = .5, ix = (p, q) => p*NQ + q; let ret = 0, grabbed = [], bs = 0, ph = [], b0 = 0, m = 1; // m=1:左を噛んだ -1:右（計算は左のまま、左右を返す）
  const RD = new Float32Array(N); // 噛んだ点からの、布に沿った長さ

  /* ---- ファスナーの線。s=閉じたときの高さ。スライダーより上は V 字に開く */
  const gapAt = d => { const left = Math.max(0, TOP - S.ys), W = Math.min(3.1, left*.34); return .47 + W*(1 - Math.exp(-d/5.2)) + .10*Math.min(1, left/4)*Math.sin(d*.8)*Math.min(d/3, 1); };
  function edges() {
    const yt = S.ys + .55; S.es0 = S.cy - 13.5;
    for (let k = 0; k < 2; k++) {
      const g = k ? 1 : -1; let y = S.es0, px = null;
      for (let i = 0; i < ME; i++) {
        const s = S.es0 + i*S.ds, f = s => { const d = s - yt; let x = .045 + .425*sm(-1.15, .15, d) + (d > 0 ? gapAt(d) - .47 : 0); x -= .37*sm(TOP - .05, TOP + .7, s); if (k === (m < 0 ? 1 : 0)) x += .30*S.pull*Math.exp(-(((d - 1.6)/1.7)**2)); return x; };
        const x = f(s), dx = (f(s + .06) - f(s - .06))/.12; if (px !== null) y += S.ds*Math.sqrt(Math.max(.2, 1 - Math.min(dx*dx, .8)));
        const pullY = S.strain*Math.exp(-(((s - S.ys)/4.5)**2)), o = (k*ME + i)*4; S.edge[o] = g*x; S.edge[o + 1] = y + pullY; S.edge[o + 2] = g*Math.atan(dx); S.edge[o + 3] = .16*sm(1, 6, s - yt); px = x;
      }
    }
  }
  const E = (k, s) => { const t = cl((s - S.es0)/S.ds, 0, ME - 1.001), i = t | 0, f = t - i, o = (k*ME + i)*4, e = S.edge; return [mix(e[o], e[o + 4], f), mix(e[o + 1], e[o + 5], f), mix(e[o + 2], e[o + 6], f), mix(e[o + 3], e[o + 7], f)]; };
  const EL = (k, s) => { const e = E(m > 0 ? k : 1 - k, s); e[0] *= m; e[2] *= m; return e; }, EX = (k, y) => EL(k, y)[0];
  const mouth = () => [-.34 - m*.9*Math.sin(S.tilt), S.ys + S.kick + .90, .04];

  /* ---- 裏地。左の身ごろの内側から、袋のようにふくらんで出ている */
  function shape(r) { const tg = S.mode === 'jam' ? sm(.05, 1.1, S.pull) : 0; for (let p = 0; p < NP; p++) { const s = p*DP, k = 1 - .30*tg, w = 1.2 + (WQ - 1.2)*k*sm(-.7, 1.4, s)*(1 - sm(2.3, 5.5, s)); wide[p] = mix(w, 1.0, r)/(NQ - 1); } for (let q = 0; q < NQ; q++) tall[q] = DP*(1 + (.60 - .5*tg)*(1 - r)*Math.sin(Math.PI*q/(NQ - 1))); }
  let taut = []; // 指と噛んだ点を結ぶ帯。引くと、まっすぐ張る
  function line(p0, q0) { taut = []; const X = q => (q - MQ*(NQ - 1))*WQ/(NQ - 1), gx = X(q0), gy = p0*DP - MP, l = Math.hypot(gx, gy) || .1; for (let p = 0; p < NP; p++) for (let q = 1; q < NQ - 1; q++) { const x = X(q), y = p*DP - MP, u = (x*gx + y*gy)/(l*l), v = (x*gy - y*gx)/l; if (u < .02 || u > 1.05) continue; const w = Math.exp(-((v/(.35 + .8*u))**2)); if (w > .08) taut.push([ix(p, q), u, v, w]); } }
  const matR = (p, q, p0, q0) => Math.hypot((p - p0)*DP*1.3, (q - q0)*wide[cl(Math.round(p), 0, NP - 1)]);
  function pinY(p) { return S.anchor + .95 + p*DP; }
  function lay() { // はじめの置き方
    for (let p = 0; p < NP; p++) { const e = EL(0, pinY(p)); for (let q = 0; q < NQ; q++) { const t = q/(NQ - 1), o = ix(p, q)*3, w = wide[p]*(NQ - 1), b = Math.sin(t*Math.PI)*w*.40; P[o] = e[0] - t*1.0 + b*.95 + .05*Math.sin(p*1.3 + q*.7); P[o + 1] = e[1] + .05*Math.sin(q*1.1 + p); P[o + 2] = mix(-.05, -.95, t) + b*.22; RD[ix(p, q)] = matR(p, q, MP/DP, MQ*(NQ - 1)); } } Q.set(P);
  }
  // 2点の間を長さ r に近づける。平方根を使わない近似で、軽くする
  function con(a, b, r, k, ca) {
    const i = a*3, j = b*3, x = P[j] - P[i], y = P[j + 1] - P[i + 1], z = P[j + 2] - P[i + 2], l = x*x + y*y + z*z, q = r*r, wa = F0[a], wb = F0[b]; let d = (l - q)/(l + q + 1e-9)*k; if (d < 0) d *= ca;
    if (wa === 1 && wb === 1) d *= .5; else { const w = wa + wb; if (w < 1e-4) return; d /= w; }
    const u = d*wa, v = d*wb; P[i] += x*u; P[i + 1] += y*u; P[i + 2] += z*u; P[j] -= x*v; P[j + 1] -= y*v; P[j + 2] -= z*v;
  }
  function cloth(dt) {
    const b = bs, mo = mouth(), sub = 2, h = dt/sub, F = S.cl || S.hold; shape(ret);
    const xl = new Float32Array(NP + 24), y0 = S.anchor - 3, xr = new Float32Array(NP + 24); for (let i = 0; i < NP + 24; i++) { xl[i] = EX(0, y0 + i*.4); xr[i] = EX(1, y0 + i*.4); }
    const at = (a, y) => { const t = cl((y - y0)/.4, 0, NP + 22.99), i = t | 0; return mix(a[i], a[i + 1], t - i); };
    for (let n = 0; n < sub; n++) {
      const dm = Math.exp(-h*(S.free > 0 && S.free < .5 ? 2.2 : 5.5));
      for (let i = 0; i < N; i++) { const o = i*3; for (let k = 0; k < 3; k++) { const v = cl((P[o + k] - Q[o + k])*dm, -.35, .35); Q[o + k] = P[o + k]; P[o + k] += v; } P[o + 1] -= 22*h*h; P[o + 2] += 10*h*h; P[o] += 150*h*h*(1 - ret); }
      // ふくらみ：布の面に垂直に、少しだけ押す
      for (let p = 1; p < NP - 1; p++) for (let q = 1; q < NQ - 1; q++) { const o = ix(p, q)*3, a = o - 3, c = o + 3, d = o - NQ*3, e = o + NQ*3, ux = P[c] - P[a], uy = P[c + 1] - P[a + 1], uz = P[c + 2] - P[a + 2], vx = P[e] - P[d], vy = P[e + 1] - P[d + 1], vz = P[e + 2] - P[d + 2]; const nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nzz = ux*vy - uy*vx, k = 260*h*h*(1 - ret); P[o] += nx*k; P[o + 1] += ny*k; P[o + 2] += nzz*k; }
      const pins = [];
      for (let p = 0; p < NP; p++) for (let q = 0; q < NQ; q++) {
        const i = ix(p, q); F0[i] = 1; const r = RD[i];
        if (q === 0 || q === NQ - 1) { const e = EL(0, pinY(p)), t = q ? 1 : 0; F0[i] = 0; pins.push([i, e[0] - .12 - t*.75 - ret*.75*(1 - t), e[1], (t ? -.95 : -.10 - ret*.45) + e[3]*(1 - ret)]); }
        else if (b > 0 && r < b + .06) { const k = cl(r/Math.max(b, .25), 0, 1), an = Math.atan2(p - MP/DP, (q - MQ*(NQ - 1))*wide[p]/DP), dp = (b - r); F0[i] = 0; const big = sm(.95, 1.75, b), cr = Math.sin(p*2.1 + q*1.3)*.5 + .5; pins.push([i, mo[0] + Math.cos(an)*k*(.24 + .26*big) - .08*big, mo[1] - dp*.6*(1 - big*.6*k) + .06*k + .16*big*cr*k, mo[2] - Math.sin(an + .5)*k*(.17 + .30*big) + .02 + big*.34*k]); }
      }
      let g = null; if (F && F.w > 0) { g = F.at; for (const [i, w, ox, oy] of grabbed) if (F0[i] > 0) F0[i] = 1 - .96*w*F.w; }
      for (const [i, x, y, z] of pins) { const o = i*3; P[o] = x; P[o + 1] = y; P[o + 2] = z; }
      for (let it = 0; it < 6; it++) {
        if (g) for (let n = 0; n < grabbed.length; n++) { const c = grabbed[n], i = c[0], w = c[1], ox = c[2], oy = c[3]; if (F0[i] === 0) continue; const o = i*3, k = .75*w*F.w; P[o] += (g[0] + ox - P[o])*k; P[o + 1] += (g[1] + oy - P[o + 1])*k; P[o + 2] += (g[2] + .16*w - P[o + 2])*k; }
        if (g && S.mode === 'jam' && S.T > .02) { const k0 = sm(0, .7, S.T)*F.w, dx = g[0] - mo[0], dy = g[1] - mo[1], dl = Math.hypot(dx, dy) || 1, zb = S.b > 0 ? cl(S.b*.6, 0, 1.2) : 0; for (let n = 0; n < taut.length; n++) { const c = taut[n], i = c[0], u = c[1], v = c[2], w = c[3]; if (F0[i] === 0) continue; const o = i*3, r0 = S.b/Math.max(F.r, .5), t = cl((u - r0)/(1 - r0), 0, 1), k = .34*k0*w, s = v*(.10 + .55*t); P[o] += (mo[0] + dx*t + dy/dl*s - P[o])*k; P[o + 1] += (mo[1] + dy*t - dx/dl*s - P[o + 1])*k; P[o + 2] += (mix(.18, g[2], t) + (.05 + .13*t)*Math.cos(v*4.6) - .10*Math.abs(v) - P[o + 2])*k; } }
        const bend = it & 1;
        for (let p = 0; p < NP; p++) { const r = wide[p], a = p*NQ; for (let q = 0; q < NQ - 1; q++) con(a + q, a + q + 1, r, .95, 1); if (bend) for (let q = 0; q < NQ - 2; q++) con(a + q, a + q + 2, r*2, .5, .7); }
        for (let p = 0; p < NP - 1; p++) { const r = (wide[p] + wide[p + 1])*.5, a = p*NQ; for (let q = 0; q < NQ; q++) { const h = tall[q]; con(a + q, a + q + NQ, h, .95, 1); if (q < NQ - 1) { const l = Math.sqrt(r*r + h*h); if ((p + q + it) & 1) con(a + q, a + q + NQ + 1, l, .5, 1); else con(a + q + 1, a + q + NQ, l, .5, 1); } if (bend && p < NP - 2) con(a + q, a + q + 2*NQ, h*2, .5, .7); } }
      }
      const ys = S.ys + S.kick;
      for (let p = 0; p < NP; p++) for (let q = 1; q < NQ - 1; q++) { // ほかの物に入りこまない
        const i = ix(p, q), o = i*3; if (F0[i] === 0) continue; const x = P[o], y = P[o + 1], fr = q < NQ*.60 && ret < .25, L = at(xl, y), R = at(xr, y);
        if (P[o + 2] < -.98) { P[o + 2] = -.98; Q[o] += (P[o] - Q[o])*.06; Q[o + 1] += (P[o + 1] - Q[o + 1])*.06; }
        if (fr) { const a = sm(L + .28, L - .02, x) + sm(R - .28, R + .02, x), z = mix(-1, .24 + .22*sm(.9, 1.5, L - x), Math.min(a, 1)); if (P[o + 2] < z) { P[o + 2] = z; Q[o] += (P[o] - Q[o])*.25; } if (Math.abs(x) < .92 && y < ys + 1.0 && y > ys - 1) { const z = .44*sm(.95, .75, Math.abs(x)); if (P[o + 2] < z) P[o + 2] = z; } }
        else if (x < L + .1 && P[o + 2] > -.16) P[o + 2] = -.16; else if (x > R - .1 && P[o + 2] > -.16) P[o + 2] = -.16;
        if (P[o + 2] > 2.2) P[o + 2] = 2.2;
      }
    }
    for (let i = 0; i < N; i++) { S.cloth[i*4] = P[i*3]*m; S.cloth[i*4 + 1] = P[i*3 + 1]; S.cloth[i*4 + 2] = P[i*3 + 2]; }
  }

  /* ---- 指 */
  // 画面の指の場所 f=[x,y]（世界の座標, z≈1 の面）。いちばん近い布の点と、そこまでの近さ
  function near(w) { const f = [w[0]*m, w[1]]; let best = 1e9, bi = -1; for (let p = 1; p < NP - 1; p++) for (let q = 1; q < NQ*.62; q++) { const i = ix(p, q), o = i*3; if (F0[i] === 0 && S.b > 0 && RD[i] < S.b + .1) continue; const d = Math.hypot(P[o] - f[0], P[o + 1] - f[1]) - .10*P[o + 2]; if (d < best) { best = d; bi = i; } } return [bi, best]; }
  function grabCloth(w, id) {
    const [i, d] = near(w), f = [w[0]*m, w[1]]; if (i < 0) return false; const p0 = i/NQ | 0, q0 = i%NQ, o = i*3; grabbed = [];
    for (let p = 0; p < NP; p++) for (let q = 1; q < NQ - 1; q++) { const r = matR(p, q, p0, q0); if (r < .85) { const j = ix(p, q)*3, w = Math.exp(-((r/.42)**2)); grabbed.push([ix(p, q), w, cl((P[j] - P[o])*.55, -.4, .4), cl((P[j + 1] - P[o + 1])*.55, -.4, .4)]); } }
    S.cl = {id, f: [f[0], f[1]], o: [P[o] - f[0], P[o + 1] - f[1]], at: [P[o], P[o + 1], Math.max(P[o + 2], .5)], w: 0, r: RD[i], i, p: p0, q: q0, D0: Math.hypot(P[o] - mouth()[0], P[o + 1] - mouth()[1])}; line(p0, q0); S.hold = null; ev('grab'); return true;
  }
  const moveCloth = f => { if (S.cl) S.cl.f = [f[0]*m, f[1]]; };
  function dropCloth() { if (S.cl) { S.hold = S.mode === 'jam' ? S.cl : null; if (S.hold) S.hold.age = 0; S.cl = null; } }
  function grabTab(y, id) { S.tab = {id, y, ref: y, ys: S.ys, x: 0, dx: 0, v: 0}; S.vy = 0; ev('tab'); }
  const moveTab = (y, dx) => { if (S.tab) { S.tab.y = y; S.tab.dx = dx; } };
  function dropTab() { if (S.tab) { S.tab = null; } }

  function bite(up) {
    const a = up ? LV.upBite : LV.downBite; S.b = Math.min(LV.max, S.b + a*(S.b > 1.3 ? .7 : 1)); S.snaps++; S.cool = .34; const j = up ? (S.ys - S.y0 > 1.1 ? .04 : .34) : (S.ys < S.y0 - 2.6 ? 0 : -.10); S.ys += j; S.kick -= j; S.kv += up ? 9 : -6; S.tv -= m*(up ? 5 : 3); b0 = S.b; turn(); S.sv = up ? 1.5 : 1;
    if (S.tab) { S.tab.ref = S.tab.y; S.tab.ys = S.ys; } S.lag = 0; if (S.hold) S.hold = null; if (S.cl) S.cl.o = [S.cl.o[0]*.5, S.cl.o[1] - .2]; ev('bite', up);
  }
  // 噛みぐあい：布が抜けるにつれて、まっすぐになる引き向きが変わる（左へ倒すほど正。ラジアン）
  function turn() { let a = S.b > 0 ? want() : .3; ph = [a]; for (let i = 0; i < 9; i++) { let n; do n = -.42 + 1.30*Math.random(); while (Math.abs(n - a) < LV.turn); ph.push(a = n); } }
  function want() { if (!ph.length) return .3; const x = Math.max(0, (b0 - S.b)/LV.seg), i = Math.min(x | 0, ph.length - 2); return mix(ph[i], ph[i + 1], sm(.10, 1, x - i)); }
  // 上げる途中で、はみ出した裏地を噛む
  function snagAt(t) {
    m = -t.side; S.side = t.side; t.gone = true; S.mode = 'jam'; S.anchor = S.ys; S.y0 = S.ys; S.free = 0; S.moved = 0; ret = 0; S.b = LV.rebite; bs = .1; ph = []; b0 = S.b; turn(); S.T = S.pull = 0; S.cl = S.hold = null; shape(0); edges();
    for (let i = 0; i < N; i++) { const y = t.s + (S.tuft[i*4 + 1] - TS)*.56, e = EL(0, y); P[i*3] = e[0] + S.tuft[i*4]*.52*t.a; P[i*3 + 1] = e[1]; P[i*3 + 2] = S.tuft[i*4 + 2]*.8 + .05; } Q.set(P);
    S.vy = 0; S.snaps++; S.cool = .4; S.kv += 9; S.tv -= m*6; S.sv = 1.6; if (S.tab) { S.tab.ref = S.tab.y; S.tab.ys = S.ys; } S.lag = 0; ev('run', 0); ev('snag');
  }
  // 指で押しこむ。しばらくすると、また出てくる
  function tuck(w) { let best = null, bd = 1.25; for (const t of S.tufts) { if (t.gone || t.a < .3) continue; const e = E(t.side < 0 ? 0 : 1, t.s), d = Math.hypot((e[0] - t.side*.6 - w[0])*.8, (e[1] - w[1])*.7); if (d < bd) { bd = d; best = t; } } if (!best) return false; best.tk = LV.tuck; ev('tuck'); return true; }
  function step(dt) {
    S.t += dt; S.cool -= dt; const F = S.cl || S.hold, mo = mouth();
    // 布の張り
    let T = 0, ang = 0;
    if (F) {
      const L = Math.max(F.r - Math.max(S.b, 0), .12), tx = F.f[0] + F.o[0], ty = F.f[1] + F.o[1]; let dx = tx - mo[0], dy = ty - mo[1], D = Math.hypot(dx, dy) || 1e-3; const base = Math.min(L*.92, F.D0 + .12), span = 1.25; ang = Math.atan2(-dx, Math.max(dy, .05));
      T = S.mode === 'jam' ? cl((D - base)/span, 0, 2)*sm(-.3, .25, dy/D) : 0; const lim = S.mode === 'jam' ? base + 1.5*(1 - Math.exp(-Math.max(D - base, 0)/1.2)) + .02 : 99, k = Math.min(1, lim/D); const gx = mo[0] + dx*k, gy = mo[1] + dy*k; const e = ea(dt, 26);
      F.at[0] += (gx - F.at[0])*e; F.at[1] += (gy - F.at[1])*e; F.at[2] += (1.15 - F.at[2])*ea(dt, 10); 
      if (S.cl) { F.w += (1 - F.w)*ea(dt, 22); if (T > LV.tear) { S.rel += dt; if (S.rel > .14) { S.rel = 0; S.hold = null; S.cl = null; S.kv += 3; ev('slip'); } } else S.rel = 0; }
      else { F.age += dt; const g = LV.grip*(.5 + F.age); F.f[0] -= dx/D*g*dt; F.f[1] -= dy/D*g*dt; if (T < .10) F.w -= dt*3; if (F.w <= 0) S.hold = null; }
    }
    S.T += (T - S.T)*ea(dt, 24); S.pull += (Math.min(S.T, 1.3) - S.pull)*ea(dt, 14);
    const er = ang - want(); S.err += (er - S.err)*ea(dt, 20); const firm = sm(.20, .48, S.T), band = S.mode === 'jam' ? firm*(1 - sm(LV.ok, LV.ng, Math.abs(S.err))) : 0; let v = 0;
    if (S.mode === 'jam') { const ok = band > .75; if (ok && !S.ok) ev('align'); if (ok || band < .4) S.ok = ok; }
    if (S.mode === 'jam') {
      const tb = S.tab; S.lag = tb ? (tb.y - tb.ref) - (S.ys - tb.ys) : 0;
      if (tb && S.cool > 0) { tb.ref = tb.y; tb.ys = S.ys; S.lag = 0; } else if (tb) {
        if (S.lag > LV.up) bite(true);
        else if (S.lag < 0) {
          const need = LV.need + LV.slow*(1 - band), over = -S.lag - need;
          if (band > .12 && over > 0) { let k = band*(.35 + .65*Math.abs(Math.sin(Math.PI*S.ys/PT))); v = -Math.min(over*LV.speed, LV.vmax)*k; if (over > LV.over) { bite(false); v = 0; } }
          else if (over > LV.slack) bite(false);
        } else if (S.lag > 0 && S.lag < .1) { tb.ref = tb.y; tb.ys = S.ys; }
      }
      if (v) { const y = S.ys; S.ys += v*dt; S.b += v*dt*LV.out; if (F) F.D0 -= v*dt*LV.ease; if (Math.floor(y/PT*2) !== Math.floor(S.ys/PT*2)) ev('tick', cl(-v/3, .2, 1)); }
      ev('creep', -v, S.T);
      if (S.b <= .07) { S.b = 0; S.mode = 'free'; S.free = 1e-3; S.hold = null; S.moved = 0; S.kv += 5; S.tv += 3; S.sv = .5; if (S.tab) { S.tab.ref = S.tab.y; S.tab.ys = S.ys; S.tab.lo = S.tab.y; } ev('free'); }
    } else if (S.mode === 'free') {
      S.free += dt; const tb = S.tab;
      const top = S.ys + .9; let z = null; for (const t of S.tufts) { const d = t.s - top; if (!t.gone && d < 1.05 && d > -.45 && t.a > .3) z = t; if (!t.gone && d < -.45) { t.gone = true; ev('past'); } }
      if (z && !z.in) { z.in = true; if (S.vy > LV.hit) return snagAt(z), after(dt); if (tb) { tb.ref = tb.y - cl((tb.y - tb.ref) - (S.ys - tb.ys)/LV.gain, 0, .2); tb.ys = S.ys; } }
      if (!z && S.inz && tb) { tb.ref = tb.y; tb.ys = S.ys; } S.inz = !!z;
      if (tb) { if (tb.y < tb.ref) { tb.ref = tb.y; tb.ys = S.ys; } const f = (tb.y - tb.ref) - (S.ys - tb.ys)/LV.gain; S.lag = z ? f : 0; if (z && f > LV.snag) return snagAt(z), after(dt); const nv = z ? cl(f*20, 0, LV.zone) : cl(f*LV.gain*20, 0, 95); S.vy += (nv - S.vy)*ea(dt, z ? 45 : 30); }
      else if (z) S.vy *= Math.exp(-dt*20);
      else { S.vy *= Math.exp(-dt*1.5); S.vy = S.vy > .8 ? S.vy - 3*dt : S.vy*Math.exp(-dt*12); }
      ev('rustle', z ? S.vy : 0);
      const y = S.ys; S.ys += S.vy*dt; if (S.ys >= TOP - .95) { S.ys = TOP - .95; const hit = S.vy; S.vy = 0; S.mode = 'done'; S.kv += Math.min(hit*.12, 7); S.sv = Math.min(1.1, .25 + hit*.013); ev('top', hit); } ev('run', S.vy); if (S.vy > 1) S.moved = 1;
    } else { S.free += dt; S.vy = 0; }
    ret += ((S.mode === 'jam' ? 0 : 1) - ret)*(S.mode === 'jam' ? 1 : S.free > .34 || S.moved ? ea(dt, S.moved ? 16 : 8) : 0);
    after(dt);
  }
  function after(dt) { // 見た目のゆれ
    bs += (Math.max(S.b, 0) - bs)*(S.b > 0 ? ea(dt, 20) : 1); for (const t of S.tufts) { t.tk -= dt; t.a += ((t.gone || t.tk > 0 ? 0 : 1) - t.a)*ea(dt, t.gone || t.tk > 0 ? 16 : 6); }
    const push = S.mode === 'jam' ? .20*Math.tanh(S.lag*1.1) : 0; S.kv += ((push - S.kick)*420 - S.kv*26)*dt; S.kick += S.kv*dt; S.strain = S.kick*.75;
    const f = sm(.10, .42, S.T), wt = S.mode === 'jam' ? m*mix(-.13 - .10*sm(.8, 1.9, S.b), cl(S.err*.62, -.34, .34), f) : 0; S.tv += ((wt - S.tilt)*500 - S.tv*28)*dt; S.tilt += S.tv*dt;
    S.sv *= Math.exp(-dt*9); const a = S.sv*.11; S.shake = [a*Math.sin(S.t*71), a*Math.cos(S.t*83)];
    const cyT = S.mode === 'jam' ? S.y0 + (S.ys - S.y0)*.4 + 1.15 : Math.min(S.ys + (S.mode === 'free' ? 2.7 : 1.15) + cl(S.vy*.02, 0, 1.2), TOP - 1.6); S.cy += (cyT - S.cy)*ea(dt, S.mode === 'jam' ? 3.5 : 2.5 + Math.min(Math.abs(S.vy), 10.5));
    tabMove(dt); edges(); cloth(dt);
  }
  /* ---- 引き手。ちょうつがいで手前を回って、上にも下にも向く */
  const nz = a => { const l = Math.hypot(...a) || 1; return a.map(v => v/l); }; let uv = [0, 0, 0];
  function tabMove(dt) {
    let t = [0, -1, .075]; const tb = S.tab;
    if (tb) { const up = S.mode === 'jam' ? S.lag > .18 : S.mode === 'free' && (tb.y - tb.ref > .12 || S.vy > 1); tb.up = up || (tb.up && !(S.lag < -.1)); const x = cl(tb.dx*.28, -.55, .55); t = tb.up ? [x, 1, .24] : [x, -1, .16]; }
    else if (S.mode === 'free' && S.vy > 4) t = [0, 1, .35];
    t[0] -= Math.sin(S.tilt)*Math.sign(t[1])*1.0; // スライダーが傾けば、引き手も傾く
    t = nz(t); const u = S.u, dot = u[0]*t[0] + u[1]*t[1] + u[2]*t[2]; let g = t.map((v, i) => v - u[i]*dot); if (dot < -.3) g = [g[0], g[1], g[2] + 1.6]; // 必ず手前を回る
    const K = tb ? 520 : 160, D = tb ? 34 : 13; for (let i = 0; i < 3; i++) { uv[i] += (g[i]*K*(dot < 0 ? 1.4 : 1) - uv[i]*D)*dt; u[i] += uv[i]*dt; } if (!tb && u[1] < 0 && u[2] < .075) { u[2] = .075; if (uv[2] < -1.2) ev('clink', cl(-uv[2]/14, 0, 1)); uv[2] *= -.35; } if (u[1] > 0 && u[2] < .2) { u[2] = .2; uv[2] = Math.max(0, uv[2]); } S.u = nz(u);
  }
  function pose() { // 描画に渡す行列
    const c = Math.cos(S.tilt), s = Math.sin(S.tilt), o = [0, S.ys + S.kick, 0]; S.sm = new Float32Array([c, s, 0, -s, c, 0, 0, 0, 1]); S.so = o;
    const u = S.u, y = u.map(v => -v), x = nz([1 - u[0]*u[0], -u[0]*u[1], -u[0]*u[2]]), z = [x[1]*y[2] - x[2]*y[1], x[2]*y[0] - x[0]*y[2], x[0]*y[1] - x[1]*y[0]]; S.tm = new Float32Array([...x, ...y, ...z]); const h = .10 - u[1]*.10; S.to = [-s*h, o[1] + h, .655 + .03*Math.abs(u[2])]; S.top = TOP; S.time = S.t; { const q = mouth(); S.mx = q[0]*m; S.my = q[1]; } S.bite = [MQ*WQ, MP, cl(S.T, 0, 1.4), S.b > 0 ? bs : -9];
    return S;
  }
  const TS = 1.95; // 布の下の端から、ふくらみのまん中まで
  function bake() { // はみ出した裏地の形。噛まれていない布を1回だけ計算して、しまっておく
    m = 1; S.b = bs = 0; S.mode = 'jam'; S.anchor = 5; S.ys = 0; S.cy = 6; shape(0); edges(); lay(); for (let i = 0; i < 90; i++) cloth(1/60);
    for (let i = 0; i < N; i++) { const y = P[i*3 + 1]; S.tuft[i*4] = P[i*3] - EX(0, y); S.tuft[i*4 + 1] = y - S.anchor - .95; S.tuft[i*4 + 2] = P[i*3 + 2]; }
  }
  function reset(o = {}) {
    if (!S.baked) { bake(); S.baked = 1; }
    const side = o.side || (Math.random() < .5 ? -1 : 1); m = -side; Object.assign(S, {side, ys: 0, vy: 0, b: LV.bite, T: 0, mode: 'jam', snaps: 0, tab: null, cl: null, hold: null, lag: 0, cool: 0, kick: 0, kv: 0, tilt: 0, tv: 0, free: 0, cy: 1.15, sv: 0, pull: 0, u: nz([.05, -1, .075]), rel: 0, strain: 0, moved: 0, anchor: 0, y0: 0, err: 0, ok: false, inz: false}); ret = 0; uv = [0, 0, 0]; ph = []; b0 = S.b; turn(); S.tilt = -m*.14;
    let k = side; S.tufts = [0, 1, 2].map(i => { k = Math.random() < .7 ? -k : k; return {s: 9.6 + i*4.7 + (Math.random() - .5)*1.8, side: k, a: 1, tk: 0}; });
    shape(0); edges(); lay(); bs = .1; S.b = LV.bite; for (let i = 0; i < 80; i++) { bs = Math.min(LV.bite, .1 + i*.03); edges(); cloth(1/60); }
  }
  return {S, LV, step, pose, reset, near, grabCloth, moveCloth, dropCloth, grabTab, moveTab, dropTab, tuck, want, snagAt, E, mouth, P};
};
