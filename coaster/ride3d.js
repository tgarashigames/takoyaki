/* つぎたしコースターの3D乗車映像。走った記録（REC・FULL）を、番組のようにカメラを切り替えて見せる。
   先頭席（pov）、うしろから追う（chase）、乗客の顔（face）、横からのドリー（side）、最期（crash）。
   絵はすべて図形で、毎回おなじ時刻ならおなじ絵になる。長さの単位は K（画面の大きさで決まる倍率）。 */
window.TGRide=D=>{
const INK='#2a1630',PAP='#fff8ec',RED='#ef3b2d',YEL='#ffd23f',BLU='#2e7de0',GRN='#3fb35a',PNK='#ff6fa8',FONT=D.FONT,PL=window.TGPlaces,RI=window.TGRiders,RD=D.RD,CALM=D.CALM,PI=Math.PI,PI2=PI*2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u,0,1);return u*u*(3-2*u)},hh=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
let X=null,w=720,h=1280,cx=360,cy=640,U=1,K=1,M=10,F=640,V=null,t=0,NEAR=4,S=null;   // S＝この映像の下ごしらえ

/* ---------- 線路の下ごしらえ ---------- */
/* 3Dでは線路を左右にもうねらせる（ゲームでは真横から見るので、左右の動きは見えない）。始まりはまっすぐ */
const curve=x=>{const u=x/K,r=ss(u/1500);return r*(250*Math.sin(u/690)+66*Math.sin(u/247+1.3))*K};
const slope=x=>(curve(x+20*K)-curve(x-20*K))/(40*K);
const bankAt=(x,ca)=>CALM?0:cl((slope(x+60*K)-slope(x-60*K))*2.6,-.5,.5)*Math.max(0,ca);
/* 宙返りのレールが重ならないように、1回転ごとに横へずらす量 */
function loopZ(A){const n=A.length,z=new Float32Array(n),LW=44*K;let th=0,pa=null;
 for(let i=1;i<n;i++){const dx=A[i].x-A[i-1].x,dh=A[i].h-A[i-1].h;if(dx*dx+dh*dh<1e-6){z[i]=z[i-1];continue}
  const a=Math.atan2(dh,dx);if(pa!=null){let d=a-pa;while(d>PI)d-=PI2;while(d<-PI)d+=PI2;th+=d}pa=a;
  const k=Math.abs(th)/PI2,n0=Math.floor(k),u=cl((k-n0-.2)/.6,0,1);z[i]=-LW*(n0+u*u*(3-2*u))}
 return z}
function prep(){
 K=D.K;M=D.M;NEAR=4*K;const A=D.FULL,n=A.length,s={A,n,z:loopZ(A),al:new Float32Array(n),ca:new Float32Array(n),sa:new Float32Array(n),ti:new Float32Array(n).fill(1e9),bx:0,map:null,ix:0,it:-9};
 for(let i=0;i<n;i++){s.z[i]+=curve(A[i].x);if(i)s.al[i]=s.al[i-1]+Math.hypot(A[i].x-A[i-1].x,A[i].h-A[i-1].h);
  const p=A[Math.max(0,i-3)],q=A[Math.min(n-1,i+3)],d=Math.hypot(q.x-p.x,q.h-p.h)||1;s.ca[i]=(q.x-p.x)/d;s.sa[i]=(q.h-p.h)/d}
 /* 横の位置から、線路のずれを引く表 */
 {let mn=1e9,mx=-1e9;for(const p of A){mn=Math.min(mn,p.x);mx=Math.max(mx,p.x)}const B=12*K,m=Math.ceil((mx-mn)/B)+1,mp=new Float32Array(m).fill(NaN);for(let i=0;i<n;i++){const j=Math.floor((A[i].x-mn)/B);if(mp[j]!==mp[j])mp[j]=s.z[i]-curve(A[i].x)}
  let v=0;for(let j=0;j<m;j++){if(mp[j]===mp[j])v=mp[j];else mp[j]=v}s.bx=mn;s.B=B;s.map=mp}
 S=s;
 /* 線路の各点を、いつ通るか */
 const R=D.REC;let j=0;for(const r of R){if(r.c)break;let b=j,bd=1e18;for(let i=j;i<Math.min(n,j+60);i++){const d=(A[i].x-r.x)**2+(A[i].h-r.h)**2;if(d<bd){bd=d;b=i}}for(let i=j;i<=b;i++)if(s.ti[i]>1e8)s.ti[i]=r.t;j=b}
 /* かつらが飛んだ時刻 */
 s.wig=1e9;for(const r of R)if(r.v/M*3.6>=300){s.wig=r.t;break}
 /* 場所の境目 */
 s.gate=[];{let last=PL.at(Math.max(0,A[0].x/M)).from;for(let i=0;i<n;i++){const p=PL.at(Math.max(0,A[i].x/M));if(p.from>last){s.gate.push({i,d:p.from,p,t:s.ti[i]});last=p.from}}}
 s.ev=(D.G.ev||[]);plan();
}
const zx=x=>{const j=cl(Math.floor((x-S.bx)/S.B),0,S.map.length-1);return S.map[j]+curve(x)};
/* 記録の位置が、線路の何番目か */
function locate(s,tt){const A=S.A,near=Math.abs(tt-S.it)<.3,a=near?Math.max(0,S.ix-80):0,b=near?Math.min(S.n-1,S.ix+140):S.n-1;let bi=0,bd=1e18;
 for(let i=a;i<=b;i++){if(!near&&S.ti[i]<1e8&&Math.abs(S.ti[i]-tt)>1)continue;const d=(A[i].x-s.x)**2+(A[i].h-s.h)**2;if(d<bd){bd=d;bi=i}}
 S.ix=bi;S.it=tt;const i=Math.min(bi,S.n-2),p=A[i],q=A[i+1],L=S.al[i+1]-S.al[i]||1,u=cl(((s.x-p.x)*(q.x-p.x)+(s.h-p.h)*(q.h-p.h))/(L*L),-1,1);return S.al[i]+u*L}
function trk(a){const L=S.al;a=cl(a,0,L[S.n-1]);let lo=0,hi=S.n-1;while(hi-lo>1){const m=(lo+hi)>>1;if(L[m]<=a)lo=m;else hi=m}const u=(a-L[lo])/((L[hi]-L[lo])||1),p=S.A[lo],q=S.A[hi];let c=lp(S.ca[lo],S.ca[hi],u),d=lp(S.sa[lo],S.sa[hi],u);const m=Math.hypot(c,d)||1;return{x:lp(p.x,q.x,u),h:lp(p.h,q.h,u),l:lp(S.z[lo],S.z[hi],u),ca:c/m,sa:d/m}}
/* 向きを広くならしたもの（カメラ用） */
function dirs(a,r){let c=0,d=0;for(let i=-4;i<=4;i++){const q=trk(a+i/4*r);c+=q.ca;d+=q.sa}const m=Math.hypot(c,d)||1;return Math.atan2(d/m,c/m)}

/* ---------- カメラ割り ---------- */
function plan(){
 const t0=RD.t0,end=RD.hasCrash?RD.crashT:RD.t1,L=[];S.shots=L;
 if(CALM){L.push({t0,t1:1e9,k:'pov'});return}
 /* 宙返りの時間（さかさまの前後）。ひとつおきに横から見せる */
 const lo=[];for(let q=t0;q<end;q+=.05){const r=D.recAt(q);if(Math.cos(r.a)<0){const e=lo[lo.length-1];if(e&&q-e.b<1.1)e.b=q;else lo.push({a:q,b:q})}}
 const sd=lo.map(q=>({a:q.a-.75,b:q.b+.65})).filter((q,i)=>i%2===0&&q.a>t0+1.2&&q.b<end-1);
 const cyc=[['pov',3.8],['face',1.9],['pov',3.4],['side',2.2],['pov',3.6],['chase',2.6],['face',1.8]];let q=t0,ci=0;
 const add=(k,a,b)=>{const e=L[L.length-1];if(e&&(e.k===k||b-a<.8)){e.t1=b;return}L.push({t0:a,t1:b,k})};
 const tail=RD.hasCrash&&RD.crashT-t0>1.6?.6:0,stop=end-tail;
 {const b=Math.min(t0+2.4,stop);add('chase',q,b);q=b}
 while(q<stop-.01){const nx=sd.find(e=>e.b>q+.3&&e.a<q+.3);if(nx){const b=Math.min(nx.b,stop);add('loop',q,b);q=b;continue}
  const [k,d]=cyc[ci++%cyc.length],n2=sd.find(e=>e.a>q);let b=Math.min(q+d,stop,n2?n2.a:1e9);if(k==='pov'){}else if(b-q<1.2){add('pov',q,b);q=b;continue}add(k,q,b);q=b}
 if(RD.hasCrash){const k=D.ST.ck;L.push({t0:stop,t1:1e9,k:k==='kizetsu'||k==='taikutsu'?'face':'crash'})}else L[L.length-1].t1=1e9}
const shotAt=q=>{for(const s of S.shots)if(q<s.t1)return s;return S.shots[S.shots.length-1]};

/* ---------- カメラ ---------- */
/* yaw：横の向き（0で前）、pit：上向きの角度、rol：傾き */
function setCam(x,hh2,l,yaw,pit,rol,f){V={ex:x,eh:Math.max(6*K,hh2),el:l,yaw,pit,rol:rol||0,cy:Math.cos(yaw),sy:Math.sin(yaw),dx:Math.cos(pit),dh:Math.sin(pit)};F=Math.max(w,h)*f}
const to=(x,hg,l)=>{const rx=x-V.ex,rl=l-V.el,rh=hg-V.eh,a=rx*V.cy+rl*V.sy;return{f:a*V.dx+rh*V.dh,u:-a*V.dh+rh*V.dx,l:-rx*V.sy+rl*V.cy}};
const P=p=>({x:cx+F*p.l/p.f,y:cy-F*p.u/p.f,k:F/p.f});
const seg=(A,B)=>{if(A.f<NEAR&&B.f<NEAR)return null;const c=(A,B)=>{const u=(NEAR-A.f)/(B.f-A.f);return{f:NEAR,u:A.u+(B.u-A.u)*u,l:A.l+(B.l-A.l)*u}};if(A.f<NEAR)A=c(A,B);else if(B.f<NEAR)B=c(B,A);return[P(A),P(B)]};
function aim(s,sh){
 const tt=Math.min(t,RD.t1),kmh=s.v/M*3.6,sp=cl((kmh-60)/300,0,1),fast=.5-.1*sp;let k=sh.k;const age=t-sh.t0;
 if(k==='pov'||k==='face'||k==='chase'){
  const p=trk(S.a),c=s.c&&!S.on?null:p,sl=Math.atan(slope(p.x+30*K)),b=bankAt(p.x,p.ca);
  if(c){
   if(k==='pov'){const th=dirs(S.a+30*K,Math.max(70*K,s.v*.15)),e=17*K,ca=Math.cos(th),sa=Math.sin(th);setCam(p.x-sa*e+ca*8*K,p.h+ca*e+sa*8*K,p.l+b*8*K,sl,th-.15,b,fast)}
   else if(k==='face'){const th=dirs(S.a-20*K,Math.max(90*K,s.v*.22)),ca=Math.cos(th),sa=Math.sin(th),f=72*K,e=112*K,sw=.17*(Math.sin(sh.t0*9)>0?1:-1)*(1-age*.35);setCam(p.x+ca*f-sa*e,p.h+sa*f+ca*e,p.l-Math.sin(sw)*120*K,sl+PI+sw,-th-.92,-b*.6,.46)}
   else{const q=trk(S.a-215*K),th=dirs(S.a-80*K,150*K),e=(108+12*Math.sin(age*.9))*K,sw=Math.sin(age*.8+1)*.1;setCam(q.x-q.sa*e*.4,q.h+e,q.l-sw*120*K,Math.atan(slope(q.x+60*K))+sw,th*.8-.36,b*.5,fast+.04)}
   return}
  k='crash'}
 /* 横から。列車の少し先をならして追う */
 let sx=0,shh=0,n=0;for(let i=-5;i<=5;i++){const r=D.recAt(cl(tt+i*.07,RD.t0,RD.t1));sx+=r.x;shh+=r.h;n++}sx/=n;shh/=n;const lt=S.now.l;
 let DS=k==='loop'?310*K:k==='crash'?210*K:185*K,ph=(k==='crash'?.2:.42)*Math.cos(age*(k==='loop'?.8:.7)+(k==='crash'?1.5:0)),up=k==='loop'?30*K:k==='crash'?26*K:44*K;
 if(k==='loop'){let a=1e9,b=0;for(let q=sh.t0;q<sh.t1;q+=.1){const r=D.recAt(q);a=Math.min(a,r.h);b=Math.max(b,r.h)}shh=lp(shh,(a+b)/2,.7);DS=Math.max(DS,(b-a)*1.15)}
 const ex=sx-Math.sin(ph)*DS-(k==='crash'?10:36)*K,el=lt+Math.cos(ph)*DS,eh=Math.max(20*K,shh+up);setCam(ex,eh,el,-PI/2+ph,Math.atan2(shh+12*K-eh,DS),0,.5);V.side=DS}

