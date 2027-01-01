// リアル：韓国語・英語（使い方は lib/tg-lang.js）。ゲームを足したら、題名（title）と起きたこと（aru をつなげた文）もここに足す
TGL.add({
  '飲み干す': ['원샷', 'Bottoms Up'], '氷が、全部顔に来た。': ['얼음이 전부 얼굴로 왔다.', 'All the ice hit me in the face.'], '最後のひと口を、氷を落とさずに飲みきる。': ['얼음을 떨어뜨리지 않고 마지막 한 모금까지 마시기.', 'Drink the last sip without the ice coming down.'],
  'もう片方の袖': ['나머지 한쪽 소매', 'The Other Sleeve'], 'もう片方の袖に、手が入らない。': ['나머지 소매에 손이 안 들어간다.', 'I can’t find the other sleeve of my coat.'], '後ろ手で、コートの袖をさがす。': ['등 뒤로 코트 소매를 찾는다.', 'Feel behind your back for the sleeve.'],
  '布団カバー': ['이불 커버', 'Duvet Cover'], '布団カバーの中で、1か所ずれてる。': ['이불 커버 안에서 한 군데가 틀어졌다.', 'One corner of my duvet is off.'], '中でずれた布団の四すみを合わせて、バサッと振る。': ['안에서 쏠린 이불의 네 귀퉁이를 맞추고 탁 털기.', 'Line up all four corners, then shake it out.'],
  '書けないペン': ['안 나오는 펜', 'The Pen Won’t Write'], 'サインの途中で、インクが切れた。': ['서명하다가 잉크가 끊겼다.', 'My pen died mid-signature.'], 'サインの途中で切れたインクを出して、書ききる。': ['서명하다가 끊긴 잉크를 살려서 끝까지 쓰기.', 'Get the ink going again and finish signing.'],
  'ファスナー、噛んだ': ['지퍼가 씹혔다', 'My Zipper’s Stuck'], 'ファスナーが、裏地を噛んだ。': ['지퍼에 안감이 씹혔다.', 'My zipper ate the lining.'], '裏地を噛んだファスナーを外して、上まで閉める。': ['안감이 씹힌 지퍼를 빼서 끝까지 잠그기.', 'Free the lining, then zip up all the way.'],
  'お札が戻ってくる': ['지폐가 자꾸 돌아온다', 'The Bill Comes Back'], 'お札を、受けとってくれない。': ['지폐를 안 받아 준다.', 'It won’t take my money.'],
  '靴の中の小石': ['신발 속 돌멩이', 'Pebble in My Shoe'], '靴に、小石が入った。': ['신발에 뭐가 들어갔다.', 'There’s something in my shoe.'],
  'こたつ': ['코타츠', 'Kotatsu'], 'リモコンに、足しか届かない。': ['리모컨에 발만 닿는다.', 'Only my foot can reach the remote.'],
  'ラップの端、どこ': ['랩 끝, 어디?', 'Where’s the End of the Wrap?'], 'ラップの端が、消えた。': ['랩 끝이 사라졌다.', 'The end of the wrap is gone.'],
  '袖が落ちてくる': ['소매가 자꾸 내려온다', 'My Sleeves Keep Sliding Down'], '手を洗っていたら、袖が落ちてきた。': ['손을 씻는데 소매가 내려왔다.', 'My sleeves slid down while I was washing my hands.'], '手を洗う途中で落ちてくる袖を、あごで上げる。': ['손을 씻다가 내려오는 소매를 턱으로 올리기.', 'Push your sliding sleeves back up with your chin.'],
  '遊ぶ': ['하기', 'Play'], '{0} {1}で遊ぶ': ['{0} {1} 하기', '{0} Play {1}'], '{0}時{1}分': ['{0}시 {1}분', (h, m) => `${h}:${String(m).padStart(2, '0')}`],
  'リアル　本当に起きる、ちいさな困りごとのゲーム集': ['리얼. 진짜로 일어나는 사소한 곤란함을 모은 게임집', 'Real: games about small troubles that really happen'],
  '目覚まし時計。回すと、部屋の光の時刻が変わる': ['알람 시계. 돌리면 방에 비치는 빛의 시각이 바뀐다', 'Alarm clock. Turn it to change the time of day in the room'],
  'どれも無料・登録なしで、スマホでもパソコンでもすぐ遊べます。くわしい遊び方は': ['모두 무료이고 가입도 필요 없어요. 휴대폰이나 컴퓨터로 바로 할 수 있어요. 자세한 방법은 ', 'All free, no sign-up, on your phone or computer. More in '],
  'ゲームの遊び方': ['게임 방법(일본어)', 'How to play (Japanese)'], 'にあります。': ['에 있어요.', '.'],
  'ほかのゲームを見る': ['다른 게임 보기', 'See more games'], '運営者情報': ['운영자 정보', 'About'], 'プライバシーポリシー': ['개인정보 처리방침', 'Privacy policy'], 'お問い合わせ': ['문의', 'Contact'], '遊び方': ['게임 방법', 'How to play'], '更新履歴': ['업데이트', 'Updates']
}, {title: ['리얼', 'Real']});
