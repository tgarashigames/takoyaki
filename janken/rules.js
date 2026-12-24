/* 連戦じゃんけんの中身（画面なし）。ルール、勝ち負けの判定、相手の考え方、レート。
   手は 0=グー 1=チョキ 2=パー。人は 0=あなた 1=相手。
   手札はグー、チョキ、パーが2枚ずつ。出した手は1枚へる。1つの戦で出すのは1回だけ。
   あいこの戦は、つぎの戦へ持ち越し。つぎに勝った人が、そのぶんも取る。
   負けた人は、負けた手に応じて「自分が得するルール」か「相手が損するルール」を1つ手に入れる。
   もらえるルールは試合ごとに3つ（グー用、チョキ用、パー用）。2人とも同じで、最後まで変わらない。だから先まで読める。
   st = {round, s:[勝ち数], hand:[人ごとの残り枚数], pot:持ち越し, last:[前の戦の手], won:前の戦に勝った人(あいこは -1), notes:[貼り紙], cards:[グー/チョキ/パーで負けたらもらえるルール]}
   貼り紙 = {r:ルール, h:そのルールの手, p:効く人, at:貼られた戦, live:効いているか}
   損するルールの手は、負けた手に勝つ手（グーで負けたら、相手のパーが弱くなる）。
   勝ち負けを変える2人のルールがぶつかったら、どちらも効かず、ふつうのじゃんけんどおりになる。
   もう持っているルールは、もう1枚はもらえない。
   縛りで出せる手がなくなるときは、その戦だけ縛りは効かない。手札が0枚になったら、1枚ずつもどる。
   5戦で同点なら、貼り紙をぜんぶはがして、手札もなしの、ただのじゃんけんで決める。 */
