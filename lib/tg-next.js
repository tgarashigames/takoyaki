/* =====================================================================
   とうがらしGAMES 共通の「次はこれ」  tg-next.js
   遊び終わった画面に、次のゲームの札を1枚だけ出す。lib/tg-record.js が自動で読みこむので、ゲーム側は何もしなくてよい。

   ・行き先は、同じゲーム群（GROUPS）の別のゲーム。並びの順に、この端末でまだ遊んでいない最初の1本
   ・リアルシリーズ（REAL）と不条理シリーズ（FUJOURI）は、それぞれで1つの群。同じシリーズを先にすすめる（2027-01-03 とみつかさんが決定）
   ・同じ群をぜんぶ遊んでいたら、ほかの群のまだ遊んでいないゲーム（RING の順）。どのゲームも遊んでいたら、同じ群のすぐ次
   ・UCHIWA（祭りばやし、ゆうやけ遊園地、園長、土下座、ニセ広告、チャートサーフィン）は漫画寄りの絵で、ほかのゲームと雰囲気がちがう。UCHIWA の中は中だけ、外は外だけですすめ合う
   ・出す場所は PLACE。ゲームの結果画面の要素の id などを変えたら、ここも直す
   ・押されたら、アクセス解析に next_game {game_id, to} を送る

   お布施の札: OFUSE に note の記事の住所を入れると、「次はこれ」の下に、お賽銭箱の札がどのゲームにも出る。どちらも空のあいだは何も出ない。
   ・住所が2つあれば、押すと金額を選ぶ小窓が出る。1つだけなら、押すとその記事がそのまま開く
   ・縦に余裕がないゲーム（slim と float、下の MINI）では、「次はこれ」の右に小さく並べる
   ・札が押されたら ofuse {game_id}、金額が選ばれたら ofuse_go {game_id, yen} をアクセス解析に送る

   新しいゲームを出すとき: RING の好きな所に1行、GROUPS の同じ仲間の所に id、PLACE に1行足す（アイコン img/icon-<id>.webp がいる）。
   リアルか不条理の新作なら、群は REAL か FUJOURI に id を1つ書くだけでよい。並びの前のほうが先に出る
   ===================================================================== */
