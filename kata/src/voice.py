# 声を作る。VOICEVOX core 0.16.4 と音声モデル（/tmp/vv/vvm）がいる。
#   python voice.py <作業フォルダ> <何番目> <何個に分けるか> → 1本ずつの wav / python voice.py <作業フォルダ> <a フォルダ> → 人ごとの <id>.mp3 と ../voice.js
# どの声も「VOICEVOX:名前」と書けば商用でも使える。人と声の組み合わせは jidoudoor と同じ
import json,sys,wave,subprocess,os
import numpy as np
# 人: (声の番号, 速さ, 高さ, 抑揚, {種類: [せりふ | 読み>字幕]})
# 登る人 a=乗る前 g=ぴったり乗れた o=ずれて乗った c=天井を見て r=2回目に出てきた
# めずらしいこと（レア） y/z=電話の相手が本人 t/u=電球がつく、切れる k/m=脚立ごと乗る j/n=全員おじいさん q/v=天井が来る A/S=全員電話中 W/C=替えてくれた人 G/H=大きいおじいさん D/E=逆さの塔 L/M/N=下の人が外へ出る
# いちばん下の会社員（電話中） s=はじめ p=電話の続き（この順） w=おじぎ f=くずれたあと
L={
'kaisha':(11,1.1,0,1,{
 's':['電球を、替えるので、肩を、お借りします。'],
 'p':['はい、お世話に、なっております。','いま、ですか。大丈夫です。','ええ、乗っているのは、一人です。','脚立は、ありますよ。','いえ、ちょっと、肩が、ふさがってまして。','ええ、私が、いちばん下です。','声が、遠い？　上の人じゃ、ないですか。','来週なら、あいています。たぶん、肩も。','はい、電球です。ひとつだけです。','経費は、ゼロです。','いえ、重くは、ないです。慣れです。','家族にも、そう言ってます。','はい、増えました。また。','人数は、上の者に、聞いてください。','保留に、しますか。私は、動けないので。','はい、暗いです。電球が、切れてるので。'],
 'w':['申し訳、ございません。','いえ、こちらこそ。','恐れ入ります。','失礼、いたしました。','ありがとう、ございます。'],
 'f':['はい。いま、一人に、なりました。','いえ、いまのは、上の者の、音です。','はい。肩が、あきました。','ええ、電球は、まだです。'],
 'y':['お電話、代わりました。私です。'],'z':['はい。いま、私が、上に、いらっしゃいました。'],'t':['あ、つきました。'],'u':['あ、切れました。'],
 'q':['ええ、天井のほうから、来ました。'],'v':['あ、行きました。'],'A':['はい、全員で、うけたまわります。>はい、全員で、承ります。'],'C':['はい、電球は、つきました。続けます。'],
 'D':['床の電球を、替えに来ました。'],'E':['いま、上の者と、目が合いました。'],'L':['すみません、外で、話してきます。'],'M':['はい、外です。上の者は、そのままです。'],'N':['はい。いま、中で、何か落ちました。']}),
'murasaki':(8,1.1,0,1,{'a':['肩、お借りします。','ヒールは、脱ぎました。'],'g':['あ、いい肩。'],'o':['ちょっと、右に、住んでます。'],'c':['あれ。天井、引っ越しました？'],'r':['下にいる私に、よろしく。']}),
'momo':(2,1.08,0,1,{'a':['失礼、いたします。','肩を、お借りします。返します。'],'g':['座り心地、うちの椅子より、いいです。'],'o':['あら、半分、はみ出ました。'],'c':['あと、すこしなんですけどねえ。'],'r':['あら、さっきも、いましたね、私。']}),
'parka':(97,1.12,0,1.1,{'a':['あの、軽いほう、です。','ほんとに、乗って、いいんですか。'],'g':['あ、受け入れ、られた。'],'o':['ああ、やっぱり、ずれた。'],'c':['天井に、さけられてる。>天井に、避けられてる。'],'r':['また、来ちゃい、ました。']}),
'beige':(9,1.1,0,1,{'a':['肩、いただきます。','下は、見ない主義です。'],'g':['悪くない、肩です。'],'o':['ずれて、ません。角度です。'],'c':['逃げましたね、天井。'],'r':['私の上に、私。いい眺めです。']}),
'musubi':(12,1.12,0,1,{'a':['肩、借りまーす。','これ、脚立じゃ、だめなんすか。'],'g':['うわ、しっくり、きた。'],'o':['やべ、ちょい、左でした。>やべ、ちょいズレました。'],'c':['天井、やる気、ありますね。'],'r':['さっきの俺、元気、でした？']}),
'jersey':(21,1.15,0,1,{'a':['肩、使います。','登るのは、得意です。'],'g':['着地、きまりました。'],'o':['減点、ですね。'],'c':['天井、さっきより、遠いですね。'],'r':['二周目です。>2周目です。']}),
'hishi':(13,1.08,0,.95,{'a':['ごめんください。','膝は、たたんで、きました。'],'g':['落ち着きますね。高いのに。'],'o':['年輪が、ずれました。'],'c':['あの電球、まだ、切れてますね。'],'r':['自分の、上は、落ち着きません。'],'k':['脚立を、お持ちしました。'],'m':['使い方は、合っています。']}),
'jii':(42,1.0,0,1,{'a':['年寄りは、上が、いいですなあ。','よっこら、しょ。'],'g':['孫に、なった気分です。'],'o':['おや、腰が、先に、着きました。'],'c':['昔は、もっと、低かったんですよ。'],'r':['わしは、さっきも、登りましたかな。'],'j':['きょうは、わしの日ですな。>今日は、わしの日ですな。'],'n':['わしです。','わしも、わしです。','どの、わしですかな。','下のわしは、元気ですかな。'],'G':['大きいほうの、わしです。'],'H':['肩、足りますかな。']}),
'mensetsu':(41,1.14,.01,1,{'a':['失礼します。肩を、志望します。','ノックは、しました。'],'g':['あ、内定、ですか。'],'o':['緊張で、ずれました。'],'c':['志が、高すぎました。'],'r':['二次面接、ですね。']}),
'naka':(52,1.04,-.02,.9,{'a':['部下の肩を、借ります。','役職順では、ないんですね。'],'g':['昇進した、気分です。'],'o':['いまのは、承認して、いません。'],'c':['目標が、上がりましたね。'],'r':['部長が、二人、いますね。'],'W':['あ、もう、替えておきました。']}),
}
for w in L:
    if w!='kaisha': L[w][4]['S']=['申し訳、ございません。']   # 全員電話中のとき、みんなで言う
