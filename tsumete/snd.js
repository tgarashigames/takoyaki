/* 音。声は voice.mp3（基本）と voice2.mp3（追加のひとこと。遊び始めてから読む）、voice3.mp3（演出の声。題名の画面で読む）を、voice.js の時刻で切り出して鳴らす。ほかの音はその場で作る */
(function(){
'use strict';
const V=window.VOICE;let ac=null,master,bufs=[],raws=[],lastC=null,st=null,muted=false;const log=[];
const S=window.SND={log,now:()=>0,dur:k=>V[k][1],text:k=>V[k][2],
 load(i=0){if(raws[i]||bufs[i])return;raws[i]=1;return fetch(['voice.mp3','voice2.mp3','voice3.mp3'][i]).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{raws[i]=b;if(ac)dec(i)}).catch(()=>{raws[i]=0})},
 /* もう鳴らせる声か。追加の分は、読み終わるまで選ばせない */
 has:k=>!V[k][4]||!!bufs[V[k][4]]||S.all,
 /* 読み終わっているか（声に戻すのは、始めたあとの数秒で間に合う） */
 got:i=>!!bufs[i]||raws[i]instanceof ArrayBuffer||S.all,
 unlock(){if(ac){if(ac.state!=='running')ac.resume();return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;master.connect(ac.destination);ac.resume();dec(0);dec(1);dec(2);strain0()},
 mute(m){muted=m;if(master)master.gain.value=m?0:1},
 pause(h){if(ac)h?ac.suspend():ac.resume()},
 /* 声。始めたら、かならず最後まで言わせる（途中で止めない） */
 say(k,who='p',vol=1){log.push([S.now(),k,who,vol]);const b=bufs[V[k][4]|0];if(!ac||!b)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=vol;s.connect(g);g.connect(master);s.start(0,V[k][0],V[k][1]+.06);if(k[0]==='c')lastC=g;},
 /* 限界の声が残っているうちにひとことが始まるとき、限界の声を小さくする（ひとことを聞こえやすく。声は止めない） */
 soften(){log.push([S.now(),'~','x',0]);if(lastC)lastC.gain.setTargetAtTime(.25,ac.currentTime,.06)},
 /* ぎゅうぎゅうの音。P 0〜1 */
 strain(P){if(!st)return;const t=ac.currentTime;st.g.gain.setTargetAtTime(P>.02?.012+P*P*.07:0,t,.04);st.f.frequency.setTargetAtTime(180+P*P*900,t,.05);st.o.frequency.setTargetAtTime(46+P*58+(P>.6?Math.random()*14:0),t,.05)},
 pop(){log.push([S.now(),'#pop','x',1]);tone(190,900,.09,.3,'sine');tone(900,140,.28,.22,'triangle',.08);noise(.1,.25,1800)},
 breath(v=1){log.push([S.now(),'#breath','x',v]);noise(.5,.11*v,900)},
 near(){log.push([S.now(),'#near','x',1]);tone(660,660,.1,.12,'sine');tone(990,990,.35,.12,'sine',.09)},
 back(){log.push([S.now(),'#back','x',1]);for(let i=0;i<14;i++)tone(200+i*35,420+i*50,.07,.1,'sine',i*.07)}};
/* 24kHz のまま広げる（場所を半分にする） */
function dec(i){const r=raws[i];if(!(r instanceof ArrayBuffer))return;raws[i]=1;let c=ac;try{c=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,24000)}catch(e){}c.decodeAudioData(r,b=>{bufs[i]=b},()=>{raws[i]=0})}
/* 限界が近いときの、きしむ音。k 0〜1 */
S.off=()=>{tone(120,60,.12,.25,'square');noise(.06,.3,700)};   // 停電のスイッチ
S.shut=d=>{for(let i=0;i<d*14;i++)setTimeout(()=>{noise(.06,.22,900+Math.random()*900);tone(150,110,.05,.08,'square')},i*70)};   // シャッター
S.creak=k=>{log.push([S.now(),'#creak','x',k]);const f=260+k*520+Math.random()*120;tone(f,f*.72,.05+.03*Math.random(),.05+.1*k,'sawtooth');noise(.05,.05+.1*k,1400+k*1600)};
function strain0(){const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';f.type='bandpass';f.Q.value=5;g.gain.value=0;o.connect(f);f.connect(g);g.connect(master);o.start();st={o,f,g}}
function tone(a,b,d,v,ty,w=0){if(!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
let nb;function noise(d,v,fr){if(!ac)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type='bandpass';f.frequency.value=fr;f.Q.value=.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.2);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.4);s.stop(t+d+.02)}
})();