/* ---------- 空 ---------- */
/* az：方角、el：高さの角度 → 画面 */
let SK=null;
const dirP=(az,el)=>{const d=az-SK.yaw,ce=Math.cos(el),a=ce*Math.cos(d),se=Math.sin(el),f=a*SK.dx+se*SK.dh;if(f<.08)return null;return{x:cx+F*ce*Math.sin(d)/f,y:cy-F*(-a*SK.dh+se*SK.dx)/f}};
const GI={yuen:['wheel',3.1,'tent',2.4],machi:['obasan',7.5,'danchi',3],umi:['kujira',3.6,'ship',3],yuki:['snowman',6.2,'peak',3.4],kazan:['volcano',3.4,'volcano',2.6],kumo:['castle',3,'rainbow',3.4],uchu:['saturn',3,'earth',3],anoyo:['enma',4,'torii',3.2]};
const glow=(x,y,r,col,a)=>{const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');const o=X.globalAlpha;X.globalAlpha=o*a;X.fillStyle=g;X.fillRect(x-r,y-r,r*2,r*2);X.globalAlpha=o};
function sky(Z,here){
 const R0=Math.hypot(w,h)/2+20,flip=V.dx<0;SK=flip?{yaw:V.yaw+PI,pit:PI-V.pit}:{yaw:V.yaw,pit:V.pit};SK.dx=Math.cos(SK.pit);SK.dh=Math.sin(SK.pit);
 X.save();if(flip){X.translate(cx,cy);X.rotate(PI);X.translate(-cx,-cy)}
 const hy=cl(cy+F*Math.tan(cl(SK.pit,-1.5,1.5)),cy-6*h,cy+6*h),x0=cx-R0,y0=cy-R0,W2=R0*2,z=Z.z,q=here;
 if(hy>y0){const g=X.createLinearGradient(0,hy-h*1.05,0,hy);g.addColorStop(0,Z.sky[0]);g.addColorStop(.62,Z.sky[1]);g.addColorStop(1,Z.sky[2]);X.fillStyle=g;X.fillRect(x0,y0,W2,Math.min(hy-y0+2,W2))}
 if(Z.star>0)for(let i=0;i<110;i++){const p=dirP(hh(i)*PI2,.04+hh(i+300)*1.3);if(!p)continue;X.globalAlpha=Z.star*(.35+.65*Math.abs(Math.sin(t*1.7+i)));X.fillStyle=['#fff','#ffe9b0','#bfe0ff'][i%3];const r=(i%8===0?3.4:1.8)*U;X.fillRect(p.x-r/2,p.y-r/2,r,r);if(i%8===0){X.fillRect(p.x-r*2.6,p.y-.5*U,r*5.2,U);X.fillRect(p.x-.5*U,p.y-r*2.6,U,r*5.2)}}
 X.globalAlpha=1;
 /* 宇宙：星雲と流れ星 */
 if(z.id==='uchu'){for(const [a,e,c] of [[.5,.5,'#ff5ac8'],[-.6,.62,'#4a8aff'],[2.6,.5,'#8a5aff'],[3.6,.4,'#ff6a8a']]){const p=dirP(a,e);if(p)glow(p.x,p.y,330*U,c,.34)}
  for(let j=0;j<3;j++){const n=Math.floor(t*.9+j*.33),u=(t*.9+j*.33)%1,a=-.7+hh(n*3+j)*1.4+(Math.cos(V.yaw)<0?PI:0),p=dirP(a+u*.5,.75-u*.35),p2=dirP(a+u*.5-.12,.75-u*.35+.084);if(p&&p2){X.strokeStyle='#fff';X.globalAlpha=Math.sin(u*PI);X.lineWidth=3.4*U;X.lineCap='round';X.beginPath();X.moveTo(p2.x,p2.y);X.lineTo(p.x,p.y);X.stroke()}}X.globalAlpha=1}
 /* 雪山：オーロラ */
 if(z.id==='yuki')for(let b=0;b<3;b++){const c=['#5affc8','#8ad0ff','#e08aff'][b],T=[],Bt=[];for(let i=0;i<=16;i++){const a=SK.yaw-.9+i*.1125,w1=Math.sin(a*3+t*.7+b*1.7)*.06+b*.09,p=dirP(a,.62+w1),q2=dirP(a,.34+w1);if(p&&q2){T.push(p);Bt.push(q2)}}if(T.length>3){const g=X.createLinearGradient(0,T[8]?T[8].y:0,0,Bt[8]?Bt[8].y:h);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.75,c);g.addColorStop(1,'rgba(255,255,255,0)');X.fillStyle=g;X.globalAlpha=.34;X.beginPath();T.forEach((p,i)=>i?X.lineTo(p.x,p.y):X.moveTo(p.x,p.y));Bt.reverse().forEach(p=>X.lineTo(p.x,p.y));X.fill();X.globalAlpha=1}}
 /* 太陽と光のすじ */
 {const p=Z.sunA>0&&dirP(.36,.2);if(p){X.globalAlpha=Z.sunA;const r=66*U;X.save();X.translate(p.x,p.y);X.rotate(t*.05);X.globalAlpha=Z.sunA*.1;X.fillStyle='#fff';for(let i=0;i<12;i++){X.beginPath();X.moveTo(0,0);X.arc(0,0,1500*U,i/12*PI2,i/12*PI2+.2);X.closePath();X.fill()}X.restore();X.globalAlpha=Z.sunA;glow(p.x,p.y,300*U,Z.sun[1],.75);X.fillStyle=Z.sun[0];X.beginPath();X.arc(p.x,p.y,r,0,7);X.fill();S.sun=p}else S.sun=null}
 /* 花火（遊園地） */
 if(z.id==='yuen'&&!CALM)for(let j=0;j<4;j++){const q2=t*.75+j*.25,n=Math.floor(q2)*4+j,u=q2%1,a=(Math.cos(V.yaw)<-.3?PI:V.yaw<-.8?-PI/2:0)+(hh(n)-.5)*.95,e=.36+hh(n+50)*.3,p=dirP(a,e);if(!p)continue;const c=[RED,YEL,'#7ad8ff',PNK,'#b8ff8a'][n%5],r=(1-Math.pow(1-u,3))*150*U;
  X.lineCap='round';if(u<.12)glow(p.x,p.y,170*U,c,.7);for(let i=0;i<20;i++){const b=i/20*PI2,g=u*u*46*U,r1=r*(i%2?1:.62);X.globalAlpha=cl((1-u)*1.7,0,1);X.strokeStyle=i%2?c:'#fff6d0';X.lineWidth=(i%2?5:3.4)*U*(1-u*.5);X.beginPath();X.moveTo(p.x+Math.cos(b)*r1*.72,p.y+Math.sin(b)*r1*.72+g*.6);X.lineTo(p.x+Math.cos(b)*r1,p.y+Math.sin(b)*r1+g);X.stroke()}X.globalAlpha=1}
 /* 雲 */
 if(Z.clA>0)for(let i=0;i<16;i++){const p=dirP(i/16*PI2+.12+t*.004*(1+i%3),.13+((i*53)%7)*.062);if(!p||p.x<-200*U||p.x>w+200*U)continue;const r=(30+((i*37)%5)*11)*U;X.globalAlpha=Z.clA*.96;X.fillStyle=Z.cl[1];X.beginPath();X.ellipse(p.x,p.y+r*.22,r*2.3,r*.46,0,0,7);X.fill();X.fillStyle=Z.cl[0];X.beginPath();X.arc(p.x,p.y,r,PI,0);X.arc(p.x+r*1.1,p.y+r*.16,r*.72,PI,0);X.arc(p.x-r*1.1,p.y+r*.2,r*.62,PI,0);X.closePath();X.fill()}
 X.globalAlpha=1;
 /* 地平のかすんだ光 */
 if(Math.abs(SK.pit)<1.2){
  if(z.id==='kazan'){glow(cx,hy,600*U,'#ff7a2a',.6+.12*Math.sin(t*3));if(hh(Math.floor(t*5))>.93){X.fillStyle='rgba(255,220,180,.25)';X.fillRect(x0,y0,W2,W2)}}
  /* 山なみ */
  for(const [n1,n2,amp,base,col] of [[7,17,Z.ri[0]*1.25,Z.ri[1]*.85,Z.ri[2]],[11,29,Z.ri[0]*.85,Z.ri[1]*.45,Z.ri[3]]]){X.fillStyle=col;X.beginPath();X.moveTo(x0,hy+3);for(let x=x0;x<=x0+W2+24;x+=24){const a=SK.yaw+Math.atan((x-cx)*SK.dx/F);X.lineTo(x,hy-(base+Math.abs(Math.sin(a*n1))*amp+Math.sin(a*n2+1)*amp*.25)*U)}X.lineTo(x0+W2+24,hy+3);X.closePath();X.fill()}
  /* 地平に立つ、その場所の主役。場所に入るとせり上がる */
  const gi=GI[z.id],tin=S.gateT(q.from),rise=q.from===0?1:ss((t-tin+.2)/1.3),pr=cl((V.ex/M-q.from)/Math.max(200,q.next-q.from),0,1);
  if(gi&&rise>0)for(const [k,sc,a,g] of [[gi[0],gi[1],-.27,1],[gi[2],gi[3],PI+.3,.9],[gi[2],gi[3]*.9,-PI/2-.42,.9]]){const p=dirP(a,0);if(p&&p.x>-w*.6&&p.x<w*1.6){const u=U*sc*g*(.86+.3*pr),H2=PL.SP[k].h*u;X.save();X.beginPath();X.rect(x0,y0,W2,Math.max(0,hy+4-y0));X.clip();PL.put(X,k,p.x,p.y+(1-rise)*H2+6*U,u,t,cl(Math.ceil(u),2,5),0);X.restore()}}
  }
 if(z.id==='umi')for(let i=0;i<5;i++){const p=dirP((i-2)*.22+Math.sin(t*.3+i)*.12+(Math.cos(V.yaw)<0?PI:0),.3+i*.05);if(p){const f=Math.sin(t*9+i)*7*U,r=17*U;X.strokeStyle='#fff';X.lineWidth=4*U;X.lineCap='round';X.beginPath();X.moveTo(p.x-r,p.y-f);X.quadraticCurveTo(p.x-r*.4,p.y-4*U,p.x,p.y);X.quadraticCurveTo(p.x+r*.4,p.y-4*U,p.x+r,p.y-f);X.stroke()}}
 /* 地面 */
 if(hy<y0+W2){const y=Math.max(hy,y0),g=X.createLinearGradient(0,hy,0,hy+h*.75);g.addColorStop(0,D.mix(z.gr[0],Z.sky[2],.5));g.addColorStop(.1,z.gr[0]);g.addColorStop(1,z.gr[1]);X.fillStyle=g;X.fillRect(x0,y,W2,y0+W2-y);
  if(Math.abs(SK.pit)<1.1){const g2=X.createLinearGradient(0,hy-46*U,0,hy+60*U);g2.addColorStop(0,'rgba(255,255,255,0)');g2.addColorStop(.42,z.haze);g2.addColorStop(1,'rgba(255,255,255,0)');X.fillStyle=g2;X.fillRect(x0,hy-46*U,W2,106*U)
   if(z.id==='umi'&&S.sun){for(let i=0;i<16;i++){const y2=hy+(8+i*i*1.9)*U,ww=(20+i*9)*U*(.6+.4*Math.sin(t*4+i*2));X.fillStyle='rgba(255,246,190,.55)';X.beginPath();X.ellipse(S.sun.x+Math.sin(i*3+t*2)*8*U,y2,ww,(1.6+i*.35)*U,0,0,7);X.fill()}}}}
 X.restore()}

