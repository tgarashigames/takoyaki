# 韓国語・英語の字幕。voice.js の順（人ごと、種類ごと）に「韓国語|英語」で書き、../lang.js を作る（kata/src で python3 lang.py）。声は日本語のまま
import json,re
V=json.loads(re.search(r'window\.VOICE=(.*);',open('../voice.js').read(),re.S)[1])
T={
'kaisha':'''전구를 갈아야 해서, 어깨 좀 빌리겠습니다.|I need to change a light bulb. May I borrow your shoulders?
네, 늘 신세 지고 있습니다.|Hello, yes. Always a pleasure.
지금요? 괜찮습니다.|Right now? Yes, I can talk.
네, 올라탄 사람은 한 명입니다.|Yes, just the one person on me.
사다리는, 있습니다.|We do own a ladder.
아뇨, 지금 어깨가 좀 꽉 차서요.|Sorry, my shoulders are booked at the moment.
네, 제가 맨 밑입니다.|Yes, I’m entry level.
목소리가 멀다고요? 위에 계신 분 아닐까요.|I sound far away? That may be someone higher up.
다음 주라면 비어 있습니다. 아마, 어깨도요.|I’m free next week. So are my shoulders, probably.
네, 전구입니다. 딱 하나요.|Yes, a light bulb. Just one.
경비는, 0원입니다.|It costs the company nothing.
아뇨, 안 무겁습니다. 익숙해지면요.|No, not heavy. You get used to it.
가족한테도, 그렇게 말합니다.|That’s what I tell my family, too.
네, 늘었습니다. 또.|Yes, we’ve grown. Again.
인원수는, 윗분께 물어보세요.|For headcount, please ask upper management.
통화 대기로 할까요? 저는 못 움직여서요.|Shall I hold? I’m not going anywhere.
네, 어둡습니다. 전구가 나가서요.|Yes, it’s dark. The bulb is out.
죄송합니다.|I’m terribly sorry.
아뇨, 저야말로.|No, no, my fault.
송구합니다.|Much obliged.
실례했습니다.|Do excuse me.
감사합니다.|Thank you so much.
네. 방금, 혼자가 됐습니다.|Yes. I work alone now.
아뇨, 방금 그건, 윗분들 소리입니다.|Oh, that noise was upper management.
네. 어깨가, 비었습니다.|Yes. My shoulders just opened up.
네, 전구는, 아직입니다.|Yes. Still no bulb.
전화 바꿨습니다. 접니다.|Thank you for holding. It’s me.
네. 방금, 제가, 제 위에 오셨습니다.|Yes. I have just arrived on top of me.
아, 켜졌습니다.|Oh, it’s on.
아, 꺼졌습니다.|Oh, it’s off.
네, 천장이, 먼저 왔습니다.|Yes, the ceiling came to us.
아, 가셨습니다.|Oh, it left.
네, 전원이, 담당하겠습니다.|Yes, all of us will take your call.
네, 전구는 켜졌습니다. 계속하겠습니다.|Yes, the bulb is done. We’ll keep going.
바닥 전구를, 갈러 왔습니다.|I’m here to change the bulb on the floor.
방금, 윗분과, 눈이 마주쳤습니다.|I just saw eye to eye with upper management.
죄송합니다, 나가서 받겠습니다.|Sorry, let me take this outside.
네, 밖입니다. 윗분들은, 그대로입니다.|Yes, I’m outside. Upper management stayed up.
네. 방금, 안에서, 뭔가 떨어졌습니다.|Yes. Something just fell, inside.''',
'murasaki':'''어깨, 빌리겠습니다.|May I borrow your shoulders?
구두는, 벗었습니다.|I took my heels off.
아, 어깨 좋다.|Oh, nice shoulders.
제가 좀, 오른쪽에 살아요.|I live slightly to the right.
어라. 천장, 이사 갔어요?|Huh. Did the ceiling move out?
아래에 있는 저한테, 안부 전해 주세요.|Say hi to the me down there.
죄송합니다.|I’m terribly sorry.''',
'momo':'''실례하겠습니다.|Excuse me.
어깨 좀 빌릴게요. 돌려드립니다.|Borrowing your shoulders. I’ll return them.
우리 집 의자보다, 편하네요.|Comfier than my chair at home.
어머, 반쯤, 삐져나왔네.|Oh my, half of me is off the edge.
조금만 더, 가면 되는데.|We’re so close, too.
어머, 아까도 계셨죠, 저.|Oh, I was here earlier, wasn’t I.
죄송합니다.|I’m terribly sorry.''',
'parka':'''저, 가벼운 편, 이에요.|Um, I’m on the lighter side.
진짜, 올라가도 돼요?|Am I really allowed up here?
아, 받아, 들여졌다.|Oh. I’ve been accepted.
아아, 역시, 빗나갔어.|Yeah. I knew I’d miss.
천장이, 저를 피해요.|The ceiling is avoiding me.
또, 와 버렸어요.|I, uh, came back.
죄송합니다.|I’m terribly sorry.''',
'beige':'''어깨, 잘 쓰겠습니다.|I’ll take those shoulders.
아래는, 안 보는 주의입니다.|I don’t look down. On principle.
나쁘지 않은, 어깨네요.|Not bad, as shoulders go.
빗나간 게 아니라, 각도입니다.|That’s not off. It’s an angle.
도망갔네요, 천장.|The ceiling fled.
제 위에, 저. 전망 좋네요.|Me, on top of me. What a view.
죄송합니다.|I’m terribly sorry.''',
'musubi':'''어깨 빌릴게요.|Borrowing the shoulders.
이거, 사다리 쓰면, 안 돼요?|Couldn’t we just use a ladder?
우와, 딱, 맞네.|Whoa. Perfect fit.
앗, 살짝 빗나갔어요.|Oops, a bit off.
천장이, 의욕이 있네요.|That ceiling’s got ambition.
아까 그 저, 잘 있었어요?|How was the last me doing?
죄송합니다.|I’m terribly sorry.''',
'jersey':'''어깨, 쓰겠습니다.|Using your shoulders.
올라가는 건, 잘합니다.|Climbing is my event.
착지, 성공했습니다.|Stuck the landing.
감점, 이네요.|That’s a deduction.
천장이, 아까보다 머네요.|The ceiling was closer before.
두 바퀴째입니다.|Second lap.
죄송합니다.|I’m terribly sorry.''',
'hishi':'''계십니까.|Anybody home?
무릎은, 접어 왔습니다.|I folded my knees in advance.
편안하네요. 높은데도.|Cozy. For this altitude.
나이테가, 어긋났습니다.|My tree rings are off-center.
저 전구, 아직도, 나가 있네요.|That bulb is still out, I see.
제 위는, 마음이 안 놓이네요.|I don’t feel at ease on top of myself.
사다리를, 가져왔습니다.|I brought a ladder.
사용법은, 맞습니다.|I am using it correctly.
죄송합니다.|I’m terribly sorry.''',
'jii':'''늙은이는, 위가 좋지.|At my age, the top is best.
영, 차.|Up we go.
손주가, 된 기분이네.|I feel like a grandchild.
이런, 허리가, 먼저 도착했네.|Oh, my back got here first.
옛날엔, 더 낮았는데 말이야.|Ceilings were lower in my day.
내가, 아까도 올라왔던가.|Did I climb up already today?
오늘은, 내 날이구먼.|Today is my day, it seems.
나야.|It’s me.
나도, 나야.|I’m me, too.
어느, 나 말인가.|Which me do you mean?
아래쪽 나는, 잘 있나.|Is the lower me doing well?
큰 쪽의, 나야.|I’m the larger me.
어깨, 모자라지 않나.|Will there be enough shoulder?
죄송합니다.|I’m terribly sorry.''',
'mensetsu':'''실례합니다. 어깨에, 지원합니다.|Excuse me. I’m applying for the shoulders.
노크는, 했습니다.|I did knock.
아, 합격, 인가요?|Oh. Am I hired?
긴장해서, 빗나갔습니다.|I was nervous. I missed.
제 목표가, 너무 높았습니다.|I aimed too high.
2차 면접, 이군요.|Ah, the second interview.
죄송합니다.|I’m terribly sorry.''',
'naka':'''부하의 어깨를, 빌리지.|I’ll lean on my staff.
직급 순서는, 아니군.|So we’re not stacked by rank.
승진한, 기분이야.|This feels like a promotion.
방금 건, 승인한 적 없네.|I did not approve that.
목표치가, 올랐군.|They raised the target.
부장이, 두 명이군.|There are two of me. Who’s in charge?
아, 벌써, 갈아 뒀네.|Oh, I already changed it.
죄송합니다.|I’m terribly sorry.''',
}
UI={
'電球を替えるので、肩をお借りします':('전구를 갈아야 해서, 어깨 좀 빌리겠습니다','May I Borrow Your Shoulders?'),
'電球を替えるので、':('전구를 갈아야 해서,','I need to change a light bulb.'),'肩をお借りします':('어깨 좀 빌리겠습니다','May I borrow your shoulders?'),
'肩を借りる':('어깨 빌리기','Borrow a shoulder'),'もう一度、借りる':('한 번 더 빌리기','Borrow again'),'準備中':('준비 중','Loading'),'読みこめませんでした':('불러오지 못했습니다','Couldn’t load'),
'頭が、赤いひもの真下に来たら、':('머리가 빨간 끈 바로 아래에 오면,','When the head is right under the red cord,'),'タップで、乗せる。':('탭해서, 태운다.','tap to seat the next one.'),
'声が出ます':('일본어 음성이 나옵니다','Voices in Japanese'),
'公民館の部屋。電話中の会社員の肩に、人が次々と肩車で乗っている。上に切れた電球がある':('마을 회관의 방. 통화 중인 회사원의 어깨에 사람들이 차례로 목말을 타고 있다. 위에는 나간 전구가 있다','A community hall. People are stacked on the shoulders of an office worker who is on the phone. Above them is a dead light bulb'),
'いちばん下の人':('맨 밑 사람','Man at the bottom'),'紫の人':('보라색 옷','Purple'),'ももいろの人':('분홍색 옷','Pink'),'パーカーの人':('후드티','Hoodie'),'ベージュの人':('베이지 옷','Beige'),'部長':('부장님','The boss'),'髪を結んだ人':('머리 묶은 사람','Ponytail'),'ジャージの人':('트레이닝복','Track suit'),'ひし形の人':('마름모 무늬','Argyle'),'おじいさん':('할아버지','Old man'),'面接の人':('면접 보는 사람','Interviewee'),
'（電話中）':(' (통화 중)',' (on the phone)'),'天井の人':('천장 사람','Man on the ceiling'),'通りがかりの人':('지나가던 사람','Passerby'),'上に来た人（電話中）':('위에 온 사람 (통화 중)','New man on top (on the phone)'),'全員（電話中）':('전원 (통화 중)','Everyone (on the phone)'),
'ぴったり':('딱 맞음','Dead center'),'右に{0}cm、ずれた':('오른쪽으로 {0}cm 빗나감','{0}cm too far right'),'左に{0}cm、ずれた':('왼쪽으로 {0}cm 빗나감','{0}cm too far left'),
'{0}人':('{0}명','{0} people'),'{0}人で、ここまで':('{0}명이서, 여기까지','{0} people got this far'),'{0}人で肩車':('{0}명이 목말','{0} people, stacked'),
'いままでで、いちばん高いです。<br>電球は、まだです。':('지금까지 중 가장 높습니다.<br>전구는, 아직입니다.','Your highest yet.<br>Still no bulb.'),
'いままでで、いちばん高いです。<br>電球は、もう、ついています。':('지금까지 중 가장 높습니다.<br>전구는, 이미 켜져 있습니다.','Your highest yet.<br>The bulb is already on.'),
'いちばん高いとき {0}':('가장 높았을 때 {0}','Your highest {0}'),'電球は、まだです。':('전구는, 아직입니다.','Still no bulb.'),
'電球を替えるために{0}人で肩車して、{1}mまで行きました。':('전구를 갈려고 {0}명이 목말을 타서, {1}m까지 올라갔습니다. ','{0} people stood on shoulders to change one light bulb. We got to {1}m. '),
}
out={}
for w,t in T.items():
    a=[v[2] for v in V[w].values()];b=[l.split('|') for l in t.split('\n')];assert len(a)==len(b) and all(len(x)==2 for x in b),(w,len(a),len(b))
    for k,x in zip(a,b): out[k]=x
assert set(T)==set(V)
for k,x in UI.items(): out[k]=list(x)
open('../lang.js','w').write('// src/lang.py が作る。電球を替えるので、肩をお借りします：韓国語・英語（使い方は lib/tg-lang.js）。声は日本語のままで、字幕だけ訳す\nTGL.add('+json.dumps(out,ensure_ascii=False,indent=0)+", {title: ['전구를 갈아야 해서, 어깨 좀 빌리겠습니다', 'May I Borrow Your Shoulders? I Need to Change a Light Bulb']});\n")
