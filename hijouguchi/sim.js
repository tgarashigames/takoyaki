/* 決まりごと。見た目と音は持たない。index.html が step(dt) を呼び、起きたことは ev にたまる
   a: 足と手の上がり具合。0 おろす、1 正しい角度、1.3 まで上がる。はなすと少しずつ下がる。上げているあいだ、引っぱりつづけるとつる
   点検の人が止まって、明かりを向けた瞬間の角度で決まる。点は、足と手を1つずつ見て平均する。全部がひどい時だけ0点。指が残っていた所は半分 */
(function(root){
'use strict';
const RANGE={leg:62,armF:70,armB:58},LIMBS=['leg','armF','armB'],STOP=-1.75,FAR=-11.9,GOOD=2,BAD=48,PASS=.35,CRAMP=3.4;
const RAISE=[1.1,.95,.8,.68,.58,.5];   // 腕が上がり始めてから、明かりがつくまで。晩のはじめほど、ゆっくり
const LIM=[1,1,2,2,3,3];   // 何回目の点検で、どこまで下がってくるか
/* 点検の人の来かた。1つの晩に6つ選ぶ。最近出たものほど出にくい。[むずかしさ1〜3, 動き]
   M(速さ, z, {x, back うしろ向き, sty 歩き方, quiet 足音なし, off 明かりなし})  W(秒, しぐさ, セリフの名前, {off})  L(明かりがつくまでの秒, {mv 歩きながら})
   止まる所も間も、毎回変わる。ただ、明かりの腕は、かならず RAISE の秒数をかけて上がる（それだけが、信じてよい合図） */
const M=(v,z,o={})=>({t:'M',v,z,...o}),W=(d,act='',say='',o={})=>({t:'W',d,act,say,...o}),L=(d,o={})=>({t:'L',d,...o}),S=o=>({t:'S',...o}),Z=STOP;
const PAT={
 walk:[1,R=>[M(R(1.9,2.5),Z),L(R(.55,1.1))]],
 osoi:[1,R=>[M(2.9,-5),M(R(1,1.3),Z),L(R(.5,.8))]],
 haya:[1,R=>[M(3,Z),L(R(.5,.7))]],
 yomu:[1,R=>[M(2.6,Z),W(R(1.1,2.8),'read'),L(R(.5,.8))]],
 oto:[1,R=>[M(2.4,R(-6,-4)),W(R(1.5,2.4),'look','q'),M(2.2,Z),L(R(.5,1))]],
 toire:[1,R=>[M(2.6,-2.9),W(R(1.5,2.2),'toilet','toire'),W(R(.1,.9)),L(R(.5,.8))]],
 tokei:[1,R=>[M(2.6,Z),W(R(1.5,2.4),'watch','tokei'),L(R(.5,.8))]],
 nobi:[1,R=>[M(2.6,-2.5),W(R(1.7,2.3),'nobi','nobi'),L(R(.5,.9))]],
 skip:[1,R=>[M(2.7,Z,{sty:'skip'}),L(R(.5,.9))]],
 uturn:[2,R=>[M(2.6,R(-4.6,-3.6)),W(1.5,'','ut'),M(3.1,FAR),W(R(.6,1.4),'','',{gone:1}),M(3.3,-4,{say:'back'}),M(2.4,Z),L(R(.5,.9))]],
 doorL:[2,R=>[S({x:-2,z:-3.4,door:1}),W(R(1,3.2),'','',{off:1}),M(1.7,-3.4,{x:-.55,say:'door'}),M(1.9,-2.1,{x:-.2}),L(R(.5,.9))]],
 doorR:[2,R=>[S({x:2,z:-4.6,door:2}),W(R(1,3.2),'','',{off:1}),M(1.9,-4.6,{x:.3,say:'door'}),M(2.2,Z,{x:-.2}),L(R(.5,.9))]],
 ushiro:[2,R=>[M(2.1,-2.2,{back:1,say:'ushiro'}),W(R(.1,1.2),'','',{face:Math.PI}),L(R(.75,1))]],
 shinobi:[2,R=>[M(2.1,Z,{sty:'tip',quiet:1,off:1}),W(R(.2,1.2),'','',{off:1}),L(.55)]],
 denchi:[2,R=>[M(2.4,Z,{off:1}),W(R(1.6,2.8),'tap','denchi',{off:1}),L(.55)]],
 yuka:[2,R=>[M(2.8,-3),W(1.3,'floor','yuka'),W(R(1.2,1.6),'ceil','tenjo'),M(2.3,Z),L(R(.5,.9))]],
 himo:[2,R=>[M(2.6,Z),W(R(1.4,2.5),'tie','himo'),L(R(.6,1))]],
 denwa:[2,R=>[M(2.5,R(-3.4,-2.6)),W(R(2.1,3.1),'tel','denwa'),L(R(.5,.9))]],
 kushami:[2,R=>[M(2.6,Z),W(R(.7,1.4),'haa'),W(.95,'sneeze','kushami'),L(R(.5,.8))]],
 tooi:[2,R=>[M(2.4,R(-6.6,-4.8)),L(R(.55,1.1))]],
 nemui:[2,R=>[M(2.1,-6,{sty:'sway'}),W(R(1.3,2.3),'nod'),M(3.2,Z,{say:'nemui'}),L(R(.5,.8))]],
 run:[2,R=>[M(1.8,-8.5),W(R(.2,.9),'look'),M(4.6,Z,{say:'run'}),L(R(.5,.9))]],
 aruki:[3,R=>[M(2.3,R(-6,-5)),L(.6,{mv:2.1})]],
 furi:[3,R=>[M(2.7,Z),W(R(.9,1.5),'read'),M(2.4,-3.3,{say:'furi'}),W(R(.1,.9),'','',{face:Math.PI}),L(.8)]],
 daruma:[3,R=>[M(3,-8),W(R(.3,1.1)),M(3.2,-5.8),W(R(.3,1.1)),M(3.2,-3.8),W(R(.3,1.3)),M(3.2,Z),L(R(.5,1.3))]],
 oufuku:[3,R=>[M(4.6,-3.4),W(.2),M(4.6,-8.5),W(R(.2,.6)),M(4.6,Z),L(R(.5,.9))]],
 mawaru:[3,R=>[M(2.1,Z,{sty:'spin'}),L(R(.6,1))]],
 kaidan:[3,R=>[M(2.7,-2.6),W(1.5,'toilet','toire'),W(1.3,'ceil','tenjo'),M(2.4,-4),W(R(.2,.8),'','',{face:Math.PI}),M(2.8,Z),L(R(.5,.8))]]};
/* 「異常なし」のあと、もう一度見る。1つの晩に、かならず1回 */
const AGAIN=[R=>[M(2.6,R(-3.6,-2.8)),W(R(.3,1.4),'','nen',{face:Math.PI}),L(R(.8,1.1))],R=>[M(3.1,R(-7,-6)),W(R(.2,.6)),M(4.4,Z,{say:'nen'}),L(R(.5,.8))],R=>[M(2.6,-4.2),L(.9)],R=>[M(2.4,-3.2),W(.3),M(2.2,-2.3,{back:1,say:'nen'}),L(.85)]];
/* hist: 来かたの名前→最後に出た番号。呼ぶ側が持っておくと、次の晩も同じものが続かない */
/* rare: まれに起きること。{i 何回目か, gap 来るまでの秒, seg 来かた} */
function make(rnd=Math.random,hist={},rare=null,n=LIM.length){const R=(a,b)=>a+(b-a)*rnd();let cnt=Math.max(0,...Object.values(hist));
 const choose=i=>{const ok=i<2?[1]:i<4?[1,2]:[2,3],ks=Object.keys(PAT).filter(k=>ok.includes(PAT[k][0]));const old=ks.map(k=>[(hist[k]||0)+rnd()*.9,k]).sort((a,b)=>a[0]-b[0]).slice(0,Math.ceil(ks.length*.45));const k=cnt?old[rnd()*old.length|0][1]:'walk';hist[k]=++cnt;return k};
 const s={t:0,i:-1,ph:'gap',pt:0,gz:FAR,gv:0,yaw:0,aim:0,score:0,res:[],ev:[],over:false,a:{leg:1,armF:1,armB:1},held:{leg:0,armF:0,armB:0},rel:{leg:9,armF:9,armB:9},str:{leg:0,armF:0,armB:0},lock:{leg:0,armF:0,armB:0},act:0,raise:RAISE[0],seg:null,si:0,wait:0,N:n,gx:-.2,act2:'',off:0,quiet:0,sty:'',door:0,delay:.6,again:2+(rnd()*3|0),twice:0,pat:''};
 const E=(k,d)=>s.ev.push([k,d]);
 s.limbs=()=>LIMBS.slice(0,s.act);
 s.err=l=>(s.a[l]-1)*RANGE[l];
 /* 1本ぶんの出来。0〜1。GOOD 度までのずれは満点、BAD 度で 0 */
 s.q=l=>Math.max(0,Math.min(1,1-(Math.abs(s.err(l))-GOOD)/(BAD-GOOD)));
 const late=d=>Math.max(d,s.raise+.08);
 /* 明かりがつくまでの秒数。来ていないときは 99 */
 s.eta=()=>{if(s.ph==='stop')return s.delay-s.pt;if(s.ph!=='come')return 99;let z=s.gz,x=s.gx,t=0;for(let j=s.si;j<s.seg.length;j++){const g=s.seg[j];if(g.t==='W')t+=j===s.si?s.wait:g.d;else if(g.t==='L')t+=late(g.d);else if(g.t==='M'){const q=g.x??x;t+=Math.hypot(g.z-z,q-x)/g.v;z=g.z;x=q}}return t};
 function enter(){const g=s.seg[s.si];s.act2=g.act||'';s.off=g.off||0;s.quiet=g.quiet||0;s.sty=g.sty||'';s.gv=0;if(g.say)E('say',g.say);
  if(g.t==='S'){s.gx=g.x;s.gz=g.z;s.door=g.door;s.si++;enter()}
  else if(g.t==='W'){s.wait=g.d;if(g.face!==undefined)s.yaw=g.face;else if(!g.gone)s.yaw=0}
  else if(g.t==='L'){s.ph='stop';s.pt=0;s.delay=late(g.d);s.yaw=0;s.mv=g.mv||0;s.gv=s.mv;E('stop')}}
 function come(seg){s.ph='come';s.pt=0;s.seg=seg;s.si=0;enter()}
 s.grab=l=>{if(s.lock[l]>0||!s.limbs().includes(l)||s.ph==='check')return false;s.held[l]=1;E('grab',l);return true};
 s.drag=(l,a)=>{if(s.held[l])s.a[l]=Math.max(0,Math.min(1.3,a))};
 s.drop=l=>{if(s.held[l]){s.held[l]=0;s.rel[l]=0;E('drop',l)}};
 s.start=()=>{s.i=-1;next()};
 function next(){s.i++;if(s.i>=s.N){s.ph='end';s.pt=0;E('end');return}const v={l:LIM[s.i]},n=s.act;s.act=v.l;s.raise=RAISE[s.i];s.twice=0;s.gx=-.2;s.door=0;s.ph='gap';s.pt=0;const ra=rare&&rare.i===s.i;s.rare=ra?1:0;s.gap=ra&&rare.gap?rare.gap:s.i===0?3.2:v.l>n?2.4:1.3;if(v.l>n)E('weak',LIMBS[v.l-1]);E('gap',s.i)}
 function judge(){const L=s.limbs(),h=L.filter(l=>s.held[l]),e=L.map(l=>s.err(l)),worst=e.reduce((p,x,i)=>Math.abs(x)>Math.abs(e[p])?i:p,0);
  const just=Math.min(...L.map(l=>s.rel[l])),hand=h.length>0,q=L.reduce((p,l)=>p+s.q(l)*(s.held[l]?.5:1),0)/L.length,ok=q>=PASS;L.forEach(l=>s.held[l]=0);
  const avg=e.reduce((p,x)=>p+Math.abs(x),0)/e.length,mul=hand?1:1+Math.max(0,1-just),pt=q>0?Math.max(1,Math.round(100*q*mul)):0;s.score+=pt;const r={pat:s.pat,twice:s.twice,ok,hand,q,avg,just,mul,pt,limb:L[worst],err:e[worst]};s.res.push(r);E('judge',r)}
 s.step=dt=>{s.t+=dt;s.pt+=dt;
  for(const l of LIMBS){const on=s.limbs().includes(l);s.lock[l]=Math.max(0,s.lock[l]-dt);if(!on){s.a[l]+=(1-s.a[l])*Math.min(1,dt*6);continue}
   if(s.held[l]){if(s.a[l]>.55)s.str[l]+=dt*(s.a[l]>1.08?1.4:1);if(s.str[l]>CRAMP){s.held[l]=0;s.rel[l]=9;s.lock[l]=.8;s.str[l]=.9;s.a[l]*=.8;E('cramp',l)}}
   else{s.str[l]=Math.max(0,s.str[l]-dt*.9);if(s.ph==='check')continue;s.rel[l]+=dt;const r=s.rel[l],v=s.a[l]<.72?.9:.02+.1*Math.min(r,2.2)*(1+s.i*.05);s.a[l]=Math.max(0,s.a[l]-v*dt*(s.lock[l]>0?2.2:1))}}
  if(s.ph==='gap'){if(s.pt>=s.gap){s.gz=FAR;const q=s.rare&&rare.seg;s.pat=q?'rare':choose(s.i);come(q?q(M,L,R):PAT[s.pat][1](R));E('come',s.pat)}}
  else if(s.ph==='come'){const g=s.seg[s.si];if(g.t==='W'){s.wait-=dt;if(s.wait<=0){s.si++;enter()}}
   else{const x=g.x??s.gx,dx=x-s.gx,dz=g.z-s.gz,d=Math.hypot(dx,dz),m=g.v*dt;s.gv=g.v*(g.back?-1:1);if(d>.01){const y=Math.atan2(dx,dz)+(g.back?Math.PI:0);s.yaw=g.sty==='spin'?s.yaw+dt*4.2:y}
    if(d<=m){s.gx=x;s.gz=g.z;if(s.door&&Math.abs(x)<1)s.door=0;s.si++;enter()}else{s.gx+=dx/d*m;s.gz+=dz/d*m}}}
  else if(s.ph==='stop'){if(s.mv)s.gz=Math.min(STOP,s.gz+s.mv*dt);if(s.pt>s.delay-s.raise){s.aim=1;s.act2='';s.off=0}if(s.pt>=s.delay){s.ph='check';s.pt=0;judge()}}
  else if(s.ph==='check'){if(s.mv){s.gz=Math.min(STOP,s.gz+s.mv*dt);if(s.gz>=STOP||s.pt>1){s.mv=0;s.gv=0}}
   if(s.pt>=(s.hold||2.4)){s.aim=0;LIMBS.forEach(l=>s.rel[l]=.8);s.mv=0;if(s.i===s.again&&!s.twice){s.twice=1;E('away',1);come(AGAIN[rnd()*AGAIN.length|0](R))}else{s.ph='away';s.pt=0;s.gv=0;s.yaw=Math.PI;E('away',0)}}}
  else if(s.ph==='away'){if(s.pt>.45){s.gv=3.1;s.gz-=s.gv*dt;s.gx+=(-.2-s.gx)*dt*2}if(s.gz<=FAR||s.pt>3.1){s.gz=FAR;s.gv=0;s.yaw=0;next()}}
 };
 return s}
const RANK=[[1150,'看板そのもの'],[950,'模範的な非常口'],[650,'ふつうの非常口'],[330,'だいたい非常口'],[1,'逃げ遅れた人'],[0,'緑の人']];
root.HJ={make,LIMBS,RANGE,STOP,FAR,BAD,PASS,PAT,RANK,rank:p=>RANK.find(r=>p>=r[0])[1]};
if(typeof module!=='undefined')module.exports=root.HJ;
})(typeof window!=='undefined'?window:globalThis);