/* 地面の模様。(x,l)＝場所、r＝半径 */
function ground(xa,xb){const SP=96*K;
 for(let n=Math.floor(xa/SP);n*SP<xb;n++)for(let j=-6;j<=6;j++){const r=hh(n*13.1+j*7.7);if(r<.34)continue;const x=(n+hh(n*3.3+j))*SP;if(x<S.bx-600*K)continue;const l=(j+hh(n*1.7+j*2.9)-.5)*150*K+curve(x),c=to(x,0,l);if(c.f<NEAR*3||c.f>2900*K)continue;
  const p=P(c),k=p.k*K;if(p.x<-w*.4||p.x>w*1.4)continue;const id=PL.at(Math.max(0,x/M)).z.id,sq=cl(Math.abs(V.eh)/c.f,.04,1);X.globalAlpha=cl(1.5-c.f/(1900*K),0,1);const E=(ox,oy,a,b,col)=>{X.fillStyle=col;X.beginPath();X.ellipse(p.x+ox*k,p.y+oy*k*sq,Math.max(.5,a*k),Math.max(.4,b*k*sq),0,0,7);X.fill()},rr=20+r*40;
  if(id==='yuen')E(0,0,rr*1.3,rr,n%2?'rgba(120,150,50,.35)':'rgba(255,220,120,.3)');
  else if(id==='machi'){if(r>.72){E(0,0,13,13,'#4a4458');E(0,0,9.5,9.5,'#8a8298')}else E(0,0,rr*1.5,rr*.6,'rgba(70,60,90,.18)')}
  else if(id==='umi'){const u=(t*.4+r*5)%1;X.globalAlpha*=Math.sin(u*PI);E(0,0,rr*1.2,5,'rgba(255,255,255,.75)');E(rr*.5,14,rr*.7,3.4,'rgba(190,235,255,.7)')}
  else if(id==='yuki'){E(0,0,rr*1.5,rr*.7,'rgba(150,175,225,.36)');E(-6,-8,rr*1.2,rr*.5,'rgba(255,255,255,.95)');if(r>.8&&Math.sin(t*6+r*40)>.5)E(0,-8,3,9,'#fff')}
  else if(id==='kazan'){const g=.75+.25*Math.sin(t*3+r*20);E(0,0,rr*1.2,rr*.75,'#2e1428');E(0,0,rr*g,rr*.55*g,'#ff6a1a');E(-3,0,rr*.6*g,rr*.3*g,'#ffd23f')}
  else if(id==='kumo'){E(0,8,rr*1.9,rr,'rgba(140,180,235,.55)');E(-4,-6,rr*1.7,rr*.85,'#fff')}
  else if(id==='uchu'){E(0,0,rr*1.1,rr*.75,'#e4e0f6');E(3,3,rr*.85,rr*.55,'#6e6890')}
  else{E(0,0,rr*2,rr*.8,'rgba(220,160,240,.2)');if(r>.75)E(0,0,rr*.5,rr*.3,'rgba(255,120,190,.35)')}}
 X.globalAlpha=1;
 /* 街の道路 */
 const RS=60*K;for(const sd of [-1,1])for(let n=Math.floor(xa/RS);n*RS<xb;n++){const x=n*RS;if(PL.at(Math.max(0,x/M)).z.id!=='machi')continue;const q=(l1,l2,x1,x2,col)=>{const a=[to(x1,0,l1*K*sd+curve(x1)),to(x1,0,l2*K*sd+curve(x1)),to(x2,0,l2*K*sd+curve(x2)),to(x2,0,l1*K*sd+curve(x2))];if(a.some(p=>p.f<NEAR*2))return;const b=a.map(P);X.fillStyle=col;X.beginPath();b.forEach((p,i)=>i?X.lineTo(p.x,p.y):X.moveTo(p.x,p.y));X.fill()};
  q(150,214,x,x+RS+2*K,'#5a5468');q(150,153,x,x+RS+2*K,'#e8e0e8');q(211,214,x,x+RS+2*K,'#e8e0e8');q(180.5,183.5,x,x+RS*.5,'#ffd23f')}}

/* ---------- 線路 ---------- */
const RC={yuen:YEL,machi:'#6ab0ff',umi:'#ffffff',yuki:'#8ae0ff',kazan:'#ffa23a',kumo:'#ff9ac8',uchu:'#9a8aff',anoyo:'#e0a0ff'};
function rib(A,B,wd,col){const r=seg(A,B);if(!r)return;const [a,b]=r,dx=b.x-a.x,dy=b.y-a.y,m=Math.hypot(dx,dy);const wa=Math.max(.7,wd*K*a.k)/2,wb=Math.max(.7,wd*K*b.k)/2;
 if(m<.01)return;const e=.4/m,nx=-dy/m,ny=dx/m;X.fillStyle=col;X.beginPath();X.moveTo(a.x-dx*e+nx*wa,a.y-dy*e+ny*wa);X.lineTo(b.x+dx*e+nx*wb,b.y+dy*e+ny*wb);X.lineTo(b.x+dx*e-nx*wb,b.y+dy*e-ny*wb);X.lineTo(a.x-dx*e-nx*wa,a.y-dy*e-ny*wa);X.fill();if(col!==INK&&wb>1.6&&wb<200){X.beginPath();X.arc(b.x,b.y,wb,0,7);X.fill()}}
/* 線路の点 i から、横 L・上 H の場所 */
const at3=(i,L,H,b)=>{const p=S.A[i],n=H-L*Math.sin(b);return to(p.x-S.sa[i]*n*K,p.h+S.ca[i]*n*K,S.z[i]+L*Math.cos(b)*K)};
const bk=i=>bankAt(S.A[i].x,S.ca[i]);
function rails(DL,i0){
 const lo=Math.max(1,i0-(V.side||Math.cos(V.yaw)<0?260:14)),hi=Math.min(S.n-1,i0+(Math.cos(V.yaw)<-.3?16:V.side?330:560));let st=1;
 for(let i=lo;i<=hi;i+=st){const c=to(S.A[i].x,S.A[i].h,S.z[i]);const d=Math.abs(i-i0);st=d>300?4:d>120?2:1;const j=Math.min(hi,i+st);if(j===i)break;const c2=to(S.A[j].x,S.A[j].h,S.z[j]);if(c.f<-30*K&&c2.f<-30*K)continue;if(c.f>5200*K)continue;
  const tp=Math.floor(i/3)!==Math.floor(j/3),sup=Math.floor(i/18)!==Math.floor(j/18),blb=Math.floor(i/5)!==Math.floor(j/5);
  DL.push({f:Math.max(c.f,c2.f)+ (V.side?0:0),fn:()=>{const b1=bk(i),b2=bk(j),far=c.f>1500*K,id=PL.at(Math.max(0,S.A[j].x/M)).z.id,ac=RC[id];
   if(sup&&S.ca[j]>.25)support(j,c2.f,ac);
   /* まん中の太い管と、ささえ */
   if(!far){rib(at3(i,0,-8,b1),at3(j,0,-8,b2),7,INK);rib(at3(i,0,-8,b1),at3(j,0,-8,b2),4.6,ac)}
   if(tp&&!far){for(const s of [-1,1])rib(at3(j,0,-7,b2),at3(j,s*7,-1,b2),3.4,INK);rib(at3(j,-10,-2.4,b2),at3(j,10,-2.4,b2),4.2,INK);rib(at3(j,-9.4,-2.2,b2),at3(j,9.4,-2.2,b2),2,'#fff3df')}
   for(const s of [-7,7]){const A=at3(i,s,0,b1),B=at3(j,s,0,b2);rib(A,B,far?5.4:4.8,INK);rib(A,B,3.1,RED);if(!far){rib(at3(i,s-.6,.7,b1),at3(j,s-.6,.7,b2),.8,'#ffb09a')}}
   /* 走る電飾 */
   if(blb){const on=((Math.floor(j/5)-Math.floor(t*14))%4+4)%4===0;for(const s of [-11.5,11.5]){const q=at3(j,s,-1,b2);if(q.f<NEAR*2)continue;const p=P(q),r=1.35*K*p.k;if(r<.5||q.f<40*K)continue;if(on){X.globalAlpha=.35;X.fillStyle=ac;X.beginPath();X.arc(p.x,p.y,r*2.8,0,7);X.fill();X.globalAlpha=1}X.fillStyle=INK;X.beginPath();X.arc(p.x,p.y,r*1.35,0,7);X.fill();X.fillStyle=on?'#fffbe0':ac;X.beginPath();X.arc(p.x,p.y,r,0,7);X.fill()}}}})}}
function support(j,f,ac){const p=S.A[j],z=S.z[j];if(p.h<14*K)return;const top=p.h-9*K,wd=(12+top/K*.1)*K,nb=cl(Math.round(top/(80*K)),1,5);X.globalAlpha=cl(1.5-f/(2600*K),.12,1);
 for(const s of [-1,1]){const A=to(p.x,top,z+s*5*K),B=to(p.x,0,z+s*wd);rib(A,B,6,INK);rib(A,B,3.6,'#fff3df')}
 if(f<1300*K)for(let i=0;i<nb;i++){const u1=(i+.1)/nb,u2=(i+.95)/nb,y1=top*(1-u1),y2=top*(1-u2),w1=lp(5*K,wd,u1),w2=lp(5*K,wd,u2);for(const s of [-1,1]){const A=to(p.x,y1,z+s*w1),B=to(p.x,y2,z-s*w2);rib(A,B,3.2,INK);rib(A,B,1.7,ac)}}X.globalAlpha=1}

/* ---------- 線路をまたぐ門 ---------- */
const arc=(a0,a1,r,c0,n)=>{const o=[];for(let i=0;i<=n;i++){const a=lp(a0,a1,i/n);o.push([Math.cos(a)*r,c0+Math.sin(a)*r])}return o};
function gates(DL,i0){
 const back=V.side||Math.cos(V.yaw)<0,lo=Math.max(4,i0-(back?240:4)),hi=Math.min(S.n-4,i0+(Math.cos(V.yaw)<-.3?6:V.side?300:430));
 for(let g=Math.floor(lo/230);g<=hi/230;g++){if(hh(g*3.7)<.16)continue;for(let j=0;j<7;j++){const i=g*230+46+j*13;if(i<lo||i>hi)continue;if(S.gate.some(q=>Math.abs(q.i-i)<20))continue;const c=at3(i,0,20,0);if(c.f<NEAR*4||c.f>3000*K)continue;DL.push({f:c.f,fn:()=>ring(i,j,c.f)})}}
 for(const q of S.gate){if(q.i<lo||q.i>hi)continue;const c=at3(q.i,0,20,0);if(c.f>NEAR*4&&c.f<3800*K)DL.push({f:c.f,fn:()=>board(q,c.f)})}}
