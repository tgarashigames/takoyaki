/* 音。声は人ごとに a/<id>.mp3 を1本ずつ読み、voice.js の時刻で切り出して鳴らす。ほかの音はその場で作る */
(function(){
'use strict';
const V=window.VOICE,raw={},buf={};let ac=null,master,muted=false,hum=null;const log=[];
const S=window.SND={log,now:()=>0,
 load(id){if(raw[id])return raw[id];return raw[id]=fetch('a/'+id+'.mp3').then(r=>r.arrayBuffer()).then(b=>{raw[id].b=b;if(ac)dec(id)}).catch(()=>{})},
 unlock(){if(ac){if(ac.state!=='running')ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;master.connect(ac.destination);ac.resume();for(const id in raw)if(raw[id].b)dec(id);room()},
 mute(m){muted=m;if(master)master.gain.value=m?0:1},pause(h){if(ac)h?ac.suspend():ac.resume()},
 /* 声。始めたら、かならず最後まで言わせる */
 say(id,k){log.push([S.now(),id,k]);if(!ac||!buf[id])return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[id];g.gain.value=id==='kaisha'?1:1.05;s.connect(g);g.connect(master);s.start(0,V[id][k][0],V[id][k][1]+.06)},
 /* 乗る：布と、肩にかかる重さの音 */
 seat(r){noise(.16,.22,900);tone(130,72,.13,.4,'sine',.02);if(r==='p'){tone(1568,1568,.1,.09,'sine',.05);tone(2093,2093,.4,.09,'sine',.14)}else if(r==='o'){tone(190,150,.2,.07,'sawtooth',.06)}},
 climb(){noise(.07,.1,1400);tone(210,160,.05,.05,'triangle')},
 /* 天井が、すーっと上がる */
 up(){noise(.32,.09,240);tone(52,70,.3,.13,'sine');tone(92,70,.08,.18,'sine',.3)},
 /* 揺れすぎたときの、きしみ */
 creak(v){tone(170+60*v,120+30*v,.16,.05+.05*v,'sawtooth');noise(.1,.06,700)},
 fall(){noise(1.1,.3,600,.1);tone(420,90,1.0,.08,'triangle',.1)},
 thud(v=1){tone(105,48,.18,.55*v,'sine');noise(.12,.32*v,260)},
 chime(){tone(740,740,.35,.1,'sine');tone(587,587,.6,.1,'sine',.3)},
 rare(){[1047,1319,1568,2093].forEach((f,i)=>tone(f,f,.5,.05,'sine',i*.07))},
 click(){noise(.02,.3,3200);tone(1900,900,.03,.08,'square')}};
function dec(id){if(buf[id])return;ac.decodeAudioData(raw[id].b.slice(0),b=>{buf[id]=b},()=>{})}
function tone(a,b,d,v,ty,w=0){if(!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
let nb;function nbuf(){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}return nb}
function noise(d,v,fr,w=0){if(!ac)return;const t=ac.currentTime+w,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();f.type='bandpass';f.frequency.value=fr;f.Q.value=.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.2);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+d+.02)}
/* 広い部屋の、うっすらした空気の音 */
function room(){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();s.loop=true;f.type='lowpass';f.frequency.value=260;g.gain.value=.022;s.connect(f);f.connect(g);g.connect(master);s.start()}
})();
