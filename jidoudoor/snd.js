/* 音。声は人ごとに a/<id>.mp3 を1本ずつ読み、voice.js の時刻で切り出して鳴らす。ほかの音はその場で作る */
(function(){
'use strict';
const V=window.VOICE,raw={},buf={};let ac=null,master,muted=false,hum=null;const log=[];
const S=window.SND={log,now:()=>0,
 /* must … 読めなかったら知らせる（演出の声） */
 load(id,must){if(!raw[id])raw[id]=fetch('a/'+id+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{raw[id].b=b;if(ac)dec(id)}).catch(()=>{raw[id]=null;if(must)throw 0});return raw[id]},
 unlock(){if(ac){if(ac.state!=='running')ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;master.connect(ac.destination);ac.resume();for(const id in raw)if(raw[id]&&raw[id].b)dec(id);room()},
 mute(m){muted=m;if(master)master.gain.value=m?0:1},pause(h){if(ac)h?ac.suspend():ac.resume()},
 /* 声。始めたら、かならず最後まで言わせる */
 say(id,k){S.play(id,V[id][k][0],V[id][k][1],k)},
 play(id,at,len,k){log.push([S.now(),id,k||at]);if(!ac||!buf[id])return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[id];g.gain.value=id==='naka'?1:1.05;s.connect(g);g.connect(master);s.start(0,at,len+.06)},
 knock(){tone(260,150,.07,.5,'sine');noise(.04,.35,1500)},
 no(){tone(220,210,.12,.12,'square')},
 /* 電気が落ちる・もどる */
 power(on){if(on){tone(60,120,.5,.2,'triangle');tone(1200,1200,.08,.05,'sine',.35)}else{tone(140,38,.9,.35,'triangle');noise(.08,.4,700)}},
 step(v=1){noise(.05,.07*v,500);tone(90,55,.06,.1*v,'sine')},
 /* 手で引くドア。重いガラスがレールをすべる音と、手のひらがキュッと鳴る音 */
 open(){noise(.42,.3,420);noise(.34,.1,2600,.02);tone(980,1500,.11,.045,'triangle',.02);tone(120,70,.12,.22,'sine',.33)},
 close(){noise(.5,.16,380);tone(110,62,.14,.26,'sine',.46)},
 good(){tone(1568,1568,.09,.09,'sine',.02);tone(2093,2093,.32,.09,'sine',.11)},
 chime(){tone(740,740,.35,.1,'sine');tone(587,587,.6,.1,'sine',.3)},
 bonk(){tone(210,80,.22,.6,'sine');tone(1240,1180,.5,.07,'triangle',.005);noise(.07,.45,900);for(let i=0;i<5;i++)tone(330-i*12,320-i*12,.05,.06,'triangle',.07+i*.055)},
 /* 近づいたときの心臓の音 */
 beat(){tone(62,44,.13,.5,'sine');tone(58,42,.12,.3,'sine',.17)}};
function dec(id){if(buf[id])return;ac.decodeAudioData(raw[id].b.slice(0),b=>{buf[id]=b},()=>{})}
function tone(a,b,d,v,ty,w=0){if(!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
let nb;function nbuf(){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}return nb}
function noise(d,v,fr,w=0){if(!ac)return;const t=ac.currentTime+w,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();f.type='bandpass';f.frequency.value=fr;f.Q.value=.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.2);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+d+.02)}
/* 店の中の、うっすらした空調の音 */
function room(){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();s.loop=true;f.type='lowpass';f.frequency.value=260;g.gain.value=.022;s.connect(f);f.connect(g);g.connect(master);s.start()}
})();
