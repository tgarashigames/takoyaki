/* 絵。three.js で、行列の50人と係員と通路を描く。見た目だけで、決まりは sim.js が持つ。
   なおしたら src/build.sh で ../gl.js を作り直す。写真や素材は使わず、形も模様もここで作る（読みこみを軽くするため）。
   向き: 行列は -z が先頭。係員は +z の端から押す。カメラは +x 側にいる（画面では左が係員、右が先頭） */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,HemisphereLight,DirectionalLight,Mesh,Group,MeshStandardMaterial,MeshBasicMaterial,
 PlaneGeometry,BoxGeometry,SphereGeometry,CapsuleGeometry,LatheGeometry,CylinderGeometry,TorusGeometry,BufferGeometry,Float32BufferAttribute,CanvasTexture,
 SRGBColorSpace,ACESFilmicToneMapping,PCFSoftShadowMap,RepeatWrapping,Vector2,Vector3,Matrix4,WebGLRenderTarget,PMREMGenerator,UnsignedByteType} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const N=50,rng=(a=>()=>{a=a*16807%2147483647;return a/2147483647})(20270101),R=(a,b)=>a+(b-a)*rng(),pick=a=>a[rng()*a.length|0];
const cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const dk=(c,k)=>{const i=c.indexOf(':');return c.slice(0,i+1)+new Color(c.slice(i+1)).multiplyScalar(k).getStyle()};

/* ---- 形を1つにまとめる。色と素材の番号は頂点に塗る。色は「素材:色」で書く ---- */
const MT={s:0,w:1,p:2,h:3,l:4,k:5,c:6,t:7}; // 肌 毛織り ダウン 髪 革・樹脂 編み物 格子 ズボン
function merge(parts,ao){const P=[],Nn=[],C=[],M=[],I=[];let o=0;const c=new Color();
 for(const [g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1] of parts){
  const h=g.clone();h.scale(sx,sy,sz);if(rx)h.rotateX(rx);if(rz)h.rotateZ(rz);if(ry)h.rotateY(ry);h.translate(x,y,z);
  const p=h.attributes.position,n=h.attributes.normal,i0=col.indexOf(':'),m=MT[col.slice(0,i0)];c.set(col.slice(i0+1));
  for(let i=0;i<p.count;i++){const k=ao?ao(p.getX(i),p.getY(i),p.getZ(i)):1;P.push(p.getX(i),p.getY(i),p.getZ(i));Nn.push(n.getX(i),n.getY(i),n.getZ(i));C.push(c.r*k,c.g*k,c.b*k);M.push(m)}
  if(h.index)for(const i of h.index.array)I.push(i+o);else for(let i=0;i<p.count;i++)I.push(i+o);o+=p.count}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('normal',new Float32BufferAttribute(Nn,3));g.setAttribute('color',new Float32BufferAttribute(C,3));g.setAttribute('mt',new Float32BufferAttribute(M,1));g.setIndex(I);return g}
const cap=(r,l,a=3,b=8)=>new CapsuleGeometry(r,l,Math.min(a,4),b),box=(x,y,z)=>new BoxGeometry(x,y,z),lathe=(p,s=18)=>new LatheGeometry(p.map(q=>new Vector2(q[0],q[1])),s);
const S=new SphereGeometry(1,10,8),s8=new SphereGeometry(1,8,6);
const warp=(g,f)=>{const p=g.attributes.position,v=[0,0,0];for(let i=0;i<p.count;i++){v[0]=p.getX(i);v[1]=p.getY(i);v[2]=p.getZ(i);f(v);p.setXYZ(i,v[0],v[1],v[2])}g.computeVertexNormals();return g};

/* ---- 布、髪、肌の質感 ---- */
const vm=new MeshStandardMaterial({vertexColors:true,roughness:.85,envMapIntensity:.55});
vm.onBeforeCompile=sh=>{
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float mt;varying float vM;varying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=mt;vO=position;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying float vM;varying vec3 vO;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gH,gR;`).replace('#include <color_fragment>',`#include <color_fragment>
int m=int(vM+.5);vec3 q=vO;gH=0.;gR=.85;
if(m==0){gR=.52;diffuseColor.rgb*=.96+.07*n3(q*60.);}
else if(m==1||m==6){float d=n3(q*vec3(15.,4.5,15.)+3.);gH=d*.02+n3(q*vec3(30.,11.,30.))*.006;diffuseColor.rgb*=.86+.2*d+.13*(n3(q*420.)-.5);gR=.94;
 if(m==6){vec2 u=vec2(q.x+q.z,q.y)*11.;vec2 a=smoothstep(.36,.4,abs(fract(u)-.5));vec2 b=smoothstep(.47,.48,abs(fract(u+.25)-.5));diffuseColor.rgb*=mix(1.,.55,.5*(a.x+a.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.62,.4),.5*max(b.x,b.y));}}
else if(m==2){float y=q.y*11.5+.16*sin(atan(q.x,q.z)*3.);float f=abs(sin(y*3.14159));gH=sqrt(f)*.016+n3(q*vec3(36.,20.,36.))*.007*(1.1-f);diffuseColor.rgb*=.72+.36*sqrt(f);gR=.42;}
else if(m==3){float a=atan(q.x,q.z-.01);float f=n3(vec3(a*26.,q.y*7.,1.))*.6+n3(vec3(a*70.,q.y*9.,5.))*.4;gH=f*.0016;diffuseColor.rgb*=.66+.75*f;gR=.46;}
else if(m==4){gR=.36;diffuseColor.rgb*=.94+.1*n3(q*40.);}
else if(m==5){float r=sin((abs(q.x)>abs(q.z)?q.z:q.x)*330.);float v=sin(q.y*300.);float k=1.-smoothstep(.002,.006,fwidth(q.y)+fwidth(q.x)+fwidth(q.z));gH=(r*.0016+v*.0008)*k;diffuseColor.rgb*=.9+.14*r*k;gR=.96;}
else{float d=n3(q*vec3(18.,6.5,18.)+9.)+.5*n3(vec3(q.x*12.,q.y*26.,q.z*12.))*smoothstep(.55,.1,q.y);gH=d*.013;diffuseColor.rgb*=.84+.2*d;gR=.88;}`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;')
 .replace('#include <normal_fragment_maps>',`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec2 dh=clamp(vec2(dFdx(gH),dFdy(gH)),-.01,.01);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dh.x*r1+dh.y*r2);vec3 nn=abs(dt)*normal-gr*.9;float nl=length(nn);if(nl>1e-9)normal=nn/nl;}`)
 .replace('#include <opaque_fragment>',`{float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);if(vM<.5)outgoingLight+=diffuseColor.rgb*vec3(.5,.16,.1)*rim*.5;else if(vM<1.5||vM>4.5)outgoingLight+=diffuseColor.rgb*rim*.5;}
#include <opaque_fragment>`)};

/* ---- 頭の形。顔の絵も同じ形に貼る ---- */
const HX=.1,HY=.136,HZ=.112;
function skull(v,k=1){let[x,y,z]=v;const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l;
 const jaw=ss(.05,-1,y);let X=x*(1-.27*jaw*jaw-.05*ss(.5,1,y)),Z=z*(1-.1*jaw);if(z<0)Z*=1-.1*ss(.55,1,-z)*(1-jaw)+.04*ss(-.55,-.85,y);else Z*=1.06;
 if(z<-.2){const d=ss(.22,0,Math.abs(y-.1))*ss(.7,.2,Math.abs(Math.abs(x)-.38)*2.2);Z+=.055*d}
 v[0]=X*HX*k*l;v[1]=(y*(y<0?1.03:.98)*HY)*k*l+.12;v[2]=Z*HZ*k*l}