function ring(i,j,f){const id=PL.at(Math.max(0,S.A[i].x/M)).z.id,b=bk(i),k=P(at3(i,0,20,0)).k*K;X.lineCap='round';X.lineJoin='round';
 const pr=a=>{const o=[];for(const [l,u] of a){const q=at3(i,l,u,b);if(q.f<NEAR)return null;o.push(P(q))}return o};
 const line=(a,wd,col,ink)=>{const p=pr(a);if(!p)return;X.beginPath();p.forEach((q,n)=>n?X.lineTo(q.x,q.y):X.moveTo(q.x,q.y));if(ink){X.strokeStyle=INK;X.lineWidth=(wd+3)*k;X.stroke()}X.strokeStyle=col;X.lineWidth=Math.max(.6,wd*k);X.stroke()};
 const poly=(a,col,ink)=>{const p=pr(a);if(!p)return;X.beginPath();p.forEach((q,n)=>n?X.lineTo(q.x,q.y):X.moveTo(q.x,q.y));X.closePath();X.fillStyle=col;X.fill();if(ink!==0){X.strokeStyle=INK;X.lineWidth=Math.max(.5,(ink||1.6)*k);X.stroke()}};
 const dot=(l,u,r,col,gl)=>{const p=pr([[l,u]]);if(!p)return;if(gl){const o=X.globalAlpha;X.globalAlpha=o*.35;X.fillStyle=gl;X.beginPath();X.arc(p[0].x,p[0].y,r*2.4*k,0,7);X.fill();X.globalAlpha=o}X.fillStyle=col;X.beginPath();X.arc(p[0].x,p[0].y,Math.max(.5,r*k),0,7);X.fill()};
 X.globalAlpha=cl(1.6-f/(2000*K),0,1);const CO=[RED,YEL,'#4ab0ff',GRN,PNK][j%5];
 if(id==='yuen'){const a=[[-44,-8],...arc(PI,0,44,26,14),[44,-8]];line(a,5.5,CO,1);for(let n=0;n<=12;n++){const g=PI-n/12*PI,on=(n+Math.floor(t*12)+j)%3===0;dot(Math.cos(g)*44,26+Math.sin(g)*44,on?3:2.2,on?'#fff':'#ffe58a',on?YEL:null)}}
 else if(id==='machi'){if(j%3===0){for(const s of [-1,1])line([[s*56,-60],[s*56,72]],4,'#8a8298',1);line([[-56,66],[56,66]],3.4,'#8a8298',1);poly([[-40,58],[40,58],[40,82],[-40,82]],['#ff6a5a','#2e9ae0','#3fb35a'][j%3]);poly([[-37,61],[37,61],[37,79],[-37,79]],'#fff8e0',1);const p=pr([[0,70]]);if(p&&k>.25){X.fillStyle=RED;X.font=`${13*k}px ${FONT}`;X.textAlign='center';X.textBaseline='middle';X.fillText($L`商店街`,p[0].x,p[0].y,66*k)}}
  else{line([[-56,60],[-28,54],[0,52],[28,54],[56,60]],1.4,'#fff');for(let n=0;n<4;n++){const l=-34+n*22,sw=Math.sin(t*7+n+j)*4,c=[PNK,'#fff','#7ac0ff',YEL][(n+j)%4];poly([[l-8,54],[l+8,54],[l+8+sw*.5,46],[l+5+sw*.6,45],[l+6+sw,30],[l-6+sw,30],[l-5+sw*.6,45],[l-8+sw*.5,46]],c,1.3)}}}
 else if(id==='umi'){const wb=arc(0,PI2,50,24,30).map(([l,u],n)=>{const r=1+.05*Math.sin(n*1.3+t*9+j);return[l*r,(u-24)*r+24]});line(wb,12,'#3a9ae8',1);line(wb.map(([l,u])=>[l*.96,(u-24)*.96+24]),4,'#a8e4ff');for(let n=0;n<14;n++){const g=n/14*PI2+t*1.6;dot(Math.cos(g)*(55+3*Math.sin(n*5+t*8)),24+Math.sin(g)*(55+3*Math.sin(n*5+t*8)),3.6,'#fff')}}
 else if(id==='yuki'){const a=[[-46,-10],...arc(PI,0,46,24,12),[46,-10]];line(a,9,'#9ad8ff',1);line(a.map(([l,u])=>[l*.95,u+2]),2.6,'#fff');for(let n=1;n<8;n++){const g=PI-n/8*PI,l=Math.cos(g)*42,u=24+Math.sin(g)*42,q=9+((n*7+j*3)%4)*4;poly([[l-3.4,u],[l+3.4,u],[l,u-q]],'#dff4ff',1.1)}}
 else if(id==='kazan'){const c=arc(0,PI2,46,24,26);const fl=[];for(let n=0;n<26;n++){const g=n/26*PI2,r=n%2?50:62+8*Math.sin(t*19+n*2+j);fl.push([Math.cos(g+.04*Math.sin(t*9+n))*r,24+Math.sin(g)*r])}const p=pr([[0,24]]);if(p)glow(p[0].x,p[0].y,105*k,'#ff7a1a',.55);const q=pr(fl),q2=pr(c.slice().reverse());if(q&&q2){X.beginPath();q.forEach((a,n)=>n?X.lineTo(a.x,a.y):X.moveTo(a.x,a.y));X.closePath();q2.forEach((a,n)=>n?X.lineTo(a.x,a.y):X.moveTo(a.x,a.y));X.closePath();X.fillStyle='#ff5a1a';X.fill();X.strokeStyle=INK;X.lineWidth=1.6*k;X.stroke()}line(c,4.4,'#ffd23f')}
 else if(id==='kumo'){[RED,'#ff9a3c',YEL,GRN,BLU,'#9a6ae8'].forEach((c,n)=>line(arc(PI,0,62-n*4.2,2,18),4.8,c,n===0));for(const s of [-1,1])for(const [l,u,r] of [[52,0,13],[40,-3,10],[63,-4,10]])dot(s*l,u,r,'#fff')}
 else if(id==='uchu'){const c=['#5af0ff','#ff6af0','#b8ff5a','#ffd84a'][j%4],a=[];for(let n=0;n<=6;n++){const g=n/6*PI2+t*.7*(j%2?1:-1);a.push([Math.cos(g)*50,24+Math.sin(g)*50])}const o=X.globalAlpha;X.globalAlpha=o*.2;line(a,17,c);X.globalAlpha=o*.4;line(a,9,c);X.globalAlpha=o;line(a,3.4,'#fff')}
 else{const c='#e8402e';for(const s of [-1,1]){line([[s*42,-30],[s*40,58]],8,c,1);line([[s*42,-30],[s*42,-20]],8.5,INK)}line([[-50,48],[50,48]],5,c,1);line([[-58,68],[-30,63],[0,62],[30,63],[58,68]],7,c,1);line([[-60,73],[-30,68],[0,67],[30,68],[60,73]],3.6,INK);for(const s of [-1,1])dot(s*40,38,3.4,'#ffe58a','#ffb84a')}
 X.globalAlpha=1}
/* 場所の境目の大きな看板 */
function board(q,f){const i=q.i,b=0,c=at3(i,0,0,0),B=(l,u)=>at3(i,l,u,b),k=P(at3(i,0,40,0)).k*K,ac=RC[q.p.z.id];X.globalAlpha=cl(1.7-f/(2600*K),0,1);
 for(const s of [-1,1]){rib(B(s*74,-120),B(s*74,120),14,INK);rib(B(s*74,-120),B(s*74,120),10,'#fff3df');for(let n=0;n<9;n++){rib(B(s*74,-110+n*26),B(s*74,-98+n*26),10,RED)}}
 const p=[B(-88,82),B(88,82),B(88,128),B(-88,128)];if(p.every(a=>a.f>NEAR)){const s=p.map(P);X.beginPath();s.forEach((a,n)=>n?X.lineTo(a.x,a.y):X.moveTo(a.x,a.y));X.closePath();X.fillStyle=INK;X.fill();X.strokeStyle=INK;X.lineWidth=10*k;X.lineJoin='round';X.stroke();X.strokeStyle=ac;X.lineWidth=5*k;X.stroke();
  const m=P(B(0,105)),a=Math.atan2(s[1].y-s[0].y,s[1].x-s[0].x),fl=Math.cos(V.yaw)<0;{X.save();X.translate(m.x,m.y);X.rotate(a);X.textAlign='center';X.textBaseline='middle';X.fillStyle='#fff';X.font=`${26*k}px ${FONT}`;X.fillText(fl?$L`またのお越しを`:PL.nameAt(q.d),0,-3*k,164*k);X.fillStyle=ac;X.font=`${9*k}px ${FONT}`;X.fillText(fl?$L`お待ちしておりません`:q.p.i===0?$L`おかえりなさい`:$L`この先、当園は責任を負いません`,0,16*k,164*k);X.restore()}
  for(let n=0;n<=14;n++){const on=(n+Math.floor(t*12))%3===0;for(const u of [79,131]){const a2=P(B(-88+n*176/14,u));X.fillStyle=on?'#fff':ac;X.beginPath();X.arc(a2.x,a2.y,(on?4:3)*k,0,7);X.fill()}}}X.globalAlpha=1}

/* ---------- 線路を飛びこえるもの。列車が着く少し前に、頭の上を横切る ---------- */
const JP={yuen:['mgrhorse',2.2],machi:['wallcat',2.6],umi:['kujira',1.7],yuki:['penguin',2.6],kazan:['bigchili',1.9],kumo:['sheep',2.6],uchu:['rocket',2],anoyo:['ghost',2.4]};
function jumps(DL,i0){for(let g=Math.floor(Math.max(0,i0-60)/230);g<=(i0+300)/230;g++){const i=g*230+178;if(i>=S.n||i<10||S.ti[i]>1e8)continue;const u=(t-S.ti[i]+1.25)/1.7;if(u<0||u>1)continue;const id=PL.at(Math.max(0,S.A[i].x/M)).z.id;const [k,sc]=JP[id],sd=g%2?1:-1,l=S.z[i]+sd*lp(-330,330,u)*K,hg=S.A[i].h+(70+Math.sin(u*PI)*130)*K-40*K,c=to(S.A[i].x,hg,l);if(c.f<NEAR*8||c.f>2600*K)continue;
  DL.push({f:c.f,fn:()=>{const p=P(c),r=Math.cos(u*PI)*-.9*sd,q=sd*Math.cos(V.yaw)<0?-1:1;for(let n=0;n<8;n++){const v=u-n*.028;if(v<0)continue;const c2=to(S.A[i].x,S.A[i].h+(30+Math.sin(v*PI)*130)*K,S.z[i]+sd*lp(-330,330,v)*K);if(c2.f<NEAR*4)continue;const p2=P(c2);X.globalAlpha=.5*(1-n/8);X.fillStyle={umi:'#d8f4ff',kazan:'#ffb03a',uchu:'#ffd84a',anoyo:'#e8b8ff'}[id]||'#fff';X.beginPath();X.arc(p2.x,p2.y,(14-n)*K*p2.k,0,7);X.fill()}X.globalAlpha=1;
   X.save();X.translate(p.x,p.y);X.scale(q,1);X.rotate(id==='uchu'?PI/2:r*q);PL.put(X,k,0,PL.SP[k].h*.4*sc*K*p.k,sc*K*p.k,t,3,0);X.restore()}})}}

/* ---------- 列車 ---------- */
const CS=46;   // 車両の間
const COL=[[RED,'#a81c26','#ff8a72'],[YEL,'#d08a1a','#fff0a0'],[BLU,'#1c4a9c','#8ac0ff']];
function carsPos(s){const o=[];if(s.c&&!S.on){const lag=CS*K/Math.max(S.cv,220*K);for(let i=0;i<3;i++){const r=D.recAt(t-lag*i);o.push({x:r.x,h:r.h,l:S.now.l,ca:Math.cos(r.a),sa:-Math.sin(r.a),sc:r.sc||1})}}else for(let i=0;i<3;i++)o.push({...trk(S.a-i*CS*K),sc:1});return o}
const moodAt=(s,i)=>{const k=D.ST.ck;if(s.c)return k==='kumo'?3:k==='kizetsu'?4:k==='taikutsu'?5:i===0?1:2;return s.ten>78?(i===0?1:2):s.ten<25?5:s.v/M*3.6>190?1:0};
function wigAt(){const s=D.recAt(Math.min(t,RD.t1)),k=s.v/M*3.6;return t>=S.wig?2:cl((k-190)/110,0,1)}
function train(DL,s){const ps=carsPos(s),wind=cl((s.v/M*3.6-70)/260,0,1);
 for(let i=2;i>=0;i--){const q=ps[i],b=s.c?0:bankAt(q.x,q.ca),o={mood:moodAt(s,i),t,wind:s.c&&!S.on?.9:wind,wig:wigAt(),spin:Math.max(2,s.v/(40*K))};
  /* 車両の中の座標（a＝前、L＝横、H＝上）→ 世界 */
  const at=(a,L,H)=>{const n=(H-L*Math.sin(b))*q.sc*K,f=a*q.sc*K,d=Math.atan(slope(q.x));return to(q.x+q.ca*f-q.sa*n,q.h+q.sa*f+q.ca*n,q.l+L*Math.cos(b)*q.sc*K+Math.sin(d)*f*q.ca)};
  const c=at(0,0,10);if(c.f<NEAR*3)continue;
  DL.push({f:c.f-14*K,fn:()=>{
   if(V.side){const p=P(at(0,0,1)),p2=P(at(10,0,1)),k=p.k*K*1.15*q.sc;X.save();X.translate(p.x,p.y);X.rotate(Math.atan2(p2.y-p.y,p2.x-p.x));X.scale(k*Math.max(.55,Math.cos(V.yaw+PI/2)),k);RI.car(X,i,o);X.restore();return}
   const face=(a,col,ink)=>{const p=a.map(v=>at(...v));if(p.some(v=>v.f<NEAR))return;const s2=p.map(P);X.beginPath();s2.forEach((v,n)=>n?X.lineTo(v.x,v.y):X.moveTo(v.x,v.y));X.closePath();X.fillStyle=col;X.fill();if(ink!==0){X.strokeStyle=INK;X.lineJoin='round';X.lineWidth=2.2*K*s2[0].k;X.stroke()}};
   const [c1,c2,c3]=o.mood===3?['#3a3030','#241c20','#5a5050']:COL[i],bk=Math.cos(V.yaw)<0,A=20,W1=14,H1=2,H2=19,fr=bk?A:-A,re=-fr,nz=i===0?8:0;
   /* 連結器 */
   if(i<2){const a=at(-A,0,5),e=at(-A-8,0,5);rib(a,e,5,INK)}
   for(const L of [-9,9])for(const a of [-12,12]){const p=at(a,L,1);if(p.f>NEAR){const p2=P(p);X.fillStyle=INK;X.beginPath();X.arc(p2.x,p2.y,4.4*K*p2.k,0,7);X.fill()}}
   face([[re,-W1,H1],[re,W1,H1],[re,W1,H2],[re,-W1,H2]],c2);for(const L of [-W1,W1])face([[-A,L,H1],[A,L,H1],[A,L,H2],[-A,L,H2]],c2);
   face([[-A,-W1,H2-1],[A,-W1,H2-1],[A,W1,H2-1],[-A,W1,H2-1]],'#5a2440',0);
   const seat=()=>face([[-13,-12,H2-2],[-13,12,H2-2],[-16,11,38],[-16,-11,38]],'#7a2f52');
   if(bk)seat();
   {const p0=at(-3,0,14),p1=at(-3,0,24);if(p0.f>NEAR&&p1.f>NEAR){const a=P(p0),e=P(p1),k=K*a.k*1.3*q.sc;X.save();X.translate(a.x,a.y);X.rotate(Math.atan2(e.x-a.x,a.y-e.y));X.scale(k,k);(bk?RI.front:RI.back)(X,i,o);X.restore()}}
   
   /* 手前の外側 */
   const sd=at(0,W1,10).l>0?-W1:W1;
   if(bk){face([[A,-W1,H1],[A,W1,H1],[A+nz*.4,W1-2,H2-3],[A+nz*.4,-W1+2,H2-3]],c1);face([[A+nz*.4,-W1+2,H2-3],[A+nz*.4,W1-2,H2-3],[A-5,W1,H2+2],[A-5,-W1,H2+2]],c3)}
   else face([[-A,-W1,H1],[-A,W1,H1],[-A,W1,H2+2],[-A,-W1,H2+2]],c1);
   const mid=at(bk?A+nz*.4:-A,0,10);if(mid.f>NEAR){const m=P(mid),m2=P(at(bk?A+nz*.4:-A,0,16)),k=K*m.k*q.sc;X.save();X.translate(m.x,m.y);X.rotate(Math.atan2(m2.x-m.x,m.y-m2.y));if(bk&&i===0){for(const x of [-8.5,8.5]){X.fillStyle='#fff6c0';X.beginPath();X.arc(x*k,-1*k,3*k,0,7);X.fill();X.strokeStyle=INK;X.lineWidth=1.5*k;X.stroke()}glow(-8.5*k,-k,14*k,'#fff3b0',.6);glow(8.5*k,-k,14*k,'#fff3b0',.6)}
    X.fillStyle=i===1&&o.mood!==3?INK:'#fff';X.font=`${7*k}px ${FONT}`;X.textAlign='center';X.textBaseline='middle';X.fillText([$L`とう`,$L`がら`,$L`し号`][i],0,0);if(!bk)for(const x of [-9.5,9.5]){X.fillStyle='#ff5a4a';X.beginPath();X.arc(x*k,-2*k,2*k,0,7);X.fill();X.strokeStyle=INK;X.lineWidth=1.2*k;X.stroke()}X.restore()}
  }})}}

