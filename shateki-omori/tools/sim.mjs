/* 難しさを数える。コルク3発で落とせる割合を、撃ちかたごとに。node tools/sim.mjs [中身のid…] */
import {makeWorld, dirTo, MUZZLE, BOX} from '../phys.js';
import {ITEMS} from '../items.js';
/* K=.9 のように書くと、重さをその倍にしてためす */
const K = +(process.env.K || 1);
const g = () => Math.sqrt(-2*Math.log(1 - Math.random()))*Math.cos(6.283*Math.random()), N = +(process.env.N || 60);
function play(it, f) { const w = makeWorld(); w.put(it); w.step(.2);
  for (let i = 0; i < 3; i++) { const [u, v] = f(i, w), p = w.toWorld([u*BOX.w/2, v*BOX.h/2, BOX.d/2]), d = dirTo(p), h = w.ray(MUZZLE, d); if (h) w.hit(h, d);
    for (let t = 0; t < 180; t++) { w.step(1/60); if (w.fallen()) return i + 1; if (t > 50 && w.still > .25) break; } } return 0; }
const n = (u, v, s = .13) => [Math.max(-.95, Math.min(.95, u + g()*s)), Math.max(-.95, Math.min(.95, v + g()*s))], sg = w => Math.sign(w.item.x || 1);
const HOW = {'まん中だけ': () => n(0, 0), 'てきとう': () => [Math.random()*1.8 - .9, Math.random()*1.8 - .9], '重い側': (i, w) => n(sg(w)*.7, .2), '上のまん中': () => n(0, .8), '1発さぐって軽い側の上': (i, w) => i ? n(-sg(w)*.7, .75) : n(0, .7), '軽い側の上': (i, w) => n(-sg(w)*.7, .75)};
const ids = process.argv.slice(2);
for (const it of ITEMS.filter(i => !ids.length || ids.includes(i.id))) console.log(it.n.padEnd(10, '　'), (it.m*K).toFixed(2), Object.entries(HOW).map(([k, f]) => { let a = [0, 0, 0, 0]; for (let i = 0; i < N; i++) a[play({...it, m: it.m*K, x: it.x*(i%2 ? 1 : -1)}, f)]++; return k + ' ' + Math.round((1 - a[0]/N)*100) + '%' + (a[1] ? `(1発${Math.round(a[1]/N*100)})` : ''); }).join(' | '));
