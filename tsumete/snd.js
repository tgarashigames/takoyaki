/* 音。声は voice.mp3 を1本だけ読み、voice.js の時刻で切り出して鳴らす。ほかの音はその場で作る */
(function(){
'use strict';
const V=window.VOICE;let ac=null,master,buf=null,cur=null,st=null,muted=false;const log=[];
const S=window.SND={log,now:()=>0,dur:k=>V[k][1],text:k=>V[k][2],
 load(){return fetch('voice.mp3').then(r=>r.arrayBuffer()).then(b=>{S.raw=b;if(ac)dec()}).catch(()=>{})},
 unlock(){if(ac){if(ac.state!=='running')ac.resume();return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;master.connect(ac.destination);ac.resume();if(S.raw)dec();strain0()},
 mute(m){muted=m;if(master)master.gain.value=m?0:1},
 pause(h){if(ac)h?ac.suspend():ac.resume()},
 /* 声。who='g' は係員、'p' は並んでいる人（次の人がしゃべると、前の人は黙る） */
 say(k,who='p',vol=1){log.push([S.now(),k,who,vol]);if(!ac||!buf)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;g.gain.value=vol;s.connect(g);g.connect(master);s.start(0,V[k][0],V[k][1]+.06);
  if(who==='p'){S.hush();cur={s,g}}},
 hush(){log.push([S.now(),'-','p',0]);if(!cur)return;const t=ac.currentTime;cur.g.gain.setTargetAtTime(0,t,.02);try{cur.s.stop(t+.12)}catch(e){}cur=null},
 /* ぎゅうぎゅうの音。P 0〜1 */
 strain(P){if(!st)return;const t=ac.currentTime;st.g.gain.setTargetAtTime(P>.02?.012+P*P*.07:0,t,.04);st.f.frequency.setTargetAtTime(180+P*P*900,t,.05);st.o.frequency.setTargetAtTime(46+P*58+(P>.6?Math.random()*14:0),t,.05)},
 pop(){log.push([S.now(),'#pop','x',1]);tone(190,900,.09,.3,'sine');tone(900,140,.28,.22,'triangle',.08);noise(.1,.25,1800)},
 breath(v=1){log.push([S.now(),'#breath','x',v]);noise(.5,.11*v,900)},
 near(){log.push([S.now(),'#near','x',1]);tone(660,660,.1,.12,'sine');tone(990,990,.35,.12,'sine',.09)},
 back(){log.push([S.now(),'#back','x',1]);for(let i=0;i<14;i++)tone(200+i*35,420+i*50,.07,.1,'sine',i*.07)}};
function dec(){ac.decodeAudioData(S.raw.slice(0),b=>{buf=b},()=>{})}
function strain0(){const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';f.type='bandpass';f.Q.value=5;g.gain.value=0;o.connect(f);f.connect(g);g.connect(master);o.start();st={o,f,g}}
function tone(a,b,d,v,ty,w=0){if(!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
let nb;function noise(d,v,fr){if(!ac)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type='bandpass';f.frequency.value=fr;f.Q.value=.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.2);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.4);s.stop(t+d+.02)}
})();
