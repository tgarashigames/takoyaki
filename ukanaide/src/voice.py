"""声を作る。VOICEVOX core 0.16.4 と音声モデル（/tmp/vv/vvm と /tmp/vv/dl）がいる。
  python voice.py 出力フォルダ … 1本ずつの wav ／ python voice.py 出力フォルダ 置き場所 … voice.mp3 と voice.js にまとめる
名前は「人の頭文字 + 場面 + 番号」。人: t田中 k鈴木 s佐藤 y山本 b部長
場面: s座らされた S天井すれすれで座らされた f浮いている u天井が近い g天井に頭が入った e終わったあと ／ 部長は L軽い話 H重い話 M雑談 A始め Z終わり R講評"""
import json, sys, wave, subprocess, os
import numpy as np
WHO = {'t': (11, 1.06, 0, 1.), 'k': (2, 1.06, -.03, .85), 's': (21, 1.02, -.01, 1.), 'y': (9, 1.06, 0, .95), 'b': (13, .98, 0, .95)}   # 声の番号、速さ、高さ、抑揚
T = {
't': {'s': ['すみません、つい。', 'あ、戻りました。', '議事録は、取れてます。', '最近、体が、軽くて。', '腰は、椅子に、あったんですけど。'],
      'S': ['いま、髪が、触りました。', 'あと少しで、議事録が、途切れるところでした。', '前髪に、天井の粉が、つきました。'],
      'f': ['あ、浮いてますね、私。', 'お気になさらず、続けてください。', 'このままでも、メモは、取れます。', 'ここ、電波が、いいです。'],
      'u': ['天井、近いです。', 'そろそろ、です。'], 'g': ['すみません、いま、天井の中です。', '配線が、きれいです。', 'ここからでも、聞こえてます。'],
      'e': ['次回も、浮くと思います。', '今日は、低かったほうです。']},
'k': {'s': ['失礼しました。', 'いえ、自分で、座れたんですけど。', '聞いてました。聞いてたから、です。', '靴は、無事です。', '昨日よりは、座れてます。'],
      'S': ['つむじが、ひやっとしました。', '引くの、もう少し、早めで、お願いします。', 'ぎりぎりまで、見てましたよね。'],
      'f': ['方向性、って聞くと、だめなんです。', '足が、つかないです。', '机の上、ほこり、ありますね。', '前の会社では、浮かなかったです。'],
      'u': ['あの、天井。', '上、来てます。'], 'g': ['暗いです。', '前にも、誰か、来てますね、ここ。', 'このまま、参加します。'],
      'e': ['椅子に、座った気が、しません。', '天井の高い会社に、すればよかった。']},
's': {'s': ['や、申し訳ない。', 'この年で、浮くとは。', '重いほうなんですがね。', 'どっこいしょ。', '健康診断では、何も、言われてません。'],
      'S': ['頭皮が、感じました。', 'もう、覚悟は、してました。', 'いまのは、際どかった。'],
      'f': ['あ、始まりました。', '若いころは、もっと、高かったんです。', '膝は、楽なんです。', '家でも、たまに、こうです。'],
      'u': ['頭、頭。', 'ぶつかりますよ、私。'], 'g': ['ああ、懐かしい。', '電球、替えときますか。', '慣れてます。'],
      'e': ['腰には、いいんですよ。', '来週は、重りを、持ってきます。']},
'y': {'s': ['はい、座りました。', '資料は、離してません。', 'お手数、おかけします。', '座ってるつもりでした。', '毎回、すみませんね。'],
      'S': ['いま、天井と、目が合いました。', '髪、セットしたばかりなので。', '助かりましたけど、遅いです。'],
      'f': ['資料の、3ページ目から、浮きました。', '上のほうが、暖かいです。', '娘には、言ってません。', '話が長いと、上がるんです。'],
      'u': ['そろそろ、お願いします。', 'もう、つきますよ。'], 'g': ['天井裏、意外と、広いです。', '資料だけ、先に、落としますね。', 'あとで、迎えに、来てください。'],
      'e': ['次は、地下の会議室が、いいです。', '浮いたぶんは、残業に、なりますか。']},
'b': {'L': ['えー、今期は、ふわっと、いきたいと思います。', '方向性としては、いい感じの、方向です。', 'シナジーを、こう、ふくらませて。', '細かいことは、追い追い。', 'みなさんの、空気感を、大事に。', 'とりあえず、走りながら、考えましょう。', '数字は、いったん、忘れましょう。', 'そこは、よしなに、お願いします。', 'みなさん、わくわく、してますか。', 'いわゆる、次の、ステージです。', 'あとは、気持ちの、問題です。', 'ざっくり言うと、ざっくりです。', '昨日、いい夢を、見ました。', '私も、若いころは、風でした。'],
      'H': ['次に、予算の、話です。', '残業代の、件です。', '先月の、赤字ですが。', '人事異動が、あります。', '再検査の人が、います。', '社長が、いま、下に来ています。'],
      'M': ['私の、ひもは、気にしないでください。', 'ひもは、総務が、持っています。'], 'A': ['それでは、会議を、始めます。'], 'Z': ['以上です。着席のまま、解散してください。'],
      'R': ['今日は、みなさん、地に足が、ついていました。', '少し、浮ついて、いましたね。', '天井が、へこみました。']}}
