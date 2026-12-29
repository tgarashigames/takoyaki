// お札が戻ってくる：韓国語・英語（使い方は lib/tg-lang.js）
{ const x = (n, one, many) => n === 1 ? one : many;
TGL.add({
  'お札が戻ってくる': ['지폐가 자꾸 돌아온다', 'The Bill Comes Back'],
  '夜の自販機の差し込み口に、手に持ったお札を向けている': ['밤의 자판기 투입구 앞에서 지폐를 들고 있다', 'A hand holding a bill up to a vending machine slot at night'],
  'もう一度': ['다시 하기', 'Try again'], 'Xにシェア': ['X에 공유', 'Share on X'], 'ランキング': ['랭킹', 'Ranking'],
  '音を消す': ['소리 끄기', 'Sound off'], '音を出す': ['소리 켜기', 'Sound on'],
  'この端末では表示できませんでした。': ['이 기기에서는 표시할 수 없습니다.', 'This device can’t show the game.'],
  '{0}秒': ['{0}초', '{0}s'], '秒': ['초', 's'],
  'お札を5枚、まっすぐ入れる。<br>折れた角は、指でめくって戻す。': ['지폐 5장을 똑바로 넣으세요.<br>접힌 모서리는 손가락으로 펴세요.', 'Feed in five bills, nice and straight.<br>Folded corner? Flip it back with your finger.'],
  '{0}枚目　{1}秒': ['{0}장째　{1}초', 'Bill {0}　{1}s'],
  '角が、わくに当たって折れた。': ['모서리가 투입구에 걸려 접혔다.', 'The corner caught the edge and folded.'],
  '強く突いて、先が折れた。': ['너무 세게 밀어서 끝이 접혔다.', 'Too hard. The tip folded.'],
  '入った、と思った。': ['들어간 줄 알았다.', 'You thought it was in.'],
  '入った、と思った。<br>くたびれた札ほど、まっすぐ入れる。': ['들어간 줄 알았다.<br>낡은 지폐일수록 똑바로 넣으세요.', 'You thought it was in.<br>The more worn the bill, the straighter it has to go.'],
  '斜めに入った。': ['비스듬히 들어갔다.', 'It went in crooked.'], '角が折れている。': ['모서리가 접혀 있다.', 'A corner is folded.'],
  '{0}回、戻ってきた。': ['{0}번 되돌아왔다.', n => x(n, 'It came back once.', `It came back ${n} times.`)], '一度も戻ってこなかった。': ['한 번도 되돌아오지 않았다.', 'It never came back once.'],
  '自己ベスト更新。': ['최고 기록 경신.', 'New personal best.'], '自己ベストは{0}秒。': ['최고 기록은 {0}초.', 'Your best is {0}s.'], '5枚とも、入った。': ['5장 모두 들어갔다.', 'All five are in.'],
  // 結果の画像（3行でひとつの文）
  'お札5枚を、': ['지폐 5장을', 'Five bills in'], 'で入れきった。': ['만에 다 넣었다.', 'All swallowed.'],
  '自販機にお札5枚を入れきるまで、{0}秒。{1}': ['자판기에 지폐 5장을 다 넣기까지 {0}초. {1}', 'It took me {0}s to get five bills into a vending machine. {1}']
}, {title: ['지폐가 자꾸 돌아온다', 'The Bill Comes Back']}); }
