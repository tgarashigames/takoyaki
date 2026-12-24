/* 連戦じゃんけんの中身（画面なし）。ルール、勝ち負けの判定、相手の考え方、レート。
   手は 0=グー 1=チョキ 2=パー。人は 0=あなた 1=相手。
   st = {round, s:[勝ち数], last:[前の戦の手], notes:[貼り紙], cards:[グー/チョキ/パーで負けたら貼られるルール]}
   貼り紙 = {r:ルール, h:負けた手, p:負けた人, at:貼られた戦, live:効いているか}
   貼り紙どうしがぶつかったら、新しいほうが勝つ。
   あいこが3回つづいた戦は流れる（どちらの勝ちにもならず、貼り紙も増えない）。
   5戦で同点なら、貼り紙をぜんぶはがして、ただのじゃんけんで決める。 */
(function (root) {
  'use strict';
  const HANDS = ['グー', 'チョキ', 'パー'], LAST = 5, DRAWS = 3;

  /* tone: bad=負けた人が損 good=負けた人が得 all=ふたりに効く
     life: ever=ずっと next=次の戦だけ now=その場で1回
     card=出す前に見える文 post=貼られたあとの文（P は負けた人の名前、Q は勝った人の名前） */
  const RULES = {
    ban:    { tone: 'bad',  life: 'ever', card: h => `負けた人は、もう${h}を出せない`, post: (h, P) => `${P}は、もう${h}を出せない` },
    mlose:  { tone: 'bad',  life: 'ever', card: h => `負けた人の${h}は、あいこなら負け`, post: (h, P) => `${P}の${h}は、あいこなら負け` },
    dlose:  { tone: 'bad',  life: 'next', card: () => '負けた人は次の戦、あいこなら負け', post: (h, P) => `${P}は次の戦、あいこなら負け` },
    tell:   { tone: 'bad',  life: 'next', card: () => '負けた人は次の戦、出さない手をばらす', post: (h, P) => `${P}は次の戦、出さない手をばらす` },
    gift:   { tone: 'bad',  life: 'now',  card: () => '勝った人に、おまけで+1勝', post: (h, P, Q) => `${Q}に、おまけで+1勝` },
    mirror: { tone: 'good', life: 'ever', card: h => `負けた人の${h}は、あいこでも勝ち`, post: (h, P) => `${P}の${h}は、あいこでも勝ち` },
    dwin:   { tone: 'good', life: 'next', card: () => '負けた人は次の戦、あいこなら勝ち', post: (h, P) => `${P}は次の戦、あいこなら勝ち` },
    next2:  { tone: 'good', life: 'next', card: () => '負けた人は次の戦、勝つと+1勝', post: (h, P) => `${P}は次の戦、勝つと+1勝` },
    cancel: { tone: 'good', life: 'now',  card: () => 'この負けは、なかったことに', post: () => 'さっきの負けは、なかったことに' },
    swap:   { tone: 'good', life: 'now',  card: () => 'ふたりの勝ち数を、まるごと交換', post: () => 'ふたりの勝ち数を、まるごと交換' },
    power:  { tone: 'all',  life: 'ever', card: h => `これから${h}で勝つと+1勝`, post: h => `${h}で勝つと+1勝` },
    rev:    { tone: 'all',  life: 'ever', card: () => 'これから、勝ち負けが逆', post: () => '勝ち負けは、逆' },
    nosame: { tone: 'all',  life: 'ever', card: () => 'これから、前の戦と同じ手は禁止', post: () => '前の戦と同じ手は、禁止' },
    trail:  { tone: 'all',  life: 'ever', card: () => 'これから、あいこは負けてる人の勝ち', post: () => 'あいこは、負けてる人の勝ち' },
    last2:  { tone: 'all',  life: 'ever', card: () => '5戦目に勝つと+1勝', post: () => '5戦目に勝つと+1勝' }
  };
  const FINALE = ['gift', 'cancel', 'swap'];

  const beats = (a, b) => (b - a + 3) % 3 === 1;
  const live = st => st.notes.filter(n => n.live);

  function legal(st, p) {
    const out = [];
    for (let h = 0; h < 3; h++) {
      const no = live(st).some(n => (n.r === 'ban' && n.p === p && n.h === h) || (n.r === 'nosame' && st.last[p] === h));
      if (!no) out.push(h);
    }
    return out;
  }

  /* 2つの手から、勝った人（あいこは -1）、もらえる勝ち数、効いた貼り紙を出す */
  function judge(st, a, b) {
    const L = live(st), why = [];
    let w = -1;
    if (a !== b) {
      w = beats(a, b) ? 0 : 1;
      const rev = L.find(n => n.r === 'rev');
      if (rev) { w = 1 - w; why.push(rev); }
    } else {
      for (let i = L.length - 1; i >= 0 && w < 0; i--) {
        const n = L[i];
        if ((n.r === 'mirror' && n.h === a) || n.r === 'dwin') w = n.p;
        else if ((n.r === 'mlose' && n.h === a) || n.r === 'dlose') w = 1 - n.p;
        else if (n.r === 'trail' && st.s[0] !== st.s[1]) w = st.s[0] < st.s[1] ? 0 : 1;
        if (w >= 0) why.push(n);
      }
    }
    if (w < 0) return { w, pts: 0, why };
    let pts = 1;
    const wh = w ? b : a;
    for (const n of L) if ((n.r === 'power' && n.h === wh) || (n.r === 'next2' && n.p === w) || (n.r === 'last2' && st.round === LAST)) { pts++; why.push(n); }
    return { w, pts, why };
  }

  /* 勝負がついた戦を進める。新しい st と、貼られた貼り紙を返す（貼り紙の補充はしない） */
  function settle(st, a, b, j) {
    const n = { round: st.round + 1, d: 0, s: st.s.slice(), last: [a, b], cards: st.cards.slice(), notes: st.notes.map(x => (x.live && RULES[x.r].life === 'next' ? { ...x, live: false } : x)) };
    const l = 1 - j.w, h = l ? b : a, r = st.cards[h];
    let note = null;
    if (r !== 'cancel') n.s[j.w] += j.pts;
    if (r) {
      const R = RULES[r];
      note = { r, h, p: l, at: st.round, live: R.life !== 'now' };
      if (r === 'gift') n.s[j.w]++;
      if (r === 'swap') n.s.reverse();
      n.notes.push(note);
      n.cards[h] = null;
    }
    return { st: n, note };
  }

  /* あいこが3回つづいた戦を流す */
  function drift(st, a, b) {
    return { ...st, round: st.round + 1, d: 0, s: st.s.slice(), last: [a, b], cards: st.cards.slice(), notes: st.notes.map(x => (x.live && RULES[x.r].life === 'next' ? { ...x, live: false } : x)) };
  }

  /* 使われたぶんのルールを足す。5戦目だけは、その場で効く3枚に入れかわる */
  function refill(st, rnd) {
    if (st.round > LAST) { st.cards = [null, null, null]; st.notes = st.notes.map(n => ({ ...n, live: false })); return st; }
    if (st.round === LAST) { st.cards = shuffle(FINALE, rnd); return st; }
    for (let h = 0; h < 3; h++) {
      if (st.cards[h]) continue;
      const on = live(st).map(n => n.r), used = st.cards.concat(on);
      const tones = st.cards.filter(Boolean).map(r => RULES[r].tone);
      const can = Object.keys(RULES).filter(r => !used.includes(r)
        && !(r === 'swap' && st.round < 3)
        && !(r === 'ban' && used.includes('nosame')) && !(r === 'nosame' && used.includes('ban'))
        && !(r === 'last2' && st.round > 3));
      /* 3枚は、損・得・ふたりとも の1枚ずつにそろえる */
      const ok = can.filter(r => !tones.includes(RULES[r].tone));
      if (!ok.length) ok.push(...can);
      const w = ok.map(r => (RULES[r].life === 'ever' ? 3 : RULES[r].life === 'next' ? 2 : 1.3));
      let x = rnd() * w.reduce((p, q) => p + q, 0), i = 0;
      while (i < w.length - 1 && (x -= w[i]) > 0) i++;
      st.cards[h] = ok[i];
    }
    return st;
  }
  function shuffle(a, rnd) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const start = rnd => {
    const st = { round: 1, s: [0, 0], last: [-1, -1], notes: [], cards: [null, null, null] };
    refill(st, rnd); st.cards = shuffle(st.cards, rnd); return st;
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
    const key = [st.round, st.d || 0, st.s, live(st).some(n => n.r === 'nosame') ? st.last : '', st.cards, live(st).map(n => n.r + n.h + n.p)].join('|');
    if (memo.has(key)) return memo.get(key);
    const A = legal(st, 0), B = legal(st, 1);
    const cell = A.map(a => B.map(b => {
      const j = judge(st, a, b);
      if (j.w < 0) return null;
      const { st: n, note } = settle(st, a, b, j);
      if (n.round === LAST) n.cards = [null, null, null];
      let v = think(n, memo).v;
      if (note && note.r === 'tell') v += note.p ? .06 : -.06;
      return Math.max(0, Math.min(1, v));
    }));
    /* 3回目のあいこは流れるので、うしろから順に解く */
    let full, g;
    for (let d = DRAWS - 1; d >= (st.d || 0); d--) {
      full = cell.map((r, i) => r.map((q, k) => (q !== null ? q : d === DRAWS - 1 ? think(drift(st, A[i], B[k]), memo).v : g.v)));
      g = game(full);
    }
    const out = { v: g.v, A, B, x: g.x, y: g.y, cell: full };
    memo.set(key, out);
    return out;
  }

  /* ---------- 相手 ---------- */
  /* rate は、相手どうしと「ばらばらに出す人」を総当たりさせた勝率から決めた。くせを読みきると2000をこえ、適当に出すと1000くらいに落ち着く。
     quirk(st, B, t, me) は、B の手それぞれをどれくらい出したいか。w はくせの強さ（残りは読まれにくい混ぜ方） */
  const only = (B, f) => B.map(h => (f(h) ? 1 : 0));
  const soft = (a, k) => { const m = Math.max(...a); return a.map(x => Math.exp((x - m) * k)); };
  const norm = a => { const s = a.reduce((p, q) => p + q, 0); return s > 0 ? a.map(x => x / s) : a.map(() => 1 / a.length); };
  const winsOver = (st, h) => [0, 1, 2].filter(b => judge(st, h, b).w === 1);
  const RIVALS = {
    minami: { rate: 1290, name: '新人の南', call: '南', w: .62, rumor: '迷うと、ついグーを出す。', quirk: (st, B) => only(B, h => h === 0) },
    sato: { rate: 1530, name: '経理の佐藤', call: '佐藤', w: .75, rumor: '損な貼り紙がつく手を、いやがる。', quirk: (st, B, t) => {
      const lose = B.map((b, j) => { const c = t.A.map((a, i) => [judge(st, a, b).w, t.cell[i][j]]).filter(q => q[0] === 0); return c.length ? 1 - Math.max(...c.map(q => q[1])) : 1; });
      return soft(lose, 40); } },
    tadokoro: { rate: 1335, name: '係長の田所', call: '田所', w: .7, rumor: '勝った手は続ける。負けた手は変える。', quirk: (st, B) => (st.last[1] < 0 ? B.map(() => 1) : only(B, h => (h === st.last[1]) === (st.won === 1))) },
    gen: { rate: 1360, name: '警備の源', call: '源', w: .7, rumor: 'あなたが前の戦で出した手に、勝ちにくる。', quirk: (st, B) => (st.last[0] < 0 ? B.map(() => 1) : only(B, h => winsOver(st, st.last[0]).includes(h))) },
    kurokawa: { rate: 1470, name: '部長の黒川', call: '黒川', w: .7, rumor: 'いちばん大きく勝てる手に、飛びつく。', quirk: (st, B) => soft(B.map(b => Math.max(...[0, 1, 2].map(a => { const j = judge(st, a, b); return j.w !== 1 ? 0 : j.pts + (st.cards[a] === 'gift' ? 1 : st.cards[a] === 'cancel' ? -1 : 0); }))), 6) },
    matsu: { rate: 1810, name: '清掃の松', call: '松', w: .5, rumor: 'あなたのくせを、おぼえている。', quirk: (st, B, t, me) => {
      const p = guess(st, t.A, me); return soft(B.map((b, j) => 1 - t.A.reduce((s, a, i) => s + p[i] * t.cell[i][j], 0)), 25); } },
    kaicho: { rate: 1710, name: '会長の大門', call: '大門', w: 0, rumor: 'うわさが、ひとつもない。', quirk: (st, B) => B.map(() => 1) }
  };
  /* あなたのくせ: 前の戦の手と勝ち負けごとに、次に出した手を数えたもの */
  const habitKey = st => (st.last[0] < 0 ? 'first' : st.last[0] + (st.won === 0 ? 'w' : 'l'));
  function guess(st, A, me) { const c = (me && me[habitKey(st)]) || [0, 0, 0]; return norm(A.map(h => c[h] + 1.2)); }
  function learn(me, st, h) { const k = habitKey(st); (me[k] = me[k] || [0, 0, 0])[h]++; for (let i = 0; i < 3; i++) me[k][i] *= .97; }

  function mix(id, st, me, hint) { // 相手が各手を出す割合。hint は「あなたが出さない」とばれた手
    const R = RIVALS[id], t = think(st);
    if (hint !== undefined && hint !== null) {
      const A = t.A.filter(a => a !== hint), rows = t.A.map((a, i) => i).filter(i => t.A[i] !== hint);
      if (A.length) { const g = game(rows.map(i => t.cell[i])); return { B: t.B, p: g.y, t }; }
    }
    const q = norm(R.quirk(st, t.B, t, me));
    return { B: t.B, p: norm(t.y.map((y, i) => y * (1 - R.w) + q[i] * R.w)), t };
  }
  function pick(B, p, rnd) { let x = rnd(); for (let i = 0; i < B.length; i++) if ((x -= p[i]) < 0) return B[i]; return B[B.length - 1]; }
  const tells = (st, p) => live(st).some(n => n.r === 'tell' && n.p === p);
  const bluff = (h, rnd) => { const o = [0, 1, 2].filter(x => x !== h); return o[Math.floor(rnd() * 2)]; };

  /* ---------- レート ---------- */
  /* じゃんけんは強い人でも勝率6〜7割なので、差1200で10倍という広い目盛りにする */
  const SPAN = 1200;
  const expect = (me, op) => 1 / (1 + Math.pow(10, (op - me) / SPAN));
  function delta(me, op, won, margin, games) {
    const k = games < 5 ? 80 : 48;
    const d = k * ((won ? 1 : 0) - expect(me, op)) * (1 + .15 * (Math.min(margin, 5) - 1));
    return Math.round(d) || (won ? 1 : -1);
  }
  const FIRST = 1200, RANKS = [[0, '見習い'], [1150, '四級'], [1300, '三級'], [1420, '二級'], [1540, '一級'], [1700, '師範'], [1850, '名人']];
  const rank = r => RANKS.filter(x => r >= x[0]).pop()[1];
  const nextRank = r => RANKS.find(x => x[0] > r) || null;

  const JK = { HANDS, LAST, DRAWS, drift, RULES, RIVALS, RANKS, FIRST, legal, judge, settle, refill, start, winner, think, game, mix, pick, tells, bluff, learn, guess, expect, delta, rank, nextRank, live };
  if (typeof module !== 'undefined') module.exports = JK; else root.JK = JK;
})(this);
