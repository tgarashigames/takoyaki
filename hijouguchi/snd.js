/* 音。声は voice.mp3 を1本だけ読み、voice.js の時刻で切り出して鳴らす。ほかの音はその場で作る */
(function(){
'use strict';
const V=window.VOICE;let ac=null,master,buf=[],muted=false;const log=[];
const S=window.SND={log,now:()=>0,has:k=>!!V[k]&&(!V[k][3]||S.more),more:0,dur:k=>V[k][1],text:k=>V[k][2],
  /* voice.mp3 は始める前に、voice2.mp3（2回目より後のセリフ）は始めてから読む。だめでも字幕だけは出す */
 raw:[],get(i,f){return fetch(f).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{S.raw[i]=b;if(ac)dec()}).catch(()=>{})},
 load(){return S.get(0,'voice.mp3')},load2(){if(S.ask)return;S.ask=1;S.get(1,'voice2.mp3').then(()=>S.more=1)},
 unlock(){if(ac){if(ac.state!=='running')ac.resume();return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;master.connect(ac.destination);ac.resume();dec();hum0()},
 mute(m){muted=m;if(master)master.gain.value=m?0:1},
 pause(h){if(ac)h?ac.suspend():ac.resume()},
 /* 声。始めたら、かならず最後まで言わせる（途中で止めない） */
 say(k,who='p',vol=1){log.push([S.now(),k,who,vol]);const B=buf[V[k][3]||0];if(!ac||!B)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=B;g.gain.value=vol;s.connect(g);g.connect(master);s.start(0,V[k][0],V[k][1]+.06);},
 /* 足音。d は近さ 0〜1 */
 step(d,run){noise(.07,.05+.34*d*d,run?520:330);tone(95,58,.07,.03+.16*d*d,'sine');noise(.03,.02+.05*d*d,2600)},
 click(){noise(.02,.3,3200);tone(1900,1400,.02,.06,'square')},
 cloth(){noise(.16,.1,1300)},
 thud(){tone(120,60,.1,.2,'sine');noise(.08,.2,400)},
 ok(){tone(880,880,.12,.09,'sine');tone(1318,1318,.3,.09,'sine',.1)},
 ng(){tone(208,196,.34,.13,'triangle')},
 hum(v){if(hg)hg.gain.setTargetAtTime(v,ac.currentTime,.3)}};
function dec(){S.raw.forEach((r,i)=>{if(r&&!buf[i])ac.decodeAudioData(r.slice(0),b=>{buf[i]=b},()=>{})})}
let hg;/* 蛍光灯のうなり */function hum0(){hg=ac.createGain();hg.gain.value=.012;hg.connect(master);for(const[f,v]of[[100,1],[200,.5],[400,.16]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(hg);o.start()}}
function tone(a,b,d,v,ty,w=0){if(!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
let nb;function noise(d,v,fr){if(!ac)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type='bandpass';f.frequency.value=fr;f.Q.value=.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.2);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.4);s.stop(t+d+.02)}
})();
