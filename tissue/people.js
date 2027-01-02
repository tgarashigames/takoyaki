/* 最初の1枚はふつうのティッシュ（引き方はここで分かる）。次からふつうの10人。変なものは odd.js。name=名前。base=重さ sh=肩 hip=腰 ear=耳(髪)の引っかかり at=引っかかる所（あごから何m上か）。絵の寸法は src/pack.py が入れる */
(function(R){R.PEOPLE=[
{id:'tissue',name:'ティッシュ',base:5,sh:0,hip:0,ear:0,at:.1},
{id:'kacho',name:'課長',base:10,sh:22,hip:12,ear:20,at:.11},
{id:'ol',name:'会社員',base:8,sh:16,hip:14,ear:18,at:.11},
{id:'gakusei',name:'学生',base:10,sh:28,hip:10,ear:20,at:.11},
{id:'furo',name:'風呂あがりの人',base:12,sh:20,hip:16,ear:22,at:.1},
{id:'sagyo',name:'作業員',base:15,sh:30,hip:18,ear:24,at:.11},
{id:'obasan',name:'奥さん',base:13,sh:22,hip:22,ear:27,at:.16},
{id:'pony',name:'友だちがまだ中にいる人',base:7,sh:14,hip:12,ear:16,at:.1},
{id:'ojii',name:'勤続40年の人',base:9,sh:18,hip:10,ear:3,at:.1},
{id:'dress',name:'二次会に行かない人',base:10,sh:14,hip:18,ear:24,at:.12},
{id:'afro',name:'髪がつかえた人',base:10,sh:20,hip:12,ear:36,at:.15}]})(typeof window!=='undefined'?window:module.exports);