(function (root) {
  'use strict';
  const HANDS = ['グー', 'チョキ', 'パー'], LAST = 5, FULL = 2;
  const sum = a => a[0] + a[1] + a[2];

  /* ---------- ルール ----------
     1つずつ [名前, だれに効くか, いつまで, 文, 中身]
     だれに: me=負けた人（得） foe=勝った人（損）
     いつまで: ever=ずっと next=次の戦だけ now=その場で1回
     文: X=そのルールの手 L=それに負ける手 W=それに勝つ手。効く人の名前は抜いてある
     中身の (c, h) は c=効く人から見た場面、h=そのルールの手
       c.m 出した手 c.o 相手の手 c.s 自分の勝ち数 c.os 相手の勝ち数 c.last 前の戦の手 c.n 出した手の残り枚数(出す前)
       c.hand 手札 c.pot 持ち越し c.won 前の戦(1勝ち 0負け -1あいこ) c.r 何戦目
     out(c,h,w) 勝ち負けを変える。w と返す値は 1=勝ち 0=あいこ -1=負け。変えないなら undefined
     bon(c,h)   勝ったときに足す数        ex(c,h,w) 勝ち負けに関係なく自分に足す数
     zw(c,h)    true なら勝ちを数えない    zl(c,h) true なら負けを数えない
     keep(c,h,w) true なら出した手がへらない  ban(c,h,k) true なら手 k を出せない
     run(S,p,h) その場で起きること。p=効く人 */
  const LIST = [
    // 勝ち負けが変わる
    ['mirror', 'me', 'ever', 'Xは、あいこでも勝ち', { out: (c, h, w) => (w === 0 && c.m === h ? 1 : undefined) }],
    ['strong', 'me', 'ever', 'Xが、Wにも勝つ', { out: (c, h) => (c.m === h && c.o === (h + 2) % 3 ? 1 : undefined) }],
    ['block', 'me', 'ever', 'Xは、Wに負けない', { out: (c, h, w) => (w < 0 && c.m === h && c.o === (h + 2) % 3 ? 0 : undefined) }],
    ['mlose', 'foe', 'ever', 'Xは、あいこなら負け', { out: (c, h, w) => (w === 0 && c.m === h ? -1 : undefined) }],
    ['weak', 'foe', 'ever', 'Xが、Lにも負ける', { out: (c, h) => (c.m === h && c.o === (h + 1) % 3 ? -1 : undefined) }],
    ['dull', 'foe', 'ever', 'Xは、Lに勝てない', { out: (c, h, w) => (w > 0 && c.m === h && c.o === (h + 1) % 3 ? 0 : undefined) }],
    ['mirrorN', 'me', 'next', '次の戦、あいこでも勝ち', { out: (c, h, w) => (w === 0 ? 1 : undefined) }],
    ['mloseN', 'foe', 'next', '次の戦、あいこなら負け', { out: (c, h, w) => (w === 0 ? -1 : undefined) }],
    ['kingN', 'me', 'next', '次の戦、Xは何にでも勝つ', { out: (c, h) => (c.m === h ? 1 : undefined) }],
    ['zeroN', 'foe', 'next', '次の戦、Xは何にでも負ける', { out: (c, h) => (c.m === h ? -1 : undefined) }],
    ['strong5', 'me', 'ever', '5戦目だけ、XがWにも勝つ', { out: (c, h) => (c.r === LAST && c.m === h && c.o === (h + 2) % 3 ? 1 : undefined) }],
    // 勝つと、もっと増える
    ['power', 'me', 'ever', 'Xで勝つと+1勝', { bon: (c, h) => (c.m === h ? 1 : 0) }],
    ['last2', 'me', 'ever', '5戦目に勝つと+1勝', { bon: c => (c.r === LAST ? 1 : 0) }],
    ['next2', 'me', 'next', '次の戦、勝つと+1勝', { bon: () => 1 }],
    ['next3', 'me', 'next', '次の戦、Xで勝つと+2勝', { bon: (c, h) => (c.m === h ? 2 : 0) }],
    ['pot2', 'me', 'ever', '持ち越しを取ると、さらに+1勝', { bon: c => (c.pot ? 1 : 0) }],
    // 負けても平気
    ['safeX', 'me', 'ever', 'Xの負けは、数えない', { zl: (c, h) => c.m === h }],
    ['safeN', 'me', 'next', '次の戦の負けは、数えない', { zl: () => true }],
    ['safe5', 'me', 'ever', '5戦目の負けは、数えない', { zl: c => c.r === LAST }],
    ['loseN', 'me', 'next', '次の戦、負けても+1勝', { ex: (c, h, w) => (w < 0 ? 1 : 0) }],
    ['lose5', 'me', 'ever', '5戦目は、負けても+1勝', { ex: (c, h, w) => (w < 0 && c.r === LAST ? 1 : 0) }],
    ['drawX', 'me', 'ever', 'Xであいこなら+1勝', { ex: (c, h, w) => (w === 0 && c.m === h ? 1 : 0) }],
    ['drawN', 'me', 'next', '次の戦、あいこなら+1勝', { ex: (c, h, w) => (w === 0 ? 1 : 0) }],
    // 相手の勝ちをへらす
    ['nullX', 'foe', 'ever', 'Xの勝ちは、数えない', { zw: (c, h) => c.m === h }],
    ['nullN', 'foe', 'next', '次の戦の勝ちは、数えない', { zw: () => true }],
    ['fineX', 'foe', 'ever', 'Xを出すと−1勝', { ex: (c, h) => (c.m === h ? -1 : 0) }],
    ['fineLX', 'foe', 'ever', 'Xで負けると−1勝', { ex: (c, h, w) => (w < 0 && c.m === h ? -1 : 0) }],
    ['fineN', 'foe', 'next', '次の戦、負けると−1勝', { ex: (c, h, w) => (w < 0 ? -1 : 0) }],
    ['fine5', 'foe', 'ever', '5戦目に負けると−1勝', { ex: (c, h, w) => (w < 0 && c.r === LAST ? -1 : 0) }],
    // 出せる手をしばる
    ['banN', 'foe', 'next', '次の戦、Xを出せない', { ban: (c, h, k) => k === h }],
    ['ban5', 'foe', 'ever', '5戦目に、Xを出せない', { ban: (c, h, k) => c.r === LAST && k === h }],
    ['nosame', 'foe', 'ever', '前の戦と同じ手は禁止', { ban: (c, h, k) => k === c.last }],
    // 手札
    ['cardX', 'me', 'now', 'Xが1枚ふえる', { run: (S, p, h) => { S.hand[p][h]++; } }],
    ['keepX', 'me', 'ever', 'Xは、出してもへらない', { keep: (c, h) => c.m === h }],
    ['keepWin', 'me', 'ever', '勝った手は、へらない', { keep: (c, h, w) => w > 0 }],
    ['keepDraw', 'me', 'ever', 'あいこの手は、へらない', { keep: (c, h, w) => w === 0 }],
    ['keepN', 'me', 'next', '次の戦の手は、へらない', { keep: () => true }]
  ];
  const RULES = {};
  for (const [id, to, life, t, o] of LIST) RULES[id] = { to, life, t, x: /[XLW]/.test(t), ...o };
  const handOf = (r, h) => (RULES[r].to === 'foe' ? (h + 2) % 3 : h);
  const say = (r, h) => RULES[r].t.replace(/[XLW]/g, k => HANDS[(h + { X: 0, L: 1, W: 2 }[k]) % 3]);

  const beats = (a, b) => (b - a + 3) % 3 === 1;
  const live = st => st.notes.filter(n => n.live);
  /* 効く人 p から見た場面 */
  const view = (st, p, m, o) => ({ m, o, s: st.s[p], os: st.s[1 - p], last: st.last[p], n: m === undefined ? 0 : st.hand[p][m], hand: st.hand[p], pot: st.pot, won: st.won < 0 ? -1 : st.won === p ? 1 : 0, r: st.round });

  /* 出せる手。over() は延長で、手札も縛りもない */
  const over = st => st.round > LAST;
  function legal(st, p) {
    if (over(st)) return [0, 1, 2];
    const has = [0, 1, 2].filter(k => st.hand[p][k] > 0), N = st.notes.filter(n => n.live && n.p === p && RULES[n.r].ban);
    if (!N.length) return has;
    const c = view(st, p), out = has.filter(k => !N.some(n => RULES[n.r].ban(c, n.h, k)));
    return out.length ? out : has;
  }

  /* 2つの手から、勝った人 w（あいこは -1）、それぞれの勝ち数の動き d、勝って入る数 pts、効いた貼り紙 why、出した手がもどるか keep を出す */
  function judge(st, a, b) {
    let w = a === b ? -1 : beats(a, b) ? 0 : 1;
    const d = [0, 0], why = [], keep = [false, false];
    if (over(st)) { if (w >= 0) d[w] = 1; return { w, d, pts: 1, why, keep }; }
    const L = live(st), V = [view(st, 0, a, b), view(st, 1, b, a)];
    const seen = p => (w < 0 ? 0 : w === p ? 1 : -1);
    /* 2人のルールの言い分が食いちがったら、もとのまま */
    const say2 = L.map(n => { const f = RULES[n.r].out, now = seen(n.p), to = f && f(V[n.p], n.h, now); return to === undefined || to === now ? null : { n, w: to === 0 ? -1 : to > 0 ? n.p : 1 - n.p }; }).filter(Boolean);
    if (say2.length && say2.every(x => x.w === say2[0].w)) { w = say2[0].w; why.push(say2[0].n); }
    let pts = 0;
    if (w >= 0) {
      pts = 1 + st.pot;
      for (const n of L) if (n.p === w && RULES[n.r].bon) { const x = RULES[n.r].bon(V[w], n.h); if (x) { pts += x; why.push(n); } }
      const zero = L.find(n => { const f = n.p === w ? RULES[n.r].zw : RULES[n.r].zl; return f && f(V[n.p], n.h); });
      if (zero) { pts = 0; why.push(zero); }
      d[w] += pts;
    }
    for (const n of L) {
      const R = RULES[n.r], p = n.p; let hit = 0;
      if (R.ex) { const x = R.ex(V[p], n.h, seen(p)); d[p] += x; hit = x; }
      if (hit) why.push(n);
      if (R.keep && R.keep(V[p], n.h, seen(p))) keep[p] = true;
    }
    return { w, d, pts, why, keep };
  }

  /* p が h で負けたとき、もらえるルールをもう持っているか */
  const owned = (st, p, h) => { const r = st.cards[h]; if (!r || RULES[r].life !== 'ever') return false; const q = RULES[r].to === 'foe' ? 1 - p : p, x = handOf(r, h); return st.notes.some(n => n.live && n.r === r && n.p === q && (!RULES[r].x || n.h === x)); };
  /* 1つの戦を進める。新しい st と、貼られた貼り紙を返す。5戦目は、負けても何ももらえない */
  function settle(st, a, b, j) {
    const n = { round: st.round + 1, won: j.w, pot: j.w < 0 ? st.pot + 1 : 0, s: st.s.map((x, p) => Math.max(0, x + j.d[p])), last: [a, b],
      hand: st.hand.map((c, p) => { const x = c.slice(); if (!j.keep[p]) x[p ? b : a]--; return x; }),
      cards: st.round + 1 < LAST ? st.cards : NONE, notes: st.notes.map(x => (x.live && RULES[x.r].life === 'next' ? { ...x, live: false } : x)) };
    let note = null;
    if (j.w >= 0) {
      const l = 1 - j.w, h = l ? b : a, r = st.cards[h];
      if (r && !owned(st, l, h)) {
        const R = RULES[r];
        note = { r, h: handOf(r, h), p: R.to === 'foe' ? j.w : l, at: st.round, live: R.life !== 'now' };
        if (R.run) R.run(n, note.p, note.h);
        n.notes.push(note);
      }
    }
    if (over(n)) n.pot = 0;
    for (const c of n.hand) if (sum(c) <= 0) c.fill(1);
    return { st: n, note };
  }

  /* この試合の3つを決める。rnd(人, 手) は 0〜1 の数。オンラインでは2台で同じ数になるものを渡す（人を入れかえても同じ3つになるよう、2人ぶんを足す）。
     「自分が得」と「相手が損」がかならず1つは入る */
  const NONE = [null, null, null];
  function start(rnd) {
    const C = [];
    for (let h = 0; h < 3; h++) {
      const same = C.length === 2 && RULES[C[0]].to === RULES[C[1]].to && RULES[C[0]].to;
      const can = Object.keys(RULES).filter(r => !C.includes(r) && RULES[r].to !== same);
      C.push(can[Math.floor((rnd(0, h) + rnd(1, h)) % 1 * can.length)]);
    }
    return { round: 1, s: [0, 0], hand: [[FULL, FULL, FULL], [FULL, FULL, FULL]], pot: 0, last: [-1, -1], won: -1, notes: [], cards: C };
  }
  /* 5戦終わって差があれば決着。同じなら延長 */
  const winner = st => (over(st) && st.s[0] !== st.s[1] ? (st.s[0] > st.s[1] ? 0 : 1) : -1);

  /* ---------- 読みあいの計算 ---------- */
  function solveSq(M, I, K) { // 行 I の混ぜ方 x と値 v: x·M[I,K]=v, Σx=1
    const n = I.length, A = [];
    for (let k = 0; k < n; k++) A.push([...I.map(i => M[i][K[k]]), -1, 0]);
    A.push([...I.map(() => 1), 0, 1]);
    for (let c = 0; c <= n; c++) {
      let p = c; for (let r = c + 1; r <= n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      if (Math.abs(A[p][c]) < 1e-9) return null;
      [A[c], A[p]] = [A[p], A[c]];
      for (let r = 0; r <= n; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let q = c; q <= n + 1; q++) A[r][q] -= f * A[c][q]; }
    }
    return A.map((r, i) => r[n + 1] / r[i]);
  }
  const subs = n => { const o = []; for (let m = 1; m < 1 << n; m++) o.push([0, 1, 2].filter(i => m >> i & 1)); return o; };
  const SUBS = [0, subs(1), subs(2), subs(3)];
  function game(M) { // 行が最大化。{v, x, y}
    const R = M.length, C = M[0].length, T = M[0].map((_, j) => M.map(r => r[j]));
    for (const I of SUBS[R]) for (const K of SUBS[C]) {
      if (I.length !== K.length) continue;
      const x = solveSq(M, I, K), y = x && solveSq(T, K, I);
      if (!y || x.slice(0, -1).some(q => q < -1e-9) || y.slice(0, -1).some(q => q < -1e-9)) continue;
      const v = x[I.length], X = Array(R).fill(0), Y = Array(C).fill(0);
      I.forEach((i, k) => X[i] = Math.max(0, x[k])); K.forEach((j, k) => Y[j] = Math.max(0, y[k]));
      if (M.every(r => r.reduce((s, q, j) => s + q * Y[j], 0) <= v + 1e-7) && T.every(c => c.reduce((s, q, i) => s + q * X[i], 0) >= v - 1e-7)) return { v, x: X, y: Y };
    }
    return { v: M.flat().reduce((p, q) => p + q, 0) / (R * C), x: Array(R).fill(1 / R), y: Array(C).fill(1 / C) };
  }

  /* あなたが勝つ見込みと、いちばん読まれにくい混ぜ方を出す。
     4戦先まで読み、その先は勝ち数の差から見当をつける */
  const DEEP = 4;
  const count = (st, p, to) => st.notes.filter(n => n.live && n.p === p && RULES[n.r].to === to).length;
  const guessV = st => { const left = LAST + 1 - st.round, e = p => count(st, p, 'me') - count(st, p, 'foe'); return 1 / (1 + Math.exp(-(st.s[0] - st.s[1] + .25 * (e(0) - e(1))) * 1.9 / Math.sqrt(left))); };
  function think(st, memo = new Map(), end = st.round + DEEP) {
    if (over(st)) { const wn = winner(st); if (wn >= 0) return { v: wn ? 0 : 1 };
      return { v: .5, A: [0, 1, 2], B: [0, 1, 2], x: [1 / 3, 1 / 3, 1 / 3], y: [1 / 3, 1 / 3, 1 / 3], cell: [[.5, 1, 0], [0, .5, 1], [1, 0, .5]] }; }
    if (st.round >= end) return { v: guessV(st) };
    const key = [st.round, st.s, st.hand, st.pot, st.won, st.last, live(st).map(n => n.r + n.h + n.p)].join('|');
    if (memo.has(key)) return memo.get(key);
    const A = legal(st, 0), B = legal(st, 1);
    const cell = A.map(a => B.map(b => think(settle(st, a, b, judge(st, a, b)).st, memo, end).v));
    const g = game(cell), out = { v: g.v, A, B, x: g.x, y: g.y, cell };
    memo.set(key, out);
    return out;
  }

  /* ---------- 相手 ---------- */
  /* lv は強さ（相手どうしの総当たりの結果から決めた3段階）
     quirk(st, B, t, me) は、B の手それぞれをどれくらい出したいか。w はくせの強さ（残りは読まれにくい混ぜ方） */
  const only = (B, f) => B.map(h => (f(h) ? 1 : 0));
  const soft = (a, k) => { const m = Math.max(...a); return a.map(x => Math.exp((x - m) * k)); };
  const norm = a => { const s = a.reduce((p, q) => p + q, 0); return s > 0 ? a.map(x => x / s) : a.map(() => 1 / a.length); };
  const winsOver = (st, h) => [0, 1, 2].filter(b => judge(st, h, b).w === 1);
  const RIVALS = {
    minami: { lv: 1, name: '新人の南', call: '南', w: .62, rumor: '迷うと、ついグーを出す。', quirk: (st, B) => only(B, h => h === 0) },
    sato: { lv: 2, name: '経理の佐藤', call: '佐藤', w: .75, rumor: '負けたときに、いちばん得な手を選びがち。', quirk: (st, B, t) => {
      const lose = B.map((b, j) => { const c = t.A.map((a, i) => [judge(st, a, b).w, t.cell[i][j]]).filter(q => q[0] === 0); return c.length ? 1 - Math.max(...c.map(q => q[1])) : 1; });
      return soft(lose, 40); } },
    tadokoro: { lv: 1, name: '係長の田所', call: '田所', w: .7, rumor: '勝った手は続ける。負けた手は変える。', quirk: (st, B) => (st.last[1] < 0 ? B.map(() => 1) : only(B, h => (h === st.last[1]) === (st.won === 1))) },
    gen: { lv: 1, name: '警備の源', call: '源', w: .7, rumor: 'あなたが前の戦で出した手に、勝ちにくる。', quirk: (st, B) => (st.last[0] < 0 ? B.map(() => 1) : only(B, h => winsOver(st, st.last[0]).includes(h))) },
    kurokawa: { lv: 2, name: '部長の黒川', call: '黒川', w: .7, rumor: 'いちばん大きく勝てる手に、飛びつく。', quirk: (st, B) => soft(B.map(b => Math.max(...[0, 1, 2].map(a => { const j = judge(st, a, b); return j.w !== 1 ? 0 : j.d[1]; }))), 6) },
    matsu: { lv: 3, name: '清掃の松', call: '松', w: .5, rumor: 'あなたのくせを、おぼえている。', quirk: (st, B, t, me) => {
      const p = guess(st, t.A, me); return soft(B.map((b, j) => 1 - t.A.reduce((s, a, i) => s + p[i] * t.cell[i][j], 0)), 25); } },
    kaicho: { lv: 3, name: '会長の大門', call: '大門', w: 0, rumor: 'うわさが、ひとつもない。', quirk: (st, B) => B.map(() => 1) }
  };
  /* あなたのくせ: 前の戦の手と勝ち負けごとに、次に出した手を数えたもの */
  const habitKey = st => (st.last[0] < 0 ? 'first' : st.last[0] + (st.won === 0 ? 'w' : 'l'));
  function guess(st, A, me) { const c = (me && me[habitKey(st)]) || [0, 0, 0]; return norm(A.map(h => c[h] + 1.2)); }
  function learn(me, st, h) { const k = habitKey(st); (me[k] = me[k] || [0, 0, 0])[h]++; for (let i = 0; i < 3; i++) me[k][i] *= .97; }

  function mix(id, st, me) { // 相手が各手を出す割合
    const R = RIVALS[id], t = think(st);
    const q = norm(R.quirk(st, t.B, t, me));
    return { B: t.B, p: norm(t.y.map((y, i) => y * (1 - R.w) + q[i] * R.w)), t };
  }
  function pick(B, p, rnd) { let x = rnd(); for (let i = 0; i < B.length; i++) if ((x -= p[i]) < 0) return B[i]; return B[B.length - 1]; }

  /* ---------- レート ---------- */
  /* じゃんけんは強い人でも勝率6〜7割なので、差1200で10倍という広い目盛りにする */
  const SPAN = 1200;
  const expect = (me, op) => 1 / (1 + Math.pow(10, (op - me) / SPAN));
  const delta = (me, op, won) => { const d = Math.round(48 * ((won ? 1 : 0) - expect(me, op))); return d || (won ? 1 : -1); };
  const FIRST = 1200, RANKS = [[0, '見習い'], [1150, '四級'], [1300, '三級'], [1420, '二級'], [1540, '一級'], [1700, '師範'], [1850, '名人']];
  const rank = r => RANKS.filter(x => r >= x[0]).pop()[1];
  const nextRank = r => RANKS.find(x => x[0] > r) || null;

  const JK = { HANDS, LAST, FULL, RULES, owned, over, say, handOf, RIVALS, RANKS, FIRST, legal, judge, settle, start, winner, think, game, mix, pick, learn, guess, expect, delta, rank, nextRank, live };
  if (typeof module !== 'undefined') module.exports = JK; else root.JK = JK;
})(this);
