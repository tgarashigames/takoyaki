// 最後尾はこちら：韓国語・英語（使い方は lib/tg-lang.js）
{ const p = n => n + (n === 1 ? ' person' : ' people');
TGL.add({
  '最後尾はこちら': ['줄 끝은 여기', 'End of the Line'], '人': ['명', ' people'], '最後尾の札を引っぱって、列をのばしてください': ['줄 끝 팻말을 끌어서 줄을 늘려 주세요', 'Drag the end-of-line sign to make the line longer'],
  '最後尾はこちら。最後尾の札を指で引っぱって、行列をのばす広場': ['줄 끝은 여기. 줄 끝 팻말을 손가락으로 끌어 줄을 늘리는 광장', 'End of the Line. A plaza where you drag the sign to stretch the queue'],
  '上の札を引っぱると、開園します。': ['위의 팻말을 끌면 개장합니다.', 'Drag the sign above to open the park.'], '描いた線に、人が並びます。': ['그린 선을 따라 사람들이 줄을 섭니다.', 'People queue along the line you draw.'], '開園する': ['개장하기', 'Open the park'],
  // 称号
  '行列の神': ['줄 세우기의 신', 'God of queues'], '待ち時間の魔術師': ['대기 시간의 마술사', 'Wait-time wizard'], 'つづら折りの達人': ['꼬불꼬불 줄의 달인', 'Master of the zigzag'], '一人前の誘導係': ['어엿한 안내 직원', 'Proper line manager'], '声が出てきた新人': ['목소리가 트인 신입', 'Rookie finding their voice'], '札を持っただけの人': ['팻말만 든 사람', 'Person holding a sign'],
  '{0}<small>人、並ばせた</small>': ['{0}<small>명을 줄 세웠다</small>', '{0}<small> people in line</small>'], '自己ベスト更新': ['최고 기록 경신', 'New personal best'], '自己ベスト ': ['최고 기록 ', 'Your best: '], 'いちばん多いとき {0}人・最長 {1}分待ち<br>{2}': ['가장 많을 때 {0}명 · 최장 {1}분 대기<br>{2}', 'Most at once: {0} · Longest wait: {1} min<br>{2}'], '苦情が5件で閉園。{0}人を並ばせました': ['불만 5건으로 폐장. {0}명을 줄 세웠습니다', n => `Five complaints. The park is closed. ${p(n)} stood in line`],
  '遊園地で{0}人を並ばせた。最長で{1}分待ち。称号は「{2}」。': ['놀이공원에서 {0}명을 줄 세웠다. 최장 {1}분 대기. 칭호는 ‘{2}’.', (n, m, t) => `I made ${p(n)} stand in line at the park. Longest wait: ${m} min. My title: ${t}.`], '並ばせた人数': ['줄 세운 사람', 'People in line'], '{0}人': ['{0}명', '{0}'], '最長 {0}分待ち': ['최장 {0}분 대기', 'Longest wait: {0} min'],
  // 並ぶ人のひとりごと
  'これ、何の列？': ['이거 무슨 줄이야?', 'What’s this line for?'], 'とりあえず並んだ': ['일단 섰다', 'I just joined'], 'まだ？': ['아직이야?', 'Still?'], 'トイレ行きたい': ['화장실 가고 싶다', 'I need the toilet'], '前の人、友だち？': ['앞사람, 친구야?', 'Is that your friend?'], 'あと何分？': ['몇 분 남았어?', 'How much longer?'], '足が痛い': ['다리 아파', 'My feet hurt'], 'さっき動いた': ['아까 움직였어', 'It moved a bit'], 'もう夕方だよ': ['벌써 저녁이야', 'It’s evening already'], '並ぶのが好き': ['줄 서는 게 좋아', 'I like queues'], 'ここ、最後尾？': ['여기가 줄 끝이야?', 'Is this the end?'], '列の先が見えない': ['앞이 안 보여', 'Can’t see the front'], 'お弁当ある？': ['도시락 있어?', 'Got any lunch?'], '帰るなら今だ': ['갈 거면 지금이야', 'Now’s the time to leave'], '抜けたら負け': ['빠지면 지는 거야', 'Leave and you lose'],
  'どうぞ': ['타세요', 'Go!'], '秒': ['초', 's'], '最後尾': ['줄 끝', 'END'], '引っぱる': ['끌기', 'drag me'], 'いっぱい！': ['꽉 찼다!', 'Full!'], 'あと{0}人': ['{0}명 가능', '{0} spots'], '{0}分待ち': ['{0}분 대기', '{0} min'],
  'コースター': ['롤러코스터', 'Coaster'], '観覧車': ['관람차', 'Ferris wheel'], 'おばけ屋敷': ['귀신의 집', 'Haunted house'], '工事中': ['공사 중', 'Building'], 'あと{0}人で開く': ['{0}명 더 오면 개장', '{0} more to open'],
  '{0}秒後、ここをパレードが通ります': ['{0}초 뒤 여기로 퍼레이드가 지나갑니다', 'Parade coming through here in {0}s'], '本日は閉園': ['오늘은 폐장', 'PARK CLOSED'], '苦情が5件、届きました': ['불만이 5건 들어왔습니다', 'We got five complaints'], '苦情': ['불만', 'Complaints'],
  '雨が降ります。傘のぶん、列がのびます': ['비가 옵니다. 우산만큼 줄이 길어집니다', 'Rain. Umbrellas make the line longer'], 'やみました': ['그쳤습니다', 'It stopped'], '{0}が運行開始。札が1本増えた': ['{0} 운행 시작. 팻말이 하나 늘었다', '{0} is open. One more sign'], '団体さま{0}名、{1}へ': ['단체 손님 {0}명, {1}로', 'Group of {0} to the {1}'], '{0}人、列をはなれた': ['{0}명이 줄에서 나갔다', '{0} left the line'],
  'もう帰る！': ['집에 갈래!', 'I’m leaving!'], '傘、忘れた': ['우산 깜빡했다', 'Forgot my umbrella'], 'そっち入れて': ['같이 쓰자', 'Share yours?'], 'ぬれても乗る': ['젖어도 탈 거야', 'Wet or not, I’m riding'], '靴がだめ': ['신발 망했다', 'My shoes are ruined'], 'なんで並んでる？': ['왜 줄 서 있지?', 'Why am I in line?']
}, {title: ['줄 끝은 여기', 'End of the Line']}); }
if (window.TGL && TGL.lang === 'en') document.head.insertAdjacentHTML('beforeend', '<style>h1{font-size:min(10.6vw,54px)}</style>'); // 英語は字の幅が広いので小さくする
