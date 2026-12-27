/* らくがき風船の中身（絵は持たない）。
   描いた線 → 風船の形（輪かく・ふくらみ）→ その形のまま空気に押されて飛ぶ。
   飛び方は決め打ちせず、輪かくの1辺ずつが受ける空気の力から出す。だから、形がそのまま飛び方になる。
   長さの単位は画面の1px相当。10で1m。yは上がプラス */
(function(root){
'use strict';
const {sin,cos,min,max,abs,hypot,floor,ceil,sqrt,atan2,PI}=Math,TAU=PI*2;
const CELL=4,SMALL=.42,START=88,GOAL=START+10000;
const hash=(a,b)=>{const v=sin(a*127.1+b*311.7+17.3)*43758.5453;return v-floor(v)};

/* ---------- 形をつくる ---------- */
function even(p,g){const o=[p[0]];let l=p[0];for(let i=1;i<p.length;i++){let d=hypot(p[i][0]-l[0],p[i][1]-l[1]);while(d>=g){const k=g/d;l=[l[0]+(p[i][0]-l[0])*k,l[1]+(p[i][1]-l[1])*k];o.push(l);d=hypot(p[i][0]-l[0],p[i][1]-l[1])}}return o}
const cross=(a,b,c,d)=>{const s=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return s(a,b,c)*s(a,b,d)<0&&s(c,d,a)*s(c,d,b)<0};
function inside(p,x,y){let w=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[j],b=p[i];if(a[1]<=y){if(b[1]>y&&(b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1])>0)w++}else if(b[1]<=y&&(b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1])<0)w--}return w!==0}
/* raw: 画面の座標（yは下がプラス）。だめなら null */
function build(raw){
 const p=even(raw,6);if(p.length<14)return null;
 let len=p.length*6,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of p){x0=min(x0,x);y0=min(y0,y);x1=max(x1,x);y1=max(y1,y)}
 const gap=hypot(p[0][0]-p[p.length-1][0],p[0][1]-p[p.length-1][1]),loops=[];
 /* 閉じた線は中をうめる。閉じていない線は、細長い風船になる。途中の輪だけは、うめる */
 if(gap<max(40,len*.17))loops.push(p);else for(let i=0;i<p.length-3;i++)for(let j=p.length-2;j>i+3;j--)if(cross(p[i],p[i+1],p[j],p[j+1])){loops.push(p.slice(i+1,j+1));break}
 const PAD=5,gx=x0-PAD*CELL,gy=y0-PAD*CELL,w=ceil((x1-x0)/CELL)+PAD*2,h=ceil((y1-y0)/CELL)+PAD*2,m=new Uint8Array(w*h),R=loops.includes(p)?6:12.5;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=gx+(i+.5)*CELL,y=gy+(j+.5)*CELL;let on=false;for(const q of p)if(abs(q[0]-x)<R&&abs(q[1]-y)<R&&hypot(q[0]-x,q[1]-y)<R){on=true;break}if(!on)for(const l of loops)if(inside(l,x,y)){on=true;break}m[j*w+i]=on?1:0}
 /* 外がわとつながらない穴は、うめる */
 const out=new Uint8Array(w*h),st=[0];out[0]=1;while(st.length){const k=st.pop(),i=k%w,j=k/w|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=j+b,n=v*w+u;if(u>=0&&v>=0&&u<w&&v<h&&!out[n]&&!m[n]){out[n]=1;st.push(n)}}}
 if(loops.length)for(let k=0;k<m.length;k++)if(!out[k])m[k]=1;
 /* 輪かくを一周たどる */
 let s=m.indexOf(1);const M=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&m[j*w+i];let i=s%w,j=s/w|0,d=0;const D=[[1,0],[0,1],[-1,0],[0,-1]],si=i,sj=j,c=[];
 for(let n=0;n<9000;n++){c.push([gx+i*CELL,gy+j*CELL]);i+=D[d][0];j+=D[d][1];if(i===si&&j===sj)break;
  const L=[[0,-1],[0,0],[-1,0],[-1,-1]][d],Q=[[0,0],[-1,0],[-1,-1],[0,-1]][d];if(M(i+L[0],j+L[1]))d=(d+3)%4;else if(!M(i+Q[0],j+Q[1]))d=(d+1)%4}
 const N=72,per=c.length*CELL;let q=even(c.concat([c[0]]),per/N).slice(0,N);for(let r=0;r<3;r++)q=q.map((_,k)=>{const a=q[(k+q.length-1)%q.length],b=q[k],e=q[(k+1)%q.length];return[(a[0]+b[0]*2+e[0])/4,(a[1]+b[1]*2+e[1])/4]});
 /* ふくらむぶん、少し外へ */
 q=q.map((b,k)=>{const a=q[(k+q.length-1)%q.length],e=q[(k+1)%q.length],l=hypot(e[0]-a[0],e[1]-a[1])||1;return[b[0]+(e[1]-a[1])/l*5,b[1]-(e[0]-a[0])/l*5]});
 let A=0,cx=0,cy=0,P=0;for(let k=0;k<q.length;k++){const a=q[k],b=q[(k+1)%q.length],z=a[0]*b[1]-b[0]*a[1];A+=z;cx+=(a[0]+b[0])*z;cy+=(a[1]+b[1])*z;P+=hypot(a[0]-b[0],a[1]-b[1])}
 cx/=3*A;cy/=3*A;A=abs(A)/2;if(A<1500)return null;
 /* ふくらみ：せっけん膜の形（−Δu=1）を解いて、その平方根を高さにする。丸なら、ちょうど球 */
 const u=new Float32Array(w*h),om=1.88;for(let it=0;it<130;it++)for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const k=y*w+x;if(m[k])u[k]+=om*((u[k-1]+u[k+1]+u[k-w]+u[k+w]+1)/4-u[k])}
 let top=0,bt=0;const z=new Float32Array(w*h);for(let k=0;k<u.length;k++){z[k]=2*sqrt(max(0,u[k]));if(z[k]>bt){bt=z[k];top=k}}
 const pts=q.map(b=>[(b[0]-cx)*SMALL,-(b[1]-cy)*SMALL]);let kn=0;pts.forEach((b,k)=>{if(b[1]+abs(b[0])*.2<pts[kn][1]+abs(pts[kn][0])*.2)kn=k});
 const bw=(x1-x0)+12,bh=(y1-y0)+12;
 return{q,pts,cx,cy,knot:pts[kn],kn,face:[gx+(top%w+.5)*CELL-cx,gy+((top/w|0)+.5)*CELL-cy],thick:bt*CELL,grid:{w,h,z,m,x:gx-cx,y:gy-cy},A:A*SMALL*SMALL,P:P*SMALL,wide:bw/bh,round:4*PI*A/(P*P),tube:!loops.length,size:max(bw,bh)*SMALL}}

