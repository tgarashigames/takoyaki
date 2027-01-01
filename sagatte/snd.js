/* 音。声（voice.mp3）、波、シャッター。口が水の中に入った人の声は、その場でこもらせる */
(()=>{let c=null,buf=null,out,lp,wet,gur,sea,on=true,cur=null,log=[];const raw=fetch('voice.mp3').then(r=>r.arrayBuffer());
const noise=(s)=>{const b=c.createBuffer(1,c.sampleRate*s,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
window.SND={log,
 unlock(){if(c){c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;c=new A();out=c.createGain();out.gain.value=on?1:0;out.connect(c.destination);
  lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=16000;lp.Q.value=.7;const v=c.createGain();v.gain.value=1.25;lp.connect(v);v.connect(out);
  raw.then(b=>c.decodeAudioData(b.slice(0))).then(b=>buf=b).catch(()=>{});
  const n=noise(4);{const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=n;s.loop=true;f.type='lowpass';f.frequency.value=620;sea=c.createGain();sea.gain.value=.05;s.connect(f);f.connect(sea);sea.connect(out);s.start()}
  {const s=c.createBufferSource(),f=c.createBiquadFilter(),l=c.createOscillator(),g=c.createGain();s.buffer=n;s.loop=true;f.type='bandpass';f.frequency.value=420;f.Q.value=7;l.frequency.value=9;g.gain.value=190;l.connect(g);g.connect(f.frequency);l.start();gur=c.createGain();gur.gain.value=0;s.connect(f);f.connect(gur);gur.connect(out);s.start()}},
 dur:k=>VOICE[k][1],text:k=>VOICE[k][2],
 say(k){log.push(k);cur=null;if(!c||!buf)return;const s=c.createBufferSource();s.buffer=buf;s.connect(k.startsWith('cam')?out:lp);s.start(0,VOICE[k][0],VOICE[k][1]+.02);cur={k,t:c.currentTime}},
 /* いまの声の大きさ 0〜1（口の動きに使う） */
 level(k,el){if(!buf)return .5+.5*Math.sin(el*19)*Math.sin(el*7.3);const r=buf.sampleRate,d=buf.getChannelData(0),i=(VOICE[k][0]+el)*r|0;let m=0;for(let j=0;j<900;j+=6)m=Math.max(m,Math.abs(d[i+j]||0));return Math.min(1,m*1.7)},
 under(u,talk){if(!c)return;lp.frequency.setTargetAtTime(u?330:16000,c.currentTime,.05);gur.gain.setTargetAtTime(u?(talk?.5:.12):0,c.currentTime,.06)},
 swell(v){if(sea)sea.gain.setTargetAtTime(.035+.05*v,c.currentTime,.25)},
 step(d){if(!c||!buf)return;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;s.buffer=noise(.35);f.type='bandpass';f.frequency.value=d<.05?300:900-500*Math.min(1,d);f.Q.value=.8;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+.33);s.connect(f);f.connect(g);g.connect(out);s.start()},
 shutter(){if(!c)return;for(const[d,a]of[[0,.5],[.075,.32]]){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+d;s.buffer=noise(.06);f.type='bandpass';f.frequency.value=2600;f.Q.value=.9;g.gain.setValueAtTime(a,t);g.gain.exponentialRampToValueAtTime(.001,t+.045);s.connect(f);f.connect(g);g.connect(out);s.start(t)}},
 mute(m){on=!m;if(out)out.gain.value=on?1:0},pause(h){if(c)h?c.suspend():c.resume()}};
})();
