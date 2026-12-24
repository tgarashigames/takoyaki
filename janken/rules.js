/* 連戦じゃんけんの中身（画面なし）。カード、勝ち負けの判定、相手の考え方、レート。
   手は 0=グー 1=チョキ 2=パー。人は 0=あなた 1=相手。
   5戦して、勝ち数の多いほうが勝ち。あいこが3回つづいた戦は引き分けで、次の戦へ進む。
   戦のたびに、2人共通のカードが2枚ならぶ。負けた人が、どちらか1枚を選んで使う（5戦目はなし）。
   カードは3種類。場=2人ともに効く。1枚だけで、新しい場が来ると入れかわる 基本=選んだ人が得、または相手が損 勝ち=選んだ人が勝ったときに得
   st = {round, d:この戦のあいこの数, pot:続いているあいこの数, s:[勝ち数], last:[前に出した手], won:前の戦に勝った人(引き分けは -1),
         field:場のカード, notes:[持っているカード], pair:[ならんでいる2枚]}
   カード = {r:名前, h:そのカードの手}。notes のカードには p:効く人 live:効いているか がつく
   5戦で同点なら、カードをぜんぶはずして、ただのじゃんけんで決める。 */
(function (root) {
  'use strict';
  const HANDS = ['グー', 'チョキ', 'パー'], LAST = 5, DRAWS = 3;

  /* ---------- カード ----------
     1つずつ [名前, 種類, 絵, 文, 中身]。種類: field=場 base=基本 win=勝ち
     文: X=そのカードの手 L=それに負ける手 W=それに勝つ手
     中身の (c, h) は c=効く人から見た場面、h=そのカードの手
       c.m 出した手 c.o 相手の手 c.s 自分の勝ち数 c.os 相手の勝ち数 c.last 前に出した手 c.pot 続いているあいこの数 c.won 前の戦(1勝ち 0負け -1引き分け) c.r 何戦目
     to 'foe' なら相手に効く（なければ選んだ人）  life next=次の戦だけ now=その場で1回（なければずっと）
     out(c,h,w)  勝ち負けを変える。w と返す値は 1=勝ち 0=あいこ -1=負け。変えないなら undefined
     bon(c,h)    勝ったときに足す数   rob(c,h) 勝ったときに相手からへらす数   ex(c,h,w) 勝ち負けに関係なく自分に足す数
     zw(c,h)     true なら勝っても0勝   zl(c,h) true なら負けても相手に入らない
     ban(c,h,k)  true なら手 k を出せない   run(S,p) その場で起きること。p=選んだ人   mem 前に出した手を使う */
  const same = c => c.m === c.last, tieOnly = f => (c, h, w) => (w === 0 && f(c, h) ? 1 : undefined);
  const LIST = [
    ['rev', 'field', '🙃', 'グーチョキパーが、あべこべ', { flip: 1 }],
    ['fes', 'field', '🎉', 'Xで勝つと+2勝', { bon: (c, h) => (c.m === h ? 2 : 0) }],
    ['dbl', 'field', '💰', '勝つと2勝', { bon: () => 1 }],
    ['dice', 'field', '🎲', '勝つと1〜3勝のどれか', { dice: 1 }],
    ['fNosame', 'field', '🥵', '勝った手は、次に出せない', { ban: (c, h, k) => c.won === 1 && k === c.last, mem: 1 }],
    ['under', 'field', '🪜', 'あいこは、負けている人の勝ち', { out: (c, h, w) => (w === 0 && c.s !== c.os ? (c.s < c.os ? 1 : -1) : undefined) }],
    ['robAll', 'field', '🦝', '勝つと、相手から1勝うばう', { rob: () => 1 }],
    ['reset', 'field', '💥', 'あいこになると、2人とも0勝', { ex: (c, h, w) => (w === 0 ? -c.s : 0) }],
    ['mine', 'field', '💣', 'Xで負けると−2勝', { ex: (c, h, w) => (w < 0 && c.m === h ? -2 : 0) }],
    ['fSame', 'field', '🎯', '前と同じ手で勝つと+2勝', { bon: c => (same(c) ? 2 : 0), mem: 1 }],
    ['fDiff', 'field', '🌀', '前とちがう手で勝つと+1勝', { bon: c => (same(c) ? 0 : 1), mem: 1 }],
    ['quick', 'field', '⏩', 'あいこ1回で、次の戦へ', { quick: 1 }],
    ['snow', 'field', '⛄', 'あいこのたび、次の勝ちが+1勝', { bon: c => c.pot }],
    ['fire', 'field', '🔥', '続けて勝つと+2勝', { bon: c => (c.won === 1 ? 2 : 0) }],
    ['dawn', 'field', '🌅', '負けている人は、勝つと+1勝', { bon: c => (c.s < c.os ? 1 : 0) }],

    ['mirror', 'base', '🪞', '自分のXは、あいこでも勝ち', { out: tieOnly((c, h) => c.m === h) }],
    ['strong', 'base', '💪', '次の戦、XがWにも勝つ', { life: 'next', out: (c, h) => (c.m === h && c.o === (h + 2) % 3 ? 1 : undefined) }],
    ['block', 'base', '🛡️', '自分のXは、Wに負けない', { out: (c, h, w) => (w < 0 && c.m === h && c.o === (h + 2) % 3 ? 0 : undefined) }],
    ['mlose', 'base', '😵', '相手のXは、あいこなら負け', { to: 'foe', out: (c, h, w) => (w === 0 && c.m === h ? -1 : undefined) }],
    ['weak', 'base', '🥀', '次の戦、相手のXはLにも負ける', { to: 'foe', life: 'next', out: (c, h) => (c.m === h && c.o === (h + 1) % 3 ? -1 : undefined) }],
    ['dull', 'base', '🧊', '相手のXは、Lに勝てない', { to: 'foe', out: (c, h, w) => (w > 0 && c.m === h && c.o === (h + 1) % 3 ? 0 : undefined) }],
    ['null', 'base', '🗑️', '相手は、Xで勝っても0勝', { to: 'foe', zw: (c, h) => c.m === h }],
    ['nosame', 'base', '🙅', '次の戦、相手は同じ手を出せない', { to: 'foe', life: 'next', ban: (c, h, k) => k === c.last, mem: 1 }],
    ['banN', 'base', '🚫', '次の戦、相手はXを出せない', { to: 'foe', life: 'next', ban: (c, h, k) => k === h }],
    ['mirrorN', 'base', '✨', '次の戦、あいこでも勝ち', { life: 'next', out: tieOnly(() => true) }],
    ['loseN', 'base', '🩴', '次の戦、負けても+1勝', { life: 'next', ex: (c, h, w) => (w < 0 ? 1 : 0) }],
    ['safeN', 'base', '🩹', '次の戦、負けても0勝あつかい', { life: 'next', zl: () => true }],
    ['cancel', 'base', '⏪', 'いまの負けを、なしにする', { life: 'now' }],
    ['swap', 'base', '🔀', '勝ち数を、相手と交換', { life: 'now', run: S => { S.s.reverse(); } }],
    ['plus1', 'base', '🎁', 'すぐに+1勝', { life: 'now', run: (S, p) => { S.s[p]++; } }],

    ['power', 'win', '👊', 'Xで勝つと+2勝', { bon: (c, h) => (c.m === h ? 2 : 0) }],
    ['hunt', 'win', '🏹', 'Xに勝つと+2勝', { bon: (c, h) => (c.o === h ? 2 : 0) }],
    ['rob', 'win', '🧲', '勝つと、相手から1勝うばう', { rob: () => 1 }],
    ['next2', 'win', '🎫', '次の戦、勝つと+1勝', { life: 'next', bon: () => 1 }],
    ['next3', 'win', '🚀', '次の戦、Xで勝つと+3勝', { life: 'next', bon: (c, h) => (c.m === h ? 3 : 0) }],
    ['last2', 'win', '🏁', '5戦目に勝つと+1勝', { bon: c => (c.r === LAST ? 1 : 0) }],
    ['same2', 'win', '🧱', '前と同じ手で勝つと+2勝', { bon: c => (same(c) ? 2 : 0), mem: 1 }],
    ['combo', 'win', '⛓️', '2連勝すると+2勝', { bon: c => (c.won === 1 ? 2 : 0) }],
    ['after', 'win', '🍀', 'あいこのあとに勝つと+1勝', { bon: c => (c.pot ? 1 : 0) }],
    ['back2', 'win', '🌱', '負けている時に勝つと+1勝', { bon: c => (c.s < c.os ? 1 : 0) }]
  ];
  const RULES = {};
  for (const [id, kind, pic, t, o] of LIST) RULES[id] = { kind, pic, t, x: /[XLW]/.test(t), life: 'ever', ...o };
  const say = (r, h) => RULES[r].t.replace(/[XLW]/g, k => HANDS[(h + { X: 0, L: 1, W: 2 }[k]) % 3]);
  const beats = (a, b) => (b - a + 3) % 3 === 1;
  const live = st => st.notes.filter(n => n.live);
  const over = st => st.round > LAST;
  const view = (st, p, m, o) => ({ m, o, s: st.s[p], os: st.s[1 - p], last: st.last[p], pot: st.pot, won: st.won < 0 ? -1 : st.won === p ? 1 : 0, r: st.round });
  /* いま効いているカード。場は2人ぶんにして返す */
  const active = st => (st.field ? [{ ...st.field, p: 0, f: 1 }, { ...st.field, p: 1, f: 1 }] : []).concat(live(st));

  function legal(st, p) {
    const all = [0, 1, 2]; if (over(st)) return all;
    const N = active(st).filter(n => n.p === p && RULES[n.r].ban), c = view(st, p);
    const out = all.filter(k => !N.some(n => RULES[n.r].ban(c, n.h, k)));
    return out.length ? out : all;
  }

  /* 2つの手から、勝った人 w（あいこは -1）、それぞれの勝ち数の動き d、勝って入る数 pts、効いたカード why を出す。dice は 0〜1（場の「1〜3勝」の目） */
  function judge(st, a, b, dice = .5) {
    let w = a === b ? -1 : beats(a, b) ? 0 : 1; const d = [0, 0], why = [];
    if (over(st)) { if (w >= 0) d[w] = 1; return { w, d, pts: 1, why }; }
    const L = active(st), V = [view(st, 0, a, b), view(st, 1, b, a)], seen = p => (w < 0 ? 0 : w === p ? 1 : -1);
    const use = n => { if (!why.some(x => x.r === n.r && x.h === n.h && (x.f || x.p === n.p))) why.push(n); };
    if (w >= 0 && st.field && RULES[st.field.r].flip) { w = 1 - w; use(L[0]); }
    /* 場、持っているカードの順に見る。2人のカードの言い分が食いちがったら、もとのまま */
    for (const pack of [L.filter(n => n.f), L.filter(n => !n.f)]) {
      const S = pack.map(n => { const f = RULES[n.r].out, now = seen(n.p), to = f && f(V[n.p], n.h, now); return to === undefined || to === now ? null : { n, w: to === 0 ? -1 : to > 0 ? n.p : 1 - n.p }; }).filter(Boolean);
      if (S.length && S.every(x => x.w === S[0].w)) { w = S[0].w; use(S[0].n); }
    }
    let pts = 0;
    if (w >= 0) {
      pts = 1; const mine = L.filter(n => n.p === w);
      for (const n of mine) { const R = RULES[n.r], x = R.dice ? Math.floor(dice * 3) : R.bon ? R.bon(V[w], n.h) : 0; if (x) { pts += x; use(n); } }
      const zero = L.find(n => { const f = n.p === w ? RULES[n.r].zw : RULES[n.r].zl; return f && f(V[n.p], n.h); });
      if (zero) { pts = 0; use(zero); }
      d[w] += pts;
      if (!zero) for (const n of mine) { const x = RULES[n.r].rob ? RULES[n.r].rob(V[w], n.h) : 0; if (x) { d[1 - w] -= x; use(n); } }
    }
    for (const n of L) { const x = RULES[n.r].ex ? RULES[n.r].ex(V[n.p], n.h, seen(n.p)) : 0; if (x) { d[n.p] += x; use(n); } }
    return { w, d, pts, why };
  }

  const fade = N => N.map(x => (x.live && RULES[x.r].life === 'next' ? { ...x, live: false } : x));
  /* あいこ。何回つづいたら引き分けになるか */
  const limit = st => (st.field && RULES[st.field.r].quick ? 1 : DRAWS);
  function draw(st, a, b) {
    const n = { ...st, d: st.d + 1, pot: st.pot + 1, last: [a, b] };
    return n.d < limit(st) ? n : { ...n, round: st.round + 1, d: 0, won: -1, notes: fade(st.notes), pair: null };
  }
  /* 勝ち負けがついた。カードを使う前の形 */
  const score = (st, a, b, j) => ({ ...st, round: st.round + 1, d: 0, pot: 0, won: j.w, last: [a, b], s: st.s.map((x, p) => Math.max(0, x + j.d[p])), notes: fade(st.notes), pair: null });
  /* 人 p がカード c を使う。S は score のあと、st は勝負の前、j は判定 */
  function play(S, c, p, st, j) {
    const R = RULES[c.r];
    if (R.kind === 'field') return { ...S, field: c };
    const n = { ...S, s: S.s.slice() };
    if (c.r === 'cancel') { n.s = n.s.map((x, q) => (q === 1 - p ? st.s[q] : Math.max(x, st.s[q]))); return n; }
    if (R.run) { R.run(n, p); return n; }
    return { ...n, notes: S.notes.concat({ ...c, p: R.to === 'foe' ? 1 - p : p, live: true }) };
  }

  /* 次の戦の2枚。種類のちがう2枚にする。rnd(何番め) は 0〜1 の数。オンラインでは2台で同じ数になるものを渡す */
  function deal(st, rnd) {
    if (st.round >= LAST) return { ...st, pair: null, ...(over(st) ? { field: null, notes: [], pot: 0 } : {}) };
    const kinds = ['field', 'base', 'win'], skip = Math.floor(rnd(0) * 3);
    /* 同じカードが場に出ているとき、だれかが持っているときは出さない */
    const has = (r, h) => (st.field && st.field.r === r && (!RULES[r].x || st.field.h === h)) || live(st).some(n => n.r === r && (!RULES[r].x || n.h === h) && RULES[r].life === 'ever');
    const pair = kinds.filter((_, i) => i !== skip).map((k, i) => {
      const h = Math.floor(rnd(1 + i) * 3), L = Object.keys(RULES).filter(r => RULES[r].kind === k && !has(r, h) && !(r === 'swap' && (st.round < 3 || Math.abs(st.s[0] - st.s[1]) > 1)) && !(r === 'fire' && st.field && st.field.r === 'dawn'));
      return { r: L[Math.floor(rnd(3 + i) * L.length)], h };
    });
    return { ...st, pair };
  }
  const start = rnd => deal({ round: 1, d: 0, pot: 0, s: [0, 0], last: [-1, -1], won: -1, field: null, notes: [], pair: null }, rnd);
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

  /* あなたが勝つ見込みと、いちばん読まれにくい混ぜ方を出す。次の戦からのカードは分からないので、ないものとする。
     3戦先まで読み、その先は勝ち数の差から見当をつける */
  const DEEP = 3;
  const guessV = st => 1 / (1 + Math.exp(-(st.s[0] - st.s[1]) * 1.9 / Math.sqrt(LAST + 1 - st.round)));
  function after(st, a, b, memo, end) { // 勝負がついたあとの見込み。負けた人は、よいほうのカードを選ぶ
    const D = st.field && RULES[st.field.r].dice ? [.1, .5, .9] : [.5]; let v = 0;
    for (const x of D) {
      const j = judge(st, a, b, x); if (j.w < 0) return null;
      const S = score(st, a, b, j), l = 1 - j.w;
      const V = st.pair ? st.pair.map(c => think(play(S, c, l, st, j), memo, end).v) : [think(S, memo, end).v];
      v += (l ? Math.min(...V) : Math.max(...V)) / D.length;
    }
    return v;
  }
  function think(st, memo = new Map(), end = st.round + DEEP) {
    if (over(st)) { const wn = winner(st); if (wn >= 0) return { v: wn ? 0 : 1 };
      return { v: .5, A: [0, 1, 2], B: [0, 1, 2], x: [1 / 3, 1 / 3, 1 / 3], y: [1 / 3, 1 / 3, 1 / 3], cell: [[.5, 1, 0], [0, .5, 1], [1, 0, .5]] }; }
    if (st.round >= end) return { v: guessV(st) };
    const mem = active(st).some(n => RULES[n.r].mem) || (st.pair || []).some(c => RULES[c.r].mem);
    const key = [st.round, st.d, st.pot, st.s, st.won, mem ? st.last : '', st.field ? st.field.r + st.field.h : '', live(st).map(n => n.r + n.h + n.p), (st.pair || []).map(c => c.r + c.h)].join('|');
    if (memo.has(key)) return memo.get(key);
    const A = legal(st, 0), B = legal(st, 1);
    const cell = A.map(a => B.map(b => { const v = after(st, a, b, memo, end); if (v !== null) return v; const j = judge(st, a, b), n = draw(st, a, b); n.s = n.s.map((x, p) => Math.max(0, x + j.d[p])); return think(n, memo, end).v; }));
    const g = game(cell), out = { v: g.v, A, B, x: g.x, y: g.y, cell };
    memo.set(key, out);
    return out;
  }
  /* 負けた人 p から見た、2枚それぞれの見込み */
  const weigh = (S, pair, p, st, j) => pair.map(c => { const v = think(play(S, c, p, st, j)).v; return p ? 1 - v : v; });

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

  const JK = { HANDS, LAST, DRAWS, RULES, say, legal, judge, limit, draw, score, play, deal, start, over, winner, active, think, weigh, RIVALS, RANKS, FIRST, mix, pick, learn, delta, rank, nextRank };
  if (typeof module !== 'undefined') module.exports = JK; else root.JK = JK;
})(this);
