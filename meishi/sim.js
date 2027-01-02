/* 「名刺は、下から失礼します」の決まり（絵も音も持たない）
   2人が名刺を出し合ったまま、床ごと沈んでいく。o=相手の名刺、p=自分の名刺の低さ（m。床板からの高さ TOP を 0 として、下ほど大きい）。
   g=p-o が 0〜G（失礼のない幅）にある間だけ、先へ進む。相手より上（g<=0）か、下げすぎ（g>=G）が続くと、名刺を1枚失う。3枚なくなると終わり。
   相手のすぐ下にいるほど、沈むのが速い（rate）。ねらって近づくほど記録がのびる。
   層ごとの動きのくせは LAYERS の acts。相手は動く前に肩が上がる（tell）。本当に沈むときだけ、目が下を向く（eye）。肩だけなら、ふり。 */
(function(root){
'use strict';
const TOP=1.06,OMAX=.72,LIVES=3,UP=.2,OVER=.28,SWAP=1.7,MISS=1.5;
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ease=x=>{x=cl(x);return x*x*(3-2*x)};
/* G=幅 len=この層の長さ（rate 1 での秒） s=動きの速さ acts={くせ:重み} */
const LAYERS=[
 {id:'kaigi', G:.37,len:8, s:.85,acts:{drift:3,hold:1,drop:1.2}},
 {id:'yuka',  G:.36,len:9, s:.9, acts:{saw:4,drift:1,drop:1,feint:.5}},
 {id:'shita', G:.35,len:10,s:.92,acts:{dbl:3,drift:1.5,drop:1,feint:1}},
 {id:'metro', G:.345,len:11,s:.95,acts:{drift:1.5,drop:2,feint:1.2,rise:1},train:5},
 {id:'onsen', G:.345,len:11,s:.95,acts:{wave:4,drop:1.2,feint:.6},steam:4.2},
 {id:'kaseki',G:.34,len:11,s:1,acts:{drift:2,drop:2,feint:1,rise:1,saw:1},jerk:.21},
 {id:'maguma',G:.33,len:12,s:1.03,acts:{drift:1.5,slip:2.2,drop:1.5,feint:1},shake:.016},
 {id:'mannaka',G:.36,len:13,s:.9,acts:{wave:3,drift:1,drop:1},spin:1},
 {id:'ura',   G:.33,len:13,s:1.05,acts:{hop:3.5,drop:1.5,feint:1.5,drift:1},flip:1},
 {id:'uchu',  G:.32,len:10,s:1.08,acts:{drift:1,drop:2,dbl:1.3,feint:1.5,hop:1,saw:1,slip:1,wave:1,rise:.6},endless:1}];
/* 相手の動き。cfg は LAYERS の1つ、k=0〜（宇宙で会った人数。多いほど速く、幅がせまい） */
function mover(cfg,rnd,k=0){
 const s=cfg.s*(1+.06*Math.min(k,14)),m={o:.2,raw:.2,tell:0,eye:0,act:'hold',vis:1,froze:0,shakeT:0},low=()=>cfg.id==='kaigi'?.1+.55*m.u:.36;
 m.u=0;let q=[],t=0,a=null,tr=cfg.train||0,st=cfg.steam?2.5:0,jt=0,last='';
 /* 動きの部品: [種類, 秒, どこまで動くか(m, 下が正)]  T=ためる(目も下) F=ためるふり M=動く H=とまる */
 const P={hold:()=>[['H',.35+.4*rnd()]],
  drift:()=>[['M',(.8+.7*rnd())/s,rnd()<.5?-.06-.1*rnd():.07+.13*rnd()]],
  drop:()=>[['T',.34/Math.sqrt(s)],['M',.42/s,.17+.11*rnd()],['H',.15+.2*rnd()]],
  feint:()=>[['F',.34/Math.sqrt(s)],['M',.13,.025],['M',.2,-.045],['H',.1+.35*rnd()]],
  dbl:()=>[['T',.32/Math.sqrt(s)],['M',.32/s,.13],['H',.13+.12*rnd()],['M',.3/s,.13+.05*rnd()],['H',.2]],
  saw:()=>{const r=[['H',.1]],n=3+(rnd()*3|0),d=rnd()<.7?1:-1;for(let i=0;i<n;i++)r.push(['M',.16,.07*d],['H',.17/s]);return r},
  rise:()=>[['M',(.6+.4*rnd())/s,-.16-.12*rnd()]],
  wave:()=>{const d=rnd()<.5?1:-1,x=.13+.08*rnd();return[['M',.95/s,x*d],['M',1.15/s,-x*d*1.1],['M',.7/s,x*.5*d]]},
  slip:()=>[['M',.17,.085+.03*rnd()],['H',.2+.2*rnd()],['M',.5/s,-.05]],
  hop:()=>[['T',.26/Math.sqrt(s)],['M',.26/s,.18+.04*rnd()],['H',.06+.1*rnd()],['M',.36/s,-.13]]};
 function next(){let sum=0,A=cfg.acts,names=Object.keys(A);const w=n=>{let x=A[n];if(n===last)x*=.45;const b=m.raw-low();if(b>.16&&(n==='rise'||n==='drift'||n==='wave'))x*=2;if(b>.2&&(n==='drop'||n==='dbl'||n==='hop'||n==='slip'))x*=.15;return x};
  for(const n of names)sum+=w(n);let r=rnd()*sum,c=names[0];for(const n of names){r-=w(n);if(r<=0){c=n;break}}
  last=m.act=c;q=P[c]();
  const end=m.raw+q.reduce((x,e)=>x+(e[0]==='M'?e[2]:0),0),b=low();                      // 端に寄りすぎたら、先にゆっくり戻る
  if(end>OMAX-.02||end>b+.34)q.unshift(['M',.75/s,Math.max(.06,b-.1)-m.raw<0?Math.max(.06,b-.1)-m.raw:-.05]);else if(end<.03||end<b-.3)q.unshift(['M',.7/s,.12+.08*rnd()])}
 m.calm=d=>{q=[['H',d]];a=null};
 m.force=n=>{q=P[n]();a=null;last=n};
 m.step=dt=>{
  if(tr){if(m.froze>0){m.froze-=dt;if(m.froze<=0){m.froze=0;tr=cfg.train*(.8+.5*rnd());q=[['M',.34/s,.15+.05*rnd()],['H',.2]];a=null;m.act='drop'}else return}else{tr-=dt;if(tr<=0&&(!a||a[0]!=='M')){m.froze=.95;m.tell=m.eye=0;return}}}
  if(st){st-=dt;const P=cfg.steam;if(st<=0)st=P*(.85+.4*rnd());m.vis=1-.92*ease(cl((.65-Math.abs(st-.65))/.3))*(st<1.3?1:0)}
  if(!a){if(!q.length)next();a=q.shift();t=0;a.from=m.raw;if(a[0]==='M')a.to=cl(m.raw+a[2],.02,OMAX)}
  t+=dt;const x=cl(t/a[1]);
  if(a[0]==='M')m.raw=mix(a.from,a.to,ease(x));
  const wt=a[0]==='T'||a[0]==='F';m.tell+=((wt?1:0)-m.tell)*Math.min(1,dt*(wt?16:9));m.eye+=((a[0]==='T'?1:0)-m.eye)*Math.min(1,dt*(wt?16:6));
  if(x>=1)a=null;
  let o=m.raw;if(cfg.jerk){jt-=dt;if(jt<=0){jt=cfg.jerk/Math.sqrt(s/1.15);m.jo=o}o=m.jo??o;m.o+=(o-m.o)*Math.min(1,dt*30);return}
  if(cfg.shake){m.shakeT+=dt;o+=cfg.shake*(Math.sin(m.shakeT*41)+.6*Math.sin(m.shakeT*29+1))*.7}
  m.o=o};
 return m}
/* 1回の遊び。first=はじめの層。ev(名前, 値) で、起きたことを知らせる */
function game(rnd,ev=()=>{},first=0){
 const g={layer:first,u:0,k:0,lives:LIVES,p:0,g:0,rate:0,phase:'swap',pt:0,time:0,run:0,bad:0,why:'',hold:false,still:false};
 const enter=i=>{g.layer=i;g.cfg=LAYERS[i];g.u=0;g.G=Math.max(.17,g.cfg.G-.008*g.k);g.m=mover(g.cfg,rnd,g.k);g.m.o=g.m.raw=g.cfg.id==='kaigi'?.06:.22;g.m.calm(.7);g.p=g.m.o+g.G*.5;g.phase='swap';g.pt=0};
 g.total=()=>g.layer+g.u+g.k;
 g.step=(dt,drag)=>{
  if(g.phase==='over'||g.hold)return;g.time+=dt;g.pt+=dt;const m=g.m;
  if(g.phase==='swap'){g.p=m.o+g.G*.5;g.g=g.G*.5;g.rate=1;if(g.pt>=SWAP){g.phase='run';g.pt=0;ev('start',g.layer)}return}
  if(g.phase==='miss'){if(g.pt>=MISS){if(g.lives<=0){g.phase='over';ev('over',g.why);return}g.phase='run';g.pt=0;g.bad=0;m.calm(.6);m.tell=m.eye=0;g.p=m.o+g.G*.5;g.safe=.5;ev('again')}return}
  m.u=g.u;const fz=m.froze>0;if(!g.still)m.step(dt);if(m.froze>0&&!fz)ev('train');
  if(!(m.froze>0))g.p=cl(g.p+drag,m.o-.2,m.o+g.G+.16);g.p=cl(g.p,-.1,1);
  g.g=g.p-m.o;const x=g.g/g.G;g.run+=dt;if(g.safe>0)g.safe-=dt;
  const ok=x>0&&x<1;g.bad=ok?Math.max(0,g.bad-dt*2):g.bad+dt;
  if(!ok&&!(g.safe>0)&&g.bad>(x<=0?UP:OVER)){g.lives--;g.why=x<=0?'high':'low';g.phase='miss';g.pt=0;ev('miss',g.why);return}
  g.rate=ok?mix(1.55,.75,cl((x-.12)/.7)):.3;if(!(m.froze>0))g.u+=dt*g.rate/g.cfg.len;
  if(g.u>=1){ev('clear',g.layer);if(g.cfg.endless){g.k++;enter(g.layer)}else enter(g.layer+1)}};
 enter(first);return g}
/* 深さ。層のはじめと終わり（m）。地球のまん中を抜けたあと（裏側、宇宙）は、裏側の地面からの高さ。宇宙は会うたびに遠くなる */
const DEPTH=[[-1.05,0],[0,.9],[.9,14],[14,62],[62,1480],[1480,12000],[12000,2891e3],[2891e3,12742e3],[1.5,1e6],[1e6,0]];
function depth(l,u,k=0){if(l===9)return 1e6*Math.pow(10,(k+u)*.62);const[a,b]=DEPTH[l];return a<1?mix(a,b,u):a*Math.pow(b/a,u)}
root.MEI={TOP,OMAX,LIVES,SWAP,MISS,LAYERS,DEPTH,mover,game,depth};
if(typeof module!=='undefined')module.exports=root.MEI;
})(typeof window!=='undefined'?window:globalThis);
