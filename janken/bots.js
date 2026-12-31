/* 連戦じゃんけんのレート戦で、人がいないときに相手をする bot。画面なし。rules.js のあとに読む。
   JK.RIVALS に、数えあげには出ない形で足す。コンピューター戦の一覧（7人）は変わらない。
   rate は、ふつうの人のまねをする計算相手（1250 とする）と400戦ずつして出した強さ。bot のレートは動かない。
   いつも20人ほどが当番。当番は2時間ごとに入れかわる。時計だけで決めるので、通信はしない */
(function (root) {
  'use strict';
  const J = typeof module !== 'undefined' ? require('./rules.js') : root.JK;
  const beats = (a, b) => (b - a + 3) % 3 === 1, only = (B, f) => B.map(h => (f(h) ? 1 : 0)), first = B => B.map(() => 1);
  const wonLast = st => beats(st.last[1], st.last[0]);
  /* くせ。B の手それぞれを、どれくらい出したいか。st.last は [あなたの前の手, 自分の前の手] */
  const Q = {
    g: (st, B) => only(B, h => h === 0), c: (st, B) => only(B, h => h === 1), p: (st, B) => only(B, h => h === 2),
    same: (st, B) => (st.last[1] < 0 ? first(B) : only(B, h => h === st.last[1])),
    move: (st, B) => (st.last[1] < 0 ? first(B) : only(B, h => h !== st.last[1])),
    turn: (st, B) => (st.last[1] < 0 ? only(B, h => h === 0) : only(B, h => h === (st.last[1] + 1) % 3)),
    copy: (st, B) => (st.last[0] < 0 ? first(B) : only(B, h => h === st.last[0])),
    hit: (st, B) => (st.last[0] < 0 ? first(B) : only(B, h => J.judge(st, st.last[0], h).w === 1)),
    stay: (st, B) => (st.last[1] < 0 ? first(B) : only(B, h => (h === st.last[1]) === wonLast(st))),
    big: (st, B) => J.RIVALS.kurokawa.quirk(st, B), read: (st, B, t, me) => J.RIVALS.matsu.quirk(st, B, t, me), none: (st, B) => first(B)
  };
  /* 名前, 手袋の絵, くせ, くせの強さ, カードを気まぐれに出す割合, 好きなカード（smart は強いカード）, レート */
  const LIST = [
    ['昼寝なう', 'tadokoro', 'same', 0.85, 0.95, 'field', 1124],
    ['もちまる', 'gen', 'g', 0.8, 0.8, 'harm', 1044],
    ['かに玉', 'sato', 'c', 0.8, 0.8, 'field', 1203],
    ['むぎ茶', 'minami', 'p', 0.75, 0.9, 'gain', 1271],
    ['はんぺん', 'sato', 'move', 0.5, 0.4, 'field', 1071],
    ['夜ふかし', 'gen', 'same', 0.6, 0.6, 'harm', 1119],
    ['しおむすび', 'gen', 'g', 0.6, 0.7, 'gain', 1328],
    ['ぽんず', 'minami', 'turn', 0.85, 0.9, 'gain', 1344],
    ['そらまめ', 'tadokoro', 'turn', 0.6, 0.6, 'gain', 1339],
    ['くろまめ', 'sato', 'c', 0.35, 0.3, 'harm', 1166],
    ['あんみつ', 'kurokawa', 'p', 0.6, 0.6, 'field', 1140],
    ['みかん箱', 'matsu', 'hit', 0.7, 0.5, 'harm', 1156],
    ['とらじ', 'kurokawa', 'big', 0.6, 0.4, 'harm', 1087],
    ['つくね', 'tadokoro', 'move', 0.8, 0.8, 'field', 1066],
    ['終電', 'kurokawa', 'stay', 0.5, 0.3, 'harm', 1219],
    ['きなこ', 'minami', 'copy', 0.75, 0.85, 'gain', 1386],
    ['ひなた', 'tadokoro', 'copy', 0.5, 0.4, 'gain', 1527],
    ['カピ', 'minami', 'hit', 0.5, 0.3, 'gain', 1397],
    ['ラムネ', 'kurokawa', 'big', 0.4, 0.2, 'smart', 1550],
    ['わさび', 'sato', 'big', 0.8, 0.5, 'gain', 1386],
    ['よもぎ', 'matsu', 'read', 0.4, 0.3, 'gain', 1467],
    ['まめしば', 'sato', 'stay', 0.7, 0.7, 'gain', 1255],
    ['ねこぜ', 'kaicho', 'hit', 0.25, 0.1, 'smart', 1533],
    ['かぼす', 'gen', 'g', 0.3, 0.2, 'smart', 1489],
    ['てんかす', 'matsu', 'read', 0.6, 0.15, 'smart', 1710],
    ['のりしお', 'gen', 'p', 0.2, 0.1, 'smart', 1573],
    ['zzz', 'kaicho', 'read', 0.3, 0.05, 'smart', 1590],
    ['ごま', 'matsu', 'none', 0, 0, 'smart', 1698]
  ];
  const BOTS = LIST.map(([name, glove, q, w, slip, like, rate], i) => ({ id: 'b' + i, name, glove, w, slip, like, rate, lv: like === 'smart' ? 3 : 1, quirk: Q[q] }));
  for (const b of BOTS) Object.defineProperty(J.RIVALS, b.id, { value: b });
  /* いま当番の bot。2時間ごとに変わる。19〜22人。names（いまランキングにいる人と自分の名前）と同じ名前は出さない。強さがかたよらないよう、となりあう強さの中から休む人を決める */
  const hash = s => { let x = 2166136261; for (const c of String(s)) x = Math.imul(x ^ c.charCodeAt(0), 16777619); x ^= x >>> 15; x = Math.imul(x, 2246822507); return ((x ^ x >>> 13) >>> 0) / 4294967296; };
  function duty(now, names = []) {
    const k = Math.floor(now / 7200000), off = 6 + Math.floor(hash('n' + k) * 4), rest = new Set(), by = BOTS.slice().sort((a, b) => a.rate - b.rate);
    for (let i = 0; i < off; i++) { const a = Math.floor(i * by.length / off), z = Math.floor((i + 1) * by.length / off); rest.add(by[a + Math.floor(hash(k + '/' + i) * (z - a))].id); }
    return by.filter(b => !rest.has(b.id) && !names.includes(b.name)).reverse();
  }
  /* 相手を決める。レートが近いほど選ばれやすい。recent（さいきん戦った id）は、なるべくさける */
  function meet(list, rate, recent, rnd) {
    const L = list.filter(b => !recent.includes(b.id)), P = L.length ? L : list, W = P.map(b => Math.exp(-Math.abs(b.rate - rate) / 90));
    let x = rnd() * W.reduce((a, b) => a + b, 0); for (let i = 0; i < P.length; i++) if ((x -= W[i]) < 0) return P[i];
    return P[P.length - 1];
  }
  /* 負けたときに出すカード。気まぐれでなければ、いちばんよいもの */
  function card(b, S, rnd) { const A = J.acts(S, 1).slice(0, -1); return rnd() < b.slip ? A[Math.floor(rnd() * A.length)] : J.weigh(S, 1).reduce((a, c) => (c[1] > a[1] ? c : a))[0]; }
  J.BOTS = BOTS; J.duty = duty; J.meet = meet; J.card = card;
  if (typeof module !== 'undefined') module.exports = J;
})(this);
