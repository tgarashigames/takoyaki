/* らくがき木馬の「走り」。画面には触らない計算だけ（node でも動く）。
   長さの単位は u（40u = 1m）。x は右、y は下がプラス。
   馬は、描いた胴（1つのかたまり）と、前後の軸で3本ずつ回る足。足は描いた線そのもので、線の点が地面に当たって体を押す。
   足が長いほど速く、高い段も越えるが、低い門をくぐれない。 */
(function(root){
'use strict';
const M=40,GRAV=1500,MU=1.15,INERTIA=1500,AX=33,REACH=75;
const {sin,cos,min,max,abs,hypot,floor,PI}=Math,clamp=(v,a,b)=>max(a,min(b,v));

/* 線を等間隔に並べなおす */
function even(p,g){const o=[p[0].slice(0,2)];let q=o[0];for(let i=1;i<p.length;i++){let d=hypot(p[i][0]-q[0],p[i][1]-q[1]);while(d>=g){const k=g/d;q=[q[0]+(p[i][0]-q[0])*k,q[1]+(p[i][1]-q[1])*k];o.push(q);d=hypot(p[i][0]-q[0],p[i][1]-q[1])}}return o}

/* 足：軸（0,0）からの線。軸から離れて描かれたら、いちばん近い点まで骨をつなぐ */
function makeLeg(line){let p=line.length>1?even(line,5):[line[0]];p=p.map(q=>{const r=hypot(q[0],q[1]),k=r>REACH?REACH/r:1;return[q[0]*k,q[1]*k]});
 let near=p[0];for(const q of p)if(hypot(...q)<hypot(...near))near=q;
 const d=hypot(...near),bone=d>6?even([[0,0],near],5):[],r=max(10,...p.map(q=>hypot(...q)));
 /* round：外まわりにある点の割合。丸い足は平地で速いが、ぬかるみですべる。とがった足は、ぬかるみに刺さる */
 const round=p.filter(q=>hypot(...q)>r*.8).length/p.length,slip=clamp((round-.3)/.5,0,1);
 return{line:p,bone:bone.length?[[0,0],near]:null,pts:bone.concat(p),r,slip,w:13*Math.pow(30/(r+20),.6)*(1-.22*slip)}}

/* 胴：描いた線を、幅120・高さ70に収まる大きさにする。原点は胴のまん中 */
function makeBody(strokes){const a=strokes.flat(),x0=min(...a.map(q=>q[0])),x1=max(...a.map(q=>q[0])),y0=min(...a.map(q=>q[1])),y1=max(...a.map(q=>q[1])),w=max(6,x1-x0),h=max(6,y1-y0),s=min(118/w,70/h);
 const st=strokes.map(l=>(l.length>1?even(l,4/s):l).map(q=>[(q[0]-(x0+x1)/2)*s,(q[1]-(y0+y1)/2)*s])),all=st.flat(),step=max(1,floor(all.length/36));
 return{st,w:w*s,h:h*s,pts:all.filter((_,i)=>i%step===0),ax:min(AX,max(16,w*s*.3)),ay:h*s*.3}}

/* ---------- 道。区切り（こぶ・階段・壁・低い門・穴・坂）をつないで、どこまでも作る ---------- */
class Course{
 constructor(rnd){this.r=rnd;this.g=[[-3000,0],[620,0]];this.gates=[];this.muds=[];this.signs=[];this.n=0;this.prev='';this.i0=0}
 get x(){return this.g[this.g.length-1][0]}get y(){return this.g[this.g.length-1][1]}
 to(dx,dy){this.g.push([this.x+dx,this.y+dy])}
 add(k,d){const R=(a,b)=>a+this.r()*(b-a),t=min(1,d/450);if(k!=='flat')this.signs.push({x:this.x-150,y:this.y,k});
  if(k==='flat')this.to(R(200,420),0);
  if(k==='bump'){const n=4+floor(R(0,3)),h=R(13,18)+t*12;for(let i=0;i<n;i++)for(let j=1;j<=6;j++)this.g.push([this.x+13,this.y0-h*(1-cos(j/6*2*PI))/2])}
  if(k==='step'){const n=3+floor(R(0,3)),h=R(15,18)+t*8;for(let i=0;i<n;i++){this.to(0,-h);this.to(R(70,100),0)}this.to(120,0);this.to(n*h*2.6,n*h)}
  if(k==='wall'){const h=R(30,36)+t*12;this.to(0,-h);this.to(R(150,240),0);this.to(h*1.4,h)}
  if(k==='gate'){const c=R(118,126)-t*8,w=R(150,220)+t*90;this.to(90,0);this.gates.push({x0:this.x,x1:this.x+w,y:this.y-c});this.to(w+90,0)}
  if(k==='pit'){const h=R(26,32)+t*12;this.to(0,h);this.to(R(150,220),0);this.to(0,-h);this.to(100,0)}
  if(k==='mud'){const w=R(260,340)+t*160;this.to(40,0);this.muds.push({x0:this.x,x1:this.x+w});this.to(w+60,0)}
  if(k==='hill'){const h=R(45,60)+t*30;for(let j=1;j<=14;j++)this.g.push([this.x+34,this.y0-h*(1-cos(j/14*2*PI))/2])}}
 grow(to){while(this.x<to){const d=this.x/M;this.y0=this.y;let k;const first=['step','gate','mud','wall'];if(this.n<4)k=first[this.n];else{const a=['bump','step','wall','gate','gate','pit','hill','mud','mud'];do k=a[floor(this.r()*a.length)];while(k===this.prev)}
  this.n++;this.prev=k;this.add(k,d);this.y0=this.y;this.add('flat',d);if(d<130)this.to(180,0)}}
 trim(x){while(this.g.length>4&&this.g[2][0]<x)this.g.shift();this.gates=this.gates.filter(g=>g.x1>x);this.muds=this.muds.filter(g=>g.x1>x);this.signs=this.signs.filter(s=>s.x>x)}
 idx(x){let a=0,b=this.g.length-1;while(b-a>1){const m=(a+b)>>1;if(this.g[m][0]<=x)a=m;else b=m}return a}
 top(x){const i=this.idx(x),p=this.g[i],q=this.g[i+1];return q[0]===p[0]?q[1]:p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0])}
 /* 点が地面か門にめりこんでいたら [めりこみ, 押しもどす向き] */
 hit(x,y,out){
  if(y>this.top(x)){let i=this.idx(x),b=1e9;for(let j=max(0,i-5);j<min(this.g.length-1,i+6);j++){const p=this.g[j],q=this.g[j+1],ex=q[0]-p[0],ey=q[1]-p[1],l=ex*ex+ey*ey;if(!l)continue;const t=clamp(((x-p[0])*ex+(y-p[1])*ey)/l,0,1),dx=p[0]+ex*t-x,dy=p[1]+ey*t-y,d=hypot(dx,dy);if(d<b){b=d;if(d>.01){out.x=dx/d;out.y=dy/d}else{const L=Math.sqrt(l);out.x=ey/L;out.y=-ex/L}}}
   out.d=b;return true}
  for(const g of this.gates)if(x>g.x0&&x<g.x1&&y<g.y&&y>g.y-600){const a=x-g.x0,b=g.x1-x,c=g.y-y;if(c<=a&&c<=b){out.d=c;out.x=0;out.y=1}else if(a<b){out.d=a;out.x=-1;out.y=0}else{out.d=b;out.x=1;out.y=0}return true}
  return false}
}

