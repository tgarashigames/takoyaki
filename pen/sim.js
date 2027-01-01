/* 動き。ボールペンの玉の濡れぐあい、紙の傷み、名前の読みやすさ。描画も音も知らない。
   長さは cm（画面の横はばが 12cm）。x は右、y は下。箱の奥のふちが y=0 */
window.PenSim = (ev = () => {}) => {
  /* 手ざわり。W=玉の濡れ 0..1
     gain=まんべんなく転がしたとき、1cm で濡れる量 rate=同じく 1秒で濡れる量（小さくゆっくりの輪でも出るように） use=まっすぐ書いて 1cm で減る量 dry=紙から離している間、1秒で減る量（grace 秒までは減らない） still=紙の上で止まっている間に減る量
     vw,vw2=名前を書くときの速さ（超えるとインクが切れる） vs,vs2=ぐるぐるの速さ（超えると玉がすべる）
     fresh,worn=紙の新しさ（同じ所をなぞった長さ） rip=やぶれる長さ torn=この数やぶれたら次の紙 mess=枠の中をよごせる長さ tol=みぞから外れてよいはば pull=みぞに吸いつく近さ
     bead=出すぎたインクがたまる速さ drop=紙に落ちる量 need=1画のうち、これだけ書けたら書けたことにする */
  const LV = {gain: .075, rate: .55, use: .038, dry: .06, grace: .35, still: .03, vw: 15, vw2: 27, vs: 45, vs2: 85, fresh: 1.4, worn: 3.6, rip: 3.8, mess: 16, tol: .60, pull: 1.25, bead: .020, drop: .45, torn: 1, need: .84};
  const cl = (v, a, b) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { v = cl((v - a)/(b - a), 0, 1); return v*v*(3 - 2*v); }, hy = Math.hypot;
  const SLIP = [-5.2, .6, 5.2, 16], SIGN = [-4.9, 3.75, 4.9, 9.6], CELL = .4, GW = 32, GH = 60;
  /* 名前「山田」。1文字は -1..1 のます。手で書いた形 */
  const YAMA = [[[.02, -.95], [-.03, -.2], [.0, .35], [-.03, .76]], [[-.80, -.22], [-.84, .25], [-.80, .80], '-', [-.80, .80], [-.1, .82], [.80, .76]], [[.84, -.34], [.80, .2], [.82, .90]]];
  const DEN = [[[-.86, -.70], [-.84, .1], [-.77, .86]], [[-.86, -.70], [0, -.76], [.84, -.82], '-', [.84, -.82], [.86, -.1], [.78, .90]], [[.0, -.72], [-.03, 0], [.02, .72]], [[-.78, .03], [0, .0], [.80, -.03]], [[-.76, .76], [0, .79], [.76, .75]]];
  const path = (pts, cx, cy, s) => { const out = [], seg = [[]]; for (const p of pts) p === '-' ? seg.push([]) : seg[seg.length - 1].push(p);
    for (const g of seg) for (let i = 0; i < g.length - 1; i++) { const a = g[i - 1] || g[i], b = g[i], c = g[i + 1], d = g[i + 2] || c, n = 24; for (let k = out.length ? 1 : 0; k <= n; k++) { const t = k/n, q = j => .5*(2*b[j] + (c[j] - a[j])*t + (2*a[j] - 5*b[j] + 4*c[j] - d[j])*t*t + (3*b[j] - a[j] - 3*c[j] + d[j])*t*t*t); out.push([cx + s*q(0), cy + s*q(1)]); } }
    const r = [out[0]]; let acc = 0; for (let i = 1; i < out.length; i++) { let [x0, y0] = r[r.length - 1], d = hy(out[i][0] - x0, out[i][1] - y0); if (d >= .11) r.push(out[i]); } r.push(out[out.length - 1]); return r; };
  const STROKES = [...YAMA.map(p => path(p, -2.42, 6.95, 1.95)), ...DEN.map(p => path(p, 2.42, 6.92, 1.92))];
  const PTS = []; STROKES.forEach((s, k) => s.forEach((p, i) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], l = hy(b[0] - a[0], b[1] - a[1]) || 1; PTS.push({x: p[0], y: p[1], tx: (b[0] - a[0])/l, ty: (b[1] - a[1])/l, k, i, on: 0}); }));
  const S = {LV, STROKES, PTS, SLIP, SIGN, W: .1, down: false, x: -.4, y: 8.5, lift: 1, v: 0, sheet: 1, mess: 0, bead: 0, rips: 0, blots: 0, mode: 'write', cov: 0, eff: 0, ink: 0, t: 0, rolled: 0, block: 0, wear: new Float32Array(GW*GH), over: 0, zone: ''};
  const B = new Float32Array(8); let tgt = null, q = [], pts = [], air = 9, lag = 0, len = 0, ph = 0, bad = 0, out = [], strokeInk = 0;
  const inS = (r, x, y, m = 0) => x > r[0] + m && x < r[2] - m && y > r[1] + m && y < r[3] - m;
  const cell = (x, y) => { const i = Math.floor((x + 6.4)/CELL), j = Math.floor(y/CELL); return i < 0 || j < 0 || i >= GW || j >= GH ? -1 : j*GW + i; };
  const h1 = i => { const s = Math.sin(i*127.1)*43758.5453; return s - Math.floor(s); }, nz = x => { const i = Math.floor(x), f = x - i; return h1(i)*(1 - f) + h1(i + 1)*f; };
  function near(x, y) { let b = null, d = 9; for (const p of PTS) { const e = hy(p.x - x, p.y - y); if (e < d) { d = e; b = p; } } return [b, d]; }

  /* 玉が 1歩 転がる。戻り値は、紙に出たインクの濃さ */
  function roll(x, y, dx, dy, ds, v) {
    const an = Math.atan2(dy, dx), b = ((Math.round(an/(Math.PI/4))%8) + 8)%8, k = Math.exp(-ds/2.6); let s = 0, q = 0; for (let i = 0; i < 8; i++) { B[i] *= k; } B[b] += ds; for (const h of B) { s += h; q += h*h; }
    const eff = S.eff = q ? s*s/q/8*Math.min(1, s/1.6) : 0, rub = s ? 2*Math.min(B[b], Math.max(B[(b + 3)%8], B[(b + 4)%8], B[(b + 5)%8]))/s : 0, round = Math.max(sm(.26, .62, eff), .85*sm(.12, .42, rub)*Math.min(1, s/1.6)), /* rub=行ったり来たり。輪ほどではないが、インクは出る */ slip = inS(SLIP, x, y), sign = inS(SIGN, x, y), c = cell(x, y), wr = c < 0 ? 0 : S.wear[c];
    S.zone = sign ? 'sign' : slip ? 'slip' : y > 0 ? 'card' : ''; if (!S.zone) return 0;
    const hole = slip && wr < 0, fresh = hole ? 0 : slip ? 1 - .6*sm(LV.fresh, LV.worn, wr) : .8, skid = sm(LV.vs, LV.vs2, v), fast = sm(LV.vw, LV.vw2, v)*(1 - round);
    if (S.W < 1.08) S.W += (LV.gain + LV.rate/Math.max(v, 2.5))*round*fresh*(1 - .8*skid)*(1.12 - S.W)*ds; S.W -= LV.use*(1 - round)*(1 + 2.2*fast)*ds*(S.W > .1 ? 1 : .2); S.W = cl(S.W, 0, 1.1);
    S.fresh = fresh; S.fuzz = hole ? 0 : sm(.45, 1, wr/LV.rip); S.skid = skid*round; S.fast = fast;
    if (S.W > .96 && round > .5) S.bead = Math.min(1.3, S.bead + LV.bead*ds);
    /* インクが出るまでは、紙はいたみにくい */ if (c >= 0 && slip && !hole) { S.wear[c] += ds*(1 + 1.6*skid)*(1 - .5*sm(.3, .6, rub))*(.25 + .75*sm(.55, .85, S.W))*(sign ? .28 : 1); if (S.wear[c] > LV.rip) rip(x, y, c, sign); }
    lag = Math.max(0, lag - ds); len += ds; const w = (S.W - .15*round)*(1 - .85*fast)*(lag > 0 ? .35 : 1)*(1 - .7*skid), fl = sm(.17, .50, w); let ink = hole ? 0 : cl((fl - nz(len*4.3 + ph)*.62*(1 - fl) - nz(len*17)*.25*(1 - fl))*1.7, 0, 1); if (!slip) ink *= .8;
    if (ink > .3) { strokeInk += ds; if (sign) { const [p, d] = near(x, y); if (d > LV.tol || eff > .5) { S.mess += ds*ink; } } }
    if (ink > .38 && sign && eff < .45) for (const p of PTS) if (!p.on && Math.abs((p.x - x)*p.tx + (p.y - y)*p.ty) < .16 && Math.abs((p.x - x)*p.ty - (p.y - y)*p.tx) < LV.tol && Math.abs(p.tx*dx + p.ty*dy) > .7) { p.on = 1; bad = 1; }
    return ink;
  }
  function rip(x, y, c, sign) { S.rips++; const i = c%GW, j = c/GW | 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const q = (j + b)*GW + i + a; if (q >= 0 && q < GW*GH && hy(a, b) < 1.2) S.wear[q] = -1; } if (S.t - S.ripAt > .6) S.torn++; S.ripAt = S.t; ev('rip', x, y); if (sign || S.torn >= LV.torn) spoil('rip'); }
  function blot(x, y) { const r = .13 + .20*S.bead, sign = inS(SIGN, x, y); S.blots++; S.W = Math.min(S.W, .86); if (sign) S.mess += 1 + 1.6*S.bead; ev('blot', x, y, r); S.bead = 0; }
  function spoil(why) { if (S.mode !== 'write') return; S.mode = 'spoil'; S.why = why; S.block = 1.7; up(); ev('spoil', why); }
  function sheet() { S.sheet++; S.torn = 0; S.mess = 0; S.wear.fill(0); PTS.forEach(p => { p.on = S.keep.has(p.k) ? 1 : 0; }); S.mode = 'write'; cover(); ev('sheet'); }
  function cover() { let ok = true, tot = 0, on = 0; S.left = []; STROKES.forEach((s, k) => { const a = PTS.filter(p => p.k === k); let z = -1; if (a.some(p => p.on)) for (let i = 0; i <= a.length; i++) if (i === a.length || a[i].on) { if (i - z - 1 <= 4) for (let j = z + 1; j < i; j++) a[j].on = 1; z = i; } const n = a.filter(p => p.on).length; tot += a.length; on += n; if (n/a.length < LV.need) { ok = false; S.left.push(k); } else if (S.mess < 5) S.keep.add(k); }); S.cov = on/tot; return ok; }

  /* 指がみぞの近くにあれば、ペン先はみぞの上を走る。向きは、ペン先でなく指そのものの動きで見る。
     みぞに沿った向きには引っぱらないので、進むのは指のぶんだけ */
  let fx = 0, fy = 0, mx_ = 0, my_ = 0, lock = -1;
  function magnet(x, y, first) {
    if (first) { mx_ = my_ = 0; lock = -1; } else { mx_ = mx_*.75 + (x - fx); my_ = my_*.75 + (y - fy); } fx = x; fy = y; if (!inS(SIGN, x, y, -.3)) { lock = -1; return [x, y]; }
    const l = hy(mx_, my_); let b = null, c = 9, d = 0; for (const p of PTS) { const e = hy(p.x - x, p.y - y); if (e > LV.pull) continue; const q = e + (p.on ? .18 : 0) - (p.k === lock ? .22 : 0) + (l > .08 ? .9*(1 - Math.abs(p.tx*mx_ + p.ty*my_)/l) : 0); if (q < c) { c = q; b = p; d = e; } }
    if (!b) { lock = -1; return [x, y]; } lock = b.k; const ox = b.x - x, oy = b.y - y, t = ox*b.tx + oy*b.ty, k = .88*(1 - sm(LV.pull*.62, LV.pull, d))*(1 - sm(.34, .55, S.eff)); return [x + (ox - t*b.tx)*k, y + (oy - t*b.ty)*k];
  }
  function down(x, y) { if (S.mode !== 'write') return false; S.down = true; tgt = [x, y]; q = []; pts = [[x, y]]; lag = Math.min(.55, .06 + air*.24); ph = Math.random()*99; S.v = 0; strokeInk = 0; S.x = x; S.y = y; S.eff = 0; const [mx, my] = magnet(x, y, true); S.x = mx; S.y = my; pts = [[mx, my]]; if (S.bead > LV.drop && y > 0) blot(mx, my); ev('down', mx, my); air = 0; return true; }
  function move(x, y) { if (S.down) { tgt = [x, y]; q.push(tgt); if (q.length > 24) q.shift(); } }
  function up() { if (!S.down) return; S.down = false; air = 0; B.fill(0); ev('up', strokeInk); }
  function follow(g, dt) {
    const m = magnet(g[0], g[1]), a = pts[pts.length - 1], k = 1 - Math.exp(-dt*75), n = [a[0] + (m[0] - a[0])*k, a[1] + (m[1] - a[1])*k], d = hy(n[0] - a[0], n[1] - a[1]); S.v += (d/dt - S.v)*(1 - Math.exp(-dt*22)); S.rolled += d; let ink = 0;
    if (d > .004) {
      const p0 = pts.length > 1 ? pts[pts.length - 2] : a, s = [(p0[0] + a[0])/2, (p0[1] + a[1])/2], e = [(a[0] + n[0])/2, (a[1] + n[1])/2], L = hy(a[0] - s[0], a[1] - s[1]) + hy(e[0] - a[0], e[1] - a[1]), N = Math.max(1, Math.ceil(L/.055)); let [px, py] = s;
      for (let i = 1; i <= N && S.down; i++) { const t = i/N, u = 1 - t, x = u*u*s[0] + 2*u*t*a[0] + t*t*e[0], y = u*u*s[1] + 2*u*t*a[1] + t*t*e[1], dx = x - px, dy = y - py, ds = hy(dx, dy); if (ds < 1e-5) continue; const q = roll(x, y, dx/ds, dy/ds, ds, S.v); if (S.zone) out.push([px, py, x, y, q, S.zone === 'card' ? .5 : 1, S.v, S.zone === 'card' ? 0 : S.fuzz]); ink = Math.max(ink, q); px = x; py = y; }
      pts.push(n); if (pts.length > 4) pts.shift();
    } else S.W = Math.max(0, S.W - LV.still*dt);
    return ink;
  }
  function step(dt) {
    S.t += dt; out.length = 0; if (S.block > 0 && (S.block -= dt) <= 0) sheet();
    S.lift += ((S.down ? 0 : 1) - S.lift)*(1 - Math.exp(-dt*(S.down ? 40 : 14)));
    if (!S.down) { air += dt; S.v *= Math.exp(-dt*20); S.ink = 0; S.rolled = 0; if (S.mode === 'write') S.W = Math.max(.0, S.W - LV.dry*dt*(air > LV.grace ? 1 : 0)); S.skid = S.fast = 0; return out; }
    let ink = 0; const list = q.length ? q : [tgt]; q = []; S.rolled = 0; for (const g of list) if (S.down) ink = Math.max(ink, follow(g, dt/list.length)); // 画面の1コマの間に届いた指の動きを、ぜんぶなぞる
    const n = pts[pts.length - 1];
    S.ink += (ink - S.ink)*.5; S.x = n[0]; S.y = n[1];
    if (S.mess > LV.mess) spoil('mess'); else if (bad) { bad = 0; if (cover() && S.mode === 'write') { S.mode = 'done'; up(); ev('done'); } }
    return out;
  }
  function reset() { Object.assign(S, {W: .1, down: false, x: STROKES[1][Math.round(STROKES[1].length*.62)][0], y: 8.5, keep: new Set([0]), lift: 1, v: 0, sheet: 1, mess: 0, bead: 0, rips: 0, torn: 0, ripAt: -9, blots: 0, mode: 'write', t: 0, block: 0, ink: 0}); S.wear.fill(0); air = 9; const cut = STROKES[1].length*.60 | 0; S.cut = cut; PTS.forEach(p => { p.on = p.k === 0 || p.k === 1 && p.i < cut ? 1 : 0; }); S.y = STROKES[1][cut][1]; S.x = STROKES[1][cut][0]; cover(); }
  reset(); return {S, down, move, up, step, reset, near, inS, spoil};
};
