/* とうがらしGAMES のゲーム登録簿。トップページ（index.html）はこの一覧からゲームを並べる。
   新しいゲームを本番に出すときは、ここに1つ足して live:true にする。live:false は試し版のトップでだけ「準備中」として出る。
   置き場所は https://tgarashigames.com/<id>/ （記録部品 lib/tg-record.js の既定と同じ）。
   kind:'collection' はゲーム集。items にその中のゲームを並べる。ひみつのゲームは載せない。
   added は本番に出した日。ミニゲームは新しい順に並ぶ。
   icon はトップのカードに出す正方形のアイコン（img/icon-<id>.webp、400x400）。ゲームの見た目に合わせた背景・タイトル文字・絵を入れる。
   新しいゲームをトップに載せるときは、アイコンも作って icon を入れる（無いときは mark の1文字が出る）。
   unlock:'hoshi' はひみつのゲーム。祭りばやしのひみつの屋台「星むすび」をクリアした端末（または前にそのゲームを遊んだ端末）のトップにだけ出る。 */
window.TG_GAMES = [
 {id:'matsuri', kind:'collection', title:'祭りばやし', url:'matsuri/', live:true, added:'2026-12-15',
  thumb:'img/thumb-matsuri.webp',
  hook:'遊ぶほどにぎやかになる夜祭りのミニゲーム集。屋台で遊ぶと提灯がともり、花火があがり、神輿がやってきます。',
  items:[
   {title:'たこ焼き屋台', url:'takoyaki/', color:'#d9381e'},
   {title:'金魚すくい', url:'kingyo/', color:'#2f6fd0'},
   {title:'射的', url:'shateki/', color:'#2f8a5a'},
   {title:'スマートボール', url:'smartball/', color:'#2f5f8a'}]},

 {id:'yuenchi', kind:'collection', title:'ゆうやけ遊園地', url:'yuenchi/', live:true, added:'2026-12-18',
  thumb:'img/thumb-yuenchi.webp',
  hook:'夕やけの遊園地のミニゲーム集。まずは、レールを描き足してジェットコースターを走らせる「つぎたしコースター」から。',
  items:[
   {title:'つぎたしコースター', url:'coaster/', color:'#ef3b2d'},
   {title:'#園長サボってる', url:'kanransha/', color:'#7b4fa8'}]},

 {id:'dogeza', title:'土下座メテオ', url:'dogeza/', live:true, added:'2026-12-16', mark:'土', color:'#e0a21b', icon:'img/icon-dogeza.webp',
  hook:'長押しで会社員を空へ打ち上げ、土下座の姿勢で隕石のように落とす。地面に当たる瞬間にもう一度押して、ギリギリで許してもらう。',
  tags:['長押し','タイミング']},

 {id:'batsu', title:'閉じろ！ニセ広告', url:'batsu/', live:true, added:'2026-12-16', mark:'×', color:'#3a86c8', icon:'img/icon-batsu.webp',
  hook:'×で広告を閉じつづける。広告そのものを押すと増えて、画面が埋まったら終わり。',
  tags:['タップ','反射']},

 {id:'chartsurf', title:'チャートサーフィン', url:'chartsurf/', live:true, added:'2026-12-21', mark:'株', color:'#ff4d6d', icon:'img/icon-chartsurf.webp',
  hook:'株価のグラフに乗って走る30秒。最初に好きなだけ株を買って走り出し、谷で買い増して山で売る。10秒ごとの決算で配当、穴に落ちたら持ち株は紙くず。',
  tags:['ジャンプ','売り買い']},

 {id:'jinja', title:'神社からの脱出', url:'jinja/', live:true, added:'2026-12-17', unlock:'hoshi', mark:'社', color:'#c8321e', icon:'img/icon-jinja.webp',
  hook:'祭りばやしの夜、誰もいない神社に閉じ込められた。立体の境内を歩いて屋台の景品を集め、伏線をたどって木戸を開ける。',
  tags:['謎解き','3D']},

 /* ここから下は作っているところ。本番に出すときに live:true と added を入れる */
 {id:'kaigihe', title:'会議中の屁', url:'kaigihe/', live:false, mark:'屁', color:'#7a5bc4',
  hook:'物音にまぎれて、こっそり放つ。溜めすぎると自爆。会議の最後に上司がマッチを擦る。',
  tags:['長押し','チキンレース']},
 {id:'mottotabena', title:'ばあちゃんの「もっと食べな」', url:'mottotabena/', live:false, mark:'米', color:'#5f9a3c',
  hook:'連打で茶碗に米を盛る。米は雲をつきぬけて月まで届く。',
  tags:['連打']}
];
