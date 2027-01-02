# 声を作る。VOICEVOX core 0.16.4 と音声モデル（/tmp/vv/）がいる。 python src/voice.py <作業フォルダ> → a/voice*.mp3 と voice.js
import json,sys,wave,subprocess,os,re
import numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lines import *
out=sys.argv[1];here=os.path.dirname(os.path.abspath(__file__))+'/..';os.makedirs(out,exist_ok=True)
K=[]
for i,(t,h,it) in enumerate(SEC):
    K.append((f'h{i}',CLERK,h,0 if i<5 else 1));K+=[(f'i{i}_{j}',CLERK,x[0],0 if i<5 else 1) for j,x in enumerate(it)]
K+=[(f'{k}{i}',CLERK,v,0) for k,l in W.items() for i,v in enumerate(l)]
for p,(a,b,c,d,l,e) in P.items(): K+=[(f'{p}_{i}',(a,b,c,d),v,2) for i,v in enumerate(l)]+[(f'{p}_e{i}',(a,b,c,d),v,2) for i,v in enumerate(e)]
from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
s=Synthesizer(Onnxruntime.load_once(filename="/tmp/vv/voicevox_onnxruntime-linux-x64-1.17.3/lib/libvoicevox_onnxruntime.so.1.17.3"),OpenJtalk("/tmp/vv/dict/open_jtalk_dic_utf_8-1.11"),cpu_num_threads=3)
for f in(0,4,10,15,18):
    with VoiceModelFile.open(f'/tmp/vv/vvm/{f}.vvm') as m: s.load_voice_model(m)
B=[[],[],[]];pos=[0,0,0];V={}
for k,(i,sp,pi,inn),v,g in K:
    say=v.split('>')[0].replace('「','').replace('」','、').replace('、、','、').replace('、。','。');q=s.create_audio_query(say,i);q.speed_scale=sp*1.06;q.pitch_scale=pi;q.intonation_scale=inn;q.pre_phoneme_length=.03;q.post_phoneme_length=.06;q.pause_length_scale=.55
    f=f'{out}/{abs(hash(0))}{k}.wav';open(f,'wb').write(s.synthesis(q,i));print(k,q.kana)
    r=wave.open(f);c=np.frombuffer(r.readframes(r.getnframes()),np.int16)/32768;c=np.clip(c*.13/np.sqrt((c[np.abs(c)>.01]**2).mean()),-.97,.97)
    V[k]=[g,round(pos[g]/24000,3),round(len(c)/24000,3),v.split('>')[-1],''.join(str(int(min(9,np.sqrt((c[j:j+1200]**2).mean())*38))) for j in range(0,len(c),1200))]
    B[g]+=[c,np.zeros(4800)];pos[g]+=len(c)+4800
for g in range(3):
    x=(np.concatenate(B[g])*32767).astype(np.int16);f=wave.open(f'{out}/_.wav','wb');f.setnchannels(1);f.setsampwidth(2);f.setframerate(24000);f.writeframes(x.tobytes());f.close();subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{out}/_.wav','-b:a','40k',f'{here}/a/voice{g}.mp3'],check=True)
open(f'{here}/voice.js','w').write('/* src/voice.py が作る。VOICE={せりふ: [何番の音, 始まり秒, 長さ秒, 字幕, 口の開き]}  SECS=[見出し, 品目[印字, 右はし]] */\nwindow.VOICE='+json.dumps(V,ensure_ascii=False,indent=0)+';\nwindow.SECS='+json.dumps([[t,[x[1:] for x in it]] for t,_,it in SEC],ensure_ascii=False)+';\n')
print([p/24000 for p in pos],max((v[2],v[3]) for v in V.values()))