/* ---------- 空にいるもの。いつも同じ空なので、覚えれば次に生かせる ---------- */
const WHEEL={x:26,y:400,r:124,n:7,v:.42};
function sky(x,y,w,t){const o=[],row=(y0,y1,g,f)=>{for(let i=max(0,floor((y-w-y0)/g));i<=min((y1-y0)/g,ceil((y+w-y0)/g));i++)f(i,y0+i*g)},col=(per,off,f)=>{for(let k=floor((x-w-off)/per);k<=ceil((x+w-off)/per);k++)f(k,off+k*per)};
 if(y-w<WHEEL.y+WHEEL.r+60){const W=WHEEL,p=[];for(let i=0;i<W.n;i++){const a=t*W.v+i/W.n*TAU;p.push({x:W.x+cos(a)*W.r,y:W.y+sin(a)*W.r-8,r:18})}o.push({k:'wheel',x:W.x,y:W.y,t,p})}
 row(780,3700,200,(i,h)=>{const d=i%2?1:-1,v=38+hash(i,1)*46;col(270+hash(i,2)*70+max(0,4-i)*45,hash(i,3)*330+d*v*t,(k,X)=>{const Y=h+sin(t*1.4+k*2+i)*16;o.push({k:'crow',id:'c'+i+'_'+k,x:X,y:Y,d,f:k*1.7+i,p:[{x:X+d*25,y:Y+3,r:5,pop:'crow'},{x:X,y:Y,r:16}]})})});
 row(2900,5900,230,(i,h)=>col(255+hash(i,5)*60,hash(i,6)*300+(i%2?6:-6)*t,(k,X)=>{const s=.8+hash(i+k*3,7)*.5;o.push({k:'cloud',x:X,y:h,s,p:[[-42,3,18],[-19,6,27],[0,2,31],[19,5,27],[42,2,18]].map(q=>({x:X+q[0]*s,y:h+q[1]*s,r:q[2]*s}))})}));
 row(4500,7700,240,(i,h)=>{const d=i%2?-1:1,v=95+hash(i,8)*50;col(500+hash(i,9)*100,hash(i,10)*600+d*v*t,(k,X)=>{const p=[{x:X+d*42,y:h,r:13,pop:'plane'},{x:X+d*8,y:h,r:17},{x:X-d*26,y:h+6,r:12}];for(let q=0;q<5;q++)p.push({x:X-d*(78+q*24),y:h+sin(t*5+q)*3,r:13});o.push({k:'plane',id:'p'+i+'_'+k,x:X,y:h,d,f:i+k,p})})});
 row(7300,9750,160,(i,h)=>col(175,hash(i,11)*175,(k,X)=>{const r=9+hash(i,k+12)*7,Y=h+(hash(i+3,k)-.5)*70;o.push({k:'star',id:'s'+i+'_'+k,x:X,y:Y,r,f:hash(k,i)*6,p:[{x:X,y:Y,r:r*.8,pop:'star'}]})}));
 return o}