K=[(f'{w}_{k}{i}',w,v) for w,v0 in L.items() for k,l in v0[4].items() for i,v in enumerate(l)]
def main(out,part,n):
    from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
    s=Synthesizer(Onnxruntime.load_once(filename="/tmp/vv/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3"),OpenJtalk("/tmp/vv/dict/open_jtalk_dic_utf_8-1.11"),cpu_num_threads=2)
    M={}
    for f in ['vvm/0','vvm/15','vvm/3','vvm/4','vvm/9','vvm/10','vvm/12','vvm/18']:
        with VoiceModelFile.open(f'/tmp/vv/{f}.vvm') as m:
            for c in m.metas:
                for st in c.styles: M[st.id]=f
    ks=sorted([k for k in K if not os.path.exists(f'{out}/{k[0]}.wav')],key=lambda k:M[L[k[1]][0]]); ks=[k for k in ks if sorted(set(M.values())).index(M[L[k[1]][0]])%n==part]
    for f in {M[L[k[1]][0]] for k in ks}:
        with VoiceModelFile.open(f'/tmp/vv/{f}.vvm') as m: s.load_voice_model(m)
    for k,w,v in ks:
        i,sp,pi,inn=L[w][:4]; q=s.create_audio_query(v.split('>')[0],i); q.speed_scale=sp*1.05;q.pitch_scale=pi;q.intonation_scale=inn;q.pre_phoneme_length=.03;q.post_phoneme_length=.06;q.pause_length_scale=.55
        print(k,q.kana); open(f'{out}/{k}.wav','wb').write(s.synthesis(q,i))
def pack(out,dst):
    T={}
    for w in L:
        buf=[];pos=0;T[w]={}
        for k,ww,v in K:
            if ww!=w: continue
            r=wave.open(f'{out}/{k}.wav');c=np.frombuffer(r.readframes(r.getnframes()),np.int16)/32768
            c=np.clip(c*.13/np.sqrt((c[np.abs(c)>.01]**2).mean()),-.97,.97)
            # 口の動き：50ミリ秒ごとの大きさを、0〜9 の字で持つ
            m=''.join(str(int(min(9,np.sqrt((c[j:j+1200]**2).mean())*38))) for j in range(0,len(c),1200))
            T[w][k.split('_')[1]]=[round(pos/24000,3),round(len(c)/24000,3),v.split('>')[-1],m]
            buf+=[c,np.zeros(4800)];pos+=len(c)+4800
        x=(np.concatenate(buf)*32767).astype(np.int16);f=wave.open(f'{out}/_{w}.wav','wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(24000);f.writeframes(x.tobytes());f.close()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{out}/_{w}.wav','-b:a','32k',f'{dst}/{w}.mp3'],check=True)
    open(f'{dst}/../voice.js','w').write('/* src/voice.py が作る。人: {せりふ: [始まり秒, 長さ秒, 字幕, 口の開き]} */\nwindow.VOICE='+json.dumps(T,ensure_ascii=False,indent=0)+';\n')
    print({w:round(sum(v[1] for v in t.values())) for w,t in T.items()},max((v[1],v[2]) for t in T.values() for v in t.values()))
if __name__=='__main__':
    pack(*sys.argv[1:3]) if len(sys.argv)==3 else main(sys.argv[1],int(sys.argv[2]),int(sys.argv[3]))
