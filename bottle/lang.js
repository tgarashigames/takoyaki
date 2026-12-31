/* 瓶の中の、この部屋の韓国語と英語。日本語がもとの文 */
if (window.TGL) { const en1 = (n) => { const a = n % 100, b = n % 10; return n.toLocaleString('en-US') + (a > 10 && a < 14 ? 'th' : b === 1 ? 'st' : b === 2 ? 'nd' : b === 3 ? 'rd' : 'th'); };
const nth = (v) => en1(+String(v).replace(/\D/g, ''));
TGL.add({
  '脱出の絵': ['탈출 그림', 'Escape picture'],
  '読み込み中 {0}%': ['불러오는 중 {0}%', 'Loading {0}%'], '読み込み中': ['불러오는 중', 'Loading'], 'もう一度読み込む': ['다시 불러오기', 'Reload'],
  'つづきから': ['이어서 하기', 'Continue'], 'はじめる': ['시작하기', 'Start'], 'はじめから': ['처음부터', 'Start over'], '最初から': ['처음부터', 'Restart'],
  '戻る': ['돌아가기', 'Back'], 'ヒント': ['힌트', 'Hint'], '次のヒント': ['다음 힌트', 'Next hint'], 'もう一度遊ぶ': ['다시 하기', 'Play again'],
  'ほかの脱出ゲームを見る': ['다른 방탈출 게임 보기', 'More escape games'], '瓶の中の、': ['병 속의', 'This Room,'], 'この部屋': ['이 방', 'in a Bottle'],
  '部屋を左へ回す': ['방을 왼쪽으로 돌리기', 'Turn the room left'], '部屋を右へ回す': ['방을 오른쪽으로 돌리기', 'Turn the room right'],
  '片側の開いた船室と、手に持った瓶。瓶の中にも、同じ船室がある': ['한쪽이 트인 선실과 손에 든 병. 병 속에도 똑같은 선실이 있다', 'A cabin with one side open, and a bottle in your hand. The same cabin is inside the bottle'],
  '書かれていること': ['적혀 있는 글', 'What is written'],
  // 日記
  '部屋のものは、みんなレールの上にある。': ['방 안의 물건은 모두 레일 위에 있다.', 'Everything in this room sits on rails.'],
  '傾いた方へ行き、端で止まる。': ['기운 쪽으로 가서 끝에서 멈춘다.', 'It goes the way things tilt, and stops at the end.'],
  'わたしも、たぶん。': ['아마 나도.', 'So do I, probably.'],
  '栓を抜くと、頭の上で、栓の抜ける音がした。': ['마개를 뽑자, 머리 위에서 마개 뽑히는 소리가 났다.', 'I pulled the cork, and above my head I heard a cork being pulled.'],
  '夜、水が天井に届いた。': ['밤, 물이 천장에 닿았다.', 'At night the water reached the ceiling.'],
  '気がつくと、手のひらの上にいた。': ['정신을 차려 보니, 손바닥 위에 있었다.', 'When I came to, I was lying on a palm.'],
  '手相に、見覚えがある。': ['그 손금이 낯익다.', 'I know the lines on that hand.'],
  'ここから先は、水に濡れて読めない。': ['이 뒤는 물에 젖어 읽을 수 없다.', 'The rest is soaked and cannot be read.'],
  // 本棚
  '『船室の家具』': ['『선실의 가구』', 'Cabin Furniture'], '重い物ほど、止め具までは素直に滑る。': ['무거운 물건일수록 멈춤쇠까지는 순순히 미끄러진다.', 'The heavier the piece, the more willingly it slides to its stop.'],
  '止まった所に、作った者の都合がある。': ['멈춘 자리에는 만든 사람의 속셈이 있다.', 'Where it stops, its maker had a reason.'],
  '『瓶詰めの船』': ['『병 속의 배』', 'Ships in Bottles'], '口より大きな船は、小さくして入れる。': ['주둥이보다 큰 배는 작게 만들어 넣는다.', 'A ship wider than the neck is made small to go in.'],
  '中に入れば、元の大きさに戻る。': ['안에 들어가면 원래 크기로 돌아온다.', 'Once inside, it is its own size again.'],
  '『水位の記録』': ['『수위 기록』', 'A Record of Water Levels'], '足元の水に瓶を沈めた。': ['발밑의 물에 병을 담갔다.', 'I sank the bottle in the water at my feet.'],
  '天井の水が、止まらなくなった。': ['천장의 물이 멈추지 않게 되었다.', 'The water from the ceiling would not stop.'],
  // ヒント
  '光っているひもに触れる。': ['빛나는 줄을 만져 본다.', 'Touch the cord that is glowing.'],
  '瓶の上で指を動かしてみる。': ['병 위에서 손가락을 움직여 본다.', 'Try moving your finger over the bottle.'],
  '奥に本棚が見える向きで、指を上へ。トランクの下に何かある。': ['안쪽에 책장이 보이는 방향에서 손가락을 위로. 트렁크 밑에 뭔가 있다.', 'Face the bookshelf at the back and move your finger up. There is something under the trunk.'],
  '家具は、床のレールに沿って動く。': ['가구는 바닥의 레일을 따라 움직인다.', 'The furniture moves along the rails in the floor.'],
  '奥に本棚が見える向きで、指を右へ。': ['안쪽에 책장이 보이는 방향에서 손가락을 오른쪽으로.', 'Face the bookshelf at the back and move your finger right.'],
  '小さな鍵と、大きな鍵穴。': ['작은 열쇠와 커다란 열쇠 구멍.', 'A small key, and a big keyhole.'],
  '瓶の口は、この部屋の天井の穴。': ['병 주둥이는 이 방 천장의 구멍이다.', 'The mouth of the bottle is the hole in this ceiling.'],
  'まず栓を抜く。それから、右手の鍵を瓶の口へ。': ['먼저 마개를 뽑는다. 그다음 오른손의 열쇠를 병 주둥이로.', 'Pull the cork first. Then bring the key in your right hand to the mouth of the bottle.'],
  '巨大な鍵も、レールの上なら滑る。': ['거대한 열쇠도 레일 위라면 미끄러진다.', 'Even a giant key will slide on rails.'],
  '扉の向こうに、まだ何か残っている。': ['문 너머에 아직 뭔가 남아 있다.', 'Something is still left beyond the door.'],
  '水差しの中身を、瓶の口へ。': ['물병에 든 것을 병 주둥이로.', 'Pour what is in the jug into the mouth of the bottle.'],
  '水差しは空になった。でも、水なら足元にある。': ['물병은 비었다. 하지만 물이라면 발밑에 있다.', 'The jug is empty. But there is water at your feet.'],
  '瓶を下へ動かして、この部屋の水に沈めてみる。': ['병을 아래로 내려 이 방의 물에 담가 본다.', 'Move the bottle down and sink it in the water of this room.'],
  '瓶の口から、だれか顔を出している。': ['병 주둥이로 누군가 얼굴을 내밀고 있다.', 'Someone is looking out of the mouth of the bottle.'],
  '右手は、もう受けとめる形をしている。': ['오른손은 이미 받아 줄 모양을 하고 있다.', 'Your right hand is already open to catch them.'],
  '下の画面で、右手を瓶の口のそばへ動かす。': ['아래 화면에서 오른손을 병 주둥이 옆으로 옮긴다.', 'In the lower view, move your right hand next to the mouth of the bottle.'],
  // 終わり
  '{0}分{1}秒': ['{0}분 {1}초', '{0}m {1}s'],
  '{0}本目の瓶から、出ました': ['{0}번째 병에서 나왔습니다', (n) => `Out of the ${nth(n)} bottle`], '瓶から、出ました': ['병에서 나왔습니다', 'Out of the bottle'],
  '瓶の中の、この部屋｜とうがらしGAMES': ['병 속의 이 방｜とうがらしGAMES', 'This Room, in a Bottle | とうがらしGAMES'],
  'あなたは、{0}本目の瓶から出ました。': ['당신은 {0}번째 병에서 나왔습니다.', (n) => `You got out of the ${nth(n)} bottle.`], '瓶の中から、出ました。': ['병 속에서 나왔습니다.', 'I got out of the bottle.'],
  '瓶の中の、この部屋': ['병 속의 이 방', 'This Room, in a Bottle']
}, {title: ['병 속의 이 방｜3D 방탈출 게임', 'This Room, in a Bottle | 3D Escape Game']}); }
