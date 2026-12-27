/* 連戦じゃんけんの中身（画面なし）。カード、勝ち負けの判定、相手の考え方、レート。
   手は 0=グー 1=チョキ 2=パー。人は 0=あなた 1=相手。
   5戦して、勝ち数の多いほうが勝ち（「おかわり」が出ると1戦ふえる）。あいこが3回つづいた戦は引き分けで、次の戦へ進む。
   はじめに、2人とも同じ15枚から3枚ずつ選んでデッキにする。デッキはおたがいに見える。負けた人は、デッキから1枚出せる（出さなくてもよい。さいごの戦はなし）。
   カードは3種類（場5、得5、損5）。働きが同じになるものは入れない。場=2人ともに効く。1枚だけで、新しい場が出ると入れかわる（「おかわり」はその場でおわるので、場に残らない） 得=出した人が得 損=相手が損（どれも、1回効いたらおわる）
   st = {round, n:さいごの戦（はじめは5）, d:この戦のあいこの数, s:[勝ち数], run:[優勝カップが場に出てから、それぞれが勝った回数], past:[2戦前の勝ち数, 1戦前の勝ち数], champ:優勝した人(なければ -1), deck:[3枚, 3枚]}
   カード = {r:名前, h:そのカードの手, u:0=まだ出していない 1=効いている 2=おわった 3=とけかけの氷（いまの負けには効いている） 4=相手にうばわれた, at:いま持っている人（くさい靴下だけ）}
   さいごまで同点なら、カードをぜんぶはずして、ただのじゃんけんで決める。 */
