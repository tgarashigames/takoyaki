/* とうがらしGAMES のゲーム登録簿。トップページ（index.html）はこの一覧からゲームを並べる。
   新しいゲームを本番に出すときは、ここに1つ足して live:true にする。live:false は試し版のトップでだけ「準備中」として出る。
   置き場所は https://tgarashigames.com/<id>/ （記録部品 lib/tg-record.js の既定と同じ）。
   kind:'collection' はゲーム集。items にその中のゲームを並べる。ひみつのゲームは載せない。
   pack はゲーム集の中身をひとことで言う札（トップのゲーム集の絵に出る）。items の power は、そのゲームで使う頭（力）。pack の下にゲーム名とならべて出す。
   added は本番に出した日。ミニゲームは新しい順に並ぶ。
   icon はトップのカードに出す正方形のアイコン（img/icon-<id>.webp、400x400）。ゲームの見た目に合わせた背景・タイトル文字・絵を入れる。
   新しいゲームをトップに載せるときは、アイコンも作って icon を入れる（無いときは mark の1文字が出る）。
   題名と説明の韓国語・英語は lib/games-lang.js。ゲームを足したら、そこにも足す（無いと日本語のまま出る）。
   short はトップの台紙に出る短い説明（10文字くらいまで）。big はトップの映像に重ねる題字（行ごとに分ける）、lead は映像の下の短い説明（なければ hook）。clip:true は img/play/<id>.mp4 と .webp（遊んでいる映像）があるゲームで、トップのいちばん上に出せる。
   ゲーム集の items も、トップでは1本ずつほかのゲームと同じ大きさで並ぶ（ゲーム集のページを通らずに遊べる）。
   いちばん下の TG_POPULAR は「よく遊ばれてる」の最初の並び。先頭がトップのいちばん上に出て、2位からが欄に並ぶ。遊び始めた回数がたまると、トップが自動で回数の多い順に変える（index.html の「よく遊ばれてるの順」）。 */