/* ---------- 飛ぶ ---------- */
const DT=1/120,LIFT=1500,WEI=230,CP=1.15e-4,BREATH=3,NEAR=20;
class Flight{
 constructor(s,x){Object.assign(this,{s,x,y:START,vx:0,vy:0,a:0,w:0,t:0,air:1,top:0,mark:0,up:0,dead:null,breath:BREATH,gust:null,ev:[],path:[[x,START]],hit:0,near:new Map(),saved:0});this.ar=s.A/5000;this.m=.22+this.ar*.75;this.I=this.m*(s.A*.17+s.P*s.P*.004);this.y0=START;
  /* 結び目が下へ引く。真下へは戻りきらないので、片寄った絵は片寄ったまま飛ぶ */
  this.rest=atan2(-s.knot[0],-s.knot[1])*.42*-1;this.arm=hypot(...s.knot)}
 get k(){return .78+.22*this.air}
 get m10(){return max(0,floor((this.top-this.y0)/10))}
 point(p){const c=cos(this.a)*this.k,s=sin(this.a)*this.k;return[this.x+p[0]*c-p[1]*s,this.y+p[0]*s+p[1]*c]}
 /* 息：さわった所から、風船へ向けて吹く */
 blow(x,y){if(this.dead||this.breath<=0||this.gust)return false;let dx=this.x-x,dy=this.y-y;const d=hypot(dx,dy)||1;this.breath--;this.gust={x,y,dx:dx/d,dy:dy/d,t:.5,p:max(.55,1-d/900)};return true}
 step(){if(this.dead)return;const s=this.s,P=s.pts,c=cos(this.a),n=sin(this.a),K=this.k;this.t+=DT;
  let fx=0,fy=LIFT*this.ar*this.air-WEI*(.35+s.P/420),tq=0;
  let gx=0,gy=0;if(this.gust){const g=this.gust,q=sin(min(1,g.t/.5)*PI)*620*g.p;gx=g.dx*q;gy=g.dy*q;if((g.t-=DT)<=0)this.gust=null}
  for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,ex=b[0]-a[0],ey=b[1]-a[1];
   const rx=(mx*c-my*n)*K,ry=(mx*n+my*c)*K,nx=-(ey*c+ex*n)*K,ny=-(-ex*c+ey*n)*K; /* 外向き、長さは辺の長さ */
   const l=hypot(nx,ny)||1e-6,ux=this.vx-this.w*ry-gx,uy=this.vy+this.w*rx-gy,un=(ux*nx+uy*ny)/l,f=-CP*l*un*abs(un)*(un>0?1:.45)*1.6,qx=f*nx/l-ux*l*.0022,qy=f*ny/l-uy*l*.0022;fx+=qx;fy+=qy;tq+=rx*qy-ry*qx}
  tq-=WEI*2.1*(.4+s.P/600)*this.arm*sin(this.a-this.rest)*.6;
  this.vx+=fx/this.m*DT;this.vy+=fy/this.m*DT;this.w+=tq/this.I*DT;this.w*=1-1.1*DT;this.w=max(-9,min(9,this.w));
  this.x+=this.vx*DT;this.y+=this.vy*DT;this.a+=this.w*DT;
  this.air=max(0,this.air-DT*(.008+.27*s.P/s.A));
  if(this.y>this.top){if(this.y>this.mark+12){this.mark=this.y;this.up=this.t}this.top=this.y}
  this.touch();
  if((this.pt=(this.pt||0)+DT)>.12){this.pt=0;this.path.push([this.x,this.y])}
  if(!this.dead&&this.top>=GOAL)this.end('moon');
  if(!this.dead&&this.t>2&&(this.y<this.top-90||this.y<START-10&&this.vy<0||this.t-this.up>7))this.end('air')}
 /* ギリギリ：とがった所が、体のすぐそばを通りすぎたら、息が1回もどる */
 graze(id,g){const n=this.near.get(id);if(n==='done')return;if(g<NEAR)this.near.set(id,this.t);else if(n!==undefined&&this.t-n>.12){this.near.set(id,'done');this.saved++;const up=this.breath<BREATH;if(up)this.breath++;this.ev.push({k:'near',up})}}
 touch(){for(const[id,n]of this.near)if(n!=='done'&&this.t-n>.5)this.graze(id,1e9);const near=sky(this.x,this.y,this.s.size+90,this.t);for(const o of near)for(const q of o.p){if(hypot(q.x-this.x,q.y-this.y)>this.s.size+q.r+10)continue;
   /* 丸のまん中を風船の向きに直して、いちばん近い辺をさがす */
   const K=this.k,c=cos(this.a)/K,n=sin(this.a)/K,dx=q.x-this.x,dy=q.y-this.y,lx=dx*c+dy*n,ly=-dx*n+dy*c,P=this.s.pts;let bd=1e9,bx=0,by=0,inn=false;
   for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[j],b=P[i],ex=b[0]-a[0],ey=b[1]-a[1],u=max(0,min(1,((lx-a[0])*ex+(ly-a[1])*ey)/(ex*ex+ey*ey||1))),X=a[0]+ex*u,Y=a[1]+ey*u,d=hypot(lx-X,ly-Y);if(d<bd){bd=d;bx=X;by=Y}if((a[1]>ly)!==(b[1]>ly)&&lx<(b[0]-a[0])*(ly-a[1])/(b[1]-a[1])+a[0])inn=!inn}
   const pen=inn?q.r+bd*K:q.r-bd*K;if(q.pop&&o.id)this.graze(o.id,-pen);if(pen<=0)continue;const[X,Y]=this.point([bx,by]);
   if(q.pop){this.at=[X,Y];this.end(q.pop);return}
   let nx=X-q.x,ny=Y-q.y;const l=hypot(nx,ny)||1;nx/=l;ny/=l;if(inn){nx=-nx;ny=-ny}
   if(o.k==='cloud'){this.vx+=(this.x<o.x?-1:1)*420*DT} /* 雲は、つるっとすべる */
   this.x+=nx*pen*.5;this.y+=ny*pen*.5;const rx=X-this.x,ry=Y-this.y,vn=(this.vx-this.w*ry)*nx+(this.vy+this.w*rx)*ny;
   if(vn<0){const rn=rx*ny-ry*nx,j=-1.45*vn/(1/this.m+rn*rn/this.I);this.vx+=j*nx/this.m;this.vy+=j*ny/this.m;this.w+=rn*j/this.I;if(vn<-45&&this.t-this.hit>.25){this.hit=this.t;this.air=max(0,this.air-(o.k==='cloud'?.004:.025));this.ev.push({k:'bump',o:o.k,x:X,y:Y,v:-vn})}}}}
 end(w){this.dead=w;this.ev.push({k:'end',w})}}
/* じゃまがなにもなければ、この形で何mまで上がれるか */
function limit(s){const f=new Flight(s,0);f.touch=()=>{};while(!f.dead)f.step();return f.dead==='moon'?1000:f.m10}
const api={build,limit,sky,Flight,WHEEL,SMALL,GOAL,START,CELL,DT,BREATH,hash};if(typeof module!=='undefined')module.exports=api;else root.FUSEN=api;
})(typeof window!=='undefined'?window:globalThis);
