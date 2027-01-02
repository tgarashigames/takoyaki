/* 絵。three.js で、行列の50人と係員と通路を描く。見た目だけで、決まりは sim.js が持つ。
   なおしたら src/build.sh で ../gl.js を作り直す。人は ../hito.bin と ../img/*.webp（people.py → pack.py。もとは Microsoft Rocketbox、MIT）、通路の形と模様はここで作る。
   向き: 行列は -z が先頭。係員は +z の端から押す。カメラは +x 側にいる（画面では左が係員、右が先頭） */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,HemisphereLight,DirectionalLight,Mesh,InstancedMesh,InstancedBufferAttribute,BufferAttribute,BufferGeometry,Object3D,MeshStandardMaterial,MeshBasicMaterial,MeshDepthMaterial,RGBADepthPacking,
 PlaneGeometry,BoxGeometry,CylinderGeometry,SphereGeometry,CanvasTexture,Texture,DoubleSide,DynamicDrawUsage,
 SRGBColorSpace,ACESFilmicToneMapping,PCFSoftShadowMap,RepeatWrapping,Vector3,Matrix4,WebGLRenderTarget,PMREMGenerator,UnsignedByteType} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const N=50,rng=(a=>()=>{a=a*16807%2147483647;return a/2147483647})(20270101),R=(a,b)=>a+(b-a)*rng(),pick=a=>a[rng()*a.length|0];
const cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},box=(x,y,z)=>new BoxGeometry(x,y,z);
const NOISE=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
// 蛍光灯の間かくは3m。灯りの下は明るく、間は暗い
const LAMP='float lamp=.5+.5*cos(vW.z*2.0944-1.2);';

/* ---- 人 ---- */
const CAST=['sara','hage','jii','aka','jak','hishi','ao','suit','dan','wan','knit','nag'],FEM=7,SKIRT={suit:1,wan:1,nag:1};
const TOP=['#2b3344','#66686a','#8a7355','#6a3236','#37483f','#96978f','#303238','#4c5b6c','#7e5644','#a89d89','#51463c','#4a4450'],BOT=['#2a2c33','#3c4a62','#565044','#2f3138','#6b6555','#22262c'];
async function load(base){
 const u=new Uint8Array(await(await fetch(base+'hito.bin')).arrayBuffer());let b=u.buffer;if(u[0]===31&&u[1]===139)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n,A=(T,[p,c])=>new T(b,o+p,c);
 const und=(a,k,n,q)=>{const r=new Float32Array(n*k);for(let j=0;j<k;j++){let s=0;for(let i=0;i<n;i++){s+=a[j*n+i];r[i*k+j]=s/q}}return r};
 return Promise.all(h.map(async c=>{
  const n=c.nv,p=und(A(Int16Array,c.p),3,n,4000),uv=und(A(Int16Array,c.uv),2,n,8191),di=A(Int16Array,c.i),I=new Uint16Array(di.length);let s=0;for(let i=0;i<I.length;i++){s=(s+di[i])&65535;I[i]=s}
  const hw=A(Uint8Array,c.hw),z=A(Uint8Array,c.z),K=new Float32Array(n*2);for(let i=0;i<n;i++){K[i*2]=(z[i]===5||z[i]===4&&uv[i*2+1]>.42)&&c.n!=='kakari'?1:hw[i]/255;K[i*2+1]=z[i]}
  const mo=e=>{const r=new Float32Array(n*3);if(c[e]){const k=A(Uint16Array,c[e][0]),d=A(Int16Array,c[e][1]);for(let i=0;i<k.length;i++)for(let j=0;j<3;j++)r[k[i]*3+j]=d[i*3+j]/2e4}return r};
  let m0=mo('open'),m1=mo('strain');if(c.p1){m0=und(A(Int16Array,c.p1),3,n,4000);for(let i=0;i<n*3;i++)m0[i]-=p[i]}
  // なめらかな向き: 同じ場所の点は、まとめて1つの向きにする
  const Nn=new Float32Array(n*3),id=new Int32Array(n),mp=new Map();for(let i=0;i<n;i++){const k=[0,1,2].map(j=>Math.round(p[i*3+j]*4000)).join()+(z[i]===5?'h':'');let g=mp.get(k);if(g===undefined)mp.set(k,g=i);id[i]=g}
  for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,w=ux*vy-uy*vx;for(const v of[a,b,c]){const g=id[v/3]*3;Nn[g]+=x;Nn[g+1]+=y;Nn[g+2]+=w}}
  for(let i=0;i<n;i++){const g=id[i]*3,l=Math.hypot(Nn[g],Nn[g+1],Nn[g+2])||1;if(id[i]===i){Nn[g]/=l;Nn[g+1]/=l;Nn[g+2]/=l}else for(let j=0;j<3;j++)Nn[i*3+j]=Nn[g+j]}
  const g=new BufferGeometry();for(const[k,a,w]of[['position',p,3],['normal',Nn,3],['uv',uv,2],['aK',K,2],['m0',m0,3],['m1',m1,3]])g.setAttribute(k,new BufferAttribute(a,w));g.setIndex(new BufferAttribute(I,1));
  const t=new Texture(await new Promise((ok,ng)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ng;i.src=base+'img/'+c.n+'.webp'}));t.colorSpace=SRGBColorSpace;t.anisotropy=4;t.flipY=false;t.needsUpdate=true;
  return{...c,g,t}}))}
