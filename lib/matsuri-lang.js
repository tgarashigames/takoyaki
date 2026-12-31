/* 祭りばやし（屋台4本と広場）で共通の、韓国語と英語。
   lib/tg-lang.js のあと、屋台ごとの lang.js の前に読みこむ。同じ文が屋台の lang.js にあれば、そちらが勝つ。
   方言の店主は、そのまま訳すと伝わらないので、屋台ごとに話し方を変えてある：
     たこ焼き … 威勢のいいおっちゃん　金魚すくい … おっとり上品な人　射的 … 調子のいい呼びこみ　スマートボール … とぼけたじいさん */
(function () {
  'use strict';
  if (!window.TGL || TGL.lang === 'ja') return;
  const ko = TGL.lang === 'ko', st = document.createElement('style');
  /* 日本語より長くなる文が、はみ出したり切れたりしないように */
  st.textContent = '.card h1{white-space:normal;line-height:1.25}#toast{white-space:normal;width:max-content;max-width:92vw;text-align:center;line-height:1.35}.nav .sm{white-space:normal;line-height:1.25}.kanban{white-space:nowrap;letter-spacing:.02em;text-indent:0}' + (ko ? ':root{--maru:"Kiwi Maru",sans-serif;--kazu:"Zen Antique",sans-serif}' : '');
  document.head.append(st);
  /* 看板の絵の大きさは変わらないので、長い屋号は字を小さくしておさめる */
  addEventListener('DOMContentLoaded', () => document.querySelectorAll('.kanban').forEach(k => {
    const r = document.createRange(); r.selectNodeContents(k);
    const w = r.getBoundingClientRect().width, room = k.offsetWidth * .84;
    if (w > room) k.style.fontSize = Math.floor(parseFloat(getComputedStyle(k).fontSize) * room / w) + 'px';
  }));
  TGL.add({
    /* 結果の絵札（matsuri-share.js） */
    '祭りばやし': ['축제 장단', 'Festival Beat'],
    '結果の絵札': ['결과 카드', 'Result card'],
    '絵札ができた': ['결과 카드 완성!', 'Your card is ready'],
    '描いています…': ['그리는 중…', 'Drawing…'],
    'Xに投稿する': ['X에 올리기', 'Post on X'],
    '画像を保存': ['이미지 저장', 'Save image'],
    'とじる': ['닫기', 'Close'],
    '結果を見る': ['결과 보기', 'See results'],
    'うまく描けませんでした': ['카드를 그리지 못했습니다', 'Couldn’t draw the card'],
    '次の画面で「X」を選ぶと、画像と文が入ります。': ['다음 화면에서 X를 고르면 이미지와 글이 함께 들어갑니다.', 'Pick X on the next screen and the image and text go in together.'],
    '先に、上の画像を長押しして保存してください。Xの投稿画面で、その画像を選べます。': ['먼저 위 이미지를 길게 눌러 저장하세요. X 글쓰기 화면에서 그 이미지를 고를 수 있습니다.', 'First, press and hold the image above to save it. Then pick it on the X post screen.'],
    '画像をコピーして、Xの投稿画面をひらきます。そこで貼り付けると、画像がつきます。': ['이미지를 복사하고 X 글쓰기 화면을 엽니다. 거기서 붙여넣으면 이미지가 들어갑니다.', 'This copies the image and opens X. Paste there to attach it.'],
    'おつかれさまでした': ['수고하셨습니다', 'All done!'],
    '画像をコピーしました。Xの投稿欄に貼り付けてください。': ['이미지를 복사했습니다. X 글쓰기 칸에 붙여넣으세요.', 'Image copied. Paste it into your post on X.'],
    '画像を保存しました。Xの投稿画面で、その画像を選んでください。': ['이미지를 저장했습니다. X 글쓰기 화면에서 그 이미지를 고르세요.', 'Image saved. Pick it on the X post screen.'],
    'Xの投稿画面がひらかないときは、もう一度押してください。': [' X 글쓰기 화면이 안 열리면 한 번 더 누르세요.', ' If X didn’t open, tap again.'],
    '{0}年{1}月{2}日': ['{0}년 {1}월 {2}일', (y, m, d) => 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m - 1] + ' ' + d + ', ' + y],
    '結果の絵札をつけて投稿できます': ['결과 카드를 붙여서 올릴 수 있어요', 'Posts with your result card'],

    /* 画面のまわり */
    '一時停止': ['일시정지', 'Pause'], '音：{0}': ['소리: {0}', 'Sound: {0}'], '音：ON': ['소리: ON', 'Sound: ON'], '祭': ['祭', '祭'],
    '残り': ['남은 시간', 'Time'], '点数': ['점수', 'Score'], 'コンボ': ['콤보', 'Combo'], 'フィーバー': ['피버', 'Fever'], 'お題': ['미션', 'Order'],
    'メニュー': ['메뉴', 'Menu'], 'もどる': ['돌아가기', 'Back'], '再開する': ['다시 시작', 'Resume'], 'やめてメニューへ': ['그만하고 메뉴로', 'Quit to menu'],
    'お祭りへ': ['축제로', 'Festival'], '遊び方': ['하는 법', 'How to play'], '図鑑・実績': ['도감·업적', 'Collection'],
    '{0}点': ['{0}점', '{0} pts'], '{0}点〜': ['{0}점~', '{0} pts and up'], '点': ['점', 'pts'], '{0}回': ['{0}번', '{0}'], '{0}個': ['{0}개', '{0}'],
    '最大コンボ': ['최대 콤보', 'Best combo'], '最大連続': ['최다 연속', 'Best streak'], 'まちがい': ['실수', 'Mistakes'], '新記録': ['신기록', 'RECORD'],
    '所持金': ['가진 돈', 'Money'], '所持金 {0}': ['가진 돈 {0}', 'Money {0}'],

    /* 段位と実績 */
    '段位': ['등급', 'Rank'], '段位：{0}': ['등급: {0}', 'Rank: {0}'], '次の段位「{0}」まで、あと{1}点': ['다음 등급 ‘{0}’까지 {1}점', '{1} pts to the next rank, {0}'],
    '実績': ['업적', 'Badges'], '実績 {0}/{1}': ['업적 {0}/{1}', 'Badges {0}/{1}'], '実績解除：{0}': ['업적 달성: {0}', 'Badge earned: {0}'],
    '常連さん': ['단골손님', 'Regular'], '10回遊ぶ': ['10번 놀기', 'Play 10 times'], '五千点超え': ['5천 점 돌파', 'Past five thousand'], '1回で5,000点': ['한 판에 5,000점', '5,000 pts in one game'],
    '止まらへん': ['멈출 수가 없네', 'Can’t stop'], 'お祭り騒ぎ': ['축제 한마당', 'Party time'], '金運到来': ['금전운 대박', 'Struck gold'], 'うっかりなし': ['실수 제로', 'No slip-ups'],

    /* 名前とランキング */
    '名前：': ['이름: ', 'Name: '], '変える': ['바꾸기', 'Change'], '決める': ['정하기', 'Choose'], '決定': ['확인', 'OK'], '名前を変える': ['이름 바꾸기', 'Change name'], '名前（10文字まで）': ['이름 (10자까지)', 'Name (up to 10)'],
    '登録': ['등록', 'Send'], '順位表に載せる？': ['랭킹에 올릴까요?', 'Post to the ranking?'], '順位表を見る': ['랭킹 보기', 'See the ranking'], 'もう一回送る': ['다시 보내기', 'Send again'],
    'ランキングを確かめ中…': ['랭킹 확인 중…', 'Checking the ranking…'], '読み込み中…': ['불러오는 중…', 'Loading…'], '上位{0}人': ['상위 {0}명', 'Top {0}'], '（伏せた名前）': ['(가려진 이름)', '(hidden name)'],

    /* 広告 */
    '広告（デモ）': ['광고 (데모)', 'Ad (demo)'], 'あと{0}秒': ['{0}초 남음', '{0}s left'], '2倍を受け取る': ['2배 받기', 'Get double'], '閉じる（2倍はなし）': ['닫기 (2배 없음)', 'Close (no double)'],
    '広告を見て所持金2倍': ['광고 보고 돈 2배', 'Watch an ad, double your money'], '所持金に+{0}（ランキングは元の点数のまま）': ['가진 돈에 +{0} (랭킹 점수는 그대로)', '+{0} money (ranking score stays the same)'], '2倍ゲット！': ['2배 획득!', 'Doubled!'], '所持金に+{0}': ['가진 돈에 +{0}', '+{0} money']
  });
})();
