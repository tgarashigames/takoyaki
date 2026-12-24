/* 連戦じゃんけんの中身（画面なし）。札、勝負の判定、相手の考え方、レート。
   手は 0=グー 1=チョキ 2=パー。人は 0=あなた 1=相手。
   体力は20（弱いコンピューターは15）。札は6枚。1枚ずつ同時に出して、じゃんけんで勝ったほうが、札の数だけ相手の体力をけずる。
   あいこは、数の大きいほうが差だけけずる。出した札はなくなり、1枚引く。先に体力が0になったら負け。
   相手の札は、手だけが見えて、数と中身は見えない。
   st = {turn, max:[はじめの体力], hp:[体力], hand:[[札の番号×6],[…]], last:[前に出した手], won:前に勝った人} */
(function (root) {
  'use strict';
  const HANDS = ['グー', 'チョキ', 'パー'], HP = 20, SIZE = 6;

  /* ---------- 札 ----------
     [絵, 名前, 数, 効き目]。効き目は1枚に1つまで */
  const FX = {
    heal: '勝つと、回復もする',
    guard: '負けてもダメージ0',
    back: '負けると、道づれ',
    stab: '負けても3ダメージ',
    tie: 'あいこなら必ず勝つ',
    wild: 'どの手にも勝つ',
    luck: '数は1〜12のどれか'
  };
  const BOX = [
    [ // グー: かたい、重い、まるい
      ['🥜', 'ピーナッツ', 1, 'tie'], ['🍡', 'だんご', 2, 'heal'], ['🥚', 'なまたまご', 2, 'stab'], ['🪨', '石ころ', 3], ['🧅', 'たまねぎ', 3, 'stab'], ['🍙', 'おにぎり', 3, 'heal'],
      ['🌰', 'いがぐり', 3, 'back'], ['🎱', 'ビリヤードの球', 4], ['🥔', 'じゃがいも', 4], ['🐢', 'かめ', 2, 'guard'], ['🔔', '除夜の鐘', 5, 'tie'], ['🥥', 'ココナッツ', 5],
      ['🎁', 'びっくり箱', 0, 'luck'], ['🔨', 'かなづち', 6], ['🐡', 'ハリセンボン', 4, 'back'], ['🎳', 'ボウリングの球', 7], ['🗿', '漬物石', 8], ['🐘', 'ゾウのおしり', 9], ['☄️', '隕石', 10], ['🧤', '社長の軍手', 3, 'wild']
    ],
    [ // チョキ: 切る、刺す、はさむ
      ['📎', 'クリップ', 1, 'tie'], ['🍴', 'フォーク', 2, 'stab'], ['🥕', 'にんじん', 2, 'heal'], ['✂️', '工作ばさみ', 3], ['🖊️', '赤ペン', 3], ['🍤', 'えびフライ', 3, 'heal'],
      ['🌵', 'サボテン', 3, 'back'], ['🐝', 'ハチ', 3, 'stab'], ['🥢', 'わりばし', 4], ['📌', 'がびょう', 4], ['🦞', 'ザリガニ', 5, 'tie'], ['🦀', '毛ガニ', 5],
      ['🎰', 'スロット', 0, 'luck'], ['🔪', '包丁', 6], ['🦔', 'ハリネズミ', 2, 'guard'], ['🪓', 'おの', 7], ['🦈', 'サメ', 8], ['🗡️', '名刀', 9], ['⚡', 'かみなり', 10], ['✌️', '満面のピース', 3, 'wild']
    ],
    [ // パー: 平たい、包む、ひろがる
      ['🧻', 'ちり紙', 1, 'tie'], ['🍃', '葉っぱ', 2, 'stab'], ['🥬', 'レタス', 2, 'heal'], ['📄', '反省文', 3], ['🧦', 'くつした', 3, 'stab'], ['🍕', 'ピザ', 3, 'heal'],
      ['🪞', 'かがみ', 3, 'back'], ['📰', '新聞紙', 4], ['🧽', 'スポンジ', 4], ['🛡️', 'なべのふた', 2, 'guard'], ['🪭', 'せんす', 5, 'tie'], ['🧹', 'ほうき', 5],
      ['🃏', 'めくり札', 0, 'luck'], ['🩴', 'ぞうり', 6], ['🐙', 'タコ', 4, 'back'], ['🛏️', 'ふとん', 7], ['🌊', '大波', 8], ['🐋', 'クジラの尾', 9], ['🌪️', '竜巻', 10], ['🖐️', '本気のビンタ', 3, 'wild']
    ]
  ];
  const CARDS = BOX.flatMap((a, h) => a.map(([pic, name, n, fx]) => ({ pic, name, h, n, fx: fx || '', text: fx ? FX[fx] : '' })));
  /* 大きい札と、どの手にも勝つ札は出にくい */
  const WEIGHT = CARDS.map(c => (c.fx === 'wild' ? 1.5 : c.n >= 9 ? 1.5 : c.n >= 7 ? 2.5 : 4)), TOTAL = WEIGHT.reduce((a, b) => a + b, 0);
  function draw(x, not) { // x は 0〜1。もう持っている札は引かない
    let i = 0; x *= TOTAL; while (i < CARDS.length - 1 && (x -= WEIGHT[i]) > 0) i++;
    while (not.includes(i)) i = (i + 1) % CARDS.length;
    return i;
  }

  /* rnd(人, 何番め) は 0〜1 の数。オンラインでは2台で同じ数になるものを渡す */
  function start(rnd, foe = HP) {
    const st = { turn: 1, max: [HP, foe], hp: [HP, foe], hand: [[], []], last: [-1, -1], won: -1 };
    for (let p = 0; p < 2; p++) for (let i = 0; i < SIZE; i++) st.hand[p].push(draw(rnd(p, i), st.hand[p]));
    /* はじめは3つの手がかならずそろう */
    for (let p = 0; p < 2; p++) for (let h = 0; h < 3; h++) if (!st.hand[p].some(c => CARDS[c].h === h)) {
      const many = [0, 1, 2].find(k => st.hand[p].filter(c => CARDS[c].h === k).length > 2), i = st.hand[p].findIndex(c => CARDS[c].h === many);
      st.hand[p][i] = h * 20 + Math.floor(rnd(p, 10 + h) * 12);
    }
    return st;
  }

  /* 2枚の札の勝負。luck は「1〜12のどれか」の目（0〜1 を2つ）。
     w=勝った人（引き分けは -1） n=[それぞれの数] hit=[それぞれが受けるダメージ] heal=[回復] tie=あいこか why=効いた札の人 */
  const beats = (a, b) => (b - a + 3) % 3 === 1;
  function clash(a, b, luck) {
    const C = [a, b], n = C.map((c, p) => (c.fx === 'luck' ? 1 + Math.floor(luck[p] * 12) : c.n)), hit = [0, 0], heal = [0, 0], why = [];
    const wild = C.map(c => c.fx === 'wild');
    let w = wild[0] !== wild[1] ? (wild[0] ? 0 : 1) : a.h === b.h || wild[0] ? -1 : beats(a.h, b.h) ? 0 : 1, dmg;
    const tie = w < 0;
    if (wild[0] !== wild[1]) why.push(w);
    if (tie) {
      const T = C.map(c => c.fx === 'tie');
      if (T[0] !== T[1]) { w = T[0] ? 0 : 1; dmg = n[w]; why.push(w); }
      else { w = n[0] === n[1] ? -1 : n[0] > n[1] ? 0 : 1; dmg = Math.abs(n[0] - n[1]); }
    } else dmg = n[w];
    if (w >= 0) {
      const l = 1 - w, W = C[w].fx, L = C[l].fx;
      if (L === 'guard') { dmg = 0; why.push(l); }
      hit[l] = dmg;
      if (W === 'heal' && dmg) { heal[w] = dmg; why.push(w); }
      if (L === 'back' && dmg) { hit[w] = dmg; why.push(l); }
      if (L === 'stab') { hit[w] = 3; why.push(l); }
    }
    return { w, n, hit, heal, tie, why };
  }
  /* 勝負を体力に入れて、出した札のところに1枚引く。rnd は start と同じ */
  function settle(st, i, j, r, rnd) {
    const hp = st.hp.map((x, p) => Math.max(0, Math.min(st.max[p], x + r.heal[p]) - r.hit[p])), at = [i, j];
    const hand = st.hand.map((H, p) => H.map((c, k) => (k === at[p] ? draw(rnd(p, 0), H) : c)));
    return { turn: st.turn + 1, max: st.max, hp, hand, last: [CARDS[st.hand[0][i]].h, CARDS[st.hand[1][j]].h], won: r.w };
  }
  /* 決着。2人とも0なら、その勝負に勝ったほう */
  const winner = st => (st.hp[0] > 0 && st.hp[1] > 0 ? -1 : st.hp[0] > 0 ? 0 : st.hp[1] > 0 ? 1 : st.won);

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

  /* 人 p から見た読み。相手の札は手しか分からないので、数はならして考える。
     own=手ごとのいちばんよい札（何番め） x=その混ぜ方 M[相手の手][own]=よさ */
  const PLAIN = [0, 1, 2].map(h => { const L = CARDS.map((c, i) => [c, WEIGHT[i]]).filter(q => q[0].h === h); return L; });
  const LUCK = [.5, .5];
  function worth(c, k, hp, his, max) { // 札 c を手 k の相手に出したときのよさ
    let v = 0, s = 0;
    for (const [d, w] of PLAIN[k]) { const r = clash(c, d, LUCK); s += w;
      v += w * (Math.min(his, r.hit[1]) + (r.hit[1] >= his ? 8 : 0) - Math.min(hp, r.hit[0]) - (r.hit[0] >= hp ? 8 : 0) + Math.min(max - hp, r.heal[0])); }
    return v / s;
  }
  function think(st, p) {
    const me = st.hand[p].map(c => CARDS[c]), K = [0, 1, 2].filter(h => st.hand[1 - p].some(c => CARDS[c].h === h));
    const V = me.map(c => K.map(k => worth(c, k, st.hp[p], st.hp[1 - p], st.max[p])));
    const mean = V.map(v => v.reduce((a, b) => a + b, 0) / v.length), own = [];
    for (let h = 0; h < 3; h++) { const L = me.map((c, i) => i).filter(i => me[i].h === h); if (L.length) own.push(L.sort((a, b) => mean[b] - mean[a])[0]); }
    const g = game(own.map(i => V[i]));
    return { own, x: g.x, K, y: g.y, V, mean, me };
  }

  /* ---------- 相手 ---------- */
  /* lv は強さ。w はくせの強さ（残りは読まれにくい混ぜ方）
     quirk(st, t, me) は、6枚それぞれをどれくらい出したいか */
  const norm = a => { const s = a.reduce((p, q) => p + q, 0); return s > 0 ? a.map(x => x / s) : a.map(() => 1 / a.length); };
  const top = (t, ok, val) => { const L = t.me.map((c, i) => i).filter(i => ok(t.me[i])); if (!L.length) return null; const b = L.sort((a, c) => val(c) - val(a))[0]; return t.me.map((_, i) => (i === b ? 1 : 0)); };
  const big = t => i => (t.me[i].fx === 'luck' ? 6.5 : t.me[i].n);
  const RIVALS = {
    minami: { lv: 1, hp: 15, name: '新人の南', w: .8, rumor: '迷うと、ついグーを出す。', quirk: (st, t) => top(t, c => c.h === 0, big(t)) },
    tadokoro: { lv: 1, hp: 15, name: '係長の田所', w: .75, rumor: '勝った手は続ける。負けた手は変える。', quirk: (st, t) => (st.last[1] < 0 ? null : top(t, c => (c.h === st.last[1]) === (st.won === 1), i => t.mean[i])) },
    gen: { lv: 1, hp: 15, name: '警備の源', w: .75, rumor: 'あなたが前に出した手に、勝ちにくる。', quirk: (st, t) => (st.last[0] < 0 ? null : top(t, c => beats(c.h, st.last[0]), i => t.mean[i])) },
    sato: { lv: 2, name: '経理の佐藤', w: .55, rumor: '持っている枚数が多い手を、出しがち。', quirk: (st, t) => { const n = [0, 1, 2].map(h => t.me.filter(c => c.h === h).length); return top(t, c => n[c.h] === Math.max(...n), i => t.mean[i]); } },
    kurokawa: { lv: 2, name: '部長の黒川', w: .5, rumor: '数の大きい札を、すぐ使う。', quirk: (st, t) => top(t, () => true, big(t)) },
    matsu: { lv: 3, name: '清掃の松', w: .5, rumor: 'あなたのくせを、おぼえている。', quirk: (st, t, me) => { const g = norm(t.K.map(k => ((me && me[habitKey(st)]) || [0, 0, 0])[k] + 1.2)); return top(t, () => true, i => t.V[i].reduce((s, v, k) => s + v * g[k], 0)); } },
    kaicho: { lv: 3, name: '会長の大門', w: 0, rumor: 'うわさが、ひとつもない。', quirk: () => null }
  };
  /* あなたのくせ: 前の手と勝ち負けごとに、次に出した手を数えたもの */
  const habitKey = st => (st.last[0] < 0 ? 'first' : st.last[0] + (st.won === 0 ? 'w' : 'l'));
  function learn(me, st, h) { const k = habitKey(st); (me[k] = me[k] || [0, 0, 0])[h]++; for (let i = 0; i < 3; i++) me[k][i] *= .97; }
  function pick(p, rnd) { let x = rnd(); for (let i = 0; i < p.length; i++) if ((x -= p[i]) < 0) return i; return p.length - 1; }
  /* 相手が6枚それぞれを出す割合 */
  function mix(id, st, me) {
    const R = RIVALS[id], t = think(st, 1), p = Array(SIZE).fill(0), q = R.quirk(st, t, me);
    t.own.forEach((i, k) => p[i] += t.x[k]);
    return q ? p.map((v, i) => v * (1 - R.w) + q[i] * R.w) : p;
  }

  /* ---------- レート ---------- */
  /* じゃんけんは強い人でも勝率6〜7割なので、差1200で10倍という広い目盛りにする */
  const SPAN = 1200;
  const expect = (me, op) => 1 / (1 + Math.pow(10, (op - me) / SPAN));
  const delta = (me, op, won) => { const d = Math.round(48 * ((won ? 1 : 0) - expect(me, op))); return d || (won ? 1 : -1); };
  const FIRST = 1200, RANKS = [[0, '見習い'], [1150, '四級'], [1300, '三級'], [1420, '二級'], [1540, '一級'], [1700, '師範'], [1850, '名人']];
  const rank = r => RANKS.filter(x => r >= x[0]).pop()[1];
  const nextRank = r => RANKS.find(x => x[0] > r) || null;

  const JK = { HANDS, HP, SIZE, CARDS, RIVALS, RANKS, FIRST, start, clash, settle, winner, think, mix, pick, learn, delta, rank, nextRank };
  if (typeof module !== 'undefined') module.exports = JK; else root.JK = JK;
})(this);