/* iA: 首の向き、横へ出す量、口、しかめ  iB: つぶれ具合（マイナスは、うら返しに立っている人）、うなずき */
const VP='attribute vec2 aK;attribute vec3 m0,m1,iT,iU;attribute vec4 iA;attribute vec2 iB;uniform vec3 uN,uD;',VB=`vec3 transformed=position+m0*iA.z+m1*iA.w;
{float w=aK.x,a=iA.x*w,c=cos(a),s=sin(a);vec3 nk=uN+uD*iA.z,q=transformed-nk;float e=iB.y*w;q.yz=mat2(cos(e),sin(e),-sin(e),cos(e))*q.yz;q.xz=vec2(c*q.x+s*q.z,-s*q.x+c*q.z);transformed=nk+q;transformed.x+=.31*iA.y*w*sign(iB.x);transformed.y+=.03*iA.y*w;transformed.z*=mix(1.,1./abs(iB.x),iA.y*w);}`,
 VN=`#include <beginnormal_vertex>
{float a=iA.x*aK.x,c=cos(a),s=sin(a);objectNormal.xz=vec2(c*objectNormal.x+s*objectNormal.z,-s*objectNormal.x+c*objectNormal.z);objectNormal.z*=mix(1.,abs(iB.x),iA.y*aK.x);}`;
function bodies(c,cnt,st){
 const un={uN:{value:new Vector3(...c.neck)},uD:{value:new Vector3(...(c.nd||[0,0,0]))},uC:{value:c.rc.map(a=>new Color().setRGB(a[0]/255,a[1]/255,a[2]/255,SRGBColorSpace))}};
 const m=new MeshStandardMaterial({map:c.t,alphaTest:.42,side:DoubleSide,roughness:.8,envMapIntensity:1}),d=new MeshDepthMaterial({depthPacking:RGBADepthPacking,map:c.t,alphaTest:.42,side:DoubleSide});
 const V=s=>{Object.assign(s.uniforms,un);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VP+'varying vec3 vW,vT,vU;varying float vZ;').replace('#include <begin_vertex>',VB+'\nvT=iT;vU=iU;vZ=aK.y;vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;')};
 d.onBeforeCompile=V;
 m.onBeforeCompile=s=>{V(s);s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',VN);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uC[2];varying vec3 vW,vT,vU;varying float vZ;float gR;'+NOISE).replace('#include <map_fragment>',`#include <map_fragment>
{vec3 c=diffuseColor.rgb;gR=vZ<.5?.6:vZ<3.5?.86:vZ<4.5?.56:.5;${st?'if(vZ<.5)diffuseColor.rgb=vec3(.82,.83,.8)*(.55+.6*dot(c,vec3(.33)));':`float l=dot(c,vec3(.3,.59,.11));vec2 sm;float kk[2];for(int i=0;i<2;i++){vec3 r=uC[i];float lr=max(dot(r,vec3(.3,.59,.11)),.004),k=l/lr;kk[i]=k;sm[i]=smoothstep(5.,2.6,k)*smoothstep(1.3,.6,length(c/max(l,.003)-r/lr)*smoothstep(.0,.03,l));}
 float a=vZ<.5?0.:vZ<1.5?sm.x:vZ<2.5?sm.x*(1.-sm.y):0.,b=vZ>1.5&&vZ<2.5?sm.y:0.;if(vZ<.5)a=smoothstep(.34,.2,length(c/max(l,.003)-uC[0]/max(dot(uC[0],vec3(.3,.59,.11)),.004)));
 if(vT.x>=0.)diffuseColor.rgb=mix(diffuseColor.rgb,vT*clamp(mix(1.,kk[0],.8),.25,2.2),a);if(vU.x>=0.)diffuseColor.rgb=mix(diffuseColor.rgb,vU*clamp(mix(1.,kk[1],.8),.25,2.2),b);`}
if(vZ>4.5)diffuseColor.rgb*=.8;if(vZ<3.5)diffuseColor.rgb+=.004;}`)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;')
   .replace('#include <opaque_fragment>',`{${LAMP}vec3 vd=normalize(vViewPosition);float rim=pow(1.-clamp(dot(normal,vd),.15,1.),3.);outgoingLight+=vec3(.62,.8,.74)*rim*(.035+diffuseColor.rgb*.55)*smoothstep(-.3,.7,normal.y+.35);outgoingLight*=mix(.62,1.12,lamp);outgoingLight*=.5+.5*smoothstep(-.1,1.,vW.y);}
#include <opaque_fragment>`)};
 const g=c.g,I=(k,w)=>{const a=new InstancedBufferAttribute(new Float32Array(cnt*w),w);a.setUsage(DynamicDrawUsage);g.setAttribute(k,a);return a};const o=new InstancedMesh(g,m,cnt);o.instanceMatrix.setUsage(DynamicDrawUsage);o.customDepthMaterial=d;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.layers.enable(1);
 return Object.assign(o,{A:I('iA',4),B:I('iB',2),T:I('iT',3),U:I('iU',3),c})}
function put(o,k,p,lean){o.setMatrixAt(k,p.g.matrix);o.A.setXYZW(k,p.yaw,p.pk||0,lean===undefined?p.op:lean,p.sr||0);o.B.setXY(k,Math.max(p.g.scale.z,.004)*(p.sg||1),p.nod||0)}