/* ---------- まわりの景色 ---------- */
function scene3(X,k,x,y,u,t,r,fr){
 const lw=Math.max(.6,1.5*u);X.lineWidth=lw;X.strokeStyle=INK;X.lineJoin='round';X.lineCap='round';
 const sx=v=>x+v*u,sy=v=>y-v*u,ru=v=>Math.max(.3,v*u);
 const poly=(pts,col,st)=>{X.fillStyle=col;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(sx(p[0]),sy(p[1])):X.moveTo(sx(p[0]),sy(p[1])));X.closePath();X.fill();if(st!==0)X.stroke()};
 const rect=(x0,y0,w,h,col,st)=>{X.fillStyle=col;X.fillRect(sx(x0),sy(y0+h),w*u,h*u);if(st!==0)X.strokeRect(sx(x0),sy(y0+h),w*u,h*u)};
 const circ=(cx,cy,rr,col,st)=>{X.fillStyle=col;X.beginPath();X.arc(sx(cx),sy(cy),ru(rr),0,7);X.fill();if(st!==0)X.stroke()};
 const blob=(L,col)=>{X.beginPath();for(const b of L){X.moveTo(sx(b[0]+b[2]),sy(b[1]));X.arc(sx(b[0]),sy(b[1]),ru(b[2]),0,7)}X.lineWidth=lw*2;X.stroke();X.fillStyle=col;X.fill();X.lineWidth=lw};
 const line=(pts,col,wd)=>{X.strokeStyle=col;X.lineWidth=Math.max(.5,wd*u);X.beginPath();pts.forEach((p,i)=>i?X.lineTo(sx(p[0]),sy(p[1])):X.moveTo(sx(p[0]),sy(p[1])));X.stroke();X.strokeStyle=INK;X.lineWidth=lw};
 const shadow=wd=>{X.fillStyle='rgba(60,40,20,.22)';X.beginPath();X.ellipse(x,y,ru(wd),ru(wd*.22),0,0,7);X.fill()};
 const person=(px,col,hair,wave,bal)=>{const sw=wave?Math.sin(t*12+px)*.6:0;
  line([[px-2,0],[px-2.5,8]],'#3a3446',2.2);line([[px+2,0],[px+2.5,8]],'#3a3446',2.2);
  poly([[px-4,7],[px+4,7],[px+3.5,16],[px-3.5,16]],col);
  if(wave){line([[px+3.5,15],[px+7+sw*3,22]],col,1.8)}else line([[px+3.5,15],[px+5,9]],col,1.8);line([[px-3.5,15],[px-5,9]],col,1.8);
  circ(px,19.5,3.6,'#f2c29a');poly([[px-3.8,20],[px+3.8,20],[px+3,23.4],[px-3,23.4]],hair,0);
  if(bal){line([[px-5,9],[px-7,34]],'rgba(42,22,48,.7)',.5);circ(px-7+Math.sin(t*2+px)*.8,37,4.2,bal);circ(px-8.2+Math.sin(t*2+px)*.8,38.4,1.1,'rgba(255,255,255,.7)',0)}};
 const CL=[RED,BLU,YEL,GRN,PNK,'#8a5ad8','#ff9a3c'],HR=['#3a2a2a','#8a4b2a','#222','#c9762e','#5a3b6b'];
 switch(k){
 case 'tree':{shadow(24);const s2=Math.sin(t*1.1+r*20)*1.4,gc=['#4f9a48','#5aa84d','#3f8a44'][Math.floor(r*3)];
  poly([[-6,0],[6,0],[3.5,48],[-3.5,48]],'#8a5a32');line([[0,36],[-9,50]],'#8a5a32',3);
  blob([[-21+s2,60,21],[21+s2,62,20],[s2,84,27],[-12+s2,96,15],[13+s2,93,16]],gc);
  X.save();X.globalAlpha*=.55;circ(-8+s2,92,9,'#a6dd82',0);circ(14+s2,70,7,'#a6dd82',0);circ(-18+s2,64,6,'#a6dd82',0);X.restore();
  if(r>.62)for(const [a,b] of [[-14,70],[10,84],[20,60],[-2,100],[4,66]])circ(a+s2,b,2.6,'#ef5b4b');break}
 case 'pine':{shadow(18);rect(-3.5,0,7,20,'#7a4a2a');const gc=r<.5?'#2f7d4a':'#3a8a52';
  poly([[-28,16],[28,16],[0,64]],gc);poly([[-22,48],[22,48],[0,94]],gc);poly([[-15,80],[15,80],[0,124]],gc);
  X.save();X.globalAlpha*=.35;poly([[2,20],[24,20],[2,60]],'#9fdc9a',0);poly([[2,52],[18,52],[2,88]],'#9fdc9a',0);X.restore();break}
 case 'bush':{shadow(18);blob([[-12,7,8],[0,10,10],[12,7,8]],r<.5?'#4f9a48':'#5c9e3e');for(let i=0;i<5;i++)circ(-12+i*6,8+((i*7)%3)*3,1.4,[PNK,YEL,'#fff'][i%3],0);break}
 case 'flowers':{X.fillStyle='rgba(70,110,40,.85)';X.beginPath();X.ellipse(x,y,ru(16),ru(4),0,0,7);X.fill();X.stroke();for(let i=0;i<9;i++){const fx=-13+i*3.2,fy=1+((i*5)%3)*.8;line([[fx,0],[fx,fy+2]],'#3f7a34',.6);circ(fx,fy+2.6,1.3,[RED,YEL,PNK,'#fff',BLU][(i+Math.floor(r*5))%5],0)}break}
 case 'tuft':{X.strokeStyle='rgba(60,90,30,.8)';X.lineWidth=Math.max(.5,1*u);X.beginPath();for(const a of [-3,0,3]){X.moveTo(sx(a),sy(0));X.lineTo(sx(a*1.8),sy(4+Math.abs(a)*-0.4+(a?0:2)))}X.stroke();break}
 case 'lamp':{shadow(6);poly([[-4,0],[4,0],[2.5,5],[-2.5,5]],'#3a3446');rect(-1.2,5,2.4,50,'#3a3446');
  line([[-9,48],[9,48]],'#3a3446',1.3);for(const sd of [-1,1]){line([[sd*9,48],[sd*9,45]],'#3a3446',.6);circ(sd*9,43.5,1.8,'#ffe58a')}
  const gl=.25+.08*Math.sin(t*7+r*30);X.save();X.globalAlpha*=gl;circ(0,60,14,'#ffd76a',0);X.restore();
  poly([[-4.5,55],[4.5,55],[5.5,63],[-5.5,63]],'#ffe58a');poly([[-6.5,63],[6.5,63],[0,68]],'#3a3446');break}
 case 'bench':{shadow(14);for(const sd of [-1,1]){line([[sd*11,0],[sd*11,5],[sd*12,10]],'#2f5a40',1.4)}rect(-14,4.5,28,2,'#b9773e');rect(-14,7.5,28,1.6,'#b9773e');rect(-14,10,28,1.6,'#b9773e');if(r>.55){person(-5,CL[Math.floor(r*7)%7],HR[Math.floor(r*5)%5],false,0)}break}
 case 'pop':{shadow(18);for(const sd of [-1,1]){circ(sd*9,4.5,4.5,'#8a5a32');circ(sd*9,4.5,1.2,'#e0b23a',0)}rect(-14,6,28,9,RED);rect(-11,15,16,8,'#fff6c8');for(let i=0;i<8;i++)circ(-9+((i*5)%14),16+((i*3)%6),1.1,'#ffd23f',0);
  line([[-13,15],[-13,27]],'#ddd',1);line([[13,15],[13,27]],'#ddd',1);for(let i=0;i<6;i++)poly([[-15+i*5,26],[-10+i*5,26],[-10+i*5,30],[-15+i*5,30]],i%2?'#fff':RED,0);X.strokeRect(sx(-15),sy(30),30*u,4*u);
  person(18,'#fff',HR[0],false,0);break}
 case 'cart':{shadow(14);circ(0,13,10,'rgba(255,255,255,.25)',0);for(let i=0;i<5;i++){const a=i/5*6.28+t*.6;line([[0,4],[Math.cos(a)*8,22+Math.sin(a)*4]],'rgba(42,22,48,.6)',.4);circ(Math.cos(a)*8,22+Math.sin(a)*4+3,3.4,CL[i])}person(0,'#fff',HR[2],false,0);break}
 case 'crowd':{const n=2+Math.floor(r*3);for(let i=0;i<n;i++){const px=(i-(n-1)/2)*8.5,rr=(r*13.7+i*.37)%1;person(px,CL[Math.floor(rr*7)],HR[Math.floor(rr*5)],fr<260*K&&i%2===0,rr>.6?CL[(Math.floor(rr*7)+2)%7]:0)}break}
 case 'sign':{shadow(8);rect(-1.2,0,2.4,18,'#7a4a2a');rect(-12,16,24,10,'#fff3d6');X.fillStyle=RED;X.font=`${Math.max(4,5.5*u)}px ${FONT}`;X.textAlign='center';X.textBaseline='middle';X.fillText([$L`あぶない`,$L`とまるな`,$L`ぜんしん`,$L`しゃしん`][Math.floor(r*4)],sx(0),sy(21));break}
 case 'tent':{const big=r>.5,sc2=big?1:.78,cl=[RED,BLU,'#8a5ad8',GRN][Math.floor(r*4)];X.save();X.translate(x,y);X.scale(sc2,sc2);X.translate(-x,-y);shadow(44);
  const n=8,wd=42,hb=40,hr=78;rect(-wd,0,wd*2,hb,'#fff');for(let i=0;i<n;i+=2)rect(-wd+i*wd*2/n,0,wd*2/n,hb,cl,0);X.strokeRect(sx(-wd),sy(hb),wd*2*u,hb*u);
  for(let i=0;i<n;i++)poly([[-wd-4+i*(wd*2+8)/n,hb],[-wd-4+(i+1)*(wd*2+8)/n,hb],[0,hr]],i%2?'#fff':cl,0);poly([[-wd-4,hb],[wd+4,hb],[0,hr]],'rgba(0,0,0,0)');
  for(let i=0;i<n;i++){X.fillStyle=i%2?cl:'#fff';X.beginPath();X.arc(sx(-wd+(i+.5)*wd*2/n),sy(hb),ru(wd/n),0,Math.PI);X.fill();X.stroke()}
  poly([[-11,0],[11,0],[0,30]],'#4a2a4a');line([[0,hr],[0,hr+12]],INK,1);poly([[0,hr+12],[10+Math.sin(t*5+r*9)*2,hr+9],[0,hr+6]],YEL);X.restore();break}
 case 'wheel':{const R=110,cy=R+20,a0=t*.25+r*6;line([[-48,0],[0,cy],[48,0]],'#e8d6c8',4);X.strokeStyle=INK;
  X.lineWidth=Math.max(1,3*u);X.beginPath();X.arc(sx(0),sy(cy),ru(R),0,7);X.stroke();X.strokeStyle=PNK;X.lineWidth=Math.max(.8,1.8*u);X.stroke();X.strokeStyle=INK;X.lineWidth=lw;
  for(let i=0;i<12;i++){const a=a0+i/12*6.283;line([[0,cy],[Math.cos(a)*R,cy+Math.sin(a)*R]],'rgba(255,255,255,.75)',1);rect(Math.cos(a)*R-6,cy+Math.sin(a)*R-11,12,9,CL[i%7])}circ(0,cy,7,YEL);break}
 case 'tower':{const th=230,cy=40+(th-70)*(.5+.5*Math.sin(t*.9+r*7));rect(-5,0,10,th,'#e8e0f0');for(let i=0;i<th;i+=16)line([[-5,i],[5,i+16]],'rgba(42,22,48,.4)',.6);rect(-9,th,18,10,RED);rect(-16,cy,32,14,YEL);for(let i=-2;i<=2;i++)circ(i*6,cy-4,2.2,'#f2c29a');circ(0,th+16,3.5*(.7+.3*Math.sin(t*6)),'#ffe58a');break}
 case 'mgr':{shadow(40);const a0=t*.8;rect(-34,0,68,6,'#ffd9e8');for(let i=0;i<6;i++){const a=a0+i/6*6.283,px=Math.sin(a)*28,up=4*Math.sin(t*3+i);if(Math.cos(a)<0)continue;line([[px,6],[px,40]],'#e0b23a',1.2);poly([[px-6,12+up],[px+6,12+up],[px+5,20+up],[px-5,20+up]],'#fff');circ(px+5,21+up,2.4,'#fff')}
  for(let i=0;i<8;i++)poly([[-38+i*9.5,40],[-28.5+i*9.5,40],[0,62]],i%2?'#fff':PNK,0);poly([[-38,40],[38,40],[0,62]],'rgba(0,0,0,0)');circ(0,64,3,YEL);break}
 }
}
const FLY={hotair:[90,360],sheep:[0,170],kaminari:[20,120],saturn:[60,200],rocket:[40,320],ghost:[10,170],balloon:[0,0]};
function world(DL){
 const FM=(RD.slow?2100:3300)*K,cyw=Math.cos(V.yaw),xa=cyw>.3?V.ex-120*K:cyw<-.3?V.ex-FM:V.ex-1500*K,xb=cyw>.3?V.ex+FM:cyw<-.3?V.ex+120*K:V.ex+1500*K;
 ground(xa,xb);
 const zi=x=>PL.at(Math.max(0,x/M)),of=(A,v)=>A[Math.floor(v*A.length)%A.length];
 const put=(k,x,L,r,big)=>{if(x<S.bx-500*K)return;const z=zi(x),fly=z.i&&FLY[k],H=fly&&!big?lp(fly[0],fly[1],hh(x*.013))*K:0,q=to(x,H,L+zx(x));if(q.f<NEAR*3||q.f>FM*(big?1.7:1)||(V.side&&q.f<V.side*.94))return;
  DL.push({f:q.f,fn:()=>{const B=P(q),u=K*B.k;if(u<.015||B.x<-240*u-60||B.x>w+240*u+60)return;X.globalAlpha=cl((big?2:1.5)-q.f/FM,0,1);if(PL.SP[k]&&z.i)PL.put(X,k,B.x,B.y,u*(big?2.8:1.3),t+r*9,u>1.6?4:2,q.f>FM*.42?z.z.haze:0);else scene3(X,k,B.x,B.y,u,t,r,q.f);X.globalAlpha=1}})};
 const pick2=(L,v)=>{let q=L.reduce((a,b)=>a+b[1],0)*v;for(const e of L){q-=e[1];if(q<=0)return e[0]}return L[0][0]};
 /* 街灯と電飾のひも（遊園地） */
 const SPL=140*K;for(let n=Math.floor(xa/SPL);n*SPL<xb;n++)for(const sd of [-1,1]){const x1=n*SPL,L=sd*62*K;if(zi(x1).i>0||(V.side&&sd>0))continue;put('lamp',x1,L,hh(n*3+sd));const pts=[];for(let j=0;j<=10;j++){const u2=j/10,xx=x1+u2*SPL;pts.push(to(xx,(60-Math.sin(u2*PI)*13)*K,L+zx(xx)))}
  if(pts.some(q=>q.f<NEAR*2)||pts[5].f>FM*.6)continue;
  DL.push({f:pts[5].f+1,fn:()=>{const Q=pts.map(P),k5=Q[5].k*K;X.globalAlpha=cl(1.4-pts[5].f/(FM*.6),0,1);X.strokeStyle='rgba(42,22,48,.8)';X.lineWidth=Math.max(.5,.7*k5);X.beginPath();Q.forEach((p,j)=>j?X.lineTo(p.x,p.y):X.moveTo(p.x,p.y));X.stroke();for(let j=1;j<10;j++){const p=Q[j],kk=p.k*K;if(j%2){X.fillStyle=[RED,YEL,BLU,GRN,PNK][(j+n+50)%5];X.beginPath();X.moveTo(p.x-3*kk,p.y);X.lineTo(p.x+3*kk,p.y);X.lineTo(p.x,p.y+6*kk);X.closePath();X.fill()}else{X.fillStyle=`rgba(255,230,140,${.6+.4*Math.sin(t*5+j+n)})`;X.beginPath();X.arc(p.x,p.y+1.5*kk,Math.max(.4,1.8*kk),0,7);X.fill()}}X.globalAlpha=1}})}
 const IN=[['bush',3],['flowers',3],['crowd',5],['bench',2],['tree',2],['sign',1],['pop',1.2],['cart',1]],OUT=[['tree',4],['pine',4],['tent',2.4],['crowd',1.4],['bush',1.2],['pop',.8],['flowers',1]],SPC=32*K;
 for(let n=Math.floor(xa/SPC);n*SPC<xb;n++)for(const sd of [-1,1]){const xx=n*SPC,r0=hh(n*2.1+sd*.7),z=zi(xx);
  if(z.i>0){if(r0>.56){const k=of(z.z.near,hh(n*7.3+sd));put(k,xx,sd*(78+PL.SP[k].w*.7+hh(n*5.1+sd*9)*170)*K,r0)}if(hh(n*4.4+sd*1.9)>.68){const k=of(z.z.far.concat(z.z.near),hh(n*8.1+sd*3));put(k,xx,sd*(330+hh(n*6.7+sd*5)*620)*K,r0)}continue}
  if(r0>.4)put(pick2(IN,hh(n*7.3+sd)),xx+hh(n*1.3+sd)*SPC,sd*(80+hh(n*5.1+sd*9)*130)*K,hh(n*9.7+sd*2));
  if(hh(n*4.4+sd*1.9)>.36)put(pick2(OUT,hh(n*8.1+sd*3)),xx+hh(n*2.3+sd)*SPC,sd*(220+Math.pow(hh(n*6.7+sd*5),1.3)*520)*K,hh(n*3.9+sd*7))}
 const SPB=560*K;for(let n=Math.floor(xa/SPB);n*SPB<xb;n++){const sd=hh(n*5.5)>.5?1:-1,x=n*SPB+hh(n)*200*K,z=zi(x);put(z.i?of(z.z.far,hh(n*2.7)):['wheel','tower','mgr','tent'][Math.floor(hh(n*2.7)*4)],x,sd*(760+hh(n*3.1)*420)*K,.9,1)}
 /* 空に浮いたレール材 */
 for(const st of D.ALLST){if(st.tg!=null&&st.tg<=t)continue;const c=to(st.x,st.h,zx(st.x));if(c.f<NEAR*2||c.f>2600*K)continue;DL.push({f:c.f,fn:()=>{const p=P(c),k=p.k*K;X.globalAlpha=cl(1.4-c.f/(2600*K),0,1);glow(p.x,p.y,40*k,'#ffe68a',.6);X.save();X.translate(p.x,p.y);X.rotate(Math.sin(t*2+st.x)*.25);X.strokeStyle=INK;X.lineWidth=2*k;for(let i=-1;i<2;i++){X.fillStyle=['#ffb09a',RED,'#ffb09a'][i+1];X.fillRect(-18*k,i*8*k-3*k,36*k,6*k);X.strokeRect(-18*k,i*8*k-3*k,36*k,6*k)}X.restore();X.globalAlpha=1}})}
}
/* 風に流れる粒。場所ごとに、紙ふぶき、しぶき、雪、火の粉、星くず、鬼火 */
const PT={yuen:[[RED,YEL,'#7ad8ff',PNK,'#fff'],3,40],machi:[['#ffd0a0','#ff9a5a','#d8703a'],3,26],umi:[['#fff','#bfeaff'],2.6,56],yuki:[['#fff'],3,96],kazan:[['#ffd23f','#ff7a2a','#ffb84a'],2.4,70],kumo:[['#fff','#ffe9f4'],5,34],uchu:[['#fff','#bfe0ff','#ffd8ff'],1.8,90],anoyo:[['#ffb8e0','#d8a0ff','#ff9ac0'],3,40]};
function parts(id,vel){const [cs,sz,n]=PT[id],BX=1000*K,BH=520*K,BL=700*K,wr=(v,b)=>((v%b)+b)%b,fx=V.cy*V.dx,fl=V.sy*V.dx;X.lineCap='round';
 for(let i=0;i<n;i++){const vy=id==='kazan'||id==='anoyo'?60:id==='yuki'?-70:-24,x=V.ex+fx*BX*.45+wr(hh(i)*BX-V.ex-fx*BX*.45+t*20*K,BX)-BX/2,hg=V.eh+V.dh*BX*.45+wr(hh(i+99)*BH-V.eh-V.dh*BX*.45+t*vy*K,BH)-BH/2,l=V.el+fl*BX*.45+wr(hh(i+222)*BL-V.el-fl*BX*.45+Math.sin(t+i)*20*K,BL)-BL/2;
  const A=to(x,hg,l);if(A.f<26*K||hg<0)continue;const a=P(A),B=to(x+vel.x*.035,hg+vel.h*.035,l+vel.l*.035);if(B.f<8*K)continue;const b=P(B);X.globalAlpha=cl(1.5-A.f/(BX*.7),0,1)*.9;X.strokeStyle=cs[i%cs.length];X.lineWidth=cl(sz*K*a.k,1.2*U,13*U);X.beginPath();X.moveTo(a.x,a.y);X.lineTo(b.x+.1,b.y);X.stroke()}X.globalAlpha=1}

