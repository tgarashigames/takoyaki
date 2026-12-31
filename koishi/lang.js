// 靴の中の小石：韓国語・英語（使い方は lib/tg-lang.js）
{ const st = n => `${n} step${n === 1 ? '' : 's'}`;
TGL.add({
  '靴の中の小石': ['신발 속 돌멩이', 'Pebble in My Shoe'],
  '靴の中。かかとを上げた足の下に、小石がひとつある': ['신발 속. 뒤꿈치를 든 발 아래에 돌멩이가 하나 있다', 'Inside a shoe. A pebble sits under a foot with its heel raised'],
  'シェア': ['공유', 'Share'], 'Xにシェア': ['X에 공유', 'Share on X'], 'ランキング': ['랭킹', 'Ranking'], 'もう一度': ['다시 하기', 'Try again'],
  '音を消す': ['소리 끄기', 'Sound off'], '音を出す': ['소리 켜기', 'Sound on'],
  '結果の画像': ['결과 이미지', 'Result picture'], '画像を長押しすると保存できます。': ['이미지를 길게 누르면 저장할 수 있어요.', 'Press and hold the picture to save it.'], '閉じる': ['닫기', 'Close'],
  'この端末では表示できませんでした。': ['이 기기에서는 표시할 수 없습니다.', 'This device can’t show the game.'],
  '{0}秒': ['{0}초', '{0}s'],
  '待ち合わせまで、あと{0}歩': ['약속 장소까지 {0}걸음', n => `${st(n)} to go`],
  '道が傾いている。<br>低いほうへ転がるので、逆に傾けて支える。': ['길이 기울었다.<br>낮은 쪽으로 굴러가니 반대로 기울여 버티세요.', 'The road slants.<br>The pebble rolls downhill, so tilt the other way.'],
  '左に傾く': ['왼쪽으로 기울어요', 'Tilts left'], '右に傾く': ['오른쪽으로 기울어요', 'Tilts right'], '前に傾く': ['앞으로 기울어요', 'Tilts forward'], '後ろに傾く': ['뒤로 기울어요', 'Tilts back'],
  '下り坂。': ['내리막길.', 'Downhill.'], '段差。': ['턱.', 'A bump.'],
  '靴に、小石が入った。<br>指を動かすと、靴が傾く。<br>離すと、踏む。': ['신발에 돌멩이가 들어갔다.<br>손가락을 움직이면 신발이 기울어요.<br>떼면 밟습니다.', 'There’s a pebble in your shoe.<br>Drag to tilt the shoe.<br>Let go to step down.'],
  '軽くたたくと、つま先をトントン。': ['가볍게 두드리면 발끝을 톡톡.', 'Tap to knock your toe on the ground.'],
  '痛くない。このまま歩く。<br>前に傾けると、早足になる。': ['안 아프다. 이대로 걷자.<br>앞으로 기울이면 걸음이 빨라져요.', 'No pain. Keep walking like this.<br>Tilt forward to walk faster.'],
  '土踏まずなら、痛くない。<br>軽くたたくと、つま先をトントン。': ['발바닥 가운데 오목한 곳이면 안 아파요.<br>가볍게 두드리면 발끝을 톡톡.', 'It won’t hurt under the arch.<br>Tap to knock your toe on the ground.'],
  // 結果の画像
  '待ち合わせに、': ['약속 장소에', 'I made it'], '着いた。': ['도착했다.', 'there.'], '痛かったのは、{0}回。': ['아팠던 건 {0}번.', n => `It hurt ${n === 1 ? 'once' : n + ' times'}.`], '一度も痛くなかった。': ['한 번도 안 아팠다.', 'It never hurt.'],
  '靴に小石が入ったまま30歩あるいて、{0}で待ち合わせに着いた。': ['신발에 돌멩이가 든 채로 30걸음을 걸어 {0} 만에 약속 장소에 도착했다.', 'I walked 30 steps with a pebble in my shoe and got there in {0}.'],
  '自己ベスト更新。': ['최고 기록 경신.', 'New personal best.'], '自己ベストは、{0}。': ['최고 기록은 {0}.', 'Your best is {0}.'],
  '<b>{0}</b>待ち合わせに着いた。': ['<b>{0}</b>약속 장소에 도착했다. ', '<b>{0}</b>You made it there. ']
}, {title: ['신발 속 돌멩이', 'Pebble in My Shoe']}); }
