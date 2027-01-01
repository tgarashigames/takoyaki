# 声を作る。VOICEVOX core 0.16.4 と音声モデル（/tmp/vv/vvm と /tmp/vv/dl）がいる。
#   python voice.py <出力フォルダ> → 1本ずつの wav を作って、voice.mp3（全部つないだもの）と voice.js（何秒から何秒か）にまとめる
# 声の主は、どれも「VOICEVOX:名前」と書けば商用でも使える人だけ（もち子さんはゲームに使えないので入れない）
import json,sys,wave,subprocess,os
import numpy as np
from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
G=13
# 名前: [せりふ, 声の番号, 速さ, 高さ, 抑揚, （字幕が違うときだけ）字幕]
L={
# 係員
'g_start':['もう一歩ずつ、お詰めください。',G,1.0,0,.9],
'g_more1':['まだ、詰められます。',G,1.02,0,.85],
'g_more2':['恐れ入ります。もう一歩。',G,1.02,0,.9],
'g_more3':['お詰めください。',G,1.0,0,.9],
'g_pop1':['並び直してください。',G,1.05,0,.8],
'g_pop2':['出ないでください。',G,1.05,0,.8],
'g_m10':['じゅうメートルです。',G,1.08,0,.9,'10メートルです。'],
'g_m5':['ごメートルです。',G,1.08,0,.9,'5メートルです。'],
'g_m3':['さんメートルです。',G,1.08,0,.9,'3メートルです。'],
'g_m1':['いちメートルです。',G,1.08,0,.9,'1メートルです。'],
'g_c50':['ごじゅっセンチです。',G,1.08,0,.9,'50センチです。'],
'g_c30':['さんじゅっセンチです。',G,1.08,0,.9,'30センチです。'],
'g_end':['はい、けっこうです。',G,.98,0,.9,'はい、結構です。'],
'g_r1':['短いです。',G,.95,0,.9],
'g_r2':['もう少し、詰められました。',G,1.0,0,.9],
'g_r3':['長いです。',G,.95,0,.9],
'g_back':['それでは、元の位置に、お戻りください。',G,1.0,0,.9],
# 1段目：まだ平気
'a1':['まだいけます。',11,1.1,0,1],'a2':['まだいけます。',2,1.1,0,1],'a3':['まだいけます。',12,1.1,0,1],
'a4':['まだいけます。',42,1.1,0,1],'a5':['まだいけます。',8,1.1,0,1],'a6':['まだいけます。',21,1.1,0,1],'a7':['まだいけます。',94,1.1,0,1],
# 2段目：苦しい
'b1':['まだ、いけます。',41,.92,-.02,1.2],'b2':['まだ、いけます。',10,.9,.03,1.3],'b3':['まだ、いけます。',33,.95,.02,1.2],
'b4':['まだ、いけます。',97,.95,0,1.2],'b5':['まだ、いけます。',85,.9,.02,1.2],'b6':['まだ、いけます。',42,.85,.04,1.4],
# 3段目：もう限界
'c1':['いけ、ます。',86,.8,.04,1.5,'い……け、ます……'],'c2':['いけ、ます。',36,.8,.03,1.5,'い……け、ます……'],'c3':['いけ、ます。',96,.8,.03,1.5,'い……け、ます……'],
'c4':['いけ、ます。',98,.85,.05,1.5,'い……け、ます……'],'c5':['いけ、ます。',41,.75,.07,1.6,'い……け、ます……'],'c6':['いけ、ます。',35,.85,.02,1.3,'い……け、ます……'],
# はなしたあと
'r1':['あ、また押すんですね。',11,1.1,0,1],
'r2':['毎週、来てるので。',2,1.1,0,1],
'r3':['この前は、もっと薄くなれました。',21,1.1,0,1],
'r4':['息は、あとで吸います。',8,1.1,0,1],
'r5':['わたしは、かまいませんけど。',10,1.1,0,1,'わたしは、構いませんけど。'],
'r6':['お昼、食べなきゃよかったな。',12,1.12,0,1],
'r7':['去年より、詰まりましたね。',42,1.1,0,1],
'r8':['前の方と、ひとつになってきました。',94,1.12,0,1],
'r9':['いえ、好きで並んでますので。',41,1.1,0,1],
'r10':['カバンは、もう、あきらめました。',9,1.1,0,1],
'r11':['押し方、ていねいですね。',2,1.08,0,1],
# 飛び出す
'p1':['すみません、出ちゃいました。',12,1.12,.02,1.2],'p2':['あ、すみません。私だけ。',10,1.1,.02,1.2],
'p3':['すみません、並び直します。',11,1.12,0,1.2],'p4':['すみません、ゆるみました。',42,1.08,.02,1.2],'p5':['出るつもりは、なかったんです。',97,1.12,.02,1.2],
}
H=[11,2,12,42,8,21,94,10,9]
for i,s in enumerate(H): L[f'h{i}']=['はい。',s,.95+.03*(i%4),-.02,.7]
def main(out):
    os.makedirs(out,exist_ok=True); part,n=int(os.environ.get('PART',0)),int(os.environ.get('N',1))
    s=Synthesizer(Onnxruntime.load_once(filename="/tmp/vv/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3"),OpenJtalk("/tmp/vv/dict/open_jtalk_dic_utf_8-1.11"))
    M={}
    for f in ['vvm/0','vvm/5','vvm/15','dl/3','dl/4','dl/9','dl/10','dl/18']:
        with VoiceModelFile.open(f'/tmp/vv/{f}.vvm') as m:
            for c in m.metas:
                for st in c.styles: M[st.id]=f
    ks=sorted(L,key=lambda k:M[L[k][1]]); ks=ks[len(ks)*part//n:len(ks)*(part+1)//n]
    for f in {M[L[k][1]] for k in ks}:
        with VoiceModelFile.open(f'/tmp/vv/{f}.vvm') as m: s.load_voice_model(m)
    for k in ks:
        t,i,sp,pi,inn=L[k][:5]; q=s.create_audio_query(t,i); q.speed_scale=sp;q.pitch_scale=pi;q.intonation_scale=inn;q.pre_phoneme_length=.03;q.post_phoneme_length=.06
        open(f'{out}/{k}.wav','wb').write(s.synthesis(q,i))
def pack(out,dst):
    rd=lambda k:(lambda w:np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768)(wave.open(f'{out}/{k}.wav'))
    hs=[rd(f'h{i}') for i in range(len(H))]; z=np.zeros(24000*2)   # 全員の「はい」は、少しずつずらして重ねる
    for i,h in enumerate(hs):
        for r in range(2): o=int(24000*(.02+.045*((i*5+r*7)%11))); z[o:o+len(h)]+=h*(.5-.2*r)
    clips={k:rd(k) for k in L if k[0]!='h'}; clips['hai']=z[:int(24000*1.3)]
    buf,pos,T=[],0,{}
    for k,c in clips.items():
        r=np.sqrt((c[np.abs(c)>.01]**2).mean()); c=np.clip(c*(.13 if k[0]!='c' else .11)/r,-.97,.97)
        T[k]=[round(pos/24000,3),round(len(c)/24000,3),'はい……' if k=='hai' else (L[k][5] if len(L[k])>5 else L[k][0])]
        gap=np.zeros(int(24000*.15)); buf+=[c,gap]; pos+=len(c)+len(gap)
    x=(np.concatenate(buf)*32767).astype(np.int16); w=wave.open(f'{out}/all.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(x.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{out}/all.wav','-b:a','40k',f'{dst}/voice.mp3'],check=True)
    open(f'{dst}/voice.js','w').write('/* src/voice.py が作る。名前:[始まり秒, 長さ秒, 字幕] */\nwindow.VOICE='+json.dumps(T,ensure_ascii=False,indent=0)+';\n')
    print(pos/24000,{k:v[1] for k,v in T.items()})
if __name__=='__main__':
    pack(sys.argv[1],sys.argv[2]) if len(sys.argv)>2 else main(sys.argv[1])
