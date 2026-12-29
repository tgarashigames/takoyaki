// こたつ：韓国語・英語（使い方は lib/tg-lang.js）
{ const th = n => n + (n%100 > 10 && n%100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n%10] || 'th');
TGL.add({
  'こたつ': ['코타츠', 'Kotatsu'],
  '赤い光のこたつの中に足が伸びていて、奥にリモコンがある': ['붉은 불빛의 코타츠 안으로 발을 뻗었고, 안쪽에 리모컨이 있다', 'A foot reaching under a warm, red-lit kotatsu table, with a remote control at the far end'],
  'シェア': ['공유', 'Share'], 'Xにシェア': ['X에 공유', 'Share on X'], 'ランキング': ['랭킹', 'Ranking'], 'もう一度': ['다시 하기', 'Try again'],
  '音を消す': ['소리 끄기', 'Sound off'], '音を出す': ['소리 켜기', 'Sound on'],
  '結果の画像': ['결과 이미지', 'Result picture'], '画像を長押しすると保存できます。': ['이미지를 길게 누르면 저장할 수 있어요.', 'Press and hold the picture to save it.'], '閉じる': ['닫기', 'Close'],
  'この端末では表示できませんでした。': ['이 기기에서는 표시할 수 없습니다.', 'This device can’t show the game.'],
  '{0}秒': ['{0}초', '{0}s'], '秒': ['초', 's'],
  '一発で。': ['한 번에.', 'First try.'], '{0}回目で、やっと。': ['{0}번째 만에 겨우.', n => `Finally, on the ${th(n)} try.`],
  // 結果の画像
  '{0}かけて、': ['{0} 걸려서', '{0} to get'], '{0}cm先の': ['{0}cm 앞의', 'a remote'], 'リモコンを取った。': ['리모컨을 잡았다.', '{0}cm away.'],
  '足がつった。': ['쥐가 났다.', 'Leg cramp.'], 'リモコンまで、': ['리모컨까지', 'The remote was'], 'あと{0}cm。': ['{0}cm 남았다.', '{0}cm away.'], '{0}回目の挑戦': ['{0}번째 도전', 'Try no. {0}'],
  '{0}かけて、{1}cm先のリモコンを、足の指で取った。{2}': ['{0} 걸려서 {1}cm 앞의 리모컨을 발가락으로 잡았다. {2}', 'It took me {0} to grab a remote {1}cm away with my toes. {2}'],
  '足がつった。リモコンまで、あと{0}cm。': ['발에 쥐가 났다. 리모컨까지 {0}cm 남았는데.', 'My leg cramped up. The remote was {0}cm away.'],
  '<b>足がつった。</b>リモコンまで、あと{0}cm。<br>{1}回目の挑戦。': ['<b>쥐가 났다.</b>리모컨까지 {0}cm 남았다.<br>{1}번째 도전.', '<b>Leg cramp.</b>The remote was {0}cm away.<br>Try no. {1}.'],
  '<b>{0}</b>かけて、{1}cm先のリモコンを取った。<br>{2}': ['<b>{0}</b>걸려서 {1}cm 앞의 리모컨을 잡았다.<br>{2}', '<b>{0}</b>You got the remote from {1}cm away.<br>{2}']
}, {title: ['코타츠', 'Kotatsu']}); }