(function (root) {
  'use strict';
  const TG = root.TG, ME = document.currentScript;
  if (!TG || TG.next) return;
  let base = '../'; try { base = new URL('../', ME.src).href; } catch (e) {}

  /* お布施の記事（note）。[金額, 住所]。ここだけ書きかえる。住所が空の金額は出ない */
  const OFUSE = [
    [100, 'https://note.com/tgarashigames/n/nac130621afc1'],
    [500, 'https://note.com/tgarashigames/n/n0dce26b611d1']
  ].filter(o => o[1]);
  /* 小窓の文。[題, 添える文, 金額の書き方, 閉じる] */
  const PICK_T = [['いくら入れる？', 'ご利益は、どちらも同じです。', '円', 'やめておく'], ['얼마 넣을까요?', '복은 어느 쪽이든 똑같아요.', '엔', '다음에요'], ['How much?', 'The blessing is the same either way.', '¥', 'Not today']];
  const OFUSE_T = [['お布施', 'お気持ちで、作者が次を作れます'], ['시주함', '마음을 넣으면 다음 게임이 나와요'], ['Offering box', 'Small change helps make the next game']];
  const MINI = ['fusen', 'tsumete', 'jidoudoor', 'ukanaide', 'hijouguchi', 'kata', 'tissue', 'hitobashi'];   // slim と float のほかに、小さく並べるゲームの id

  /* [id, 題名 日・韓・英, ひとこと 日・韓・英]。ひみつのゲームは、すすめない */
  const RING = [
    ['wrap', 'ラップの端、どこ', '랩 끝, 어디?', 'Where’s the End of the Wrap?', '消えた端を、指でこすって探す。', '사라진 랩 끝을 손끝으로 찾기.', 'Rub the roll to find it.'],
    ['sode', '袖が落ちてくる', '소매가 자꾸 내려온다', 'My Sleeves Keep Sliding Down', 'ぬれた手で、袖をあごで上げる。', '젖은 손 대신 턱으로 소매 올리기.', 'Push them up with your chin.'],
    ['zipper', 'ファスナー、噛んだ', '지퍼가 씹혔다', 'My Zipper’s Stuck', '裏地をはずして、上まで閉める。', '씹힌 안감을 빼고 끝까지 잠그기.', 'Free the lining and zip up.'],
    ['pen', '書けないペン', '안 나오는 펜', 'The Pen Won’t Write', 'インクを出して、名前を書ききる。', '잉크를 살려 이름을 다 쓰기.', 'Wake the ink, finish the name.'],
    ['katasode', 'もう片方の袖', '나머지 한쪽 소매', 'The Other Sleeve', '後ろ手で、コートの袖をさがす。', '등 뒤로 코트 소매 찾기.', 'Find the sleeve behind your back.'],
    ['futon', '布団カバー', '이불 커버', 'Duvet Cover', '四すみを合わせて、バサッと振る。', '네 귀퉁이를 맞추고 탁 털기.', 'Match four corners and shake.'],
    ['kotatsu', 'こたつ', '코타츠', 'Kotatsu', '奥のリモコンを、足だけで取る。', '안쪽 리모컨을 발로만 꺼내기.', 'Get the remote, feet only.'],
    ['osatsu', 'お札が戻ってくる', '지폐가 자꾸 돌아온다', 'The Bill Comes Back', 'お札5枚を、自販機に入れきる。', '지폐 5장을 자판기에 다 넣기.', 'Feed five to a vending machine.'],
    ['koishi', '靴の中の小石', '신발 속 돌멩이', 'Pebble in My Shoe', '脱がずに、待ち合わせまで歩く。', '벗지 않고 약속 장소까지 걷기.', 'Walk there without taking it off.'],
    ['koori', '飲み干す', '원샷', 'Bottoms Up', '最後のひと口を、飲みきる。', '마지막 한 모금까지 다 마시기.', 'Get that last sip.'],
    ['dogeza', '土下座メテオ', '도게자 메테오', 'Dogeza Meteor', '空から落ちて、全力で謝る。', '하늘에서 떨어지며 온 힘으로 사과하기.', 'Fall from the sky to apologize.'],
    ['batsu', '閉じろ！ニセ広告', '닫아라! 가짜 광고', 'Close Fake Ads!', '×を押して、閉じつづける。', '×를 눌러 계속 닫기.', 'Keep hitting the ×.'],
    ['fusen', 'らくがき風船', '낙서 풍선', 'Doodle Balloon', '描いた形が、風船になって飛ぶ。', '그린 모양이 풍선이 되어 난다.', 'Your doodle floats away.'],
    ['chartsurf', 'チャートサーフィン', '차트 서핑', 'Chart Surfing', '株価の波に乗って、30秒でもうける。', '주가의 파도를 타고 30초 동안 벌기.', 'Ride a stock chart for 30 seconds.'],
    ['coaster', 'つぎたしコースター', '이어 붙이는 코스터', 'Add-On Coaster', '走る先に、指でレールを描く。', '달리는 앞에 손가락으로 레일 그리기.', 'Draw the rails as it runs.'],
    ['takoyaki', 'たこ焼き屋台', '타코야키 포장마차', 'Takoyaki Stand', '12個を、焦がさず焼く60秒。', '12개를 태우지 않고 굽는 60초.', 'Grill twelve without burning any.'],
    ['hitobashi', 'この橋は人でできています', '이 다리는 사람으로 되어 있습니다', 'This Bridge Is Made of People', '影が足あとに重なったら、乗る。', '그림자가 발자국에 겹치면 밟기.', 'Step when shadow meets print.'],
    ['tissue', 'ティッシュは1人ずつお取りください', '티슈는 한 명씩 뽑아 주세요', 'Tissues: Please Take One Person at a Time', '箱から、人を1人ずつ引き出す。', '상자에서 사람을 한 명씩 뽑기.', 'Pull them out, one at a time.'],
    ['kata', '電球を替えるので、肩をお借りします', '전구를 갈아야 해서, 어깨 좀 빌리겠습니다', 'May I Borrow Your Shoulders?', '肩車で、1人ずつ積む。', '목말로 한 명씩 쌓기.', 'Stack them up to reach the bulb.'],
    ['hijouguchi', '非常口の人、足が下がっています', '비상구 사람, 다리가 내려왔습니다', 'Exit Sign Man, Your Leg Is Drooping', '点検の直前に、足を元の角度へ。', '점검 직전에 다리를 원래 각도로.', 'Put his leg back before the check.'],
    ['ukanaide', '会議中は浮かないでください', '회의 중에는 떠오르지 말아 주세요', 'Please Do Not Float During Meetings', '天井につく直前に、座らせる。', '천장에 닿기 직전에 앉히기.', 'Seat them before the ceiling.'],
    ['jidoudoor', '自動ドアは自動です', '자동문은 자동입니다', 'Automatic Doors Are Automatic', '鼻がつく直前に、手で開ける。', '코가 닿기 직전에, 손으로 연다.', 'Open it just before the nose.'],
    ['tsumete', 'もう一歩ずつ、お詰めください', '한 걸음씩만 더 붙어 주세요', 'One More Step Forward, Please', '50人の列を、後ろから押す。', '50명의 줄을 뒤에서 밀기.', 'Push a queue of 50 from behind.'],
    ['saikoubi', '最後尾はこちら', '줄 끝은 여기', 'End of the Line', '行列を、すきまなく折りたたむ。', '줄을 빈틈없이 접어 넣기.', 'Fold the line into the plaza.'],
    ['janken', '連戦じゃんけん', '연속 가위바위보', 'Rock Paper Streak', '負けたら、カードで逆転をねらう。', '지면 카드로 역전을 노리기.', 'Lose, then play a card to turn it.'],
    ['kingyo', '金魚すくい', '금붕어 건지기', 'Goldfish Scooping', 'お題に合う金魚だけ、すくう。', '문제에 맞는 금붕어만 건지기.', 'Scoop only the ones asked for.'],
    ['kanransha', '#園長サボってる', '#원장님농땡이중', '#BossIsSlacking', '観覧車から、サボる園長を撮る。', '관람차에서 땡땡이치는 원장님 찍기.', 'Catch the park boss on camera.'],
    ['shateki', '射的', '코르크 사격', 'Cork Shooting', '花火が光る一瞬で、棚を覚える。', '불꽃이 빛나는 순간 선반 외우기.', 'Learn the shelf by firework light.'],
    ['smartball', 'スマートボール', '스마트볼', 'Smart Ball', '玉がどの穴に落ちるか、読む。', '구슬이 떨어질 구멍 맞히기.', 'Guess where the ball will drop.'],
    ['kura', '蔵からの脱出', '곳간에서 탈출', 'Escape the Old Storehouse', '昔と今を行き来して、外へ。', '옛날과 지금을 오가며 탈출.', 'Move between then and now.'],
    ['bottle', '瓶の中の、この部屋', '병 속의 이 방', 'This Room, in a Bottle', '瓶を傾けると、部屋も傾く。', '병을 기울이면 방도 기운다.', 'Tilt the bottle, tilt the room.'],
    ['kage', '影だけの美術館', '그림자만 남은 미술관', 'The Museum of Shadows', '影をつないで、扉を開ける。', '그림자를 이어 문을 열기.', 'Join the shadows to open doors.'],
    ['jinja', '神社からの脱出', '여우 사당에서 탈출', 'Escape the Fox Shrine', '夜の神社から、抜け出す。', '밤의 사당에서 빠져나가기.', 'Find your way out at night.']
  ];
  const HEAD = ['次はこれ', '다음은 이거', 'Play this next'];

  /* ゲーム群。games.js のゲーム集と同じ分け方。ゲーム集に入っていないゲームは、まとめて1つの群にする。
     ひみつのゲームは行き先にならないが、ここに入れておくと、終わったあとに同じ群のゲームが出る */
  const REAL = ['wrap', 'sode', 'zipper', 'pen', 'futon', 'katasode', 'kotatsu', 'osatsu', 'koishi', 'koori'];   // リアルシリーズ
  const FUJOURI = ['hitobashi', 'tissue', 'kata', 'hijouguchi', 'ukanaide', 'jidoudoor', 'tsumete'];   // 不条理シリーズ
  /* 1つのゲームが2つの群に入っているときは、上の群を使う */
  const GROUPS = [
    REAL,
    FUJOURI,
    ['takoyaki', 'kingyo', 'shateki', 'smartball', 'hoshimusubi'],       // 祭りばやし
    ['fusen', 'coaster', 'saikoubi'],                                    // ゆうやけ遊園地
    ['kura', 'bottle', 'kage', 'jinja'],                                 // 真夜中の非常口
    [...FUJOURI, 'dogeza', 'batsu', 'chartsurf', 'janken', 'kanransha']  // ゲーム集に入っていないゲーム（ここを行き先の群に使うのは、不条理以外の5本）
  ];

  /* 漫画寄りの絵のゲーム。この中どうしでだけ、すすめ合う（2027-01-02 とみつかさんが決定） */
  const UCHIWA = ['takoyaki', 'kingyo', 'shateki', 'smartball', 'hoshimusubi', 'fusen', 'coaster', 'saikoubi', 'kanransha', 'dogeza', 'batsu', 'chartsurf'];

  /* 出す場所。[結果画面が出ているときだけある要素, 入れ方(in＝その中の最後 / after＝その後ろ), 縦に余裕がないとき 'slim']
     入れ方が float のゲームは、結果を canvas に描いている。空いている所に細い札をのせる（値は CSS。値を画面の大きさで変えるときは関数）
     wrap・kotatsu・osatsu・koishi・koori・sode・zipper・pen・futon・katasode・tsumete・jidoudoor・ukanaide・hijouguchi・kata・tissue・hitobashi・shateki は、ゲームの中から TG.ui.next を呼ぶ */
  /* ×の結果画面は、画面の大きさで新聞の丈が変わる（batsu/index.html の result と同じ計算）。「あと◯枚で」と「タップでもう一回」のあいだに置く */
  const batsuTop = () => { const k = Math.min(innerWidth / 400, innerHeight / 680), t = Math.max(62, 60 / k); return `top:${Math.round((t + Math.min(480, Math.max(360, innerHeight / k - t - 244)) + 96) * k - 23)}px`; };
  const STALL = ['#ov:not([hidden]) #card .big ~ .go:not(.ad)', 'after', 'slim'];
  const PLACE = {
    takoyaki: STALL, kingyo: STALL, smartball: STALL, hoshimusubi: STALL,
    fusen: ['#end:not([hidden])', 'in'],
    saikoubi: ['#pEnd:not([hidden])', 'in'],
    janken: ['#res:not([hidden]) > .row', 'after'],
    kanransha: ['#ans.on .stack', 'in'],
    kura: ['#end:not([hidden]) .row', 'after'],
    bottle: ['#end:not([hidden]) .row', 'after'],
    kage: ['#end5:not([hidden]) .row', 'after'],
    jinja: ['#ov:not([hidden]) #again ~ .nav', 'after'],
    nanikashita: ['#fin:not([hidden]) .acts', 'after'],
    batsu: ['#bar:not([hidden]) #cp:not([hidden])', 'float', batsuTop],
    dogeza: ['#r1:not([hidden])', 'float', 'left:10px;right:auto;top:62px;margin:0;max-width:186px', 'two'],
    chartsurf: ['#cp:not([hidden])', 'float', 'bottom:calc(15dvh + 20px)'],
    coaster: ['#bar:not([hidden])', 'in', 'slim paper']
  };

  const CSS = `.tg-next{display:flex!important;align-items:center;gap:12px;box-sizing:border-box;width:100%;max-width:330px;margin:10px auto 0;padding:8px 14px 8px 8px;font:inherit;font-size:13px;line-height:1.45;
 text-align:left;text-decoration:none;color:inherit;background:rgba(255,255,255,.14);border-radius:6px;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.tg-next img{flex:none;width:52px;height:52px;border-radius:4px}.tg-next span{flex:1;min-width:0}.tg-next small{display:block;font-size:11px;opacity:.75}.tg-next strong{display:block;font-size:15px;font-weight:600}
.tg-next::after{content:"";flex:none;width:8px;height:8px;border:solid currentColor;border-width:2px 2px 0 0;transform:rotate(45deg)}
.tg-next:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.tg-next.slim{max-width:none;padding:6px 12px 6px 6px}.tg-next.slim img{width:36px;height:36px}.tg-next.slim em{display:none}.tg-next.slim span{line-height:1.3}
.tg-next.paper{grid-column:1/-1;margin:0;color:#2a1630;background:#fff8ec;border:3px solid #2a1630;border-radius:14px;padding:3px 12px 3px 6px}
.tg-next.float{position:fixed;z-index:5;left:0;right:0;width:max-content;max-width:calc(100vw - 20px);margin:0 auto;gap:8px;padding:4px 12px 4px 4px;color:#1c1020;background:#fffdf2;border:3px solid #1c1020;border-radius:8px}
.tg-next.float img{width:30px;height:30px}.tg-next.float span{display:flex;align-items:baseline;gap:6px;white-space:nowrap}.tg-next.float strong{font-size:14px;overflow:hidden;text-overflow:ellipsis}.tg-next.float em{display:none}
.tg-next.two span{display:block;line-height:1.25}.tg-next.two strong{font-size:12px}
@media (max-width:355px){.tg-next.two{display:none!important}}
.tg-next em{font-style:normal}
.tg-next.tg-ofuse{margin-top:8px;padding:6px 14px 6px 12px}.tg-ofuse svg{flex:none;width:44px;height:40px}.tg-ofuse::after{content:none}.tg-ofuse em{font-size:12px}
.tg-pair{display:flex!important;align-items:stretch;gap:6px;box-sizing:border-box;width:100%;max-width:330px;margin:10px auto 0;pointer-events:auto}
.tg-pair>.tg-next{flex:1 1 0;min-width:0;width:auto;margin:0}.tg-pair>.tg-ofuse{flex:none;flex-direction:column;justify-content:center;gap:1px;padding:2px 8px}
.tg-pair .tg-ofuse svg{width:26px;height:24px}.tg-pair em{display:none}.tg-pair .tg-ofuse span{flex:none}.tg-pair .tg-ofuse strong{font-size:11px;line-height:1.2;white-space:nowrap}
.tg-pair.slim{max-width:none}.tg-pair.paper{grid-column:1/-1;margin:0}
.tg-pair.float{position:fixed;z-index:5;left:0;right:0;width:max-content;max-width:calc(100vw - 20px);margin:0 auto}.tg-pair.float>.tg-next{position:static;max-width:none}.tg-pair.float>.tg-next:first-child{flex:0 1 auto}
.tg-pair.two{flex-direction:column;align-items:flex-start;gap:5px}.tg-pair.two>.tg-next{flex:none!important;width:auto;max-width:100%}
dialog.tg-pick[open]{display:block;height:fit-content;position:fixed;inset:0;box-sizing:border-box;width:min(320px,calc(100vw - 32px));max-height:calc(100dvh - 24px);overflow:auto;margin:auto;padding:22px 18px 10px;border:3px solid #3a1c0c;border-radius:12px;background:#fff8ec;color:#2a1a10;font:inherit;font-family:"Hiragino Sans","Noto Sans JP",system-ui,sans-serif;text-align:center;line-height:1.5}
.tg-pick::backdrop{background:rgba(12,6,3,.66)}.tg-pick svg{display:block;width:76px;height:70px;margin:0 auto 6px}.tg-pick h2{all:unset;display:block;font-size:20px;font-weight:700;color:#2a1a10}.tg-pick p{all:unset;display:block;margin-top:2px;font-size:13px;color:#6b4a34}
.tg-pick div{display:flex;gap:12px;margin:16px 0 6px}.tg-pick a{flex:1;display:grid;place-items:center;min-height:72px;box-sizing:border-box;border-radius:8px;color:#fff;background:#b3271c;font-size:26px;font-weight:700;line-height:1;text-decoration:none;font-variant-numeric:tabular-nums;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.tg-pick a small{font-size:15px;margin:0 2px}
.tg-pick a:active{background:#8c1c13}.tg-pick button{all:unset;box-sizing:border-box;min-height:44px;padding:0 20px;font-size:14px;line-height:44px;color:#6b4a34;cursor:pointer}.tg-pick a:focus-visible,.tg-pick button:focus-visible{outline:3px solid #2a1a10;outline-offset:2px}
@media (max-width:355px){.tg-pair.two{display:none!important}}`;

  const at = () => TG.lang === 'ko' ? 1 : TG.lang === 'en' ? 2 : 0;
  /* 同じ群を先に、まだ遊んでいない最初の1本を選ぶ。記録部品を使わないゲームは、結果を見たときに印をつける */
  const SEEN = 'tg-next-seen';
  const seen = () => { try { return JSON.parse(localStorage.getItem(SEEN)) || []; } catch (e) { return []; } };
  const mark = id => { const s = seen(); if (!s.includes(id)) try { localStorage.setItem(SEEN, JSON.stringify(s.concat(id))); } catch (e) {} };
  function pick(id) {
    const after = (list, i) => list.slice(i + 1).concat(list.slice(0, Math.max(0, i)));   // 自分の次から、ひと回り
    const mine = GROUPS.find(g => g.includes(id)) || [];
    const same = after(mine, mine.indexOf(id)).map(x => RING.find(g => g[0] === x)).filter(Boolean);
    const rest = same.concat(after(RING, RING.findIndex(g => g[0] === id)).filter(g => !mine.includes(g[0]))).filter(g => UCHIWA.includes(id) === UCHIWA.includes(g[0]));
    const done = TG.summary().played.concat(seen());
    return rest.find(g => !done.includes(g[0])) || rest[0];
  }
  /* ゲームの「画面を押す」「スペースキー」に届かないようにする */
  const quiet = a => ['pointerdown', 'pointerup', 'mousedown', 'touchstart', 'touchend', 'keydown', 'keyup'].forEach(t => a.addEventListener(t, e => e.stopPropagation(), { passive: true }));
  const BOX = '<svg viewBox="0 0 48 44" aria-hidden="true"><path d="M5 14h38v24H5z" fill="#9c5a2b"/><path d="M2 9h44v7H2z" fill="#c67a3c"/><path d="M6 11h36v3H6z" fill="#3a1c0c"/><path d="M12 9v7M18 9v7M24 9v7M30 9v7M36 9v7" stroke="#c67a3c" stroke-width="2.4"/><path d="M5 38h38v4H5z" fill="#6d3a18"/><path d="M12 20h24v14H12z" fill="#f4e3c0"/><text x="24" y="31" font-size="11" font-weight="700" text-anchor="middle" fill="#3a1c0c" font-family="sans-serif">奉納</text></svg>';
  function ofuse(id) {
    const a = document.createElement('a'), t = OFUSE_T[at()];
    a.className = 'tg-next tg-ofuse'; a.href = OFUSE[0][1]; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', t.join('。'));
    a.innerHTML = `${BOX}<span><strong>${t[0]}</strong><em>${t[1]}</em></span>`;
    quiet(a);
    a.addEventListener('click', e => {
      e.stopPropagation(); send('ofuse', { game_id: id });
      if (OFUSE.length > 1 && typeof HTMLDialogElement === 'function') { e.preventDefault(); pickYen(id); } else send('ofuse_go', { game_id: id, yen: OFUSE[0][0] });
    });
    return a;
  }
  const send = (name, p) => { try { if (root.tgEvent) root.tgEvent(name, p); } catch (e) {} };
  /* 金額を選ぶ小窓。選ぶと記事が新しいタブで開き、小窓は閉じる。外側を押しても閉じる */
  function pickYen(id) {
    const t = PICK_T[at()], d = document.createElement('dialog');
    d.className = 'tg-pick'; d.setAttribute('aria-label', t[0]);
    d.innerHTML = `${BOX}<h2>${t[0]}</h2><p>${t[1]}</p><div>${OFUSE.map(([y, u]) => `<a href="${u}" target="_blank" rel="noopener" data-yen="${y}"><span>${t[2] === '¥' ? `<small>¥</small>${y}` : `${y}<small>${t[2]}</small>`}</span></a>`).join('')}</div><button type="button">${t[3]}</button>`;
    quiet(d);
    d.addEventListener('click', e => {
      e.stopPropagation(); const a = e.target.closest('a');
      if (a) send('ofuse_go', { game_id: id, yen: +a.dataset.yen });
      if (a || e.target === d || e.target.closest('button')) d.close();
    });
    d.addEventListener('close', () => d.remove());
    document.body.append(d); d.showModal();
  }
  /* 「次はこれ」の札 a に、お布施の札を足す。mini なら右に並べて1つの箱にする。→ 画面に入れる要素の一覧 */
  function withOfuse(id, a, mini) {
    if (!OFUSE.length) return [a];
    const o = ofuse(id), kinds = ['slim', 'paper', 'float', 'two'].filter(k => a.classList.contains(k));
    if (!mini) return [a, o];
    const d = document.createElement('div'); d.className = ['tg-pair', ...kinds].join(' ');
    o.classList.add(...kinds.filter(k => k !== 'two')); d.append(a, o);
    return [d];
  }
  function card(id) {
    if (!document.getElementById('tg-next-css')) { const s = document.createElement('style'); s.id = 'tg-next-css'; s.textContent = CSS; document.head.append(s); }
    mark(id);
    const g = pick(id), l = at(), a = document.createElement('a');
    a.className = 'tg-next'; a.href = base + g[0] + '/'; if (root.parent !== root) a.target = '_top';
    a.innerHTML = `<img src="${base}img/icon-${g[0]}.webp" alt="" width="52" height="52"><span><small>${HEAD[l]}</small><strong>${g[1 + l]}</strong><em>${g[4 + l]}</em></span>`;
    quiet(a);
    a.addEventListener('click', e => { e.stopPropagation(); try { if (root.tgEvent) root.tgEvent('next_game', { game_id: id, to: g[0] }); } catch (x) {} });
    return a;
  }

  /* ゲームの中から呼ぶとき（TG.ui.next） */
  TG.next = (id, into) => { if (!into) return null; into.querySelectorAll('.tg-next, .tg-pair').forEach(o => o.remove()); const a = card(id); into.append(...withOfuse(id, a, MINI.includes(id))); return a; };

  /* 結果画面が出たら、札を入れる */
  const id = location.pathname.split('/').filter(p => p && !p.includes('.')).pop(), P = PLACE[id];
  if (!P) return;
  let els = null;
  function look() {
    const all = document.querySelectorAll(P[0]), t = all[all.length - 1];
    if (!t) { if (els) { els.forEach(e => e.remove()); els = null; } return; }
    if (els && els[0].isConnected) return;
    if (els) els.forEach(e => e.remove());
    const a = card(id), float = P[1] === 'float';
    if (float) a.classList.add('float', ...(P[3] ? [P[3]] : [])); else if (P[2]) a.className += ' ' + P[2];
    els = withOfuse(id, a, float || !!P[2] || MINI.includes(id));
    if (float) { els[0].style.cssText = typeof P[2] === 'function' ? P[2]() : P[2]; document.body.append(...els); }
    else if (P[1] === 'in') t.append(...els); else t.after(...els);
  }
  new MutationObserver(look).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  if (typeof P[2] === 'function') addEventListener('resize', () => { if (els) els[0].style.cssText = P[2](); });
  look();
})(window);
