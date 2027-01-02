/* 音。声は a/voice0〜2.mp3 を、voice.js の時刻で切り出して鳴らす。印刷機・紙・店内の音は、その場で作る */
(function(){
'use strict';
const V=window.VOICE,raw={},buf={};let ac=null,master,muted=false,pr=null,pp=null;const log=[];
const S=window.SND={log,now:()=>0,
 load(i){if(raw[i])return raw[i].p;raw[i]={};return raw[i].p=fetch('a/voice'+i+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{raw[i].b=b;if(ac)dec(i)}).catch(()=>{delete raw[i]})},
 unlock(){if(ac){if(ac.state!=='running')ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;master.connect(ac.destination);ac.resume();for(const i in raw)if(raw[i].b)dec(i);loops()},
 mute(m){muted=m;if(master)master.gain.value=m?0:1},pause(h){if(ac)h?ac.suspend():ac.resume()},
 /* 声。始めたら、かならず最後まで言わせる */
 say(k,rate=1,vol=1){log.push([S.now(),k]);const v=V[k];if(!ac||!buf[v[0]])return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[v[0]];s.playbackRate.value=rate;g.gain.value=vol;s.connect(g);g.connect(master);s.start(0,v[1],v[2]+.06)},
 /* 印刷機。feed=出る速さ(cm/秒) pull=引く速さ ten=張り */
 run(feed,pull,ten){if(!pr)return;const t=ac.currentTime;pr.g.gain.setTargetAtTime(feed>.5?.05+Math.min(.05,feed*.0015):0,t,.018);pr.o.frequency.setTargetAtTime(52+feed*3.1,t,.03);pr.f.frequency.setTargetAtTime(900+feed*36,t,.03);
  pp.g.gain.setTargetAtTime(Math.min(.16,pull*.0032),t,.03);pp.f.frequency.setTargetAtTime(2200+pull*26+ten*1500,t,.04)},
 creak(k){const f=700+k*900+Math.random()*200;tone(f,f*.8,.03,.02+.05*k,'sawtooth');noise(.03,.05+.1*k,4200)},
 cut(){noise(.05,.2,2400);tone(180,120,.05,.12,'square')},
 bell(){tone(1568,1568,.5,.07,'sine');tone(2093,2093,.8,.06,'sine',.1)},
 tear(){noise(.34,.75,3400);noise(.2,.5,1500,.02);for(let i=0;i<9;i++)noise(.03,.4,2600+i*260,.02+i*.03)},
 jam(){for(let i=0;i<4;i++){noise(.07,.35,700,i*.1);tone(95,70,.07,.25,'square',i*.1)}for(let i=0;i<3;i++)tone(988,988,.12,.06,'square',.6+i*.22)},
 step(){noise(.05,.05,500)}};
function dec(i){if(buf[i])return;ac.decodeAudioData(raw[i].b.slice(0),b=>{buf[i]=b},()=>{})}
function tone(a,b,d,v,ty,w=0){if(!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
let nb;function nbuf(){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}return nb}
function noise(d,v,fr,w=0){if(!ac)return;const t=ac.currentTime+w,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();f.type='bandpass';f.frequency.value=fr;f.Q.value=.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.15);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+d+.02)}
function loops(){
 {const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();s.loop=true;f.type='lowpass';f.frequency.value=240;g.gain.value=.025;s.connect(f);f.connect(g);g.connect(master);s.start()}
 {const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),n=ac.createBufferSource(),ng=ac.createGain();o.type='sawtooth';o.frequency.value=60;n.buffer=nbuf();n.loop=true;ng.gain.value=.35;f.type='bandpass';f.Q.value=1.1;f.frequency.value=900;g.gain.value=0;o.connect(f);n.connect(ng);ng.connect(f);f.connect(g);g.connect(master);o.start();n.start();pr={o,f,g}}
 {const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();s.loop=true;f.type='bandpass';f.frequency.value=2600;f.Q.value=.6;g.gain.value=0;s.connect(f);f.connect(g);g.connect(master);s.start();pp={f,g}}}
})();
