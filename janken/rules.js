/* 連戦じゃんけんの中身（画面なし）。ルール、勝ち負けの判定、相手の考え方、レート。
   手は 0=グー 1=チョキ 2=パー。人は 0=あなた 1=相手。
   負けた人が、負けた手に応じて「自分が得するルール」か「相手が損するルール」を1つ手に入れる。
   st = {round, s:[勝ち数], last:[前の戦の手], notes:[貼り紙], cards:[人ごとに、グー/チョキ/パーで負けたら起きること]}
   貼り紙 = {r:ルール, h:そのルールの手, p:効く人, at:貼られた戦, live:効いているか}
   損するルールの手は、負けた手に勝つ手（グーで負けたら、相手のパーが弱くなる）。
   貼り紙どうしがぶつかったら、新しいほうが勝つ。
   相手がもう持っているのと同じルールをもらうと、ぶつかって両方とも消える（同じ手を出しあって止まるのを防ぐ）。
   1つの戦で2回目のあいこは、負けているほうの勝ち。同点なら、前の戦で負けたほうの勝ち。1戦目だけは、決まるまでくり返す。
   5戦で同点なら、貼り紙をぜんぶはがして、ただのじゃんけんで決める。 */
(function (root) {
  'use strict';
  const HANDS = ['グー', 'チョキ', 'パー'], LAST = 5, DRAWS = 2;

  /* to: me=負けた人に効く（得） foe=勝った人に効く（損）
     life: ever=ずっと next=次の戦だけ now=その場で1回
     text(そのルールの手, その手に負ける手, その手に勝つ手) は、効く人の名前を抜いた文 */
  const RULES = {
    mirror: { to: 'me',  life: 'ever', text: h => `${h}は、あいこでも勝ち` },
    strong: { to: 'me',  life: 'ever', text: (h, lo, hi) => `${h}が、${hi}にも勝つ` },
    power:  { to: 'me',  life: 'ever', text: h => `${h}で勝つと+1勝` },
    last2:  { to: 'me',  life: 'ever', text: () => '5戦目に勝つと+1勝' },
    next2:  { to: 'me',  life: 'next', text: () => '次の戦、勝つと+1勝' },
    cancel: { to: 'me',  life: 'now',  text: () => 'この負けは、なかったことに' },
    swap:   { to: 'me',  life: 'now',  text: () => '勝ち数を、まるごと交換' },
    ban:    { to: 'foe', life: 'ever', text: h => `もう${h}を出せない` },
    mlose:  { to: 'foe', life: 'ever', text: h => `${h}は、あいこなら負け` },
    weak:   { to: 'foe', life: 'ever', text: (h, lo) => `${h}が、${lo}にも負ける` },
    nosame: { to: 'foe', life: 'ever', text: () => '前の戦と同じ手は禁止' }
  };
  const handOf = (r, h) => (RULES[r].to === 'foe' ? (h + 2) % 3 : h);
  const say = (r, h) => RULES[r].text(HANDS[h], HANDS[(h + 1) % 3], HANDS[(h + 2) % 3]);

  const beats = (a, b) => (b - a + 3) % 3 === 1;
  const live = st => st.notes.filter(n => n.live);

  function legal(st, p) {
    const out = [];
    for (let h = 0; h < 3; h++) {
      const no = live(st).some(n => (n.r === 'ban' && n.p === p && n.h === h) || (n.r === 'nosame' && n.p === p && st.last[p] === h));
      if (!no) out.push(h);
    }
    return out;
  }

  /* 2回目のあいこで勝ちになる人。勝ち数の少ないほう、同じなら前の戦で負けたほう。いなければ -1 */
  const under = st => (st.s[0] !== st.s[1] ? (st.s[0] < st.s[1] ? 0 : 1) : st.won === 0 || st.won === 1 ? 1 - st.won : -1);

  /* 2つの手から、勝った人（あいこは -1）、もらえる勝ち数、効いた貼り紙を出す */
  function judge(st, a, b) {
    const L = live(st), why = [];
    let w = -1;
    if (a !== b) w = beats(a, b) ? 0 : 1;
    for (let i = L.length - 1; i >= 0; i--) {
      const n = L[i], mine = n.p ? b : a, his = n.p ? a : b;
      let to = -1;
      if (a === b) {
        if (n.r === 'mirror' && n.h === mine) to = n.p;
        else if (n.r === 'mlose' && n.h === mine) to = 1 - n.p;
      } else if (n.h === mine) {
        if (n.r === 'strong' && beats(his, mine)) to = n.p;
        else if (n.r === 'weak' && beats(mine, his)) to = 1 - n.p;
      }
      if (to >= 0) { w = to; why.push(n); break; }
    }
    let third = false;
    if (w < 0 && (st.d || 0) >= DRAWS - 1 && st.round <= LAST) { w = under(st); third = w >= 0; }
    if (w < 0) return { w, pts: 0, why };
    let pts = 1;
    const wh = w ? b : a;
    for (const n of L) if (n.p === w && ((n.r === 'power' && n.h === wh) || n.r === 'next2' || (n.r === 'last2' && st.round === LAST))) { pts++; why.push(n); }
    return { w, pts, why, third };
  }

  /* 勝負がついた戦を進める。新しい st と、貼られた貼り紙を返す（貼り紙の補充はしない） */
  const facing = (st, note) => note.live && st.notes.find(x => x.live && x.r === note.r && x.p !== note.p && (x.h === note.h || /last2|nosame|next2/.test(x.r)));
  /* p が h で負けてもらうルールは、いま相手のルールとぶつかって消えるか */
  const clash = (st, p, h) => { const r = st.cards[p][h]; return !!r && !!facing({ notes: st.notes.filter(n => RULES[n.r].life !== 'next') }, { r, h: handOf(r, h), p: RULES[r].to === 'foe' ? 1 - p : p, live: RULES[r].life !== 'now' }); };
  function settle(st, a, b, j) {
    const n = { round: st.round + 1, d: 0, won: j.w, s: st.s.slice(), last: [a, b], cards: st.cards.map(c => c.slice()), notes: st.notes.map(x => (x.live && RULES[x.r].life === 'next' ? { ...x, live: false } : x)) };
    const l = 1 - j.w, h = l ? b : a, r = st.cards[l][h];
    let note = null;
    if (r !== 'cancel') n.s[j.w] += j.pts;
    if (r) {
      const R = RULES[r];
      note = { r, h: handOf(r, h), p: R.to === 'foe' ? j.w : l, at: st.round, live: R.life !== 'now' };
      if (r === 'swap') n.s.reverse();
      /* 手までまったく同じルールが向かいあったら、両方消える */
      const twin = facing(n, note);
      if (twin) { note.live = false; note.clash = n.notes.indexOf(twin); n.notes[note.clash] = { ...twin, live: false }; }
      n.notes.push(note);
      n.cards[l][h] = null;
    }
    return { st: n, note };
  }

  /* rnd(人, 手) は 0〜1 の数。オンラインでは2台で同じ数になるものを渡す
     使われたぶんのルールを足す。5戦目は、負けても何も起きない（起きると、わざと負けるほうが得になるため） */
  function refill(st, rnd) {
    if (st.round > LAST) { st.cards = none(); st.notes = st.notes.map(n => ({ ...n, live: false })); return st; }
    if (st.round === LAST) { st.cards = none(); return st; }
    for (let p = 0; p < 2; p++) for (let h = 0; h < 3; h++) {
      const C = st.cards[p];
      if (C[h]) continue;
      /* いま効いているルールと同じものは出さない */
      const has = r => { const q = RULES[r].to === 'foe' ? 1 - p : p, x = handOf(r, h); return live(st).some(n => n.p === q && ((n.r === r && (n.h === x || /last2|nosame|ban/.test(r))) || (r === 'ban' && n.r === 'nosame') || (r === 'nosame' && n.r === 'ban'))); };
      const can = Object.keys(RULES).filter(r => !C.includes(r) && !has(r)
        && !(r === 'swap' && st.round < 3)
        && !(r === 'ban' && C.includes('nosame')) && !(r === 'nosame' && C.includes('ban')));
      /* 3枚に「自分が得」と「相手が損」がかならず1枚は入る */
      const to = C.filter(Boolean).map(r => RULES[r].to);
      const ok = can.filter(r => to.filter(t => t === RULES[r].to).length < 2);
      if (!ok.length) ok.push(...can);
      const w = ok.map(r => (RULES[r].life === 'ever' ? 3 : RULES[r].life === 'next' ? 2 : 1.5));
      let x = rnd(p, h) * w.reduce((a, b) => a + b, 0), i = 0;
      while (i < w.length - 1 && (x -= w[i]) > 0) i++;
      C[h] = ok[i];
    }
    return st;
  }
  const none = () => [[null, null, null], [null, null, null]];
  const start = rnd => {
    const st = { round: 1, s: [0, 0], last: [-1, -1], notes: [], cards: none() };
    return refill(st, rnd);
  };
  /* 5戦終わって差があれば決着。同じなら延長 */
  const winner = st => (st.round > LAST && st.s[0] !== st.s[1] ? (st.s[0] > st.s[1] ? 0 : 1) : -1);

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

  /* この先に新しいルールは来ないものとして、あなたが勝つ見込みと、いちばん読まれにくい混ぜ方を出す */
  function think(st, memo = new Map()) {
    const wn = winner(st);
    if (wn >= 0) return { v: wn ? 0 : 1 };
    if (st.round > LAST) return { v: .5, A: [0, 1, 2], B: [0, 1, 2], x: [1 / 3, 1 / 3, 1 / 3], y: [1 / 3, 1 / 3, 1 / 3], cell: [[.5, 1, 0], [0, .5, 1], [1, 0, .5]] };
    const key = [st.round, st.d || 0, st.s, st.s[0] === st.s[1] ? st.won : '', live(st).filter(n => n.r === 'nosame').map(n => n.p + ':' + st.last[n.p]), st.cards, live(st).map(n => n.r + n.h + n.p)].join('|');
    if (memo.has(key)) return memo.get(key);
    const A = legal(st, 0), B = legal(st, 1);
    const table = d => A.map(a => B.map(b => {
      const at = { ...st, d }, j = judge(at, a, b);
      return j.w < 0 ? null : think(settle(at, a, b, j).st, memo).v;
    }));
    /* うしろのあいこから順に解く。2回目のあいこは、負けているほうの勝ちになる */
    const cell = table(0);
    let full, g = { v: .5 };
    for (let d = DRAWS - 1; d >= (st.d || 0); d--) {
      full = (d === DRAWS - 1 ? table(d) : cell).map(r => r.map(q => (q === null ? g.v : q)));
      g = game(full);
    }
    const out = { v: g.v, A, B, x: g.x, y: g.y, cell: full };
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
    kurokawa: { lv: 2, name: '部長の黒川', call: '黒川', w: .7, rumor: 'いちばん大きく勝てる手に、飛びつく。', quirk: (st, B) => soft(B.map(b => Math.max(...[0, 1, 2].map(a => { const j = judge(st, a, b); return j.w !== 1 ? 0 : j.pts; }))), 6) },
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

  const JK = { HANDS, LAST, DRAWS, RULES, under, clash, say, handOf, RIVALS, RANKS, FIRST, legal, judge, settle, refill, start, winner, think, game, mix, pick, learn, guess, expect, delta, rank, nextRank, live };
  if (typeof module !== 'undefined') module.exports = JK; else root.JK = JK;
})(this);
