# 声を作る。VOICEVOX core 0.16.4 と音声モデル（/tmp/vv/vvm と /tmp/vv/dl）がいる。
#   python voice.py <wavのフォルダ> <出力先> → 1本ずつの wav を作り、voice.mp3（全部つないだもの）と voice.js（何秒から何秒か）にまとめる
# 声の主は、どれも「VOICEVOX:名前」と書けば商用でも使える人だけ（もち子さんはゲームに使えないので入れない）
import json,sys,wave,subprocess,os
import numpy as np
from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
# だれ: 声の番号, 速さ, 高さ, 抑揚
WHO=dict(cam=(21,1.02,0,.95),otto=(42,1.05,0,1),tsuma=(9,1.02,-.01,.95),shunin=(11,1.08,0,.95),furo=(94,1.05,0,1),tshirt=(33,1.12,0,1.05),oneesan=(8,1.08,0,1),bucho=(13,1.02,0,1),shinjin=(12,1.1,0,1),keiri=(10,1.08,0,.95),tencho=(41,1.1,-.01,1.1))
# 段: s=組の呼び出し g=下がって n=あと少し t=撮る r/m/o=撮れた・まだ浅い・沈みすぎ e=おしまい ／ 客は d=岸 k=ひざ〜腰 c=胸〜首 n=あごの近く u=口が水の中 a=撮ったあと
# 読み|字幕（同じなら読みだけ）
T={
'cam':dict(
 s=['では、おふたりで。金婚式の記念ですね。|では、お二人で。金婚式の記念ですね。','次は、証明写真のかた。|次は、証明写真の方。','同窓会の皆さん、どうぞ。','社員旅行の皆さん、お待たせしました。','最後に、全員で撮りましょう。'],
 g=['もう少し、下がってください。','いいですね。もう少し。','うしろ、まだ、ありますよ。|後ろ、まだ、ありますよ。','海は、気にしないでください。','ちょっと、入りきらないので。','足元、気をつけてくださいね。','笑顔は、そのままで。','恐れ入ります。もう一歩。','まだ、乾いてるかたが、いますね。|まだ、乾いてる方が、いますね。','はい、そのまま、うしろへ。|はい、そのまま、後ろへ。','前のほうは、今日は、使わないので。','もう少しで、いい感じです。'],
 n=['もう半歩。','あと、こぶしひとつぶん。|あと、こぶし一つぶん。','あごは、出しておいてください。','もう、ほんの少し。','波は、こちらで、待ちますので。','そこから、指二本。'],
 t=['はい、チーズ。','はい、撮ります。','はい、わらって。|はい、笑って。'],
 r=['いただきました。','いいあごです。','いい記念に、なりますね。','ちょうどです。'],
 m=['もう少し、下がれましたね。','ちょっと、陸っぽいですね。','服が、写ってますね。'],
 o=['海が、きれいに撮れました。','何人か、いませんね。','下がりすぎですね。言いましたけど。'],
 e=['お疲れさまでした。仕上がりは、二週間後です。','それでは、乾いたかたから、お帰りください。|それでは、乾いた方から、お帰りください。']),
'otto':dict(d=['五十年前も、ここでした。','靴下、二枚、はいてきました。'],k=['もう少しですか。はい。','お母さん、足、つきますか。'],c=['写真は、毎年、これです。','財布は、車に、置いてきました。'],n=['もう半歩、ですよね。'],u=['これは、写ってないですね。'],a=['いい写真に、なりますね。']),
'tsuma':dict(d=['この服、クリーニングに、出したばかりなんです。','前には、行かないんですね。'],k=['ええ、もう、慣れました。','去年は、ひざまででした。'],c=['お父さん、わらって。|お父さん、笑って。','昆布が、います。'],n=['ここから先は、毎年、息を、止めてます。'],u=['お父さん、どこですか。'],a=['来年も、お願いします。']),
'shunin':dict(d=['あの、証明写真なんですけど。','面接は、このあとです。'],k=['背景は、青で、いいそうです。','そこの機械、こわれてたので。|そこの機械、壊れてたので。'],c=['履歴書が、いま、濡れました。','上半身だけ、写れば、いいので。'],n=['ネクタイが、浮いてきました。','証明、できてますか。'],u=['本人です。'],a=['これで、出します。']),
'furo':dict(d=['お風呂あがりに、呼ばれまして。','一回、乾いたんですけどね。'],k=['帯から、空気が、出てます。','ここ、毎回、深いですね。'],c=['お風呂より、広いです。','裾が、さきに、帰りました。|裾が、先に、帰りました。'],n=['髪、洗ったばかり、なんですけど。'],u=['髪、濡れました。'],a=['もう一回、入ってきます。']),
'tshirt':dict(d=['ピースは、したほうが、いいですか。','ズボン、きのう、買いました。|ズボン、昨日、買いました。'],k=['ポケットに、なにか、入ってきました。','寒くは、ないです。寒くは。'],c=['ピース、まだ、写ってますか。','いま、なにか、通りました。'],n=['ピースだけでも、お願いします。'],u=['ピース、してます。'],a=['ぼく、写ってました？']),
'oneesan':dict(d=['卒業式も、この立ち位置でしたね。','えっ、また、うしろですか。はい。|えっ、また、後ろですか。はい。'],k=['スカート、浮くんですよね。いつも。','先生も、海で、撮ってました。'],c=['いま、だれか、足、さわりました？','化粧は、水に強いやつです。'],n=['あごは、出しておくんですよね。'],u=['笑ってます。中で。'],a=['わたし、目、つぶったかも。']),
'bucho':dict(d=['会社の、決まりなんでね。','わたしは、うしろで、いいから。|わたしは、後ろで、いいから。'],k=['保険の書類は、出してあるから。','午後は、会議だから、早めにね。'],c=['業績より、深いね。','去年は、二人、写らなくてね。'],n=['みんな、笑顔で。これ、業務だから。'],u=['議事録は、あとでいい。'],a=['これ、社内報の、表紙ね。']),
'shinjin':dict(d=['これ、毎年、やるんですか。','研修で、習いました。'],k=['面接で、泳げますかって、聞かれました。','皆さん、落ち着いてますね。'],c=['先輩、ここ、足、つきます？','名刺が、流れていきました。'],n=['下がるの、得意、なので。'],u=['はい。聞こえてます。'],a=['有給、使えば、よかったです。']),
'keiri':dict(d=['靴は、経費で、落ちます。','集合写真、強制じゃ、ないですよね。'],k=['タオルは、経費で、落ちません。','はい、まだ、下がれます。'],c=['電卓は、防水です。','スマホは、もう、あきらめました。'],n=['水は、飲まないように、してます。'],u=['魚のほうが、近いです。'],a=['領収書、お願いします。']),
'tencho':dict(d=['店、あけたまま、来ちゃいました。|店、開けたまま、来ちゃいました。','通りがかりなんですけど、いいんですか。'],k=['つなぎに、海が、入ってます。','わりと、遠浅じゃ、ないですね。'],c=['お客さん、岸で、待ってますね。','まかない、ポケットでした。'],n=['背は、高いほう、なんですけどね。'],u=['息は、店で、します。'],a=['じゃ、店、戻ります。']),
}
L={f'{w}_{c}{i}':(w,*((x.split('|')+[x])[:2] if '|' in x else (x,x))) for w,d in T.items() for c,l in d.items() for i,x in enumerate(l)}
H=[13,11,12,10,42,9,8,94,41]
for i,s in enumerate(H):L[f'h{i}']=(s,'はい。','')
def main(out):
    os.makedirs(out,exist_ok=True);part,n=int(os.environ.get('PART',0)),int(os.environ.get('N',1))
    s=Synthesizer(Onnxruntime.load_once(filename="/tmp/vv/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3"),OpenJtalk("/tmp/vv/dict/open_jtalk_dic_utf_8-1.11"))
    M={}
    for f in ['vvm/0','vvm/15','dl/3','dl/4','dl/9','dl/10','dl/18']:
        with VoiceModelFile.open(f'/tmp/vv/{f}.vvm') as m:
            for c in m.metas:
                for st in c.styles:M[st.id]=f
    sid=lambda k:WHO[L[k][0]][0] if k[0]!='h' or '_' in k else L[k][0]
    ks=sorted([k for k in L if not os.path.exists(f'{out}/{k}.wav')],key=lambda k:M[sid(k)]);ks=ks[len(ks)*part//n:len(ks)*(part+1)//n]
    for f in {M[sid(k)] for k in ks}:
        with VoiceModelFile.open(f'/tmp/vv/{f}.vvm') as m:s.load_voice_model(m)
    for k in ks:
        _,sp,pi,inn=WHO[L[k][0]] if '_' in k else (0,1,-.02,.7);q=s.create_audio_query(L[k][1],sid(k));q.speed_scale=sp*1.04;q.pitch_scale=pi;q.intonation_scale=inn;q.pre_phoneme_length=.03;q.post_phoneme_length=.06;q.pause_length_scale=.7
        if '_n' in k and k[:3]!='cam':q.speed_scale=sp*.97;q.pitch_scale=pi+.02;q.intonation_scale=inn*1.15   # あごの近くでは、少し上ずる
        print(k,L[k][1],'|',q.kana);open(f'{out}/{k}.wav','wb').write(s.synthesis(q,sid(k)))
def pack(out,dst):
    rd=lambda k:(lambda w:np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768)(wave.open(f'{out}/{k}.wav'))
    hs=[rd(f'h{i}') for i in range(len(H))];z=np.zeros(24000*2)
    for i,h in enumerate(hs):o=int(24000*(.02+.05*(i*5%9)));z[o:o+len(h)]+=h*.5
    clips={k:rd(k) for k in L if '_' in k};clips['hai']=z[:int(24000*1.2)];buf,pos,R=[],0,{}
    for k,c in clips.items():
        r=np.sqrt((c[np.abs(c)>.01]**2).mean());c=np.clip(c*.13/r,-.97,.97);R[k]=[round(pos/24000,3),round(len(c)/24000,3),'はい。' if k=='hai' else L[k][2]];gap=np.zeros(3600);buf+=[c,gap];pos+=len(c)+3600
    x=(np.concatenate(buf)*32767).astype(np.int16);w=wave.open(f'{out}/all.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(x.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{out}/all.wav','-b:a','32k',f'{dst}/voice.mp3'],check=True)
    open(f'{dst}/voice.js','w').write('/* src/voice.py が作る。だれ_段番号:[始まり秒, 長さ秒, 字幕] */\nwindow.VOICE='+json.dumps(R,ensure_ascii=False,separators=(',',':')).replace('],','],\n')+';\n');print(pos/24000,len(R))
if __name__=='__main__':
    pack(sys.argv[1],sys.argv[2]) if len(sys.argv)>2 else main(sys.argv[1])
