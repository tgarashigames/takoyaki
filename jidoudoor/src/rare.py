# たまに起きる演出のせりふ。声・字幕（日本語、韓国語、英語）をここだけに書く。声の番号は voice.py の L のもの
#   python rare.py <作業フォルダ> <part> <n> → wav / python rare.py <作業フォルダ> → ../a/r-<演出>.mp3 と ../rarev.js
# 場面: a=歩いてくる間 g=ちょうどよく開いた e=早すぎた（なければ g） h=ぶつかった（なければふだんのせりふ） ほかは rare.js が名前で呼ぶ
# 「声@人」の声は、画面の人とちがう声を借りるとき。robo は春日部つむぎの声を、機械の音にする
import json,os,sys,wave,subprocess
import numpy as np
T='''
# ---- 4回に1回
back a musubi うしろむきで、失礼します。>後ろ向きで、失礼します。|뒤로 걸어서, 실례합니다.|Excuse me, coming in backwards.
back a naka 後頭部を、確認しました。|뒤통수를, 확인했습니다.|Back of head confirmed.
back g musubi これなら、鼻は、安全です。|이러면, 코는 안전하죠.|This way my nose stays safe.
back g naka 鼻が、うしろに、あります。>鼻が、後ろに、あります。|코가, 뒤쪽에 있습니다.|The nose is on the far side.
back h musubi 後頭部にも、気持ちは、あります。|뒤통수에도, 마음은 있어요.|The back of my head has feelings too.
back h naka 鼻では、なかったので。|코가, 아니어서요.|It wasn’t a nose.
mini a bucho 小さくても、部長です。|작아도, 부장입니다.|Small, but still the boss.
mini a naka 反応が、小さいです。|반응이, 작습니다.|The signal is small.
mini g bucho 足もとにも、気がつく。いい機械です。|발밑까지 살피는군. 좋은 기계입니다.|It notices things at foot level. Good machine.
mini g naka 大きさは、見ていません。赤外線なので。|크기는, 안 봅니다. 적외선이라서요.|I don’t see size. It’s infrared.
mini h bucho 小さい音で、ぶつかりました。|작은 소리로, 부딪혔습니다.|I hit it with a small sound.
mini h naka 大きめの、虫かと、思いました。|큰 벌레인 줄, 알았습니다.|I took you for a large insect.
oyako a hishi 見てごらん。機械だよ。|보렴. 기계란다.|Look. It’s a machine.
oyako a naka 機械です。|기계입니다.|I am a machine.
oyako g hishi 手を、振ってごらん。機械だけど。|손 흔들어 보렴. 기계지만.|Give it a wave. Even though it’s a machine.
oyako g naka 振り返しません。機械なので。|저는 안 흔듭니다. 기계라서요.|I won’t wave back. Machine.
oyako h hishi いまのが、社会だよ。|방금 그게, 사회란다.|And that, little one, is society.
oyako h naka 社会では、ありません。ガラスです。|사회가 아닙니다. 유리입니다.|That was not society. That was glass.
futago a nitto ふたごですけど、ドアは、ひとつで、けっこうです。>双子ですけど、ドアは、1つで、けっこうです。|쌍둥이지만, 문은 하나면 됩니다.|We’re twins, but one door is fine.
futago a naka 二重に、見えています。故障かも、しれません。|겹쳐 보입니다. 고장일지도 모릅니다.|I’m seeing double. Possibly a fault.
futago g nitto いま、どっちの鼻で、開きました？|방금, 어느 쪽 코로 열렸어요?|Whose nose did it open for?
futago g naka 平均の、鼻です。|평균의 코입니다.|The average nose.
futago h nitto 痛いのも、半分ずつです。|아픈 것도, 반씩이에요.|We split the pain evenly.
futago h naka 二回ぶん、鳴りました。>2回分、鳴りました。|두 번 치, 울렸습니다.|That made two impacts’ worth of sound.
sumaho a parka いま、このドアの、口コミ、書いてます。|지금, 이 문 리뷰 쓰고 있어요.|I’m writing a review of this door.
sumaho a naka 前を、見てください。機械からの、お願いです。|앞을 봐 주세요. 기계의 부탁입니다.|Please look ahead. A machine is asking.
sumaho g parka 星、よっつ。人の気配が、しました。>星4つ。人の気配が、しました。|별 네 개. 인기척이 났어요.|Four stars. Felt like a person was there.
sumaho g naka 気のせいの、ぶんも、星を、ください。>気のせいの分も、星を、ください。|기분 탓인 만큼도, 별을 주세요.|Please add a star for your imagination.
sumaho h parka 星、ひとつ。鼻が、なくなりかけました。>星1つ。鼻が、なくなりかけました。|별 한 개. 코가 없어질 뻔했어요.|One star. Nearly lost my nose.
sumaho h naka 返信、します。ガラスは、無事です。|답글 답니다. 유리는 무사합니다.|Owner’s reply: the glass is fine.
wasure a kaisha お世話に、なっております。|안녕하십니까.|Good evening, as always.
wasure x1 kaisha あ、財布。|아, 지갑.|Ah, my wallet.
wasure x2 kaisha 持ってました。|갖고 있었네요.|I had it all along.
wasure g kaisha 二回、来たことに、なりますか。>2回、来たことに、なりますか。|두 번 온 셈이 되나요?|Does that count as two visits?
wasure g naka 一回です。一往復半です。>1回です。1往復半です。|한 번입니다. 한 왕복 반입니다.|One visit. One and a half round trips.
wasure e naka 帰るほうにも、開いてしまいました。|돌아가는 쪽에도, 열리고 말았습니다.|I also open for people leaving, it seems.
knock a mensetsu 入る前に、三回、たたきます。面接なので。>入る前に、3回、叩きます。面接なので。|들어가기 전에, 세 번 두드립니다. 면접이라서요.|I’ll knock three times first. Interview habit.
knock x1 naka どうぞ。……自動です。|들어오세요. ……자동입니다.|Come in. …It’s automatic.
knock g mensetsu 失礼します。……あ、ドアの、人。|실례합니다. ……아, 문 사람.|Excuse me. …Oh. The door person.
knock g naka 人では、ありません。お座りください。|사람이 아닙니다. 앉으세요.|Not a person. Please have a seat.
knock h mensetsu 四回目は、鼻で、たたきました。>4回目は、鼻で、叩きました。|네 번째는, 코로 두드렸습니다.|The fourth knock was my nose.
knock h naka 採用です。|채용입니다.|You’re hired.
miru a murasaki 中に、人、いますよね。|안에, 사람 있죠?|There’s a person in there, right?
miru x1 naka いません。|없습니다.|There is not.
miru g murasaki いま、いませんって、言いましたよね。|방금, 없다고 말했죠?|You just said “there is not.”
miru g naka 録音です。|녹음입니다.|That was a recording.
miru h murasaki 近くで見ても、やっぱり、人でした。|가까이서 봐도, 역시 사람이네요.|Even up close, definitely a person.
miru h naka 近くで見ると、だいたい、人に見えます。|가까이서 보면, 대체로 사람처럼 보입니다.|Up close, most things look like people.
dougyou a jii 駅前の、エレベーターの、中の者です。|역 앞 엘리베이터의, 안쪽 사람입니다.|I’m the man inside the elevator by the station.
dougyou a naka お疲れさまです。機械どうし。>お疲れさまです。機械同士。|수고 많으십니다. 기계끼리.|Good evening. Machine to machine.
dougyou g jii いい、横開きですなあ。うちは、たて、なので。>いい、横開きですなあ。うちは、縦なので。|좋은 옆걸음이구먼. 우리는 위아래라서.|Lovely sideways action. Ours goes up and down.
dougyou g naka 縦は、腰に、来ますよね。機械的に。|위아래는, 허리에 오죠. 기계적으로.|Up and down is hard on the back. Mechanically.
dougyou h jii うちは、ぶつかる前に、落ちるんですわ。|우리는, 부딪히기 전에 떨어진다우.|At ours, you fall before you can hit anything.
dougyou h naka 点検に、行かせてください。|점검하러, 가게 해 주세요.|Please let me come and inspect it.
shinobi a beige 気づかれずに、入れたことが、ありません。|안 들키고 들어간 적이, 없어요.|I’ve never once got in unnoticed.
shinobi a naka 気づいて、いません。|눈치채지, 못했습니다.|I have not noticed you.
shinobi g beige なんで、わかったんですか。|어떻게 알았어요?|How did you know?
shinobi g naka ずっと、正面に、いました。|계속, 정면에 계셨습니다.|You were directly in front of me.
shinobi h beige 最後まで、気づかれませんでした。|끝까지, 안 들켰어요.|Made it all the way unnoticed.
shinobi h naka 気づかないふりが、うますぎました。|모르는 척을, 너무 잘했습니다.|I was too good at pretending.
dash a jersey あと五秒で、セールが、終わります！>あと5秒で、セールが、終わります！|5초 뒤면, 세일이 끝나요!|The sale ends in five seconds!
dash g jersey 一秒、あまりました！>1秒、余りました！|1초, 남았어요!|One second to spare!
dash g naka 店内は、走らないで、ください。|매장 안에서는, 뛰지 말아 주세요.|No running inside the store, please.
dash h jersey いまの、五秒に、入りますか！>いまの、5秒に、入りますか！|방금 것도, 5초에 들어가요?|Does that count toward the five seconds?
dash h naka セールは、あしたも、やっています。>セールは、明日も、やっています。|세일은, 내일도 합니다.|The sale is on tomorrow as well.
hako a momo 前が、見えません。機械に、おまかせします。>前が、見えません。機械に、お任せします。|앞이 안 보여요. 기계한테 맡길게요.|I can’t see ahead. I’ll leave it to the machine.
hako a naka 箱が、歩いてきます。|상자가, 걸어옵니다.|A box is walking toward me.
hako g momo 中身は、自動ドアの、センサーです。|안에 든 건, 자동문 센서예요.|They’re sensors. For automatic doors.
hako g naka うちには、もう、あります。目が、ふたつ。>うちには、もう、あります。目が、2つ。|여기엔, 이미 있습니다. 눈이 두 개.|We already have some. Two. Eyes.
hako h momo あら、箱じゃなくて、鼻が、つきました。|어머, 상자가 아니라 코가 닿았네요.|Oh my, it wasn’t the box. It was my nose.
hako h naka どうやって、ですか。|어떻게, 말입니까.|How?
kata a kaisha 貼り紙に、片側、故障中って。|한쪽은 고장이라고, 붙어 있던데요.|The notice says one side is broken.
kata a naka 右の手が、つっています。機械的に。|오른손에 쥐가 났습니다. 기계적으로.|My right hand has a cramp. Mechanically.
kata g kaisha 半分だけ、自動ですね。|반만, 자동이네요.|So it’s half automatic.
kata g naka 残りの半分は、気持ちです。|나머지 반은, 마음입니다.|The other half is effort.
kata h kaisha 故障してるほうに、行きました。|고장 난 쪽으로 가 버렸어요.|I went for the broken side.
kata h naka そちらは、ただの、ガラスです。|그쪽은, 그냥 유리입니다.|That side is just glass.
shudou a musubi シール、手動って、書いてありますよ。|스티커에, 수동이라고 써 있는데요.|The sticker says “manual.”
shudou a naka 印刷の、ミスです。|인쇄, 실수입니다.|A printing error.
shudou g musubi いま、手動で、開けましたよね。|방금, 수동으로 열었죠?|You just opened that manually, didn’t you.
shudou g naka いいえ。自動で、手が、動きました。|아니요. 자동으로, 손이 움직였습니다.|No. My hands moved automatically.
shudou h musubi 手動なら、しょうがないです。|수동이면, 어쩔 수 없죠.|Well, if it’s manual, fair enough.
shudou h naka シールを、信じすぎです。|스티커를, 너무 믿으십니다.|You put too much faith in stickers.
nemuri i naka ……自動です。……ぐう。……自動です。|……자동입니다. ……쿨. ……자동입니다.|…It’s automatic. …Zzz. …It’s automatic.
nemuri a parka あ、寝てる。|아, 자고 있다.|Oh. It’s asleep.
nemuri g parka 寝てても、開くんだ。|자면서도, 열리는구나.|It opens even in its sleep.
nemuri g naka ……寝ていません。省電力です。|……자는 게 아닙니다. 절전 모드입니다.|…I was not asleep. Power saving mode.
nemuri h parka おやすみなさい。|안녕히 주무세요.|Good night, then.
nemuri h naka ……はっ。自動です。|……헉. 자동입니다.|…Huh. It’s automatic.
dairi s bucho 本日は、部長が、自動です。|오늘은, 부장이 자동입니다.|Today, the boss is automatic.
dairi i1 bucho 現場は、二十年ぶりです。>現場は、20年ぶりです。|현장은, 20년 만입니다.|Haven’t worked the floor in twenty years.
dairi i2 bucho ドアのほうが、会議より、早いですね。|문이, 회의보다 빠르군요.|Doors are quicker than meetings.
dairi g1 bucho 決裁、しました。|결재했습니다.|Approved.
dairi g2 bucho 機械です。役職は、ありません。|기계입니다. 직함은 없습니다.|I’m a machine. I have no title.
dairi g3 bucho 前例どおり、開きました。|전례대로, 열렸습니다.|Opened, as per precedent.
dairi e1 bucho 前倒しで、進めています。|앞당겨서, 진행 중입니다.|We’re ahead of schedule.
dairi e2 bucho 早めの、報告です。|이른, 보고입니다.|Consider it an early report.
dairi h1 bucho 持ち帰って、検討します。|가져가서, 검토하겠습니다.|I’ll take that back and review it.
dairi h2 bucho 担当の者が、昼休みでして。|담당자가, 점심시간이라서요.|The person in charge is at lunch.
dairi f bucho 本日の、部長は、終了しました。|오늘의 부장은, 종료되었습니다.|Today’s boss has now closed.
# ---- 100回に1回
teiden x1 murasaki あ、停電。|아, 정전이다.|Oh. A blackout.
teiden x2 naka 自動ドアは、ご利用に、なれます。|자동문은, 이용하실 수 있습니다.|The automatic door remains in service.
teiden g murasaki 停電なのに、開きました。|정전인데, 열렸어요.|The power’s out, but it opened.
teiden g naka 自動なので。|자동이니까요.|It’s automatic.
teiden h murasaki 停電でも、痛いです。|정전이어도, 아프네요.|It hurts in the dark too.
teiden h naka 停電なので、電気のせいに、させてください。|정전이니, 전기 탓으로 하게 해 주세요.|Please let me blame the power.
honto i naka 本日は、ほんとうに、自動です。>本日は、本当に、自動です。|오늘은, 정말로 자동입니다.|Today, it really is automatic.
honto a hishi 手、ついてませんけど、いいんですか。|손을 안 대고 있는데, 괜찮나요?|Your hands aren’t on it. Is that all right?
honto g hishi いま、だれが、開けたんです？>いま、誰が、開けたんです？|방금, 누가 연 거죠?|So who opened it just now?
honto g naka わかりません。|모르겠습니다.|I don’t know.
honto h hishi 自動に、なったとたん、これだ。|자동이 되자마자, 이렇군.|The moment it goes automatic, this happens.
honto h naka だから、手動が、いちばんなんです。|그러니까, 수동이 최고입니다.|This is why manual is best.
dantai a kaisha 七名で、予約した、田中です。>7名で、予約した、田中です。|일곱 명 예약한, 다나카입니다.|Tanaka, party of seven.
dantai a naka 七名とも、田中さまですか。>7名とも、田中様ですか。|일곱 분 모두, 다나카 님이십니까?|Are all seven of you Tanaka?
dantai g kaisha どうも。どうも。どうも。どうも。どうも。どうも。どうも、田中です。|감사. 감사. 감사. 감사. 감사. 감사. 감사합니다, 다나카입니다.|Thanks. Thanks. Thanks. Thanks. Thanks. Thanks. Thanks, I’m Tanaka.
dantai g naka 一名さまを、七回、確認しました。>1名様を、7回、確認しました。|한 분을, 일곱 번 확인했습니다.|One customer confirmed, seven times.
dantai h kaisha 後ろの田中に、押されました。|뒤의 다나카가, 밀었습니다.|Tanaka behind me pushed.
dantai h naka 七名さまぶんの、鼻が、つきました。>7名様分の、鼻が、つきました。|일곱 분어치, 코가 닿았습니다.|Seven customers’ worth of nose.
koutai a naka 交代の、時間です。|교대, 시간입니다.|Time to change shifts.
koutai a naka 鏡では、ありません。|거울이 아닙니다.|This is not a mirror.
koutai g naka どちらかが、残ります。|둘 중 하나가, 남습니다.|One of us will stay.
koutai g naka どちらかは、だれにも、わかりません。>どちらかは、誰にも、わかりません。|어느 쪽인지는, 아무도 모릅니다.|Nobody knows which.
koutai h naka 自分の鼻を、見落としました。|제 코를, 놓쳤습니다.|I failed to detect my own nose.
koutai h naka 自分には、甘いです。|자신에게는, 관대합니다.|I go easy on myself.
# ---- 1000回に1回
robo a robo ワタシハ、自動デス。|저는, 자동입니다.|I AM AUTOMATIC.
robo a naka ……自動です。|……자동입니다.|…I’m automatic.
robo g robo アナタカラ、体温ヲ、検知シマシタ。|당신에게서, 체온을 감지했습니다.|BODY HEAT DETECTED. IN YOU.
robo g naka 型が、古いので。|모델이, 오래되어서요.|I’m an older model.
robo h robo 人間ラシイ、ミスデス。|인간다운, 실수입니다.|A VERY HUMAN ERROR.
robo h naka ほめ言葉として、受信しました。|칭찬으로, 수신했습니다.|Received as a compliment.
mujuu i naka 本日、重力は、点検中です。|오늘, 중력은 점검 중입니다.|Gravity is under maintenance today.
mujuu a kaisha 出社の前に、浮いてしまって。|출근 전에, 떠 버려서요.|I started floating before work.
mujuu g kaisha 足が、いらない、時代ですね。|발이 필요 없는, 시대네요.|We live in an age without feet.
mujuu g naka 床だけは、手動です。|바닥만은, 수동입니다.|Only the floor is manual.
mujuu h kaisha 鼻から、着陸、しました。|코부터, 착륙했습니다.|Landed nose first.
mujuu h naka 滑走路では、ありません。|활주로가, 아닙니다.|This is not a runway.
doakuru i naka 本日は、ドアのほうから、参ります。>本日は、ドアの方から、参ります。|오늘은, 문이 직접 갑니다.|Today, the door will come to you.
doakuru a jii 待っとれば、来るんですなあ。|기다리면, 오는구먼.|Wait long enough and it comes to you.
doakuru g jii 一歩も、動かずに、ニューテン、しました。>一歩も、動かずに、入店しました。|한 발짝도 안 움직이고, 입점했구먼.|I entered the shop without taking a step.
doakuru g naka ご来店、ありがとうございます。来たのは、こちらですが。|찾아 주셔서 감사합니다. 온 건 저희지만요.|Thank you for coming. Though it was us who came.
doakuru h jii ドアのほうから、ぶつかってきよった。>ドアの方から、ぶつかってきよった。|문이 먼저, 부딪혀 왔구먼.|The door walked into me.
doakuru h naka 前方、不注意でした。|전방, 부주의였습니다.|I wasn’t looking where I was going.
nashi s naka 自動ドアは、自動です。ガラスは、ありません。|자동문은 자동입니다. 유리는, 없습니다.|Automatic doors are automatic. There is no glass.
nashi a nitto あの、ガラス、ないですよね。|저기, 유리, 없죠?|Um, there’s no glass, is there.
nashi a naka あるつもりで、お願いします。|있는 셈으로, 부탁드립니다.|Please behave as if there were.
nashi g nitto いま、なにを、開けたんですか。>いま、何を、開けたんですか。|방금, 뭘 연 거예요?|What did you just open?
nashi g naka 気持ちです。|마음입니다.|My heart.
nashi h nitto ないのに、ぶつかりました。|없는데, 부딪혔어요.|It isn’t there and I still hit it.
nashi h naka よく、磨いて、ありますので。|아주 잘, 닦아 놨거든요.|We keep it very clean.
# ---- 10000回に1回
kyaku a parka あの。いつも、開けてもらってるので。|저기. 늘 열어 주시니까.|Um. You always open it for me.
kyaku a parka きょうは、わたしが、開けます。>今日は、私が、開けます。|오늘은, 제가 열게요.|So today, I’ll open it for you.
kyaku g parka どうぞ。自動です。|들어오세요. 자동이에요.|Go ahead. It’s automatic.
kyaku x1 naka ……はじめて、通りました。|……처음으로, 지나갔습니다.|…I’ve never been through it before.
kyaku x2 naka 外は、手動なんですね。|바깥은, 수동이군요.|So outside, everything is manual.
kyaku x3 parka 自動です。|자동입니다.|It’s automatic.
mugen a beige 自動ドアの、先に、自動ドア。|자동문 너머에, 또 자동문.|Beyond the automatic door, an automatic door.
mugen x1 naka 自動です。|자동입니다.|It’s automatic.
mugen x2 naka 自動です。|자동입니다.|It’s automatic.
mugen x3 naka 自動です。|자동입니다.|It’s automatic.
mugen g beige 店は、どこですか。|가게는, 어디예요?|Where is the shop?
mugen g naka ここまでが、ドアです。|여기까지가, 문입니다.|Everything up to here was the door.
mugen h beige 四枚目で、油断、しました。>4枚目で、油断、しました。|네 번째에서, 방심했어요.|I let my guard down at the fourth one.
mugen h naka 前の三枚は、若手です。>前の3枚は、若手です。|앞의 세 장은, 신입입니다.|The first three are trainees.
koushin x1 naka 更新プログラムを、適用して、います。電源を、切らないで、ください。|업데이트를 적용하고 있습니다. 전원을 끄지 마세요.|Installing updates. Please do not turn me off.
koushin x2 hishi ほんとうに、機械だったのか。>本当に、機械だったのか。|정말로, 기계였어?|It really was a machine?
koushin x3 naka 更新が、終わりました。まばたきが、なめらかに、なりました。|업데이트가 끝났습니다. 눈 깜빡임이 부드러워졌습니다.|Update complete. Blinking is now smoother.
koushin g hishi 前のほうが、好きでした。>前の方が、好きでした。|예전이, 더 좋았어요.|I liked the old version better.
koushin g naka 元に戻す、ことは、できません。|되돌릴 수, 없습니다.|This cannot be undone.
koushin h hishi 更新、したばかりでしょう。|방금 업데이트했잖아요.|You literally just updated.
koushin h naka 既知の、不具合です。|알려진, 문제입니다.|That is a known issue.
'''
R=[];c={}
for l in T.strip().split('\n'):
    if l[0]=='#': continue
    h,ko,en=l.split('|');ev,ph,who,jp=h.split(' ',3);i=c[ev,ph]=c.get((ev,ph),-1)+1
    R.append((ev,ph,who,jp,ko.strip(),en.strip(),f'{ev}_{ph}_{i}'))
