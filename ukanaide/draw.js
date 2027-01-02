/* 絵。焼いた写真（img/）を重ねるだけ。部屋の絵は 1080x2400 の2階建て。1m=346（人のいる所）。
   下の階の人が天井に入ると、上の階の床から頭が出る。上の階の人が入ると、天井裏に頭が出る */
(function(){
'use strict';
const NM=['tanaka','suzuki','inoue','nakamura','sato','yamamoto','takahashi','ito','kobayashi','watanabe','yoshida','kato'];
const K=346,F=1730,KB=F/5.95,HZ=[705,1680],ZL=.2,ZH=.85,ZB=.72,UP=.42,MID=1385,FD=4.55;   // HZ=各階の目の高さ  UP=天井に入ったとき上がる高さ  FD=床の穴の奥行き
const CX=i=>540+(i%6-2.5)*.52*K,R_=i=>i<6?0:1,CE=i=>HZ[R_(i)]-.7*K;
const cl=(x,a,b)=>x<a?a:x>b?b:x;
window.DRAW=function(cv){const I={};let g=cv.getContext('2d'),W=0,H=0,s=1,oy=0,R=0,ready=0,T=0,shake=0,dust=[],up=NM.map(()=>0);const blink=NM.map((_,i)=>1+i*.77%3.4).concat(2.7);
 const D={NM,ready:()=>ready>=NM.length+3,CX,K};
 for(const n of[...NM,'bucho','heya','tsukue']){const i=I[n]=new Image;i.onload=()=>ready++;i.src='img/'+n+'.webp'}
 /* まれに起きる演出（rare.js）。 D.get=使う絵を先に読む  D.fx=いま起きていること
    sak:逆さに浮く人 isu:いすごと浮く人 desk:上の階の机の高さ dark:暗さ bz:部長の高さ cut:ひもが切れた hole:部長が天井に入った ue:{z,X,lip,f}沈んでくる人 all:全員この人 tied:ひもの人
    flip:部屋が逆さ tile:引いた倍率 cam:{k,z}見ている人が浮く sky:{c,p}屋上より上  */
 D.fx={};let off=null;
 D.get=names=>Promise.all(names.map(n=>{if(!I[n]){I[n]=new Image;I[n].src='img/'+n+'.webp'}return I[n].decode().catch(e=>{delete I[n];throw e})}));   // 届かなかった絵は、次の会議の前に取り直す
 D.big=()=>{if(!off){off=document.createElement('canvas');off.width=1080;off.height=2400}};
 D.see=()=>[H/s,oy];
 D.size=(w,h,r)=>{W=w;H=h;R=r;cv.width=w*r;cv.height=h*r;s=Math.max(w/1080,h/2400);const see=h/s;oy=cl((2400-see)*.54,0,2400-see)};
 const pos=(i,z)=>[(CX(i)-540)*s+W/2,(HZ[R_(i)]-(z+1.27-1.5)*K-oy)*s];          // 頭の上の、画面での場所
 D.pos=(i,z)=>{const p=pos(i,z);return D.fx.flip?[W-p[0],H-p[1]]:p};
 D.y=y=>D.fx.flip?H-(y-oy)*s:(y-oy)*s;
 /* いまの絵の、部屋の y0 から下を、w x h に切り出して描く */
 D.shot=(c,w,h,y0)=>{const q=R*s,sw=Math.min(cv.width,1080*q),sh=sw*h/w,y=Math.max(0,Math.min(cv.height-sh,(y0-oy)*q));if(D.fx.flip){c.save();c.translate(w,h);c.rotate(Math.PI);c.drawImage(cv,(cv.width-sw)/2,cv.height-y-sh,sw,sh,0,0,w,h);c.restore()}else c.drawImage(cv,(cv.width-sw)/2,y,sw,sh,0,0,w,h)};
 D.ceil=i=>D.y(CE(i));D.s=()=>s;
 /* さわった所の人。同じ階の、いちばん近い列 */
 D.hit=(x,y,z,ok)=>{if(D.fx.flip){x=W-x;y=H-y}const Y=y/s+oy;let b=-1,bd=1e9;for(let i=0;i<12;i++){if(!ok(i))continue;const[hx,hy]=pos(i,z(i)),dx=Math.abs(x-hx)/s,top=hy/s+oy;if(dx>165||Y<top-110||Y>top+560||R_(i)===0&&Y>MID||R_(i)===1&&Y<MID-60)continue;if(dx<bd){bd=dx;b=i}}return b};
 D.bump=i=>{shake=1;const c=CX(i);for(let k=0;k<16;k++)dust.push([c+(Math.random()-.5)*150,CE(i)+Math.random()*6,(Math.random()-.5)*60,Math.random()*40,1+Math.random()*2.4,1+Math.random()*1.2,HZ[R_(i)]+450])};
 /* 1人ぶん。下のほう（すね）は、横に細く切って、ずらしながら描く。x,y=足もと */
 function man(n,h,f,x,y,rot,py,sw,sc,under){const M=SPR[n],im=I[n],b=M[h+'n'],q=M[h+'_'+f]||M[h+'_n'];g.save();g.translate(x,y-py);g.rotate(rot);if(sc)g.scale(sc,sc);g.translate(0,py/(sc||1));if(under)under();
  const cut=b[3]*.52|0;g.drawImage(im,b[0],b[1],b[2],cut+2,b[4],b[5],b[2],cut+2);
  const N=Math.ceil((b[3]-cut)/5),st=(b[3]-cut)/N;for(let k=0;k<N;k++){const a=Math.round(cut+k*st),e=Math.round(cut+(k+1)*st),u=(k+.5)/N,m=Math.min(b[3],e+2)-a;g.drawImage(im,b[0],b[1]+a,b[2],m,b[4]+sw*u*u,b[5]+a,b[2],m)}
  g.drawImage(im,q[0]+2,q[1],q[2]-4,q[3]-2,q[4]+2,q[5],q[2]-4,q[3]-2);g.restore()}   // ふちは圧縮でよごれるので、2点ぶん使わない
 /* よったひも（3次ベジェ） */
 function twist(a,b,c,d,w){const p=()=>{g.beginPath();g.moveTo(...a);g.bezierCurveTo(...b,...c,...d)};g.lineCap='butt';g.lineWidth=w+2;g.strokeStyle='rgba(40,34,24,.75)';p();g.stroke();g.lineWidth=w;g.strokeStyle='#c9bd9c';p();g.stroke();
  const L=Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1])+Math.hypot(d[0]-c[0],d[1]-c[1]),n=Math.round(L/(w*.62)),B=(k,t)=>{const u=1-t;return u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]};
  g.lineWidth=w*.2;g.strokeStyle='rgba(92,78,52,.8)';g.beginPath();for(let i=1;i<n;i++){const t=i/n,x=B(0,t),y=B(1,t),q=Math.atan2(B(1,t+.01)-y,B(0,t+.01)-x),h=w/2,e=w*.38,C=Math.cos(q),S=Math.sin(q);g.moveTo(x-C*e+S*h,y-S*e-C*h);g.lineTo(x+C*e-S*h,y+S*e+C*h)}g.stroke()}
 const face=(i,base,lip,t)=>lip>=4?'a':lip>=2?'b':(t%(blink[i]+2.4)<.13&&base!=='u'&&base!=='z')?'k':base;
 /* 奥行き d0-d1 の、床か天井の四角（h=目の高さからの m。下が正） */
 function quad(i,w,h,d0,d1,hz,X=(i%6-2.5)*.52){g.beginPath();for(const[x,d]of[[X-w,d1],[X+w,d1],[X+w,d0],[X-w,d0]])g.lineTo(540+x*F/d,hz+h*F/d);g.closePath()}
 const clip=(y0,y1,f)=>{g.save();g.beginPath();g.rect(-200,y0,1500,y1-y0);g.clip();f();g.restore()};
 /* st={p:[{z,st,t,top,lip}], boss:{lip,w}} */
 D.draw=(dt,st)=>{T+=dt;shake=Math.max(0,shake-dt*3.6);if(!D.ready())return;const fx=D.fx,c=fx.cam,main=g;
  if(fx.tile){ /* ビルを引いて見る。1組の階を1回だけ描いて、並べる */
   const q=fx.tile,z=s*q,see=H/s,m=z*R>.55?1:z*R>.27?.5:z*R>.13?.25:.125;g=off.getContext('2d');g.setTransform(m,0,0,m,0,0);room(dt,st);g=main;   // 小さく見えるときは、小さく描く
   g.setTransform(R,0,0,R,0,0);g.fillStyle='#1b1a18';g.fillRect(0,0,W,H);
   const cy=oy+see/2,w=1080*z,h=2400*z,x0=W/2-w/2,y0=H/2-cy*z;for(let a=-Math.ceil(x0/w);x0+a*w<W;a++)for(let b=-Math.ceil(y0/h);y0+b*h<H;b++)g.drawImage(off,0,0,1080*m,2400*m,x0+a*w,y0+b*h,w+.4,h+.4);return}
  const z=c?1+(c.z-1)*c.k:1,S=s*z,see=H/s,y0=c?oy+see/2-see/2/z+(0-(oy+see/2-see/2/z))*c.k:oy;
  g.setTransform(R*S,0,0,R*S,(W/2-540*S+(c?Math.sin(T*1.3)*7*c.k:0))*R,(fx.sky?fx.sky.c-y0:-y0)*S*R);if(shake)g.translate(0,Math.sin(T*70)*shake*shake*(c?14:4));
  if(!fx.sky||fx.sky.c<see+oy)room(dt,st);if(fx.sky)sky(fx.sky,see);
  if(fx.dark){g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(3,5,11,${fx.dark})`;g.fillRect(0,0,cv.width,cv.height)}};
 /* 屋上より上。空は、部屋よりゆっくり動く */
 function sky(k,see){const top=oy-k.c,r=-64,Y=r-top,b=Y<see*.8?Y:see*.8+(Y-see*.8)*.35;if(Y<0)return;
  g.save();g.beginPath();g.rect(-300,top-20,1700,Math.min(Y,see)+20);g.clip();g.drawImage(I.sora,-60,top+b-2400*1.11,1200,2400*1.11);
  for(const p of k.p){const M=SPR[p.n],bo=p.n==='bucho',h=bo?'':'h';if(p.sc<.02)continue;g.save();g.translate(p.x,p.y);g.scale(p.sc,p.sc);if(bo)twist([0,-.85*K],[6,-.5*K],[-26,.1*K],[14+Math.sin(T)*16,.62*K],8);man(p.n,h,face(p.i,p.f||'n',p.lip||0,T+p.i*1.3),0,0,p.rot,.7*K,Math.sin(T*1.3+p.i)*16,bo?K/KB:1);g.restore()}
  g.globalCompositeOperation='soft-light';g.fillStyle='rgba(255,136,60,.42)';g.fillRect(-300,top-20,1700,Y+20);g.restore();
  const q=g.createLinearGradient(0,r,0,2);q.addColorStop(0,'#8f8176');q.addColorStop(.14,'#6f675f');q.addColorStop(1,'#3b3835');g.fillStyle=q;g.fillRect(-300,r,1700,66);g.fillStyle='#c9ab8b';g.fillRect(-300,r-5,1700,6)}
 function room(dt,st){const fx=D.fx;
  g.drawImage(I.heya,0,0);if(fx.isu!=null)g.drawImage(I.nuki,SPR.nuki[0],SPR.nuki[1]);
  const L=st.p.map((p,i)=>{up[i]=cl(up[i]+(p.hole?dt/.13:-dt/.1),0,1);const a=cl(p.z/.25,0,1),ph=i*1.9+T*(1.15+i%6*.13),z=p.z+UP*up[i],hi=z>.5;
   const sk=fx.sak===i?cl((p.z-.05)/.38,0,1):0,n=fx.all||NM[i],bo=n==='bucho',fc=p.face||'n';
   const v={i,z,n,x:CX(i)+a*Math.sin(ph*.8)*4,rot:a*Math.sin(ph)*(p.hole?.015:.045)+Math.PI*sk*sk*(3-2*sk),sw:a*Math.sin(ph*1.7+.6)*(p.hole?30:17)+(p.st==='down'?-13*a:0),h:bo?'':hi?'h':'l',f:face(i,bo?{u:'i',z:'k'}[fc]||fc:fc,p.lip,T+i*1.3)};
   v.draw=()=>{const y=HZ[R_(i)]-(z-1.5)*K;man(n,v.h,v.f,v.x,y,v.rot,(fx.sak===i?.64:.7)*K,v.sw,bo?K/KB:0,fx.isu===i?()=>g.drawImage(I.isu,SPR.isu[0]-CX(i),SPR.isu[1]-HZ[0]-1.5*K):0)};return v});
  const floor=r=>{const o=L.filter(v=>R_(v.i)===r).sort((a,b)=>a.z-b.z),hz=HZ[r],ce=hz-.7*K;
   for(const v of o){const p=st.p[v.i],gap=p.top-p.z;
    if(up[v.i]){quad(v.i,.245,-.7,4.76,5.24,hz);const q=g.createLinearGradient(0,ce-14,0,ce+14);q.addColorStop(0,'#26241f');q.addColorStop(1,'#0c0b0a');g.fillStyle=q;g.fill()}
    else if(gap<.3){g.save();g.globalAlpha=cl((.3-gap)/.3,0,1)*.5;g.translate(CX(v.i),ce);g.scale(1,.2);const q=g.createRadialGradient(0,0,6,0,0,80);q.addColorStop(0,'#1a1712');q.addColorStop(1,'rgba(26,23,18,0)');g.fillStyle=q;g.fillRect(-90,-90,180,180);g.restore()}
    if(up[v.i]){clip(ce+1,hz+700,v.draw);if(!r)clip(0,hz-.7*F/4.1-3,v.draw)}else v.draw()}};
  /* 部長とひも。ひもは床をぬけて、下の階を通っている */
  {const bz=fx.bz||0,ti=fx.tied,sw_=fx.hole?.25:1,by=Math.sin(T*.9)*6*sw_-bz*KB,br=Math.sin(T*.63)*.028,bx=Math.sin(T*.5)*5,y=705-(ZB-1.5)*KB+by,w=y-.85*KB;
   if(!fx.cut)twist([538+bx,w],[532+Math.sin(T*.7)*8,w+120],[553+Math.sin(T*.55)*7,1010],[550,1141],7.5);
   const B=()=>{man(ti||'bucho',ti?'h':'',face(12,st.boss.f||'n',st.boss.lip,T),540+bx,y,br,.85*KB,Math.sin(T*1.1)*7,ti?KB/K:0);
   g.save();g.translate(540+bx,y-1.02*KB);g.rotate(br);twist([-42,-3],[-17,8],[17,9],[43,-2],6.5);twist([-41,5],[-17,17],[17,17],[42,5],6.5);twist([5,12],[9,23],[4,34],[8,44],5.5);g.fillStyle='#b9ab88';g.strokeStyle='#4b4436';g.lineWidth=1.2;g.beginPath();g.ellipse(5,11,7,5.5,.3,0,7);g.fill();g.stroke();g.restore();if(fx.cut)twist([538+bx,w],[534,w+30],[546+Math.sin(T*1.7)*6,w+62],[541+Math.sin(T*1.7)*12,w+96],7.5)};
   if(fx.hole){const ce=705-.7*KB;quad(0,.27,-.7,5.66,6.2,705,0);g.fillStyle='#15130f';g.fill();clip(ce+1,1400,B);clip(0,705-.7*F/4.1-3,B)}else B()}
  /* 上の上の階から、沈んでくる人 */
  if(fx.ue){const u=fx.ue,B=()=>man('ue','l',face(3,'n',u.lip||0,T),540+u.X*K+Math.sin(T*.8)*3,705-(u.z-1.5)*K,Math.sin(T*.9)*.02,.7*K,Math.sin(T*1.5)*16);if(u.z<2.2){quad(0,.245,-.7,4.76,5.24,705,u.X);g.fillStyle='#15130f';g.fill();clip(705-.7*K+1,1400,B)}clip(0,705-.7*F/4.1-3,B)}
  floor(0);
  /* 上の階の床から出る、下の階の人の頭 */
  for(const v of L)if(v.i>5&&up[v.i]){const i=v.i,X=540+(i%6-2.5)*.52*F/FD,y=705+1.5*F/FD,sc=F/FD/(v.h?K:KB),p=SPR[v.n],u=up[i];
   quad(i,.2,1.5,FD-.2,FD+.2,705);const q=g.createLinearGradient(0,y-25,0,y+25);q.addColorStop(0,'#050505');q.addColorStop(1,'#1b1916');g.fillStyle=q;g.fill();g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=2;g.stroke();
   /* めくれた床板 */
   const e=i%6<3?1:-1,a=540+((i%6-2.5)*.52+e*.2)*F/FD;g.fillStyle='#414852';g.beginPath();g.moveTo(a,y+24);g.lineTo(a+e*3,y-24);g.lineTo(a+e*38,y-58*u);g.lineTo(a+e*40,y-8*u);g.closePath();g.fill();g.strokeStyle='#23272c';g.stroke();
   clip(y-200,y+13,()=>{g.translate(X,y+13+(1-u)*120);g.scale(sc,sc);const b=v.h?p.hn:p.n,f=p[(v.h&&'h')+'_'+v.f]||p[(v.h&&'h')+'_n'],dy=-Math.min(b[5],f[5])-.29*(v.h?K:KB);g.rotate(Math.sin(T*.8+i)*.03);g.drawImage(I[v.n],b[0],b[1],b[2],60,b[4],b[5]+dy,b[2],60);g.drawImage(I[v.n],f[0],f[1],f[2],f[3],f[4],f[5]+dy,f[2],f[3])})}
  const t=SPR.tsukue;g.drawImage(I.tsukue,0,t[0][0],1080,t[0][1],0,t[0][2]-(fx.desk||0),1080,t[0][1]);
  /* 下の階を通る、部長のひも */
  if(!fx.cut)twist([552,1478],[556+Math.sin(T*.55)*3,1680],[546+Math.sin(T*.55)*4,1900],[550,2110],7.5);
  clip(MID+4,2400,()=>floor(1));g.drawImage(I.tsukue,0,t[1][0],1080,t[1][1],0,t[1][2],1080,t[1][1]);
  for(const d of dust){d[5]-=dt;d[3]+=dt*260;d[0]+=d[2]*dt;d[1]+=d[3]*dt;g.globalAlpha=cl(d[5],0,1)*.9;g.fillStyle='#e9e7df';g.fillRect(d[0],d[1],d[4]*1.6,d[4]*1.3)}g.globalAlpha=1;dust=dust.filter(d=>d[5]>0&&d[1]<d[6])}
 D.puff=(x,y,w,n=16)=>{shake=1;for(let k=0;k<n;k++)dust.push([x+(Math.random()-.5)*w,y+Math.random()*6,(Math.random()-.5)*60,Math.random()*40,1+Math.random()*2.4,1+Math.random()*1.2,1380])};
 D.clear=()=>{D.fx={};cv.style.transform=''};D.flip=()=>{D.fx.flip=1;cv.style.transform='rotate(180deg)'};
 return D};
})();
