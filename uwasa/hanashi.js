/* うわさの組み立て。住人は「いま話の中心になっている所」を盛る。だから、伝わる順番で結末が変わる。
   S=だれが  O=なにを  V=どうした  f=話の中心('S' 'O' 'V') */
(function (root) {
  const TANE = [
    {id: 'kasa', S: '山田さん', O: '傘', u: '本', v: ['電車に{O}を{x}忘れた', 'を'], ani: ['カッパ', '海ぼうず', '竜'], truth: '「傘？ もう見つかったよ」'},
    {id: 'purin', S: '田中さん', O: 'プリン', u: '個', v: ['廊下で{O}を{x}落とした', 'を'], ani: ['スライム', 'ナマズ', '大仏'], truth: '「あのプリン、賞味期限切れてたし」'},
    {id: 'inu', S: '佐藤さん', O: '犬', u: '匹', v: ['朝から{O}に{x}ほえられた', 'に'], ani: ['オオカミ男', '恐竜', '大怪獣'], truth: '「うちの犬だよ、それ」'}
  ];
  const ERAI = ['', '町長', '総理大臣', 'どこかの国の王さま', '神さま'], SANI = ['タヌキ', '宇宙人', '巨大なナメコ'];
  /* L=恋、C=事件。起きた順番の、うしろ3つで決まる */
  const V = {
    L: '{O}に{x}ふられた', LL: '{O}と{x}駆け落ちした', LLL: '{O}と{x}結婚した',
    C: '{O}を{x}盗んで、逃げている', CC: '{O}を盗んで、{x}つかまった', CCC: '{O}を連れて、{x}脱獄した',
    LC: '{O}に{x}結婚詐欺をはたらいた', CL: '{O}にみつぐために、{x}銀行を襲った', LCL: '{O}に会うためだけに、{x}脱獄した', CLC: '{O}と組んで、{x}銀行を襲った', LLC: '{O}との駆け落ちの費用を、{x}町の金庫から出した', LCC: '{O}にだまされたと、{x}交番で泣いた', CCL: '取調室で、{O}に{x}プロポーズした', CLL: '{O}を盗みに入って、{x}恋に落ちた'
  };
  const NIN = [
    {id: 'gen', name: '魚屋のゲンさん', kuse: '数を10倍にする', say: '釣った魚も、いつもそう。'},
    {id: 'yuta', name: '小学生のユウタ', kuse: '生き物にする', say: '見たもん。ほんとに見たもん。'},
    {id: 'mari', name: '床屋のマリコさん', kuse: '恋の話にする', say: 'わたし、そういうのは分かるの。'},
    {id: 'chu', name: '駐在さん', kuse: '事件にする', say: 'これは、くさい。'},
    {id: 'tome', name: 'トメばあちゃん', kuse: '言い伝えにする', say: 'わしが子どものころにもな。'},
    {id: 'taxi', name: 'タクシーの運転手', kuse: 'えらい人の話にする', say: 'お客さんだから言うけどね。'}
  ];
  const start = i => ({t: i, Sn: 1, Sl: 0, Sa: 0, Sy: 0, On: 1, Oa: 0, Oy: 0, V: '', Vn: 1, Vy: 0, f: 'O'});
  const tell = (s0, who) => {
    const s = Object.assign({}, s0), up = (k, m) => { s[k] = Math.min(m, s[k] + 1); };
    if (who === 'gen') s[s.f + 'n'] = Math.min(1e6, s[s.f + 'n'] * 10);
    if (who === 'yuta') { if (s.f === 'S') up('Sa', 3); else { up('Oa', 3); s.f = 'O'; } }
    if (who === 'mari') { s.V = (s.V + 'L').slice(-3); s.f = 'V'; }
    if (who === 'chu') { s.V = (s.V + 'C').slice(-3); s.f = 'V'; }
    if (who === 'tome') up(s.f + 'y', 3);
    if (who === 'taxi') { up('Sl', 4); s.f = 'S'; }
    return s;
  };
  const kazu = n => n >= 1e4 ? n / 1e4 + '万' : String(n);
  /* 部品ごとに返す。k は、どこが変わったかの色づけに使う */
  function parts(s) {
    const t = TANE[s.t], y = [null, '300', '3000', '3万'];
    const nm = s.Sa ? (s.Sl ? SANI[s.Sa - 1] + 'の' + ERAI[s.Sl].replace('どこかの国の', '') : t.S + 'そっくりの' + SANI[s.Sa - 1]) : s.Sl ? ERAI[s.Sl] : t.S;
    const Sx = (s.Sy ? y[s.Sy] + '歳の' : '') + nm + (s.Sn > 1 ? kazu(s.Sn) + (s.Sa ? '匹' : '人') : '');
    const Ox = ['', '呪われた', '呪いのとけない', '名前を言ってはいけない'][s.Oy] + (s.Oa ? t.ani[s.Oa - 1] : t.O) + (s.On > 1 ? kazu(s.On) + (s.Oa ? (s.Oa > 1 ? '頭' : '匹') : t.u) : '');
    const v = (V[s.V] || t.v[0]).replace('{x}', s.Vn > 1 ? kazu(s.Vn) + '回' : '').split('{O}');
    const out = []; if (s.Vy) out.push(['V', ['', '言い伝えのとおり、', '百年に一度の夜に、', '予言の書にあるとおり、'][s.Vy]]);
    out.push(['S', Sx], ['', 'が、'], ['V', v[0]], ['O', Ox], ['V', v[1]], ['', 'らしい。']); return out.filter(p => p[1]);
  }
  const text = s => parts(s).map(p => p[1]).join('');
  /* 町が信じたら、どう変わるか。[看板の字, 説明] を3つまで */
  function machi(s) {
    const t = TANE[s.t], o = s.Oa ? t.ani[s.Oa - 1] : t.O, S = s.Sl ? ERAI[s.Sl].replace('どこかの国の', '') : t.S, L = [];
    const last = s.V.slice(-1);
    if (s.V === 'LLL') L.push([o + '\nご成婚', `商店街が「${o}、結婚おめでとう」のセールを始めた。`]);
    else if (last === 'L') L.push(['恋みくじ', `神社の恋みくじに「${o}はやめておけ」が入った。`]);
    if (last === 'C') L.push(['検問中', `駅前に検問ができた。全員、${o}を持っていないか調べられる。`]);
    if (s.Oa) L.push([o + '\n注意', ['', `池に「${o}に注意」の柵が立った。`, `${o}まんじゅうが売り切れた。`, `小学校が、${o}で休みになった。`][s.Oa]]);
    if (s.Sa) L.push([SANI[s.Sa - 1] + '\n歓迎', `${t.S}が、病院で「人間です」の証明書をもらった。`]);
    if (s.Sl) L.push([S + '\n来町', s.Sl === 4 ? '町の神社が、急に掃除された。' : `${S}がうちの町に来たことになり、記念の石ができた。`]);
    if (s.On >= 100) L.push([o + '\n禁止', `${o}の持ちこみが、ひとり1${s.Oa ? '匹' : t.u}までになった。`]);
    else if (s.On > 1 && !s.Oa) L.push([o + '\n品切れ', `みんなが買いに走って、${o}が品切れになった。`]);
    if (s.Sn > 1) L.push([S + '会', `「${S}友の会」ができた。会員は、まだ0人。`]);
    if (s.Oy) L.push(['おはらい\n1000円', `${o}のおはらいが、1回1000円で始まった。`]);
    if (s.Sy) L.push(['長寿の\n水', `${S}の長生きのひけつ、という水道水が売られはじめた。`]);
    if (s.Vy) L.push(['予言者\nの家', 'トメばあちゃんの家に、行列ができた。']);
    if (s.Vn > 1) L.push([kazu(s.Vn) + '回\n記念', `役場が、${kazu(s.Vn)}回目を記念日にした。`]);
    if (!L.length) L.push([o, `だれも、とくに気にしなかった。`]);
    return L.slice(0, 3);
  }
  const mori = s => s.V.length * 2 + Math.round(Math.log10(s.Sn * s.On * s.Vn)) * 2 + s.Oa * 3 + s.Sa * 4 + s.Sl * 2 + (s.Sy + s.Oy + s.Vy) * 2;
  root.UWA = {TANE, NIN, start, tell, parts, text, machi, mori}; if (typeof module !== 'undefined') module.exports = root.UWA;
})(typeof window !== 'undefined' ? window : globalThis);
