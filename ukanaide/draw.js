/* 絵。焼いた写真（img/）を重ねるだけ。部屋の絵は 1080x2400、1m=554（人のいる所）。動きは、浮く・ゆれる・足がぶらつく・口が動く・まばたき */
(function(){
'use strict';
const NM=['tanaka','suzuki','sato','yamamoto'],CX=[130,402,678,950],K=554,KB=433,Y=1221,CE=Y-.85*K,ZL=.2,ZH=.85,BOSS=.93,CUT=Y-.85*607;
const cl=(x,a,b)=>x<a?a:x>b?b:x;
window.DRAW=function(cv){const g=cv.getContext('2d'),I={};let W=0,H=0,s=1,oy=0,R=0,ready=0,T=0,shake=0,dust=[],blink=[1,2.2,3.1,4.3,2.7];
 const D={NM,CX,ready:()=>ready>=7};
 for(const n of[...NM,'bucho','heya','tsukue','ana']){const i=I[n]=new Image;i.onload=()=>ready++;i.src='img/'+n+'.webp'}
 D.size=(w,h,r)=>{W=w;H=h;R=r;cv.width=w*r;cv.height=h*r;s=Math.max(w/1080,h/2400);const see=h/s;oy=cl((2400-see)*.46,0,2400-see)};
 D.pos=(i,z)=>[(CX[i]-540)*s+W/2,(Y-(z+1.3-1.5)*K-oy)*s];          // 頭の上の、画面での場所
 D.ceil=()=>(CE-oy)*s;D.desk=()=>(1815-oy)*s;D.s=()=>s;
 D.hit=(x,y,z,ok)=>{let b=-1,bd=1e9;for(let i=0;i<4;i++){if(!ok(i))continue;const[hx,hy]=D.pos(i,z(i)),dx=Math.abs(x-hx)/s,dy=(y-hy)/s;if(dx<190&&dy>-150&&dy<900&&dx<bd){bd=dx;b=i}}return b};
 D.bump=i=>{shake=1;for(let k=0;k<26;k++)dust.push([CX[i]+(Math.random()-.5)*260,CE+Math.random()*8,(Math.random()-.5)*90,Math.random()*60,1+Math.random()*3.2,1.2+Math.random()*1.4])};
 /* 1人ぶん。下のほう（すね）は、横に細く切って、ずらしながら描く */
 function man(n,h,f,x,y,rot,px,py,sw,al){const M=SPR[n],im=I[n],b=M[h+'n'],q=M[h+'_'+f]||M[h+'_n'];g.save();g.globalAlpha=al;g.translate(x+px,y+py);g.rotate(rot);g.translate(-px,-py);
  const cut=b[3]*.52|0;g.drawImage(im,b[0],b[1],b[2],cut+2,b[4],b[5],b[2],cut+2);
  const N=Math.ceil((b[3]-cut)/5),st=(b[3]-cut)/N;for(let k=0;k<N;k++){const a=Math.round(cut+k*st),e=Math.round(cut+(k+1)*st),u=(k+.5)/N;const m=Math.min(b[3],e+2)-a;g.drawImage(im,b[0],b[1]+a,b[2],m,b[4]+sw*u*u,b[5]+a,b[2],m)}
  g.drawImage(im,q[0],q[1],q[2],q[3],q[4],q[5],q[2],q[3]);g.restore()}
 /* よったひも（3次ベジェ） */
 function twist(a,b,c,d,w){const p=()=>{g.beginPath();g.moveTo(...a);g.bezierCurveTo(...b,...c,...d)};g.lineCap='butt';g.lineWidth=w+2.5;g.strokeStyle='rgba(40,34,24,.75)';p();g.stroke();g.lineWidth=w;g.strokeStyle='#c9bd9c';p();g.stroke();
  const L=Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1])+Math.hypot(d[0]-c[0],d[1]-c[1]),n=Math.round(L/(w*.62)),B=(k,t)=>{const u=1-t;return u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]};
  g.lineWidth=w*.2;g.strokeStyle='rgba(92,78,52,.8)';g.beginPath();for(let i=1;i<n;i++){const t=i/n,x=B(0,t),y=B(1,t),q=Math.atan2(B(1,t+.01)-y,B(0,t+.01)-x),h=w/2,e=w*.38,C=Math.cos(q),S=Math.sin(q);g.moveTo(x-C*e+S*h,y-S*e-C*h);g.lineTo(x+C*e-S*h,y+S*e+C*h)}g.stroke()}
 const face=(i,base,lip,t)=>lip>=4?'a':lip>=2?'b':(t%(blink[i]+2.4)<.13&&base!=='u'&&base!=='z')?'k':base;
 /* st={p:[{z,st,t,top,lip}], boss:{lip,w}} */
 D.draw=(dt,st)=>{T+=dt;shake=Math.max(0,shake-dt*3.2);if(!D.ready())return;g.setTransform(R*s,0,0,R*s,(W/2-540*s)*R,-oy*s*R);if(shake)g.translate(0,Math.sin(T*70)*shake*shake*5);
  g.drawImage(I.heya,0,0);
  for(let i=0;i<4;i++)if(st.p[i].hole){const a=SPR.ana[i];g.drawImage(I.ana,a[0],a[1],a[2],a[3],a[4],a[5],a[2],a[3])}
  /* 部長とひも */
  {const bz=(st.boss.z||0)*KB,by=Math.sin(T*.9)*9-bz,br=Math.sin(T*.63)*.028,bx=Math.sin(T*.5)*7,wx=540+bx,wy=Y-.05*KB+by+34;
   twist([wx-4,wy],[wx-10+Math.sin(T*.7)*12,wy+210],[560+Math.sin(T*.55)*10,1500],[556,1760],11);
   man('bucho','',face(4,'n',st.boss.lip,T),bx,by,br,540,Y-.35*KB,Math.sin(T*1.1)*10,1);
   /* 胴のひも。2まきと、たれた端 */
   g.save();g.translate(540+bx,Y-132+by);g.rotate(br);twist([-63,-5],[-25,12],[25,13],[64,-3],10);twist([-62,7],[-25,25],[25,25],[63,8],10);twist([8,18],[14,34],[6,50],[12,66],8);g.fillStyle='#b9ab88';g.strokeStyle='#4b4436';g.lineWidth=1.5;g.beginPath();g.ellipse(8,16,10,8,.3,0,7);g.fill();g.stroke();g.restore()}
  /* 社員。浮いている人を後に描く */
  const o=[0,1,2,3].sort((a,b)=>st.p[a].z-st.p[b].z);
  for(const i of o){const p=st.p[i],gap=p.top-p.z,a=cl(p.z/.25,0,1),ph=i*1.9+T*(1.15+i*.13);
   if(gap<.3&&!p.hole){g.save();g.globalAlpha=cl((.3-gap)/.3,0,1)*.42;g.translate(CX[i],CE+2);g.scale(1,.2);const q=g.createRadialGradient(0,0,10,0,0,120);q.addColorStop(0,'#1a1712');q.addColorStop(1,'rgba(26,23,18,0)');g.fillStyle=q;g.fillRect(-130,-130,260,260);g.restore()}
   const z=p.hole?p.top+.27:p.z,rot=a*Math.sin(ph)*(p.hole?.02:.045),sw=a*Math.sin(ph*1.7+.6)*(p.hole?46:26)+(p.st==='down'?-20*a:0),sx=a*Math.sin(ph*.8)*7+(i===0?6:i===3?-6:0)*a;
   g.save();if(p.hole){g.beginPath();g.rect(-200,CUT+4,1500,2400);g.clip()}
   const f=face(i,p.face||'n',p.lip,T+i*1.3),hi=z>.5;
   if(!hi)man(NM[i],'l',f,sx,-(z-ZL)*K,rot,CX[i],Y-(ZL+.7-1.5)*K,sw,1);
   else man(NM[i],'h',f,sx,-(z-ZH)*K,rot,CX[i],Y-(ZH+.7-1.5)*K,sw,1);g.restore()}
  g.drawImage(I.tsukue,0,SPR.tsukue[1]);
  for(const d of dust){d[5]-=dt;d[3]+=dt*330;d[0]+=d[2]*dt;d[1]+=d[3]*dt;g.globalAlpha=cl(d[5],0,1)*.9;g.fillStyle='#e9e7df';g.fillRect(d[0],d[1],d[4]*1.6,d[4]*1.3)}g.globalAlpha=1;dust=dust.filter(d=>d[5]>0&&d[1]<1700)};
 return D};
})();
