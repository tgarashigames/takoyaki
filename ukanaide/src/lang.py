"""韓国語・英語の字幕と画面の文から ../lang.js を作る。声は日本語のまま。  python lang.py
人ごと、場面ごと（voice.py の T と同じ順）に「韓国語|英語」で書く。数が合わなければ止まる"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); V = json.loads(re.search(r'window\.VOICE=(.*);', open(HERE+'/../voice.js').read(), re.S)[1])
T = {
't': '''s 죄송해요, 저도 모르게.|Sorry, couldn’t help it.
s 아, 내려왔습니다.|Ah. I’m back.
s 회의록은 적고 있어요.|I’m still taking the minutes.
s 요즘 몸이 가벼워서요.|I’ve been feeling light lately.
s 허리는 의자에 있었는데요.|My hips were on the chair, though.
S 방금 머리카락이 닿았어요.|My hair just touched it.
S 하마터면 회의록이 끊길 뻔했어요.|The minutes nearly stopped there.
S 앞머리에 천장 가루가 묻었어요.|There’s ceiling dust in my fringe.
f 아, 저 떠 있네요.|Oh, I’m floating.
f 신경 쓰지 말고 계속하세요.|Don’t mind me. Carry on.
f 이대로도 메모는 할 수 있어요.|I can take notes from here.
f 여기, 전파가 잘 터져요.|Great signal up here.
u 천장이 가까워요.|The ceiling’s close.
u 슬슬, 이에요.|Any moment now.
g 죄송해요, 지금 천장 안이에요.|Sorry, I’m inside the ceiling.
g 배선이 깔끔하네요.|The wiring’s very tidy.
g 여기서도 들려요.|I can still hear you.
e 다음에도 뜰 것 같아요.|I’ll probably float next time too.
e 오늘은 낮은 편이었어요.|Today was one of my lower days.''',
'k': '''s 실례했습니다.|Excuse me.
s 아뇨, 혼자서도 앉을 수 있었는데요.|I could have sat down myself.
s 듣고 있었어요. 들어서 이런 거예요.|I was listening. That’s why.
s 신발은 무사해요.|My shoes are fine.
s 어제보다는 잘 앉아 있어요.|I’m sitting better than yesterday.
S 정수리가 서늘했어요.|The top of my head went cold.
S 조금만 더 빨리 당겨 주세요.|A little sooner next time, please.
S 끝까지 보고만 계셨죠.|You were just watching, weren’t you.
f ‘방향성’이란 말만 들으면 안 돼요.|The word “direction” does it to me.
f 발이 안 닿아요.|I can’t reach the floor.
f 책상 위에 먼지가 있네요.|That table needs dusting.
f 전 회사에서는 안 떴어요.|I never floated at my last job.
u 저기, 천장이.|Um, the ceiling.
u 위에, 와요.|It’s right above me.
g 어두워요.|It’s dark.
g 전에도 누가 왔었네요, 여기.|Someone’s been here before.
g 이대로 참석할게요.|I’ll attend from here.
e 의자에 앉은 기분이 안 들어요.|I don’t feel like I ever sat.
e 천장 높은 회사로 갈걸.|Should’ve picked a place with high ceilings.''',
's': '''s 아이고, 미안합니다.|Ah, my apologies.
s 이 나이에 뜰 줄이야.|Floating, at my age.
s 무거운 편인데 말이죠.|And I’m on the heavy side.
s 으쌰.|Heave-ho.
s 건강검진에선 아무 말 없었어요.|Nothing came up at my check-up.
S 두피로 느꼈습니다.|I felt that on my scalp.
S 이미 각오는 했어요.|I’d already made my peace.
S 방금은 아슬아슬했네요.|That was a close one.
f 아, 시작됐네요.|Ah, here we go.
f 젊을 땐 더 높이 떴어요.|I went higher when I was young.
f 무릎은 편해요.|It’s easy on the knees.
f 집에서도 가끔 이래요.|This happens at home, too.
u 머리, 머리.|Head, head.
u 부딪힙니다, 저.|I’m going to hit it.
g 아, 그립네요.|Ah, this takes me back.
g 전구, 갈아 둘까요?|Shall I change the bulb?
g 익숙합니다.|I’m used to it.
e 허리엔 좋아요.|It’s good for the back.
e 다음 주엔 추를 가져올게요.|I’ll bring weights next week.''',
'y': '''s 네, 앉았습니다.|Yes, I’m seated.
s 자료는 안 놓쳤어요.|I kept hold of the handout.
s 번거롭게 해 드리네요.|Sorry for the trouble.
s 앉아 있는 줄 알았어요.|I thought I was sitting.
s 매번 죄송해요.|Sorry, every time.
S 방금 천장이랑 눈이 마주쳤어요.|The ceiling and I made eye contact.
S 머리 막 하고 온 건데요.|I’ve just had my hair done.
S 고맙긴 한데, 늦어요.|Thank you, but that was late.
f 자료 3페이지부터 떴어요.|I’ve been up since page three.
f 위쪽이 더 따뜻해요.|It’s warmer up here.
f 딸한테는 말 안 했어요.|I haven’t told my daughter.
f 말이 길어지면 올라가요.|Long talks make me rise.
u 슬슬 부탁드려요.|Now would be good.
u 이제 닿아요.|I’m about to touch.
g 천장 속, 의외로 넓네요.|It’s roomy in here, actually.
g 자료만 먼저 떨어뜨릴게요.|I’ll drop the handout down first.
g 이따 데리러 와 주세요.|Come and fetch me later.
e 다음엔 지하 회의실이 좋겠어요.|Could we use the basement next time?
e 떠 있던 시간, 야근으로 쳐 주나요?|Does floating count as overtime?''',
'i': '''s 정년 뒤에도 뜨는군요.|So one floats after retirement, too.
s 아니, 아직 앉을 수 있어요.|No, no, I can still sit.
s 실례.|Pardon me.
S 저승사자가 온 줄 알았어요.|I thought my time had come.
S 옛날엔 천장이 더 높았어요.|Ceilings used to be higher.
f 어라, 의자가 아래에.|Oh my, the chair’s down there.
f 창가 자리보다 좋네요.|Better than my old window seat.
u 천장님이 오시네요.|Here comes Mr. Ceiling.
g 조용해서 좋네요.|Nice and quiet.
g 여기 제 찻잔이 있네요.|My teacup’s up here.
e 다다음 달까지 계약입니다.|My contract runs two more months.''',
'n': '''s 예정엔 넣어 뒀어요.|It was on my calendar.
s 죄송해요, 체질이라.|Sorry, it’s how I’m built.
s 계속해 주세요.|Please, go on.
S 머리카락이 정전기로 붙었어요.|Static. My hair stuck to it.
S 방금 건 포스트잇 한 장 차이예요.|That was one sticky note away.
f 안건 2에서 이미 글렀어요.|Item two finished me off.
f 위에서 보면 다들 정수리네요.|From above, you’re all just crowns.
u 부딪혀요. 그냥요.|I’ll hit it. Quite simply.
g 천장 속에서 실례합니다.|Hello from above the ceiling.
g 배관에 인사했어요.|I bowed to a pipe.
e 회의록에는 안 적을게요.|I’ll leave this out of the minutes.''',
'h': '''s 경비는 안 내려와요. 제가 내려왔네요.|The budget didn’t come down. I did.
s 네, 착석.|Right. Seated.
s 이거, 매달 그러죠.|This is every month, isn’t it.
S 천장 수리비, 굳었네요.|That’s the repair budget still afloat.
S 방금 걸로 3천 엔 아꼈어요.|You just saved us 3,000 yen.
f 숫자가 가벼우면 이렇게 돼요.|Light figures do this to me.
f 영수증이 먼저 떴어요.|The receipts floated first.
u 수리비, 안 나와요.|Repairs aren’t covered.
g 아래층 사람입니다. 실례합니다.|I’m from downstairs. Pardon me.
g 이 바닥, 지난달에도 고쳤어요.|We fixed this floor last month, too.
e 붕 뜬 돈은 없습니다.|There’s no money floating around.''',
'o': '''s 죄송합니다, 기합으로 내려갈게요.|Sorry. Coming down by willpower.
s 영업이라, 그만.|I’m in sales. It happens.
s 복근은 쓰고 있어요.|I am using my core.
S 방금, 공격적이었네요.|Bold. I like it.
S 조금 더 갈 수 있었어요.|We could’ve pushed for more.
f 지금 오르고 있어요. 실적 말고요.|I’m going up. Not my sales. Me.
f 거래처에서도 이랬어요.|I did this at a client’s, too.
u 천장님, 실례합니다.|Ceiling, pardon the intrusion.
g 안녕하십니까, 아래층입니다.|Good afternoon. We’re from downstairs.
g 명함 놓고 가겠습니다.|I’ll leave my card.
e 다음엔 위층에서 계약 따올게요.|Next time I’ll close a deal up there.''',
'c': '''s 연수에서 안 배웠어요.|They didn’t cover this in training.
s 아, 앉아도 되나요?|Oh, am I allowed to sit?
s 저, 지금 떠 있었어요?|Was I floating just now?
S 방금 거, 평가에 들어가나요?|Does that go in my review?
S 무서웠어요. 진짜로.|That was scary. Honestly.
f 선배, 이거 어디서 멈춰요?|Where’s the off switch for this?
f 이거 산재 되나요?|Is this a workplace injury?
u 이거, 부딪히는 거죠?|I’m going to hit it, aren’t I.
g 죄송합니다, 신입 고바야시입니다.|Sorry. Kobayashi, I’m new.
g 위층은 냄새가 좋네요.|It smells nice up here.
e 동기네 회사는 안 뜬대요.|My friend’s company doesn’t float.''',
'w': '''s 아, 고, 고맙습니다.|Oh, th-thank you.
s 신발 벗겨지는 줄 알았어요.|I thought I’d lose a shoe.
s 아직 적응이 안 돼서요.|I’m still not used to it.
S 앞머리, 세이프예요.|My fringe is safe.
S 방금 위층 소리가 들렸어요.|I heard the people upstairs.
f 면접에서 안 뜬다고 했는데.|I said in the interview I didn’t float.
f 재택이면 방에서 뜰 수 있는데.|At home I could float in private.
u 어, 벌써 천장.|Oh. Ceiling already.
g 죄송해요, 발밑에서 실례합니다.|Sorry, down here by your feet.
g 의자 밑에 껌이 붙어 있어요.|There’s gum under this chair.
e 엄마한테 뭐라고 하지.|What do I tell my mum?''',
'd': '''s 벨트 매 둘게요.|I’ll put my belt on.
s 죄송함다, 점검 버릇이라.|Sorry, force of habit. Inspections.
s 바닥, 이상 없습니다.|Floor’s fine.
S 방금 그 판, 지난주에 갈았어요.|I replaced that panel last week.
S 치수, 딱 맞네요.|Perfect fit.
f 공조 좀 보고 올게요.|I’ll go check the air con.
f 회의 안 나와도 된댔는데.|They said I could skip this.
u 판 한 장, 나갑니다.|That’s one panel gone.
g 바닥판은 이따 고칠게요.|I’ll fix the floor later.
g 아래층 설비입니다.|Maintenance, from downstairs.
e 천장판, 이제 열 장밖에 없어요.|We’ve only ten panels left.''',
'a': '''s 어머, 미안해요.|Oh, do excuse me.
s 30년째 이래요.|Thirty years I’ve been like this.
s 차는 안 쏟았어요.|I didn’t spill the tea.
S 어머, 많이 늘었네.|My, you’re getting good at this.
S 옛날 사람은 더 아슬아슬했어.|The old crew cut it even closer.
f 슬슬 그럴 줄 알았어요.|I thought it might be time.
f 허리가 편해요, 이거.|It’s lovely for my back, this.
u 어머, 위에.|Oh. Above me.
g 그쪽, 차는 모자라지 않아요?|Have you enough tea up here?
g 어머, 부장님, 오늘 양말 좋네요.|Oh, nice socks today, boss.
e 내년에 퇴직이에요. 뜬 채로.|I retire next year. Still floating.''',
'b': '''L 에, 이번 분기는 가볍게 가려고 합니다.|This quarter, we keep things light.
L 방향성으로는, 좋은 느낌의 방향입니다.|Our direction is a good sort of direction.
L 시너지를, 이렇게, 부풀려서.|We take the synergy, and we inflate it.
L 자세한 건, 차차.|Details to follow, eventually.
L 여러분의 분위기를 소중히.|I value the air in this room.
L 일단 뛰면서 생각합시다.|Let’s run first and think on the way.
L 숫자는 일단 잊읍시다.|Let’s forget the numbers for now.
L 그건, 알아서 잘 부탁합니다.|Just make it nice. You know.
L 여러분, 두근두근합니까?|Is everybody excited?
L 이른바, 다음 스테이지입니다.|It is, so to speak, the next stage.
L 나머지는, 마음의 문제입니다.|The rest is a matter of spirit.
L 대충 말하면, 대충입니다.|Roughly speaking, it’s rough.
L 어제, 좋은 꿈을 꿨습니다.|I had a lovely dream last night.
L 저도 젊을 땐, 바람이었습니다.|When I was young, I was the wind.
L 바람이 잘 통하는 직장입니다.|We are an airy workplace.
L 다 함께, 위를 향합시다.|Let us all aim higher.
L 한 단계 높은 시점에서.|Let’s take a higher view.
L 발은, 나중에 땅에 닿습니다.|Our feet will find the ground later.
H 다음은, 예산 이야기입니다.|Next, the budget.
H 야근 수당 건입니다.|About the overtime pay.
H 지난달 적자 말인데요.|Regarding last month’s loss.
H 인사이동이 있습니다.|There will be transfers.
H 재검사 대상자가 있습니다.|Someone’s check-up needs a follow-up.
H 사장님이 지금 1층에 와 계십니다.|The president is downstairs now.
M 제 끈은, 신경 쓰지 마세요.|Please ignore my rope.
M 끈은, 총무팀이 잡고 있습니다.|General Affairs is holding the rope.
M 아래층, 들립니까?|Downstairs, can you hear me?
M 발밑에 사람이 있지만, 계속하겠습니다.|There are people at my feet. Moving on.
A 그럼, 회의를 시작하겠습니다.|Let’s begin the meeting.
Z 이상입니다. 앉은 채로, 해산해 주세요.|That’s all. Please remain seated, and leave.
R 오늘은 여러분, 발이 땅에 붙어 있었습니다.|Today, everyone stayed grounded.
R 조금, 들떠 있었네요.|We got a little carried away.
R 천장이 패었습니다.|The ceiling has dents.
R 천장이, 이제 없습니다.|There is no more ceiling.'''}
# まれに起きる演出（voice.py の XT と同じ名前）
X = '''kxsaka0 머리가 아래예요.|My head’s at the bottom.
kxsaka1 피가 쏠려요.|The blood’s rushing to my head.
kxsaka2 신발이 먼저 닿겠네요.|My shoes will get there first.
ixsaka0 거꾸로도 괜찮네요.|Upside down isn’t bad, either.
ixsaka1 동전이 전부 떨어졌어요.|All my change fell out.
ixsaka2 찻잔은 무사합니다.|The teacup is safe.
nxsaka0 가마가 아래예요.|My crown is facing down.
nxsaka1 안건이 거꾸로 읽혀요.|I can read the agenda backwards.
nxsaka2 거꾸로지만, 참석 중입니다.|Upside down, but present.
bxsaka0 방향은 자유입니다.|Any way up is fine.
sxisu0 앉아 있습니다.|I am seated.
sxisu1 착석한 그대로입니다.|I have not left my seat.
sxisu2 좋은 의자네요.|It’s a good chair.
sxisu3 저는 앉아 있는 거예요.|For the record, I’m sitting.
bxisu0 앉아 있다면, 괜찮겠죠.|If you’re seated, I’ll allow it.
yxtukue0 책상이, 올라가네요.|The table’s going up.
bxtukue0 책상은, 자유롭게 두세요.|Let the table do as it likes.
bxtukue1 책상도, 앉았습니다.|The table is seated, too.
txtukue0 쓰기 편한 높이를 지났어요.|It’s past a good writing height.
bxteiden0 정전입니다. 안 보이지만, 계속하겠습니다.|A power cut. I can’t see, but I’ll go on.
hxteiden0 전기 요금은 냈습니다.|I did pay the electricity bill.
kxteiden0 지금, 발, 닿아 있나요?|Are our feet on the floor right now?
dxteiden0 네, 켜졌습니다.|Right, lights are on.
bxneru0 그러니까, 방향성이라는 것은.|So, what we call direction is…
bxneru1 쿨. …쿨.|Zzz. …Zzz.
bxneru2 라는, 꿈을 꿨습니다.|…is what I dreamed.
txneru0 부장님, 주무세요.|The boss is asleep.
kxneru0 쉿. 지금, 다들 내려가고 있어요.|Shh. We’re all coming down.
bxhimo0 아, 끈이 끊어졌습니다.|Ah. My rope has snapped.
bxhimo1 이대로, 천장에서 계속하겠습니다.|I’ll carry on from the ceiling.
bxhimo2 총무팀에 연락해 주세요.|Someone call General Affairs.
bxhimo3 이상입니다. 저는, 여기 있겠습니다.|That’s all. I’ll be up here.
txhimo0 부장님, 떠 계세요.|Boss, you’re floating.
sxhimo0 전임 부장님도 이랬어요.|The last boss went the same way.
bxissei0 아래층, 인사 부탁드립니다.|Downstairs, please say hello.
bxissei1 전원, 오셨군요.|Ah, you all came.
pxsizumu0 실례합니다, 위의 위층에서 왔습니다.|Excuse me. I’m from two floors up.
pxsizumu1 저희 회의는, 가라앉거든요.|Our meetings sink, you see.
pxsizumu2 아, 끌어 올려 주네요.|Ah, they’re pulling me back up.
pxsizumu3 아이고, 밀어 주시고, 감사합니다.|Oh, thank you for the push.
kxsizumu0 위에서도 오는군요.|They come from above, too.
bxsizumu0 가라앉는 회의는, 좋지 않네요.|A sinking meeting is no good.
bxgyaku0 그럼, 회의를 시작하겠습니다. 떨어지지 마세요.|Let’s begin. Please do not fall.
bxgyaku1 오늘은, 건물이 거꾸로입니다.|The building is upside down today.
bxgyaku2 이상입니다. 떨어지지 않게, 해산해 주세요.|That’s all. Leave without falling, please.
txgyaku0 아, 떨어지고 있네요, 저.|Oh, I’m falling.
kxgyaku0 바닥이 위예요.|The floor’s up there.
sxgyaku0 떨어지는 건 처음이에요.|This is my first time falling.
axgyaku0 차는 안 쏟았어요.|The tea hasn’t spilled.
bxkaisou0 이 회의는, 전 240개 층에서 진행 중입니다.|This meeting is being held on all 240 floors.
bxkaisou1 전 층, 이상입니다.|All floors, that is all.
txkai0 그럼, 부장 회의를 시작하겠습니다.|Let’s begin the bosses’ meeting.
txkai1 부장님이, 많네요.|That’s a lot of bosses.
txkai2 부장님, 앉아 주세요.|Boss, please sit down.
txkai3 오늘은, 제가 끈 담당입니다.|I’m on the rope today.
txkai4 이상입니다. 부장님들은, 해산해 주세요.|That’s all. Bosses, you may leave.
bxkai0 붕 떠 있네요, 저.|I do seem to be floating.
bxkai1 방향성은, 위입니다.|The direction is up.
bxkai2 일단, 앉겠습니다.|I’ll sit, for now.
bxkai3 좋은 공격이네요.|Bold. I like it, team.
bxkai4 천장에도, 바람을.|Let’s air out the ceiling, too.
bxkai5 저도, 그렇게 생각합니다.|I think so too.
bxkai6 저에게, 찬성입니다.|I agree with me.
bxkai7 그 건은, 저에게 물어보세요.|Ask me about that one.
bxkai8 제 말이, 맞습니다.|I’m quite right.
bxchokki0 이상입니다. 오늘은, 이대로 바로 퇴근해 주세요.|That’s all. Please go straight home from here.
bxchokki1 그럼, 다음 주에.|Well then, see you next week.
txchokki0 먼저, 실례하겠습니다.|I’ll be off, then.
kxchokki0 수고하셨습니다.|Good work today.
cxchokki0 저희 집, 저쪽이에요.|My place is that way.
yxchokki0 저녁밥, 안 늦겠네요.|I’ll make it home for dinner.
sxchokki0 아, 우리 집이 보여요.|Oh, I can see my house.
axchokki0 빨래 걷어야겠네.|I must bring the washing in.
bxfutu0 그럼, 평범한 회의를 시작하겠습니다.|Let’s begin an ordinary meeting.
bxfutu1 오늘은, 평범한 회의였습니다.|Today was an ordinary meeting.
txfutu0 네, 무슨 일이세요?|Yes? What is it?
kxfutu0 앉아 있는데요.|I am sitting.
ixfutu0 깨어 있습니다.|I’m awake.
nxfutu0 회의 중입니다.|We’re in a meeting.
sxfutu0 앉아 있어요, 평범하게.|I’m sitting. Normally.
yxfutu0 자료, 필요하세요?|Do you need a handout?
hxfutu0 착석해 있습니다.|I am seated, yes.
oxfutu0 무슨 용건이신가요?|How can I help?
cxfutu0 저, 앉아 있어요.|I’m sitting down.
wxfutu0 어, 왜요?|Um, what is it?
dxfutu0 의자도, 이상 없습니다.|Chair’s fine, too.
axfutu0 어머, 차?|Oh, tea?
bxanata0 저기, 그쪽 분도, 떠 있습니다.|Excuse me. You’re floating, too.
bxanata1 착석해 주셔서, 감사합니다.|Thank you for sitting down.
bxanata2 천장에, 닿으셨네요.|You’ve hit the ceiling.
txanata0 그쪽, 천장이 가까워요.|You’re close to the ceiling.
kxanata0 지금 화면을 누르면, 앉을 수 있어요.|Tap the screen now and you’ll sit.
sxanata0 처음이세요, 뜨는 거?|First time floating?'''
W = {}
for l in X.split('\n')+[f'{c}xissei{i} '+t for c in 'hocwda' for i, t in enumerate(('안녕하십니까.|Good afternoon.', '실례하겠습니다.|Pardon us.'))]: k, r = l.split(' ', 1); W[V[k][2]] = r.split('|')
XK = {k for k in V if k[1] == 'x'}; assert not [k for k in XK if V[k][2] not in W], [k for k in XK if V[k][2] not in W]
for w, s in T.items():
    n = {}
    for l in s.split('\n'):
        c, r = l.split(' ', 1); i = n.get(c, 0); n[c] = i+1; ko, en = r.split('|'); W[V[f'{w}{c}{i}'][2]] = [ko, en]
    for c in {k[1] for k in V if k[0] == w and k[1] != 'x'}: assert n.get(c, 0) == sum(k[:2] == w+c for k in V), (w, c, n)
UI = {
 '上の上の階の人': ['위의 위층 사람', 'Two floors up'], '下の階の全員': ['아래층 전원', 'Everyone downstairs'], '全階の部長': ['전 층의 부장', 'The boss, every floor'], 'あいさつ中': ['인사 중', 'Greeting'], 'だれも浮きませんでした。': ['아무도 뜨지 않았습니다.', 'Nobody floated.'], '45秒の会議で、社員12人がだれも浮きませんでした。': ['45초 회의에서, 직원 12명이 아무도 뜨지 않았습니다.', 'In a 45-second meeting, none of the twelve staff floated.'],
 '会議中は': ['회의 중에는', 'Please do not'], '浮かないで': ['떠오르지 ', 'float '], 'ください': ['말아 주세요', 'during meetings'], '会議中は浮かないでください': ['회의 중에는 떠오르지 말아 주세요', 'Please Do Not Float During Meetings'],
 '会議を始める': ['회의 시작', 'Start meeting'], '次の会議へ': ['다음 회의로', 'Next meeting'], '声が出ます': ['소리가 나요 (일본어 음성)', 'Voices on (in Japanese)'],
 '天井につく直前に、タップ。': ['천장에 닿기 직전에, 탭.', 'Tap just before the ceiling.'], 'ぎりぎりほど、点が高い。': ['아슬아슬할수록, 점수가 높다.', 'The closer, the more points.'],
 '残り': ['남은 시간', 'Left'], '点': ['점', 'Score'], '{0}秒': ['{0}초', '{0}s'], '{0}点': ['{0}점', '{0} pts'], '{0}回': ['{0}번', '{0}'], '今日の会議': ['오늘의 회의', 'Today’s meeting'],
 '3cm以内': ['3cm 이내', 'Within 3cm'], '最短': ['최단', 'Closest'], '天井に入った': ['천장에 들어감', 'In the ceiling'], 'いままでの最高 {0}': ['지금까지 최고 {0}', 'Your best: {0}'], 'いままでで、いちばん高いです。': ['지금까지 중 최고입니다.', 'Your best yet.'],
 '社員12人が、次々に浮きました。': ['직원 12명이 잇따라 떴습니다.', 'Twelve staff kept floating.'],
 '会議中に浮く社員12人を、天井につく直前に座らせました。{0}。天井に入ったのは{1}回です。': ['회의 중에 떠오르는 직원 12명을, 천장에 닿기 직전에 앉혔습니다. {0}. 천장에 들어간 건 {1}번입니다.', lambda: 0],
 '田中': ['다나카', 'Tanaka'], '鈴木': ['스즈키', 'Suzuki'], '井上': ['이노우에', 'Inoue'], '中村': ['나카무라', 'Nakamura'], '佐藤': ['사토', 'Sato'], '山本': ['야마모토', 'Yamamoto'], '高橋': ['다카하시', 'Takahashi'], '伊藤': ['이토', 'Ito'], '小林': ['고바야시', 'Kobayashi'], '渡辺': ['와타나베', 'Watanabe'], '設備の吉田': ['설비팀 요시다', 'Yoshida, maintenance'], '加藤': ['가토', 'Kato'], '部長': ['부장', 'The boss'],
 '2階建ての会議室の切り口。社員が6人ずつ長机に並び、上の階の奥で部長がひもにつながれて浮いている': ['2층 회의실의 단면. 직원이 6명씩 긴 책상에 앉아 있고, 위층 안쪽에 부장이 끈에 묶여 떠 있다', 'A cutaway of two meeting rooms, six staff at each table, with the boss floating upstairs on a rope'],
}
UI['会議中に浮く社員12人を、天井につく直前に座らせました。{0}。天井に入ったのは{1}回です。'][1] = 'Twelve staff kept floating up during the meeting. I sat them down just before the ceiling. {0}. Times someone went through it: {1}.'
clash = set(UI) & set(W); assert not clash, clash
j = lambda d: ',\n'.join('  '+json.dumps(k, ensure_ascii=False)+': '+json.dumps(v, ensure_ascii=False) for k, v in d.items())
open(HERE+'/../lang.js', 'w').write('// 会議中は浮かないでください：韓国語・英語。src/lang.py が作る。声は日本語のままで、字幕だけ訳す\nTGL.add({\n'+j(UI)+',\n  // 字幕\n'+j(W)+'\n}, {title: '+json.dumps(UI['会議中は浮かないでください'], ensure_ascii=False)+'});\n'); print(len(W), len(UI))