window.TG_GAMES = [
 {id:'matsuri', kind:'collection', title:'祭りばやし', pack:'脳トレの詰め合わせ', url:'matsuri/', live:true, added:'2026-12-15',
  thumb:'img/thumb-matsuri.webp',
  hook:'段取り、切りかえ、記憶、先読み。屋台ごとに使う頭がちがう、夜祭りの脳トレ詰め合わせ。遊ぶほどお祭りがにぎやかになります。',
  items:[
   {id:'takoyaki', big:['たこ焼き','屋台'], title:'たこ焼き屋台', url:'takoyaki/', added:'2026-12-15', icon:'img/icon-takoyaki.webp', short:'段取りの脳トレ', power:'段取り', clip:true,
    hook:'12個の焼け具合を、同時に見張る60秒。焼いて、返して、焦がす前に舟へ。', color:'#d9381e'},
   {id:'kingyo', big:['金魚','すくい'], title:'金魚すくい', url:'kingyo/', added:'2026-12-15', icon:'img/icon-kingyo.webp', short:'切りかえの脳トレ', power:'切りかえ', clip:true,
    hook:'ころころ変わるお題に、頭を切りかえてすくう45秒。字の色にだまされるな。', color:'#2f6fd0'},
   {id:'shateki', big:['射的'], title:'射的', url:'shateki/', added:'2026-12-15', icon:'img/icon-shateki.webp', short:'記憶の脳トレ', power:'記憶', clip:true,
    lead:'花火が光った一瞬だけ、棚が見える。', hook:'停電した射的屋。当てると花火が上がり、光った一瞬だけ棚が見える。覚えて、暗やみで撃つ。', color:'#2f8a5a'},
   {id:'smartball', title:'スマートボール', url:'smartball/', added:'2026-12-15', icon:'img/icon-smartball.webp', short:'先読みの脳トレ', power:'先読み',
    hook:'転がる玉は、どの穴に落ちる？ 転がる前に読み切る60秒。', color:'#2f5f8a'}]},

 {id:'yuenchi', kind:'collection', title:'ゆうやけ遊園地', pack:'お絵かきゲームの詰め合わせ', url:'yuenchi/', live:true, added:'2026-12-18',
  thumb:'img/thumb-yuenchi.webp',
  hook:'描いたものが動き出す、お絵かきアクションのミニゲーム集。描いた形が風船になって飛び、描いたレールをコースターが走り、描いた線に人が並ぶ。',
  items:[
   {id:'fusen', big:['らくがき','風船'], title:'らくがき風船', url:'fusen/', added:'2026-12-28', icon:'img/icon-fusen.webp', short:'描いて飛ばす', power:'風船を描く', clip:true,
    hook:'描いた形が、そのままふくらんで飛んでいく。息を吹いてカラスをよけ、どこまで上がれる？', color:'#2f9a86'},
   {id:'saikoubi', big:['最後尾は','こちら'], title:'最後尾はこちら', url:'saikoubi/', added:'2026-12-24', icon:'img/icon-saikoubi.webp', short:'行列を描く', power:'行列を描く', clip:true,
    hook:'札を引っぱると、行列がのびる。すきまなく折りたたんで、何人並ばせられる？', color:'#6a3fb5'},
   {id:'coaster', big:['つぎたし','コースター'], title:'つぎたしコースター', url:'coaster/', added:'2026-12-18', icon:'img/icon-coaster.webp', short:'指でレール', power:'レールを描く', clip:true,
    hook:'走るコースターの先に、指でレールを描き足す。遊園地を出て、海、雪山、宇宙まで。止めたら落ちる。', color:'#ef3b2d'}]},

 /* ふだんの暮らしで本当に起きる、ちいさな困りごとのゲーム集。items に1つ足すと、real/ のページにもトップにも出る。
    aru は real/ のページで貼り紙に出る「起きたこと」の一言（行ごとに分ける）。光景の中の置き場所は real/gl.js の OKI。top:true のゲーム集は、トップの並びでいちばん先に出す */
 {id:'real', kind:'collection', title:'リアル', pack:'あるあるの詰め合わせ', url:'real/', live:true, top:true, added:'2026-12-29',
  thumb:'img/og/real.jpg',
  hook:'手が入らないもう片方の袖、中でずれる布団カバー、書けないペン、噛んだファスナー、戻ってくるお札、靴の中の小石、こたつの奥のリモコン、消えたラップの端、顔に来る氷、落ちてくる袖。本当に起きる、ちいさな困りごとのゲーム集。',
  items:[
  {id:'katasode', big:['もう片方','の袖'], lead:'後ろ手で、コートの袖をさがす。', title:'もう片方の袖', url:'katasode/', added:'2027-01-01', mark:'袖', color:'#2f7a49', icon:'img/icon-katasode.webp', short:'後ろ手で袖をさがす', power:'後ろ手で袖をさがす', aru:['もう片方の袖に、','手が入らない。'], clip:true,
   hook:'コートの片方は着た。もう片方の袖が、見つからない。後ろ手でさぐって入り口を見つけ、垂れた袖の向きに合わせて手を押しこむ。急ぐと布がつまり、無理に回すと肩が痛み、引っかかったまま押すと左まで脱げる。何秒で着られる？',
   tags:['引っぱる','ギリギリ']},
  {id:'futon', big:['布団','カバー'], lead:'中でずれた布団の四すみを合わせて、バサッと振る。', title:'布団カバー', url:'futon/', added:'2027-01-01', mark:'布', color:'#4a6d94', icon:'img/icon-futon.webp', short:'四すみを合わせる', power:'四すみを合わせる', aru:['布団カバーの中で、','1か所ずれてる。'], clip:true,
   hook:'布団カバーの中で、布団がかたよっている。上から角をつまんで四すみに合わせ、最後にバサッと振る。急いで引くと隣の角が抜け、振りおろすのが早くても遅くても、開けたら1か所だけずれている。何秒でそろえられる？',
   tags:['引っぱる','ギリギリ']},
  {id:'pen', big:['書けない','ペン'], lead:'サインの途中で切れたインクを出して、書ききる。', title:'書けないペン', url:'pen/', added:'2027-01-01', mark:'筆', color:'#3f7779', icon:'img/icon-pen.webp', short:'インクを出す', power:'インクを出す', aru:['サインの途中で、','インクが切れた。'], clip:true,
   hook:'宅配のサインの途中で、インクが切れた。余白をぐるぐる書いてインクを出し、乾く前に名前を書ききる。同じ所ばかりこすると、紙がやぶれる。配達の人を、何秒待たせる？',
   tags:['ぐるぐる','ギリギリ']},
  {id:'zipper', big:['ファスナー、','噛んだ'], lead:'裏地を噛んだファスナーを外して、上まで閉める。', title:'ファスナー、噛んだ', url:'zipper/', added:'2027-01-01', mark:'噛', color:'#5d6b42', icon:'img/icon-zipper.webp', short:'裏地をはずす', power:'裏地をはずす', aru:['ファスナーが、','裏地を噛んだ。'], clip:true,
   hook:'上着のファスナーが、裏地を噛んで動かない。裏地を引いて、金具がまっすぐになったら少しずつ下げる。急いで閉めると、また噛む。何秒で閉められる？',
   tags:['引っぱる','ギリギリ']},
  {id:'koori', big:['飲み干す'], lead:'最後のひと口を、氷を落とさずに飲みきる。', title:'飲み干す', url:'koori/', added:'2026-12-30', mark:'氷', color:'#b8742a', icon:'img/icon-koori.webp', short:'最後のひと口', power:'グラスを傾ける', aru:['氷が、','全部顔に来た。'], clip:true,
   hook:'底に残った最後のひと口を、グラスを傾けて飲みきる。傾けすぎると、くっついていた氷がはがれて、全部顔に来る。何秒で飲みきれる？',
   tags:['傾ける','ギリギリ']},
  {id:'osatsu', big:['お札が','戻ってくる'], lead:'くたびれたお札を、自販機に入れきる。', title:'お札が戻ってくる', url:'osatsu/', added:'2026-12-29', mark:'札', color:'#7a5a4a', icon:'img/icon-osatsu.webp', short:'自販機と粘りくらべ', power:'お札を入れる', aru:['お札を、','受けとってくれない。'], clip:true,
   hook:'しわくちゃのお札を5枚、自販機にまっすぐ入れる。角が折れていても、ななめでも、ウィーンと戻ってくる。何秒で入れきれる？',
   tags:['スピード','ギリギリ']},
  {id:'koishi', big:['靴の中の','小石'], lead:'靴に入った小石を、脱がずにずらして歩く。', title:'靴の中の小石', url:'koishi/', added:'2026-12-29', mark:'石', color:'#3f6484', icon:'img/icon-koishi.webp', short:'脱がずに歩く', power:'脱がずに歩く', aru:['靴に、','小石が入った。'], clip:true,
    hook:'靴に小石が入った。脱がずに土踏まずへずらして、待ち合わせまでの30歩を急ぐ。はみ出すと、痛い。',
    tags:['傾ける','ギリギリ']},
  {id:'kotatsu', big:['こたつ'], lead:'こたつの中のリモコンを、足だけで取る。', title:'こたつ', url:'kotatsu/', added:'2026-12-25', mark:'足', color:'#b5451f', icon:'img/icon-kotatsu.webp', short:'足でリモコン', power:'足だけで取る', aru:['リモコンに、','足しか届かない。'], clip:true,
    hook:'赤い光のこたつの中で、座布団の上のリモコンを足だけでたぐり寄せる。欲ばって伸ばすと、足がつる。',
    tags:['たぐり寄せる','ギリギリ']},
  {id:'wrap', big:['ラップの端、','どこ'], lead:'消えたラップの端を、指でこすって探す。', title:'ラップの端、どこ', url:'wrap/', added:'2026-12-24', mark:'端', color:'#7d8ea3', icon:'img/icon-wrap.webp', short:'端をさがす', power:'端をさがす', aru:['ラップの端が、','消えた。'], clip:true,
    hook:'消えたラップの端を、指でこすって探す。見つけたら、裂けないようにゆっくりはがす。',
    tags:['さがす','こする']},
  {id:'sode', big:['袖が','落ちてくる'], lead:'手を洗う途中で落ちてくる袖を、あごで上げる。', title:'袖が落ちてくる', url:'sode/', added:'2026-12-30', mark:'袖', color:'#6d8a92', icon:'img/icon-sode.webp', short:'あごで袖を上げる', power:'あごで上げる', aru:['手を洗っていたら、','袖が落ちてきた。'], clip:true,
   hook:'泡だらけの手を洗っていると、袖が落ちてくる。さわれないので、あごとひじで上げ直す。手を上げると、水が袖へ流れてくる。',
   tags:['こする','ギリギリ']}]},

 {id:'hitobashi', big:['この橋は','人でできています'], lead:'床板のかわりに寝ている人の上を、そっと渡る。', title:'この橋は人でできています', url:'hitobashi/', live:true, added:'2027-01-03', mark:'橋', color:'#1f5a3c', icon:'img/icon-hitobashi.webp', short:'人の上を、そっと渡る', clip:true,
  hook:'谷にかかった吊り橋。床板のかわりに、人が並んで寝ている。足の影が足あとに重なったら、タップで乗る。ずれると苦情が来て、3件で自分が橋になる。だんだん速くなる。全員しゃべる。',
  tags:['タイミング','3D']},

 {id:'tissue', big:['ティッシュは','1人ずつ','お取りください'], lead:'ティッシュの箱から、人を1人ずつ引き出す。', title:'ティッシュは1人ずつお取りください', url:'tissue/', live:true, added:'2027-01-03', mark:'紙', color:'#0c5a47', icon:'img/icon-tissue.webp', short:'人を1人ずつ引き出す', clip:true,
  hook:'ティッシュの箱に、人が10人入っている。上へ引っぱって、次の人の顔がわくに入ったら、はなす。きれいに取れると、証明写真が撮れる。正確で速いほど高得点。全員しゃべる。',
  tags:['タイミング','引っぱる']},

 {id:'kata', big:['電球を替えるので、','肩をお借りします'], lead:'肩車で1人ずつ積んで、切れた電球に手をのばす。', title:'電球を替えるので、肩をお借りします', url:'kata/', live:true, added:'2027-01-03', mark:'肩', color:'#3a2415', icon:'img/icon-kata.webp', short:'肩車で1人ずつ積む', clip:true,
  hook:'切れた電球を替えるために、肩車で1人ずつ積む。頭が赤いひもの真下に来たら、タップで乗せる。乗るたびに、天井が遠くなる。くずれたときの高さが記録。全員しゃべる。',
  tags:['タイミング','積む']},

 {id:'hijouguchi', big:['非常口の人、','足が下がっています'], lead:'点検が来る直前に、非常口の人の足を、元の角度へ戻す。', title:'非常口の人、足が下がっています', url:'hijouguchi/', live:true, added:'2027-01-02', mark:'非', color:'#00804a', icon:'img/icon-hijouguchi.webp', short:'足を元の角度へ', clip:true,
  hook:'非常口の看板の中の人は、勤務中。点検の人が明かりを向ける直前に、下がってきた足と手を引き上げて、指をはなす。全員しゃべる。',
  tags:['タイミング','引っぱる']},

 {id:'ukanaide', big:['会議中は','浮かないで','ください'], lead:'浮いていく社員12人を、天井につく直前に座らせる。', title:'会議中は浮かないでください', url:'ukanaide/', live:true, added:'2027-01-02', mark:'浮', color:'#b3160f', icon:'img/icon-ukanaide.webp', short:'天井の直前で座らせる', clip:true,
  hook:'会議中に、社員12人が次々と浮く。天井につく直前にタップして、座らせる。ぎりぎりほど点が高い。下の階で止めそこねると、上の階の床から頭が出る。全員しゃべる。',
  tags:['タイミング','ギリギリ']},

 {id:'jidoudoor', big:['自動ドアは','自動です'], lead:'客の鼻がガラスにつく直前に、手で開ける。自動なので。', title:'自動ドアは自動です', url:'jidoudoor/', live:true, added:'2027-01-02', mark:'自', color:'#0b5c3e', icon:'img/icon-jidoudoor.webp', short:'鼻先で、手で開ける', clip:true,
  hook:'自動ドアの中の人になって、客の鼻がガラスにつく直前に、手で開ける。6人の鼻先まで、平均何センチ？ 客も中の人も、全員しゃべる。',
  tags:['タイミング','ギリギリ']},

 {id:'tsumete', big:['もう一歩ずつ、','お詰めください'], lead:'50人の列を後ろから押して、45秒で何センチまで詰められるか。', title:'もう一歩ずつ、お詰めください', url:'tsumete/', live:true, added:'2027-01-01', mark:'詰', color:'#1f3a30', icon:'img/icon-tsumete.webp', short:'50人の列を押す', clip:true,
  hook:'50人の列を、後ろから押す。長押しで詰めて、はなすとみんなが息をする。45秒で何センチまで短くできるか。並んでいる人は、全員しゃべる。',
  tags:['長押し','ギリギリ']},

 {id:'janken', big:['連戦','じゃんけん'], lead:'5戦つづけて、じゃんけん。負けた人は、カードを1枚出せる。', title:'連戦じゃんけん', url:'janken/', live:true, added:'2026-12-25', mark:'拳', color:'#d8433f', icon:'img/icon-janken.webp', short:'2人でも遊べる', clip:true,
  hook:'5戦つづけて、じゃんけん。15枚から3枚を選び、負けるたびに1枚出して逆転をねらう。コンピューター、友だち、知らない人と遊べる。',
  tags:['対戦','読みあい']},

 {id:'kanransha', big:['#園長','サボってる'], title:'#園長サボってる', url:'kanransha/', live:true, added:'2026-12-18', mark:'園', color:'#7b4fa8', icon:'img/icon-kanransha.webp', short:'現行犯で撮る', clip:true,
  hook:'観覧車から、サボる園長を現行犯で撮る。カメラに気づくと、働くフリをする。',
  tags:['さがす','タイミング']},

 {id:'dogeza', big:['土下座','メテオ'], lead:'長押しで打ち上げて、土下座で落とす。ギリギリほど許される。', title:'土下座メテオ', url:'dogeza/', live:true, added:'2026-12-16', mark:'土', color:'#e0a21b', icon:'img/icon-dogeza.webp', short:'長押しで謝る', clip:true,
  hook:'長押しで会社員を空へ打ち上げ、土下座の姿勢で隕石のように落とす。地面に当たる瞬間にもう一度押し、掘りながら追い土下座。10人に許されるまで、段位と衣装とお宝を集める。',
  tags:['長押し','タイミング']},

 {id:'batsu', big:['閉じろ！','ニセ広告'], title:'閉じろ！ニセ広告', url:'batsu/', live:true, added:'2026-12-16', mark:'×', color:'#3a86c8', icon:'img/icon-batsu.webp', short:'×を押すだけ', clip:true,
  hook:'おばけになったニセ広告の×を押して、閉じつづける。ほかを押すと増えて、埋もれたら終わり。',
  tags:['タップ','反射']},

 {id:'chartsurf', big:['チャート','サーフィン'], lead:'株価の波に乗って30秒。谷で買って、山で売る。', title:'チャートサーフィン', url:'chartsurf/', live:true, added:'2026-12-21', mark:'株', color:'#ff4d6d', icon:'img/icon-chartsurf.webp', short:'30秒で株', clip:true,
  hook:'株価のグラフに乗って走る30秒。ボタンは「ジャンプ」と「買う／売る」の2つだけ。谷で買って山で売る。穴に落ちたら持ち株は紙くず。',
  tags:['ジャンプ','売り買い']},

 /* 脱出ゲームのまとめ。items に1つ足すと、dasshutsu/ のページに扉が増え、トップの脱出ゲームの欄にも出る。
    img/play/<id>.webp（480x542、題字なしの場面の絵）が要る。facts は遊ぶ前に知りたいこと（長さなど）を短く2つまで */
 {id:'dasshutsu', kind:'collection', title:'真夜中の非常口', url:'dasshutsu/', live:true, added:'2026-12-24',
  thumb:'img/og/dasshutsu.jpg',
  hook:'扉の向こうは、ぜんぶ別の場所。じっくり解く、3Dの脱出ゲーム集。',
  items:[
   {id:'kura', big:['蔵からの','脱出'], lead:'大人の自分と、七つの自分。二つの時間を行き来して、蔵を出る。', title:'蔵からの脱出', url:'kura/', added:'2027-01-03', mark:'蔵', color:'#a8642c', icon:'img/icon-kura.webp', short:'昔と今の3D脱出', facts:['昔を変えると、今が変わる','つづきから遊べる'],
    hook:'閉じこめられた蔵に、七つのときにも閉じこめられた。大人で手がかりを見つけ、子どもで動かすと、今の蔵が「昔からそうだった」ことになる。二つの時間を行き来する3D脱出ゲーム。',
    tags:['謎解き','3D']},
   {id:'bottle', big:['瓶の中の、','この部屋'], lead:'手の中の瓶に、この部屋と自分がそのまま入っている。', title:'瓶の中の、この部屋', url:'bottle/', added:'2026-12-25', mark:'瓶', color:'#2f6b5a', icon:'img/icon-bottle.webp', short:'瓶の3D脱出', facts:['家具も自分も、瓶の中','つづきから遊べる'],
    hook:'手の中の瓶に、この部屋と自分がそのまま入っている。瓶を傾ければ部屋も傾き、瓶に入れた物は巨大になって天井から落ちてくる。瓶と部屋を行き来して外へ出る、3D脱出ゲーム。',
    tags:['謎解き','3D']},
   {id:'kage', big:['影だけの','美術館'], lead:'閉館後の美術館。影をつないで、扉を開ける。', title:'影だけの美術館', url:'kage/', added:'2026-12-24', mark:'影', color:'#4a4f9c', icon:'img/icon-kage.webp', short:'影の3D脱出', facts:['静かに怖い、全5室','つづきから遊べる'],
    hook:'閉館後の美術館に、影だけが残っている。物に触れて動かし、影をつないで扉を開ける。静かに怖い、全5室の3D脱出ゲーム。',
    tags:['謎解き','3D']},
   {id:'jinja', big:['神社からの','脱出'], lead:'狐がすねて、木戸を閉めた。夜祭りの境内から抜け出す。', title:'神社からの脱出', url:'jinja/', added:'2026-12-17', mark:'社', color:'#c8321e', icon:'img/icon-jinja.webp', short:'3Dで脱出', facts:['20分くらい','早さのランキングあり'],
    hook:'祭りばやしの夜、誰もいない神社に閉じ込められた。「狐の窓」からのぞくと、窓の中だけに祭りの夜が見える。窓ごしに見えないものにさわって、木戸を開ける。',
    tags:['謎解き','3D']}]},

 /* ここから下は作っているところ。本番に出すときに live:true と added を入れる */
 {id:'kaigihe', title:'会議中の屁', url:'kaigihe/', live:false, mark:'屁', color:'#7a5bc4',
  hook:'物音にまぎれて、こっそり放つ。溜めすぎると自爆。会議の最後に上司がマッチを擦る。',
  tags:['長押し','チキンレース']},
 {id:'mottotabena', title:'ばあちゃんの「もっと食べな」', url:'mottotabena/', live:false, mark:'米', color:'#5f9a3c',
  hook:'連打で茶碗に米を盛る。米は雲をつきぬけて月まで届く。',
  tags:['連打']}
];

/* よく遊ばれてるの最初の並び。回数がたまるまでと、回数を読めないときに使う（ランキングに載っている記録の多い順。12月23日に数えた） */
window.TG_POPULAR = {ids:['coaster','takoyaki','kingyo','smartball'], note:'ランキングの記録が多い順'};