const skullG=warp(new SphereGeometry(1,20,14),v=>skull(v));
const faceG=warp(new SphereGeometry(1,18,14,Math.PI*1.5-.95,1.9,.62,1.72),v=>skull(v,1.006));

/* ---- 顔の絵。0ふつう 1うっすら嫌 2苦しい 3限界。口は、とじた絵とあいた絵 ---- */
function face(kind,ex,open){const K=1.5,c=document.createElement('canvas');c.width=c.height=256*K;const g=c.getContext('2d');g.scale(K,K);g.lineCap='round';g.lineJoin='round';
 const ink='#2a1b16',f=kind==='f',o=kind==='o';g.strokeStyle=g.fillStyle=ink;
 const L=(w,...p)=>{g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);if(p.length===4)g.lineTo(p[2],p[3]);else g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()};
 const glow=(x,y,rx,ry,col,a)=>{g.save();g.translate(x,y);g.scale(rx,ry);const r=g.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,`rgba(${col},${a})`);r.addColorStop(1,`rgba(${col},0)`);g.fillStyle=r;g.fillRect(-1,-1,2,2);g.restore();g.fillStyle=ink};
 const red=[.16,.16,.42,.72][ex];for(const d of[-1,1]){glow(128+d*62,162,46,34,'205,70,52',red);glow(128+d*45,112,36,28,'110,55,40',.3);glow(128+d*15,150,15,34,'120,60,40',.16)}
 glow(128,178,24,8,'95,42,30',.4);glow(128,222,34,11,'120,62,44',.3);if(!f)glow(128,212,66,34,'72,66,70',o?.16:.14);
 for(const d of[-1,1]){const x=128+d*46,by=o?80:84;
  // まゆ: 毛を1本ずつ
  const B=[[by,by-9,by+2],[by-7,by-7,by+9],[by-2,by-14,by+14],[by+10,by-8,by+20]][ex],n=f?16:22;g.strokeStyle=o?'#6d655f':ink;
  for(let i=0;i<n;i++){const t=i/(n-1),u=1-t,xx=x+d*mix(-24,25,t),yy=u*u*B[2]*0+u*u*B[0]+2*u*t*B[1]+t*t*B[2];/* 内側→外側 */const yin=u*u*(ex===2||ex===3?B[2]*0+B[0]:B[0])+2*u*t*B[1]+t*t*B[2];L(f?2.4:3.6,xx,yin+3,xx+d*6,yin-(f?2:5)*(1-t*.6))}
  g.strokeStyle=ink;
  if(ex<2||(ex===2&&d<0)){const h=[12.5,8.5,5][ex],y=118;g.save();g.beginPath();g.moveTo(x-20,y+1);g.quadraticCurveTo(x,y-h*1.7,x+20,y+(d>0?-1:1));g.quadraticCurveTo(x,y+h*1.25,x-20,y+1);g.closePath();g.fillStyle='#f4efe8';g.fill();g.clip();
   const ix=x+(ex===1?4:0);g.fillStyle='#4a2e20';g.beginPath();g.arc(ix,y-1,10.5,0,7);g.fill();g.fillStyle='#120b09';g.beginPath();g.arc(ix,y-1,5.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ix+3.5,y-5,2.8,0,7);g.fill();g.fillStyle='rgba(60,30,25,.3)';g.fillRect(x-24,y-24,48,24-h*.55);g.restore();
   L(f?4.6:3.6,x-20,y+1,x,y-h*1.75,x+20,y);L(1.6,x-15,y+h*.7+2,x,y+h*.95+2,x+16,y+h*.6+2);g.globalAlpha=.45;L(2,x-17,y-h-5,x,y-h*1.75-6,x+18,y-h-5);g.globalAlpha=1;
   if(f)for(let i=0;i<4;i++)L(2.2,x+d*(10+i*3.4),y-h*.75+i*2.2,x+d*(14+i*4.4),y-h*.75-6+i*2.4)}
  else if(ex===2){L(5,x-19,119,x,110,x+19,120);L(3,x-13,128,x,132,x+13,128)}
  else{L(5.5,x-d*17,118,x+d*16,107);L(5.5,x-d*17,118,x+d*16,129);g.globalAlpha=.5;L(2.4,x+d*20,110,x+d*28,106);L(2.4,x+d*20,126,x+d*28,131);g.globalAlpha=1}
  if(ex>0){g.globalAlpha=.35;L(2.6,x-15,140,x,145,x+14,139);g.globalAlpha=1}
  if(kind==='g'){g.lineWidth=4.5;g.strokeStyle='#22252a';g.fillStyle='rgba(215,235,245,.16)';g.beginPath();g.roundRect(x-30,94,60,46,15);g.fill();g.stroke();g.strokeStyle=ink}
  if(o||ex>=2){g.globalAlpha=o?.42:.3;L(2.6,128+d*30,168,128+d*47,182,128+d*46,202);if(o){L(2,x+d*26,112,x+d*36,108);L(2,x+d*26,118,x+d*37,120)}g.globalAlpha=1}}
 if(kind==='g'){g.strokeStyle='#22252a';L(4.5,113,110,128,105,143,110);g.strokeStyle=ink}
 if(o||ex>=2){g.globalAlpha=.34;L(2.6,98,52,128,47,158,52);L(2.2,104,62,128,58,152,62);g.globalAlpha=1}
 if(ex>=1)for(const d of[-1,1]){g.globalAlpha=.4;L(2.6,128+d*7,92,128+d*5,82,128+d*8,76);g.globalAlpha=1}
 const lip=f?'176,72,66':'158,86,72';
 if(open&&ex<3){const h=[11,8,10][ex],y=199;g.fillStyle='#45150f';g.beginPath();g.ellipse(128,y,[17,14,19][ex],h,0,0,7);g.fill();g.fillStyle='#f3ece2';g.beginPath();g.ellipse(128,y-h*.62,11,3.2,0,0,7);g.fill();g.fillStyle='#b5544c';g.beginPath();g.ellipse(128,y+h*.6,10,h*.34,0,0,7);g.fill();g.strokeStyle=`rgb(${lip})`;g.lineWidth=4;g.beginPath();g.ellipse(128,y,[18,15,20][ex],h+1,0,0,7);g.stroke();g.strokeStyle=ink}
 else if(ex<3){const q=[[108,195,200,148,195],[109,202,191,149,201],[100,201,188,156,198]][ex],[x0,y0,ym,x1,y1]=q;g.fillStyle=`rgba(${lip},.75)`;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(118,ym-10,128,ym-5);g.quadraticCurveTo(138,ym-10,x1,y1);g.quadraticCurveTo(128,ym+17,x0,y0);g.fill();g.strokeStyle='#5d241d';if(ex===2){L(3.4,x0,y0,114,ym-3,128,198);L(3.4,128,198,142,206,x1,y1)}else L(3.4,x0,y0,128,ym,x1,y1);g.strokeStyle=ink}
 else{const h=open?33:25;g.fillStyle='#f6f0e6';g.strokeStyle=`rgb(${lip})`;g.lineWidth=5;g.beginPath();g.roundRect(97,198-h/2,62,h,11);g.fill();g.stroke();g.strokeStyle='#8b5a4e';for(const x of[109,121,135,147])L(1.8,x,200-h/2,x,196+h/2);L(open?6:2.2,100,198,156,198);g.strokeStyle=ink}
 if(ex>=2)for(const[x,y]of ex===3?[[40,78],[216,98],[206,62]]:[[216,80]]){const w=g.createLinearGradient(x-8,y,x+8,y);w.addColorStop(0,'rgba(190,226,240,.85)');w.addColorStop(1,'rgba(240,252,255,.95)');g.fillStyle=w;g.strokeStyle='rgba(70,130,160,.7)';g.lineWidth=1.8;g.beginPath();g.moveTo(x,y-15);g.quadraticCurveTo(x+12,y+8,x,y+11);g.quadraticCurveTo(x-12,y+8,x,y-15);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(x+2.5,y+2,2.2,0,7);g.fill()}
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;return new MeshStandardMaterial({map:t,transparent:true,roughness:.5,envMapIntensity:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}
const FM={},fmat=(k,e,o=0)=>FM[k+e+o]||(FM[k+e+o]=face(k,e,o));
for(const k of['m','f','g','o'])for(const e of[0,1,2,3])for(const o of[0,1])fmat(k,e,o);

/* ---- 人をつくる ---- */
const SK=['#eab893','#dca47c','#efc5a2','#cf9169','#e3ab83'],HR=['#1b1716','#2a1d18','#3d281d','#14141a','#50331f'];
const CO=['#25304a','#55585c','#a87d4b','#7a2a30','#28463a','#8b8f97','#c4b18d','#1b1d22','#3f5473','#a04f33','#cdbfa8','#4e3c2b'],PF=['#1f2733','#8e2f2a','#39533f','#c98b2e','#2d5078','#5f6166','#191a1e'],TR=['#22242a','#33425c','#4a4133','#292d37','#67604f'];
function hand(q,skin,x,y,z,k){q.push([cap(.026,.03,3,8),skin,x,y,z,0,0,0,.72,1,1.2]);for(let i=0;i<4;i++)q.push([cap(.0085,.036,2,5),skin,x+k*.004,y-.05+Math.abs(i-1.3)*.004,z-.024+i*.0155,-.12+i*.05,0,-k*.14]);q.push([cap(.01,.03,2,5),skin,x-k*.006,y-.012,z-.036,.55])}
function shoe(q,o,x,z=-.04,rx=0,y=0){const sole=o.sneak?'l:#e9e6de':'l:#15110f';q.push([S,o.shoe,x,y+.052,z,rx,0,0,.05,.05,.122]);q.push([S,o.shoe,x,y+.082,z+.05,rx,0,0,.045,.05,.06]);q.push([cap(.046,.15,3,10),sole,x,y+.016,z-.004,Math.PI/2+rx,0,0,1.06,1,.36])}
function body(o){const q=[],c=o.coat,t=o.pants,puff=c[0]==='p',b=puff?1.09:1;
 for(const x of[-.083,.083]){
  if(o.skirt)q.push([lathe([[0,.05],[.034,.06],[.036,.14],[.053,.32],[.046,.44],[.062,.7],[0,.72]],12),o.tights,x,0,.005]);
  else q.push([lathe([[0,.07],[.063,.07],[.066,.085],[.061,.1],[.063,.3],[.066,.46],[.078,.66],[.088,.86],[0,.88]],14),t,x,0,.005,0,0,0,.96,1,1.1]);
  shoe(q,o,x)}
 const hem=o.long?.5:.79,pr=o.long?[[0,hem+.015],[.208,hem],[.214,hem+.02],[.2,.72],[.186,.96],[.178,1.07],[.19,1.2],[.199,1.3],[.186,1.37],[.14,1.42],[.075,1.455],[0,1.46]]:[[0,hem+.015],[.196,hem],[.204,hem+.02],[.198,.9],[.182,1.03],[.19,1.18],[.2,1.3],[.186,1.37],[.14,1.42],[.075,1.455],[0,1.46]];
 q.push([lathe(pr.map(p=>[p[0]*b,p[1]]),26),c,0,0,0,0,0,0,1.06,1,.72]);
 const trim=dk(c,.66),btn='l:#2a2019';
 if(puff){q.push([new TorusGeometry(.078,.034,7,16),c,0,1.445,.008,Math.PI/2+.12,0,0,1.05,1,1]);q.push([box(.014,hem>.6?.6:.85,.01),'l:#9a9a98',0,1.1,-.147]);if(o.hood){q.push([S,c,0,1.43,.13,.5,0,0,.13,.1,.07]);q.push([new TorusGeometry(.1,.02,6,16),'k:#b9a88c',0,1.455,.115,Math.PI/2-.5,0,0,1.1,.8,1])}}
 else{q.push([new TorusGeometry(.072,.021,6,18),trim,0,1.45,.004,Math.PI/2+.16,0,0,1.04,1.02,1.5]);
  for(const k of[-1,1]){q.push([box(.055,.2,.012),trim,k*.045,1.32,-.139,-.1,0,-k*.34]);q.push([box(.012,.03,.1),trim,k*.204,.99,-.03,0,0,k*.05])}
  q.push([box(.008,hem>.6?.5:.72,.008),trim,.022,hem>.6?1.03:.9,-.139]);for(let i=0;i<3;i++)q.push([s8,btn,-.02,1.17-i*.13,-.137,0,0,0,.012,.012,.006]);
  q.push([box(.008,.3,.008),trim,0,hem+.17,.15]);if(o.long){q.push([box(.17,.035,.012),trim,0,1.07,.132]);for(const k of[-1,1])q.push([s8,btn,k*.065,1.07,.141,0,0,0,.011,.011,.006])}
  q.push([cap(.055,.06,3,10),'t:'+o.shirt,0,1.43,-.03,0,0,0,1,1,.95]);if(o.tie)q.push([box(.03,.2,.008),'l:'+o.tie,0,1.34,-.135,-.15])}
 if(o.skirt&&!o.long)q.push([warp(lathe([[0,.52],[.222,.5],[.232,.515],[.18,.86],[0,.87]],32),v=>{const a=Math.atan2(v[0],v[2]),k=1+.035*Math.sin(a*16)*ss(.86,.5,v[1]);v[0]*=k;v[2]*=k}),o.skc,0,0,0,0,0,0,1,1,.76]);
 for(const k of[-1,1]){const ar=puff?1.16:1;q.push([cap(.057*ar,.2,5,12),c,k*.226,1.225,.008,.06,0,k*.13]);q.push([cap(.05*ar,.19,5,12),c,k*.252,1.0,-.014,.2,0,k*.03]);q.push([S,c,k*.187,1.335,.004,0,0,0,.07*ar,.06*ar,.068*ar]);
  q.push([new TorusGeometry(.043*ar,.011,5,14),trim,k*.256,.888,-.036,Math.PI/2+.2]);hand(q,o.skin,k*.259,.838,-.045,k)}
 q.push([cap(.047,.08,3,12),o.skin,0,1.475,.006]);
 if(o.scarf){q.push([new TorusGeometry(.078,.04,9,20),o.scarf,0,1.462,.004,Math.PI/2+.1,0,0,1.02,1,1.15]);q.push([new TorusGeometry(.083,.03,8,20),dk(o.scarf,.86),0,1.492,0,Math.PI/2-.14,0,.1,1,1,1.1]);q.push([box(.09,.34,.028),o.scarf,.07,1.28,.155,-.07,0,.05]);for(let i=0;i<7;i++)q.push([cap(.005,.03,2,4),o.scarf,.045+i*.0125,1.092,.165])}
 if(o.pack){const d=dk(o.pack,.7);q.push([cap(.125,.2,5,14),o.pack,0,1.17,.19,0,0,0,1.06,1,.66]);q.push([cap(.085,.1,4,12),d,0,1.06,.268,0,0,Math.PI/2,1,1,.46]);q.push([box(.2,.008,.01),'l:#a8a8a4',0,1.12,.293]);q.push([new TorusGeometry(.035,.008,5,12),d,0,1.405,.17]);q.push([new TorusGeometry(.14,.007,4,20,Math.PI),'l:#15161a',0,1.2,.245]);for(const k of[-1,1]){q.push([box(.04,.36,.014),d,k*.115,1.2,-.138,-.06]);q.push([box(.042,.016,.25),d,k*.115,1.39,.03,.1])}q.push([cap(.028,.1,3,10),'l:#7fb0bd',.155,1.02,.2])}
 if(o.tote){q.push([warp(box(.07,.27,.3).clone(),v=>{v[0]*=1-.5*ss(0,.14,v[1])}),o.tote,.318,.64,-.03]);for(const k of[-1,1])q.push([new TorusGeometry(.066,.007,5,14,Math.PI),dk(o.tote,.7),.318+k*.012,.77,-.03,0,Math.PI/2,0,1,1.15,1]);q.push([box(.004,.05,.09),'l:#d9cfb8',.3545,.63,-.03])}
 return merge(q,(x,y)=>.5+.5*ss(-.1,.85,y))}
/* 髪は、頭の形を少しふくらませて、生えぎわより下を頭の中へ沈めたもの */
function hairG(st){const wig=(a,b)=>Math.sin(a*9+1)*.05+Math.sin(a*23)*.03;return warp(new SphereGeometry(1,28,18),v=>{let[x,y,z]=v;const a=Math.atan2(x,-z),A=Math.abs(a);/* 0=前 */
  let line=st==='long'?mix(.4,-.8,ss(.85,1.6,A)):st==='bob'?mix(.36,-.95,ss(.8,1.25,A)):st==='bun'||st==='pony'?mix(.62,-.42,ss(.6,2.1,A)):mix(.5,-.52,ss(.72,2.2,A));if(st==='side')line=mix(.62,.5,A/3)+.3*Math.sin(a);if(st==='bald')line=99;
  line+=wig(a);let on=ss(line-.09,line+.07,y);if(st==='bald'){on=ss(.8,1.35,A)*ss(.34,.16,y)*ss(-.62,-.45,y)}
  const vol=st==='bob'?1.17+.06*ss(0,-.6,y):st==='long'?1.14:st==='bald'?1.06:st==='bun'||st==='pony'?1.07:1.11+.05*ss(.2,.9,y);
  skull(v,mix(.9,vol+.014*Math.sin(a*17+y*5),on))})}
const HG={};for(const k of['bob','long','bun','pony','short','side','bald'])HG[k]=hairG(k);
function head(o){const q=[[skullG,o.skin]],h=o.hair;
 q.push([S,o.skin,0,.106,-.112,.35,0,0,.0135,.027,.015]);q.push([s8,o.skin,0,.094,-.119,0,0,0,.0165,.0125,.0145]);for(const k of[-1,1]){q.push([s8,o.skin,k*.011,.092,-.113,0,0,0,.0095,.0085,.011]);
  q.push([S,o.skin,k*.101,.11,.006,0,k*.35,0,.011,.032,.021]);q.push([new TorusGeometry(.019,.005,5,12),dk(o.skin,.86),k*.107,.114,.006,0,Math.PI/2+k*.35,0,1,1.35,1])}
 const half=(a)=>new SphereGeometry(1,24,12,0,6.2832,0,a),st=o.style;
 if(st==='cap'){q.push([HG.short,h,0,-.004,0,0,0,0,.97,.95,.97]);q.push([half(1.5),o.hat,0,.15,.004,0,0,0,.117,.123,.128]);q.push([new TorusGeometry(.117,.006,5,24),dk(o.hat,.75),0,.158,.004,Math.PI/2,0,0,1,1.09,1]);q.push([S,o.hat,0,.16,-.135,.14,0,0,.082,.008,.082]);q.push([s8,o.hat,0,.274,.004,0,0,0,.011,.007,.011])}
 else if(st==='knit'){q.push([HG.short,h,0,-.006,0,0,0,0,.97,.95,.97]);q.push([half(1.6),o.hat,0,.155,.008,-.12,0,0,.121,.135,.129]);q.push([new TorusGeometry(.117,.021,8,26),dk(o.hat,.82),0,.166,.002,Math.PI/2-.1,0,0,1,1.08,1.2]);for(let i=0;i<9;i++)q.push([s8,o.hat,Math.sin(i*2.4)*.017,.302+Math.cos(i*3.7)*.013,.022+Math.cos(i*2.4)*.017,0,0,0,.021,.021,.021])}
 else{q.push([HG[st],h]);
  if(st==='long')q.push([warp(cap(.1,.22,6,18),v=>{const a=Math.atan2(v[0],v[2]);const k=1+.05*Math.sin(a*11);v[0]*=k*1.05;v[2]*=k*.42}),h,0,-.03,.082]);
  if(st==='bun'){q.push([S,h,0,.238,.082,0,0,0,.052,.047,.05]);q.push([new TorusGeometry(.03,.008,5,14),o.hat,0,.215,.066,.9])}
  if(st==='pony'){q.push([warp(cap(.034,.2,6,12),v=>{v[2]+=.9*v[1]*v[1];const k=ss(-.15,.05,v[1]);v[0]*=.45+.6*k}),h,0,.05,.15,.16]);q.push([new TorusGeometry(.021,.008,5,12),o.hat,0,.17,.133,.5])}}
 return merge(q)}
function person(i){const f=rng()<.48,old=rng()<.2,puff=rng()<.3,o={skin:'s:'+pick(SK),hair:'h:'+(old?pick(['#8f8f8d','#c4c2bc','#6f6e70']):pick(HR)),pants:'t:'+pick(TR)};
 o.sneak=rng()<.4;o.shoe='l:'+(o.sneak?pick(['#d9d5cb','#3c4a63','#7b2e2b','#26282c']):pick(['#16110f','#3b241a','#221b1a']));o.shirt=pick(['#e8e6e0','#c7d3de','#3a3f4a','#d8c9ae']);
 o.coat=puff?'p:'+PF[(i*3+(rng()*2|0))%PF.length]:(rng()<.14?'c:':'w:')+CO[(i*5+(rng()*3|0))%CO.length];o.hood=rng()<.65;
 o.skirt=f&&rng()<.4;o.skc=(rng()<.4?'c:':'t:')+pick(['#5d3a34','#2d3546','#6b6258','#3c4a3c']);o.tights='t:'+pick(['#1c1b20','#2b2630','#4a3b38']);o.long=!puff&&rng()<.5;if(!o.skirt&&!f&&!puff&&rng()<.4)o.tie=pick(['#7a2430','#26406b','#4f5b3a']);
 if(rng()<.34)o.scarf='k:'+pick(['#a82e28','#d3a032','#34627f','#dcd3bf','#47684a','#6a4565']);
 if(rng()<.3)o.pack='l:'+pick(['#202329','#31506c','#7f3528','#47563a']);else if(rng()<.38)o.tote='l:'+pick(['#5a3b28','#1e1f24','#c9b995','#8a352f']);
 o.hat='k:'+pick(['#26324a','#8e3a33','#cfc8b6','#39453a','#c8953a']);
 o.style=f&&old?pick(['bun','short','knit']):f?pick(['bob','long','bun','pony','long','knit']):old?pick(['bald','short','cap']):pick(['short','side','short','cap','knit']);if(o.style==='cap')o.hat='w:'+o.hat.slice(2);
 const g=new Group();g.rotation.order='YXZ';const b=new Mesh(body(o),vm),hd=new Group(),hm=new Mesh(head(o),vm);b.castShadow=hm.castShadow=b.receiveShadow=hm.receiveShadow=true;
 const kind=old?'o':f?'f':rng()<.35?'g':'m',fm=new Mesh(faceG,fmat(kind,0));hd.add(hm,fm);
 const hp=new Group(),nk=new Mesh(merge([[cap(.043,.2),o.skin,0,0,0,0,0,Math.PI/2+.25]]),vm);nk.visible=false;hp.add(hd,nk);hp.position.y=1.5;g.add(b,hp);g.traverse(a=>a.layers.enable(1));
 return{g,f,hd,hp,nk,pk:0,fm,kind,h:f?R(.88,.97):R(.96,1.07),w:1,thr:rng(),ph:R(0,6.28),side:R(-.035,.035),ex:0,yaw:0,st:'q',t:0}}

/* ---- 係員 ---- */
function staff(){const navy='w:#18264a',gold='l:#d9a520',wh='t:#f4f4f0',q=[],g=new Group(),o={shoe:'l:#0d0d10'};
 const lq=[];for(const[x,z,rx]of[[-.09,-.05,.16],[.09,.2,-.36]]){lq.push([lathe([[0,-.37],[.066,-.37],[.068,-.35],[.066,-.1],[.07,.04],[.084,.24],[.092,.42],[0,.44]],16),'t:#18264a',x,.43,z,rx,0,0,.98,1,1.1]);lq.push([box(.004,.74,.012),gold,x+Math.sign(x)*.074,.45,z,rx])}
 shoe(lq,o,-.09,-.15);shoe(lq,o,.09,.35,-.3,.02);const legs=new Mesh(merge(lq,(x,y)=>.55+.45*ss(0,.8,y)),vm);
 q.push([lathe([[0,-.09],[.2,-.1],[.208,-.08],[.2,.02],[.184,.2],[.194,.36],[.206,.48],[.19,.56],[.14,.615],[.075,.65],[0,.655]],26),navy,0,0,0,0,0,0,1.06,1,.72]);
 q.push([lathe([[0,0],[.19,0],[.19,.045],[0,.045]],26),'l:#0b0e16',0,.15,0,0,0,0,1.07,1,.76]);q.push([box(.055,.05,.012),gold,0,.172,-.148]);
 for(let i=0;i<4;i++)q.push([s8,gold,0,.5-i*.09,-.143,0,0,0,.012,.012,.007]);q.push([box(.008,.58,.008),dk(navy,.55),.03,.33,-.128]);
 q.push([new TorusGeometry(.066,.02,7,18),navy,0,.645,0,Math.PI/2+.12,0,0,1.04,1,1.4]);q.push([new TorusGeometry(.055,.012,6,18),wh,0,.668,-.002,Math.PI/2+.12]);
 for(const k of[-1,1]){q.push([S,navy,k*.19,.51,-.02,0,0,0,.075,.066,.075]);q.push([box(.075,.012,.05),gold,k*.18,.573,-.005,0,0,-k*.25]);
  q.push([cap(.057,.2,5,12),navy,k*.205,.485,-.15,Math.PI/2+.16]);q.push([cap(.05,.2,5,12),navy,k*.2,.475,-.36,Math.PI/2-.1]);q.push([new TorusGeometry(.05,.007,5,16),gold,k*.197,.487,-.445]);
  q.push([lathe([[0,0],[.045,0],[.05,.055],[0,.055]],14),wh,k*.195,.492,-.52,Math.PI/2]);q.push([cap(.032,.035,4,10),wh,k*.192,.51,-.545,-.15,0,0,1.25,1,.6]);for(let i=0;i<4;i++)q.push([cap(.0105,.045,3,6),wh,k*.192+(i-1.5)*.021,.57-Math.abs(i-1.6)*.006,-.556,-.1,0,-(i-1.5)*.09]);q.push([cap(.0115,.035,3,6),wh,k*.192-k*.047,.515,-.55,-.1,0,k*.75])}
 q.push([lathe([[0,0],[.066,0],[.067,.1],[0,.1]],18),'l:#f2bd12',.205,.47,-.1,Math.PI/2+.16]);q.push([cap(.047,.08,3,12),'s:#dca47c',0,.68,.006]);
 const up=new Group(),m=new Mesh(merge(q),vm),hq=[[skullG,'s:#dca47c'],[HG.short,'h:#1b1716',0,-.004,0,0,0,0,.97,.95,.97],[S,'s:#dca47c',0,.106,-.112,.35,0,0,.0135,.027,.015],[s8,'s:#dca47c',0,.094,-.119,0,0,0,.0165,.0125,.0145],
  [lathe([[0,0],[.118,0],[.12,.045],[.13,.07],[.152,.09],[.15,.102],[.1,.122],[0,.126]],30),navy,0,.172,0,-.1,0,0,1,1,1.04],[lathe([[0,0],[.121,0],[.121,.024],[0,.024]],30),gold,0,.178,0,-.1,0,0,1,1,1.04],[S,'l:#08090d',0,.163,-.128,.3,0,0,.083,.007,.062],[S,gold,0,.226,-.127,-.1,0,0,.017,.02,.007]];
 for(const k of[-1,1]){hq.push([S,'s:#dca47c',k*.101,.11,.006,0,k*.35,0,.011,.032,.021]);hq.push([new TorusGeometry(.019,.005,5,12),'s:#bd8a66',k*.107,.114,.006,0,Math.PI/2+k*.35,0,1,1.35,1])}
 const hd=new Group(),hm=new Mesh(merge(hq),vm);hd.add(hm,new Mesh(faceG,fmat('m',0)));hd.position.y=.7;up.add(m,hd);up.position.y=.8;g.add(legs,up);
 for(const x of[legs,m,hm])x.castShadow=x.receiveShadow=true;g.traverse(a=>a.layers.enable(1));return{g,up,hd,legs}}

/* ---- 通路 ---- */
const tex=(w,h,f,rep,data)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new CanvasTexture(c);if(!data)t.colorSpace=SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(...rep)}return t};
const FONT='"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif',U={uR:{value:null},uM:{value:new Matrix4()},uL:{value:25},uK:{value:1}};
function place(sc){
 const add=(g,m,x,y,z,ry=0,rx=0,sh=0)=>{const a=new Mesh(g,m);a.position.set(x,y,z);a.rotation.set(rx,ry,0);a.receiveShadow=true;a.castShadow=!!sh;sc.add(a);return a},M=(color,roughness=.6,x={})=>new MeshStandardMaterial({color,roughness,envMapIntensity:.7,...x});
 const T=(w,h,f)=>new MeshStandardMaterial({map:tex(w,h,f),roughness:.5,envMapIntensity:.6});
 // 床: みがいた人造石。行列と係員がうっすら映る
 const fl=tex(1024,1024,g=>{g.fillStyle='#bdb7aa';g.fillRect(0,0,1024,1024);for(let i=0;i<9000;i++){g.fillStyle=pick(['#a39c8d','#d3cdbf','#8f8778','#cbbfa9','#b0a897','#77705f','#ded9ce']);const r=rng()<.06?R(5,9):R(1,4);g.beginPath();let a=R(0,6);for(let k=0;k<5;k++){const b=a+k*1.256+R(-.3,.3),x=(i*137.5)%1024,y=(i*61.8+i*i*.013)%1024;g.lineTo(x+Math.cos(b)*r*R(.6,1.2),y+Math.sin(b)*r*R(.6,1.2))}g.fill()}g.strokeStyle='#8b8475';g.lineWidth=3;for(const k of[0,512])g.strokeRect(k,0,512,1024),g.strokeRect(0,k,1024,512)},[7,20]);
 const fm=new MeshStandardMaterial({map:fl,roughness:.34,envMapIntensity:.45});fm.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform mat4 uM;varying vec4 vR;varying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vR=uM*w;}');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uR;uniform float uL,uK;varying vec4 vR;varying vec3 vW;').replace('#include <opaque_fragment>',`{float dx=max(0.,abs(vW.x)-.1),dz=max(0.,max(-vW.z,vW.z-uL));float ao=exp(-(dx*dx*26.+dz*dz*22.));outgoingLight*=1.-.5*ao;outgoingLight*=1.-.34*smoothstep(.6,0.,vW.x+1.9);
   if(uK>0.){vec2 u=vR.xy/vR.w;vec4 r=vec4(0.);for(int i=0;i<9;i++){float a=float(i)*2.4,d=sqrt(float(i)+.3)*.0042;r+=texture2D(uR,u+vec2(cos(a),sin(a)*1.5)*d);}r/=9.;float fr=.16+.5*pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.);outgoingLight=mix(outgoingLight,r.rgb/max(r.a,.001),r.a*fr*uK);}}
#include <opaque_fragment>`)};
 const floor=add(new PlaneGeometry(14,40),fm,0,0,13,0,-Math.PI/2);
 // 壁: つやのあるタイル
 const tile=(w,h,base,v)=>[tex(w,h,(g)=>{const tw=128,th=64;g.fillStyle='#9c9788';g.fillRect(0,0,w,h);for(let y=0;y<h/th;y++)for(let x=-1;x<w/tw+1;x++){const c=new Color(base).offsetHSL(R(-.006,.006),R(-.03,.03),R(-v,v));g.fillStyle=c.getStyle();g.fillRect(x*tw+(y%2)*64+2,y*th+2,tw-4,th-4);g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x*tw+(y%2)*64+2,y*th+2,tw-4,3);g.fillStyle='rgba(60,45,25,.14)';g.fillRect(x*tw+(y%2)*64+2,y*th+th-6,tw-4,4)}}),
   tex(w,h,g=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let y=0;y<h/64;y++)for(let x=-1;x<w/128+1;x++){const X=x*128+(y%2)*64;for(let i=0;i<5;i++){g.fillStyle=`rgb(${60+i*45},${60+i*45},${60+i*45})`;g.fillRect(X+2+i,y*64+2+i,124-i*2,60-i*2)}}},null,1)];
 const wallM=(base,v,rx,ry)=>{const[a,b]=tile(1024,512,base,v);for(const t of[a,b]){t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(rx,ry)}const m=new MeshStandardMaterial({map:a,bumpMap:b,bumpScale:1.2,roughness:.24,envMapIntensity:.75});
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <opaque_fragment>','{float k=.56+.44*smoothstep(-.1,1.1,vW.y);float lamp=.5+.5*cos(vW.z*2.0944);k*=.86+.34*lamp*smoothstep(1.,2.9,vW.y);outgoingLight*=k;}\n#include <opaque_fragment>')};return m};
 const cream=wallM('#e6dfcd',.02,20,4);add(new PlaneGeometry(40,4),cream,-1.9,2,13,Math.PI/2);
 add(new PlaneGeometry(40,.3),wallM('#1f5a49',.025,20,.3*1),-1.893,1.05,13,Math.PI/2);for(const y of[.89,1.21])add(box(.02,.022,40),M('#d8cfb8',.3),-1.885,y,13);
 add(box(.05,.13,40),M('#35332e',.35),-1.875,.065,13);
 // 柱、配管、掲示板、非常ボタン、放送のスピーカー
 for(let z=-.1;z<33;z+=6){add(box(.16,4,.42),M('#cfc7b4',.45),-1.84,2,z,0,0,1);add(box(.18,.9,.44),M('#45443f',.4),-1.84,.45,z)}
 for(const[y,r]of[[2.72,.028],[2.63,.018]])add(new CylinderGeometry(r,r,40,10),M('#b9b3a4',.35,{metalness:.4}),-1.82,y,13,0,Math.PI/2);
 const paper=(w,h,f,y,z)=>{add(box(.03,h+.07,w+.07),M('#8b9093',.3,{metalness:.7}),-1.885,y,z);add(new PlaneGeometry(w,h),T(w*700|0,h*700|0,f),-1.866,y,z,Math.PI/2)};
 const t=(g,s,x,y,px,c='#1d2b4f',w=800)=>{g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font=w+' '+px+'px '+FONT;g.fillText(s,x,y)};
 const man=(g,x,y,k,w,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y-k*1.02,k*.2*w,k*.2,0,0,7);g.fill();g.beginPath();g.roundRect(x-k*.24*w,y-k*.76,k*.48*w,k*.8,k*.12*w);g.fill();g.beginPath();g.roundRect(x-k*.18*w,y,k*.36*w,k*.7,k*.08*w);g.fill()};
 const P1=(g,w,h)=>{g.fillStyle='#fdfbf3';g.fillRect(0,0,w,h);g.fillStyle='#f2bd12';g.fillRect(0,0,w,h*.2);t(g,'お詰めください',w/2,h*.105,w*.118);for(let i=0;i<4;i++)man(g,w*(.2+i*.2),h*.43,w*.13,1,'#1d2b4f');t(g,'▼',w/2,h*.63,w*.09,'#d9412f');for(let i=0;i<4;i++)man(g,w*(.44+i*.04),h*.8,w*.13,.2,'#1d2b4f')};
 const P2=(g,w,h)=>{g.fillStyle='#1f5a49';g.fillRect(0,0,w,h);t(g,'息は',w/2,h*.2,w*.17,'#fff');t(g,'あとで',w/2,h*.37,w*.17,'#fff');g.fillStyle='#fff';g.beginPath();g.arc(w/2,h*.69,w*.25,0,7);g.fill();g.fillStyle='#1f5a49';for(const d of[-1,1])g.fillRect(w/2+d*w*.09-w*.045,h*.665,w*.09,h*.016);g.beginPath();g.arc(w/2,h*.76,w*.03,0,7);g.fill()};
 const P3=(g,w,h)=>{g.fillStyle='#e9eef2';g.fillRect(0,0,w,h);t(g,'前の人との間隔',w/2,h*.16,w*.1);t(g,'0',w*.44,h*.5,w*.56,'#d9412f');t(g,'mm',w*.77,h*.6,w*.13,'#d9412f');t(g,'にご協力ください',w/2,h*.87,w*.09)};
 [[P1,1.45],[P3,.35+2.6],[P2,4.4],[P1,7.9],[P3,10.3],[P2,13.6],[P1,16.3],[P3,19.6],[P2,22.3],[P1,25.3],[P3,27.5]].forEach(([f,z])=>paper(.5,.7,f,1.79,z));
 for(const z of[2.2,9.1,15,21,26.4]){add(new CylinderGeometry(.11,.13,.1,20),M('#d9d6cc',.45),-1.82,2.42,z,0,0).rotation.z=-Math.PI/2;add(new CylinderGeometry(.085,.085,.012,20),M('#4a4a48',.8),-1.765,2.42,z).rotation.z=-Math.PI/2}
 // 突き当たり: 閉まったシャッター
 add(new PlaneGeometry(14,4),wallM('#e6dfcd',.02,7,4),5.1,2,-.92);
 const sh=f=>tex(512,512,g=>{for(let y=0;y<512;y+=20){const a=g.createLinearGradient(0,y,0,y+20);(f?['#fff','#bbb','#000']:['#c3c8c8','#a4aaab','#6a7072']).forEach((c,i)=>a.addColorStop([0,.7,1][i],c));g.fillStyle=a;g.fillRect(0,y,512,20)}if(!f)for(let i=0;i<50;i++){g.fillStyle=`rgba(70,55,40,${R(.02,.07)})`;g.fillRect(rng()*512,rng()*400,R(2,10),R(40,200))}},null,f);
 add(new PlaneGeometry(2.3,2.5),new MeshStandardMaterial({map:sh(0),bumpMap:sh(1),bumpScale:2.5,roughness:.38,metalness:.55,envMapIntensity:1}),-.3,1.25,-.9);for(const x of[-1.48,.88])add(box(.08,2.6,.1),M('#6d7371',.35,{metalness:.6}),x,1.3,-.88,0,0,1);
 add(box(2.5,.26,.2),M('#3d4442',.4,{metalness:.5}),-.3,2.6,-.85,0,0,1);add(box(1.9,.07,.05),M('#7c8382',.35,{metalness:.6}),-.3,.05,-.87);
 const n=add(new PlaneGeometry(.62,.44),T(620,440,g=>{g.fillStyle='#fdfcf5';g.fillRect(0,0,620,440);g.strokeStyle='#c33a2c';g.lineWidth=12;g.strokeRect(18,18,584,404);t(g,'本日は',310,155,80,'#222',700);t(g,'終了しました',310,275,80,'#222',700)}),.38,1.72,-.875);n.rotation.z=-.03;
 // 床の巻き尺
 const tk=tex(128,1024,(g,w,h)=>{const a=g.createLinearGradient(0,0,w,0);a.addColorStop(0,'#e3ab0c');a.addColorStop(.5,'#f8cb2c');a.addColorStop(1,'#dfa60a');g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle='#161616';for(let i=0;i<100;i++){const l=i%10?i%5?28:44:78,y=h-i*h/100;g.fillRect(0,y-(i%10?1.5:3),l,i%10?3:6)}},[1,26]);
 add(box(.2,.008,26),new MeshStandardMaterial({color:'#e9b51a',roughness:.35}),.62,.004,13,0,0,1);add(new PlaneGeometry(.2,26),new MeshStandardMaterial({map:tk,roughness:.32,envMapIntensity:.8}),.62,.0095,13,0,-Math.PI/2);
 const num=(s,z,k)=>{const a=add(new PlaneGeometry(.26*k,.13*k),new MeshStandardMaterial({map:tex(256,128,g=>t(g,s,128,68,k>1?104:92,'#1b1b1b')),transparent:true,roughness:.5}),.78+.1*k,.007,z,0,-Math.PI/2);if(z<=3){a.rotation.z=Math.PI/2;a.position.x=.82+.05*k}};
 for(let m=1;m<=25;m++)num(m+'m',m,1.7);for(let c=10;c<100;c+=10)num(''+c,c/100,.5);
 add(new PlaneGeometry(1.1,.05),M('#cf3a29',.45),0,.008,-.03,0,-Math.PI/2);
 // 点字ブロック
 const tb=(b)=>tex(256,256,g=>{g.fillStyle=b?'#000':'#e0ac22';g.fillRect(0,0,256,256);if(!b){g.strokeStyle='#a57a10';g.lineWidth=4;g.strokeRect(0,0,256,256)}for(let i=0;i<4;i++){const x=32+i*64;const a=g.createLinearGradient(x-15,0,x+15,0);(b?['#333','#fff','#333']:['#eebd35','#f6cb4c','#c08f16']).forEach((c,k)=>a.addColorStop(k/2,c));g.fillStyle=a;g.beginPath();g.roundRect(x-13,18,26,220,13);g.fill()}},[1,110],b);
 add(new PlaneGeometry(.3,33),new MeshStandardMaterial({map:tb(0),bumpMap:tb(1),bumpScale:2,roughness:.5,envMapIntensity:.6}),1.75,.005,15.7,0,-Math.PI/2);
 return floor}