/* ---------- 先頭席から見える手前 ---------- */
function cockpit(s,sh){const wf=w,w0=Math.min(w,h*.95);{const w=w0;const sp=s.v/M*3.6,up=s.ten>70||s.c,j=CALM?0:cl(sp/300,0,1.2)*3*U,by=h-w*.3;X.save();X.translate((hh(Math.floor(t*30))-.5)*j,(hh(Math.floor(t*30)+7)-.5)*j);X.lineJoin='round';X.lineCap='round';
 /* 車体の鼻先 */
 const g=X.createLinearGradient(0,by-w*.12,0,h);g.addColorStop(0,'#ff6a52');g.addColorStop(.35,RED);g.addColorStop(1,'#a81c26');X.fillStyle=g;X.strokeStyle=INK;X.lineWidth=9*U;
 X.beginPath();X.moveTo(cx-w*.62,h+40);X.lineTo(cx-w*.36,by+w*.05);X.quadraticCurveTo(cx-w*.3,by-w*.1,cx,by-w*.12);X.quadraticCurveTo(cx+w*.3,by-w*.1,cx+w*.36,by+w*.05);X.lineTo(cx+w*.62,h+40);X.closePath();X.fill();X.stroke();
 X.fillStyle=YEL;X.beginPath();X.moveTo(cx-w*.07,by-w*.113);X.lineTo(cx+w*.07,by-w*.113);X.lineTo(cx+w*.11,h);X.lineTo(cx-w*.11,h);X.closePath();X.fill();X.lineWidth=5*U;X.stroke();
 X.strokeStyle='rgba(255,255,255,.55)';X.lineWidth=9*U;X.beginPath();X.moveTo(cx-w*.3,by+w*.02);X.quadraticCurveTo(cx-w*.26,by-w*.055,cx-w*.13,by-w*.078);X.stroke();
 /* 首をふる園長の人形 */
 {const nx=cx,ny=by-w*.09,k=2.5*U,q=Math.sin(t*(6+sp*.03))*(.1+sp*.0012);X.save();X.translate(nx,ny);X.scale(k,k);const f=(c,a,ww)=>{X.fillStyle=c;X.beginPath();a();X.fill();X.strokeStyle=INK;X.lineWidth=ww||1.8;X.stroke()};
  f('#b9773e',()=>X.roundRect?X.roundRect(-13,-3,26,8,3):X.rect(-13,-3,26,8));f('#c8323a',()=>{X.moveTo(-9,-3);X.lineTo(-7,-17);X.lineTo(7,-17);X.lineTo(9,-3);X.closePath()});X.translate(0,-17);X.rotate(q);
  f('#efc196',()=>X.arc(0,-9,9,0,7));f(INK,()=>{X.rect(-8,-32,16,15)},.5);f(INK,()=>{X.ellipse(0,-16.5,13,2.6,0,0,7)},.5);X.fillStyle=RED;X.fillRect(-8,-21,16,3);X.fillStyle=INK;X.beginPath();X.arc(-3,-9,1.2,0,7);X.arc(3.4,-9,1.2,0,7);X.fill();X.lineWidth=2;X.beginPath();X.moveTo(-5,-4.6);X.quadraticCurveTo(0,-7.6,5,-4.6);X.stroke();X.restore()}
 /* 計器：時速 */
 {const gx=cx+w*.25,gy=by+w*.12,r=w*.082;X.fillStyle=PAP;X.strokeStyle=INK;X.lineWidth=7*U;X.beginPath();X.arc(gx,gy,r,0,7);X.fill();X.stroke();for(let i=0;i<=8;i++){const a=PI*.8+i/8*PI*1.4;X.strokeStyle=i>5?RED:INK;X.lineWidth=3*U;X.beginPath();X.moveTo(gx+Math.cos(a)*r*.78,gy+Math.sin(a)*r*.78);X.lineTo(gx+Math.cos(a)*r*.92,gy+Math.sin(a)*r*.92);X.stroke()}const a=PI*.8+cl(sp/400,0,1.04)*PI*1.4+(sp>300?Math.sin(t*50)*.03:0);X.strokeStyle=RED;X.lineWidth=6*U;X.beginPath();X.moveTo(gx,gy);X.lineTo(gx+Math.cos(a)*r*.7,gy+Math.sin(a)*r*.7);X.stroke();X.fillStyle=INK;X.beginPath();X.arc(gx,gy,r*.14,0,7);X.fill()}
 {const gx=cx-w*.25,gy=by+w*.12;X.save();X.translate(gx,gy);X.rotate(-.06);X.fillStyle='#fff';X.strokeStyle=INK;X.lineWidth=6*U;X.beginPath();X.rect(-w*.095,-w*.05,w*.19,w*.1);X.fill();X.stroke();X.fillStyle=RED;X.textAlign='center';X.textBaseline='middle';X.font=`${w*.03}px ${FONT}`;X.fillText($L`ブレーキ`,0,-w*.017);X.fillStyle=INK;X.font=`${w*.024}px ${FONT}`;X.fillText($L`ありません`,0,w*.021);X.restore()}
 /* にぎり棒と手 */
 const yb=by+w*.235;X.strokeStyle=INK;X.lineWidth=36*U;X.beginPath();X.moveTo(-20,yb+w*.02);X.quadraticCurveTo(cx,yb-w*.03,wf+20,yb+w*.02);X.stroke();X.strokeStyle='#d8dce8';X.lineWidth=24*U;X.stroke();X.strokeStyle='#fff';X.lineWidth=6*U;X.beginPath();X.moveTo(-20,yb+w*.012);X.quadraticCurveTo(cx,yb-w*.038,wf+20,yb+w*.012);X.stroke();
 for(const sd of [-1,1]){const wv=Math.sin(t*17+sd)*w*.02,hx=cx+sd*w*(up?.42:.33),hy=up?h*.66+wv*sd:yb,bx=cx+sd*w*.5;X.strokeStyle=INK;X.lineWidth=52*U;X.beginPath();X.moveTo(bx,h+30);X.lineTo(hx,hy);X.stroke();X.strokeStyle='#ee2a24';X.lineWidth=38*U;X.stroke();
  X.fillStyle='#fff';X.strokeStyle=INK;X.lineWidth=7*U;const r=w*.052;if(up)for(let i=-1;i<=1;i++){X.beginPath();X.ellipse(hx+i*r*.62,hy-r*1.05+Math.abs(i)*r*.18,r*.3,r*.6,i*.25,0,7);X.fill();X.stroke()}X.beginPath();X.arc(hx,hy,r,0,7);X.fill();X.stroke();if(!up)for(let i=-1;i<=1;i++){X.lineWidth=4*U;X.beginPath();X.moveTo(hx+i*r*.42,hy-r*.1);X.lineTo(hx+i*r*.42,hy+r*.7);X.stroke()}}
 X.restore()}}

