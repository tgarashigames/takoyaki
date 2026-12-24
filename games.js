/* とうがらしGAMES のゲーム登録簿。トップページ（index.html）はこの一覧からゲームを並べる。
   新しいゲームを本番に出すときは、ここに1つ足して live:true にする。live:false は試し版のトップでだけ「準備中」として出る。
   置き場所は https://tgarashigames.com/<id>/ （記録部品 lib/tg-record.js の既定と同じ）。
   kind:'collection' はゲーム集。items にその中のゲームを並べる。ひみつのゲームは載せない。
   added は本番に出した日。ミニゲームは新しい順に並ぶ。
   icon はトップのカードに出す正方形のアイコン（img/icon-<id>.webp、400x400）。ゲームの見た目に合わせた背景・タイトル文字・絵を入れる。
   新しいゲームをトップに載せるときは、アイコンも作って icon を入れる（無いときは mark の1文字が出る）。
   short はトップの台紙に出る短い説明（10文字くらいまで）。big はトップの映像に重ねる題字（行ごとに分ける）、lead は映像の下の短い説明（なければ hook）。clip:true は img/play/<id>.mp4 と .webp（遊んでいる映像）があるゲームで、トップのいちばん上に出せる。
   ゲーム集の items も、トップでは1本ずつほかのゲームと同じ大きさで並ぶ（ゲーム集のページを通らずに遊べる）。
   いちばん下の TG_POPULAR は遊ばれている順。先頭がトップのいちばん上に出て、2位からが「よく遊ばれてる」に並ぶ。自動では変わらないので、アクセス解析の game_start を見て書き換える。 */
