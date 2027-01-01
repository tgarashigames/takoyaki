# 声を作る。VOICEVOX core 0.16.4 と音声モデル 0.16.3（/tmp/vv/vvm）がいる。
#   python voice.py make <フォルダ> [何番目 いくつ中] → 1本ずつの wav ／ python voice.py pack <フォルダ> <出力先> → voice.mp3 と voice.js
import json,sys,wave,subprocess,os,glob
import numpy as np
A='ann'
# 人: [声の番号, 速さ, 高さ, 抑揚]
V={A:[46,1.0,0,.9],'kacho':[11,1.1,0,1],'ol':[2,1.1,0,1],'gakusei':[12,1.1,0,1],'furo':[42,1.08,0,1],'sagyo':[13,1.1,0,1],'obasan':[94,1.1,-.03,1],'pony':[8,1.12,0,1],'ojii':[21,1.05,-.02,1],'dress':[9,1.08,0,1],'afro':[33,1.1,0,.9]}
# r=顔を出したとき p=引かれているとき l=連れていかれるとき o=次の人まで出たとき s=戻ってしまったとき。「読み｜字幕」
L={
A:dict(start=['お一人ずつ、お取りください。'],two=['お一人ずつ、です。','お二人、出ています。'],ok=['あたまだけで、けっこうです。｜頭だけで、結構です。','ちょうど、お一人です。'],last=['最後の、お一人です。'],end=['お取りいただき、ありがとうございました。']),
'kacho':dict(r=['あ、次、わたしですか。｜あ、次、私ですか。','すみません、いま、ネクタイを。','前のかたは、もう、行かれましたか。｜前の方は、もう、行かれましたか。'],p=['あ、そこを、持つんですね。','会社には、外回りと、言ってあります。','腰は、ゆっくりめで、お願いします。'],l=['では、行ってまいります。'],o=['部下まで、出てしまいました。'],s=['あ、戻ります。']),
'ol':dict(r=['ちょっと待ってください、前髪だけ。','え、もう、わたしの番ですか。｜え、もう、私の番ですか。','呼ばれるなら、昨日がよかったです。'],p=['自分で、出られるんですけどね。','毎年、これで、年が明けます。','つめ、切ったばかりですか。｜爪、切ったばかりですか。'],l=['お先に、失礼します。'],o=['二人は、だめなんですよ。'],s=['下で、待ってますね。']),
'gakusei':dict(r=['あ、はい。います。','寝ぐせ、ついてます？','中、けっこう、静かですよ。'],p=['いま、足、持たれてます。','バイトの面接より、緊張します。','伸びるの、服だけに、してほしいです。'],l=['親には、言わないでください。'],o=['すみません、つられました。'],s=['まだ、早かったですね。']),
'furo':dict(r=['風呂あがりなんじゃが。','ちょうど、あったまったところじゃ。','わしで、ええのかの。'],p=['帯だけは、持たんでくれ。','若いころは、二枚重ねじゃった。','湯ざめするのう。｜湯冷めするのう。'],l=['達者でな。'],o=['連れが、ついてきてしもうた。'],s=['もう一度、つかるかの。']),
'sagyo':dict(r=['はい、準備、できてます。','安全確認、よし。','ヘルメット、置いてきました。'],p=['上、ぶつからないですか。','昨日も、この高さでした。','力、抜いたほうが、いいですか。'],l=['ご安全に。'],o=['二名、出ました。'],s=['いったん、下がります。']),
'obasan':dict(r=['あら、もう、わたし。｜あら、もう、私。','口紅、まだなんですけど。','心の準備って、いつも、間に合わないのよ。'],p=['痛くは、ないの。慣れたの。','前の人の靴下、いい色だったわ。','重いって、言わないでね。'],l=['お世話さまでした。'],o=['あらやだ、後ろの人まで。'],s=['じゃあ、お茶、飲みなおします。｜じゃあ、お茶、飲み直します。']),
'pony':dict(r=['え、顔、はれてません？｜え、顔、腫れてません？','あ、どうも。次の者です。｜あ、どうも。次の者です。','今日は、ないって、聞いてたんですけど。'],p=['わ、けっこう、高いですね。','友だちは、まだ、中です。','これ、何に使うんですか。'],l=['いってきます。'],o=['後ろの人が、離してくれなくて。'],s=['出直します。']),
'ojii':dict(r=['整える髪は、ないんですがね。','四十年、ここに、勤めております。｜40年、ここに、勤めております。','どうぞ、お手柔らかに。'],p=['昔は、木の箱でした。','わたしは、やわらかいほうです。｜私は、やわらかいほうです。','あたまが、いちばん、すべるんです。｜頭が、いちばん、すべるんです。'],l=['いい、仕事でした。'],o=['後任も、一緒でしたか。'],s=['定年は、まだ先ですか。']),
'dress':dict(r=['今日のために、おろしたんです。','しわに、なってません？','見えてるの、あたまだけですよね。｜見えてるの、頭だけですよね。'],p=['すそ、気をつけてください。','香りつきは、別料金です。','結婚式も、これで、出ました。'],l=['二次会には、行きません。'],o=['やだ、おそろいみたい。'],s=['着替えてきます。']),
'afro':dict(r=['髪、つかえませんでしたか。','ここ、何枚目ですか。','呼びました、よね。'],p=['箱、押さえてもらって、いいですか。','下の人、握力が、強いです。','途中で、やめないで、くださいね。'],l=['髪、つぶれてませんか。'],o=['手を、離すタイミングが。'],s=['髪だけ、残しておきます。']),
}
C={f'{w}_{k}{i}':(w,*((t.split('｜')+[t])[:2])) for w,d in L.items() for k,a in d.items() for i,t in enumerate(a)}
def make(out,part=0,n=1):
    from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
    os.makedirs(out,exist_ok=True);s=Synthesizer(Onnxruntime.load_once(filename=glob.glob('/tmp/vv/voicevox_onnxruntime*/lib/*.so.*')[0]),OpenJtalk(glob.glob('/tmp/vv/dict/open_jtalk*')[0]),cpu_num_threads=2)
    who=list(V)[part::n];need={V[w][0] for w in who}
    for f in glob.glob('/tmp/vv/vvm/*.vvm'):
        with VoiceModelFile.open(f) as m:
            if need&{st.id for c in m.metas for st in c.styles}:s.load_voice_model(m)
    for k,(w,t,_) in C.items():
        if w not in who or os.path.exists(f'{out}/{k}.wav'):continue
        i,sp,pi,inn=V[w];q=s.create_audio_query(t,i);q.speed_scale=sp;q.pitch_scale=pi;q.intonation_scale=inn;q.pause_length_scale=.75;q.pre_phoneme_length=.03;q.post_phoneme_length=.06
        print(k,t,'|',q.kana);open(f'{out}/{k}.wav','wb').write(s.synthesis(q,i))
def pack(out,dst):
    buf,pos,T=[],0,{}
    for k,(w,_,sub) in C.items():
        r=wave.open(f'{out}/{k}.wav');c=np.frombuffer(r.readframes(r.getnframes()),np.int16)/32768;rms=np.sqrt((c[np.abs(c)>.01]**2).mean());c=np.clip(c*.13/rms,-.97,.97)
        T[k]=[round(pos/24000,3),round(len(c)/24000,3),sub];g=np.zeros(int(24000*.12));buf+=[c,g];pos+=len(c)+len(g)
    x=(np.concatenate(buf)*32767).astype(np.int16);w=wave.open(f'{out}/all.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(x.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{out}/all.wav','-b:a','32k',f'{dst}/voice.mp3'],check=True)
    open(f'{dst}/voice.js','w').write('/* src/voice.py が作る。人_場面:[始まり秒, 長さ秒, 字幕] */\nwindow.VOICE='+json.dumps(T,ensure_ascii=False).replace('], ','],\n')+';\n');print(len(C),'本',pos/24000,'秒')
if __name__=='__main__':
    make(sys.argv[2],*map(int,sys.argv[3:5])) if sys.argv[1]=='make' else pack(sys.argv[2],sys.argv[3])
