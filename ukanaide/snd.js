/* 音。声は voice0.mp3（はじめにいるぶん）と voice1.mp3（のこり）を読み、voice.js の時刻で切り出して鳴らす。ほかの音はその場で作る */
(function(){
'use strict';
const V=window.VOICE;let ac=null,master,buf=[],raw=[],muted=false,nb;const log=[];
const S=window.SND={log,now:()=>0,dur:k=>V[k][1],text:k=>V[k][2],lip:(k,t)=>+(V[k][3][t/.05|0]||0),
 has:k=>!V[k][4]||!!raw[1],
 load:async()=>{for(const n of[0,1])try{raw[n]=await(await fetch(`voice${n}.mp3`)).arrayBuffer();if(ac)dec(n)}catch(e){}},
 unlock(){if(ac){if(ac.state!=='running')ac.resume();return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;master.connect(ac.destination);ac.resume();for(const n of[0,1])if(raw[n])dec(n);air()},
 mute(m){muted=m;if(master)master.gain.value=m?0:1},
 pause(h){if(ac)h?ac.suspend():ac.resume()},
 /* 声。始めたら、かならず最後まで言わせる。inside=天井の中から（こもった声） */
 say(k,inside){log.push([S.now(),k]);const b=buf[V[k][4]];if(!ac||!b)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;let o=g;if(inside){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=620;f.Q.value=1.2;g.gain.value=1.7;g.connect(f);o=f}else g.gain.value=k[0]==='b'?.85:1;s.connect(g);o.connect(master);s.start(0,V[k][0],V[k][1]+.05)},
 up(){noise(.7,.05,700,.5)},
 sit(d){tone(120,52,.16,.4,'sine');noise(.16,.22,420,.05);if(d<8)tone(2600,2400,.05,.03,'sine',.02)},
 good(){tone(1320,1320,.5,.05,'sine');tone(1980,1980,.6,.03,'sine',.05)},
 bump(){tone(150,58,.2,.6,'sine');noise(.09,.5,900,.01);noise(.35,.16,2600,.02,.12);tone(520,470,.07,.1,'triangle',.16);tone(610,560,.06,.07,'triangle',.25)},
 bell(){for(const[f,w]of[[659,0],[523,.45]])tone(f,f,1.1,.11,'sine',w)}};
function dec(n){ac.decodeAudioData(raw[n].slice(0),b=>{buf[n]=b},()=>{})}
function nbuf(){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}return nb}
/* 空調の音 */
function air(){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();s.loop=true;f.type='lowpass';f.frequency.value=260;g.gain.value=.035;s.connect(f);f.connect(g);g.connect(master);s.start()}
function tone(a,b,d,v,ty,w=0){if(!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
function noise(d,v,fr,at=.02,w=0){if(!ac)return;const t=ac.currentTime+w,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();f.type='bandpass';f.frequency.value=fr;f.Q.value=.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(at,d*.6));g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+d+.02)}
})();
