/* 音。声は voice.mp3 を1本だけ読み、voice.js の時刻で切り出して鳴らす。川や綱の音はその場で作る */
(function(){
'use strict';
const V=window.VOICE;let ac=null,master,buf=null,muted=false,nb;
const S=window.SND={dur:k=>V[k][1],text:k=>V[k][2],log:[],base:'',
 load(){return fetch(S.base+'voice.mp3').then(r=>r.arrayBuffer()).then(b=>{S.raw=b;if(ac)dec()}).catch(()=>{})},
 unlock(){if(ac){if(ac.state!=='running')ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;master.connect(ac.destination);ac.resume();if(S.raw)dec();
  nb=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);const x=nb.getChannelData(0);let b=0;for(let i=0;i<x.length;i++){b=b*.97+(Math.random()*2-1)*.24;x[i]=b}for(let i=0;i<2000;i++)x[i]=x[i]*i/2000+x[x.length-2000+i]*(1-i/2000);river()},
 mute(m){muted=m;if(master)master.gain.value=m?0:1},pause(h){if(ac)h?ac.suspend():ac.resume()},
 say(k,vol=1,pan=0){S.log.push(k);if(!ac||!buf)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;g.gain.value=vol;s.connect(g);let o=g;if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p);o=p}o.connect(master);s.start(0,V[k][0],V[k][1]+.06)},
 thud(v){const a=Math.min(1,v/1.1);hit(.16+a*.1,.10+.75*a,120+40*a);burst(.10,.10+.25*a,700);if(a>.4)S.creak(.7*a)},
 /* 次の人が息を吸う音。ふくらみきる時に、ぴたっと止まる */
 suu(len){if(!ac)return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(700,t);f.frequency.exponentialRampToValueAtTime(2600,t+len);g.gain.setValueAtTime(.0001,t);g.gain.setValueAtTime(.004,t+len*.2);g.gain.exponentialRampToValueAtTime(.42,t+len*.96);g.gain.linearRampToValueAtTime(0,t+len+.02);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*2);s.stop(t+len+.05)},
 rin(){if(!ac)return;const t=ac.currentTime;for(const[f,v]of[[2093,.05],[5270,.02]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+.9);o.connect(g);g.connect(master);o.start(t);o.stop(t+1)}},
 lift(){burst(.16,.05,1500)},creak(v=.3){if(!ac)return;const t=ac.currentTime;for(let i=0;i<9;i++)burst(.02,.13*v*(1-i/12),500+Math.random()*500,i*.045+Math.random()*.02)},
 splash(){burst(.9,.30,900,1.15);burst(1.4,.14,2600,1.2)}};
function dec(){ac.decodeAudioData(S.raw.slice(0),b=>{buf=b},()=>{})}
function river(){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;f.type='bandpass';f.frequency.value=620;f.Q.value=.35;g.gain.value=.075;s.connect(f);f.connect(g);g.connect(master);s.start();
 const bird=()=>{if(!muted&&ac.state==='running'&&!document.hidden){const n=2+Math.random()*4|0,b=2600+Math.random()*1500;for(let i=0;i<n;i++){const t=ac.currentTime+i*.13,o=ac.createOscillator(),q=ac.createGain();o.frequency.setValueAtTime(b,t);o.frequency.exponentialRampToValueAtTime(b*(1.2+Math.random()*.3),t+.05);o.frequency.exponentialRampToValueAtTime(b*.9,t+.1);q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(.012,t+.02);q.gain.exponentialRampToValueAtTime(.0001,t+.11);o.connect(q);q.connect(master);o.start(t);o.stop(t+.12)}}setTimeout(bird,3500+Math.random()*7000)};setTimeout(bird,1500)}
function hit(d,v,f){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(42,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
function burst(d,v,fr,w=0){if(!ac)return;const t=ac.currentTime+w,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type='bandpass';f.frequency.value=fr;f.Q.value=.8;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*2,t+Math.min(.02,d*.2));g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*2);s.stop(t+d+.02)}
})();
