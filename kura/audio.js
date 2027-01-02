// 曲は大人と子どもを同時に、同じ位置で流しておき、聞こえるほうだけを入れ替える。
const LEN=72.2,DIR='./snd/',SONG=/^(\d_|D_)/;let ctx,master,t0=0,mute=false,era='A',stage=0,duck=1;const buf={},wait={},bg={},am={};
const AC=()=>window.AudioContext||window.webkitAudioContext;
export function unlock(){const C=AC();if(!C)return;if(!ctx){ctx=new C();master=ctx.createGain();master.gain.value=mute?0:1;master.connect(ctx.destination)}if(ctx.state!=='running')ctx.resume().catch(()=>{})}
export const state=()=>ctx?{state:ctx.state,t:ctx.currentTime,bg:Object.fromEntries(Object.entries(bg).map(([k,b])=>[k,[+b.g.gain.value.toFixed(2),b.off,b.at]])),loaded:Object.keys(buf).length}:null;
/* 効果音は2つのファイルにまとめてある（作り方は tools/README.md）。se.bin は始める前に読んでおく。後半で使うものは se2.bin */
const pack=[null,null],open=i=>pack[i]=pack[i]||fetch(DIR+['se.bin','se2.bin'][i]).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{const n=new DataView(b).getUint32(0,true);return{b,at:4+n,ix:JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)))}}).catch(()=>{pack[i]=null;return null});
export const prefetch=()=>open(0);
const cut=(p,n)=>{const q=p&&p.ix[n];return q?p.b.slice(p.at+q[0],p.at+q[0]+q[1]):null};
const bytes=async n=>{if(SONG.test(n)){const r=await fetch(DIR+n+'.mp3');if(!r.ok)throw 0;return r.arrayBuffer()}const a=cut(await open(0),n)||cut(await open(1),n);if(!a)throw 0;return a};
export function load(n){if(buf[n])return Promise.resolve(buf[n]);if(wait[n])return wait[n];if(!ctx)return Promise.resolve(null);
  return wait[n]=bytes(n).then(a=>new Promise((y,x)=>ctx.decodeAudioData(a,y,x))).then(b=>(delete wait[n],buf[n]=b)).catch(()=>{delete wait[n];return null})}
// 効果音は曲より少し控えめに。謎の答えになる鈴だけは、聞き取れるように下げすぎない
export function se(n,g=1,rate=1,when=0){if(!ctx||mute)return;const go=b=>{if(!b)return;const s=ctx.createBufferSource(),q=ctx.createGain();s.buffer=b;s.playbackRate.value=rate;q.gain.value=g*(/_suzu_[a-z]+$/.test(n)&&!/naranai|issei/.test(n)?.88:.74);s.connect(q).connect(master);s.start(ctx.currentTime+when)};buf[n]?go(buf[n]):load(n).then(go)}
const ramp=(p,v,s)=>{const n=ctx.currentTime;p.cancelScheduledValues(n);p.setValueAtTime(p.value,n);p.linearRampToValueAtTime(v,n+s)};
function loopSrc(b,len){const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;s.loop=true;
  const pad=len&&b.duration>len+.01?Math.min(.023,b.duration-len):0;if(len){s.loopStart=pad;s.loopEnd=Math.min(b.duration,pad+len)}g.gain.value=0;s.connect(g).connect(master);return{s,g,pad}}
function startBgm(n){const b=buf[n];if(!b||bg[n])return;const o=loopSrc(b,LEN),at=ctx.currentTime+.06;if(!t0)t0=at;const off=(((at-t0)%LEN)+LEN)%LEN;o.s.start(at,o.pad+off);o.off=+off.toFixed(4);o.at=at;bg[n]=o}
const AD=i=>'1_otona_'+i;
function mix(sec){if(!ctx)return;const on=era==='A'?AD(stage):'2_kodomo';for(const n in bg)ramp(bg[n].g.gain,n===on?.9*duck:0,sec);
  for(const n in am)ramp(am[n].g.gain,era==='C'?.6*duck:0,sec)}
async function amb(n){const b=await load(n);if(b&&!am[n]){am[n]=loopSrc(b,0);am[n].s.start();mix(1.5)}}
export async function music(st){if(!ctx)return;stage=st;await load(AD(st));if(stage!==st)return;startBgm(AD(st));mix(2.5);load('2_kodomo').then(()=>{startBgm('2_kodomo');if(era==='C')mix(1)});amb('D_mushi_taiko');load(AD(Math.min(7,st+1)))}
export function setEra(e){era=e;if(ctx)mix(1)}
export async function grow(st){if(!ctx)return;await load(AD(st));const old=AD(stage);stage=st;startBgm(AD(st));mix(1.2);setTimeout(()=>{if(bg[old]&&old!==AD(stage)){try{bg[old].s.stop()}catch(e){}delete bg[old];delete buf[old]}},2500);if(st<7)load(AD(st+1))}
export function setDuck(d,s=.6){duck=d;if(ctx)mix(s)}
// 場面の曲（大きな木、手紙、大きな指、祭り）。返り値の stop で消す
export async function song(n,o={}){const b=await load(n);if(!b||!ctx||(o.ok&&!o.ok()))return null;const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;s.loop=!!o.loop;g.gain.value=o.fade?0:o.gain||.9;s.connect(g).connect(master);s.start(0,o.at||0);if(o.fade)ramp(g.gain,o.gain||.9,o.fade);return{stop(sec=1){ramp(g.gain,0,sec);setTimeout(()=>{try{s.stop()}catch(e){}},sec*1000+100)},vol(x,sec=.6){ramp(g.gain,x,sec)}}}
export function setMute(m){mute=m;if(ctx)master.gain.value=m?0:1}
document.addEventListener('visibilitychange',()=>{if(!ctx)return;document.hidden?ctx.suspend():ctx.resume().catch(()=>{})});
addEventListener('pointerup',()=>{if(ctx&&ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{})},true);
