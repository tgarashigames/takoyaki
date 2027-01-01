/* 決まりごと。見た目と音は持たない。index.html が step(dt) を呼び、起きたことは ev にたまる
   a: 足と手の上がり具合。0 おろす、1 正しい角度、1.3 まで上がる。はなすと少しずつ下がる。上げているあいだ、引っぱりつづけるとつる
   点検の人が止まって、明かりを向けた瞬間（LIGHT）の角度で決まる。その時に指がふれていたら、やりなおし */
(function(root){
'use strict';
const RANGE={leg:62,armF:70,armB:58},LIMBS=['leg','armF','armB'],STOP=-1.75,FAR=-11.9,LIMIT=15,LIGHT=.62,CRAMP=2.6;
const VISITS=[{k:'walk',l:1},{k:'pause',l:1},{k:'fast',l:2},{k:'uturn',l:2},{k:'two',l:3},{k:'run',l:3}];
const pick=(r,a)=>a[r()*a.length|0];
function plan(k,r){ // 歩き方。[速さ, どこまで, 止まる秒数, なにをするか]
 const R=(a,b)=>a+(b-a)*r();
 if(k==='walk')return[[2.1,STOP,0]];
 if(k==='fast')return[[2.9,STOP,0]];
 if(k==='run')return[[1.5,-8,R(.3,.9),'look'],[4.6,STOP,0]];
 if(k==='pause')return[[2.3,R(-6,-4),R(1.2,2.4),'q'],[2.1,STOP,0]];
 if(k==='uturn')return[[2.3,R(-4.6,-3.6),.9,'ut'],[-2.8,FAR,R(.6,1.4),'gone'],[3.1,STOP,0,'back']];
 return[[2.5,R(-8,-6.5),R(.7,1.3),'look'],[2.5,R(-3.4,-2.9),R(.8,1.9),'q'],[1.9,STOP,0]]}
function make(rnd=Math.random){
 const s={t:0,i:-1,ph:'gap',pt:0,gz:FAR,gv:0,yaw:0,aim:0,score:0,res:[],ev:[],over:false,a:{leg:1,armF:1,armB:1},held:{leg:0,armF:0,armB:0},rel:{leg:9,armF:9,armB:9},str:{leg:0,armF:0,armB:0},lock:{leg:0,armF:0,armB:0},act:0,seg:null,si:0,wait:0,N:VISITS.length};
 const E=(k,d)=>s.ev.push([k,d]);
 s.limbs=()=>LIMBS.slice(0,s.act);
 s.err=l=>(s.a[l]-1)*RANGE[l];
 /* 明かりがつくまでの秒数。来ていないときは 99 */
 s.eta=()=>{if(s.ph==='stop')return LIGHT-s.pt;if(s.ph!=='come')return 99;let z=s.gz,t=s.wait;for(let j=s.si;j<s.seg.length;j++){const g=s.seg[j];if(s.wait>0&&j===s.si)continue;t+=Math.abs(g[1]-z)/Math.abs(g[0])+g[2];z=g[1]}return t+LIGHT};
 s.grab=l=>{if(s.lock[l]>0||!s.limbs().includes(l)||s.ph==='check')return false;s.held[l]=1;E('grab',l);return true};
 s.drag=(l,a)=>{if(s.held[l])s.a[l]=Math.max(0,Math.min(1.3,a))};
 s.drop=l=>{if(s.held[l]){s.held[l]=0;s.rel[l]=0;E('drop',l)}};
 s.start=()=>{s.i=-1;next()};
 function next(){s.i++;if(s.i>=s.N){s.ph='end';s.pt=0;E('end');return}const v=VISITS[s.i],n=s.act;s.act=v.l;s.ph='gap';s.pt=0;s.gap=s.i===0?3.2:v.l>n?2.4:1.3;if(v.l>n)E('weak',LIMBS[v.l-1]);E('gap',s.i)}
 function judge(){const L=s.limbs(),h=L.filter(l=>s.held[l]),e=L.map(l=>s.err(l)),worst=e.reduce((p,x,i)=>Math.abs(x)>Math.abs(e[p])?i:p,0);
  const just=Math.min(...L.map(l=>s.rel[l])),hand=h.length>0,ok=!hand&&Math.abs(e[worst])<LIMIT;L.forEach(l=>s.held[l]=0);
  const avg=e.reduce((p,x)=>p+Math.abs(x),0)/e.length,mul=1+Math.max(0,1-just),pt=ok?Math.round(100*(1-avg/LIMIT)*mul):0;s.score+=pt;const r={ok,hand,avg,just,mul,pt,limb:L[worst],err:e[worst]};s.res.push(r);E('judge',r)}
 s.step=dt=>{s.t+=dt;s.pt+=dt;
  for(const l of LIMBS){const on=s.limbs().includes(l);s.lock[l]=Math.max(0,s.lock[l]-dt);if(!on){s.a[l]+=(1-s.a[l])*Math.min(1,dt*6);continue}
   if(s.held[l]){if(s.a[l]>.55)s.str[l]+=dt*(s.a[l]>1.08?1.4:1);if(s.str[l]>CRAMP){s.held[l]=0;s.rel[l]=9;s.lock[l]=.8;s.str[l]=.9;s.a[l]*=.8;E('cramp',l)}}
   else{s.str[l]=Math.max(0,s.str[l]-dt*.9);if(s.ph==='check')continue;s.rel[l]+=dt;const r=s.rel[l],v=s.a[l]<.72?.9:.02+.1*Math.min(r,2.2)*(1+s.i*.05);s.a[l]=Math.max(0,s.a[l]-v*dt*(s.lock[l]>0?2.2:1))}}
  if(s.ph==='gap'){if(s.pt>=s.gap){s.ph='come';s.pt=0;s.seg=plan(VISITS[s.i].k,rnd);s.si=0;s.wait=0;s.gz=FAR;E('come',VISITS[s.i].k)}}
  else if(s.ph==='come'){const g=s.seg[s.si];if(s.wait>0){s.gv=0;s.wait-=dt;if(s.wait<=0){s.wait=0;s.si++;const n=s.seg[s.si];if(n&&n[3]==='back')E('back')}}
   else{const d=Math.sign(g[1]-s.gz)||1;s.gv=Math.abs(g[0]);s.yaw=d<0?Math.PI:0;s.gz+=d*s.gv*dt;if((g[1]-s.gz)*d<=0){s.gz=g[1];if(s.si===s.seg.length-1){s.ph='stop';s.pt=0;s.gv=0;E('stop')}else{s.wait=g[2]||.01;s.gv=0;E('pause',g[3])}}}}
  else if(s.ph==='stop'){if(s.pt>LIGHT-.2)s.aim=1;if(s.pt>=LIGHT){s.ph='check';s.pt=0;judge()}}
  else if(s.ph==='check'){if(s.pt>=(s.hold||2.4)){s.ph='away';s.pt=0;s.aim=0;s.yaw=Math.PI;LIMBS.forEach(l=>s.rel[l]=.8);E('away')}}
  else if(s.ph==='away'){if(s.pt>.45){s.gv=3.1;s.gz-=s.gv*dt}if(s.gz<-7.5&&!s.called){s.called=1}if(s.gz<=FAR||s.pt>3.1){s.called=0;s.gz=FAR;s.gv=0;s.yaw=0;next()}}
 };
 return s}
const RANK=[[880,'看板そのもの'],[700,'模範的な非常口'],[430,'ふつうの非常口'],[170,'だいたい非常口'],[1,'逃げ遅れた人'],[0,'緑の人']];
root.HJ={make,LIMBS,RANGE,STOP,FAR,LIMIT,LIGHT,rank:p=>RANK.find(r=>p>=r[0])[1]};
if(typeof module!=='undefined')module.exports=root.HJ;
})(typeof window!=='undefined'?window:globalThis);
