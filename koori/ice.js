/* グラスの中の、氷と飲みもの。座標はグラスの中（cm）。z=0 が飲み口、z=H が底。y は画面の上
   phi はグラスの底が水平よりどれだけ上がったか（ラジアン）。氷は底に凍りついていて、ずれて、はがれる */
window.Koori = LV => {
  const H = 8.6, R = z => 3.9 - .086*z, N = 6, HS = .98, cl = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + (b - a)*Math.random(), DEG = 180/Math.PI;
  const qn = q => { const l = Math.hypot(...q); return q.map(v => v/l); }, qm = (a, b) => [a[3]*b[0] + a[0]*b[3] + a[1]*b[2] - a[2]*b[1], a[3]*b[1] - a[0]*b[2] + a[1]*b[3] + a[2]*b[0], a[3]*b[2] + a[0]*b[1] - a[1]*b[0] + a[2]*b[3], a[3]*b[3] - a[0]*b[0] - a[1]*b[1] - a[2]*b[2]], ax = (x, y, z, a) => { const s = Math.sin(a/2), l = Math.hypot(x, y, z) || 1; return [x/l*s, y/l*s, z/l*s, Math.cos(a/2)]; };
  const mat = (q, o, i) => { const [x, y, z, w] = q; o.set([1 - 2*(y*y + z*z), 2*(x*y + z*w), 2*(x*z - y*w), 2*(x*y - z*w), 1 - 2*(x*x + z*z), 2*(y*z + x*w), 2*(x*z + y*w), 2*(y*z - x*w), 1 - 2*(x*x + y*y)], i*9); };
  const P = new Float32Array(N*3), M = new Float32Array(N*9); let S, C;
  // 傾いた面の高さ。グラスを輪切りにして、面より下の量が v になる高さをさがす
  function level(v, n) { let a = -14, b = 14; const g = Math.hypot(n[0], n[1]) || 1e-4; for (let k = 0; k < 22; k++) { const h = (a + b)/2; let s = 0; for (let i = 0; i < 42; i++) { const z = (i + .5)*H/42, r = R(z), d = cl((h - z*n[2])/g, -r, r); s += (r*r*Math.acos(-d/r) + d*Math.sqrt(Math.max(r*r - d*d, 0)))*H/42; } if (s < v) a = h; else b = h; } return (a + b)/2; }
  function reset() {
    const t = rnd(0, 6.28); C = [];
    for (let i = 0; i < N; i++) { const k = i < 3 ? 0 : 1, a = t + i*2.094 + k*1.05 + rnd(-.14, .14), r = k ? 1.62 : 1.5; C.push({b: [Math.cos(a)*r, Math.sin(a)*r, (k ? 5.62 : 7.5) + rnd(-.12, .12)], q0: qn(qm(ax(0, 0, 1, a + rnd(-.25, .25)), ax(rnd(-1, 1), rnd(-1, 1), 0, rnd(.05, k ? .45 : .16)))), p: [0, 0, 0], q: [0, 0, 0, 1], v: [0, 0, 0], w: [0, 0, 0], d: 0, hit: false}); }
    S = {V: LV.V, V0: LV.V, film: 0, drunk: 0, dmg: 0, cap: 1, tough: rnd(1 - LV.luck, 1 + LV.luck), slip: 0, slipT: 0, sag: 0, sagT: 0, jolt: 0, next: 0, free: false, tf: 0, hits: 0, big: 0, ev: [], phi: LV.rest, flow: 0, n: [0, 1, 0], h: 0, k: .30, time: 0, hv: null, pv: LV.rest}; pose(); return S;
  }
  function pose() { const r = ax(1, .3*S.sagX || 0, 0, S.sag*.16), j = S.jolt; C.forEach((c, i) => { const y = c.b[1], z = c.b[2] - H, a = S.sag*.16, ca = Math.cos(a), sa = Math.sin(a); c.p = [c.b[0] + j*.05*Math.sin(S.time*140 + i), y*ca - z*sa*.4 - S.sag*.12, H + z*ca + y*sa*.55 - S.slip + (i > 2 ? -S.slip*.25 : 0)]; c.q = qm(r, c.q0); }); }
  // これだけ残っているときに、飲み口まで流すのに要る角度
  const need = V => LV.last - (LV.last - LV.first)*Math.pow(cl(V/LV.V, 0, 1), LV.bend);
  function step(dt, phi) {
    const s = S, w = (phi - s.phi)/dt; s.phi = phi; s.time += dt; s.ev.length = 0; const D = phi*DEG; s.w = (s.w || 0) + (w*DEG - (s.w || 0))*(1 - Math.exp(-dt*16));
    // 飲みもの：氷のすきまに引っかかっていて、残りが少ないほど急な角度が要る
    const nd = need(s.V), q = s.V > 0 && !s.free ? LV.flow*Math.pow(s.V/LV.V + .035, .62)*cl((D - nd)/LV.soft, 0, 1) : 0, dq = Math.min(q*dt, s.V); s.V -= dq; s.film += dq; s.flow += (q - s.flow)*(1 - Math.exp(-dt*5));
    if (D > -2) { const m = Math.min(s.film, s.film*(1.5 + D*.05)*dt + .25*dt); s.film -= m; s.drunk += m; s.sip = m/dt; } else { const m = s.film*(1 - Math.exp(-dt*3)); s.film -= m; s.V += m; s.sip = 0; }
    if (s.on && !s.free && s.V > .02) s.V += LV.melt*dt;   // 氷がとけて、少しずつ増える
    // 氷：傾きと、急な動きで、凍りついたところがはがれていく。戻すと少しくっつき直す
    if (!s.free) {
      const load = D + (s.w > 0 ? s.w : -s.w*.2)*LV.jerk, over = Math.max(load - LV.safe, 0)/10; if (s.on) s.cap -= LV.age*dt; s.load = over;
      s.dmg += over*over*LV.wear/s.tough*dt; if (D < LV.heal) s.dmg = Math.max(s.dmg - LV.mend*dt, 1 - s.cap); s.dmg = Math.max(s.dmg, 1 - s.cap);
      if (s.dmg > LV.steps[s.next]) { s.next++; s.slipT += rnd(.13, .24); s.sagT += rnd(.12, .26); s.jolt = 1; s.ev.push(['creak', s.next/LV.steps.length]); }
      if (D < -20 && s.slipT > 0) { if (s.slip > .12) s.ev.push(['seat', s.slip]); s.slipT = s.sagT = 0; } if (s.next && s.dmg < (LV.steps[s.next - 1] || 0) - .10) s.next--;
      s.slip += (s.slipT - s.slip)*(1 - Math.exp(-dt*26)); s.sag += (s.sagT - s.sag)*(1 - Math.exp(-dt*20)); s.jolt *= Math.exp(-dt*11); if (s.dmg > .8) s.jolt = Math.max(s.jolt, (s.dmg - .8)*1.1); pose();
      if (s.dmg >= 1 && D > 2) { s.free = true; s.tf = 0; s.ev.push(['go']); C.forEach(c => { c.d = Math.max(0, (c.b[2] - 5.4)*.045 + rnd(0, .05)); c.v = [rnd(-3, 3), rnd(-3, 3), -rnd(4, 14)]; c.w = [rnd(-5, 5), rnd(-5, 5), rnd(-4, 4)]; }); }
    } else {
      s.tf += dt; s.k += (.05 - s.k)*(1 - Math.exp(-dt*14)); const n = 4, h = dt/n;
      for (let u = 0; u < n; u++) {
        for (const c of C) { if (s.tf < c.d) continue; const gz = -LV.fall*(.55 + .45*Math.sin(Math.max(phi, .2))), out = c.p[2] < 0; c.v[2] += gz*h; c.v[1] += (out ? -30 : -150)*h; const f = Math.exp(-h*(c.hit ? 7 : .4)); for (let i = 0; i < 3; i++) { c.v[i] *= f; c.p[i] += c.v[i]*h; c.w[i] *= Math.exp(-h*(c.hit ? 6 : .5)); } const a = Math.hypot(...c.w); if (a > .01) c.q = qn(qm(ax(...c.w, a*h), c.q));
          const r = Math.hypot(c.p[0], c.p[1]), m = out ? 9 : R(c.p[2]) - 1.12; if (r > m) { const nx = c.p[0]/r, ny = c.p[1]/r, vn = c.v[0]*nx + c.v[1]*ny; c.p[0] = nx*m; c.p[1] = ny*m; if (vn > 0) { c.v[0] -= vn*1.35*nx; c.v[1] -= vn*1.35*ny; c.w[0] += rnd(-3, 3); if (vn > 7) s.ev.push(['clink', vn/40]); } }
          if (out) { const X = 1.35, Y0 = -1.5, Y1 = 3.2; if (Math.abs(c.p[0]) > X) { c.p[0] = Math.sign(c.p[0])*X; c.v[0] *= -.3; } if (c.p[1] < Y0) { c.p[1] = Y0; c.v[1] *= -.3; } if (c.p[1] > Y1) { c.p[1] = Y1; c.v[1] *= -.3; } }
          if (c.p[2] < LV.face) { const v = -c.v[2]; c.p[2] = LV.face; c.v[2] *= -.16; if (!c.hit) { c.hit = true; s.hits++; s.ev.push(['face', v/90, s.hits]); c.v[0] += rnd(-9, 9); c.v[1] += rnd(-2, 11); c.w = c.w.map(q => q + rnd(-5, 5)); } } }
        for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) { const a = C[i], b = C[j], d = [0, 1, 2].map(k => a.p[k] - b.p[k]), l = Math.hypot(...d) || .01, m = 1.98; if (l < m) { const e = (m - l)/2, vn = [0, 1, 2].reduce((t, k) => t + (a.v[k] - b.v[k])*d[k]/l, 0); for (let k = 0; k < 3; k++) { const x = d[k]/l; a.p[k] += x*e*.5; b.p[k] -= x*e*.5; if (vn < 0) { a.v[k] -= vn*x*.62; b.v[k] += vn*x*.62; } } if (vn < -14) s.ev.push(['clink', -vn/50]); } }
      }
    }
    // 見えている水面。傾けても、残りは氷の奥に引っかかっている
    const cap = (-13 - 22*(1 - cl(s.V/LV.V, 0, 1)))/DEG, pt = Math.min(phi, cap); s.pv += (pt - s.pv)*(1 - Math.exp(-dt*7)); const sl = Math.sin(s.time*9)*.02*cl(Math.abs(s.w)/40, 0, 1), n = [sl, Math.cos(s.pv), Math.sin(s.pv)]; s.n = n; s.h = s.V > .03 ? level(s.V*1.55, n) : -99;
    C.forEach((c, i) => { P.set(c.p, i*3); mat(c.q, M, i); });
  }
  return {reset, step, need, P, M, get S() { return S; }, get C() { return C; }, N, HS, H};
};
