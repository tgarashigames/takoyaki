/* 前の人が残した部屋：置き方を読む・仮の「前の人」を作る */
import { N, SEEDS, SPOTS } from './kiroku.js';
import { SPOT, OBJ } from './room.js';

export const gx = i => -2.7 + (i + .5) * 5.4 / N, cell = v => Math.max(0, Math.min(N - 1, Math.floor((v + 2.7) / 5.4 * N)));
export const rot = r => r * Math.PI / 8;
export function rng(s) { let a = (s * 2654435761 + 12345) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pointing = o => OBJ[o.obj].dir && !((o.obj === 1 || o.obj === 2) && o.pose === 1);
/* その置き方は、9つのうちどれを指して見えるか。→ {spot, how:'near'|'point'} か null */
export function reads(o) {
  const x = gx(o.x), z = gx(o.z), a = rot(o.rot), fx = Math.sin(a), fz = Math.cos(a);
  let near = null, nd = .72, pt = null, pa = .3;
  SPOT.forEach((s, i) => {
    const dx = s.at[0] - x, dz = s.at[2] - z, d = Math.hypot(dx, dz);
    if (d < nd) { nd = d; near = i; }
    if (pointing(o) && d > .3) { const g = Math.acos(Math.max(-1, Math.min(1, (dx * fx + dz * fz) / d))); if (g < pa) { pa = g; pt = i; } }
  });
  if (near != null) return { spot: near, how: 'near' };
  return pt != null ? { spot: pt, how: 'point' } : null;
}
/* 部屋の種から決まるもの：ラジオの周波数、アンテナの向き、にせの放送 */
export function facts(o) {
  const r = rng(o.seed + 7), c = SPOT[o.ans].c, f = [];
  while (f.length < 4) { const v = 770 + Math.floor(r() * 120); if (f.every(u => Math.abs(u - v) > 14)) f.push(v); }
  let ant = Math.round(20 + r() * 140); if (Math.abs(ant - 90) < 18) ant += 34;
  return { color: c, freq: f[0], ant, stations: [{ f: f[0], t: 'landlord' }, { f: f[1], t: 'uranai', c: (c + 1) % 3 }, { f: f[2], t: 'uranai2', c: (c + 2) % 3 }, { f: f[3], t: 'tenki' }] };
}
/* 試作用の「前の人」。本物の置き方がたまるまでの代わり。
   kind: 正直 / 同じ色の別の場所へ誘ううそ / 適当なうそ / 意味のわからない置き方 */
export function stranger(kind, seed) {
  const r = rng(seed), pick = n => Math.floor(r() * n), k = kind || (v => v < .52 ? 'honest' : v < .8 ? 'lie' : v < .9 ? 'sloppy' : 'odd')(r());
  const ans = pick(SPOTS), same = SPOT.map((s, i) => i).filter(i => i !== ans && SPOT[i].c === SPOT[ans].c), diff = SPOT.map((s, i) => i).filter(i => SPOT[i].c !== SPOT[ans].c);
  const to = k === 'honest' ? ans : k === 'lie' ? same[pick(2)] : k === 'sloppy' ? diff[pick(6)] : null;
  const good = k === 'honest', o0 = { ans, seed: pick(SEEDS), miss: good ? pick(3) : 2 + pick(5), react: r() < .8 ? (good ? 1 : 2) : 3 };
  for (let i = 0; i < 4000; i++) {
    const o = { ...o0, obj: pick(6), x: pick(N), z: pick(N), rot: pick(16), pose: r() < .75 ? 0 : 1 + pick(2) }, x = gx(o.x), z = gx(o.z);
    if (Math.hypot(x + .25, z + .1) < 1 || x < -2.1 || z < -1.9) continue;          // ちゃぶ台の上と家具の中はさける
    if (SPOT.some(s => Math.hypot(s.at[0] - x, s.at[2] - z) < .42)) continue;
    const w = reads(o); if ((w ? w.spot : null) === to) return o;
  }
  return { ...o0, obj: 0, x: 20, z: 20, rot: 0, pose: 0 };
}
