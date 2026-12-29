/* 育つ速さの確かめ。node hayasa.js  … 1日3回、5分ずつ遊ぶ人が、どの写真にいつ着くか。来客は2分に1回、30秒間7倍とみなす */
const D = require('../data.js');
function run(tidy) {
  const s = { n: D.EX.map(() => 0), bank: 0, total: 0, reb: 0 }, seen = {}; let t = 0, chairs = 1, log = [];
  const gain = x => { s.bank += x; s.total += x; for (const p of D.PIC) if (s.total >= p[1] && !(p[0] in seen)) { seen[p[0]] = t; if (p[0][0] !== 'a' || p[0] === 'a16') log.push(p[0] + ' ' + (t < 5400 ? (t / 60).toFixed(1) + '分' : (t / 86400).toFixed(1) + '日') + (chairs > 1 ? '(' + chairs + '脚目)' : '')); } };
  const buy = () => { for (let g = 0; g < 300; g++) { let b = -1, v = 1e99; for (let i = 0; i < 12; i++) { const c = D.cost(i, s.n[i]); if (c > s.bank * 30 + 50) continue; const d = D.each(i, s.n[i] + 1) - D.each(i, s.n[i]), w = c / d; if (w < v) { v = w; b = i; } } if (b < 0 || D.cost(b, s.n[b]) > s.bank) return; s.bank -= D.cost(b, s.n[b]); s.n[b]++; } };
  for (let day = 0; day < 30; day++) for (const [gap, play] of [[0, day ? 300 : 900], [5 * 3600, 300], [7 * 3600, 300], [12 * 3600 - 900, 0]]) {
    gain(D.rate(s) * D.AWAY * gap); t += gap;
    if (tidy && gap && play && D.rebound(s.total) > s.reb * 1.0 + 12) { s.reb += D.rebound(s.total); s.n.fill(0); s.bank = s.total = 0; chairs++; }
    for (let k = 0; k < play; k++) { gain(D.rate(s) * (k % 120 > 90 ? 7 : 1) + D.tap(s) * 4); buy(); t++; }
  }
  console.log(tidy ? '【片づける人】' : '【片づけない人】', log.join(' / '), '\n 30日後', s.total.toExponential(1), 'リバウンド', s.reb, chairs + '脚目');
}
run(false); run(true);
