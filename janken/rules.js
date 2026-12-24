/* 連戦じゃんけんの中身（画面なし）。ルール、勝ち負けの判定、相手の考え方、レート。
   手は 0=グー 1=チョキ 2=パー。人は 0=あなた 1=相手。
   手札はグー、チョキ、パーが2枚ずつ。出した手は1枚へる。1つの戦で出すのは1回だけ。
   あいこの戦は、つぎの戦へ持ち越し。つぎに勝った人が、そのぶんも取る。
   負けた人は、負けた手に応じて「自分が得するルール」か「相手が損するルール」を1つ手に入れる。
   st = {round, s:[勝ち数], hand:[人ごとの残り枚数], pot:持ち越し, last:[前の戦の手], won:前の戦に勝った人(あいこは -1), notes:[貼り紙], cards:[人ごとに、グー/チョキ/パーで負けたら起きること]}
   貼り紙 = {r:ルール, h:そのルールの手, p:効く人, at:貼られた戦, live:効いているか}
   損するルールの手は、負けた手に勝つ手（グーで負けたら、相手のパーが弱くなる）。
   勝ち負けを変える貼り紙どうしがぶつかったら、新しいほうが勝つ。
   相手がもう持っているのと同じルールをもらうと、ぶつかって両方とも消える。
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
     bon(c,h)   勝ったときに足す数        ex(c,h,w) 勝ち負けに関係なく自分に足す数   ox(c,h,w) 相手に足す数
     zw(c,h)    true なら勝ちを数えない    zl(c,h) true なら負けを数えない
     cap        勝っても1勝まで
     keep(c,h,w) true なら出した手がへらない  ban(c,h,k) true なら手 k を出せない  tie 5戦で同点のとき 1=勝ち -1=負け
     run(S,p,q,h) その場で起きること。p=効く人 q=その相手
     ok(v,h)    出てきてよい場面か。v={r, me, foe}（me=負けた人 foe=勝った人。{s, hand, good, bad}）
     w 出やすさ（場面を選ぶルールは、出られるときに出やすくする）  bare 文に効く人の名前をつけない */
  const up = (S, p, n) => { S.s[p] = Math.max(0, S.s[p] + n); };
  const isGood = (S, p) => S.notes.filter(n => n.live && n.p === p && RULES[n.r].to === 'me');
  const isBad = (S, p) => S.notes.filter(n => n.live && n.p === p && RULES[n.r].to === 'foe');
  const kill = (S, L) => { S.notes = S.notes.map(n => (L.includes(n) ? { ...n, live: false } : n)); };
  const pass = (S, L, p) => { S.notes = S.notes.map(n => (L.includes(n) ? { ...n, p } : n)); };
  const few = a => a.indexOf(Math.min(...a)), many = a => a.indexOf(Math.max(...a));
  const late = v => v.r >= 3;
  const spare = v => sum(v.foe.hand) - 2 >= LAST - v.r; // 1枚すてても、5戦まで足りる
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
    ['mirror5', 'me', 'ever', '5戦目は、あいこでも勝ち', { out: (c, h, w) => (w === 0 && c.r === LAST ? 1 : undefined) }],
    ['mlose5', 'foe', 'ever', '5戦目は、あいこなら負け', { out: (c, h, w) => (w === 0 && c.r === LAST ? -1 : undefined) }],
    ['mirrorSame', 'me', 'ever', '前と同じ手なら、あいこでも勝ち', { out: (c, h, w) => (w === 0 && c.m === c.last ? 1 : undefined) }],
    ['mirror1', 'me', 'ever', '残り1枚の手は、あいこでも勝ち', { out: (c, h, w) => (w === 0 && c.n === 1 ? 1 : undefined) }],
    ['mlose1', 'foe', 'ever', '残り1枚の手は、あいこなら負け', { out: (c, h, w) => (w === 0 && c.n === 1 ? -1 : undefined) }],
    ['mirrorBack', 'me', 'ever', '負けこし中、あいこでも勝ち', { out: (c, h, w) => (w === 0 && c.s < c.os ? 1 : undefined) }],
    ['mloseLead', 'foe', 'ever', '勝ちこし中、あいこなら負け', { out: (c, h, w) => (w === 0 && c.s > c.os ? -1 : undefined) }],
    ['mirrorPot', 'me', 'ever', '持ち越しがあれば、あいこでも勝ち', { out: (c, h, w) => (w === 0 && c.pot ? 1 : undefined) }],
    ['saveN', 'me', 'next', '次の戦、負けてもあいこになる', { out: (c, h, w) => (w < 0 ? 0 : undefined) }],
    ['spoilN', 'foe', 'next', '次の戦、勝ってもあいこになる', { out: (c, h, w) => (w > 0 ? 0 : undefined) }],
    ['kingN', 'me', 'next', '次の戦、Xは何にでも勝つ', { out: (c, h) => (c.m === h ? 1 : undefined) }],
    ['zeroN', 'foe', 'next', '次の戦、Xは何にでも負ける', { out: (c, h) => (c.m === h ? -1 : undefined) }],
    ['strong5', 'me', 'ever', '5戦目だけ、XがWにも勝つ', { out: (c, h) => (c.r === LAST && c.m === h && c.o === (h + 2) % 3 ? 1 : undefined) }],
    ['strongBack', 'me', 'ever', '負けこし中、XがWにも勝つ', { out: (c, h) => (c.s < c.os && c.m === h && c.o === (h + 2) % 3 ? 1 : undefined) }],
    // 勝つと、もっと増える
    ['power', 'me', 'ever', 'Xで勝つと+1勝', { bon: (c, h) => (c.m === h ? 1 : 0) }],
    ['hunt', 'me', 'ever', 'Xに勝つと+1勝', { bon: (c, h) => (c.o === h ? 1 : 0) }],
    ['other', 'me', 'ever', 'X以外で勝つと+1勝', { bon: (c, h) => (c.m !== h ? 1 : 0) }],
    ['last2', 'me', 'ever', '5戦目に勝つと+1勝', { bon: c => (c.r === LAST ? 1 : 0) }],
    ['last3', 'me', 'ever', '5戦目に、Xで勝つと+3勝', { bon: (c, h) => (c.r === LAST && c.m === h ? 3 : 0) }],
    ['four2', 'me', 'ever', '4戦目に勝つと+1勝', { bon: c => (c.r === 4 ? 1 : 0), ok: v => v.r < 3 }],
    ['next2', 'me', 'next', '次の戦、勝つと+1勝', { bon: () => 1 }],
    ['next3', 'me', 'next', '次の戦、Xで勝つと+3勝', { bon: (c, h) => (c.m === h ? 3 : 0) }],
    ['double', 'me', 'next', '次の戦に勝つと、勝ち数が2倍', { bon: c => c.s + 1, ok: v => v.me.s > 0 }],
    ['same2', 'me', 'ever', '前の戦と同じ手で勝つと+2勝', { bon: c => (c.m === c.last ? 2 : 0) }],
    ['diff2', 'me', 'ever', '前の戦とちがう手で勝つと+1勝', { bon: c => (c.m !== c.last ? 1 : 0) }],
    ['one2', 'me', 'ever', '残り1枚の手で勝つと+1勝', { bon: c => (c.n === 1 ? 1 : 0) }],
    ['two2', 'me', 'ever', '残り2枚の手で勝つと+1勝', { bon: c => (c.n >= 2 ? 1 : 0), ok: v => Math.max(...v.me.hand) > 1 }],
    ['back2', 'me', 'ever', '負けこし中に勝つと+1勝', { bon: c => (c.s < c.os ? 1 : 0) }],
    ['even2', 'me', 'ever', '同点の時に勝つと+2勝', { bon: c => (c.s === c.os ? 2 : 0) }],
    ['streak2', 'me', 'ever', '2連勝すると+1勝', { bon: c => (c.won === 1 ? 1 : 0), ok: v => v.r < 4 }],
    ['revenge', 'me', 'ever', '負けた次の戦に勝つと+1勝', { bon: c => (c.won === 0 ? 1 : 0) }],
    ['pot2', 'me', 'ever', '持ち越しを取ると、さらに+2勝', { bon: c => (c.pot ? 2 : 0) }],
    ['all3', 'me', 'ever', '3種類あるうちは、勝つと+1勝', { bon: c => (Math.min(...c.hand) > 0 ? 1 : 0), ok: v => Math.min(...v.me.hand) > 0 }],
    ['robX', 'me', 'ever', 'Xで勝つと、1勝をうばう', { ox: (c, h, w) => (w > 0 && c.m === h ? -1 : 0) }],
    ['robN', 'me', 'next', '次の戦に勝つと、1勝をうばう', { ox: (c, h, w) => (w > 0 ? -1 : 0) }],
    // 負けても平気
    ['safeX', 'me', 'ever', 'Xの負けは、数えない', { zl: (c, h) => c.m === h }],
    ['safeN', 'me', 'next', '次の戦の負けは、数えない', { zl: () => true }],
    ['safe5', 'me', 'ever', '5戦目の負けは、数えない', { zl: c => c.r === LAST }],
    ['safe2', 'me', 'ever', '続けて負けても、2つ目は数えない', { zl: c => c.won === 0 }],
    ['safe1', 'me', 'ever', '残り1枚の手の負けは、数えない', { zl: c => c.n === 1 }],
    ['safePot', 'me', 'ever', '持ち越しがあれば、負けは数えない', { zl: c => c.pot > 0 }],
    ['loseX', 'me', 'ever', 'Xで負けると+2勝', { ex: (c, h, w) => (w < 0 && c.m === h ? 2 : 0) }],
    ['loseN', 'me', 'next', '次の戦、負けても+1勝', { ex: (c, h, w) => (w < 0 ? 1 : 0) }],
    ['lose5', 'me', 'ever', '5戦目は、負けても+1勝', { ex: (c, h, w) => (w < 0 && c.r === LAST ? 1 : 0) }],
    ['drawUp', 'me', 'ever', 'あいこになると+1勝', { ex: (c, h, w) => (w === 0 ? 1 : 0) }],
    ['drawX', 'me', 'ever', 'Xであいこなら+2勝', { ex: (c, h, w) => (w === 0 && c.m === h ? 2 : 0) }],
    ['drawN', 'me', 'next', '次の戦、あいこなら+2勝', { ex: (c, h, w) => (w === 0 ? 2 : 0) }],
    // 相手の勝ちをへらす
    ['nullX', 'foe', 'ever', 'Xの勝ちは、数えない', { zw: (c, h) => c.m === h }],
    ['nullN', 'foe', 'next', '次の戦の勝ちは、数えない', { zw: () => true }],
    ['null2', 'foe', 'ever', '続けて勝っても、2つ目は数えない', { zw: c => c.won === 1 }],
    ['null1', 'foe', 'ever', '残り1枚の手の勝ちは、数えない', { zw: c => c.n === 1 }],
    ['cap1', 'foe', 'ever', '勝っても、1勝しか増えない', { cap: 1, w: 1.5 }],
    ['nopot', 'foe', 'ever', '持ち越しがあれば、勝ちは数えない', { zw: c => c.pot > 0 }],
    ['fineX', 'foe', 'ever', 'Xを出すと−1勝', { ex: (c, h) => (c.m === h ? -1 : 0) }],
    ['fineLX', 'foe', 'ever', 'Xで負けると−2勝', { ex: (c, h, w) => (w < 0 && c.m === h ? -2 : 0) }],
    ['fineBy', 'foe', 'ever', 'Xに負けると−1勝', { ex: (c, h, w) => (w < 0 && c.o === h ? -1 : 0) }],
    ['fineN', 'foe', 'next', '次の戦、負けると−1勝', { ex: (c, h, w) => (w < 0 ? -1 : 0) }],
    ['fine5', 'foe', 'ever', '5戦目に負けると−1勝', { ex: (c, h, w) => (w < 0 && c.r === LAST ? -1 : 0) }],
    ['fineDraw', 'foe', 'ever', 'あいこになると−1勝', { ex: (c, h, w) => (w === 0 ? -1 : 0) }],
    ['fineSame', 'foe', 'ever', '前の戦と同じ手を出すと−1勝', { ex: c => (c.m === c.last ? -1 : 0) }],
    ['fine1', 'foe', 'ever', '残り1枚の手で負けると−1勝', { ex: (c, h, w) => (w < 0 && c.n === 1 ? -1 : 0) }],
    ['halfN', 'foe', 'next', '次の戦に負けると、勝ち数が半分', { ex: (c, h, w) => (w < 0 ? -Math.ceil(c.s / 2) : 0) }],
    // 出せる手をしばる
    ['banN', 'foe', 'next', '次の戦、Xを出せない', { ban: (c, h, k) => k === h, ok: (v, h) => v.foe.hand[h] > 1 }],
    ['ban5', 'foe', 'ever', '5戦目に、Xを出せない', { ban: (c, h, k) => c.r === LAST && k === h, ok: (v, h) => v.foe.hand[h] > 1 }],
    ['onlyN', 'foe', 'next', '次の戦、Xしか出せない', { ban: (c, h, k) => k !== h, ok: (v, h) => v.foe.hand[h] > 1, w: 1 }],
    ['nosame', 'foe', 'ever', '前の戦と同じ手は禁止', { ban: (c, h, k) => k === c.last }],
    ['nowin', 'foe', 'ever', '勝った手は、次の戦に出せない', { ban: (c, h, k) => c.won === 1 && k === c.last }],
    ['nolose', 'foe', 'ever', '負けた手は、次の戦に出せない', { ban: (c, h, k) => c.won === 0 && k === c.last }],
    // 手札
    ['cardX', 'me', 'now', 'Xが1枚ふえる', { run: (S, p, q, h) => { S.hand[p][h]++; } }],
    ['cardAll', 'me', 'now', '3種類とも、1枚ずつふえる', { run: (S, p) => { S.hand[p] = S.hand[p].map(n => n + 1); }, ok: v => v.r > 1 }],
    ['cardFull', 'me', 'now', '手札が、最初の6枚にもどる', { run: (S, p) => { S.hand[p] = [FULL, FULL, FULL]; }, ok: v => v.r > 1 && sum(v.me.hand) < 6 }],
    ['cardFew', 'me', 'now', 'いちばん少ない手が2枚ふえる', { run: (S, p) => { S.hand[p][few(S.hand[p])] += 2; }, ok: v => v.r > 1 }],
    ['cardSwap', 'me', 'now', '手札を、まるごと交換', { bare: 1, run: S => { S.hand.reverse(); }, ok: v => v.r > 1 }],
    ['cardRob', 'me', 'now', '手札からWを1枚うばう', { run: (S, p, q, h) => { const k = (h + 2) % 3; if (S.hand[q][k]) { S.hand[q][k]--; S.hand[p][k]++; } }, ok: (v, h) => v.foe.hand[(h + 2) % 3] > 1 && spare(v) }],
    ['cardCut', 'foe', 'now', 'Xを1枚すてる', { run: (S, p, q, h) => { if (S.hand[p][h]) S.hand[p][h]--; }, ok: (v, h) => v.foe.hand[h] > 1 && spare(v) }],
    ['cardCutMany', 'foe', 'now', 'いちばん多い手を1枚すてる', { run: (S, p) => { S.hand[p][many(S.hand[p])]--; }, ok: spare, w: 3 }],
    ['keepX', 'me', 'ever', 'Xは、出してもへらない', { keep: (c, h) => c.m === h }],
    ['keepWin', 'me', 'ever', '勝った手は、へらない', { keep: (c, h, w) => w > 0 }],
    ['keepDraw', 'me', 'ever', 'あいこの手は、へらない', { keep: (c, h, w) => w === 0 }],
    ['keepN', 'me', 'next', '次の戦の手は、へらない', { keep: () => true, ok: v => v.r > 1 }],
    // その場で勝ち数が動く
    ['cancel', 'me', 'now', 'この負けは、なかったことに', { bare: 1, w: 1.5 }],
    ['toPot', 'me', 'now', 'この負けは、持ち越しになる', { bare: 1, w: 1.5 }],
    ['plus1', 'me', 'now', 'すぐに+1勝', { run: (S, p) => up(S, p, 1), w: 1.5 }],
    ['minus1', 'foe', 'now', 'すぐに−1勝', { run: (S, p) => up(S, p, -1), ok: v => v.foe.s > 0 }],
    ['swap', 'me', 'now', '勝ち数を、まるごと交換', { bare: 1, run: S => { S.s.reverse(); }, ok: v => late(v) && v.me.s <= v.foe.s && v.foe.s - v.me.s < 2, w: 3 }],
    ['level', 'me', 'now', '勝ち数が、多いほうにそろう', { bare: 1, run: S => { S.s = [Math.max(...S.s), Math.max(...S.s)]; }, ok: v => late(v) && v.me.s <= v.foe.s, w: 3 }],
    ['tieWin', 'me', 'ever', '5戦して同点なら、勝ち', { tie: 1 }],
    ['tieLose', 'foe', 'ever', '5戦して同点なら、負け', { tie: -1 }],
    // ルールをいじる
    ['clean', 'me', 'now', '不利なルールが、ぜんぶ消える', { run: (S, p) => kill(S, isBad(S, p)), ok: v => v.me.bad > 0 }],
    ['strip', 'foe', 'now', '有利なルールが、ぜんぶ消える', { run: (S, p) => kill(S, isGood(S, p)), ok: v => v.foe.good > 0 }],
    ['rob', 'me', 'now', '有利なルールを1つうばう', { run: (S, p, q) => pass(S, isGood(S, q).slice(-1), p), ok: v => v.foe.good > 0 }],
    ['trade', 'me', 'now', 'ルールを、まるごと交換', { bare: 1, run: S => { S.notes = S.notes.map(n => (n.live ? { ...n, p: 1 - n.p } : n)); }, ok: v => v.me.good + v.foe.bad < v.foe.good + v.me.bad }]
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
    for (let i = L.length - 1; i >= 0; i--) {
      const n = L[i], f = RULES[n.r].out, now = seen(n.p), to = f && f(V[n.p], n.h, now);
      if (to !== undefined && to !== now) { w = to === 0 ? -1 : to > 0 ? n.p : 1 - n.p; why.push(n); break; }
    }
    let pts = 0;
    if (w >= 0) {
      pts = 1 + st.pot;
      for (const n of L) if (n.p === w && RULES[n.r].bon) { const x = RULES[n.r].bon(V[w], n.h); if (x) { pts += x; why.push(n); } }
      const cap = pts > 1 && L.find(n => n.p === w && RULES[n.r].cap); if (cap) { pts = 1; why.push(cap); }
      const zero = L.find(n => { const f = n.p === w ? RULES[n.r].zw : RULES[n.r].zl; return f && f(V[n.p], n.h); });
      if (zero) { pts = 0; why.push(zero); }
      d[w] += pts;
    }
    for (const n of L) {
      const R = RULES[n.r], p = n.p; let hit = 0;
      if (R.ex) { const x = R.ex(V[p], n.h, seen(p)); d[p] += x; hit = x; }
      if (R.ox) { const x = R.ox(V[p], n.h, seen(p)); d[1 - p] += x; hit = x; }
      if (hit) why.push(n);
      if (R.keep && R.keep(V[p], n.h, seen(p))) keep[p] = true;
    }
    return { w, d, pts, why, keep };
  }

  const facing = (notes, n) => n.live && notes.find(x => x.live && x.r === n.r && x.p !== n.p && (!RULES[n.r].x || x.h === n.h));
  /* p が h で負けてもらうルールは、いま相手のルールとぶつかって消えるか */
  const clash = (st, p, h) => { const r = st.cards[p][h]; return !!r && !!facing(st.notes.filter(n => RULES[n.r].life !== 'next'), { r, h: handOf(r, h), p: RULES[r].to === 'foe' ? 1 - p : p, live: RULES[r].life !== 'now' }); };
  /* 1つの戦を進める。新しい st と、貼られた貼り紙を返す（もらえるルールの補充はしない） */
  function settle(st, a, b, j) {
    const n = { round: st.round + 1, won: j.w, pot: j.w < 0 ? st.pot + 1 : 0, s: st.s.map((x, p) => Math.max(0, x + j.d[p])), last: [a, b],
      hand: st.hand.map((c, p) => { const x = c.slice(); if (!j.keep[p]) x[p ? b : a]--; return x; }),
      cards: st.cards.map(c => c.slice()), notes: st.notes.map(x => (x.live && RULES[x.r].life === 'next' ? { ...x, live: false } : x)) };
    let note = null;
    if (j.w >= 0) {
      const l = 1 - j.w, h = l ? b : a, r = st.cards[l][h];
      if (r) {
        const R = RULES[r];
        note = { r, h: handOf(r, h), p: R.to === 'foe' ? j.w : l, at: st.round, live: R.life !== 'now' };
        if (r === 'cancel' || r === 'toPot') { n.s[j.w] = Math.max(0, st.s[j.w] + j.d[j.w] - j.pts); if (r === 'toPot') n.pot = st.pot + 1; }
        if (R.run) R.run(n, note.p, 1 - note.p, note.h);
        /* 手までまったく同じルールが向かいあったら、両方消える */
        const twin = facing(n.notes, note);
        if (twin) { note.live = false; note.clash = n.notes.indexOf(twin); n.notes[note.clash] = { ...twin, live: false }; }
        n.notes.push(note);
      }
    }
    /* 出した手のルールは、2人とも入れかわる */
    n.cards[0][a] = n.cards[1][b] = null;
    for (const c of n.hand) if (sum(c) <= 0) c.fill(1);
    return { st: n, note };
  }

  /* rnd(人, 手) は 0〜1 の数。オンラインでは2台で同じ数になるものを渡す
     出した手のぶんと、いまの場面では意味がなくなったぶんのルールを入れかえる。5戦目は、負けても何も起きない（起きると、わざと負けるほうが得になるため） */
  function refill(st, rnd) {
    if (over(st)) { st.cards = none(); st.pot = 0; st.notes = st.notes.map(n => ({ ...n, live: false })); return st; }
    if (st.round === LAST) { st.cards = none(); return st; }
    const side = p => ({ s: st.s[p], hand: st.hand[p], good: isGood(st, p).length, bad: isBad(st, p).length }), V = [side(0), side(1)];
    for (let p = 0; p < 2; p++) {
      const C = st.cards[p], v = { r: st.round, me: V[p], foe: V[1 - p] };
      const fit = (r, h) => { const R = RULES[r], q = R.to === 'foe' ? 1 - p : p, x = handOf(r, h);
        return (!R.ok || R.ok(v, x)) && !st.notes.some(n => n.live && n.p === q && n.r === r && R.life !== 'next' && (!R.x || n.h === x)); };
      for (let h = 0; h < 3; h++) if (C[h] && !fit(C[h], h)) C[h] = null;
      for (let h = 0; h < 3; h++) {
        if (C[h]) continue;
        const can = Object.keys(RULES).filter(r => !C.includes(r) && fit(r, h));
        /* 3枚に「自分が得」と「相手が損」がかならず1枚は入る */
        const to = C.filter(Boolean).map(r => RULES[r].to), ok = can.filter(r => to.filter(t => t === RULES[r].to).length < 2);
        const w = ok.map(r => RULES[r].w || (RULES[r].ok ? 7 : 3));
        let x = rnd(p, h) * w.reduce((a, b) => a + b, 0), i = 0;
        while (i < w.length - 1 && (x -= w[i]) > 0) i++;
        C[h] = ok[i];
      }
    }
    return st;
  }
  const none = () => [[null, null, null], [null, null, null]];
  const start = rnd => refill({ round: 1, s: [0, 0], hand: [[FULL, FULL, FULL], [FULL, FULL, FULL]], pot: 0, last: [-1, -1], won: -1, notes: [], cards: none() }, rnd);
  /* 5戦終わって差があれば決着。同じなら「5戦して同点なら」のルール、それもなければ延長 */
  function winner(st) {
    if (!over(st)) return -1;
    if (st.s[0] !== st.s[1]) return st.s[0] > st.s[1] ? 0 : 1;
    const t = st.notes.filter(n => n.live && RULES[n.r].tie);
    const f = t.reduce((x, n) => x + (n.p ? -1 : 1) * RULES[n.r].tie, 0);
    return f ? (f > 0 ? 0 : 1) : -1;
  }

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

  /* この先に新しいルールは来ないものとして、あなたが勝つ見込みと、いちばん読まれにくい混ぜ方を出す。
     4戦先まで読み、その先は勝ち数の差から見当をつける */
  const DEEP = 4;
  const guessV = st => { const left = LAST + 1 - st.round, e = p => isGood(st, p).length - isBad(st, p).length; return 1 / (1 + Math.exp(-(st.s[0] - st.s[1] + .25 * (e(0) - e(1))) * 1.9 / Math.sqrt(left))); };
  function think(st, memo = new Map(), end = st.round + DEEP) {
    if (over(st)) { const wn = winner(st); if (wn >= 0) return { v: wn ? 0 : 1 };
      return { v: .5, A: [0, 1, 2], B: [0, 1, 2], x: [1 / 3, 1 / 3, 1 / 3], y: [1 / 3, 1 / 3, 1 / 3], cell: [[.5, 1, 0], [0, .5, 1], [1, 0, .5]] }; }
    if (st.round >= end) return { v: guessV(st) };
    const key = [st.round, st.s, st.hand, st.pot, st.won, st.last, st.cards, live(st).map(n => n.r + n.h + n.p)].join('|');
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

  const JK = { HANDS, LAST, FULL, RULES, clash, over, say, handOf, RIVALS, RANKS, FIRST, legal, judge, settle, refill, start, winner, think, game, mix, pick, learn, guess, expect, delta, rank, nextRank, live };
  if (typeof module !== 'undefined') module.exports = JK; else root.JK = JK;
})(this);