/* ---- 通路。夜の施設の、うす暗い蛍光灯の廊下 ---- */
const tex=(w,h,f,rep,data)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new CanvasTexture(c);if(!data)t.colorSpace=SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(...rep)}return t};
const grime=(g,w,h,n,a,c='40,36,26')=>{for(let i=0;i<n;i++){const x=rng()*w,y=rng()*h,r=rng()*w*.12+4,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a*rng()})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}};
const speck=(g,w,h,a)=>{const d=g.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){const k=(rng()-.5)*a;d.data[i]+=k;d.data[i+1]+=k;d.data[i+2]+=k}g.putImageData(d,0,0)};
const FONT='"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif',U={uR:{value:null},uM:{value:new Matrix4()},uL:{value:25},uK:{value:1}},WL=-1.9,WR=3.05,CH=2.78;
function place(sc){
 const add=(g,m,x,y,z,ry=0,rx=0,sh=0)=>{const a=new Mesh(g,m);a.position.set(x,y,z);a.rotation.set(rx,ry,0);a.receiveShadow=true;a.castShadow=!!sh;a.layers.enable(1);sc.add(a);return a};
 // 灯りの下だけ明るくなる材料
 const lit=(m,hi)=>{m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <opaque_fragment>',`{${LAMP}float y=clamp(vW.y/2.78,0.,1.);outgoingLight*=mix(.36,1.12,mix(.55,lamp,smoothstep(0.,.9,y)*.85+.15))*mix(.62,1.15,smoothstep(0.,.75,y))*(1.-.45*smoothstep(.9,1.,y));}\n#include <opaque_fragment>`)};return m};
 const M=(color,roughness=.6,x={})=>lit(new MeshStandardMaterial({color,roughness,...x})),T=(w,h,f)=>lit(new MeshStandardMaterial({map:tex(w,h,f),roughness:.6}));
 // 床: よくみがいた、灰緑のタイル。人も灯りも縦にのびて映る
 const fl=tex(1024,1024,(g,w,h)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const k=(rng()-.5)*9;g.fillStyle=`rgb(${150+k},${152+k},${140+k})`;g.fillRect(i*w/4,j*h/4,w/4,h/4)}for(let i=0;i<9000;i++){g.fillStyle=rng()<.5?'rgba(70,74,66,.35)':'rgba(215,214,200,.35)';g.fillRect(rng()*w,rng()*h,rng()*5+1,rng()*4+1)}g.strokeStyle='rgba(50,50,44,.6)';g.lineWidth=2;for(let i=0;i<4;i++){g.strokeRect(i*w/4,-9,w/4,h+18);g.strokeRect(-9,i*h/4,w+18,h/4)}grime(g,w,h,40,.13)},[7.4,21]);
 const fm=new MeshStandardMaterial({map:fl,roughness:.34});fm.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform mat4 uM;varying vec4 vR;varying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vR=uM*w;}');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uR;uniform float uL,uK;varying vec4 vR;varying vec3 vW;'+NOISE).replace('#include <opaque_fragment>',`{float dx=max(0.,abs(vW.x)-.1),dz=max(0.,max(-vW.z,vW.z-uL));float ao=exp(-(dx*dx*20.+dz*dz*18.));outgoingLight*=1.-.6*ao;outgoingLight*=1.-.45*smoothstep(.7,0.,vW.x+1.9);${LAMP}outgoingLight*=mix(.34,.78,lamp);
   vec2 u=vR.xy/vR.w;float f=.17+.6*pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.),sm=.7+.45*n3(vec3(vW.xz*1.6,4.));
   if(uK>0.){float wb=(n3(vec3(vW.xz*3.,1.))-.5)*.01;vec3 r=vec3(0.);float ws=0.;for(int i=-4;i<=4;i++){float k=float(i),w=exp(-k*k*.11);r+=texture2D(uR,u+vec2(wb+k*.0012*mod(k*k,3.),k*.0062)).rgb*w;ws+=w;}outgoingLight+=pow(r/ws,vec3(1.4))*f*sm*2.6;}
   else outgoingLight+=vec3(.5,.56,.52)*f*lamp*.4;}
#include <opaque_fragment>`)};
 const floor=add(new PlaneGeometry(14,40),fm,5.1,0,18,0,-Math.PI/2);floor.layers.set(0);
 // 壁: 上はクリーム、下は緑。左は行列のうしろ、右はカメラのうしろ（うら側からは見えない）
 const wt=tex(1024,1024,(g,w,h)=>{g.fillStyle='#d9d4c4';g.fillRect(0,0,w,h);g.fillStyle='#8fa096';g.fillRect(0,h*.66,w,h*.34);g.fillStyle='#6f7f76';g.fillRect(0,h*.655,w,6);g.fillStyle='#3b3f3c';g.fillRect(0,h*.965,w,h*.04);grime(g,w,h,60,.1);g.strokeStyle='rgba(60,50,40,.16)';for(let i=0;i<26;i++){g.lineWidth=rng()*3+1;g.beginPath();const x=rng()*w,y=h*(.7+rng()*.25);g.moveTo(x,y);g.lineTo(x+rng()*160,y+rng()*8);g.stroke()}const ao=(y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,`rgba(10,14,12,${a})`);q.addColorStop(1,`rgba(10,14,12,${b})`);g.fillStyle=q;g.fillRect(0,Math.min(y0,y1),w,Math.abs(y1-y0))};ao(0,h*.16,.5,0);ao(h*.82,h,0,.5);speck(g,w,h,12)},[13,1]);
 const wm=lit(new MeshStandardMaterial({map:wt,roughness:.6}));add(new PlaneGeometry(40,CH),wm,WL,CH/2,18,Math.PI/2);
 const right=[add(new PlaneGeometry(40,CH),wm,WR,CH/2,18,-Math.PI/2)],rt=(...a)=>right.push(add(...a));
 // 天井と蛍光灯
 const ce=tex(512,512,(g,w,h)=>{g.fillStyle='#c9c8c0';g.fillRect(0,0,w,h);g.fillStyle='rgba(50,48,40,.5)';for(let i=0;i<900;i++)g.fillRect(rng()*w,rng()*h,rng()*9+2,rng()*3+1);g.strokeStyle='#77766f';g.lineWidth=4;g.strokeRect(0,0,w,h);grime(g,w,h,12,.14)},[16,42]);
 add(new PlaneGeometry(15,40),M('#fff',.95,{map:ce}),5.6,CH,18,0,Math.PI/2);
 const tube=new MeshBasicMaterial({color:new Color(2.3,2.6,2.5)});for(let i=0;i<12;i++){const z=.573+i*3;add(box(.34,.06,1.3),M('#e4e4dd'),.55,CH-.03,z);for(const k of[-1,1])add(box(.05,.035,1.2),tube,.55+k*.085,CH-.075,z)}
 // 手すり、ドア、消火器の箱
 const rail=M('#7c5a3c',.45),met=M('#aab0b2',.35,{metalness:.7}),fr=M('#5e625c',.5);
 const dt=tex(256,512,(g,w,h)=>{g.fillStyle='#a9a594';g.fillRect(0,0,w,h);grime(g,w,h,20,.14);g.fillStyle='#1c2426';g.fillRect(w*.58,h*.16,w*.2,h*.3);g.strokeStyle='#6a675b';g.lineWidth=5;g.strokeRect(w*.58,h*.16,w*.2,h*.3);speck(g,w,h,10)}),dm=lit(new MeshStandardMaterial({map:dt,roughness:.55}));
 const DO=[2.4,8.4,14.4,20.4,26.4];let a=-.8;for(const d of[...DO,38]){const l=d-.56-a;for(const s of[0]){const f=s?rt:add,x=s?WR-.07:WL+.07;f(new CylinderGeometry(.021,.021,l,12),rail,x,.86,a+l/2,0,Math.PI/2);for(let z=a+.4;z<d-.6;z+=1.55)f(box(.06,.03,.03),met,s?WR-.035:WL+.035,.84,z)}a=d+.56}
 for(const z of DO)for(const s of[0,1]){const f=s?rt:add,x=s?WR:WL,k=s?-1:1;f(box(.05,2.1,1.02),fr,x,1.05,z);f(new PlaneGeometry(.9,2.02),dm,x+k*.027,1.02,z,k*Math.PI/2);f(new SphereGeometry(.03,10,8),met,x+k*.07,1,z+.36)}
 for(const z of[5.9,17.9]){add(box(.12,.62,.36),M('#b3201c',.4),WL+.06,.72,z);add(new SphereGeometry(.045,14,10),new MeshBasicMaterial({color:'#ff2a1a'}),WL+.07,1.14,z)}
 const paper=(w,h,f,y,z)=>{add(box(.03,h+.07,w+.07),fr,-1.885,y,z);add(new PlaneGeometry(w,h),T(w*700|0,h*700|0,f),-1.866,y,z,Math.PI/2)};
 const t=(g,s,x,y,px,c='#1d2b4f',w=800)=>{g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font=w+' '+px+'px '+FONT;g.fillText(s,x,y)};
 const man=(g,x,y,k,w,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y-k*1.02,k*.2*w,k*.2,0,0,7);g.fill();g.beginPath();g.roundRect(x-k*.24*w,y-k*.76,k*.48*w,k*.8,k*.12*w);g.fill();g.beginPath();g.roundRect(x-k*.18*w,y,k*.36*w,k*.7,k*.08*w);g.fill()};
 const P1=(g,w,h)=>{g.fillStyle='#fdfbf3';g.fillRect(0,0,w,h);g.fillStyle='#f2bd12';g.fillRect(0,0,w,h*.2);t(g,'お詰めください',w/2,h*.105,w*.118);for(let i=0;i<4;i++)man(g,w*(.2+i*.2),h*.43,w*.13,1,'#1d2b4f');t(g,'▼',w/2,h*.63,w*.09,'#d9412f');for(let i=0;i<4;i++)man(g,w*(.44+i*.04),h*.8,w*.13,.2,'#1d2b4f')};
 const P2=(g,w,h)=>{g.fillStyle='#1f5a49';g.fillRect(0,0,w,h);t(g,'息は',w/2,h*.2,w*.17,'#fff');t(g,'あとで',w/2,h*.37,w*.17,'#fff');g.fillStyle='#fff';g.beginPath();g.arc(w/2,h*.69,w*.25,0,7);g.fill();g.fillStyle='#1f5a49';for(const d of[-1,1])g.fillRect(w/2+d*w*.09-w*.045,h*.665,w*.09,h*.016);g.beginPath();g.arc(w/2,h*.76,w*.03,0,7);g.fill()};
 const P3=(g,w,h)=>{g.fillStyle='#e9eef2';g.fillRect(0,0,w,h);t(g,'前の人との間隔',w/2,h*.16,w*.1);t(g,'0',w*.44,h*.5,w*.56,'#d9412f');t(g,'mm',w*.77,h*.6,w*.13,'#d9412f');t(g,'にご協力ください',w/2,h*.87,w*.09)};
 [[P1,.35],[P3,1.15],[P2,3.8],[P1,4.7],[P3,7.1],[P2,10],[P1,12.6],[P3,16],[P2,18.9],[P1,22.2],[P3,24.6],[P2,27.9]].forEach(([f,z])=>paper(.5,.7,f,1.68,z));
  // 突き当たり: 閉まったシャッター
 const wm2=lit(new MeshStandardMaterial({map:wt.clone(),roughness:.6}));wm2.map.repeat.set(4.6,1);
 add(new PlaneGeometry(14,CH),wm2,5.1,CH/2,-.92);
 const sh=f=>tex(512,512,g=>{for(let y=0;y<512;y+=20){const a=g.createLinearGradient(0,y,0,y+20);(f?['#fff','#bbb','#000']:['#c3c8c8','#a4aaab','#6a7072']).forEach((c,i)=>a.addColorStop([0,.7,1][i],c));g.fillStyle=a;g.fillRect(0,y,512,20)}if(!f)for(let i=0;i<50;i++){g.fillStyle=`rgba(70,55,40,${R(.02,.07)})`;g.fillRect(rng()*512,rng()*400,R(2,10),R(40,200))}},null,f);
 const sm2=lit(new MeshStandardMaterial({map:sh(0),bumpMap:sh(1),bumpScale:2.5,roughness:.38,metalness:.55,envMapIntensity:1})),shut=[add(new PlaneGeometry(2.3,2.5),sm2,-.3,1.25,-.9)];for(const x of[-1.48,.88])add(box(.08,2.6,.1),M('#6d7371',.35,{metalness:.6}),x,1.3,-.88,0,0,1);
 add(box(2.5,.26,.2),M('#3d4442',.4,{metalness:.5}),-.3,2.6,-.85,0,0,1);shut.push(add(box(1.9,.07,.05),M('#7c8382',.35,{metalness:.6}),-.3,.05,-.87));
 // シャッターのうしろ: もう1枚のシャッターと、すき間からもれる光
 const sm3=lit(new MeshStandardMaterial({map:sm2.map,bumpMap:sm2.bumpMap,bumpScale:2.5,roughness:.5,metalness:.3,color:'#8fa79b'})),back=[add(new PlaneGeometry(2.3,2.5),sm3,-.3,1.25,-.913)],glow=add(new PlaneGeometry(2.3,.5),new MeshBasicMaterial({color:new Color(3,3.2,3)}),-.3,.25,-.907);
 const no=a=>T(620,440,g=>{g.fillStyle='#fdfcf5';g.fillRect(0,0,620,440);g.strokeStyle='#c33a2c';g.lineWidth=12;g.strokeRect(18,18,584,404);t(g,a,310,155,80,'#222',700);t(g,'終了しました',310,275,80,'#222',700)}),n=add(new PlaneGeometry(.62,.44),no('本日は'),.38,1.72,-.875);n.rotation.z=-.03;shut.push(n);{const m=add(n.geometry,no('こちらも'),.5,1.66,-.909);m.rotation.z=.04;back.push(m)}
 // 床の巻き尺
 const tk=tex(128,1024,(g,w,h)=>{const a=g.createLinearGradient(0,0,w,0);a.addColorStop(0,'#e3ab0c');a.addColorStop(.5,'#f8cb2c');a.addColorStop(1,'#dfa60a');g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle='#161616';for(let i=0;i<100;i++){const l=i%10?i%5?28:44:78,y=h-i*h/100;g.fillRect(0,y-(i%10?1.5:3),l,i%10?3:6)}},[1,26]);
 add(box(.2,.008,26),lit(new MeshStandardMaterial({color:'#e9b51a',roughness:.35})),.62,.004,13,0,0,1);add(new PlaneGeometry(.2,26),lit(new MeshStandardMaterial({map:tk,roughness:.32,envMapIntensity:.8})),.62,.0095,13,0,-Math.PI/2);
 const num=(s,z,k)=>{const a=add(new PlaneGeometry(.26*k,.13*k),lit(new MeshStandardMaterial({map:tex(256,128,g=>t(g,s,128,68,k>1?104:92,'#1b1b1b')),transparent:true,roughness:.5})),.78+.1*k,.007,z,0,-Math.PI/2);if(z<=3){a.rotation.z=Math.PI/2;a.position.x=.82+.05*k}};
 for(let m=1;m<=25;m++)num(m+'m',m,1.7);for(let c=10;c<100;c+=10)num(''+c,c/100,.5);
 add(new PlaneGeometry(1.1,.05),M('#cf3a29',.45),0,.008,-.03,0,-Math.PI/2);
 // 点字ブロック
 const tb=(b)=>tex(256,256,g=>{g.fillStyle=b?'#000':'#e0ac22';g.fillRect(0,0,256,256);if(!b){g.strokeStyle='#a57a10';g.lineWidth=4;g.strokeRect(0,0,256,256)}for(let i=0;i<4;i++){const x=32+i*64;const a=g.createLinearGradient(x-15,0,x+15,0);(b?['#333','#fff','#333']:['#eebd35','#f6cb4c','#c08f16']).forEach((c,k)=>a.addColorStop(k/2,c));g.fillStyle=a;g.beginPath();g.roundRect(x-13,18,26,220,13);g.fill()}},[1,110],b);
 add(new PlaneGeometry(.3,33),lit(new MeshStandardMaterial({map:tb(0),bumpMap:tb(1),bumpScale:2,roughness:.5,envMapIntensity:.6})),1.75,.005,15.7,0,-Math.PI/2);
 right.forEach(o=>o.castShadow=false);for(const o of shut)o.userData.y=o.position.y;for(const o of[...back,glow])o.visible=false;return{right,shut,back,glow,tube}}

