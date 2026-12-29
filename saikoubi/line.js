/* 「最後尾はこちら」の行列の計算。画面には触らない（node でも動く）。長さは px。
   行列＝のりばから続く1本の線。最後尾の札を引っぱると線がのび、のびたぶんだけ人が並べる。
   線は、自分やほかの行列、池や木に近づきすぎるとのびない（押しつけると、となりの列に沿ってすべる）。 */
(function(root){
'use strict';
const STEP=5,GAP=20,ROOM=15,HEAD=16,MAD=13,WET=22,OPENING=26,NEXT=[0,50,150]; /* 線の刻み / 列と列のすきま / 1人ぶん / のりばから先頭まで / 怒って帰るまでの秒 */
const {min,max,abs,hypot,floor,atan2,cos,sin,PI}=Math;

class Plaza{
 constructor(w,h,rnd){this.w=w;this.h=h;this.r=rnd||Math.random;this.t=0;this.joined=0;this.boarded=0;this.claims=0;this.most=0;this.over=false;this.ev=[];this.people=[];this.debt=0;this.bus=6;this.busN=0;this.parade=null;this.nextParade=25;this.rain=null;this.nextRain=40;this.room=ROOM;
  this.stones=[{x:w*.5,y:h*.44,r:min(34,w*.085),k:'pond'},{x:w*.2,y:h*.72,r:15,k:'tree'},{x:w*.83,y:h*.62,r:15,k:'tree'}];
  /* 工事中の囲い：次ののりばが開くまで、列は入れない（開いたとき、必ず場所が残っている） */
  this.fence=[{i:2,x0:w*.39,x1:w*.61,y1:h*.3},{i:1,x0:w*.61,x1:w,y1:h*.42}];
  this.rides=[];this.open(0);
  /* 開園を待っている人たち。札を引っぱると、いっせいに並ぶ */
  for(let i=0;i<OPENING;i++){const p=this.spawn(this.rides[0],w*(.07+.5*((i*.618)%1)));p.y=118+(i/OPENING)*105+this.r()*12;p.early=true}}
 emit(k,o){this.ev.push(Object.assign({k},o))}
 open(i){const w=this.w,g=[{x:w*.2,y:8,k:'coaster',name:$L`コースター`},{x:w*.8,y:8,k:'wheel',name:$L`観覧車`},{x:w*.5,y:8,k:'ghost',name:$L`おばけ屋敷`}][i];
  this.fence=this.fence.filter(f=>f.i!==i);
  const q=Object.assign(g,{i,pts:[],q:[],crowd:[],go:4+i,every:5,seats:7});for(let j=0;j<9;j++)q.pts.push([q.x,q.y+j*STEP]);this.rides.push(q);this.emit('open',{ride:q});}
 cap(q){return max(0,floor(((q.pts.length-1)*STEP-HEAD)/this.room)+1)}
 pos(q,s){const f=max(0,min(q.pts.length-1.001,s/STEP)),i=floor(f),a=q.pts[i],b=q.pts[i+1]||a,k=f-i;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}
 tail(q){return q.pts[q.pts.length-1]}
 free(q,x,y){const n=q.pts.length;if(x<11||x>this.w-11||y<11||y>this.h-11)return false;
  for(const f of this.fence)if(x>f.x0-9&&x<f.x1+9&&y<f.y1+9)return false;
  for(const s of this.stones)if(hypot(x-s.x,y-s.y)<s.r+11)return false;
  for(const o of this.rides){const m=o===q?n-8:o.pts.length;for(let i=0;i<m;i++){const p=o.pts[i],dx=p[0]-x,dy=p[1]-y;if(dx*dx+dy*dy<GAP*GAP-(o===q&&i>n-11?120:4))return false}}
  return true}
 /* 札を (x,y) へ引っぱる。のびた/ちぢんだら true */
 drag(q,x,y,maxStep=60){let moved=false;for(let c=0;c<maxStep;c++){const n=q.pts.length,t=q.pts[n-1],d=hypot(x-t[0],y-t[1]);if(d<STEP)break;
   /* 来た道をもどると、ちぢむ（並んでいる人より前へは行けない） */
   let back=-1;for(let i=max(0,n-9);i<n-1;i++)if(hypot(q.pts[i][0]-x,q.pts[i][1]-y)<9){back=i;break}
   const pv=q.pts[n-3]||t,dot=(x-t[0])*(t[0]-pv[0])+(y-t[1])*(t[1]-pv[1]);
   if(back<0&&dot<0&&d<46){let b=1e9;for(let i=max(0,n-14);i<n-1;i++){const e=hypot(q.pts[i][0]-x,q.pts[i][1]-y);if(e<b){b=e;back=i}}if(b>8)back=-1}
   if(back>=0){const least=max(9,Math.ceil((HEAD+(q.q.length-1)*this.room)/STEP)+1);const to=max(least,back+1);if(to<n){q.pts.length=to;moved=true}break}
   const a=atan2(y-t[1],x-t[0]);let ok=false;for(const o of[0,.25,-.25,.5,-.5,.8,-.8,1.1,-1.1,1.35,-1.35]){const nx=t[0]+cos(a+o)*STEP,ny=t[1]+sin(a+o)*STEP;if(hypot(x-nx,y-ny)<d-.4&&this.free(q,nx,ny)){q.pts.push([nx,ny]);ok=moved=true;break}}
   if(!ok)return moved}
  return moved}
 /* 線の n 番目から先を切る。並んでいた人は、札のまわりにあふれる */
 cut(q,n){n=max(9,n);if(n>=q.pts.length)return;const at=q.pts.slice(n);q.pts.length=n;const c=this.cap(q),out=q.q.splice(c);out.forEach((p,i)=>{p.st='walk';p.mad=0;p.again=true});this.emit('cut',{ride:q,at,n:out.length})}
 spawn(q,x){const p={x:x==null?this.w*(.3+this.r()*.4):x,y:this.h+12+this.r()*30,st:'walk',ride:q,mad:0,ph:this.r()*6,gaman:.65+this.r()*.35,mochi:floor(this.r()*11),tall:.9+this.r()*.25,a:this.r()*6.28,rr:16+this.r()*20};this.people.push(p);return p}
 rate(){return min(8,2.1+this.t*.042)}
 step(dt){if(this.over)return;this.t+=dt;const{people}=this;
  if(this.rides.length===1&&this.joined>=NEXT[1])this.open(1);if(this.rides.length===2&&this.joined>=NEXT[2])this.open(2);
  this.debt+=this.rate()*dt;while(this.debt>=1){this.debt--;this.spawn(this.rides[floor(this.r()*this.rides.length)])}
  /* 団体さま：4秒前に知らせて、いっぺんに来る */
  if(this.t>this.bus&&!this.party){this.busN++;this.party={ride:this.rides[floor(this.r()*this.rides.length)],n:min(44,10+this.busN*4),t:3};this.emit('bus',this.party)}
  if(this.party&&(this.party.t-=dt)<=0){for(let i=0;i<this.party.n;i++)this.spawn(this.party.ride,this.w*.5+(this.r()-.5)*70).y+=i*5;this.party=null;this.bus=this.t+12+this.r()*6}
  /* パレード：横一直線に通って、そこにいた行列を切る */
  if(this.t>this.nextParade&&!this.parade){const y=this.h*(.24+this.r()*.6);this.parade={y,h:44,wait:5,x:-60,dir:1};this.emit('parade',this.parade)}
  const P=this.parade;if(P){if(P.wait>0)P.wait-=dt;else{P.x+=this.w*.24*dt;for(const q of this.rides){const n=q.pts.findIndex(p=>abs(p[1]-P.y)<P.h/2&&p[0]<P.x+14&&p[0]>P.x-150);if(n>=9)this.cut(q,n)}if(P.x>this.w+200){this.parade=null;this.nextParade=this.t+20+this.r()*10}}}
  /* 雨：みんなが傘をさして、1人ぶんの場所が広がる。列がのびて、入りきらない人があふれる */
  if(this.t>this.nextRain&&!this.rain){this.rain={wait:3,t:9};this.emit('rain',{})}
  const A=this.rain;if(A){if(A.wait>0)A.wait-=dt;else if((A.t-=dt)<=0){this.rain=null;this.nextRain=this.t+26+this.r()*10;this.emit('sunny',{})}}
  const wet=A&&A.wait<=0;this.room+=((wet?WET:ROOM)-this.room)*min(1,dt*1.6);
  for(const q of this.rides){q.go-=dt;if(q.go<=0){const n=min(q.seats,q.q.filter((p,i)=>i<q.seats&&p.s<HEAD+q.seats*this.room).length);if(n){q.q.splice(0,n).forEach(p=>{p.st='board'});this.boarded+=n;this.emit('go',{ride:q,n})}q.go=q.every}
   const cap=this.cap(q);while(q.q.length>cap&&q.q.length>1){const p=q.q.pop();p.st='walk';p.mad=0}let prev=-1e9;q.q.forEach((p,i)=>{const goal=max(HEAD+i*this.room,prev+this.room*.8);if(p.s>goal)p.s=max(goal,p.s-95*dt);else p.s=min(HEAD+i*this.room,p.s+60*dt);prev=p.s;const[x,y]=this.pos(q,p.s),k=min(1,dt*14);p.x+=(x-p.x)*k;p.y+=(y-p.y)*k});
   q.full=q.q.length>=cap}
  let crowd=0;for(const p of people){const q=p.ride;
   if(p.st==='walk'){const c=this.cap(q),t=this.tail(q);
    let gx=t[0],gy=t[1];if(q.q.length<c){[gx,gy]=this.pos(q,HEAD+q.q.length*this.room)}else{gx+=cos(p.a)*p.rr;gy+=sin(p.a)*p.rr}
    const dx=gx-p.x,dy=gy-p.y,d=hypot(dx,dy),v=min(d,(p.early?300:185)*dt);if(d>1){p.x+=dx/d*v;p.y+=dy/d*v}
    const s=this.stones[0],ex=p.x-s.x||.1,ey=p.y-s.y,e=hypot(ex,ey);if(e<s.r+8){p.x=s.x+ex/e*(s.r+8)+(ex<0?-1:1)*70*dt;p.y=s.y+ey/e*(s.r+8)} /* 池はよけて歩く */
    if(q.q.length<c){if(d<16){p.st='line';p.s=HEAD+q.q.length*this.room;q.q.push(p);if(!p.again){this.joined++;p.again=true;this.emit('join',{x:p.x,y:p.y})}p.mad=0;p.early=false}}
    else if(d<26){p.mad+=dt*p.gaman;crowd++;if(p.mad>MAD){p.st='leave';p.vx=(p.x<this.w/2?-1:1)*110;this.claims++;this.emit('claim',{x:p.x,y:p.y});if(this.claims>=5){this.over=true;this.emit('over',{})}}}}
   else if(p.st==='board'){p.y-=70*dt;p.x+=(q.x-p.x)*min(1,dt*8);if(p.y<-24)p.st='gone'}
   else if(p.st==='leave'){p.x+=p.vx*dt;p.y+=30*dt;if(p.x<-20||p.x>this.w+20)p.st='gone'}}
  this.crowd=crowd;this.people=people.filter(p=>p.st!=='gone');const n=this.rides.reduce((s,q)=>s+q.q.length,0);this.now=n;if(n>this.most)this.most=n}
 wait(q){return Math.round(q.q.length/q.seats*q.every/5)*5+5*floor(q.q.length/3)}
}
const API={Plaza,STEP,GAP,ROOM,HEAD,MAD,NEXT};if(typeof module!=='undefined')module.exports=API;else root.GYORETSU=API;
})(typeof window!=='undefined'?window:globalThis);
