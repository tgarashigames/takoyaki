/* 「この橋は人でできています」の決まり（絵も音も持たない）
   次の人の上に、片足を下ろす。当たる速さ（足の速さ＋おなかの動き）が小さいほど高い点。
   ただし、もう片方の足で乗っている人のがまんは短く、待たせるほど点が減る。だから、さっと下ろして、ぎりぎりで止めて、そっと乗るのがいちばんいい。
   限界は数字では見せず、声と顔だけが手がかり。こえると、その人は橋から抜けて落ち、次の人にどすんと乗る。
   おなかは呼吸で上下する。くしゃみの出る人が3人いて、「は、は」のあと、おなかが跳ね上がる。先に乗ってしまえば、くしゃみは止まる */
(function(root){
'use strict';
const N=12,H0=.34,SHIFT=.72;
function make(rnd){
 rnd=rnd||Math.random;
 const s={N,i:0,h:H0,v:0,st:'aim',t:0,hold:0,lim:99,lv:0,scores:Array(N).fill(null),fallen:0,ev:[],want:H0,over:false};
 s.drag=h=>{s.want=Math.max(-.3,Math.min(H0,h))};          // 指で決めた足の高さ
 s.point=v=>100*Math.exp(-Math.pow(Math.max(0,v-.06)/.4,.9));
 s.patience=i=>(3.5-1.35*i/(N-1))*(.92+.16*rnd());
 /* くしゃみ: 始まる時刻、いまの高さ、いまの速さ */
 const sn=s.sn=[3+(rnd()*2|0),6+(rnd()*2|0),9+(rnd()*2|0)],PRE=.95;let s0=9;s.bump=0;s.bv=0;s.pre=false;
 const land=(v,forced)=>{ if(s.i>=N){s.over=true;s.st='end';s.ev.push(['end']);return}
  let p=s.point(v);const p0=p;if(s.i>0&&!forced)p*=1-.7*Math.max(0,s.hold/s.lim-.4)/.6;
  p=Math.round(p);const late=Math.round(p0)-p;s.scores[s.i]=p;s.ev.push(['land',s.i,p,v,s.pre&&!forced,late]);s.pre=false;s.i++;s.st='shift';s.t=0;s.hold=0;s.lv=0;s.lim=s.patience(s.i)+(sn.includes(s.i)?1.1:0);s0=sn.includes(s.i)?.12+.4*rnd():99;s.bump=s.bv=0};
 s.step=(dt,ground,gv)=>{ // ground: 次の人のおなかの動き(m) gv: その速さ
  if(s.over)return;s.t+=dt;
  if(s.i>0){if(s.st==='aim')s.hold+=dt;const k=s.hold/s.lim,lv=k>=.66?2:k>=.36?1:0;if(lv>s.lv){s.lv=lv;s.ev.push(['lv',s.i-1,lv])}
   if(k>=1){const f=s.i-1;s.fallen++;s.scores[f]=0;s.ev.push(['fall',f]);s.h=ground;land(1.1,true);return}}
  if(s.st==='shift'){if(s.t>=SHIFT){s.st='aim';s.t=0;s.h=H0;s.want=H0;s.v=0;s.ev.push(['aim',s.i])}return}
  const u=s.t-s0,b0=s.bump;s.bump=u<0?0:u<PRE?.055*Math.pow(u/PRE,1.5):u<PRE+.07?.055+.075*(u-PRE)/.07:.13*Math.exp(-(u-PRE-.07)*7);s.bv=(s.bump-b0)/Math.max(dt,1e-4);
  if(u>=0&&b0===0&&!s.pre&&u<.1){s.pre=true;s.ev.push(['mae',s.i])}if(u>=PRE&&s.pre){s.pre=false;s.ev.push(['kushami',s.i])}
  ground+=s.bump;gv+=s.bv;
  const o=s.h;s.h+=(s.want-s.h)*Math.min(1,dt*16);const v=(o-s.h)/Math.max(dt,1e-4);s.v+=(v-s.v)*Math.min(1,dt*22);
  if(s.h<=ground){s.h=ground;land(Math.max(0,s.v+gv))}};
 s.avg=()=>{const a=s.scores.filter(x=>x!==null);return a.length?a.reduce((p,x)=>p+x,0)/a.length:0};
 return s}
root.HITO={make,N,H0,SHIFT};if(typeof module!=='undefined')module.exports=root.HITO;
})(typeof window!=='undefined'?window:globalThis);