def synth(out,part,n):
    from voice import L,VV
    from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
    s=Synthesizer(Onnxruntime.load_once(filename=VV[0]),OpenJtalk(VV[1]),cpu_num_threads=2);M={}
    for f in VV[2]:
        with VoiceModelFile.open(f) as m:
            for a in m.metas:
                for st in a.styles: M[st.id]=f
    V=lambda w:L['parka' if w=='robo' else w];U=sorted({M[V(r[2])[0]] for r in R});ld=set()
    for r in R:
        v=V(r[2]);f=M[v[0]];p=f'{out}/{r[6]}.wav'
        if U.index(f)%n!=part or os.path.exists(p): continue
        if f not in ld:
            ld.add(f)
            with VoiceModelFile.open(f) as m: s.load_voice_model(m)
        ro=r[2]=='robo';q=s.create_audio_query(r[3].split('>')[0],v[0]);q.speed_scale=(.95 if ro else v[1])*1.05;q.pitch_scale=-.06 if ro else v[2];q.intonation_scale=0 if ro else v[3];q.pre_phoneme_length=.03;q.post_phoneme_length=.06;q.pause_length_scale=.55
        if r[6]=='dantai_g_0': q.speed_scale*=1.25
        print(r[6],q.kana);open(p,'wb').write(s.synthesis(q,v[0]))
