# 声を作る。VOICEVOX core 0.16.4 と音声モデル（/tmp/vv/vvm と /tmp/vv/dl）がいる。
#   python voice.py <出力フォルダ> → 1本ずつの wav を作る ／ python voice.py <出力フォルダ> <置き場所> → voice.mp3 と voice.js にまとめる
# 声の主は、どれも「VOICEVOX:名前」と書けば商用でも使える人だけ
# 1人に1つの声。名前の付けかた: 人_種類番号   種類: w=踏まれる前 s=そっと n=ふつう h=どすん b=がまん c=限界 d=落ちる i=ひとりごと R/L=右足・左足のとき z=自分が橋になったあと
import json,sys,wave,subprocess,os
import numpy as np
P={'sara':11,'bob':8,'oji':42,'ol':2,'jak':12,'oba':9,'deb':21,'lon':10,'g':13,'x':41}
# 人: {種類: [せりふ（字幕が違うときは | のあと）]}
L={
'g':{'start':['この橋は、人でできています。'],'sotto':['そっと、お渡りください。'],'hard':['飛び跳ねないでください。','人です。'],'stay':['立ち止まらないでください。','お進みください。'],
 'drop':['けついんが、でました。|欠員が、出ました。','いちまい、減りました。|一枚、減りました。','足元に、ご注意ください。'],'end':['お疲れさまでした。'],'in':['では、こちらへ、お入りください。'],'next':['次のかた、どうぞ。|次の方、どうぞ。']},
'x':{'a':['失礼します。'],'b':['この板、新しいですね。']},
'sara':{'w':['どうぞ。みぞおちは、避けていただけると。'],'s':['お上手ですね。事務のかたですか。|お上手ですね。事務の方ですか。','踏まれた気が、しません。'],'n':['ふつうです。ふつうの、人の重さです。'],
 'h':['ふ、ぐ。いえ、仕事ですので。|ふ、ぐ。……いえ、仕事ですので。','ネクタイ、踏みましたよね。'],'b':['あの、次のかたも、お待ちなので。|あの、次の方も、お待ちなので。'],'c':['なが、い、です。|なが……い、です……'],'d':['すみません、いったん、抜けます。'],
 'i':['午後から、会議なんですけどね。','スーツで来るんじゃ、なかったな。'],'R':['右足のほうが、お上手ですね。'],'z':['初めてですか。力、抜いたほうが、いいですよ。']},
'bob':{'w':['あ、次、わたしですか。|あ、次、私ですか。'],'s':['やわらかーい。靴下、いいやつですね。','いまの、もう一回、いいですよ。'],'n':['まあ、そのくらいですよね。'],
 'h':['いっ、たくは、ないです。|いっ……たくは、ないです。','これ、あと、つくやつですね。|これ、跡、つくやつですね。'],'b':['もう、いいですか。いいですよね。'],'c':['おなか、なく、なる。|おなか……なく、なる……'],'d':['ごめんなさい、落ちまーす。'],
 'i':['バイトじゃ、ないですよ。','橋、三年目です。'],'R':['右の靴下、穴、あいてますよ。']},
'oji':{'w':['はいよ。板だと思って。'],'s':['ほう。足の裏が、わかっとる。','孫より、軽い。'],'n':['うむ。昔は、もっと重いのが来た。'],
 'h':['おう。いまのは、響いた。','骨に、来たな。'],'b':['わしは、らんかんじゃ、ないぞ。|わしは、欄干じゃ、ないぞ。'],'c':['こ、しが。|こ……しが……'],'d':['すまん、先に行くぞ。'],
 'i':['木の橋のころから、おる。','雨の日は、すべるぞ。わしが。'],'L':['左は、まだ若いな。'],'z':['空、見とけ。']},
'ol':{'w':['かかとから、お願いします。'],'s':['いまの一歩、メモしておきますね。','模範的です。'],'n':['悪くは、ないです。良くも、ないです。'],
 'h':['かかと、でしたね。いまの。','いまのは、報告します。'],'b':['長居は、ご遠慮ください。'],'c':['げんかい、です、けど。|げん……かい、です、けど……'],'d':['失礼します。川に、いますので。'],
 'i':['お隣のかた、呼吸が大きいんですよ。|お隣の方、呼吸が大きいんですよ。','わたし、ここの、主任です。|私、ここの、主任です。'],'L':['左足、練習してください。']},
'jak':{'w':['あ、どうも。踏みます？'],'s':['え、いま乗りました？','猫かと、思いました。'],'n':['あー、はいはい。人ですね。'],
 'h':['うわ、しっかり、来ましたね。','足あと、つきましたよね、これ。'],'b':['いや、いいんですけど。いいんですけどね。'],'c':['む、り、じゃ、ないです。|む……り、じゃ、ないです……'],'d':['あ、駄目だ。行ってきます。|あ、ダメだ。行ってきます。'],
 'i':['渡ったこと、ないんですよね。自分は。','上着、脱げばよかった。'],'R':['親指、出てますよ。']},
'oba':{'w':['あら、いらっしゃい。'],'s':['まあ、上品な足。','羽毛布団ね。あなた。'],'n':['このくらいが、いちばん、多いのよ。'],
 'h':['あらやだ、いまの、内臓。','どすんは、だめよ。どすんは。'],'b':['あなた、考えごと、してる？'],'c':['おばさん、もう、むり。|おば、さん……もう、むり……'],'d':['ちょっと、流れてくるわね。'],
 'i':['うちの主人も、橋なのよ。','お昼は、交代で、いただくの。'],'z':['すぐ慣れるわよ。三年くらいで。']},
'deb':{'w':['ぼくのところ、広いですよ。'],'s':['あ、ちょうどいい。ちょうどいいです。','ここに、住んでもらっても、いいです。'],'n':['沈みますよね。すみません。'],
 'h':['ぐ、ふ。はね返せ、ませんでした。|ぐ、ふ。……はね返せ、ませんでした。','いまので、へこんだと、思います。'],'b':['弾力、なくなって、きました。'],'c':['のび、ちゃい、ます。|のび……ちゃい、ます……'],'d':['あ、抜けます。穴、気をつけて。'],
 'i':['採用のとき、幅を、ほめられました。','みなさん、ぼくで、休むんですよ。'],'z':['そこ、前の人、二日で、やめました。']},
'lon':{'w':['あの、そっとで。そっとで、お願いします。'],'s':['いまの人、軽い。え、軽い。','乗ったなら、言ってください。'],'n':['大丈夫です。慣れて、ないですけど。'],
 'h':['いま、声、出ちゃいました。','橋って、こういう、仕事ですか。'],'b':['いちにちじゅうは、ちょっと。|一日じゅうは、ちょっと。'],'c':['いき、すって、いい、ですか。|いき……すって、いい、ですか……'],'d':['すみません、今日は、ここまでで。'],
 'i':['空しか、見てないです。ずっと。','髪、踏まないで、くださいね。']},
}
A=[]
for p,d in L.items():
    for c,l in d.items():
        for i,t in enumerate(l):t,_,cap=t.partition('|');A.append((f'{p}_{c}{i+1}',t,cap or t,P[p],c))