/* ---------- 走る ---------- */
class Run{
 constructor(body,leg,rnd){this.b=body;this.leg=leg;this.c=new Course(rnd||Math.random);this.c.grow(2600);
  this.x=0;this.y=-leg.r-body.ay-6;this.vx=60;this.vy=0;this.a=0;this.w=0;this.ph=0;this.t=0;this.best=0;this.ex=-12*M;this.ev=0;this.over=false;this.hoof=0;this.stuck=0}
 get m(){return this.best/M}
 setLeg(l){/* 新しい足が地面に埋まるぶんだけ持ち上げる（門の下では持ち上げない） */const up=l.r-this.leg.r;this.leg=l;
  if(up>0){let room=1e9;for(const g of this.c.gates)if(this.x+70>g.x0&&this.x-70<g.x1)room=max(0,this.y-this.b.h/2-g.y);this.y-=min(up,room)}}
 step(dt){const n=max(1,Math.ceil(dt*240)),h=dt/n;for(let i=0;i<n&&!this.over;i++)this.sub(h)}
 sub(h){const{b,leg,c}=this;this.t+=h;this.vy+=GRAV*h;while(this.a>PI)this.a-=2*PI;while(this.a<-PI)this.a+=2*PI;
  this.w+=(-this.a*60-this.w*5)*h;this.ph+=leg.w*h;
  const ca=cos(this.a),sa=sin(this.a),cs=[],o={d:0,x:0,y:0};
  const put=(rx,ry,sx,sy,mu)=>{if(c.hit(this.x+rx,this.y+ry,o))cs.push({rx,ry,sx,sy,mu,nx:o.x,ny:o.y,d:o.d})};
  for(const q of b.pts)put(q[0]*ca-q[1]*sa,q[0]*sa+q[1]*ca,0,0,.05);
  const mud=c.muds.some(g=>this.x>g.x0&&this.x<g.x1),mu=mud?MU*(1-.93*leg.slip):MU;this.mud=mud;
  if(mud)this.vx*=1-min(1,3.2*h); /* ぬかるみは重い。刺さらない足だと進まない */
  let feet=0;for(let k=0;k<6;k++){const f=k<3?-1:1,px=f*b.ax,ax=px*ca-b.ay*sa,ay=px*sa+b.ay*ca,p=this.ph+(k%3)*2*PI/3+(k>2?.08:0)+this.a,cp=cos(p),sp=sin(p);
   for(const q of leg.pts){const x=q[0]*cp-q[1]*sp,y=q[0]*sp+q[1]*cp,l=cs.length;put(ax+x,ay+y,-leg.w*y,leg.w*x,mu);if(cs.length>l)feet++}}
  if(feet&&!this.feet)this.hoof++;this.feet=feet;
  if(cs.length>28){cs.sort((p,q)=>q.d-p.d);cs.length=28}
  for(let it=0;it<7;it++)for(const k of cs){let vx=this.vx-this.w*k.ry+k.sx,vy=this.vy+this.w*k.rx+k.sy;const rn=k.rx*k.ny-k.ry*k.nx,vn=vx*k.nx+vy*k.ny,want=min(170,max(0,k.d-.6)*28);
   const jn=max(0,(want-vn)/(1+rn*rn/INERTIA));if(!jn)continue;this.vx+=jn*k.nx;this.vy+=jn*k.ny;this.w+=jn*rn/INERTIA;
   const tx=-k.ny,ty=k.nx,rt=k.rx*ty-k.ry*tx;vx=this.vx-this.w*k.ry+k.sx;vy=this.vy+this.w*k.rx+k.sy;const jt=clamp(-(vx*tx+vy*ty)/(1+rt*rt/INERTIA),-k.mu*jn,k.mu*jn);this.vx+=jt*tx;this.vy+=jt*ty;this.w+=jt*rt/INERTIA}
  this.vx=clamp(this.vx,-500,760);this.vy=clamp(this.vy,-800,1100);this.w=clamp(this.w,-9,9);this.x+=this.vx*h;this.y+=this.vy*h;this.a+=this.w*h;
  if(this.x>this.best)this.best=this.x;c.grow(this.x+2200);c.trim(this.x-1400);
  /* 園長：だんだん速くなる。離されすぎると、近道してくる */
  const v=(2.7+min(5.6,this.m*.0125))*M;this.ev=v;this.ex=max(this.ex+v*h,this.x-17*M);if(this.t>1&&this.ex>this.x-52)this.over=true}
}
const API={M,REACH,even,makeLeg,makeBody,Course,Run};if(typeof module!=='undefined')module.exports=API;else root.MOKUBA=API;
})(typeof window!=='undefined'?window:globalThis);