export function make(cv,base=''){
 const rd=new WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});rd.toneMapping=ACESFilmicToneMapping;rd.toneMappingExposure=1.05;rd.shadowMap.enabled=true;rd.shadowMap.type=PCFSoftShadowMap;
 const sc=new Scene(),dark=new Color('#070b0d');sc.background=dark;sc.fog=new Fog('#070b0d',9,31);{const pm=new PMREMGenerator(rd);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.16}
 const cam=new PerspectiveCamera(40,1,.1,70),c2m=new PerspectiveCamera();c2m.layers.set(1);
 const hemi=new HemisphereLight('#9fbdb8','#2f3832',.55),sun=new DirectionalLight('#dcf3ea',1.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.02;sun.shadow.radius=4;const fill=new DirectionalLight('#c3dcd6',.95);fill.position.set(6,1.6,5);for(const l of[hemi,sun,fill])l.layers.enable(1);sc.add(hemi,sun,sun.target,fill);
 const{right,shut,back,glow,tube}=place(sc),tc=tube.color.clone(),rt=new WebGLRenderTarget(64,64,{type:UnsignedByteType});U.uR.value=rt.texture;
 // 50人。同じ人が近くに並ばないように、12種類を1巡ずつ混ぜる
 const ps=[];for(let i=0;i<N;i++){const r=i%12;if(!r){var bag=CAST.map((_,k)=>k),last=ps.slice(-5).map(p=>p.c)}let j=rng()*bag.length|0;for(let k=0;k<30&&(last.includes(bag[j])&&r<5);k++)j=rng()*bag.length|0;const c=bag.splice(j,1)[0],f=c>=FEM,n=ps.filter(p=>p.c===c).length,g=new Object3D();g.rotation.order='YXZ';
  ps.push({g,c,n,f,f0:f,i,ty:1,sg:1,h:R(.95,1.035),w:1,thr:rng(),ph:R(0,6.28),side:R(-.035,.035),yaw:0,pk:0,op:0,sr:0,nod:0,st:'q',t:0,top:n?TOP[(i*5+(rng()*3|0))%12]:null,bot:n&&!SKIRT[CAST[c]]?pick(BOT):null})}
 const S0={g:new Object3D(),yaw:0,pk:0,op:0,sr:0,nod:0,ln:0};let im=null,sm=null,hz=[-.6,-.73];
 const ready=load(base).then(C=>{const cc=new Color();im=CAST.map((k,i)=>{const c=C.find(x=>x.n===k),mine=ps.filter(p=>p.c===i),o=bodies(c,i===JI?N:mine.length);o.n0=o.count=mine.length;if(i===JI)for(let j=mine.length;j<N;j++){cc.set(TOP[j*5%12]);o.T.setXYZ(j,cc.r,cc.g,cc.b);cc.set(BOT[j%6]);o.U.setXYZ(j,cc.r,cc.g,cc.b)}mine.forEach((p,j)=>{p.ht=c.top;for(const[a,v]of[[o.T,p.top],[o.U,p.bot]]){if(v){cc.set(v);a.setXYZ(j,cc.r,cc.g,cc.b)}else a.setXYZ(j,-1,0,0)}});sc.add(o);return o});
  const k=C.find(x=>x.n==='kakari');hz=k.hz;sm=bodies(k,N+1,1);sm.count=1;sc.add(sm);sc.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;cull.push(o)}});warm=2;api.ok=true});   // 隠れている物も一度描いて、途中で止まらないようにする
 /* たまにしか出ない演出。RK はいまの演出の名前。点数には関わらない */
 const cull=[],JI=2,ZERO=new Matrix4().makeScale(0,0,0),FL=new Matrix4().makeRotationZ(Math.PI).setPosition(0,CH,0),rear=[1,2,3].map(()=>({g:new Object3D(),yaw:0,pk:0,op:0,sr:0,nod:0,sg:1,f:false,ht:1.84}));let warm=0,RK=null,one=null,pusher=null,dk=0,shK=0,wide=0,sv=0,view5=null;
 const mat=p=>{p.g.updateMatrix();if(RK==='tenjou')p.g.matrix.premultiply(FL);return p.g.matrix};
 let q=ps.slice(),out=[],W=1,H=1,T=0,stz=25.6,cz=null,shake=0,Pw=Array(N).fill(0),dpr0=1,slow=0,lv=0,len=25,fr=0;const v=new Vector3(),la=new Vector3();
 const pickNear=()=>{const n=q.length,m=cl(Math.round(2.3/(len/n)),3,n*.55);return cl(Math.floor(n-1-R(.5,m)),0,n-1)}; // 画面に映っている人から選ぶ（列が長いうちは、うしろの数人）
 const setSize=()=>{rd.setPixelRatio(dpr0*[1,1,.75,.55][lv]);rd.setSize(W,H,false);const k=Math.min(1,560/H);rt.setSize(Math.ceil(W*k),Math.ceil(H*k))};
 // 顔: ex 0ふつう 1うっすら嫌 2苦しい 3限界、o しゃべって口があく
 const face=(p,ex,o,dt)=>{const s=[0,.38,.78,1.1][ex],k=Math.min(1,dt*9);p.sr+=(s-p.sr)*k;p.op+=((o?.62:0)-p.op)*Math.min(1,dt*22)},poke=(p,to,dt)=>{p.pk+=(to-p.pk)*Math.min(1,dt*16);if(p.pk<.004&&!to)p.pk=0};
 function mirror(){ // 床に映る絵を、ひと回り小さく描く
  c2m.fov=cam.fov;c2m.aspect=cam.aspect;c2m.near=cam.near;c2m.far=30;c2m.updateProjectionMatrix();c2m.position.set(cam.position.x,-cam.position.y,cam.position.z);la.set(view5[3],-view5[4],view5[5]);c2m.up.set(0,-1,0);c2m.lookAt(la);c2m.updateMatrixWorld();
  U.uM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c2m.projectionMatrix).multiply(c2m.matrixWorldInverse);
  rd.setRenderTarget(rt);rd.render(sc,c2m);rd.setRenderTarget(null)}
 const api={cam,ps,ready,ok:false,talkers:[],quiet:false,info:()=>({p:rd.info.programs.length,t:rd.info.memory.textures,g:rd.info.memory.geometries}),level:()=>lv,
  size(w,h,dpr){W=w;H=h;dpr0=dpr;setSize();cam.aspect=w/h;cam.updateProjectionMatrix()},
  /* 重い端末では、映りこみ→解像度の順に落とす。ms は1コマにかかった時間 */
  pace(ms){if(ms>200)return;slow=slow*.97+(ms>27?1:0)*.03;if(slow>.6&&lv<3){lv++;slow=0;U.uK.value=0;setSize()}},
  /* 演出を決める。その演出の主役がいれば返す */
  rare(k){RK=k;const sp=q[k==='gyaku'?N-1:k==='hiban'?N-3:k==='nagai'?N-4:k==='hitori'?N-2:0];
   if(k==='gyaku'){sp.sg=-1;sp.f=true}else if(k==='hiban'||k==='nagai'){sp.f=false;if(k==='nagai')sp.ty=1.38}else if(k==='onaji'||k==='zenin')ps.forEach(p=>p.f=false);else if(k==='tenjou')ps.forEach(p=>p.sg=-1);else if(k==='kakariren')return rear[0];else return null;return api.sp=sp},
  rear,dark:0,stare:0,shut:0,
  /* 50人が、ひとつになる */
  join(){one=ps.find(p=>p.st==='q'&&!p.f);return one},
  /* 飛び出した人が、係員のうしろへ回って、いっしょに押す */
  push(p){pusher=p},
  reset(){RK=one=pusher=api.sp=null;api.dark=api.stare=api.shut=0;q=ps.slice();out=[];ps.forEach(p=>{p.f=p.f0;p.ty=p.sg=1;p.st='q';p.w=1;p.yaw=0;p.g.rotation.set(0,0,0);p.g.position.y=0})},
  /* 列から1人、横へ飛び出す。who は飛び出す人（しゃべっていた人） */
  pop(who){let k=q.indexOf(who);if(k<0)k=pickNear();const p=q.splice(k,1)[0];p.st='fly';p.t=0;p.z0=p.g.position.z;p.s0=p.g.scale.z;p.x0=p.g.position.x;p.x1=len>3?.8:1.05;p.z1=len>3?len-.05:Math.max(p.z0+.25,.95,len-1.3);out.push(p);shake=1;return p},
  who(k){return q[k===undefined?pickNear():Math.min(k,q.length-1)]},
  /* その人の頭の上の、画面の中の場所（0〜1）と、あごの下の高さ */
  at(p){v.set((p.pk||0)*.31*(p.sg||1),(p.ht||1.78)+.07,0);mat(p);v.applyMatrix4(p.g.matrix).project(cam);const x=(v.x+1)/2,y=(1-v.y)/2;v.set(0,(p.ht||1.78)-.34,0).applyMatrix4(p.g.matrix).project(cam);return[x,y,(1-v.y)/2,RK==='tenjou'?1:p.ty>1?2:0]},
  /* L 長さ / P がまん / on 押している / mood 0〜3 / view 0=遊び 1=結果 */
  draw(dt,L,P,on,mood,view=0){
   T+=dt;len=L;shake=Math.max(0,shake-dt*3);const lip=Math.sin(T*23)+Math.sin(T*37)>0?1:0;
   let sum=0;for(const p of q){if(p.w<1)p.w=Math.min(1,p.w+dt*1.6);sum+=p.w}
   const d=L/sum;let z=0;
   for(let i=0;i<q.length;i++){const p=q[i];
    Pw[i]+=(P-Pw[i])*Math.min(1,dt*(26-16*(1-i/N)));const e=Pw[i],sp=d*p.w;z+=sp/2;
    const br=Math.sin(T*1.7+p.ph)*.5+.5,roomy=ss(.3,.5,d),sz=Math.min(1,sp/.44),sq=1-sz;
    const tr=mood>=2?((mood-1)*.004+.02*ss(.78,1,e))*Math.sin(T*(41+p.thr*17)+p.ph):0;
    p.g.position.set(p.side*(1+sq)+tr,0,z);p.g.scale.set(p.h*(1+.16*sq*(1-e*.35)+.012*br),p.h*p.ty*(1+.03*sq+e*.05*sq),sz*p.h*(1-.16*e*(1-roomy)-.05*(1-br)*(1-roomy)));
    p.g.rotation.x=-.05*e*roomy;p.g.rotation.y=p.sg<0&&RK==='gyaku'?Math.PI:0;
    const look=p.thr<(mood===0?.05+.12*sq:mood===1?.35:mood===2?.72:1.1),yt=look||api.stare?(-1.45+p.side*6)*p.sg:Math.sin(T*.4+p.ph)*.18;p.yaw+=(yt-p.yaw)*Math.min(1,dt*(5+p.thr*7));const on1=api.talkers.includes(p);if(on1)p.yaw+=(-1.5*p.sg-p.yaw)*Math.min(1,dt*14);p.nod=mood>=2?-.1:0;poke(p,on1?mix(.45,1,sq):api.stare?.75*sq:0,dt);
    const ex=on1?Math.max(1,mood):mood>=3?3:mood===2?(p.thr<.75?2:1):mood===1?1:sq>.5?1:p.thr<.3?1:0;face(p,ex,on1?lip:0,dt);
    z+=sp/2}
   for(const p of out.slice()){p.t+=dt;const t=p.t,g=p.g,sp=api.talkers.includes(p);
    if(t<.55){const u=t/.55;g.position.set(mix(p.x0,p.x1,u),1.1*u*(1-u)*2.4,mix(p.z0,p.z1,u));const b=1+.45*Math.exp(-u*3)*Math.sin(u*16);g.scale.set(p.h*(2-b),p.h*b,p.h*mix(p.s0,b,Math.min(1,u*5)));g.rotation.set(0,0,-Math.sin(u*3.14)*.35);p.yaw=mix(p.yaw,-1.2,.2)}
    else if(p===pusher&&t>1.5){const u=ss(0,1,(t-1.5)/1.1),zz=stz+.5;g.scale.set(p.h,p.h,p.h);g.rotation.set(-.1*u,mix(-1.25,0,u),0);g.position.set(mix(p.x1,0,u),Math.abs(Math.sin(t*9))*.04*(1-u),mix(p.z1,zz,Math.min(1,u*1.6)))}
    else if(t<3.1&&(t<1.5||sp||api.hold===p)){const u=Math.min(1,(t-.55)/.8);g.position.set(p.x1,0,p.z1);g.scale.set(p.h,p.h*(1-.12*Math.exp(-u*6)*Math.cos(u*14)),p.h);g.rotation.y=-1.25*ss(0,.3,u);g.rotation.x=-.55*Math.sin(u*3.14);p.yaw=mix(p.yaw,0,.2);p.t2=t}
    else{const u=ss(0,1,(t-p.t2)/.75),e=L+.1;g.rotation.set(0,mix(-1.25,2.6,Math.min(1,u*3))*(u<.8?1:(1-u)*5),Math.sin(t*22)*.05);g.position.set(mix(p.x1,0,ss(.6,1,u)),Math.abs(Math.sin(t*11))*.05,mix(p.z1,e,Math.min(1,u*1.25)));
     if(t-p.t2>.75){p.st='q';p.w=.02;g.rotation.set(0,0,0);out.splice(out.indexOf(p),1);q.push(p)}}
    face(p,1,sp?lip:0,dt);poke(p,0,dt)}
   const st=L+.03-mix(hz[0],hz[1],S0.ln)*1.02+(on?0:.07)+(view?.5:0);stz+=(st-stz)*Math.min(1,dt*(view?3:14));S0.ln+=((on?.15+P*.85:0)-S0.ln)*Math.min(1,dt*10);S0.g.position.set(on&&P>.5?Math.sin(T*33)*.004*P:0,0,stz);S0.g.scale.setScalar(1.02);S0.yaw+=((view?RK==='tenjou'?1.2:-1.2:0)-S0.yaw)*Math.min(1,dt*5);
   if(one){one.g.position.set(0,0,L*.5);one.g.scale.set(one.h,one.h,one.h);one.g.rotation.set(0,0,0)}
   rear.forEach((p,i)=>{p.g.position.set(S0.g.position.x*(i+2),0,stz+.92*(i+1));p.g.scale.setScalar(.99+.02*i);p.sz=1;p.yaw+=((view||api.talkers.includes(p)?-1.2:0)-p.yaw)*Math.min(1,dt*6)});
   wide+=((pusher||RK==='kakariren'?1:0)-wide)*Math.min(1,dt*2);
   // カメラ: 長いうちは後ろのほうから見通し、短くなるほど真横へ回って寄る
   const k=1-ss(Math.log(1.3),Math.log(7),Math.log(L)),as=cam.aspect,near=Math.max(3.9,(Math.min(L,3)+1.5)/(2*Math.tan(.349)*as)*(as>.5?1.06:1))*(1+.3*wide);
   const z1=L*.5+.42+.55*wide,tx=mix(-.1,0,k),ty=mix(.95,as>.5?1.34:1.3,k),tz=mix(L-.75,z1,k),cx=mix(2.45,near*.97,k),cy=mix(2.15,1.6,k),c2=mix(L+4.9,z1+near*.16,k);
   if(!cz)cz=[cx,cy,c2,tx,ty,tz];const f=Math.min(1,dt*5),b=view?k:0,up=RK==='tenjou',fy=(y,d)=>up?CH-y+d:y;[cx*(1+.2*b),fy(cy+.35*b,0),c2+.12*b,tx,fy(ty+.42*b,view?.5*k:.25*k),tz+.12*b].forEach((a,i)=>cz[i]+=(a-cz[i])*f);
   // シャッターが動く間は、列のうしろから、シャッターのほうを見る
   sv+=((api.shut?1:0)-sv)*Math.min(1,dt*3);const S=sv*sv*(3-2*sv),w=(i,a)=>mix(cz[i],a,S),C=[w(0,2.15),w(1,1.75),w(2,Math.max(L,1)+3.3),w(3,-.1),w(4,1.25),w(5,-.9)];
   const jt=shake*shake*.05+(on?.03*ss(.82,1,P):0);cam.position.set(C[0],C[1]+jt*Math.sin(T*57),C[2]+jt*Math.sin(T*49));cam.lookAt(C[3],C[4],C[5]);view5=C;cam.updateMatrixWorld();
   right.forEach(o=>o.visible=warm>0||C[0]<WR-.12);
   sun.position.set(cz[3]+1.9,6.5,cz[5]+1.5);sun.target.position.set(0,.5,cz[5]);const r=mix(7,2.6,k),sh=sun.shadow.camera;if(Math.abs(sh.right-r)>.2){sh.left=-r;sh.right=r;sh.top=r;sh.bottom=-r;sh.near=.5;sh.far=22;sh.updateProjectionMatrix()}
   // 停電、シャッター
   dk+=(api.dark-dk)*Math.min(1,dt*(api.dark?40:9));const fk=api.dark?dk:dk>.05&&Math.sin(T*70)>.2?1:dk;rd.toneMappingExposure=1.05*(1-.95*fk);tube.color.copy(tc).multiplyScalar(1-fk);
   shK+=(api.shut-shK)*Math.min(1,dt*(api.shut>.5?1.6:3));for(const o of shut)o.position.y=o.userData.y+shK*2.4;back.forEach(o=>o.visible=warm>0||api.shut>.5||shK>.15);glow.visible=warm>0||shK>.004&&!back[0].visible;
   U.uL.value=L;if(api.quiet)return;
   if(im){const same=RK==='onaji',all=RK==='zenin';im.forEach((o,i)=>{o.visible=!all&&(!same||i===JI);o.count=same?N:o.n0});sm.count=all?N+1:RK==='kakariren'?4:RK==='hiban'?2:1;
    for(const p of ps){mat(p);const st=all||(RK==='hiban'&&p===api.sp);if(one&&p!==one){if(!all)im[p.c].setMatrixAt(p.n,ZERO)}else if(st){put(sm,all?p.i+1:1,p,.1);if(!all)im[p.c].setMatrixAt(p.n,ZERO)}else if(same)put(im[JI],p.i,p);else put(im[p.c],p.n,p)}
    if(RK==='kakariren')rear.forEach((p,i)=>{mat(p);put(sm,i+1,p,S0.ln)});S0.sg=RK==='tenjou'?-1:1;mat(S0);S0.yaw*=1;put(sm,0,S0,S0.ln);for(const o of[...im,sm])for(const a of[o.instanceMatrix,o.A,o.B])a.needsUpdate=true}
   fr++;if(U.uK.value>0){rd.shadowMap.autoUpdate=lv<2||fr%2===0;mirror()}rd.shadowMap.autoUpdate=!(U.uK.value>0)&&(lv<2||fr%2===0);rd.render(sc,cam);if(warm&&!--warm)for(const o of cull.splice(0))o.frustumCulled=true;api.tri=rd.info.render.triangles}};
 return api}
