/* 足のポーズ。うつ伏せで、かかとと足の裏が上。もとの右足を鏡に映して左足にしている。長さは cm、x=右 y=奥 z=上 */
window.Leg = (() => {
  const HIP = [-11.04, 4.86, 1.23], KNEE = [-15.81, -36.95, 3.2], ANK = [-21.96, -74.48, -.09], BALL = [-22, -80.3, 13], PAD = [-22, -79.5, 17.2];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, s) => [a[0]*s, a[1]*s, a[2]*s], dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2], len = a => Math.hypot(a[0], a[1], a[2]), nz = a => mul(a, 1/(len(a) || 1));
  const cross = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
  // 行列は行ごとの9個
  const mm = (A, B) => { const r = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(A[i*3]*B[j] + A[i*3 + 1]*B[3 + j] + A[i*3 + 2]*B[6 + j]); return r; };
  const mv = (A, v) => [A[0]*v[0] + A[1]*v[1] + A[2]*v[2], A[3]*v[0] + A[4]*v[1] + A[5]*v[2], A[6]*v[0] + A[7]*v[1] + A[8]*v[2]];
  const tr = A => [A[0], A[3], A[6], A[1], A[4], A[7], A[2], A[5], A[8]];
  const basis = (a, f) => { a = nz(a); f = nz(sub(f, mul(a, dot(f, a)))); const c = cross(a, f); return [c[0], a[0], f[0], c[1], a[1], f[1], c[2], a[2], f[2]]; };
  const flip = B => [-B[0], B[1], B[2], -B[3], B[4], B[5], -B[6], B[7], B[8]];
  const rx = t => { const c = Math.cos(t), s = Math.sin(t); return [1, 0, 0, 0, c, -s, 0, s, c]; }, ry = t => { const c = Math.cos(t), s = Math.sin(t); return [c, 0, s, 0, 1, 0, -s, 0, c]; }, rz = t => { const c = Math.cos(t), s = Math.sin(t); return [c, -s, 0, s, c, 0, 0, 0, 1]; };
  const W0 = [-1, 0, 0, 0, 0, 1, 0, -1, 0], L1 = len(sub(KNEE, HIP)), L2 = len(sub(ANK, KNEE)), B1 = tr(basis(sub(KNEE, HIP), [0, 0, 1])), B2 = tr(basis(sub(ANK, KNEE), [0, 0, 1]));
  const foot = (yaw, pitch, lean = 0) => mm(mm(mm(rz(yaw), ry(-lean)), rx(pitch)), W0);
  return {
    LEN: L1 + L2,
    ankle(toe, yaw, pitch, lean) { return sub(toe, mv(foot(yaw, pitch, lean), sub(PAD, ANK))); },
    pose(hip, ank, yaw, pitch, curl, lean, back = 0) {   // back=お尻を布団の中に残す長さ
      const d = sub(ank, hip), D = Math.min(len(d), (L1 + L2)*.9995), u = nz(d), a = (L1*L1 - L2*L2 + D*D)/(2*D), h = Math.sqrt(Math.max(L1*L1 - a*a, 0));
      // ひざの皿は下向き。曲げるとひざは床にぶつかるので、そのぶん外へ開く
      const room = Math.max(hip[2] + u[2]*a - 7.5, .5), ct = Math.min(.94, room/Math.max(h, .1)), side = t => { const p = [Math.sqrt(1 - t*t), 0, -t]; return nz(sub(p, mul(u, dot(p, u)))); }, pole = side(ct);
      const knee = add(add(hip, mul(u, a)), mul(pole, h)), low = nz(add(mul(pole, .5), [0, 0, -.6])), R1 = mm(flip(basis(sub(knee, hip), pole)), B1), R2 = mm(flip(basis(sub(ank, knee), low)), B2), RF = foot(yaw, pitch, lean), RT = mm(RF, rx(curl)), RP = [-1, 0, 0, 0, -1, 0, 0, 0, -1];
      const ball = add(ank, mv(RF, sub(BALL, ANK)));
      const bones = [[RP, HIP, add(hip, [0, -back, 0])], [R1, HIP, hip], [R2, KNEE, knee], [RF, ANK, ank], [RT, BALL, ball]], m = new Float32Array(80);
      bones.forEach(([R, o, p], i) => { const t = sub(p, mv(R, o)); m.set([R[0], R[3], R[6], 0, R[1], R[4], R[7], 0, R[2], R[5], R[8], 0, t[0], t[1], t[2], 1], i*16); });
      const at = v => add(ank, mv(RF, sub(v, ANK))), pel = add(hip, add([0, -back, 0], mv(RP, [11, 4, -2])));
      // 影と布団のふくらみに使う、太さのある線分
      const caps = [[pel, add(pel, [0, -8, 0]), 14], [hip, knee, 7.6], [knee, ank, 5], [at([-22, -77.6, -1.5]), at([-22, -78.2, 8]), 3.5], [at([-20.4, -79.8, 11]), add(ball, mv(RT, sub([-20.2, -80.4, 17.4], BALL))), 1.5], [at([-23.4, -79.8, 9]), add(ball, mv(RT, sub([-24.4, -80.5, 15.4], BALL))), 1.5]];
      return {m, caps, knee, ank};
    }
  };
})();