YOMI = {'際どかった': 'きわどかった', '私も、若': 'わたしも、若', '私の、ひ': 'わたしの、ひ', 'この年で': 'この歳で', 'お手数': 'おてすう', '来てます': 'きてます', '今期': 'こんき', '追い追い': 'おいおい', '上、': 'うえ、', '頭、頭': 'あたま、あたま', '下に': 'したに', '途切れる': 'とぎれる', '総務': 'そうむ'}
L = {w+k+str(i): t for w, d in T.items() for k, l in d.items() for i, t in enumerate(l)}
def main(out):
    from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
    os.makedirs(out, exist_ok=True); s = Synthesizer(Onnxruntime.load_once(filename='/tmp/vv/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3'), OpenJtalk('/tmp/vv/dict/open_jtalk_dic_utf_8-1.11')); need = {v[0] for v in WHO.values()}
    for f in ['vvm/0', 'vvm/5', 'vvm/15', 'dl/3', 'dl/4', 'dl/9', 'dl/10', 'dl/18']:
        with VoiceModelFile.open(f'/tmp/vv/{f}.vvm') as m:
            if need & {st.id for c in m.metas for st in c.styles}: s.load_voice_model(m)
    for k, t in L.items():
        if os.path.exists(f'{out}/{k}.wav'): continue
        i, sp, pi, inn = WHO[k[0]]
        for a, b in YOMI.items(): t = t.replace(a, b)
        q = s.create_audio_query(t, i); q.speed_scale = sp*(1.12 if k[1] == 'u' else 1); q.pitch_scale = pi+(.02 if k[1] in 'uS' else 0); q.intonation_scale = inn; q.pause_length_scale = .55; q.pre_phoneme_length = .03; q.post_phoneme_length = .06
        print(k, t, '|', q.kana); open(f'{out}/{k}.wav', 'wb').write(s.synthesis(q, i))
def pack(out, dst):
    buf, pos, V = [], 0, {}
    for k, t in L.items():
        w = wave.open(f'{out}/{k}.wav'); c = np.frombuffer(w.readframes(w.getnframes()), np.int16)/32768; r = np.sqrt((c[np.abs(c) > .01]**2).mean()); c = np.clip(c*.13/r, -.97, .97)
        # 口の動き: 50ミリ秒ごとの大きさを 0-9 で持つ
        n = 1200; e = [np.sqrt((c[i:i+n]**2).mean()) for i in range(0, len(c), n)]; m = ''.join(str(min(9, int(x/.2*9))) for x in e)
        V[k] = [round(pos/24000, 3), round(len(c)/24000, 3), t, m]; g = np.zeros(3600); buf += [c, g]; pos += len(c)+len(g)
    x = (np.concatenate(buf)*32767).astype(np.int16); w = wave.open(f'{out}/all.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(x.tobytes()); w.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{out}/all.wav', '-b:a', '32k', f'{dst}/voice.mp3'], check=True)
    open(f'{dst}/voice.js', 'w').write('/* src/voice.py が作る。名前:[始まり秒, 長さ秒, 字幕, 口の大きさ(50ミリ秒ごと)] */\nwindow.VOICE='+json.dumps(V, ensure_ascii=False, indent=0)+';\n'); print(pos/24000, len(V))
if __name__ == '__main__': pack(sys.argv[1], sys.argv[2]) if len(sys.argv) > 2 else main(sys.argv[1])
