# 韓国語・英語の字幕。voice.js の順（人ごと、種類ごと）に「韓国語|英語」で書き、../lang.js を作る。日本語の文は voice.js からとるので、食いちがわない
import json,re
V=json.loads(re.search(r'window\.VOICE=(.*);',open('../voice.js').read(),re.S)[1])
T={
'naka':'''자동문은, 자동입니다.|Automatic doors are automatic.
자동입니다.|It’s automatic.
센서가, 반응했습니다.|The sensor responded.
우연히, 근처에 있을 뿐입니다.|I just happen to be standing nearby.
손은, 장식입니다.|The hands are decorative.
전기로, 움직이고 있습니다.|It runs on electricity.
아뇨, 기계라서요.|No need. I’m a machine.
위잉.|Whirr.
방금 저는, 아무것도 안 했습니다.|I did nothing just now.
문이, 저절로 열렸습니다.|The door opened by itself.
감사 인사는, 전력 회사에.|Please thank the power company.
코를, 확인했습니다.|Nose confirmed.
안 보이는 편이, 편합니다.|I’d prefer not to be seen.
인기척은, 기분 탓입니다.|That human presence is your imagination.
적외선입니다. 눈이 아닙니다.|It’s infrared. Those aren’t eyes.
안에 사람 같은 건, 없습니다.|There is no man inside.
팔은, 원래 이 각도입니다.|The arms have always been at this angle.
감도가, 너무 좋았습니다.|The sensitivity was set too high.
바람입니다.|That was the wind.
비둘기가, 지나갔습니다.|A pigeon went by.
점검 중이었습니다.|We were doing maintenance.
방금 건, 자동 연습입니다.|That was automatic practice.
누가 오는 느낌이, 들었습니다.|I had a feeling someone was close.
오작동입니다. 제가 아닙니다.|A malfunction. Not mine.
조금 일찍, 자동이었습니다.|It was automatic, a little early.
정전입니다.|Power cut.
센서가, 눈을 깜빡였습니다.|The sensor blinked.
자동도 가끔, 생각을 합니다.|Even automatic things need to think.
지금, 열려던 참이었습니다.|It was just about to open.
원래 이런 사양입니다.|That’s by design.
유리는, 무사합니다.|The glass is fine.
다시, 시작합니다.|Rebooting.
자동에게도, 월요일이 있습니다.|Automatic doors have Mondays too.
옵니다.|Incoming.
아무것도, 안 들고 있습니다. 자동이라서요.|I’m not holding anything. It’s automatic.
어깨에 쥐가 날 것 같습니다. 기계적으로.|My shoulder is cramping. Mechanically.
점심시간에는, 수동이 됩니다.|During lunch, it goes manual.
닫히는 쪽이, 더 어렵습니다.|Closing is the harder part.
한눈은, 못 팝니다. 센서라서요.|I can’t look away. I’m a sensor.
다음 분입니다.|Next, please.
태어날 때부터, 자동입니다.|Born automatic.
지문은, 기계의 것입니다.|The fingerprints belong to the machine.
눈은, 나중에 깜빡이겠습니다.|I’ll blink later.
전 직장에서는, 엘리베이터였습니다.|At my last job, I was an elevator.
이 시간에는, 잘 열립니다.|It opens a lot around this hour.
서 있는 게 아닙니다. 설치된 겁니다.|I’m not standing. I’m installed.
오늘의 자동은, 종료되었습니다.|Automatic service has ended for today.
사람의 솜씨가 아닙니다. 자동이라서요.|No human could do that. It’s automatic.
거의, 자동입니다.|Almost automatic.
약간, 수동입니다.|Slightly manual.
수동입니다.|That’s manual.''',
'kaisha':'''늘 신세가 많습니다.|Thank you for your continued support.
저희 회사는, 아직 수동이거든요.|Our office is still on manual.
이야, 기계는 정확하네요.|My, machines are so precise.
코에, 바람이 왔습니다. 감사합니다.|I felt a breeze on my nose. Thanks.
좀 이른, 자동이네요.|That’s automatic on the early side.
꽤 멀리서도, 아시네요.|You can tell from that far away?
죄송합니다, 제가 빨랐습니다.|Sorry, I was too fast.
아뇨, 부딪히는 것까지가 출근이니까요.|It’s fine. Hitting it is part of the commute.''',
'murasaki':'''손이 없어서, 감사하죠.|My hands are full, so this helps.
앞머리만은, 지켜 주세요.|Just protect my bangs.
고마워, 문.|Thanks, door.
아, 방금 속눈썹이 지나갔어요.|Oh, my eyelashes just made it through.
어, 벌써? 아직 마음의 준비가.|Wait, already? I’m not ready.
멀면, 조금 서운해요.|From that far, it feels a bit distant.
파운데이션, 묻었네요. 죄송해요.|I got foundation on it. Sorry.
괜찮아요. 얼굴, 매일 쓰는 거라서요.|It’s okay. I use this face every day.''',
'momo':'''어머니 때부터, 이 문이에요.|My family has used this door since Mom’s day.
자동은, 사람 손이 안 가잖아요.|Automatic means no one has to do it, right?
기계치고는, 바람이 따뜻하네요.|That’s a warm breeze, for a machine.
역시, 자동이네요.|That’s automatic for you.
어머, 신경 쓰시게 했네요.|Oh, you didn’t have to.
자동인데, 성격이 급하시네요.|Automatic, yet so impatient.
괜찮아요, 집에서도 이래요.|It’s fine. It’s like this at home too.
아, 코 자국, 닦아 둘게요.|Oh, I’ll wipe off the nose print.''',
'nitto':'''이 문, 늘 눈이 마주친단 말이죠.|This door always makes eye contact.
숨은, 참고 갈게요.|I’ll hold my breath and go.
방금, 코부터 입장했습니다.|My nose has entered the store.
문한테 인사는 이상하죠. 감사합니다.|It’s odd to thank a door. Thank you.
저, 아직 손님 아니에요.|I’m not even a customer yet.
이 거리면, 뛰어야겠네요.|From here, I guess I have to run.
아픈 건, 수동이네요.|So the pain part is manual.
방금 건 초인종 아니에요. 코예요.|That wasn’t the doorbell. That was my nose.''',
'parka':'''저기, 안 열려도 불평 안 할게요.|Um, I won’t complain if it doesn’t open.
저, 센서가 싫어하는 타입이에요.|Sensors don’t like me.
아, 인식됐다.|Oh, it noticed me.
기계가, 나를 알아줬어.|A machine understands me.
그렇게 전부터, 보고 계셨어요?|You were watching from back there?
아, 서두를게요. 죄송해요, 서두를게요.|Oh, I’ll hurry. Sorry, hurrying.
역시나.|I knew it.
유리 쪽은, 괜찮으세요?|Is the glass okay?''',
'beige':'''코부터, 실례하겠습니다.|Excuse me, nose first.
멈추면, 지는 거라고 생각해요.|If I stop, I lose.
좋은, 자동이네요.|That’s good automatic.
어제 자동보다, 가깝네요.|Closer than yesterday’s automatic.
수동이라면, 이해해요.|If it were manual, I’d understand.
추우니까, 아슬아슬하게 열어 주세요.|It’s cold, so leave it to the last second.
익숙해요.|I’m used to it.
방금은, 제 간격이었어요.|That was my range.''',
'bucho':'''시찰이 아닙니다. 계속하세요.|This isn’t an inspection. Carry on.
자동문을 믿은 지, 20년입니다.|I’ve trusted automatic doors for 20 years.
합격입니다. 기계로서.|You pass. As a machine.
이 가까움이, 서비스입니다.|This closeness is true service.
사람이라면, 눈치가 빠르다고 할 텐데요.|In a person, I’d call that thoughtful.
전기가, 아깝습니다.|What a waste of electricity.
코는, 산재가 됩니까?|Does a nose count as a work injury?
방금은, 못 본 걸로 하겠습니다.|I’ll pretend I didn’t see that.''',
'musubi':'''이거, 얼굴이 곧 통행증인 거죠?|My face is my pass, right?
아, 안 여셔도 돼요. 그냥 갈 거라서.|Oh, no need to open it. I’m going anyway.
우와, 코털이 흔들렸어요.|Whoa, my nose hair fluttered.
문 씨, 실력이 느셨네요.|You’ve been practicing, door.
제가 그렇게, 존재감이 있었나요?|Do I have that much presence?
멀어도, 지나갈게요. 모처럼이니까.|It’s far, but I’ll use it. Since it’s open.
차가워서, 기분 좋네요.|Nice and cool.
한 번 더, 물러날까요?|Should I back up and try again?''',
'jersey':'''감속은, 안 하는 주의입니다.|I don’t believe in slowing down.
뛰어와서, 못 멈춰요.|I ran here, so I can’t stop.
기록, 안 깎이고 끝났네요.|Didn’t lose any time there.
방금 건, 사진 판독이네요.|That’s a photo finish.
더, 과감해도 돼요.|You can cut it closer.
부정 출발이네요.|False start.
좋은, 골인이었습니다.|Great finish.
못 멈춘다고, 했잖아요.|I did say I couldn’t stop.''',
'hishi':'''생각을, 하고 있습니다.|I’m thinking about something.
문 앞에서는, 모자를 벗습니다.|I always take my hat off for a door.
자동은 좋네요. 신경 안 써도 되고.|Automatic is nice. No need to be polite.
수고하세요. 아, 기계한테 말했네.|Good work. Oh, I said that to a machine.
압니다. 얼굴이 무서운 거죠?|I know. It’s my scary face, isn’t it?
신경 쓰지 마세요. 기계시잖아요.|Don’t mind me. You’re a machine.
마침, 식히고 싶었습니다.|I needed something cold, actually.
이 유리, 매번 소리가 좋아요.|This glass always makes a nice sound.''',
'jii':'''옛날엔, 사람이 열었지요.|In the old days, a person opened these.
천천히 갑니다. 기계니까, 괜찮지요?|I’ll go slowly. You’re a machine, so that’s fine?
세상, 편해졌구먼.|How convenient things are now.
옛날 사람은, 이렇게 가깝지 않았어.|The old ones never cut it this close.
노인 취급은, 됐습니다.|No special treatment for my age, please.
열고 기다리면, 마음이 급해지는구먼.|Holding it open makes me feel rushed.
옛날 사람은, 안 부딪히게 했어요.|The old ones never let me hit it.
이런, 벌써 문 닫았나?|Oh, closed already?''',
'mensetsu':'''면접이라서, 자동으로 부탁드려요.|I have an interview. Automatic, please.
긴장해서, 똑바로밖에 못 걸어요.|I’m so nervous I can only walk straight.
방금 그 간격, 면접에서 얘기할게요.|I’ll bring up that timing in my interview.
이제 떨어져도, 문 탓은 못 하겠네.|Now I can’t blame the door if I fail.
아, 환영받고 있어.|Oh, I’m being welcomed.
마음이, 아직 안 열렸어요.|My heart isn’t open yet.
벌써, 떨어진 기분이에요.|I feel like I already failed.
덕분에, 넥타이가 반듯해졌어요.|At least that straightened my tie.''',
}
UI={
'自動ドアは自動です':('자동문은 자동입니다','Automatic Doors Are Automatic'),'自動ドアは':('자동문은','Automatic doors'),'自動です':('자동입니다','are automatic'),
'夜の店の入口。ガラスの扉をはさんで、中の人と客が向かい合っている':('밤의 가게 입구. 유리문을 사이에 두고 안쪽 사람과 손님이 마주 보고 있다','A shop entrance at night. A man inside and a customer face each other through the glass'),
'準備中':('준비 중','Getting ready'),'開店する':('영업 시작','Open the shop'),'もう一度、開店':('다시 영업 시작','Open again'),'読みこめませんでした':('불러오지 못했습니다','Couldn’t load'),
'声が出ます':('소리가 나요 (일본어 음성)','Voices on (in Japanese)'),'タップで、開ける。':('탭하면, 연다.','Tap to open.'),'鼻がつく、直前に。':('코가 닿기, 직전에.','Just before the nose touches.'),
'自動ドア':('자동문','Automatic door'),'お客さま':('손님','Customer'),'鼻':('코','nose'),'6人の鼻先まで、平均':('코끝까지, 6명 평균','Average distance to 6 noses'),
'つきました。50cmあつかいです。':('닿았습니다. 50cm로 칩니다.','Contact. Counts as 50 cm.'),'早すぎます。':('너무 빠릅니다.','Too early.'),'ほぼ、鼻です。':('거의, 코입니다.','That’s basically nose.'),'だいたい自動です。':('대체로 자동입니다.','Mostly automatic.'),'すこし、手動です。':('조금, 수동입니다.','A bit manual.'),
'いままでで、いちばん近いです。':('지금까지 중 가장 가깝습니다.','Your closest yet.'),'いちばん近いとき {0}':('가장 가까웠을 때 {0}','Your closest: {0}'),'今回は、記録になりません。':('이번에는 기록이 되지 않습니다.','No record this time.'),
'会社員':('회사원','Office worker'),'紫の人':('보라색 옷','Purple top'),'ももいろの人':('분홍 재킷','Pink jacket'),'ニットの人':('니트 원피스','Knit dress'),'パーカーの人':('후드티','Hoodie'),'ベージュの人':('베이지 옷','Beige knit'),'部長':('부장님','The boss'),'髪を結んだ人':('머리 묶은 사람','Ponytail'),'ジャージの人':('트레이닝복','Track suit'),'ひし形の人':('마름모 무늬','Argyle'),'おじいさん':('할아버지','Old man'),'面接の人':('면접 보는 사람','Interviewee'),
'自動ドアの中の人になって、客の鼻先まで平均{0}で開けました。「{1}」':('자동문 안의 사람이 되어, 손님 코끝까지 평균 {0}에서 열었습니다. “{1}”','I was the man inside an automatic door. I opened it an average of {0} from each customer’s nose. “{1}”'),
'更新しています':('업데이트하고 있습니다','Working on updates'),'自動ドアの電源を切らないでください':('자동문의 전원을 끄지 마세요','Don’t turn off your automatic door'),'ロボット':('로봇','Robot'),
'いちばん近かった鼻先':('가장 가까웠던 코끝','Closest nose'),'平均':('평균','Average'),
}
out={}
for w,t in T.items():
    a=[v[2] for v in V[w].values()];b=[l.split('|') for l in t.split('\n')];assert len(a)==len(b) and all(len(x)==2 for x in b),(w,len(a),len(b))
    for k,x in zip(a,b): out[k]=x
for k,x in UI.items(): out[k]=list(x)
open('../lang.js','w').write('// src/lang.py が作る。自動ドアは自動です：韓国語・英語（使い方は lib/tg-lang.js）。声は日本語のままで、字幕だけ訳す\nTGL.add('+json.dumps(out,ensure_ascii=False,indent=0)+", {title: ['자동문은 자동입니다', 'Automatic Doors Are Automatic']});\n")
for w in T:
    for v,l in zip(V[w].values(),T[w].split('\n')): print(v[2],'→',l)