(function (root) {
  'use strict';
  const HANDS = ['グー', 'チョキ', 'パー'], LAST = 5, DRAWS = 3, SIZE = 3;

  /* ---------- カード ----------
     1つずつ [名前, 種類, 文, 中身]。種類: field=場 gain=得 harm=損
     文: X=そのカードの手 L=それに負ける手 W=それに勝つ手 M=出した人 O=その相手
       中身の (c, h) は c=効く人から見た場面、h=そのカードの手
       c.m 出した手 c.o 相手の手 c.s 自分の勝ち数 c.os 相手の勝ち数 c.last 前に出した手
     life next=次の戦だけ now=その場で1回 once=1回効くまで（いまは氷づけだけ）（なければずっと）
     out(c,h,w)  勝ち負けを変える。w と返す値は 1=勝ち 0=あいこ -1=負け。変えないなら undefined
     ex(w) 勝ち負けに関係なく自分に足す数   ban(h,k) true なら手 k を出せない
     do(S,p)     出したときに1回だけ起きること。S は写しなので書きかえてよい。p=出した人
     flip あべこべ dice 勝つと1〜3勝 boom あいこで2人とも0勝 sudden 先に2回勝つと優勝（入った勝ち数ではなく、勝った回数で数える） trade 勝つと勝ち数を交換 lock 負けてもカードを出せない sock 持っている人がいて、勝つと相手へうつる。さいごの戦がおわったときに持っている人は−2勝 gacha 別のカードに化ける */
  const LIST = [
    ['rev', 'field', '勝ち負けが、あべこべ', { flip: 1 }],
    ['dice', 'field', '勝つと、1〜3勝入る', { dice: 1 }],
    ['bomb', 'field', 'あいこで、2人とも0勝', { boom: 1 }],
    ['sudden', 'field', '先に2回勝てば、優勝', { sudden: 1 }],
    ['more', 'field', '1戦ふえる', { life: 'now', do: S => { S.n++; } }],

    ['under', 'gain', '次の戦、Mはあいこでも勝ち', { life: 'next', out: (c, h, w) => (w === 0 ? 1 : undefined) }],
    ['swap', 'gain', '次の戦、Mが勝てば勝ち数を交換', { life: 'next', trade: 1 }],
    ['lose', 'gain', '次の戦、Mは負けると+2勝', { life: 'next', ex: w => (w < 0 ? 2 : 0) }],
    ['undo', 'gain', '勝ち数を、2戦前にもどす', { life: 'now', do: S => { S.s = S.past[0].slice(); } }],
    ['gacha', 'gain', 'ランダムで1枚引いて使う', { life: 'now', gacha: 1 }],

    ['ban', 'harm', '次の戦、OはXを出せない', { life: 'next', ban: (h, k) => k === h }],
    ['wash', 'harm', '場とOの効果を消し、1枚ごとに+1勝', { life: 'now', do: (S, p) => { let n = 0; S.deck = S.deck.map((D, q) => D.map(c => (c.u === 1 && (q !== p || RULES[c.r].kind === 'field') ? (n++, { ...c, u: 2 }) : c))); S.s[p] += Math.min(2, n); } }],
    ['lock', 'harm', 'Oは次に負けても、カードを出せない', { life: 'once', lock: 1 }],
    ['sock', 'harm', '最後に持っていると−2勝。勝てば相手へ', { sock: 1, do: (S, p, i) => { S.deck[p][i] = { ...S.deck[p][i], at: 1 - p }; } }],
    ['rob', 'harm', 'Oのカードを、ランダムで1枚うばう', { life: 'now', luck: 1, do: (S, p, i, x) => {
      const L = left(S, 1 - p), k = L[Math.floor(x * L.length)]; if (k === undefined) return;
      const got = S.deck[1 - p][k]; S.deck = S.deck.map((D, q) => D.map((c, x) => (q === p ? (x === i ? got : c) : x === k ? { ...c, u: 4 } : c)));
    } }]
  ];
  const RULES = {}, left = (S, p) => S.deck[p].map((c, i) => (c.u ? -1 : i)).filter(i => i >= 0); // left は、まだ出していないカードの番号
  for (const [id, kind, t, o] of LIST) RULES[id] = { kind, t, life: 'ever', ...o };
  /* p は出した人。N は [あなたの呼び名, 相手の呼び名]。名前の中の X や M まで置きかえないよう、1回で見る */
  const say = (r, h, p = 0, N = ['自分', '相手']) => RULES[r].t.replace(/[XLWMO]/g, k => (k === 'M' ? N[p] : k === 'O' ? N[1 - p] : HANDS[(h + { X: 0, L: 1, W: 2 }[k]) % 3]));
  const beats = (a, b) => (b - a + 3) % 3 === 1;
  const over = st => st.round > st.n || st.champ >= 0;
  const tied = st => st.round > st.n && st.champ < 0;
  const view = (st, p, m, o) => ({ m, o, s: st.s[p], os: st.s[1 - p] });
  /* いま効いているカード {r, h, p:効く人, by:出した人}。場は2人ぶんにして、先に返す */
  function active(st) {
    const F = [], N = [];
    st.deck.forEach((D, by) => D.forEach(({ r, h, u, at }) => {
      if (u !== 1) return;
      const k = RULES[r].kind;
      if (k === 'field') F.push({ r, h, by, p: 0, f: 1 }, { r, h, by, p: 1, f: 1 }); else N.push({ r, h, by, p: at ?? (k === 'harm' ? 1 - by : by) });
    }));
    return F.concat(N);
  }
  const field = st => active(st).find(n => n.f) || null;

  function legal(st, p) {
    const all = [0, 1, 2]; if (over(st)) return all;
    const N = active(st).filter(n => n.p === p && RULES[n.r].ban);
    const out = all.filter(k => !N.some(n => RULES[n.r].ban(n.h, k)));
    return out.length ? out : all;
  }

  /* 2つの手から、勝った人 w（あいこは -1）、それぞれの勝ち数の動き d、勝って入る数 pts、効いたカード why を出す。dice は 0〜1（場の「1〜3勝」の目） */
  function judge(st, a, b, dice = .5) {
    let w = a === b ? -1 : beats(a, b) ? 0 : 1; const d = [0, 0], why = [];
    if (over(st)) { if (w >= 0) d[w] = 1; return { w, d, pts: 1, why }; }
    const L = active(st), V = [view(st, 0, a, b), view(st, 1, b, a)], seen = p => (w < 0 ? 0 : w === p ? 1 : -1), f = L.length && L[0].f ? RULES[L[0].r] : {};
    const use = n => { if (!why.some(x => x.r === n.r && x.by === n.by)) why.push(n); };
    if (w >= 0 && f.flip) { w = 1 - w; use(L[0]); }
    /* 効くカードの言い分が食いちがったら（2人とも「あいこなら勝ち」など）、もとのまま */
    const S = L.map(n => { const g = RULES[n.r].out, now = seen(n.p), to = g && g(V[n.p], n.h, now); return to === undefined || to === now ? null : { n, w: to === 0 ? -1 : to > 0 ? n.p : 1 - n.p }; }).filter(Boolean);
    if (S.length && S.every(x => x.w === S[0].w)) { w = S[0].w; use(S[0].n); }
    let pts = 0;
    if (w >= 0) {
      pts = 1;
      if (f.dice) { pts += Math.min(2, Math.floor(dice * 3)); use(L[0]); }
      d[w] += pts;
    }
    for (const n of L) { const g = RULES[n.r].ex, x = g ? g(seen(n.p)) : 0; if (x) { d[n.p] += x; use(n); } }
    if (w >= 0) { const n = L.find(q => q.p === w && RULES[q.r].trade); if (n) { const t = st.s.map((x, p) => Math.max(0, x + d[p])); if (t[0] !== t[1]) use(n); d[0] = t[1] - st.s[0]; d[1] = t[0] - st.s[1]; } }
    if (w < 0 && f.boom) { d[0] = -st.s[0]; d[1] = -st.s[1]; if (st.s[0] || st.s[1]) use(L[0]); }
    if (f.sudden && w >= 0 && st.run[w] >= 1) use(L[0]);
    return { w, d, pts, why };
  }

  const fade = D => D.map(L => L.map(c => (c.u === 3 ? { ...c, u: 2 } : c.u === 1 && RULES[c.r].life === 'next' ? { ...c, u: 2 } : c)));
  const off = D => D.map(L => L.map(c => ({ ...c, u: 2 })));
  function step(st, a, b, j, o) {
    const n = { ...st, last: [a, b], s: st.s.map((x, p) => Math.max(0, x + j.d[p])), deck: st.deck, ...o };
    if (n.round > st.round) { n.deck = (over(n) ? off : fade)(n.deck); n.past = [st.past[1], st.s]; }
    return n;
  }
  /* さいごの戦がおわったら、くさい靴下を持っている人の勝ち数を引く。引かれた数を fine に残す。L は、おわる前のデッキ */
  function settle(n, L, lost) {
    if (!over(n) || n.champ >= 0) return n;
    const fine = [0, 0]; L.flat().forEach(c => { if (c.u === 1 && RULES[c.r].sock) fine[lost ?? c.at] += 2; });
    return fine[0] + fine[1] ? { ...n, fine, s: n.s.map((x, p) => Math.max(0, x - fine[p])) } : n;
  }
  /* あいこ。3回つづいたら引き分けで、次の戦へ */
  const draw = (st, a, b, j) => settle(step(st, a, b, j, st.d + 1 < DRAWS ? { d: st.d + 1 } : { d: 0, round: st.round + 1 }), st.deck);
  /* 勝ち負けがついた。カードを出す前の形 */
  function score(st, a, b, j) {
    const f = field(st), run = f && RULES[f.r].sudden ? st.run.map((x, p) => x + (p === j.w ? 1 : 0)) : [0, 0];
    const n = step(st, a, b, j, { d: 0, round: st.round + 1, run, champ: run[j.w] >= 2 ? j.w : -1 });
    /* 負けた人にかかっていた氷は、この1回でとける */
    n.deck = n.deck.map((L, by) => L.map(c => (by === j.w && c.u === 1 && RULES[c.r].lock ? { ...c, u: 3 } : c.u === 1 && RULES[c.r].sock ? { ...c, at: 1 - j.w } : c)));
    return settle(n, st.deck, 1 - j.w);
  }
  /* 負けた人 p が出せるカードの番号。さいごの戦のあとは、もう出せない */
  const iced = (S, p) => S.deck[1 - p].some(c => c.u === 3);
  const hold = (S, p) => (over(S) || iced(S, p) ? [] : left(S, p));
  function put(S, i, p, x) { // 1枚を出す
    const R = RULES[S.deck[p][i].r], now = R.life === 'now', f = R.kind === 'field' && !now, n = { ...S, s: S.s.slice(), run: f ? [0, 0] : S.run };
    n.deck = S.deck.map((D, q) => D.map((c, k) => (q === p && k === i ? { ...c, u: now ? 2 : 1 } : f && RULES[c.r].kind === 'field' && c.u === 1 ? { ...c, u: 2 } : c)));
    if (R.do) R.do(n, p, i, x);
    return n;
  }
  /* 人 p が、デッキの i 番めを出す。進んだ順に、そのたびの形をならべる。ふつうは1つ。「ガチャ」は、化けたところと、化けたカードが出たところの2つ。x は 0〜1（何に化けるか、どれをうばうか） */
  const CAPS = LIST.map(c => c[0]).filter(r => !RULES[r].gacha);
  function steps(S, i, p, x = 0) {
    if (!RULES[S.deck[p][i].r].gacha) return [put(S, i, p, x)];
    const y = x * CAPS.length * 3, k = Math.floor(y), got = { r: CAPS[Math.floor(k / 3)], h: k % 3, u: 0 }, T = { ...S, deck: S.deck.map((D, q) => D.map((c, j) => (q === p && j === i ? got : c))) };
    return [T, put(T, i, p, y - k)];
  }
  /* i が SIZE なら出さない */
  const play = (S, i, p, x) => (i === SIZE ? S : steps(S, i, p, x).pop());

  /* 選べる15枚。カードの手は試合ごとに変わる。rnd(何番め) は 0〜1 の数。オンラインでは2台で同じ数になるものを渡す */
  const table = rnd => LIST.map(([r], i) => ({ r, h: Math.floor(rnd(i) * 3), u: 0 }));
  /* a, b は、2人が選んだ番号3つずつ */
  const start = (T, a, b) => ({ round: 1, n: LAST, d: 0, s: [0, 0], run: [0, 0], past: [[0, 0], [0, 0]], champ: -1, last: [-1, -1], deck: [a, b].map(L => L.map(i => ({ ...T[i] }))) });
  const winner = st => (st.champ >= 0 ? st.champ : over(st) && st.s[0] !== st.s[1] ? (st.s[0] > st.s[1] ? 0 : 1) : -1);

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
  const worth = (D, left) => { let v = 0, n = 0; for (const c of D) { if (c.u === 0) n++; else if (c.u === 1 && RULES[c.r].life !== 'next' && RULES[c.r].kind !== 'field' && !RULES[c.r].sock) v += .4; } return v + .35 * Math.min(n, left - 1); };
  const guessV = st => { const left = st.n + 1 - st.round; return 1 / (1 + Math.exp(-(st.s[0] - st.s[1] + worth(st.deck[0], left) - worth(st.deck[1], left)) * 1.9 / Math.sqrt(left))); };
  /* 負けた人 p から見た、出せるカードそれぞれ（さいごは「出さない」）の見込み。[番号, 見込み] */
  /* ガチャは化けるカードの、どろぼう猫はうばうカードの見込みをならす。ガチャは、先を読むとちゅうでは、3枚だけで見当をつける */
  const ALL = CAPS.map((_, i) => (i + .5) / CAPS.length), FEW = ['ban', 'dice', 'lose'].map(r => ALL[CAPS.indexOf(r)]);
  const weigh = (S, p, memo, end = S.round + DEEP - 1) => { const top = !memo; memo = memo || new Map(); return hold(S, p).concat(SIZE).map(i => {
    const R = i < SIZE ? RULES[S.deck[p][i].r] : {}, n = left(S, 1 - p).length, X = R.gacha ? (top ? ALL : FEW) : R.luck && n ? Array.from({ length: n }, (_, q) => (q + .5) / n) : [0], v = X.reduce((a, x) => a + think(play(S, i, p, x), memo, end).v, 0) / X.length;
    return [i, p ? 1 - v : v]; }); };
  function after(st, a, b, memo, end) { // 勝負がついたあとの見込み。負けた人は、いちばんよいカードを出す
    const f = field(st), D = f && RULES[f.r].dice && !over(st) ? [.1, .5, .9] : [.5]; let sum = 0;
    for (const x of D) {
      const j = judge(st, a, b, x); if (j.w < 0) return think(draw(st, a, b, j), memo, end).v;
      const l = 1 - j.w, S = score(st, a, b, j), v = S.champ >= 0 ? 0 : Math.max(...weigh(S, l, memo, end).map(q => q[1]));
      sum += l ? 1 - v : v;
    }
    return sum / D.length;
  }
  function think(st, memo = new Map(), end = st.round + DEEP) {
    if (over(st)) { const wn = winner(st); if (wn >= 0) return { v: wn ? 0 : 1 };
      return { v: .5, A: [0, 1, 2], B: [0, 1, 2], x: [1 / 3, 1 / 3, 1 / 3], y: [1 / 3, 1 / 3, 1 / 3], cell: [[.5, 1, 0], [0, .5, 1], [1, 0, .5]] }; }
    if (st.round >= end) return { v: guessV(st) };
    const key = [st.round, st.n, st.d, st.s, st.run, st.deck.some(D => D.some(c => !c.u && (c.r === 'undo' || c.r === 'gacha'))) ? st.past : '', st.deck.map(D => D.map(c => c.r + c.u + (c.at ?? '')).join(''))].join('|');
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
  const POWER = { undo: 6, lose: 4, swap: 3, sock: 2, ban: 2, bomb: 1, lock: -1, gacha: -1, under: -1, rob: -2, wash: -2, sudden: -3, dice: -3, rev: -3, more: -4 };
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

  const JK = { HANDS, LAST, DRAWS, SIZE, RULES, say, legal, judge, draw, score, hold, iced, play, steps, table, start, over, winner, tied, active, field, think, plan, weigh, choose, RIVALS, RANKS, FIRST, mix, pick, learn, delta, rank, nextRank };
  if (typeof module !== 'undefined') module.exports = JK; else root.JK = JK;
})(this);