window.TG_GAMES = [
 {id:'matsuri', kind:'collection', title:'祭りばやし', url:'matsuri/', live:true, added:'2026-12-15',
  thumb:'img/thumb-matsuri.webp',
  hook:'遊ぶほどにぎやかになる夜祭りのミニゲーム集。屋台で遊ぶと提灯がともり、花火があがり、神輿がやってきます。',
  items:[
   {id:'takoyaki', big:['たこ焼き','屋台'], title:'たこ焼き屋台', url:'takoyaki/', added:'2026-12-15', icon:'img/icon-takoyaki.webp', short:'60秒で焼く', clip:true,
    hook:'60秒でどれだけ売れるか勝負。焼いて、返して、焦がす前に舟へ。', color:'#d9381e'},
   {id:'kingyo', big:['金魚','すくい'], title:'金魚すくい', url:'kingyo/', added:'2026-12-15', icon:'img/icon-kingyo.webp', short:'45秒ですくう', clip:true,
    hook:'お題に合う金魚だけをすくう45秒。ポイはすぐ破れる。', color:'#2f6fd0'},
   {id:'shateki', big:['射的'], title:'射的', url:'shateki/', added:'2026-12-15', icon:'img/icon-shateki.webp', short:'覚えて撃つ', clip:true,
    hook:'光った順番を覚えて、コルクで撃ち落とす。', color:'#2f8a5a'},
   {id:'smartball', title:'スマートボール', url:'smartball/', added:'2026-12-15', icon:'img/icon-smartball.webp', short:'はじいて3つ',
    hook:'玉をはじいて穴へ。光った穴が3つ並べば大当たり。', color:'#2f5f8a'}]},

 {id:'yuenchi', kind:'collection', title:'ゆうやけ遊園地', pack:'お絵かきゲームの詰め合わせ', url:'yuenchi/', live:true, added:'2026-12-18',
  thumb:'img/thumb-yuenchi.webp',
  hook:'描いたものが動き出す、お絵かきアクションのミニゲーム集。描いたレールをコースターが走り、描いた線に人が並ぶ。',
  items:[
   {id:'saikoubi', big:['最後尾は','こちら'], title:'最後尾はこちら', url:'saikoubi/', added:'2026-12-24', icon:'img/icon-saikoubi.webp', short:'行列を描く', power:'行列を描く', clip:true,
    hook:'札を引っぱると、行列がのびる。すきまなく折りたたんで、何人並ばせられる？', color:'#6a3fb5'},
   {id:'coaster', big:['つぎたし','コースター'], title:'つぎたしコースター', url:'coaster/', added:'2026-12-18', icon:'img/icon-coaster.webp', short:'指でレール', power:'レールを描く', clip:true,
    hook:'走るコースターの先に、指でレールを描き足す。止めたら落ちる。', color:'#ef3b2d'}]},

 {id:'kanransha', big:['#園長','サボってる'], title:'#園長サボってる', url:'kanransha/', live:true, added:'2026-12-18', mark:'園', color:'#7b4fa8', icon:'img/icon-kanransha.webp', short:'毎日さがす', clip:true,
  hook:'観覧車1周のあいだに、サボっている園長を探して撮る。場所は毎日変わる。',
  tags:['さがす','写真']},

 {id:'dogeza', big:['土下座','メテオ'], lead:'長押しで打ち上げて、土下座で落とす。ギリギリほど許される。', title:'土下座メテオ', url:'dogeza/', live:true, added:'2026-12-16', mark:'土', color:'#e0a21b', icon:'img/icon-dogeza.webp', short:'長押しで謝る', clip:true,
  hook:'長押しで会社員を空へ打ち上げ、土下座の姿勢で隕石のように落とす。地面に当たる瞬間にもう一度押して、ギリギリで許してもらう。',
  tags:['長押し','タイミング']},

 {id:'batsu', big:['閉じろ！','ニセ広告'], title:'閉じろ！ニセ広告', url:'batsu/', live:true, added:'2026-12-16', mark:'×', color:'#3a86c8', icon:'img/icon-batsu.webp', short:'×を押すだけ', clip:true,
  hook:'×で広告を閉じつづける。広告そのものを押すと増えて、画面が埋まったら終わり。',
  tags:['タップ','反射']},

 {id:'chartsurf', big:['チャート','サーフィン'], lead:'株価の波に乗って30秒。谷で買って、山で売る。', title:'チャートサーフィン', url:'chartsurf/', live:true, added:'2026-12-21', mark:'株', color:'#ff4d6d', icon:'img/icon-chartsurf.webp', short:'30秒で株', clip:true,
  hook:'株価のグラフに乗って走る30秒。最初に好きなだけ株を買って走り出し、谷で買い増して山で売る。10秒ごとの決算で配当、穴に落ちたら持ち株は紙くず。',
  tags:['ジャンプ','売り買い']},

 /* 脱出ゲームのまとめ。items に1つ足すと、dasshutsu/ のページに扉が増え、トップの脱出ゲームの欄にも出る。
    img/play/<id>.webp（480x542、題字なしの場面の絵）が要る。facts は遊ぶ前に知りたいこと（長さなど）を短く2つまで */
 {id:'dasshutsu', kind:'collection', title:'真夜中の非常口', url:'dasshutsu/', live:true, added:'2026-12-24',
  thumb:'img/og/dasshutsu.jpg',
  hook:'扉の向こうは、ぜんぶ別の場所。じっくり解く、3Dの脱出ゲーム集。',
  items:[
   {id:'kage', big:['影だけの','美術館'], lead:'閉館後の美術館。影をつないで、扉を開ける。', title:'影だけの美術館', url:'kage/', added:'2026-12-24', mark:'影', color:'#4a4f9c', icon:'img/icon-kage.webp', short:'影の3D脱出', facts:['静かに怖い、全5室','つづきから遊べる'],
    hook:'閉館後の美術館に、影だけが残っている。物に触れて動かし、影をつないで扉を開ける。静かに怖い、全5室の3D脱出ゲーム。',
    tags:['謎解き','3D']},
   {id:'jinja', big:['神社からの','脱出'], lead:'狐がすねて、木戸を閉めた。夜祭りの境内から抜け出す。', title:'神社からの脱出', url:'jinja/', added:'2026-12-17', mark:'社', color:'#c8321e', icon:'img/icon-jinja.webp', short:'3Dで脱出', facts:['20分くらい','早さのランキングあり'],
    hook:'祭りばやしの夜、誰もいない神社に閉じ込められた。立体の境内を歩いて屋台の景品を集め、伏線をたどって木戸を開ける。',
    tags:['謎解き','3D']}]},

 /* ここから下は作っているところ。本番に出すときに live:true と added を入れる */
 {id:'kaigihe', title:'会議中の屁', url:'kaigihe/', live:false, mark:'屁', color:'#7a5bc4',
  hook:'物音にまぎれて、こっそり放つ。溜めすぎると自爆。会議の最後に上司がマッチを擦る。',
  tags:['長押し','チキンレース']},
 {id:'mottotabena', title:'ばあちゃんの「もっと食べな」', url:'mottotabena/', live:false, mark:'米', color:'#5f9a3c',
  hook:'連打で茶碗に米を盛る。米は雲をつきぬけて月まで届く。',
  tags:['連打']}
];

/* よく遊ばれている3本。いまは、ランキングに載っている記録の多い順（12月23日に数えた） */
window.TG_POPULAR = {ids:['coaster','takoyaki','kingyo','smartball'], note:'ランキングの記録が多い順'};