function poke(p,to,dt,sz){p.pk+=(to-p.pk)*Math.min(1,dt*16);const k=p.pk;if(k<.01&&!to){if(p.nk.visible||p.hp.scale.z!==1){p.nk.visible=false;p.hp.position.set(0,1.5,0);p.hp.scale.z=1}return}
 p.nk.visible=k>.1;p.nk.position.set(-.13*k,-.03,0);p.hp.position.set(.3*k,1.5+.05*k,0);p.hp.scale.z=mix(1,1/Math.max(sz,.004),k)}
export function make(cv){
 const rd=new WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});rd.toneMapping=ACESFilmicToneMapping;rd.toneMappingExposure=1.0;rd.shadowMap.enabled=true;rd.shadowMap.type=PCFSoftShadowMap;
 const sc=new Scene();sc.background=new Color('#b9b4a6');sc.fog=new Fog('#b9b4a6',14,38);{const pm=new PMREMGenerator(rd);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.62}
 const cam=new PerspectiveCamera(40,1,.1,70),c2m=new PerspectiveCamera();c2m.layers.set(1);
 const hemi=new HemisphereLight('#fff6e6','#8d7c66',.75),sun=new DirectionalLight('#ffeacb',2.7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.018;sun.shadow.radius=2.5;const fill=new DirectionalLight('#cfe0ff',.55);fill.position.set(5,2,8);hemi.layers.enable(1);sun.layers.enable(1);fill.layers.enable(1);sc.add(hemi,sun,sun.target,fill);
 const floor=place(sc),rt=new WebGLRenderTarget(64,64,{type:UnsignedByteType});U.uR.value=rt.texture;
 const ps=[...Array(N)].map((_,i)=>person(i));ps.forEach(p=>sc.add(p.g));
 const sf=staff();sc.add(sf.g);
 let q=ps.slice(),out=[],W=1,H=1,T=0,stz=25.4,cz=null,shake=0,Pw=Array(N).fill(0),dpr0=1,slow=0,lv=0,len=25,fr=0;const v=new Vector3(),la=new Vector3();
 const pickNear=()=>{const n=q.length,m=cl(Math.round(2.3/(len/n)),3,n*.55);return cl(Math.floor(n-1-R(.5,m)),0,n-1)}; // 画面に映っている人から選ぶ（列が長いうちは、うしろの数人）
 const setSize=()=>{rd.setPixelRatio(dpr0*[1,1,.75,.55][lv]);rd.setSize(W,H,false);const k=Math.min(1,640/H);rt.setSize(Math.ceil(W*k),Math.ceil(H*k))};
 const face2=(p,ex,o=0)=>{const k=ex*2+o;if(p.fk!==k){p.fk=k;p.fm.material=fmat(p.kind,ex,o)}};
 function mirror(){ // 床に映る絵を、ひと回り小さく描く
  c2m.fov=cam.fov;c2m.aspect=cam.aspect;c2m.near=cam.near;c2m.far=14;c2m.updateProjectionMatrix();c2m.position.set(cam.position.x,-cam.position.y,cam.position.z);la.set(cz[3],-cz[4],cz[5]);c2m.up.set(0,-1,0);c2m.lookAt(la);c2m.updateMatrixWorld();
  U.uM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c2m.projectionMatrix).multiply(c2m.matrixWorldInverse);
  const bg=sc.background,f=sc.fog;sc.background=null;sc.fog=null;rd.shadowMap.autoUpdate=false;rd.setRenderTarget(rt);rd.setClearColor(0,0);rd.clear();rd.render(sc,c2m);rd.setRenderTarget(null);sc.background=bg;sc.fog=f}
 const api={cam,ps,talkers:[],quiet:false,info:()=>rd.info.render,level:()=>lv,
  size(w,h,dpr){W=w;H=h;dpr0=dpr;setSize();cam.aspect=w/h;cam.updateProjectionMatrix()},
  /* 重い端末では、映りこみ→解像度の順に落とす。ms は1コマにかかった時間 */
  pace(ms){if(ms>200)return;slow=slow*.97+(ms>27?1:0)*.03;if(slow>.6&&lv<3){lv++;slow=0;U.uK.value=0;setSize()}},
  reset(){q=ps.slice();out=[];ps.forEach(p=>{p.st='q';p.w=1;p.yaw=0;p.g.rotation.set(0,0,0);p.g.position.y=0})},
  /* 列から1人、横へ飛び出す。who は飛び出す人（しゃべっていた人） */
  pop(who){let k=q.indexOf(who);if(k<0)k=pickNear();const p=q.splice(k,1)[0];p.st='fly';p.t=0;p.z0=p.g.position.z;p.s0=p.g.scale.z;p.x0=p.g.position.x;p.x1=1.05;p.z1=Math.max(p.z0+.25,.95,len-1.3);out.push(p);shake=1;return p},
  who(k){return q[k===undefined?pickNear():Math.min(k,q.length-1)]},
  /* その人の頭の、画面の中の場所（0〜1） */
  at(p){p.hd.getWorldPosition(v);v.y+=.36;v.project(cam);return[(v.x+1)/2,(1-v.y)/2]},
  /* L 長さ / P がまん / on 押している / mood 0〜3 / view 0=遊び 1=結果 */
  draw(dt,L,P,on,mood,view=0){
   T+=dt;len=L;shake=Math.max(0,shake-dt*3);const lip=Math.sin(T*23)+Math.sin(T*37)>0?1:0;
   let sum=0;for(const p of q){if(p.w<1)p.w=Math.min(1,p.w+dt*1.6);sum+=p.w}
   const d=L/sum;let z=0;
   for(let i=0;i<q.length;i++){const p=q[i];
    Pw[i]+=(P-Pw[i])*Math.min(1,dt*(26-16*(1-i/N)));const e=Pw[i],sp=d*p.w;z+=sp/2;
    const br=Math.sin(T*1.7+p.ph)*.5+.5,roomy=ss(.3,.5,d),sz=Math.min(1,sp/.44),sq=1-sz;
    const tr=mood>=2?(mood-1)*.006*Math.sin(T*(41+p.thr*17)+p.ph):0;
    p.g.position.set(p.side*(1+sq)+tr,0,z);p.g.scale.set(p.h*(1+.16*sq*(1-e*.35)+.012*br),p.h*(1+.03*sq+e*.05*sq),sz*p.h*(1-.16*e*(1-roomy)-.05*(1-br)*(1-roomy)));
    p.g.rotation.x=-.05*e*roomy;
    const look=p.thr<(mood===0?.05+.12*sq:mood===1?.35:mood===2?.72:1.1),yt=look?-1.45+p.side*6:Math.sin(T*.4+p.ph)*.18;p.yaw+=(yt-p.yaw)*Math.min(1,dt*(5+p.thr*7));const on1=api.talkers.includes(p);if(on1)p.yaw+=(-1.5-p.yaw)*Math.min(1,dt*14);p.hd.rotation.y=p.yaw;p.hd.rotation.x=mood>=2?-.1:0;poke(p,on1?1:0,dt,sz);
    const ex=on1?Math.max(1,mood):mood>=3?3:mood===2?(p.thr<.75?2:1):mood===1?1:sq>.5?1:p.thr<.3?1:0;face2(p,ex,on1?lip:0);
    z+=sp/2}
   for(const p of out.slice()){p.t+=dt;const t=p.t,g=p.g,sp=api.talkers.includes(p);
    if(t<.55){const u=t/.55;g.position.set(mix(p.x0,p.x1,u),1.1*u*(1-u)*2.4,mix(p.z0,p.z1,u));const b=1+.45*Math.exp(-u*3)*Math.sin(u*16);g.scale.set(p.h*(2-b),p.h*b,p.h*mix(p.s0,b,Math.min(1,u*5)));g.rotation.set(0,0,-Math.sin(u*3.14)*.35);p.yaw=mix(p.yaw,-1.2,.2)}
    else if(t<3.1&&(t<1.5||sp||api.hold===p)){const u=Math.min(1,(t-.55)/.8);g.position.set(p.x1,0,p.z1);g.scale.set(p.h,p.h*(1-.12*Math.exp(-u*6)*Math.cos(u*14)),p.h);g.rotation.y=-1.25*ss(0,.3,u);g.rotation.x=-.55*Math.sin(u*3.14);p.yaw=mix(p.yaw,0,.2);p.t2=t}
    else{const u=ss(0,1,(t-p.t2)/.75),e=L+.1;g.rotation.set(0,mix(-1.25,2.6,Math.min(1,u*3))*(u<.8?1:(1-u)*5),Math.sin(t*22)*.05);g.position.set(mix(p.x1,0,ss(.6,1,u)),Math.abs(Math.sin(t*11))*.05,mix(p.z1,e,Math.min(1,u*1.25)));
     if(t-p.t2>.75){p.st='q';p.w=.02;g.rotation.set(0,0,0);out.splice(out.indexOf(p),1);q.push(p)}}
    face2(p,1,sp?lip:0);p.hd.rotation.y=p.yaw;poke(p,0,dt,1)}
   // 係員
   const st=L+.62+(on?0:.1)+(view?.5:0);stz+=(st-stz)*Math.min(1,dt*(view?3:14));sf.g.position.set(0,0,stz);const ln=on?.12+P*.2:.03;sf.up.rotation.x+=(-ln-sf.up.rotation.x)*Math.min(1,dt*10);sf.up.position.z=sf.up.rotation.x*.1;sf.g.position.x=on&&P>.5?Math.sin(T*33)*.004*P:0;sf.hd.rotation.y+=((view?-1.2:0)-sf.hd.rotation.y)*Math.min(1,dt*5);
   // カメラ: 長いうちは後ろのほうから見通し、短くなるほど真横へ回って寄る
   const k=1-ss(Math.log(1.3),Math.log(7),Math.log(L)),as=cam.aspect,near=Math.max(3.9,(Math.min(L,3)+1.5)/(2*Math.tan(.349)*as)*(as>.5?1.02:.93));
   const z1=L*.5+.42,tx=mix(-.1,0,k),ty=mix(.9,as>.5?1.13:.96,k),tz=mix(L-.75,z1,k),cx=mix(3.5,near*.97,k),cy=mix(2.7,1.75,k),c2=mix(L+4.9,z1+near*.16,k);
   if(!cz)cz=[cx,cy,c2,tx,ty,tz];const f=Math.min(1,dt*5),b=view?k:0;[cx*(1+.2*b),cy+.35*b,c2+.12*b,tx,ty+.42*b,tz+.12*b].forEach((a,i)=>cz[i]+=(a-cz[i])*f);
   const jt=shake*shake*.05+(mood===3?.006:0);cam.position.set(cz[0],cz[1]+jt*Math.sin(T*57),cz[2]+jt*Math.sin(T*49));cam.lookAt(cz[3],cz[4],cz[5]);cam.updateMatrixWorld();
   sun.position.set(cz[3]+3.2,6.5,cz[5]+2.2);sun.target.position.set(0,.5,cz[5]);const r=mix(7,2.6,k),sh=sun.shadow.camera;if(Math.abs(sh.right-r)>.2){sh.left=-r;sh.right=r;sh.top=r;sh.bottom=-r;sh.near=.5;sh.far=22;sh.updateProjectionMatrix()}
   U.uL.value=L;if(api.quiet)return;
   fr++;rd.shadowMap.autoUpdate=lv<2||fr%2===0;rd.render(sc,cam);api.tri=rd.info.render.triangles;if(U.uK.value>0)mirror()}};
 return api}
