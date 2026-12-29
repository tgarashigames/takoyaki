/* 椅子の上の服：韓国語と英語。使い方は ../lib/tg-lang.js。言いわけは直訳ではなく、その国で言いそうな言い方にする */
TGL.add({
  '椅子の上の服': ['의자 위의 옷', 'The Chair'], '服を椅子に投げる': ['의자에 옷 던지기', 'Throw clothes on the chair'], '0着': ['0벌', '0 clothes'],
  '{0}着': ['{0}벌', n => n === '1' ? '1 shirt' : n + ' clothes'], '+{0}着': ['+{0}벌', '+{0} clothes'], 'タップで、服を投げる': ['탭해서 옷 던지기', 'Tap to throw clothes'], '毎秒 {0}着': ['초당 {0}벌', '{0} per second'], '言いわけ成功。あと{0}秒、7倍': ['핑계 성공. {0}초 동안 7배', 'They bought it. ×7 for {0}s'],
  '言いわけ': ['핑계', 'Excuses'], '出てきた物': ['나온 물건', 'Found'], '片づける': ['치우기', 'Tidy up'], '「……」': ['‘……’', '“…”'], '言う': ['말하기', 'Say it'],
  'だるさ': ['귀찮음', 'Can’t-be-bothered'], '1回ずつ': ['1번씩', 'Say it ×1'], '10回ずつ': ['10번씩', 'Say it ×10'], '言えるだけ': ['최대한', 'Say it ×max'],
  'だるさ {0}で、思いつく': ['귀찮음 {0}에 떠오른다', 'Comes to you at {0}'], 'だるさ {0}　毎秒 +{1}着': ['귀찮음 {0}　초당 +{1}벌', 'Costs {0}　+{1} per second'], '「{0}」が、口ぐせになった。効きめ2倍。': ['‘{0}’가 입버릇이 됐다. 효과 2배.', '“{0}” is now a habit. Twice as strong.'],
  /* 言いわけ */
  'まだ1回しか着てない': ['한 번밖에 안 입었어', 'I only wore it once'], '明日やる': ['내일 할게', 'I’ll do it tomorrow'], '洗うほどでもない。しまうほどでもない': ['빨기엔 깨끗하고, 넣기엔 찝찝해', 'Not dirty. Not clean either'], 'どこに何があるかは、わかってる': ['뭐가 어디 있는지 난 다 알아', 'I know where everything is'],
  '週末にまとめてやる': ['주말에 몰아서 할게', 'That’s a weekend job'], '洗ったのと、まだのが、まざった': ['빤 거랑 안 빤 게 섞였어', 'The clean ones got mixed in'], '衣替えのときにやる': ['옷장 정리할 때 할게', 'When the season changes'], '年末にやる': ['연말에 할게', 'New Year’s resolution'],
  '引っ越すときにやる': ['이사 갈 때 할게', 'When I move out'], '椅子は、もともとこういう形': ['이 의자, 원래 이렇게 생겼어', 'The chair came like this'], '地球が片づいたらやる': ['지구부터 치우고 나서', 'After Earth tidies up first'], '来世でやる': ['다음 생에 할게', 'In my next life'],
  /* 山のようす */
  '床に落ちたぶんは、数えない。': ['바닥에 떨어진 건 안 센다.', 'The floor doesn’t count.'], '椅子の形が、思い出せない。': ['의자가 어떻게 생겼더라.', 'What did the chair look like?'], 'コンセントに、手がとどかない。': ['콘센트에 손이 안 닿는다.', 'The outlet is out of reach.'], '服の上で寝ている。': ['옷 위에서 자고 있다.', 'You sleep on it now.'],
  '窓が、閉まらない。': ['창문이 안 닫힌다.', 'The window won’t shut.'], 'ベランダは、もうない。': ['베란다는 이제 없다.', 'There is no balcony anymore.'], '大家さんが来た。服で見えなかった。': ['집주인이 왔다. 옷에 가려 안 보였다.', 'The landlord came by. Couldn’t see them.'], 'アパートごと、服。': ['건물째로 옷.', 'The whole building is clothes.'],
  '町内の目印になった。': ['동네 약속 장소가 됐다.', 'People use it for directions.'], '天気予報に出た。': ['일기예보에 나왔다.', 'It made the weather report.'], '登山道ができた。': ['등산로가 생겼다.', 'It has a hiking trail.'],
  '宇宙から見える。': ['우주에서도 보인다.', 'Visible from space.'], '半分は夜。半分は服。': ['반은 밤. 반은 옷.', 'Half night. Half clothes.'], '輪ができた。たぶん靴下。': ['고리가 생겼다. 아마 양말.', 'It has rings. Socks, probably.'], '銀河。洗っていない。': ['은하. 안 빨았다.', 'A galaxy. Unwashed.'], 'どこまでも、服。': ['끝없이, 옷.', 'Clothes, all the way out.'], 'その宇宙は、だれかの椅子の上にあった。': ['그 우주는, 누군가의 의자 위에 있었다.', 'That universe was on somebody’s chair.'],
  /* 出てきた物 */
  '山が育つと、奥から物が出てくる。1つにつき、5%速く育つ。': ['산이 커지면 안쪽에서 물건이 나온다. 하나마다 5% 빨리 자란다.', 'Things surface as the pile grows. Each one speeds it up by 5%.'], 'まだ埋まっている': ['아직 묻혀 있다', 'Still buried'], '奥から出てきた：{0}': ['안쪽에서 나왔다: {0}', 'It surfaced: {0}'],
  '片方だけの靴下': ['한 짝뿐인 양말', 'One sock'], '去年のマフラー': ['작년 목도리', 'Last year’s scarf'], '値札がついたままのシャツ': ['가격표 안 뗀 셔츠', 'A shirt with the tag still on'], 'リモコン': ['리모컨', 'The remote'], '1000円札（洗濯ずみ）': ['천 원짜리 (세탁 완료)', 'A banknote (washed)'], 'もう片方の靴下': ['나머지 양말 한 짝', 'The other sock'], '返すはずだった傘': ['돌려주려던 우산', 'An umbrella you meant to return'], 'だれのか分からない上着': ['누구 건지 모를 겉옷', 'Somebody’s jacket'],
  'アイロン（未開封）': ['다리미 (미개봉)', 'An iron (unopened)'], '「片づけの本」': ['‘정리의 기술’ 책', 'A book on tidying'], '大家さん': ['집주인', 'The landlord'], '飛行機の忘れ物': ['비행기 분실물', 'Lost luggage'], '月に着ていくつもりだった服': ['달에 입고 가려던 옷', 'An outfit saved for the Moon'], 'まだ椅子だったころの、椅子': ['아직 의자였던 시절의 의자', 'The chair, back when it was a chair'],
  /* 片づける */
  '片づけたら、負け。': ['치우면 진다.', 'Tidy up and you lose.'], 'それでも片づけると、椅子は空になる。ただし、リバウンドで次の椅子はずっと{0}%ぶん速く埋まる。': ['그래도 치우면 의자는 빈다. 대신 요요 현상으로 다음 의자부터 계속 {0}% 더 빨리 쌓인다.', 'Do it anyway and the chair is empty. But it rebounds: every chair after this fills {0}% faster.'], 'それでも片づけると、椅子は空になる。1万着をこえてから片づけると、リバウンドで次の椅子が速く埋まる。': ['그래도 치우면 의자는 빈다. 1만 벌을 넘기고 치우면 요요 현상으로 다음 의자가 빨리 쌓인다.', 'Do it anyway and the chair is empty. Past 10,000 clothes, it rebounds: the next chair fills faster.'],
  'いま{0}脚目。リバウンド +{1}%': ['지금 {0}번째 의자. 요요 +{1}%', 'Chair no. {0}. Rebound +{1}%'], '本当に片づける（負け）': ['정말 치운다 (패배)', 'Really tidy up (and lose)'], 'いまの山を、Xにシェア': ['지금 산을 X에 공유', 'Share this pile on X'], '片づけた。負け。': ['치웠다. 졌다.', 'You tidied up. You lose.'],
  'リバウンド +{0}%。次の椅子は、もっと速く埋まる。': ['요요 +{0}%. 다음 의자는 더 빨리 쌓인다.', 'Rebound +{0}%. The next chair fills faster.'], '椅子は、また空になった。': ['의자가 다시 비었다.', 'The chair is empty again.'], '次の椅子に、かける': ['다음 의자에 걸기', 'Start on the next chair'],
  /* おかえり */
  '{0}分': ['{0}분', '{0} min'], '{0}時間': [n => n + '시간', n => n + (n == 1 ? ' hour' : ' hours')], '{0}日': ['{0}일', n => n + ' days'], '{0}、目をそらしていた。': ['{0} 동안 외면했다.', 'You looked away for {0}.'], '見ていないあいだは、2倍育つ。': ['안 보는 동안엔 2배로 자란다.', 'It grows twice as fast when nobody’s looking.'], '見なかったことにする': ['못 본 걸로 한다', 'Pretend I didn’t see it'],
  /* 来客 */
  '玄関で30分しゃべって、しのいだ。何も増えなかった。': ['현관에서 30분 떠들며 버텼다. 하나도 안 늘었다.', 'You talked at the door for 30 minutes. Nothing grew.'],
  '友だち': ['친구', 'Friend'], 'いま駅。ちょっと寄っていい？': ['나 역인데 잠깐 들러도 돼?', 'I’m near your place. Can I drop by?'], 'ごめん、いま外': ['미안, 지금 밖이야', 'Sorry, I’m out'], 'どうぞ': ['들어와', 'Come on in'],
  '母': ['엄마', 'Mom'], '来週、そっち行くね': ['다음 주에 갈게', 'I’m visiting next week'], '来週は、仕事': ['다음 주엔 일이 있어', 'I have work'], 'わかった': ['알겠어', 'Okay'],
  '宅配便': ['택배', 'Delivery'], 'お荷物です。サインお願いします': ['택배입니다. 서명 부탁드려요', 'Package. I need a signature'], '置き配で': ['문 앞에 두세요', 'Leave it outside'], 'いま開けます': ['지금 열게요', 'Opening the door'],
  '火災報知器の点検です。お部屋に入ります': ['소방 점검입니다. 들어가겠습니다', 'Smoke alarm check. I’m coming in'], '来月にしてください': ['다음 달에 해 주세요', 'Next month, please'],
  'ネットの記事': ['인터넷 기사', 'Some article'], '「持っている服の8割は、着ていない」': ['‘가진 옷의 80%는 안 입는다’', '“You never wear 80% of your clothes”'], '2割のために要る': ['20% 때문에 필요해', 'I need it for the 20%'], 'たしかに': ['그러네', 'Good point'],
  '自分': ['나', 'Me'], '今日こそ、片づけるか': ['오늘은 진짜 치울까', 'Today’s the day I tidy up'], '低気圧だから無理': ['비 와서 무리', 'It’s raining, so no'], 'よし': ['좋아', 'Let’s go'],
  '気になる人': ['썸 타는 사람', 'Crush'], '部屋、見てみたいな': ['네 방 구경하고 싶어', 'I’d love to see your room'], '写真で送るね': ['사진으로 보낼게', 'I’ll send a photo'], 'いいよ': ['그래', 'Sure'],
  'ていねいな暮らしの動画': ['갓생 브이로그', 'Morning routine video'], '朝5時に起きて、まず床をふきます': ['새벽 5시에 일어나 바닥부터 닦아요', 'I wake at 5 and mop the floor'], '指で飛ばす': ['넘긴다', 'Scroll past'], 'まねする': ['따라 한다', 'Try it'],
  'フリマアプリ': ['중고거래 앱', 'Resale app'], '着ない服、売りませんか？': ['안 입는 옷, 팔아 볼까요?', 'Sell what you don’t wear?'], '痩せたら着る': ['살 빼면 입을 거야', 'I’ll fit into it again'], '出品する': ['판매하기', 'List it'],
  /* 結果の絵とシェア */
  '放置 {0}・{1}脚目': ['방치 {0} · {1}번째 의자', 'Ignored for {0} · chair no. {1}'], '素材': ['소재', 'Made of'], '手で投げた': ['손으로 던짐', 'Thrown by hand'], '椅子の上の服が、{0}着になった。\n素材：{1} {2}%': ['의자 위의 옷이 {0}벌이 됐다.\n소재: {1} {2}%', 'The pile on my chair: {0} clothes.\nMade of: {1} {2}%']
}, {title: ['의자 위의 옷', 'The Chair']});