def tone(p,c): # 速さ 高さ 抑揚
    if p=='g':return 1.0,0,.9
    return{'h':(1.05,.01,1.3),'b':(1.03,.01,1.2),'c':(.95,.04,1.5),'d':(1.1,.02,1.2)}.get(c,(1.1,0,1))
def main(out):
    from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
    os.makedirs(out,exist_ok=True);part,n=int(os.environ.get('PART',0)),int(os.environ.get('N',1))
    s=Synthesizer(Onnxruntime.load_once(filename="/tmp/vv/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3"),OpenJtalk("/tmp/vv/dict/open_jtalk_dic_utf_8-1.11"))
    M={}
    for f in ['vvm/0','vvm/5','vvm/15','dl/3','dl/4','dl/9','dl/10','dl/18']:
        with VoiceModelFile.open(f'/tmp/vv/{f}.vvm') as m:
            for ch in m.metas:
                for st in ch.styles:M[st.id]=(f,ch.name,st.name)
    if part==0:print({p:M.get(i) for p,i in P.items()})
    ks=sorted([a for a in A if not os.path.exists(f'{out}/{a[0]}.wav')],key=lambda a:M[a[3]][0]+str(a[3]));ks=ks[len(ks)*part//n:len(ks)*(part+1)//n]
    for f in {M[a[3]][0] for a in ks}:
        with VoiceModelFile.open(f'/tmp/vv/{f}.vvm') as m:s.load_voice_model(m)
    for k,t,_,i,c in ks:
        q=s.create_audio_query(t,i);q.speed_scale,q.pitch_scale,q.intonation_scale=tone(k.split('_')[0],c);q.pre_phoneme_length=.03;q.post_phoneme_length=.06;q.pause_length_scale=.6
        print(k,q.kana);open(f'{out}/{k}.wav','wb').write(s.synthesis(q,i))
def pack(out,dst):
    buf,pos,T=[],0,{}
    for k,_,cap,i,c in A:
        w=wave.open(f'{out}/{k}.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
        r=np.sqrt((x[np.abs(x)>.01]**2).mean());x=np.clip(x*.13/r,-.97,.97);T[k]=[round(pos/24000,3),round(len(x)/24000,3),cap];g=np.zeros(3600);buf+=[x,g];pos+=len(x)+len(g)
    x=(np.concatenate(buf)*32767).astype(np.int16);w=wave.open(f'{out}/all.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(x.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{out}/all.wav','-b:a','32k',f'{dst}/voice.mp3'],check=True)
    open(f'{dst}/voice.js','w').write('/* src/voice.py が作る。名前:[始まり秒, 長さ秒, 字幕] */\nwindow.VOICE='+json.dumps(T,ensure_ascii=False,indent=0)+';\n');print(pos/24000,len(T))
if __name__=='__main__':pack(sys.argv[1],sys.argv[2]) if len(sys.argv)>2 else main(sys.argv[1])
