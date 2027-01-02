# 声を作る。VOICEVOX core 0.16.4 と音声モデル 0・5・15（/tmp/vv/vvm）がいる。せりふは ../data.js から読む。
#   python voice.py make <作業フォルダ> <何番目> <いくつに分ける> → 1本ずつの wav（もうあるものは作らない）
#   python voice.py pack <作業フォルダ> → 人ごとの ../a/v_<id>.mp3 と ../voice.js
import json,sys,wave,subprocess,os,hashlib,re
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));P=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require(process.argv[1]).PEOPLE))',HERE+'/../data.js']))
K=[(w,k+str(i),v) for w,p in P.items() for k,l in p['lines'].items() for i,v in enumerate(l)]
fn=lambda out,w,v:f"{out}/{w}_{hashlib.md5(json.dumps([P[w]['voice'],v]).encode()).hexdigest()[:10]}.wav"
def make(out,part,n):
    from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
    s=Synthesizer(Onnxruntime.load_once(filename="/tmp/vv/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3"),OpenJtalk("/tmp/vv/dict/open_jtalk_dic_utf_8-1.11"),cpu_num_threads=1);M={}
    for f in('0','5','15'):
        with VoiceModelFile.open(f'/tmp/vv/vvm/{f}.vvm') as m:
            for c in m.metas:
                for st in c.styles:M[st.id]=f
    ks=sorted([k for k in K if not os.path.exists(fn(out,k[0],k[2]))],key=lambda k:(M[P[k[0]]['voice'][0]],k[0]))[part::n]
    for f in {M[P[k[0]]['voice'][0]] for k in ks}:
        with VoiceModelFile.open(f'/tmp/vv/vvm/{f}.vvm') as m:s.load_voice_model(m)
    for w,k,v in ks:
        i,sp,pi,inn=P[w]['voice'];q=s.create_audio_query(v.split('>')[0],i);q.speed_scale=sp*1.06;q.pitch_scale=pi;q.intonation_scale=inn;q.pre_phoneme_length=.03;q.post_phoneme_length=.06;q.pause_length_scale=.5
        print(w,k,q.kana);open(fn(out,w,v),'wb').write(s.synthesis(q,i))
# 字幕。読みのための読点は消す。残したい読点は、ここに書いたとおりに出す
SUB={re.sub('、','',t.replace('|','')):t for t in '''
名刺は、下から失礼します。
では、もう少し下で。
腰は先週、替えました。
床が開くまで、少々お待ちください。
いえいえ、こちらこそ低く。
上から、いただいてしまった。
名刺、下まで行きましたね。
では、続きは床の下で。
切らしておりました。いま刷ります。
もしもし。はい、いま下げています。
床下、空いております。
いい低さでした。次の床、開いてます。
名刺、いま切り出します。
はい、床です。
床下で、負けるわけには。
天井の穴は、経費で落ちました。
上の階のかたは、皆さんこちらから。
傘はいりません。名刺しか降りませんので。
会議中ですので、低めの声で。
あ、下の下の階に落ちました。
たしかに、下からいただきました。
経費で、いま刷りますね。
はい、下の階です。上の階ですか？
次は、名刺。名刺です。
奥野です。終点の、下から来ました。
電車が来たら、止まる。名刺も同じです。
もう少し低いと、乗りかえが便利です。
座ると、負けた気がしましてね。
頂戴します。この先、揺れません。
名刺、発車までお待ちください。
はい。いま名刺の乗りかえ中です。
ここのお湯、名刺にいいんですよ。
湯ざめしますよ、その高さ。
ぬれない紙で、いま刷りますね。
肩まで、名刺まで、つかってください。
はい、湯田です。いま名刺につかってます。
腕が短いので、体ごと下げます。
隕石の日も、名刺は切らしませんでした。
皮は、きょうは置いてきました。
地層のぶん、こちらが低い。
次は、展示室でお会いしましょう。
石に彫りますので、お待ちを。
はい、骨山です。ええ、絶滅の件で。
あの隕石、ここから来たんですよ。
はじめまして！冷房、切りますね！
名刺は、よく焼けた面を上に！
冷たいマグマ、お持ちしましょうか！
名刺、飲み物になりました！
頂戴します！あち！いえ、涼しいです！
まん中は、もっと過ごしやすいですよ！
名刺、いま焼きます！
はい火口です！いま、すずんでます！
ここが、いちばんまん中です。
浮いて、見えますか。
スタンプは、もう押されましたか。
いまは、こちらが下です。
落ちませんね。離れてはいきますが。
名刺、いま固まります。
はい、まん中です。
ようこそ。足から、いらっしゃいましたね。
アシモトです。日本のかたは、いつも足からです。
うちの庭、よく人が生えるんです。
となりの牛も、名刺を持っています。
こちらのほうが、失礼がありませんね。
名刺、空へ落ちました。
あとで、鳥が返しにきます。
頂戴します。このまま、空へどうぞ。
はい、裏側です。
裏側の、裏側ですね。
地球、落としていませんか。
重さがない分、こちらが低い。
頂戴します。次のかたは、もう少し先に。
名刺、いま光らせます。
はしっこ支店の端野です。
ここから先は、地図が白いんです。
名刺より先に、光が着きました。
はい、はしっこです。
下で、何してるの。ああ、名刺か。
先方、もう低い？
お茶、ここに置きますね。上に行きますけど。
これが、名刺ですか。
わたしも、いつか床を。
はい、いまの低さ、記録しました。
ただいまの低さ、規定どおりです。
ただいまから、お昼休みです。名刺は、そのままで。
午後のお辞儀を、再開します。
上へ、まいります。下のかたは、下のままで。
'''.strip().split('\n')}
def sub(v):
    if '>' in v:return v.split('>')[1]
    p=re.split('(?<=[。！？])',v.replace('、',''));w=''.join(p)
    return SUB.get(w) or ''.join(SUB.get(x,x) for x in p)
def pack(out):
    T={}
    for w in P:
        buf=[];pos=0;T[w]={}
        for ww,k,v in K:
            if ww!=w:continue
            r=wave.open(fn(out,w,v));c=np.frombuffer(r.readframes(r.getnframes()),np.int16)/32768;c=np.clip(c*.13/np.sqrt((c[np.abs(c)>.01]**2).mean()),-.97,.97)
            m=''.join(str(int(min(9,np.sqrt((c[j:j+1200]**2).mean())*38))) for j in range(0,len(c),1200))
            T[w][k]=[round(pos/24000,3),round(len(c)/24000,3),sub(v),m];buf+=[c,np.zeros(4800)];pos+=len(c)+4800
        x=(np.concatenate(buf)*32767).astype(np.int16);f=wave.open(f'{out}/_{w}.wav','wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(24000);f.writeframes(x.tobytes());f.close()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{out}/_{w}.wav','-b:a','32k',f'{HERE}/../a/v_{w}.mp3'],check=True)
    open(HERE+'/../voice.js','w').write('/* src/voice.py が作る。人: {せりふ: [始まり秒, 長さ秒, 字幕, 口の開き]} */\nwindow.VOICE='+json.dumps(T,ensure_ascii=False,separators=(',',':')).replace('},"','},\n"')+';\n')
    print({w:round(sum(v[1] for v in t.values())) for w,t in T.items()},sorted(((v[1],v[2]) for t in T.values() for v in t.values()),reverse=True)[:6]);print([v[2] for t in T.values() for v in t.values()])
if __name__=='__main__':make(sys.argv[2],int(sys.argv[3]),int(sys.argv[4])) if sys.argv[1]=='make' else pack(sys.argv[2])
