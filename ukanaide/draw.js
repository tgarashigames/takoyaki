/* 絵。焼いた写真（img/）を重ねるだけ。部屋の絵は 1080x2400 の2階建て。1m=346（人のいる所）。
   下の階の人が天井に入ると、上の階の床から頭が出る。上の階の人が入ると、天井裏に頭が出る */
(function(){
'use strict';
const NM=['tanaka','suzuki','inoue','nakamura','sato','yamamoto','takahashi','ito','kobayashi','watanabe','yoshida','kato'];
const K=346,F=1730,KB=F/5.95,HZ=[705,1680],ZL=.2,ZH=.85,ZB=.72,UP=.42,MID=1385,FD=4.55;   // HZ=各階の目の高さ  UP=天井に入ったとき上がる高さ  FD=床の穴の奥行き
const CX=i=>540+(i%6-2.5)*.52*K,R_=i=>i<6?0:1,CE=i=>HZ[R_(i)]-.7*K;
const cl=(x,a,b)=>x<a?a:x>b?b:x;
window.DRAW=function(cv){const g=cv.getContext('2d'),I={};let W=0,H=0,s=1,oy=0,R=0,ready=0,T=0,shake=0,dust=[],up=NM.map(()=>0);const blink=NM.map((_,i)=>1+i*.77%3.4).concat(2.7);
 const D={NM,ready:()=>ready>=NM.length+3};
 for(const n of[...NM,'bucho','heya','tsukue']){const i=I[n]=new Image;i.onload=()=>ready++;i.src='img/'+n+'.webp'}
 D.size=(w,h,r)=>{W=w;H=h;R=r;cv.width=w*r;cv.height=h*r;s=Math.max(w/1080,h/2400);const see=h/s;oy=cl((2400-see)*.54,0,2400-see)};
 D.pos=(i,z)=>[(CX(i)-540)*s+W/2,(HZ[R_(i)]-(z+1.27-1.5)*K-oy)*s];          // 頭の上の、画面での場所
 D.y=y=>(y-oy)*s;
 /* いまの絵の、部屋の y0 から下を、w x h に切り出して描く */
 D.shot=(c,w,h,y0)=>{const q=R*s,y=Math.max(0,(y0-oy)*q),sw=Math.min(cv.width,1080*q),sh=sw*h/w;c.drawImage(cv,(cv.width-sw)/2,y,sw,sh,0,0,w,h)};
 D.ceil=i=>(CE(i)-oy)*s;D.s=()=>s;
 /* さわった所の人。同じ階の、いちばん近い列 */
 D.hit=(x,y,z,ok)=>{const Y=y/s+oy;let b=-1,bd=1e9;for(let i=0;i<12;i++){if(!ok(i))continue;const[hx,hy]=D.pos(i,z(i)),dx=Math.abs(x-hx)/s,top=hy/s+oy;if(dx>165||Y<top-110||Y>top+560||R_(i)===0&&Y>MID||R_(i)===1&&Y<MID-60)continue;if(dx<bd){bd=dx;b=i}}return b};
 D.bump=i=>{shake=1;const c=CX(i);for(let k=0;k<16;k++)dust.push([c+(Math.random()-.5)*150,CE(i)+Math.random()*6,(Math.random()-.5)*60,Math.random()*40,1+Math.random()*2.4,1+Math.random()*1.2,HZ[R_(i)]+450])};
 /* 1人ぶん。下のほう（すね）は、横に細く切って、ずらしながら描く。x,y=足もと */
 function man(n,h,f,x,y,rot,py,sw,sc){const M=SPR[n],im=I[n],b=M[h+'n'],q=M[h+'_'+f]||M[h+'_n'];g.save();g.translate(x,y-py);g.rotate(rot);if(sc)g.scale(sc,sc);g.translate(0,py);
  const cut=b[3]*.52|0;g.drawImage(im,b[0],b[1],b[2],cut+2,b[4],b[5],b[2],cut+2);
  const N=Math.ceil((b[3]-cut)/5),st=(b[3]-cut)/N;for(let k=0;k<N;k++){const a=Math.round(cut+k*st),e=Math.round(cut+(k+1)*st),u=(k+.5)/N,m=Math.min(b[3],e+2)-a;g.drawImage(im,b[0],b[1]+a,b[2],m,b[4]+sw*u*u,b[5]+a,b[2],m)}
  g.drawImage(im,q[0]+2,q[1],q[2]-4,q[3]-2,q[4]+2,q[5],q[2]-4,q[3]-2);g.restore()}   // ふちは圧縮でよごれるので、2点ぶん使わない
 /* よったひも（3次ベジェ） */
 function twist(a,b,c,d,w){const p=()=>{g.beginPath();g.moveTo(...a);g.bezierCurveTo(...b,...c,...d)};g.lineCap='butt';g.lineWidth=w+2;g.strokeStyle='rgba(40,34,24,.75)';p();g.stroke();g.lineWidth=w;g.strokeStyle='#c9bd9c';p();g.stroke();
  const L=Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1])+Math.hypot(d[0]-c[0],d[1]-c[1]),n=Math.round(L/(w*.62)),B=(k,t)=>{const u=1-t;return u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]};
  g.lineWidth=w*.2;g.strokeStyle='rgba(92,78,52,.8)';g.beginPath();for(let i=1;i<n;i++){const t=i/n,x=B(0,t),y=B(1,t),q=Math.atan2(B(1,t+.01)-y,B(0,t+.01)-x),h=w/2,e=w*.38,C=Math.cos(q),S=Math.sin(q);g.moveTo(x-C*e+S*h,y-S*e-C*h);g.lineTo(x+C*e-S*h,y+S*e+C*h)}g.stroke()}
 const face=(i,base,lip,t)=>lip>=4?'a':lip>=2?'b':(t%(blink[i]+2.4)<.13&&base!=='u'&&base!=='z')?'k':base;
 /* 奥行き d0-d1 の、床か天井の四角（h=目の高さからの m。下が正） */
 function quad(i,w,h,d0,d1,hz){const X=(i%6-2.5)*.52;g.beginPath();for(const[x,d]of[[X-w,d1],[X+w,d1],[X+w,d0],[X-w,d0]])g.lineTo(540+x*F/d,hz+h*F/d);g.closePath()}
 const clip=(y0,y1,f)=>{g.save();g.beginPath();g.rect(-200,y0,1500,y1-y0);g.clip();f();g.restore()};
 /* st={p:[{z,st,t,top,lip}], boss:{lip,w}} */
 D.draw=(dt,st)=>{T+=dt;shake=Math.max(0,shake-dt*3.6);if(!D.ready())return;g.setTransform(R*s,0,0,R*s,(W/2-540*s)*R,-oy*s*R);if(shake)g.translate(0,Math.sin(T*70)*shake*shake*4);
  g.drawImage(I.heya,0,0);
  const L=st.p.map((p,i)=>{up[i]=cl(up[i]+(p.hole?dt/.13:-dt/.1),0,1);const a=cl(p.z/.25,0,1),ph=i*1.9+T*(1.15+i%6*.13),z=p.z+UP*up[i],hi=z>.5;
   const v={i,z,x:CX(i)+a*Math.sin(ph*.8)*4,rot:a*Math.sin(ph)*(p.hole?.015:.045),sw:a*Math.sin(ph*1.7+.6)*(p.hole?30:17)+(p.st==='down'?-13*a:0),h:hi?'h':'l',f:face(i,p.face||'n',p.lip,T+i*1.3)};
   v.draw=()=>man(NM[i],v.h,v.f,v.x,HZ[R_(i)]-(z-1.5)*K,v.rot,.7*K,v.sw);return v});
  const floor=r=>{const o=L.filter(v=>R_(v.i)===r).sort((a,b)=>a.z-b.z),hz=HZ[r],ce=hz-.7*K;
   for(const v of o){const p=st.p[v.i],gap=p.top-p.z;
    if(up[v.i]){quad(v.i,.245,-.7,4.76,5.24,hz);const q=g.createLinearGradient(0,ce-14,0,ce+14);q.addColorStop(0,'#26241f');q.addColorStop(1,'#0c0b0a');g.fillStyle=q;g.fill()}
    else if(gap<.3){g.save();g.globalAlpha=cl((.3-gap)/.3,0,1)*.5;g.translate(CX(v.i),ce);g.scale(1,.2);const q=g.createRadialGradient(0,0,6,0,0,80);q.addColorStop(0,'#1a1712');q.addColorStop(1,'rgba(26,23,18,0)');g.fillStyle=q;g.fillRect(-90,-90,180,180);g.restore()}
    if(up[v.i]){clip(ce+1,hz+700,v.draw);if(!r)clip(0,hz-.7*F/4.1-3,v.draw)}else v.draw()}};
  /* 部長とひも。ひもは床をぬけて、下の階を通っている */
  {const by=Math.sin(T*.9)*6,br=Math.sin(T*.63)*.028,bx=Math.sin(T*.5)*5,y=705-(ZB-1.5)*KB+by,w=y-.85*KB;
   twist([538+bx,w],[532+Math.sin(T*.7)*8,w+120],[553+Math.sin(T*.55)*7,1010],[550,1141],7.5);
   man('bucho','',face(12,'n',st.boss.lip,T),540+bx,y,br,.85*KB,Math.sin(T*1.1)*7);
   g.save();g.translate(540+bx,y-1.02*KB);g.rotate(br);twist([-42,-3],[-17,8],[17,9],[43,-2],6.5);twist([-41,5],[-17,17],[17,17],[42,5],6.5);twist([5,12],[9,23],[4,34],[8,44],5.5);g.fillStyle='#b9ab88';g.strokeStyle='#4b4436';g.lineWidth=1.2;g.beginPath();g.ellipse(5,11,7,5.5,.3,0,7);g.fill();g.stroke();g.restore()}
  floor(0);
  /* 上の階の床から出る、下の階の人の頭 */
  for(const v of L)if(v.i>5&&up[v.i]){const i=v.i,X=540+(i%6-2.5)*.52*F/FD,y=705+1.5*F/FD,sc=F/FD/K,p=SPR[NM[i]],u=up[i];
   quad(i,.2,1.5,FD-.2,FD+.2,705);const q=g.createLinearGradient(0,y-25,0,y+25);q.addColorStop(0,'#050505');q.addColorStop(1,'#1b1916');g.fillStyle=q;g.fill();g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=2;g.stroke();
   /* めくれた床板 */
   const e=i%6<3?1:-1,a=540+((i%6-2.5)*.52+e*.2)*F/FD;g.fillStyle='#414852';g.beginPath();g.moveTo(a,y+24);g.lineTo(a+e*3,y-24);g.lineTo(a+e*38,y-58*u);g.lineTo(a+e*40,y-8*u);g.closePath();g.fill();g.strokeStyle='#23272c';g.stroke();
   clip(y-200,y+13,()=>{g.translate(X,y+13+(1-u)*120);g.scale(sc,sc);const b=p.hn,f=p['h_'+v.f]||p.h_n,dy=-Math.min(b[5],f[5])-.29*K;g.rotate(Math.sin(T*.8+i)*.03);g.drawImage(I[NM[i]],b[0],b[1],b[2],60,b[4],b[5]+dy,b[2],60);g.drawImage(I[NM[i]],f[0],f[1],f[2],f[3],f[4],f[5]+dy,f[2],f[3])})}
  const t=SPR.tsukue;g.drawImage(I.tsukue,0,t[0][0],1080,t[0][1],0,t[0][2],1080,t[0][1]);
  /* 下の階を通る、部長のひも */
  twist([552,1478],[556+Math.sin(T*.55)*3,1680],[546+Math.sin(T*.55)*4,1900],[550,2110],7.5);
  clip(MID+4,2400,()=>floor(1));g.drawImage(I.tsukue,0,t[1][0],1080,t[1][1],0,t[1][2],1080,t[1][1]);
  for(const d of dust){d[5]-=dt;d[3]+=dt*260;d[0]+=d[2]*dt;d[1]+=d[3]*dt;g.globalAlpha=cl(d[5],0,1)*.9;g.fillStyle='#e9e7df';g.fillRect(d[0],d[1],d[4]*1.6,d[4]*1.3)}g.globalAlpha=1;dust=dust.filter(d=>d[5]>0&&d[1]<d[6])};
 return D};
})();
