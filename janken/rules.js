/* 連戦じゃんけんの中身（画面なし）。カード、勝ち負けの判定、相手の考え方、レート。
   手は 0=グー 1=チョキ 2=パー。人は 0=あなた 1=相手。
   5戦して、勝ち数の多いほうが勝ち。あいこが3回つづいた戦は引き分けで、次の戦へ進む。
   はじめに、2人とも同じ15枚から3枚ずつ選んでデッキにする。デッキはおたがいに見える。負けた人は、デッキから1枚出せる（出さなくてもよい。5戦目はなし）。
   カードは3種類が5枚ずつ。場=2人ともに効く。1枚だけで、新しい場が出ると入れかわる 得=出した人が得 損=相手が損
   st = {round, d:この戦のあいこの数, s:[勝ち数], last:[前に出した手], deck:[3枚, 3枚]}
   カード = {r:名前, h:そのカードの手, u:0=まだ出していない 1=効いている 2=おわった}
   5戦で同点なら、カードをぜんぶはずして、ただのじゃんけんで決める。 */
(function (root) {
  'use strict';
  const HANDS = ['グー', 'チョキ', 'パー'], LAST = 5, DRAWS = 3, SIZE = 3;

  /* ---------- カード ----------
     1つずつ [名前, 種類, 絵, 文, 中身]。種類: field=場 gain=得 harm=損
     文: X=そのカードの手 L=それに負ける手 W=それに勝つ手 M=出した人 O=その相手
       中身の (c, h) は c=効く人から見た場面、h=そのカードの手
       c.m 出した手 c.o 相手の手 c.s 自分の勝ち数 c.os 相手の勝ち数 c.last 前に出した手
     life next=次の戦だけ now=その場で1回（なければずっと）
     out(c,h,w)  勝ち負けを変える。w と返す値は 1=勝ち 0=あいこ -1=負け。変えないなら undefined
     bon(c,h)    勝ったときに足す数   rob 勝ったときに相手からへらす数   zero(c,h) true なら勝っても0勝
     ban(c,h,k)  true なら手 k を出せない   run(s,p) その場で起きること。s=勝ち数 p=出した人 */
  const LIST = [
    ['rev', 'field', '🙃', '勝ち負けが、あべこべ', { flip: 1 }],
    ['dbl', 'field', '💰', '勝つと2勝', { bon: () => 1 }],
    ['fes', 'field', '🎉', 'Xで勝つと+3勝', { bon: (c, h) => (c.m === h ? 3 : 0) }],
    ['under', 'field', '🪜', 'あいこは、負けている人の勝ち', { out: (c, h, w) => (w === 0 && c.s !== c.os ? (c.s < c.os ? 1 : -1) : undefined) }],
    ['steal', 'field', '🦝', '勝つと、相手から1勝うばう', { rob: 1 }],

    ['mirror', 'gain', '🪞', 'MのXは、あいこでも勝ち', { out: (c, h, w) => (w === 0 && c.m === h ? 1 : undefined) }],
    ['power', 'gain', '👊', 'Mは、Xで勝つと+3勝', { bon: (c, h) => (c.m === h ? 3 : 0) }],
    ['block', 'gain', '🛡️', 'MのXは、Wに負けない', { out: (c, h, w) => (w < 0 && c.m === h && c.o === (h + 2) % 3 ? 0 : undefined) }],
    ['strong', 'gain', '💪', '次の戦、MのXはWにも勝つ', { life: 'next', out: (c, h) => (c.m === h && c.o === (h + 2) % 3 ? 1 : undefined) }],
    ['plus', 'gain', '🎁', 'Mに、すぐ+1勝', { life: 'now', run: (s, p) => { s[p]++; } }],

    ['mlose', 'harm', '😵', 'OのXは、あいこなら負け', { out: (c, h, w) => (w === 0 && c.m === h ? -1 : undefined) }],
    ['dull', 'harm', '🧊', 'OのXは、Lに勝てない', { out: (c, h, w) => (w > 0 && c.m === h && c.o === (h + 1) % 3 ? 0 : undefined) }],
    ['null', 'harm', '🗑️', 'Oは、Xで勝っても0勝', { zero: (c, h) => c.m === h }],
    ['ban', 'harm', '🚫', '次の戦、OはXを出せない', { life: 'next', ban: (c, h, k) => k === h }],
    ['nosame', 'harm', '🙅', '次の戦、Oは同じ手を出せない', { life: 'next', ban: (c, h, k) => k === c.last, mem: 1 }]
  ];
  const RULES = {};
  for (const [id, kind, pic, t, o] of LIST) RULES[id] = { kind, pic, t, life: 'ever', ...o };
  /* p は出した人。文の「自分」「相手」は、いつもあなたから見た言い方にする */
  const say = (r, h, p = 0) => RULES[r].t.replace(/[XLW]/g, k => HANDS[(h + { X: 0, L: 1, W: 2 }[k]) % 3]).replace(/[MO]/g, k => ((k === 'M') === (p === 0) ? '自分' : '相手'));
  const beats = (a, b) => (b - a + 3) % 3 === 1;
  const over = st => st.round > LAST;
  const view = (st, p, m, o) => ({ m, o, s: st.s[p], os: st.s[1 - p], last: st.last[p] });
  /* いま効いているカード {r, h, p:効く人, by:出した人}。場は2人ぶんにして、先に返す */
  function active(st) {
    const F = [], N = [];
    st.deck.forEach((D, by) => D.forEach(({ r, h, u }) => {
      if (u !== 1) return;
      const k = RULES[r].kind;
      if (k === 'field') F.push({ r, h, by, p: 0, f: 1 }, { r, h, by, p: 1, f: 1 }); else N.push({ r, h, by, p: k === 'harm' ? 1 - by : by });
    }));
    return F.concat(N);
  }
  const field = st => active(st).find(n => n.f) || null;

  function legal(st, p) {
    const all = [0, 1, 2]; if (over(st)) return all;
    const N = active(st).filter(n => n.p === p && RULES[n.r].ban), c = view(st, p);
    const out = all.filter(k => !N.some(n => RULES[n.r].ban(c, n.h, k)));
    return out.length ? out : all;
  }

  /* 2つの手から、勝った人 w（あいこは -1）、それぞれの勝ち数の動き d、勝って入る数 pts、効いたカード why を出す */
  function judge(st, a, b) {
    let w = a === b ? -1 : beats(a, b) ? 0 : 1; const d = [0, 0], why = [];
    if (over(st)) { if (w >= 0) d[w] = 1; return { w, d, pts: 1, why }; }
    const L = active(st), V = [view(st, 0, a, b), view(st, 1, b, a)], seen = p => (w < 0 ? 0 : w === p ? 1 : -1);
    const use = n => { if (!why.some(x => x.r === n.r && x.by === n.by)) why.push(n); };
    if (w >= 0 && L.length && RULES[L[0].r].flip) { w = 1 - w; use(L[0]); }
    /* 場、2人のカードの順に見る。2人のカードの言い分が食いちがったら、もとのまま */
    for (const pack of [L.filter(n => n.f), L.filter(n => !n.f)]) {
      const S = pack.map(n => { const f = RULES[n.r].out, now = seen(n.p), to = f && f(V[n.p], n.h, now); return to === undefined || to === now ? null : { n, w: to === 0 ? -1 : to > 0 ? n.p : 1 - n.p }; }).filter(Boolean);
      if (S.length && S.every(x => x.w === S[0].w)) { w = S[0].w; use(S[0].n); }
    }
    let pts = 0;
    if (w >= 0) {
      const mine = L.filter(n => n.p === w), zero = mine.find(n => RULES[n.r].zero && RULES[n.r].zero(V[w], n.h));
      if (zero) use(zero);
      else {
        pts = 1;
        for (const n of mine) { const x = RULES[n.r].bon ? RULES[n.r].bon(V[w], n.h) : 0; if (x) { pts += x; use(n); } }
        for (const n of mine) if (RULES[n.r].rob && st.s[1 - w]) { d[1 - w] -= RULES[n.r].rob; use(n); }
      }
      d[w] += pts;
    }
    return { w, d, pts, why };
  }

  const fade = D => D.map(L => L.map(c => (c.u === 1 && RULES[c.r].life === 'next' ? { ...c, u: 2 } : c)));
  const off = D => D.map(L => L.map(c => ({ ...c, u: 2 })));
  const turn = (st, o) => { const n = { ...st, round: st.round + 1, d: 0, ...o }; n.deck = (over(n) ? off : fade)(st.deck); return n; };
  /* あいこ。3回つづいたら引き分けで、次の戦へ */
  const draw = (st, a, b) => (st.d + 1 < DRAWS ? { ...st, d: st.d + 1, last: [a, b] } : turn(st, { last: [a, b] }));
  /* 勝ち負けがついた。カードを出す前の形 */
  const score = (st, a, b, j) => turn(st, { last: [a, b], s: st.s.map((x, p) => Math.max(0, x + j.d[p])) });
  /* 負けた人 p が出せるカードの番号。5戦目のあとは、もう出せない */
  const hold = (S, p) => (over(S) ? [] : S.deck[p].map((c, i) => (c.u ? -1 : i)).filter(i => i >= 0));
  /* 人 p が、デッキの i 番めを出す。i が SIZE なら出さない */
  function play(S, i, p) {
    if (i === SIZE) return S;
    const R = RULES[S.deck[p][i].r], s = S.s.slice(); if (R.run) R.run(s, p);
    return { ...S, s, deck: S.deck.map((D, q) => D.map((c, k) => (q === p && k === i ? { ...c, u: R.life === 'now' ? 2 : 1 } : R.kind === 'field' && RULES[c.r].kind === 'field' && c.u === 1 ? { ...c, u: 2 } : c))) };
  }

  /* 選べる15枚。カードの手は試合ごとに変わる。rnd(何番め) は 0〜1 の数。オンラインでは2台で同じ数になるものを渡す */
  const table = rnd => LIST.map(([r], i) => ({ r, h: Math.floor(rnd(i) * 3), u: 0 }));
  /* a, b は、2人が選んだ番号3つずつ */
  const start = (T, a, b) => ({ round: 1, d: 0, s: [0, 0], last: [-1, -1], deck: [a, b].map(L => L.map(i => ({ ...T[i] }))) });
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
     3戦先まで読み、その先は勝ち数の差と、残りのカードから見当をつける */
  const DEEP = 3;
  const worth = (D, left) => { let v = 0, n = 0; for (const c of D) { if (c.u === 0) n++; else if (c.u === 1 && RULES[c.r].kind !== 'field') v += .4; } return v + .35 * Math.min(n, left - 1); };
  const guessV = st => { const left = LAST + 1 - st.round; return 1 / (1 + Math.exp(-(st.s[0] - st.s[1] + worth(st.deck[0], left) - worth(st.deck[1], left)) * 1.9 / Math.sqrt(left))); };
  /* 負けた人 p から見た、出せるカードそれぞれ（さいごは「出さない」）の見込み。[番号, 見込み] */
  const weigh = (S, p, memo = new Map(), end = S.round + DEEP - 1) => hold(S, p).concat(SIZE).map(i => { const v = think(play(S, i, p), memo, end).v; return [i, p ? 1 - v : v]; });
  function after(st, a, b, memo, end) { // 勝負がついたあとの見込み。負けた人は、いちばんよいカードを出す
    const j = judge(st, a, b); if (j.w < 0) return think(draw(st, a, b), memo, end).v;
    const l = 1 - j.w, v = Math.max(...weigh(score(st, a, b, j), l, memo, end).map(x => x[1]));
    return l ? 1 - v : v;
  }
  function think(st, memo = new Map(), end = st.round + DEEP) {
    if (over(st)) { const wn = winner(st); if (wn >= 0) return { v: wn ? 0 : 1 };
      return { v: .5, A: [0, 1, 2], B: [0, 1, 2], x: [1 / 3, 1 / 3, 1 / 3], y: [1 / 3, 1 / 3, 1 / 3], cell: [[.5, 1, 0], [0, .5, 1], [1, 0, .5]] }; }
    if (st.round >= end) return { v: guessV(st) };
    const mem = st.deck.some(D => D.some(c => c.u < 2 && RULES[c.r].mem));
    const key = [st.round, st.d, st.s, mem ? st.last : '', st.deck.map(D => D.map(c => c.u).join(''))].join('|');
    if (memo.has(key)) return memo.get(key);
    const A = legal(st, 0), B = legal(st, 1);
    const cell = A.map(a => B.map(b => after(st, a, b, memo, end)));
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
  /* 前の手どうしで勝っていたか（カードの効きめは見ない） */
  const won = (st, p) => st.last[p] >= 0 && beats(st.last[p], st.last[1 - p]);
  const winsOver = (st, h) => [0, 1, 2].filter(b => judge(st, h, b).w === 1);
  /* 強さの目安。相手どうしの対戦で、デッキに入れたときに上がる勝率（%） */
  const POWER = { block: 8, null: 7, plus: 4, dull: 4, ban: 3, strong: 2, nosame: -1, mirror: -1, under: -2, steal: -2, mlose: -2, fes: -3, power: -4, dbl: -4, rev: -5 };
  const RIVALS = {
    minami: { lv: 1, like: 'gain', name: '新人の南', call: '南', w: .62, rumor: '迷うと、ついグーを出す。', quirk: (st, B) => only(B, h => h === 0) },
    sato: { lv: 2, like: 'harm', name: '経理の佐藤', call: '佐藤', w: .75, rumor: '負けたときに、いちばん得な手を選びがち。', quirk: (st, B, t) => {
      const lose = B.map((b, j) => { const c = t.A.map((a, i) => [judge(st, a, b).w, t.cell[i][j]]).filter(q => q[0] === 0); return c.length ? 1 - Math.max(...c.map(q => q[1])) : 1; });
      return soft(lose, 40); } },
    tadokoro: { lv: 1, like: 'gain', name: '係長の田所', call: '田所', w: .7, rumor: '勝った手は続ける。負けた手は変える。', quirk: (st, B) => (st.last[1] < 0 ? B.map(() => 1) : only(B, h => (h === st.last[1]) === won(st, 1))) },
    gen: { lv: 1, like: 'harm', name: '警備の源', call: '源', w: .7, rumor: 'あなたが前の戦で出した手に、勝ちにくる。', quirk: (st, B) => (st.last[0] < 0 ? B.map(() => 1) : only(B, h => winsOver(st, st.last[0]).includes(h))) },
    kurokawa: { lv: 2, like: 'field', name: '部長の黒川', call: '黒川', w: .7, rumor: 'いちばん大きく勝てる手に、飛びつく。', quirk: (st, B) => soft(B.map(b => Math.max(...[0, 1, 2].map(a => { const j = judge(st, a, b); return j.w !== 1 ? 0 : j.d[1]; }))), 6) },
    matsu: { lv: 3, name: '清掃の松', call: '松', w: .5, rumor: 'あなたのくせを、おぼえている。', quirk: (st, B, t, me) => {
      const p = guess(st, t.A, me); return soft(B.map((b, j) => 1 - t.A.reduce((s, a, i) => s + p[i] * t.cell[i][j], 0)), 25); } },
    kaicho: { lv: 3, name: '会長の大門', call: '大門', w: 0, rumor: 'うわさが、ひとつもない。', quirk: (st, B) => B.map(() => 1) }
  };
  /* あなたのくせ: 前の戦の手と勝ち負けごとに、次に出した手を数えたもの */
  const habitKey = st => (st.last[0] < 0 ? 'first' : st.last[0] + (won(st, 0) ? 'w' : 'l'));
  function guess(st, A, me) { const c = (me && me[habitKey(st)]) || [0, 0, 0]; return norm(A.map(h => c[h] + 1.2)); }
  function learn(me, st, h) { const k = habitKey(st); (me[k] = me[k] || [0, 0, 0])[h]++; for (let i = 0; i < 3; i++) me[k][i] *= .97; }

  /* 同じ場面は1回だけ計算する。画面が先に呼んでおくと、手を出したときに待たせない */
  const kept = new WeakMap(), plan = st => { if (!kept.has(st)) kept.set(st, think(st)); return kept.get(st); };
  function mix(id, st, me) { // 相手が各手を出す割合
    const R = RIVALS[id], t = plan(st);
    const q = norm(R.quirk(st, t.B, t, me));
    return { B: t.B, p: norm(t.y.map((y, i) => y * (1 - R.w) + q[i] * R.w)), t };
  }
  function pick(B, p, rnd) { let x = rnd(); for (let i = 0; i < B.length; i++) if ((x -= p[i]) < 0) return B[i]; return B[B.length - 1]; }

  /* デッキの選び方。強い相手は強いカードを、ほかの相手は好きな種類を選びやすい */
  function choose(id, T, rnd) {
    const R = RIVALS[id], L = T.map((c, i) => { const K = RULES[c.r]; return [(R.lv === 3 ? POWER[c.r] / 6 : K.kind === R.like ? .5 : 0) + rnd() * .8, i]; });
    return L.sort((a, b) => b[0] - a[0]).slice(0, SIZE).map(x => x[1]).sort((a, b) => a - b);
  }

  /* ---------- レート ---------- */
  /* じゃんけんは強い人でも勝率6〜7割なので、差1200で10倍という広い目盛りにする */
  const SPAN = 1200;
  const expect = (me, op) => 1 / (1 + Math.pow(10, (op - me) / SPAN));
  const delta = (me, op, won) => { const d = Math.round(48 * ((won ? 1 : 0) - expect(me, op))); return d || (won ? 1 : -1); };
  const FIRST = 1200, RANKS = [[0, '見習い'], [1150, '四級'], [1300, '三級'], [1420, '二級'], [1540, '一級'], [1700, '師範'], [1850, '名人']];
  const rank = r => RANKS.filter(x => r >= x[0]).pop()[1];
  const nextRank = r => RANKS.find(x => x[0] > r) || null;

  const JK = { HANDS, LAST, DRAWS, SIZE, RULES, say, legal, judge, draw, score, hold, play, table, start, over, winner, active, field, think, plan, weigh, choose, RIVALS, RANKS, FIRST, mix, pick, learn, delta, rank, nextRank };
  if (typeof module !== 'undefined') module.exports = JK; else root.JK = JK;
})(this);
