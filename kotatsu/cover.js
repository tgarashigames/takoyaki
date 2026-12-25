/* 道具の雑誌の表紙と裏表紙。どちらも架空のもの。左半分が表紙、右半分が裏 */
window.KotatsuCover = () => {
  const W = 640, H = 860, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = W*2; c.height = H;
  const F = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic",sans-serif', M = '"Hiragino Mincho ProN","Noto Serif JP","Yu Mincho",serif';
  let sd = 7; const rnd = () => (sd = sd*16807%2147483647)/2147483647;
  const text = (t, x, y, px, col, w = 800, f = F, max = 9e3, al = 'left') => { g.font = `${w} ${px}px ${f}`; g.fillStyle = col; g.textAlign = al; g.fillText(t, x, y, max); };
  function mikan(x, y, r) {   // みかん
    g.save(); g.fillStyle = 'rgba(30,14,4,.34)'; g.filter = 'none'; for (let i = 6; i > 0; i--) { g.globalAlpha = .16; g.beginPath(); g.ellipse(x + r*.16, y + r*.78, r*(.8 + i*.05), r*(.24 + i*.04), 0, 0, 7); g.fill(); } g.globalAlpha = 1;
    const a = g.createRadialGradient(x - r*.34, y - r*.42, r*.05, x, y, r*1.08); a.addColorStop(0, '#ffc25a'); a.addColorStop(.35, '#f7941f'); a.addColorStop(.78, '#dd6a0c'); a.addColorStop(1, '#8f3a06'); g.fillStyle = a; g.beginPath(); g.ellipse(x, y, r, r*.86, 0, 0, 7); g.fill(); g.clip();
    for (let i = 0; i < r*9; i++) { const q = rnd()*6.28, d = Math.sqrt(rnd())*r; g.fillStyle = rnd() < .5 ? 'rgba(120,48,0,.16)' : 'rgba(255,214,130,.16)'; g.beginPath(); g.arc(x + Math.cos(q)*d, y + Math.sin(q)*d*.86, r*.012 + rnd()*r*.01, 0, 7); g.fill(); }
    const h = g.createRadialGradient(x - r*.36, y - r*.44, 0, x - r*.36, y - r*.44, r*.3); h.addColorStop(0, 'rgba(255,250,232,.75)'); h.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = h; g.fillRect(x - r, y - r, r*2, r*2);
    g.fillStyle = '#5f6f2a'; g.beginPath(); for (let i = 0; i < 10; i++) { const q = i*.628, d = r*(i%2 ? .05 : .12); g.lineTo(x + r*.06 + Math.cos(q)*d, y - r*.5 + Math.sin(q)*d*.6); } g.fill(); g.restore();
  }
  // 表
  let b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#e9dfca'); b.addColorStop(.55, '#d9c7a6'); b.addColorStop(1, '#a97f50'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  g.fillStyle = '#7d1f22'; g.fillRect(0, 610, W, 250); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,236,206,${.05 + .05*(i%2)})`; g.fillRect(i*80, 610, 38, 250); g.fillRect(0, 610 + i*62, W, 26); }
  [[205, 560, 118], [420, 575, 124], [312, 445, 122]].forEach(q => mikan(...q));
  text('こたつ', 26, 196, 196, '#c8161d', 900, F, 588); text('月刊', 32, 42, 28, '#2b1c14', 700); text('1月号', 608, 42, 28, '#2b1c14', 700, F, 200, 'right');
  text('特集', 34, 270, 30, '#2b1c14', 700); text('出ないで取る', 34, 318, 46, '#1b1512', 800);
  text('足の指、どこまで届くか', 34, 716, 36, '#fff4e2', 700); text('みかんの置き場所を考える', 34, 764, 30, '#fff4e2', 600); text('「あと5分」が終わらない理由', 34, 808, 30, '#fff4e2', 600);
  // 裏：みかんの広告
  b = g.createLinearGradient(W, 0, W*2, H); b.addColorStop(0, '#f6efdf'); b.addColorStop(1, '#ecd9ae'); g.fillStyle = b; g.fillRect(W, 0, W, H);
  mikan(W + 320, 420, 200); text('冬は、', W + 60, 110, 54, '#3a2413', 600, M); text('みかんが届く場所で。', W + 60, 180, 54, '#3a2413', 600, M, 540); text('箱でどうぞ。', W + 320, 720, 40, '#3a2413', 600, M, 540, 'center'); text('とうがらし果樹園', W + 320, 782, 30, '#3a2413', 600, F, 540, 'center');
  g.fillStyle = 'rgba(60,40,20,.05)'; for (let i = 0; i < 5000; i++) g.fillRect(rnd()*W*2, rnd()*H, 2, 2);
  return c;
};