/* ---------- 番組の飾り ---------- */
const out=(s,x,y,z,col,al,mw)=>{X.font=`${z}px ${FONT}`;X.textAlign=al||'center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=z*.3;X.strokeStyle=INK;X.strokeText(s,x,y,mw);X.fillStyle=col;X.fillText(s,x,y,mw)};
const fit=(s,z,mw)=>{X.font=`${z}px ${FONT}`;const m=X.measureText(s).width;return m>mw?z*mw/m:z};
const box=(x,y,a,b,r)=>{X.beginPath();if(X.roundRect)X.roundRect(x,y,a,b,r);else X.rect(x,y,a,b)};
const NM=[$L`とうがらし`,$L`部長`,$L`おばあちゃん`];
function wipe(s,Z){/* すみの小窓：乗客の顔 */
 const n=Math.floor((t-RD.t0)/3.2)%3,u=((t-RD.t0)/3.2)%1,z=176*U,x=w-z-22*U,y=(w<h?118:92)*U,m=moodAt(s,n);X.save();const pop=1+.12*Math.max(0,1-u*12);X.translate(x+z/2,y+z/2);X.scale(pop,pop);X.rotate(.03);
 box(-z/2-7*U,-z/2-7*U,z+14*U,z+14*U,26*U);X.fillStyle=INK;X.fill();box(-z/2,-z/2,z,z,20*U);X.fillStyle='#fff';X.fill();box(-z/2+6*U,-z/2+6*U,z-12*U,z-12*U,15*U);X.save();X.clip();const g=X.createLinearGradient(0,-z/2,0,z/2);g.addColorStop(0,Z.sky[0]);g.addColorStop(1,Z.sky[1]);X.fillStyle=g;X.fillRect(-z/2,-z/2,z,z);
 if(!CALM){X.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<9;i++){const a=hh(i+Math.floor(t*12))*PI2;X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a)*z,Math.sin(a)*z);X.lineTo(Math.cos(a+.09)*z,Math.sin(a+.09)*z);X.fill()}}
 const sh=CALM?0:cl(s.v/M*3.6/300,0,1)*2.4*U;X.translate((hh(Math.floor(t*28)+3)-.5)*sh,z*.42+(hh(Math.floor(t*28)+5)-.5)*sh);X.scale(3.5*U,3.5*U);RI.front(X,n,{mood:m,t,wind:cl((s.v/M*3.6-70)/260,0,1),wig:wigAt()});X.restore();
 const lb=NM[n];X.font=`${22*U}px ${FONT}`;const lw=X.measureText(lb).width+22*U;box(-lw/2,z/2-15*U,lw,32*U,16*U);X.fillStyle=YEL;X.fill();X.strokeStyle=INK;X.lineWidth=4.5*U;X.stroke();X.fillStyle=INK;X.textAlign='center';X.textBaseline='middle';X.fillText(lb,0,z/2+2*U);X.restore()}
function telop(s,sh){/* 下の字幕：場所の名前と園長のひとこと、落とし物 */
 const Y=(sh.k==='pov'?h*(w<h?.665:.47):h*(w<h?.8:.78));
 let g=null;for(const q of S.gate)if(t>=q.t-.1&&t<q.t+3)g=q;
 if(g){const a=t-g.t+.1,e=ss(a/.25)*ss((3.1-a)/.3),nm=PL.nameAt(g.d),z=fit(nm,82*U,w*.86);X.globalAlpha=e;X.save();X.translate(cx,Y-32*U);X.scale(1+.5*(1-ss(a/.25)),1+.5*(1-ss(a/.25)));X.fillStyle=RC[g.p.z.id];X.save();X.transform(1,0,-.3,1,0,0);X.fillRect(-w*.44*ss(a/.4),z*.2,w*.88*ss(a/.4),z*.36);X.restore();out(nm,0,0,z,'#fff');X.restore();
  const l=g.p.i?g.p.z.say:$L`お帰りなさいませ。まさか本当に一周するとは。`,tx=$L`園長「${l}」`,z2=fit(tx,29*U,w*.86);X.fillStyle='rgba(42,22,48,.82)';X.font=`${z2}px ${FONT}`;const lw=X.measureText(tx).width+30*U;box(cx-lw/2,Y+38*U,lw,50*U,12*U);X.fill();X.fillStyle='#fff';X.textAlign='center';X.fillText(tx,cx,Y+64*U);X.globalAlpha=1;return}
 let l=null;for(const q of S.ev)if(q.id&&t>=q.t&&t<q.t+2.2)l=q;
 if(l){const it=RI.IT.find(q=>q.id===l.id);if(it){const a=t-l.t,e=ss(a/.2)*ss((2.2-a)/.25);X.globalAlpha=e;const tx=$L`${it.name}が飛んでいきました`,z=fit(tx,33*U,w*.66);X.font=`${z}px ${FONT}`;const lw=X.measureText(tx).width+130*U;box(cx-lw/2,Y+10*U,lw,82*U,41*U);const rr=it.r||0;X.fillStyle=[PAP,'#e4f1ff','#fff0bd','#ffe6f6'][rr];X.fill();X.strokeStyle=INK;X.lineWidth=(rr?12:6)*U;X.stroke();if(rr){X.strokeStyle=RI.RAR[rr].c;X.lineWidth=6*U;X.stroke();out(RI.RAR[rr].n+'！',cx,Y-26*U,58*U,['','#8ac8ff',YEL,'#ff9ae8'][rr])}X.save();X.translate(cx-lw/2+52*U,Y+51*U);X.rotate(a*5);RI.item(X,l.id,2.5*U);X.restore();X.fillStyle=INK;X.textAlign='left';X.textBaseline='middle';X.font=`${z}px ${FONT}`;X.fillText(tx,cx-lw/2+98*U,Y+52*U);X.globalAlpha=1}}}
