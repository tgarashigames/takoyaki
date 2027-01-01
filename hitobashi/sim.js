/* 「この橋は人でできています」の決まり（絵も音も持たない）
   次の人の上に、片足をゆっくり下ろす。当たる速さ（足の速さ＋おなかの呼吸の速さ）が小さいほど高い点。
   そのあいだ、もう片方の足で乗っている人が、がまんしている。限界は数字では見せず、声だけが手がかり。こえると、その人は橋から抜けて落ち、次の人にどすんと乗る */
(function(root){
'use strict';
const N=12,H0=.34,SHIFT=.72;
function make(rnd){
 rnd=rnd||Math.random;
 const s={N,i:0,h:H0,v:0,st:'aim',t:0,hold:0,lim:99,lv:0,scores:Array(N).fill(null),fallen:0,ev:[],want:H0,over:false};
 s.drag=h=>{s.want=Math.max(-.3,Math.min(H0,h))};          // 指で決めた足の高さ
 s.point=v=>Math.round(100*Math.exp(-Math.pow(Math.max(0,v-.045)/.44,.92)));
 const land=(v,forced)=>{ if(s.i>=N){s.over=true;s.st='end';s.ev.push(['end']);return}
  let p=s.point(v);if(s.i>0&&!forced){const k=s.hold/s.lim;if(k>.55)p=Math.max(0,p-Math.round(30*(k-.55)/.45))}
  s.scores[s.i]=p;s.ev.push(['land',s.i,p,v]);s.i++;s.st='shift';s.t=0;s.hold=0;s.lv=0;s.lim=6.6+2.2*rnd()};
 s.step=(dt,ground,gv)=>{ // ground: 次の人のおなかの動き(m) gv: その速さ
  if(s.over)return;s.t+=dt;
  if(s.i>0){s.hold+=dt*(s.st==='aim'?1:.4);const k=s.hold/s.lim,lv=k>=.76?2:k>=.42?1:0;if(lv>s.lv){s.lv=lv;s.ev.push(['lv',s.i-1,lv])}
   if(k>=1){const f=s.i-1;s.fallen++;s.scores[f]=0;s.ev.push(['fall',f]);s.h=ground;land(1.1,true);return}}
  if(s.st==='shift'){if(s.t>=SHIFT){s.st='aim';s.h=H0;s.want=H0;s.v=0;s.ev.push(['aim',s.i])}return}
  const o=s.h;s.h+=(s.want-s.h)*Math.min(1,dt*16);const v=(o-s.h)/Math.max(dt,1e-4);s.v+=(v-s.v)*Math.min(1,dt*22);
  if(s.h<=ground){s.h=ground;land(Math.max(0,s.v+gv))}};
 s.avg=()=>{const a=s.scores.filter(x=>x!==null);return a.length?a.reduce((p,x)=>p+x,0)/a.length:0};
 return s}
root.HITO={make,N,H0,SHIFT};if(typeof module!=='undefined')module.exports=root.HITO;
})(typeof window!=='undefined'?window:globalThis);
