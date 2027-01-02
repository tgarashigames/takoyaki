/* 音。声は人ごとに a/v_<id>.mp3 を読み、voice.js の時刻で切り出す。ほかの音はその場で作る */
(function(){
'use strict';
const V=window.VOICE,raw={},buf={};let ac=null,master,muted=false,wind,windF,rum,rumF;const log=[];
const S=window.SND={log,now:()=>0,
 load(id){if(!V[id])return Promise.resolve();if(raw[id])return raw[id].p;const o=raw[id]={};return o.p=fetch('a/v_'+id+'.mp3').then(r=>r.arrayBuffer()).then(b=>{o.b=b;if(ac)dec(id)}).catch(()=>{})},
 unlock(){if(ac){if(ac.state!=='running')ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;const c=ac.createDynamicsCompressor();c.threshold.value=-10;c.ratio.value=5;master.connect(c);c.connect(ac.destination);ac.resume();for(const id in raw)if(raw[id].b)dec(id);beds()},
 mute(m){muted=m;if(master)master.gain.value=m?0:1},pause(h){if(ac)h?ac.suspend():ac.resume()},
 say(id,k,o={}){log.push([S.now(),id,k]);if(!ac||!buf[id])return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[id];g.gain.value=o.v||1.1;let n=g;if(o.far){const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.6;g.connect(f);n=f}s.connect(g);n.connect(master);s.start(0,V[id][k][0],V[id][k][1]+.06)},
 /* 沈む速さの音。v=0〜1 */
 fall(v,deep){if(!ac)return;const t=ac.currentTime;wind.gain.setTargetAtTime(.012+.075*v,t,.12);windF.frequency.setTargetAtTime(320+900*v,t,.15);rum.gain.setTargetAtTime(.02+.09*v+.03*deep,t,.15);rumF.frequency.setTargetAtTime(90+60*v,t,.2)},
 near(x){if(ac)tone(1180+x*520,1180+x*520,.05,.018,'sine')},
 paper(v=1){noise(.09,.16*v,3800);noise(.16,.08*v,1900,.03)},
 take(){noise(.14,.2,3200);tone(880,880,.16,.05,'sine',.06);tone(1318,1318,.3,.055,'sine',.13);tone(1760,1760,.5,.04,'sine',.2)},
 miss(){tone(196,130,.35,.16,'triangle');noise(.2,.2,700)},flutter(){for(let i=0;i<7;i++)noise(.05,.1-.01*i,2600-i*160,i*.1)},
 tell(){noise(.1,.05,900)},
 saw(){for(let i=0;i<9;i++){noise(.07,.26,i%2?1500:2300,i*.085);tone(i%2?210:260,i%2?190:240,.06,.05,'sawtooth',i*.085)}noise(.35,.4,160,.82);tone(90,38,.5,.5,'sine',.82)},
 train(){noise(.95,.5,420);noise(.95,.3,1500,.05);for(let i=0;i<6;i++){tone(95,60,.07,.35,'sine',i*.15);tone(88,58,.07,.28,'sine',i*.15+.06)}},
 chime(){[659,523,587,392].forEach((f,i)=>tone(f,f,.7,.11,'sine',i*.32))},ring(){for(let i=0;i<2;i++)for(let k=0;k<9;k++)tone(k%2?1480:1240,k%2?1480:1240,.05,.04,'square',i*.75+k*.05)},
 print(){for(let i=0;i<16;i++)tone(420+(i%3)*70,400+(i%3)*70,.06,.05,'square',i*.085);noise(1.3,.06,2400)},ding(){tone(1046,1046,.5,.1,'sine');tone(784,784,.7,.08,'sine',.18)},
 drip(){tone(900+Math.random()*700,1700,.06,.05,'sine')},clack(){noise(.03,.25,2200);tone(700,420,.04,.12,'square')},bub(){tone(90+Math.random()*50,220,.16,.14,'sine')},hum(){tone(110,110,1.6,.05,'sine');tone(165,165,1.6,.03,'sine',.2)},bird(){for(let i=0;i<3;i++)tone(2400+Math.random()*900,3100,.07,.03,'sine',i*.11)},ping(){tone(1400,1390,1.2,.03,'sine');tone(1400,1390,1,.012,'sine',.4)},
 end(){[392,330,262].forEach((f,i)=>tone(f,f,.6,.1,'sine',i*.22))}};
function dec(id){if(buf[id])return;ac.decodeAudioData(raw[id].b.slice(0),b=>{buf[id]=b},()=>{})}
function tone(a,b,d,v,ty,w=0){if(!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
let nb;function nbuf(){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}return nb}
function noise(d,v,fr,w=0){if(!ac)return;const t=ac.currentTime+w,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();s.loop=true;f.type='bandpass';f.frequency.value=fr;f.Q.value=.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.2);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+d+.02)}
function beds(){const mk=(ty,f0,v)=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();s.loop=true;f.type=ty;f.frequency.value=f0;g.gain.value=v;s.connect(f);f.connect(g);g.connect(master);s.start();return[g,f]};[wind,windF]=mk('bandpass',320,.01);[rum,rumF]=mk('lowpass',90,.02)}
})();