def pack(out):
    O={}
    for ev in dict.fromkeys(r[0] for r in R):
        pos=0;buf=[]
        for r in R:
            if r[0]!=ev: continue
            w=wave.open(f'{out}/{r[6]}.wav');c=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
            if r[2]=='robo': t=np.arange(len(c))/24000;c=c*(.35+.65*np.sign(np.sin(t*6.283*70)));c=c+.5*np.concatenate([np.zeros(360),c[:-360]])
            c=np.clip(c*.13/np.sqrt((c[np.abs(c)>.01]**2).mean()),-.97,.97)
            m=''.join(str(int(min(9,np.sqrt((c[j:j+1200]**2).mean())*38))) for j in range(0,len(c),1200))
            O.setdefault(ev,{}).setdefault(r[1],[]).append([r[2],round(pos/24000,3),round(len(c)/24000,3),r[3].split('>')[-1],m,r[4],r[5]]);buf+=[c,np.zeros(4800)];pos+=len(c)+4800
        f=wave.open(f'{out}/_{ev}.wav','wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(24000);f.writeframes((np.concatenate(buf)*32767).astype(np.int16).tobytes());f.close()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{out}/_{ev}.wav','-b:a','32k',f'../a/r-{ev}.mp3'],check=True)
    open('../rarev.js','w').write('/* src/rare.py が作る。演出: {場面: [[人, 始まり秒, 長さ秒, 字幕, 口の開き, 韓国語, 英語]]} */\nwindow.RAREV='+json.dumps(O,ensure_ascii=False,separators=(',',':')).replace('}','}\n')+';\n')
    print(len(R),'本',{e:round(sum(x[2] for p in O[e].values() for x in p)) for e in O})
if __name__=='__main__': synth(sys.argv[1],int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)==4 else pack(sys.argv[1])