function hud(s,sh,Z){const sm=w<h,kmh=Math.round(s.v/M*3.6),end=t>RD.t1+.2;if(end)return;
 {const g=X.createLinearGradient(0,0,0,150*U);g.addColorStop(0,'rgba(30,12,44,.6)');g.addColorStop(1,'rgba(30,12,44,0)');X.fillStyle=g;X.fillRect(0,0,w,150*U)}
 out($L`つぎたしコースター`,26*U,42*U,31*U,YEL,'left');
 out(String(kmh),w-104*U,46*U,58*U,kmh>=300?'#ff8a6a':'#fff','right');out('km/h',w-96*U,56*U,25*U,'#fff','left');
 const mx=26*U,my=72*U,mw=w*.5,mh=17*U;box(mx-4*U,my-4*U,mw+8*U,mh+8*U,12*U);X.fillStyle=INK;X.fill();X.save();box(mx,my,mw*cl(s.ten/100,.03,1),mh,8*U);X.clip();const g=X.createLinearGradient(mx,0,mx+mw,0);g.addColorStop(0,'#9fb3c8');g.addColorStop(.25,'#ffe08a');g.addColorStop(.6,'#ff9a4a');g.addColorStop(1,'#ff2d4a');X.fillStyle=g;X.fillRect(mx,my,mw,mh);X.restore();out($L`悲鳴`,mx+mw+14*U,my+mh/2,22*U,'#fff','left');
 if(sh.k!=='face')wipe(s,Z);
 /* 技の名前 */
 let e=null;for(const q of S.ev)if(!q.id&&t>=q.t&&t<q.t+1.5)e=q;
 if(e&&!s.c){const a=t-e.t,o=ss(a/.12)*ss((1.5-a)/.25),q=1+.6*(1-ss(a/.14)),mw2=sm?w*.62:w*.5,z=fit(e.x,56*U,mw2);X.globalAlpha=o;X.save();X.translate(26*U,172*U);X.rotate(-.05);X.scale(q,q);out(e.x,0,0,z,e.c||PNK,'left');if(e.p)out(`+${e.p}${e.n?$L`  ${e.n+1}連続`:''}`,4*U,z*.95,32*U,'#fff','left');X.restore();X.globalAlpha=1}
 /* 悲鳴 */
 const open=t-RD.t0<2&&!CALM,sign=S.gate.some(q=>t>=q.t-.1&&t<q.t+3);
 if(s.ten>86&&!s.c&&sh.k!=='loop'&&!open&&!(sign&&sh.k==='face')){const n=Math.floor(t/1.5),u=t/1.5%1,tx=[$L`ぎゃああ！`,$L`もう無理ー！`,$L`おろしてー！`,$L`ひいいい！`][n%4];if(u<.75){const x=cx+(n%2?-1:1)*w*.12,y=h*(sh.k==='face'?.71:.31);X.save();X.translate(x+(CALM?0:Math.sin(t*41)*5*U),y+(CALM?0:Math.cos(t*37)*4*U));X.rotate((n%2?-1:1)*.1);const q=1+.4*Math.max(0,1-u*9);X.scale(q,q);X.globalAlpha=ss((.75-u)/.12);out(tx,0,0,fit(tx,72*U,w*.56),'#fff');X.restore();X.globalAlpha=1}}
 if((!RD.boom||S.on)&&!open)telop(s,sh);
 /* 始まりの題字 */
 const a=t-RD.t0;if(a<2&&!CALM){const o=ss((2-a)/.35),q=1+.7*(1-ss(a/.25)),y=h*(sm?.36:.4);X.globalAlpha=o;X.save();X.translate(cx,y);X.scale(q,q);X.rotate(-.05);X.fillStyle=RED;X.save();X.transform(1,0,-.25,1,0,0);X.fillRect(-w*.46,-70*U,w*.92,150*U);X.restore();out($L`乗車の記録`,0,-10*U,96*U,'#fff');out($L`撮影：とうがらし　編集：なし`,0,58*U,27*U,YEL);X.restore();X.globalAlpha=1}
 /* 録画の印 */
 if(Math.floor(t*2)%2===0){X.fillStyle=RED;X.beginPath();X.arc(36*U,112*U,8*U,0,7);X.fill()}out(({pov:$L`先頭席`,chase:$L`追跡カメラ`,face:$L`客席カメラ`,side:$L`地上カメラ`,loop:$L`地上カメラ`,crash:$L`地上カメラ`})[sh.k],52*U,113*U,21*U,'#fff','left')}
/* 最後のカード */
function card(){const e=RD.t1+.2;if(t<e)return;const u=ss((t-e)/.35),k=D.ST.ck,CA=D.CAUSE[k]||D.CAUSE.end,R=D.R,G=D.G,ph=RD.hasCrash&&G.snapP,sm=w<h;X.globalAlpha=u;X.fillStyle='rgba(24,10,36,.66)';X.fillRect(0,0,w,h);
 X.save();X.translate(cx,cy+(1-u)*120*U);const cw=sm?w*.86:w*.72,ch=sm?h*.72:h*.86,x0=-cw/2,y0=-ch/2-(sm?h*.02:0);X.fillStyle=PAP;X.strokeStyle=INK;X.lineWidth=10*U;box(x0,y0,cw,ch,34*U);X.fill();X.stroke();
 let tx=0,ty=y0+60*U,tw=cw*.9;
 if(ph){const a=sm?cw*.7:cw*.36,b=a*ph.height/ph.width*(sm?.8:1),px=sm?0:x0+cw*.24,py=sm?y0+b/2+44*U:0;X.save();X.translate(px,py);X.rotate(-.035);X.fillStyle='#fff';X.lineWidth=6*U;box(-a/2-14*U,-b/2-14*U,a+28*U,b+28*U,6*U);X.fill();X.stroke();const sh=ph.width*b/a;X.drawImage(ph,0,(ph.height-sh)*.5,ph.width,sh,-a/2,-b/2,a,b);X.translate(a*.36,b*.36);X.rotate(.24);X.strokeStyle=CA.col;X.fillStyle='rgba(255,255,255,.85)';X.lineWidth=8*U;X.beginPath();X.arc(0,0,72*U,0,7);X.fill();X.stroke();X.fillStyle=CA.col;X.textAlign='center';X.textBaseline='middle';X.font=`${fit(CA.st,46*U,120*U)}px ${FONT}`;X.fillText(CA.st,0,2*U);X.restore();if(sm)ty=y0+b+112*U;else{tx=x0+cw*.71;tw=cw*.5;ty=-150*U}}else ty=-150*U;
 X.textAlign='center';X.textBaseline='middle';const T=(s,z,c,dy)=>{X.fillStyle=c;X.font=`${fit(s,z,tw)}px ${FONT}`;X.fillText(s,tx,ty);ty+=dy};
 T(RD.hasCrash?CA.h:$L`このあと、どうなる？`,42*U,RD.hasCrash?CA.col:INK,62*U);
 if(R){T(`${R.dist.toLocaleString('ja-JP')}m`,40*U,INK,74*U);ty+=6*U;X.font=`${fit($L`${R.score.toLocaleString('ja-JP')}点`,98*U,tw)}px ${FONT}`;X.lineWidth=18*U;X.strokeStyle=INK;X.lineJoin='round';X.strokeText($L`${R.score.toLocaleString('ja-JP')}点`,tx,ty);T($L`${R.score.toLocaleString('ja-JP')}点`,98*U,RED,84*U);T(R.title,36*U,INK,62*U)}
 /* 園長のひとことは2行まで */
 const q=RD.hasCrash?$L`園長「${CA.say}」`:$L`つづきは、遊んで確かめてください。`;X.font=`${26*U}px ${FONT}`;const L=[''];for(const c of TGL.chunks(q)){if(X.measureText(L[L.length-1]+c).width>tw&&!$L`。」、`.includes(c))L.push('');L[L.length-1]+=c}X.fillStyle='#6a5470';for(const s of L.slice(0,3)){X.fillText(s,tx,ty);ty+=36*U}
 X.restore();out('tgarashigames.com/coaster',cx,h*(sm?.93:.965),34*U,YEL);X.globalAlpha=1}

/* ---------- 1枚を描く ---------- */
function draw(tt){
 X=RD.cx;w=RD.cv.width;h=RD.cv.height;cx=w/2;cy=h/2;U=Math.min(w,h)/720;t=tt;if(!S||S.A!==D.FULL||S.k0!==RD.t0){prep();S.k0=RD.t0;S.gateT=d=>{for(const q of S.gate)if(q.d===d)return q.t>1e8?-9:q.t;return-9}}
 const q=Math.min(t,RD.t1),s=D.recAt(q),k=D.ST.ck;S.on=k==='kizetsu'||k==='taikutsu';
 if(s.c&&!S.on){if(S.cl==null){const r=D.recAt(RD.crashT);S.a=locate(r,RD.crashT);S.cl=trk(S.a).l;S.cv=r.v}S.now={l:S.cl}}else{S.a=locate(s,q);S.now=trk(S.a);S.cl=null;S.cv=s.v}
 const sh=shotAt(q);aim(s,sh);S.sh=sh;const dd=Math.max(0,V.ex/M),Z=D.tint(dd),here=PL.at(dd);Z.z=here.z;
 X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.lineCap='butt';X.save();
 const kmh=s.v/M*3.6,imp=RD.hasCrash&&t>=RD.crashT&&!S.on?Math.max(0,1-(t-RD.crashT)*1.7):0,q2=CALM?0:(cl((kmh-140)/260,0,1)*(sh.k==='pov'?4:2)+imp*34)*U;
 X.translate(cx+(hh(Math.floor(t*30))-.5)*q2,cy+(hh(Math.floor(t*30)+9)-.5)*q2);if(V.rol)X.rotate(-V.rol);X.translate(-cx,-cy);
 sky(Z,here);
 const DL=[];world(DL);const i0=S.ix;rails(DL,i0);gates(DL,i0);jumps(DL,i0);if(sh.k!=='pov')train(DL,s);
 DL.sort((a,b)=>b.f-a.f);for(const d of DL)d.fn();X.globalAlpha=1;
 {const a=trk(S.a),v=s.c?0:s.v;parts(here.z.id,{x:a.ca*v,h:a.sa*v,l:slope(a.x)*a.ca*v})}
 X.restore();
 /* 速いときは、外側へ流れる残像 */
 if(!CALM&&!RD.slow&&(sh.k==='pov'||sh.k==='chase')&&kmh>170){const f=cl((kmh-170)/200,0,1);if(!S.bl||S.bw!==w){S.bl=document.createElement('canvas');S.bl.width=w/3;S.bl.height=h/3;S.bw=w;S.bx2=S.bl.getContext('2d')}S.bx2.drawImage(RD.cv,0,0,S.bl.width,S.bl.height);const e=22*f*U;X.globalAlpha=.24*f;X.drawImage(S.bl,-e,-e*h/w,w+2*e,h+2*e*h/w);X.globalAlpha=1}
 if(sh.k==='pov')cockpit(s,sh);
 /* 四すみを少し暗く */
 {if(!S.vg||S.vw!==w){const v=S.vg=document.createElement('canvas');v.width=w/4;v.height=h/4;S.vw=w;const c=v.getContext('2d'),g=c.createRadialGradient(w/8,h/8,Math.min(w,h)/9,w/8,h/8,Math.hypot(w,h)/7.4);g.addColorStop(0,'rgba(30,8,50,0)');g.addColorStop(1,'rgba(30,8,50,.42)');c.fillStyle=g;c.fillRect(0,0,w/4,h/4)}X.drawImage(S.vg,0,0,w,h)}
 /* カメラの切り替わり：ななめの幕が一瞬横切る */
 if(!CALM&&sh.t0>RD.t0+.1){const a=t-sh.t0;if(a<.16){const u=a/.16;X.fillStyle=RC[here.z.id];X.beginPath();X.moveTo(lp(-.2,1.3,u)*w,0);X.lineTo(w*1.6,0);X.lineTo(w*1.4,h);X.lineTo(lp(-.5,1,u)*w,h);X.fill()}}
 if(RD.boom){const e=t-RD.boom;if(k==='kizetsu'){X.fillStyle=`rgba(0,0,0,${cl((e-.5)/1.2,0,.6)})`;X.fillRect(0,0,w,h)}else if(k==='taikutsu'){X.fillStyle=`rgba(90,100,120,${cl(e/1.5,0,.45)})`;X.fillRect(0,0,w,h)}
  else{if(e<.22){X.fillStyle=`rgba(255,255,255,${(1-e/.22)*.9})`;X.fillRect(0,0,w,h)}if(e<.7&&!CALM){const u=e/.7,r=(120+520*ss(u*1.6))*U;X.globalAlpha=ss((1-u)*1.6);for(const [q,cc,o] of [[1,'#ff7a2a',0],[.68,YEL,.2],[.38,'#fff',.4]]){X.fillStyle=cc;X.beginPath();for(let i=0;i<28;i++){const a=i/28*PI2+o,R=r*q*(i%2?.55:.85+.3*hh(i));X.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R)}X.closePath();X.fill();X.strokeStyle=INK;X.lineWidth=6*U;X.stroke()}for(let i=0;i<16;i++){const a=hh(i+3)*PI2,d=r*(.7+hh(i)*1.1);X.fillStyle=[RED,'#fff',YEL,INK][i%4];X.save();X.translate(cx+Math.cos(a)*d,cy+Math.sin(a)*d+u*u*220*U);X.rotate(t*9+i);X.fillRect(-13*U,-6*U,26*U,12*U);X.restore()}X.globalAlpha=1}
   if(e<1.5&&t<RD.t1+.2){const CA=D.CAUSE[k]||D.CAUSE.end,z=fit(CA.st,170*U,w*.8),q=1+1.2*(1-ss(e/.13));X.save();X.translate(cx,h*.3);X.rotate(-.12);X.scale(q,q);X.globalAlpha=ss(e/.1)*ss((1.5-e)/.3);out(CA.st+'！',0,0,z,YEL,'center',w*.9);X.restore();X.globalAlpha=1}}}
 hud(s,sh,Z);card()}
/* 音のきっかけ：場所に入った、門に入った、頭の上を何か飛んだ。前の時刻から今までの間に起きたものを返す */
function cues(a,b){if(!S||!S.gate)return[];const o=[],hit=q=>q>a&&q<=b;for(const q of S.gate)if(hit(q.t))o.push('place');for(let g=0;g*230<S.n;g++){const i=g*230+46,j=g*230+178;if(hh(g*3.7)>=.16&&i<S.n&&hit(S.ti[i]))o.push('gate');if(j<S.n&&hit(S.ti[j]-.5))o.push('jump')}for(const s of S.shots)if(s.t0>RD.t0+.1&&hit(s.t0))o.push('cut');return o}
return{draw,prep,cues,get V(){return V},get S(){return S},shotAt}};
