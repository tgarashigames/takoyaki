/* ---------- sound: made here, except the music ---------- */
let AC=null,out,noise,sound=true,pourG,seaG;
function audio(){if(AC){AC.resume();return}try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 out=AC.createGain();out.gain.value=sound?.7:0;out.connect(AC.destination);
 noise=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const loop=(type,f,q)=>{const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(out);s.start();return g};
 seaG=loop('lowpass',320,.4);seaG.gain.value=.09;const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.11;lg.gain.value=.05;l.connect(lg).connect(seaG.gain);l.start();
 pourG=loop('bandpass',900,.5)}
/* the music, one file that goes round. The file has a little more than one round at both ends, so that whatever a decoder adds or drops there, the join is not heard.
   It sounds as you would hear it where you are: dull in the dark, duller still with the water over your head */
const ROUND_=[.4,116.571],bgm={raw:null,on:false};
async function fetchBgm(){try{bgm.raw=await(await fetch('./bgm.mp3')).arrayBuffer();startBgm()}catch(e){}}
async function startBgm(){if(!AC||!bgm.raw||bgm.on)return;bgm.on=true;try{/* kept at half the rate: nothing in it lies higher, and a phone has less to hold */const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,raw=bgm.raw;bgm.raw=null;let b;try{b=await new OC(2,1,24000).decodeAudioData(raw.slice(0))}catch(e){b=await AC.decodeAudioData(raw)}
 const s=bgm.s=AC.createBufferSource(),f=bgm.f=AC.createBiquadFilter(),g=bgm.g=AC.createGain();s.buffer=b;s.loop=true;s.loopStart=ROUND_[0];s.loopEnd=ROUND_[0]+ROUND_[1];f.type='lowpass';f.frequency.value=600;f.Q.value=.5;g.gain.value=0;s.connect(f).connect(g).connect(out);s.start(0,ROUND_[0])}catch(e){}}
function tuneBgm(lit,deep){if(!bgm.g)return;const t=AC.currentTime,k=clamp(lit,0,1),d=clamp(deep,0,1);bgm.g.gain.setTargetAtTime(mix(.36,.55,k)*mix(1,.85,d),t,1.2);bgm.f.frequency.setTargetAtTime(mix(1100,11000,k)*Math.pow(.075,d),t,.35)}
function hit(f,len,v,type='sine',end=.5){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*end,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05)}
function puff(f,len,v,q=1){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*2);s.stop(t+len)}
const later=(f,ms)=>tweens(ms/1000,()=>{}).then(f);
const sfx={thud:v=>{hit(78,.5,.7*v);puff(180,.3,.6*v);puff(2400,.05,.12*v)},ting:v=>{hit(2300,.9,.16*v,'sine',.98);hit(3480,.6,.08*v,'sine',.98)},boom:()=>{hit(52,1.4,1);puff(140,.7,1);hit(392,2.2,.14,'triangle',.97);hit(587,1.7,.07,'triangle',.98)},
 pop:()=>{hit(420,.09,.5,'sine',2.2);puff(900,.06,.3)},lid:()=>{puff(210,.6,.8);hit(64,.5,.6)},drip:v=>{hit(900,.12,.3*v,'sine',1.9)},plop:()=>{hit(240,.3,.5,'sine',1.7);puff(700,.5,.4)},click:()=>{puff(1900,.04,.3);hit(700,.05,.12)}};
/* one long breath in: low to high, louder and wider, and gone when it is let go */
function swell(len){if(!AC)return;const t=AC.currentTime,f=AC.createBiquadFilter(),g=AC.createGain();f.type='lowpass';f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(3400,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.30,t+len*.92);g.gain.linearRampToValueAtTime(0,t+len+1.6);f.connect(g).connect(out);/* C and G only: at home in the music */[65.4,98,130.8,196,261.6,392,523.3,784].forEach((h,i)=>{for(const d of[-3,3]){const o=AC.createOscillator(),v=AC.createGain(),s=t+i*len*.085;o.type=i<3?'triangle':'sawtooth';o.frequency.value=h;o.detune.value=d;v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(i<3?.16:.045,s+1.8);o.connect(v).connect(f);o.start(s);o.stop(t+len+1.7)}})}
