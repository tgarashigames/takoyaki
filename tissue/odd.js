/* 変なものと、レア演出の中身。出しかたは main.js の deck()。せりふは src/voice.py の L2
   ODD: 人ではないもの。name=名前 h=重さ
   ODD2: 人のほうの変なもの。id=もとの人の絵 v=声 q=絵の変えかた（flip 逆さ / small / big / long / twin） tint=色（gold / mono / plaster）
   EVENTS: 1回遊ぶごとに、まず段をえらぶ。[確率（段ぜんたい）, [中身…]] */
(function(R){
const o=(id,name,h=10)=>({id,name,obj:1,base:h,sh:h*.6,hip:0,ear:20,at:.12});
R.ODD=[o('mikan','みかん',13),o('tofu','豆腐',7),o('onigiri','おにぎり',9),o('tamago','ゆで卵',6),o('daikon','大根',13),o('chikuwa','ちくわ',6),o('yunomi','湯のみ',10),o('denkyu','電球',7),o('cone','三角コーン',12),o('kokeshi','こけし',9),o('pin','ボウリングのピン',13),o('toire','トイレットペーパー',6),o('ishi','石',18),o('saboten','サボテン',13),o('yuki','雪だるま',12),o('pan','食パン',6),o('tako','たこ焼き',8),o('bin','一升瓶',14),o('daruma','だるま',12),o('te','手',10),o('fuda','札',6)];
R.HAKO=o('hakoko','小さい箱',9);R.HAKO.v='hako';
const p=(id,v,name,x)=>Object.assign({id,v,name,base:10,sh:20,hip:12,ear:20,at:.11,odd:1},x);
R.ODD2=[p('gakusei','q_saka','逆さの人',{q:'flip',sh:8}),p('ojii','q_chibi','縮んだ人',{q:'small',base:6}),p('obasan','q_deka','標準サイズの人',{q:'big',base:15}),p('ushiro','q_ushiro','正面の人',{few:1}),p('pony','q_futago','2人で1人ぶんの人',{q:'twin',base:14}),p('furo','q_shiro','昭和40年の人',{tint:'mono'}),p('dress','q_kin','高いほうの人',{tint:'gold',base:14}),p('sagyo','q_sekko','石膏の人',{tint:'plaster',base:16}),p('afro','q_naga','伸びた人',{q:'long',base:8}),p('kacho','kacho2','2人目の課長',{again:1})];
R.EVENTS=[[.0001,['futsu','te','roll']],[.001,['uchu','kazoku','kin']],[.01,['kacho','kyojin','hako','kokoro','iwai']],[.25,['yoru','umi','mikans','kachos','near','pass','mikanrain','yuki']]];
})(typeof window!=='undefined'?window:module.exports);
