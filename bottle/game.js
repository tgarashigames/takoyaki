/* 「瓶の中の、この部屋」
   Above, a ship's cabin with one side open and you in it. Below, your two hands with a bottle; inside the bottle is the same cabin.
   Everything is drawn once, straight to the screen: no picture passes, no added grain, and nothing is drawn while nothing moves.
   One state (S) and one skeleton drive every copy, so they can never disagree.
   All lighting is worked out in "room space" (metres, floor centre at 0,0,0), which is why a copy 1/26 the size
   needs nothing of its own except the matrix that says where it is.
   The models, light maps and body are made by the scripts in tools/ (see tools/README.md). */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const $=i=>document.getElementById(i),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const W=1.8,H=2.7,HOLE=.33,K26=26,SC=1/K26,MOUTH=3.92,RAD=Math.PI/180;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,manual=location.hash==='#manual';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,ease=k=>k*k*(3-2*k),sstep=(a,b,x)=>ease(clamp((x-a)/(b-a),0,1));
const cv=$('view'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.autoClear=false;R.toneMapping=THREE.NoToneMapping;R.info.autoReset=false;

/* ---------- state ---------- */
const fresh=()=>({lit:0,wall:0,vw:0,x:.05,z:.55,yaw:2.7,look:-.05,have:1,hold:1,lidO:0,
 roll:0,pitch:0,vr:0,vp:0,tr:0,tp:0,trunk:{z:1.38,v:0},shelf:{x:0,v:0},chair:{x:.72,v:0},ball:{x:1.35,v:0},lampR:0,lampP:0,lvr:0,lvp:0,
 found:0,key:null,ins:0,door:0,jug:'room',cork:1,lid:0,level:0,goal:0,flow:0,wr:0,wp:0,wvr:0,wvp:0,
 dl:{trunk:[0,0,0],desk:[0,0,0],bed:[0,0,0,0]},ul:{trunk:0,desk:0,bed:0},dr:{desk:0,bed:0},wax:1,melt:0,cab:0,lever:0,shut:0,sq:'',btn:'hand',bt:0,paper:'room',pp:null,lamp1:0,peer:0,
 drop:null,dropIn:6,sunk:0,rise:0,top:0,full:0,flip:0,over:0,fin:0,shake:0,flash:0,done:false,end:null,secs:0,seen:{}});
let S=fresh(),playing=false,T=0;

/* ---------- sound: made here, no files ---------- */
let AC=null,out,noise,sound=true,pourG,seaG;
function audio(){if(AC){AC.resume();return}try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 out=AC.createGain();out.gain.value=sound?.7:0;out.connect(AC.destination);
 noise=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const loop=(type,f,q)=>{const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(out);s.start();return g};
 seaG=loop('lowpass',320,.4);seaG.gain.value=.09;const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.11;lg.gain.value=.05;l.connect(lg).connect(seaG.gain);l.start();
 pourG=loop('bandpass',900,.5)}
function hit(f,len,v,type='sine',end=.5){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*end,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05)}
function puff(f,len,v,q=1){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*2);s.stop(t+len)}
const later=(f,ms)=>tweens(ms/1000,()=>{}).then(f);
const sfx={thud:v=>{hit(78,.5,.7*v);puff(180,.3,.6*v);puff(2400,.05,.12*v)},ting:v=>{hit(2300,.9,.16*v,'sine',.98);hit(3480,.6,.08*v,'sine',.98)},boom:()=>{hit(52,1.4,1);puff(140,.7,1);hit(392,2.2,.14,'triangle',.97);hit(587,1.7,.07,'triangle',.98)},
 pop:()=>{hit(420,.09,.5,'sine',2.2);puff(900,.06,.3)},lid:()=>{puff(210,.6,.8);hit(64,.5,.6)},drip:v=>{hit(900,.12,.3*v,'sine',1.9)},plop:()=>{hit(240,.3,.5,'sine',1.7);puff(700,.5,.4)},click:()=>{puff(1900,.04,.3);hit(700,.05,.12)}};

/* ---------- loading: one packed file for shapes, plain pictures for surfaces ---------- */
const SRC=window.ASSETS||{},url=n=>SRC[n]||new URL('./'+n,document.baseURI).href;
const need=[];let got=0;const bar=()=>{if(!ready)$('start').textContent=`読み込み中 ${Math.round(got/need.length*100)}%`};let ready=false;
const track=p=>{need.push(p);p.then(()=>{got++;bar()});return p};
const tex=(n,o={})=>{const t=new THREE.Texture();t.wrapS=t.wrapT=o.clamp?THREE.ClampToEdgeWrapping:THREE.RepeatWrapping;if(o.srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=o.an??8;if(o.nomip){t.generateMipmaps=false;t.minFilter=THREE.LinearFilter}
 track(new Promise((ok,no)=>{const i=new Image();i.onload=()=>{t.image=i;t.needsUpdate=true;ok()};i.onerror=()=>no(new Error(n));i.src=url('tex/'+n+'.webp')}));return t};
const paint=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
async function unpack(){const u=url('room.bin');let b;if(u.startsWith('data:'))b=Uint8Array.from(atob(u.split(',')[1]),c=>c.charCodeAt(0)).buffer;else{const r=await fetch(u);if(!r.ok)throw new Error('room.bin');b=await r.arrayBuffer()}
 if(new Uint8Array(b,0,2)[0]===31)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n,A={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,uint32:Uint32Array};
 const arr=([at,len,t])=>new A[t](b,o+at,len);
 for(const m of h.mesh){const g=new THREE.BufferGeometry(),q=arr(m.p),p=new Float32Array(m.n*3),u=arr(m.uv),uv=new Float32Array(m.n*2);for(let i=0;i<m.n;i++){for(let k=0;k<3;k++)p[i*3+k]=q[i*3+k]/65535*m.ex+m.lo[k];uv[i*2]=u[i*2]/65535*m.us+m.uo[0];uv[i*2+1]=u[i*2+1]/65535*m.us+m.uo[1]}
  const at=(n,a,s,norm=true)=>g.setAttribute(n,new THREE.BufferAttribute(a,s,norm));at('position',p,3,false);at('uv',uv,2,false);at('normal',arr(m.nr),4);if(m.u2)at('uv1',arr(m.u2),2);
  at('color',m.c?arr(m.c):new Uint8Array(m.n*3).fill(255),3);if(m.j){at('skinIndex',arr(m.j),4,false);at('skinWeight',arr(m.w),4)}g.setIndex(new THREE.BufferAttribute(arr(m.i),1));g.computeBoundingSphere();m.geo=g;m.lod=light(g,arr(m.l))}
 return h}
/* one shape cut into what belongs to each wall (north, east, south, west) and the rest, so the wall nearest you can be left out */
const WD=[p=>W+p[2],p=>W-p[0],p=>W-p[2],p=>W+p[0]];
function byWall(g){const p=g.attributes.position,ix=g.index.array,L=[[],[],[],[],[]];for(let i=0;i<ix.length;i+=3){const c=[0,1,2].map(k=>(p.getComponent(ix[i],k)+p.getComponent(ix[i+1],k)+p.getComponent(ix[i+2],k))/3);let w=4,b=9;for(let k=0;k<4;k++){const d=WD[k](c);if((d<.075||d<.32&&c[1]>1.02&&c[1]<2.62)&&d<b){b=d;w=k}}L[w].push(ix[i],ix[i+1],ix[i+2])}
 return L.map(a=>{if(!a.length)return null;const q=new THREE.BufferGeometry();for(const n in g.attributes)q.setAttribute(n,g.attributes[n]);q.setIndex(new THREE.BufferAttribute(new Uint16Array(a),1));q.boundingSphere=g.boundingSphere;return q})}
/* the same corners with fewer triangles (made by tools/lod.mjs): for the copy in the bottle and the shadows */
function light(g,ix){const q=new THREE.BufferGeometry();for(const n in g.attributes)q.setAttribute(n,g.attributes[n]);q.setIndex(new THREE.BufferAttribute(ix,1));q.boundingSphere=g.boundingSphere;return q}

/* ---------- light and surface, one shader for everything solid ---------- */
const BULB=V(.70,2.045,-.55),FLAME=V(1.595,.985,-.07);
const U={lit:{value:0},can:{value:1},t:{value:0},lv:{value:-9},n:{value:V(0,1,0)},flow:{value:0},bulb:{value:BULB},flame:{value:FLAME},
 envL:{value:tex('env_lamp',{clamp:false,an:1})},envC:{value:tex('env_candle',{clamp:false,an:1})},shS:{value:null},shD:{value:null},shM:{value:[]},shL:{value:[]},shC:{value:[]},hole:{value:0},ex:{value:6},up:{value:1},glowk:{value:0}};
/* light to screen colour, done where each thing is drawn */
const TONE=`uniform float ex;vec3 fit_(vec3 x){vec3 p=x*(x+.0245786)-.000090537,q=x*(.983729*x+.4329510)+.238081;return p/q;}
 vec3 tone(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=clamp(O*fit_(I*(min(c,vec3(40.))*ex*vec3(.90,1.,1.20))),0.,1.);return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));}`;
const SURF=`uniform float lv,t,up;uniform vec3 n;
 float wave(vec2 p){float a=.009*sin(p.x*3.1+p.y*1.2+t*1.6)+.007*sin(p.y*4.3-p.x*1.9-t*1.9);a+=.0035*sin(p.x*7.7+p.y*5.1+t*2.7+a*90.)+.003*sin(p.y*10.3-p.x*6.7-t*3.1+a*120.);return a+.0016*sin(p.x*17.+p.y*13.+t*4.3+a*160.);}
 float surf(vec2 p){return lv-(n.x*p.x+n.z*p.y)/n.y+wave(p);}`;
const CAUS=`float caus(vec2 p){vec2 i=p;float c=1.;for(int k=0;k<3;k++){float s=t*.7*(1.-3.5/float(k+1));i=p+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x));c+=1./length(vec2(p.x/(sin(i.x+s)/.005),p.y/(cos(i.y+s)/.005)));}c=1.17-pow(c/3.,1.4);return clamp(pow(abs(c),8.),0.,3.);}`;
const ENV=`uniform sampler2D envL,envC;uniform float lit,can;
 vec3 box(vec3 p,vec3 d){vec3 a=(vec3(1.8,2.7,1.8)-p)/d,b=(vec3(-1.8,0.,-1.8)-p)/d,m=max(a,b);float k=max(min(min(m.x,m.y),m.z),0.);return p+d*k-vec3(0.,1.45,.1);}
 vec3 env(vec3 p,vec3 d,float rough){vec3 q=normalize(box(clamp(p,vec3(-1.78,.02,-1.78),vec3(1.78,2.68,1.78)),d));vec2 u=vec2(atan(q.x,-q.z)*.1591549+.5,asin(clamp(q.y,-1.,1.))*.3183099+.5);float l=rough*6.2;vec3 a=vec3(0.),c=a;if(lit>.01)a=textureLod(envL,u,l).rgb;if(lit<.7)c=textureLod(envC,u,l).rgb;return a*a*__EL__*lit+c*c*__EC__*can;}`;
const VERT=`uniform mat4 inv;varying vec3 vR,vN,vC;varying vec2 vU;varying vec3 vO;
#ifdef LM
attribute vec2 uv1;varying vec2 vL;
#endif
#include <skinning_pars_vertex>
void main(){vU=uv;vC=color;vO=position;
#ifdef LM
vL=uv1;
#endif
#ifdef USE_SKINNING
mat4 m=getBoneMatrix(skinIndex.x)*skinWeight.x+getBoneMatrix(skinIndex.y)*skinWeight.y+getBoneMatrix(skinIndex.z)*skinWeight.z+getBoneMatrix(skinIndex.w)*skinWeight.w;
vR=(m*vec4(position,1.)).xyz;vN=mat3(m)*normal;vec4 w=modelMatrix*vec4(vR,1.);
#else
vec4 w=modelMatrix*vec4(position,1.);vR=(inv*w).xyz;vN=mat3(inv)*mat3(modelMatrix)*normal;
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`;
const FRAG=`precision highp sampler2DShadow;uniform mat4 inv;uniform sampler2D map,nr,mark;uniform vec3 tint,dif,emi;uniform float metal,rgh,bump,hole,real,alphaT,head;uniform vec3 bulb,flame;
 varying vec3 vR,vN,vC,vO;varying vec2 vU;${ENV}${SURF}${CAUS}${TONE}
#ifdef LM
 uniform sampler2D lmL,lmC;varying vec2 vL;
#else
 uniform vec3 shL[9],shC[9];
#endif
 uniform sampler2DShadow shS,shD;uniform mat4 shM[5];
 float shadow(vec3 p,vec3 N){vec3 d=p-bulb;float y=normalize(d).y;float cone=1.-smoothstep(-.17,-.07,y);if(cone<=0.)return 0.;p+=N*.012;d=p-bulb;vec3 a=abs(d);int f=(-d.y>a.x&&-d.y>a.z)?0:(a.x>a.z?(d.x>0.?1:2):(d.z>0.?3:4));vec4 q=shM[f]*vec4(p,1.);vec3 s=q.xyz/q.w;s.z-=.0012;vec2 lo=vec2(float(f%3)/3.,float(f/3)*.5)+.003,hi=lo+vec2(1./3.,.5)-.006;
  float e=0.;for(int i=0;i<2;i++){float k=i==0?.0011:-.0011;vec3 c=vec3(clamp(s.xy+vec2(k*.667,k),lo,hi),s.z);e+=min(texture(shS,c),texture(shD,c));}return e*.5*cone;}
#ifndef LM
 vec3 irr(vec3 c[9],vec3 v){return max(c[0]*.282095+c[1]*.488603*v.y+c[2]*.488603*v.z+c[3]*.488603*v.x+c[4]*1.092548*v.x*v.y+c[5]*1.092548*v.y*v.z+c[6]*.315392*(3.*v.z*v.z-1.)+c[7]*1.092548*v.x*v.z+c[8]*.546274*(v.x*v.x-v.y*v.y),vec3(0.));}
#endif
 float ggx(vec3 N,vec3 L,vec3 E,float r){vec3 h=normalize(L+E);float a=r*r,a2=a*a,d=max(dot(N,h),0.),q=d*d*(a2-1.)+1.;float nl=max(dot(N,L),0.),nv=max(dot(N,E),.02),k=a*.5;return a2/(3.14159*q*q)*nl/(4.*(nl*(1.-k)+k)*(nv*(1.-k)+k));}
 void main(){
 #ifdef HEAD
  if(head>.5&&vO.y>1.40)discard;
 #endif
  vec4 tx=texture2D(map,vU);
 #ifdef SKIN
  {vec2 q=vec2(vO.x/.090+.5,(vO.y-MARKY)/.030+.5);if(vO.z>.05&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)tx.rgb=mix(tx.rgb,vec3(.055,.012,.010),texture2D(mark,q).a*.88);}
 #endif
 #ifdef CUT
  tx.a=(tx.a-alphaT)/max(fwidth(tx.a),1e-4)+.5;if(tx.a<=0.)discard;
 #endif
  vec3 al=tx.rgb*vC*tint;vec3 eye=(inv*vec4(cameraPosition,1.)).xyz,E=normalize(eye-vR),N=normalize(vN);if(!gl_FrontFacing)N=-N;
  float ro=rgh,wetk=0.;
 #ifdef NR
  vec3 q=texture2D(nr,vU).xyz;vec2 b=(q.xy*2.-1.)*bump;ro*=q.z;vec3 px=dFdx(vR),py=dFdy(vR);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 r1=cross(py,N),r2=cross(N,px);vec3 Tn=r1*ux.x+r2*uy.x,Bn=r1*ux.y+r2*uy.y;float dt=max(dot(Tn,Tn),dot(Bn,Bn));if(dt>0.){dt=inversesqrt(dt);N=normalize(N+Tn*dt*b.x+Bn*dt*b.y);}
 #endif
  float dep=lv>.0?up*(surf(vR.xz)-vR.y):-9.;float near=vR.y<3.?(1.-smoothstep(0.,.12,-dep)):0.;ro=mix(ro,ro*.35,near*(1.-metal));al*=1.-.4*near;ro=clamp(ro,.05,1.);
 #ifdef LM
  vec3 a=texture2D(lmL,vL).rgb,c=texture2D(lmC,vL).rgb;vec3 ind=a*a*__LL__*lit,cd=c*c*__LC__*can;vec3 amb=ind+cd+vec3(.011,.0088,.0072)*lit;float so=clamp(dot(amb,vec3(.3,.6,.1))/(.035+.10*lit),.12,1.);
 #else
  float up=clamp(vR.y/1.2,.35,1.);vec3 amb=(irr(shL,N)*lit+irr(shC,N)*can)*mix(1.,up,.6)+vec3(.011,.0088,.0072)*lit;vec3 cL=flame-vR;float cr=dot(cL,cL);cL/=sqrt(cr);amb+=vec3(1.,.58,.24)*__KC__*can*max(dot(N,cL),0.)/max(cr,.02);float so=.75*up;
 #endif
  vec3 L=bulb-vR;float r2_=dot(L,L);L/=sqrt(r2_);float nl=dot(N,L);float sh=real*lit>.001&&nl>NLMIN?shadow(vR,normalize(vN)*(gl_FrontFacing?1.:-1.)):0.;vec3 li=vec3(1.,.72,.42)*__KL__*lit*real*sh/max(r2_,.03);
 #ifdef SKIN
  vec3 df=vec3(max(nl,0.));vec3 wr=clamp((vec3(nl)+vec3(.34,.13,.08))/vec3(1.34,1.13,1.08),0.,1.);df=mix(df,wr*wr*.55+wr*.45,.85);
 #else
  vec3 df=vec3(max(nl,0.));
 #endif
  vec3 f0=mix(vec3(.04),al,metal),dc=al*(1.-metal);vec3 col=dc*(amb+li*df);
  float nv=max(dot(N,E),0.);vec4 k4=ro*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(k4.x*k4.x,exp2(-9.28*nv))*k4.x+k4.y;vec2 ab=vec2(-1.04,1.04)*a4+k4.zw;
  /* what a rough face mirrors is soft: from the smooth normal, never the bare bulb, or single points of light sparkle in the dark */vec3 Ne=normalize(mix(normalize(vN)*(gl_FrontFacing?1.:-1.),N,mix(.35,.8,metal)));col+=min(env(vR,reflect(-E,Ne),mix(max(ro,.60),max(ro,.30),metal)),vec3(mix(.05,.6,metal)+.02))*(f0*ab.x+ab.y)*so;
  vec3 h=normalize(L+E);vec3 F=f0+(1.-f0)*pow(1.-max(dot(h,E),0.),5.);col+=li*3.14159*ggx(N,L,E,max(ro,.12))*F;
  col+=emi*lit+vec3(1.,.82,.6)*hole*.10*dc*max(N.y,0.)*exp(-dot(vR.xz,vR.xz)*3.);
  if(lv>0.&&vR.y<3.){if(dep>0.){float cs=caus(vR.xz*2.6+vR.y*1.3);col=col*exp(-vec3(1.25,.42,.44)*min(dep,1.6)*.8)+dc*vec3(.45,.85,.8)*cs*.13*(.10+lit)*exp(-dep*.5);}
   else col+=dc*vec3(.6,.8,.75)*caus(vR.xz*2.+vR.y*2.2)*.06*(.12+lit)*exp(dep*.8);}
 #ifdef CUT
  gl_FragColor=vec4(tone(col),clamp(tx.a,0.,1.));
 #else
  gl_FragColor=vec4(tone(col),1.);
 #endif
 }`;
const fill=(s,h)=>s.replace(/__(EL|EC|LL|LC|KL|KC)__/g,(_,k)=>h.k[k].toFixed(5));
const white=(()=>{const t=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t})();
const P={/* name: colour, metal, roughness, bump, tint */
 wood:[1,0,1,.8],oak:[1,0,1,.9],paint:[1,0,1,.8],brass:[1,1,1,.5,[.88,.60,.28]],iron:[1,.8,1,1],leather:[1,0,1,.6],linen:[1,0,1,.7],wool:[1,0,1,1],cork:[1,0,1,.8],rope:[1,0,1,1],print:[2,0,.85],wax:[0,0,.4],black:[0,0,.5],glassy:[0,0,.08],
 skin:[3,0,.50],outfit:[4,0,.92,.9],shoes:[4,0,.6,.7],hair:[5,0,.62],brows:[5,0,.8],lashes:[5,0,.8],eyes:[5,0,.09]};
const TX={};for(const k in P){const p=P[k];if(p[0]){TX[k]={map:tex(k+'_c',{srgb:true,clamp:p[0]>1&&p[0]!==4&&k!=='print'?false:false})};if(p[3])TX[k].nr=tex(k+'_n')}}
const LMX={static:['lm_static_lamp','lm_static_candle'],mov:['lm_mov_lamp','lm_mov_candle']};for(const k in LMX)LMX[k]=LMX[k].map(n=>tex(n,{clamp:true,an:2}));
let HD=null;
function solid(name,inv,lm,o={}){const p=P[name],t=TX[name]||{},d={};if(lm)d.LM=1;if(t.nr)d.NR=1;d.NLMIN=p[0]===3?'-.35':'0.';if(p[0]===3){d.SKIN=1;d.MARKY='1.5575'}if(p[0]===5)d.CUT=1;if(p[0]>=3)d.HEAD=1;
 const u={...U,inv,map:{value:t.map||white},tint:{value:new THREE.Color(...(p[4]||[1,1,1]))},emi:{value:o.emi||V()},metal:{value:p[1]},rgh:{value:p[2]},bump:{value:p[3]||0},real:{value:o.real??1},alphaT:{value:name==='hair'?.35:.4},head:o.head||{value:0}};
 if(t.nr)u.nr={value:t.nr};if(p[0]===3)u.mark={value:markTex};if(lm){u.lmL={value:LMX[lm][0]};u.lmC={value:LMX[lm][1]}}
 const m=new THREE.ShaderMaterial({uniforms:u,defines:d,vertexShader:VERT,fragmentShader:fill(FRAG,HD),vertexColors:true,side:p[0]===5||name==='outfit'||o.two?THREE.DoubleSide:THREE.FrontSide});if(p[0]===5){m.alphaToCoverage=true}return m}

/* ---------- water ---------- */
const waterMat=(inv,side)=>new THREE.ShaderMaterial({uniforms:{...U,inv,front:{value:side}},transparent:true,depthWrite:false,side:2,
 vertexShader:`${SURF}uniform mat4 inv;varying vec3 vR;varying float raw;uniform float front;void main(){vec3 p=position;raw=surf(p.xz);if(front>.5)p.y=up>0.?(uv.y>.5?clamp(raw,0.,2.7):0.):(uv.y>.5?2.7:clamp(raw,0.,2.7));else p.y=clamp(raw,0.,2.7);vR=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`${SURF}${CAUS}${TONE}uniform mat4 inv;uniform vec3 bulb;uniform float front,flow;varying vec3 vR;varying float raw;__ENV__void main(){if(raw<.004)discard;vec3 eye=(inv*vec4(cameraPosition,1.)).xyz,E=normalize(eye-vR);
  if(front>.5){float d=up*(surf(vR.xz)-vR.y);float edge=(1.-smoothstep(.0,.05,d));vec3 c=mix(vec3(.03,.13,.12),vec3(.006,.04,.045),clamp(d/2.4,0.,1.))*(.10+lit*.45);c+=vec3(.4,.7,.62)*edge*.12*(.15+lit);gl_FragColor=vec4(tone(c),clamp(.20+d*.10,0.,.42)+edge*.25);return;}
  if(raw>2.696)discard;
  float e=.02;vec2 p=vR.xz;vec3 N=normalize(vec3(-(wave(p+vec2(e,0.))-wave(p-vec2(e,0.)))/e*1.1,1.,-(wave(p+vec2(0.,e))-wave(p-vec2(0.,e)))/e*1.1));
  float r=length(p);N.xz+=normalize(p+1e-4)*sin(r*26.-t*11.)*.22*flow*exp(-r*1.8);N=normalize(N);bool und=E.y<0.;vec3 M=und?-N:N;
  float f=.02+.98*pow(1.-max(dot(M,E),0.),5.);if(und)f=smoothstep(.75,.55,dot(M,E))*.9;vec3 Lr=normalize(bulb-vR);float sp=pow(max(dot(reflect(-E,N),Lr),0.),500.);
  vec3 rf=reflect(-E,M);rf.y=und?-abs(rf.y):abs(rf.y);vec3 c=mix(vec3(.010,.045,.042)*(.06+lit*.6),env(vR,rf,.03),f);c+=vec3(1.,.72,.42)*sp*14.*lit;
  float foam=(1.-smoothstep(.12,.42,r+.06*sin(atan(p.y,p.x)*7.+t*9.)))*flow;c+=vec3(.75,.88,.84)*foam*(.03+lit*.16);gl_FragColor=vec4(tone(c),clamp(.38+f*.6+foam*.5,0.,.97));}`.replace('__ENV__',fill(ENV,HD).replace('uniform float lit,can;','uniform float lit,can;')).replace('smoothstep(.75,.55,dot(M,E))','(1.-smoothstep(.55,.75,dot(M,E)))')});
const fallMat=()=>new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:2,vertexShader:`varying vec2 v;varying vec3 N,E;void main(){v=vec2(uv.x,position.y*length(modelMatrix[1].xyz)/length(modelMatrix[0].xyz));vec4 w=modelMatrix*vec4(position,1.);N=normalize(mat3(modelMatrix)*vec3(normal.x,0.,normal.z));E=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`${TONE}uniform float t,lit;varying vec2 v;varying vec3 N,E;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float w=24.;return mix(mix(h(vec2(mod(i.x,w),i.y)),h(vec2(mod(i.x+1.,w),i.y)),f.x),mix(h(vec2(mod(i.x,w),i.y+1.)),h(vec2(mod(i.x+1.,w),i.y+1.)),f.x),f.y);}
 void main(){float y=v.y*.9+t*7.;float a=ns(vec2(v.x*24.,y*.55)),b=ns(vec2(v.x*24.+7.,y*1.3+t*2.));float s=smoothstep(.3,.85,a*.65+b*.5);float rim=pow(1.-abs(dot(normalize(N),normalize(E))),1.5);vec3 c=mix(vec3(.04,.11,.11),vec3(.85,.92,.88),s*.6+rim*.25)*(.03+lit*.20);gl_FragColor=vec4(tone(c),clamp(.22+s*.45+rim*.35,0.,.9));}`});
const VH={value:800};
const sprayGeo=(()=>{const N=140,g=new THREE.BufferGeometry(),a=new Float32Array(N*3);for(let i=0;i<N*3;i++)a[i]=Math.random();g.setAttribute('position',new THREE.BufferAttribute(a,3));g.boundingSphere=new THREE.Sphere(V(),9);return g})();
const sprayMat=s=>new THREE.ShaderMaterial({uniforms:{...U,s:{value:s},vh:VH},transparent:true,depthWrite:false,vertexShader:`uniform float t,flow,s,vh;varying float a;void main(){float k=fract(t*(.9+position.x*.7)+position.y*7.);float g=position.z*6.283;float r=.12+k*(.18+.5*position.x);float y=k*(1.5+position.y*1.3)-k*k*(2.1+position.x);vec4 m=modelViewMatrix*vec4(cos(g)*r,y*.62,sin(g)*r,1.);a=(1.-k)*flow;gl_Position=projectionMatrix*m;gl_PointSize=clamp((.012+.02*position.y)*s*vh*projectionMatrix[1][1]/-m.z,1.,14.);}`,fragmentShader:`${TONE}uniform float lit;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(tone(vec3(.75,.88,.85)*(.03+lit*.17)),a*(1.-smoothstep(.1,.5,d))*.6);}`});
const glow=paint(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.18,'rgba(255,255,255,.42)');q.addColorStop(.5,'rgba(255,255,255,.09)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
const halo=(c,s)=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:c,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));o.scale.setScalar(s);o.renderOrder=9;return o};
/* the flame of the candle */
const flameMat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:2,vertexShader:`varying vec2 v;void main(){v=uv;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz);vec3 u=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 r=normalize(cross(u,vec3(0.,0.,1.)));c.xyz+=(r*position.x+u*position.y)*s;gl_Position=projectionMatrix*c;}`,
 fragmentShader:`uniform float t,can;varying vec2 v;void main(){vec2 p=vec2(v.x*2.-1.,v.y);p.x+=.10*sin(t*7.+p.y*3.)*p.y*p.y;float w=.36*sqrt(max(p.y,0.))*(1.-p.y)*2.2;float a=1.-smoothstep(w*.35,w+.02,abs(p.x));a*=smoothstep(0.,.10,p.y);vec3 c=mix(vec3(1.3,.35,.05),vec3(2.4,1.7,.8),smoothstep(.0,.9,a));c=mix(vec3(.12,.2,.9),c,smoothstep(.03,.28,p.y));gl_FragColor=vec4(min(c*a*can*1.3,vec3(1.)),1.);}`});

/* ---------- panes: dark, with the room in them ---------- */
const paneMat=inv=>new THREE.ShaderMaterial({uniforms:{...U,inv},side:2,vertexShader:`uniform mat4 inv;varying vec3 vR,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vR=(inv*w).xyz;vN=mat3(inv)*mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform mat4 inv;varying vec3 vR,vN;${fill(ENV,HD)}${TONE}void main(){vec3 E=normalize((inv*vec4(cameraPosition,1.)).xyz-vR),N=normalize(vN);if(dot(N,E)<0.)discard;float f=.04+.96*pow(1.-max(dot(N,E),0.),5.);gl_FragColor=vec4(tone(vec3(.0008,.0014,.0020)*(1.+lit)+env(vR,reflect(-E,N),.05)*f),1.);}`});
/* the bottle's own glass: clear in the middle, bright and green where it turns away */
const DAY={value:0};
const glassMat=(side,k,R0)=>new THREE.ShaderMaterial({side,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{...U,k:{value:k},day:DAY,inv:R0||{value:new THREE.Matrix4()}},
 vertexShader:'uniform mat4 inv;varying vec3 N,P,O;void main(){O=position;vec4 w=modelMatrix*vec4(position,1.);P=(inv*w).xyz;N=normalize(mat3(inv)*mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`uniform mat4 inv;uniform float k,day;varying vec3 N,P,O;${fill(ENV,HD)}${TONE}
 void main(){vec3 n=normalize(N),E=normalize((inv*vec4(cameraPosition,1.)).xyz-P);if(dot(n,E)<0.)n=-n;float d=max(dot(n,E),0.),f=.04+.96*pow(1.-d,5.);vec3 r=reflect(-E,n);
 vec3 c=day>.5?mix(vec3(.55,.62,.66),vec3(.95,.75,.6),smoothstep(-.2,.5,r.y))*f*1.2:env(P,r,.04)*f*1.3+env(P,r,.0)*.02;float rim=1.-smoothstep(.0,.40,d),rm=rim*rim;
 vec3 through=day>.5?vec3(0.):env(P,normalize(refract(-E,n,.72)+vec3(0.,.15,0.)),.45);c+=through*vec3(.45,.85,.76)*rm*.55;
 float base=1.-smoothstep(-.004,.010,O.y);c+=through*vec3(.4,.8,.7)*base*.5;float a=clamp(rm*.72+.02+base*.35,0.,.9);a=clamp(a+day*(rim*.34+.03),0.,.92);c=c*(1.+day)+day*vec3(.02,.09,.09)*rim;gl_FragColor=day>.5?vec4(tone(c/max(a,.10))*a*k,a*k):vec4(tone(c*k),a*k);}`});
const PROF=[[0,-.008],[.088,-.008],[.101,-.004],[.1055,.006],[.106,.02],[.106,.098],[.105,.106],[.098,.1125],[.080,.1165],[.045,.119],[.024,.1215],[.0178,.126],[.0165,.131],[.0165,.142],[.0200,.1435],[.0208,.148],[.019,.1515],[.0150,.1510],[.0140,.146],[.0140,.122]];
const lathe=(n,seg)=>new THREE.LatheGeometry(new THREE.CatmullRomCurve3(PROF.map(q=>V(q[0],q[1],0)),false,'centripetal').getPoints(n).map(q=>new THREE.Vector2(Math.max(0,q.x),q.y)),seg);
const glassGeo=lathe(110,96),glassMid=lathe(56,64),glassLow=lathe(22,24);

/* ---------- one copy of everything ---------- */
const ORDER=['static','pane','shelf','trunk','trunklid','chair','ball','door','lamp','lid','key','jug','me'];
const sk={bones:[],by:{},rest:{},skel:null},body=new THREE.Group();
function makeSkeleton(){const bs=HD.bones.map(([n,p,x,y,z,tx,ty,tz])=>{const b=new THREE.Bone();b.name=n;sk.by[n]=b;sk.rest[n]={h:V(x,y,z),t:V(tx,ty,tz)};return b});HD.bones.forEach(([n,p],i)=>{const h=sk.rest[n].h;if(p<0){bs[i].position.copy(h);body.add(bs[i])}else{bs[i].position.copy(h).sub(sk.rest[HD.bones[p][0]].h);bs[p].add(bs[i])}});
 sk.bones=bs;sk.skel=new THREE.Skeleton(bs,HD.bones.map(b=>new THREE.Matrix4().makeTranslation(-b[2],-b[3],-b[4])))}
const plate=[];
function room(kind){/* 0 the room you are in, 1 the one in the bottle, 2 the one in the bottle in the bottle */
 const inv={value:new THREE.Matrix4()},r={g:new THREE.Group(),inv,kind,head:{value:0},o:{},solid:[],near:[[],[],[],[]]};const M={},mat=(m,lm,o={})=>{const k=m+(lm||'')+(o.k||'');return M[k]||(M[k]=solid(m,inv,lm,{...o,head:r.head,mini:kind>0}))};
 for(const n of ORDER){const g=r.o[n]=new THREE.Group();r.g.add(g)}
 for(const m of HD.mesh){const g=r.o[m.g];let mt,ob;if(m.g==='me'){ob=new THREE.SkinnedMesh(m.geo,mat(m.m,null));ob.bindMode='detached';ob.bind(sk.skel,new THREE.Matrix4());ob.frustumCulled=false;ob.isMe=1}
  else{const lm=m.g==='static'?'static':m.g==='pane'||m.g==='key'?null:'mov';if(m.g==='pane')mt=paneMat(inv);else if(m.g==='lamp')mt=mat(m.m,lm,{k:'L',real:0,emi:V()});else mt=mat(m.m,lm);if(m.g==='ball')mt=mat('glassy',lm);if(m.g==='static'||m.g==='pane'){const f=byWall(m.geo),l=byWall(m.lod);f.forEach((q,i)=>{if(!q)return;const o=new THREE.Mesh(q,mt);o.userData={n:m.g,full:q,lod:l[i]||q};if(kind)o.geometry=o.userData.lod;g.add(o);r.solid.push(o);if(i<4)r.near[i].push(o)});continue}
   ob=new THREE.Mesh(m.geo,mt);if(m.g==='trunklid'||m.g==='jug'||m.g==='lamp'||m.g==='door')mt.side=THREE.DoubleSide;g.position.set(...m.at)}
  ob.userData.n=m.g;ob.userData.full=m.geo;ob.userData.lod=m.lod;if(kind)ob.geometry=m.lod;g.add(ob);r.solid.push(ob)}
 r.home={};for(const n of ORDER)r.home[n]=r.o[n].position.clone();
 /* bulb, flame */
 const bulb=r.bulb=new THREE.Mesh(new THREE.SphereGeometry(.030,18,14),new THREE.MeshBasicMaterial({color:'#000'}));bulb.position.set(0,-.545,0);r.o.lamp.add(bulb);r.halo=halo('#ffb668',.75);r.halo.position.copy(bulb.position);r.o.lamp.add(r.halo);r.pull=halo('#ffd59a',.12);r.pull.position.set(.117,-.79,0);r.o.lamp.add(r.pull);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(.026,.046).translate(0,.019,0),flameMat);fl.position.set(FLAME.x,.952,FLAME.z);fl.renderOrder=8;fl.frustumCulled=false;r.g.add(fl);r.fh=halo('#ff9a48',.34);r.fh.position.copy(FLAME);r.g.add(r.fh);
 /* water */
 const ws=new THREE.PlaneGeometry(2*W-.004,2*W-.004,36,36).rotateX(-Math.PI/2);r.ws=new THREE.Mesh(ws,waterMat(inv,0));r.ws.renderOrder=4;r.wet=[r.ws];
 for(let i=0;i<4;i++){const q=new THREE.PlaneGeometry(2*W-.004,1,30,1).translate(0,0,W-.002).rotateY(i*Math.PI/2);const m=new THREE.Mesh(q,waterMat(inv,1));m.renderOrder=7;m.material.side=THREE.FrontSide;r.wet.push(m)}
 for(const o of r.wet){o.frustumCulled=false;r.g.add(o)}
 r.fall=new THREE.Group();r.fall.position.y=MOUTH;r.fallM=new THREE.Mesh(new THREE.CylinderGeometry(.13,.2,1,24,1,true).translate(0,-.5,0),fallMat());r.fallM.renderOrder=5;r.fallM.frustumCulled=false;r.fall.add(r.fallM);r.g.add(r.fall);r.spray=new THREE.Points(sprayGeo,sprayMat(kind?SC:1));r.spray.renderOrder=6;r.g.add(r.spray);
 r.drop=new THREE.Mesh(new THREE.SphereGeometry(.03,12,10),new THREE.MeshBasicMaterial({color:'#7fa3a5'}));r.drop.scale.y=1.7;r.g.add(r.drop);
 /* past the door, and up the hole: curved glass, then the outside */
 {const m=paneMat(inv),a=new THREE.Mesh(new THREE.CylinderGeometry(2.72,2.72,2.1,24,1,true,Math.PI-.18,.36),m);a.position.set(0,1.0,0);r.beyond=a;r.g.add(a);r.near[0].push(a)}
 props(r,m=>mat(m,null));
 r.glint=halo('#ffcf86',.22);r.glint.position.set(-.62,.05,1.40);r.g.add(r.glint);
 return r}
/* the bottle: glass, cork, and in it the room */
function bottleOf(k){const g=new THREE.Group(),b=new THREE.Mesh(glassGeo,glassMat(THREE.BackSide,.8)),f=new THREE.Mesh(glassGeo,glassMat(THREE.FrontSide,1));b.renderOrder=1;f.renderOrder=20;b.raycast=f.raycast=()=>{};g.add(b,f);g.glass=[b,f];g.frustumCulled=false;return g}

/* ---------- moving the body ---------- */
const q0=new THREE.Quaternion(),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),q3=new THREE.Quaternion(),m4=new THREE.Matrix4(),mB=new THREE.Matrix4();
const basis=(a,n)=>{const x=a.clone().normalize(),z=V().crossVectors(x,n).normalize(),y=V().crossVectors(z,x);return new THREE.Matrix4().makeBasis(x,y,z)};
const turn=(a0,n0,a1,n1)=>new THREE.Quaternion().setFromRotationMatrix(basis(a1,n1).multiply(basis(a0,n0).transpose()));
const arm={};
function measure(){for(const s of['L','R']){const sg=s==='L'?1:-1,r=n=>sk.rest[n+'.'+s].h,sh=r('upperarm01'),el=r('lowerarm01'),wr=r('wrist'),a=el.clone().sub(sh),b=wr.clone().sub(el),f=r('finger3-1').clone().sub(wr).normalize(),ac=r('finger2-1').clone().sub(r('finger5-1'));let p=V().crossVectors(ac,f).normalize();if(p.dot(V(-sg,-.6,0))<0)p.negate();
  arm[s]={sg,sh,el,wr,a,b,la:a.length(),lb:b.length(),n:V().crossVectors(a,b).normalize(),f,p,curl:V().crossVectors(f,p).normalize(),pos:V(sg*.27,.80,.06),fd:V(0,-1,.12),pd:V(-sg,0,0),c:.35,th:.2}}}
/* everything here is in the body's own frame: +z is forward, +x is the left hand */
function reach(s,to,fd,pd,c,th,out=.55){const A=arm[s],sh=A.sh.clone();sh.y-=S.duck||0;const d=to.clone().sub(sh);let L=d.length();const mx=(A.la+A.lb)*.995;if(L>mx){d.multiplyScalar(mx/L);L=mx}const dir=d.clone().normalize(),x=(A.la*A.la-A.lb*A.lb+L*L)/(2*L),h=Math.sqrt(Math.max(0,A.la*A.la-x*x));
 const hint=V(A.sg*out,-1,-.35);hint.addScaledVector(dir,-hint.dot(dir)).normalize();const el=dir.clone().multiplyScalar(x).addScaledVector(hint,h),a1=el.clone(),b1=d.clone().sub(el),n1=V().crossVectors(a1,b1).normalize();
 const by=n=>sk.by[n+'.'+s];q1.copy(turn(A.a,A.n,a1,n1));q2.copy(turn(A.b,A.n,b1,n1));q3.copy(turn(A.f,A.p,fd,pd));
 by('upperarm01').quaternion.copy(q1);q0.copy(q1).invert().multiply(q2);by('lowerarm01').quaternion.copy(q0);
 /* share the twist of the hand along the forearm, as skin and bone do */
 const rel=q2.clone().invert().multiply(q3),ax=A.b.clone().normalize(),pr=ax.clone().multiplyScalar(rel.x*ax.x+rel.y*ax.y+rel.z*ax.z),tw=new THREE.Quaternion(pr.x,pr.y,pr.z,rel.w).normalize(),half=new THREE.Quaternion().slerp(tw,.55);by('lowerarm02').quaternion.copy(half);by('wrist').quaternion.copy(half.clone().invert().multiply(rel));
 for(let i=2;i<=5;i++)for(let k=1;k<=3;k++)by(`finger${i}-${k}`).quaternion.setFromAxisAngle(A.curl,c*(k===1?.75:1.05)*(1+(i-2)*.05));
 const T1=V().crossVectors(A.f,A.p).multiplyScalar(-1);by('finger1-1').quaternion.setFromAxisAngle(A.f,A.sg*-th*.9);by('finger1-2').quaternion.setFromAxisAngle(T1.clone().add(A.p).normalize(),-th*.2);by('finger1-3').quaternion.setFromAxisAngle(A.curl,th*.3)}
let stride=0,gait=0;
function legs(dt,speed){stride+=speed*dt*4.4;gait+=((speed>.05?1:0)-gait)*(1-Math.exp(-dt*9));const fl=S.float||0,duck=S.duck||0;const kn=duck>0?Math.acos(clamp(1-duck/.40,-1,1)):0;
 for(const[s,o]of[['L',0],['R',Math.PI]]){const a=stride+o,sw=Math.sin(a)*.42*gait,kb=(Math.max(0,Math.cos(a))*.75+.06)*gait,fk=fl*(.25*Math.sin(T*2.2+o)),fn=fl*(.55+.3*Math.sin(T*2.2+o+1));
  sk.by['upperleg01.'+s].quaternion.setFromAxisAngle(V(1,0,0),-sw-kn*.95-fk);sk.by['lowerleg01.'+s].quaternion.setFromAxisAngle(V(1,0,0),kb+kn*1.9+fn);sk.by['foot.'+s].quaternion.setFromAxisAngle(V(1,0,0),(sw-kb)*.5-kn*.95+fl*.5)}
 return Math.abs(Math.sin(stride))*.022*gait}

/* ---------- where you, your eyes and the bottle are ---------- */
const cA=new THREE.PerspectiveCamera(70,1,.03,60),cD=new THREE.PerspectiveCamera(30,1,1,40),scene=new THREE.Scene();scene.matrixWorldAutoUpdate=false;
const EYE=V(0,1.545,.115);const eyeP=V(),fw=V(),rt=V(),yawQ=new THREE.Quaternion(),btl=new THREE.Matrix4(),tiltQ=new THREE.Quaternion(),btP=V(),btQ=new THREE.Quaternion();
let A,B,C2,bA,bB,cork,iPaper,iBtn,iKey,iJug,stream,bead;
const bodyToRoom=p=>p.clone().applyQuaternion(body.quaternion).add(body.position),roomToBody=p=>p.clone().sub(body.position).applyQuaternion(body.quaternion.clone().invert());
let armOut={L:0,R:0},hand=null;/* hand: what the right hand is doing just now {p:room point, k:0..1} */
function posture(dt,speed){const bob=legs(dt,speed),duck=S.duck||0;
 body.position.set(S.x,(S.lift||0)-0,S.z);body.quaternion.setFromAxisAngle(V(0,1,0),S.yaw+Math.PI);if(S.flip)body.quaternion.multiply(q0.setFromAxisAngle(V(0,0,1),-Math.PI*S.flip));
 sk.by.root.position.y=sk.rest.root.h.y-duck-bob*.6;
 const lk=S.look;sk.by.head.quaternion.setFromAxisAngle(V(1,0,0),-lk*.55+(S.hold||0)*.18);sk.by.neck01.quaternion.setFromAxisAngle(V(1,0,0),-lk*.3+(S.hold||0)*.12);
 eyeP.copy(EYE);eyeP.y-=duck+bob;eyeP.copy(bodyToRoom(eyeP));
 /* the bottle: low at your side of view when walking, before your eyes when you study it */
 const h=ease(S.hold);if(S.have){const lo=V(.17,EYE.y-.60,.22),hi=V(0,EYE.y-.215,.455);btP.lerpVectors(lo,hi,h);btP.y-=duck+bob;if(S.dunk){btP.y=mix(btP.y,S.level-.07-(S.lift||0),S.dunk);btP.z=mix(btP.z,.44,S.dunk)}btP.copy(bodyToRoom(btP));btQ.copy(body.quaternion).multiply(q0.setFromAxisAngle(V(0,1,0),Math.PI))}
 else{btP.set(-.60,.165,S.trunk.z);btQ.setFromAxisAngle(V(0,1,0),.35)}
 tiltQ.setFromEuler(new THREE.Euler(S.pitch-Math.PI*S.flip,0,-S.roll,'XYZ'));const th=q3.setFromAxisAngle(V(0,1,0),S.vw*Math.PI/2).clone(),q=btQ.clone().multiply(th).multiply(tiltQ),qh=q.clone().multiply(th.clone().invert());
 /* turn it about its middle, not its foot */
 const mid=V(0,.055,0),base=btP.clone().add(mid).sub(mid.clone().applyQuaternion(q));btl.compose(base,q,V(1,1,1));
 for(const s of['L','R']){const A=arm[s],sg=A.sg;let to,fd,pd,c,th,out=.55;
  const free=()=>{to=V(sg*.235,.80,.05+Math.sin(stride+(sg>0?Math.PI:0))*.13*gait);to.y-=duck;fd=V(sg*.05,-1,.22).normalize();pd=V(-sg,-.05,-.1).normalize();c=.42;th=.25;out=.35};
  if(S.have){const r=.106,lp=(x,y,z)=>roomToBody(V(-x,y,-z).applyQuaternion(qh).add(base));/* bottle frame faces the other way round */
   to=lp(sg*(r+.030),.020-.05*ease(pk),-.075);const a=lp(sg*(r+.012),.030,.04),up=lp(0,.03,0);fd=a.sub(to).normalize();pd=up.sub(to);pd.addScaledVector(fd,-pd.dot(fd)).normalize();c=.40;th=.55;if(s==='R'&&h<1&&!S.dunk){const a=[to,fd,pd];free();to.lerp(a[0],h);fd.lerp(a[1],h).normalize();pd.lerp(a[2],h);pd.addScaledVector(fd,-pd.dot(fd)).normalize()}
   /* resting beside the body while the other hand works */
  }else{free();if(S.float){to.set(sg*.42,1.12+.05*Math.sin(T*2+sg),.24);fd.set(sg*.5,.05,.8).normalize();pd.set(0,-1,0)}}
  if(hand&&s==='R'){const k=ease(clamp(hand.k,0,1)),p=roomToBody(hand.p),d=p.clone().sub(A.sh).normalize();const w=p.clone().addScaledVector(d,-.14);to.lerp(w,k);fd.lerp(d,k).normalize();const pn=V(.75,-.6,0);pd.lerp(pn.addScaledVector(d,-pn.dot(d)).normalize(),k).normalize();c=mix(c,hand.c??.5,k);th=mix(th,.5,k)}
  reach(s,to,fd,pd,c,th,out)}
 body.updateMatrixWorld(true);sk.skel.update()}

/* put one copy into the pose the state describes */
const surfAt=(x,z)=>S.flip>.35?.1:U.lv.value-(U.n.value.x*x+U.n.value.z*z)/U.n.value.y;
function float(o,x,z,draft,bob){const s=surfAt(x,z)-draft+Math.sin(T*1.7+bob)*.02,f=s>0;o.position.y=Math.max(0,s);o.rotation.z=f?Math.sin(T*1.3+bob)*.05-U.n.value.x*.8:0;o.rotation.x=f?Math.cos(T*1.1+bob)*.04+U.n.value.z*.8:0;return f}
function pose(r){const o=r.o,L=S.lit;
 o.shelf.position.x=S.shelf.x;
 float(o.trunk,-.62,S.trunk.z,.17,0);o.trunk.position.x=-.62;o.trunk.position.z=S.trunk.z;
 {const t=o.trunk;o.trunklid.position.copy(V(0,.385,.22).applyEuler(t.rotation).add(t.position));o.trunklid.rotation.set(t.rotation.x+ease(S.lidO)*1.75,t.rotation.y,t.rotation.z)}
 float(o.chair,S.chair.x,.40,.40,2);o.chair.position.x=S.chair.x;o.ball.position.set(S.ball.x,Math.max(.13,surfAt(S.ball.x,-1.1)+.05),-1.1);o.ball.rotation.z=-S.ball.x/.13;
 o.lamp.rotation.set(S.lampP,0,S.lampR);r.bulb.material.color.setRGB(14*L,9.5*L,5*L);r.halo.material.opacity=.42*L;r.pull.material.opacity=(1-Math.min(1,L))*(.5+.35*Math.sin(T*3));r.fh.material.opacity=.30*U.can.value;
 o.lid.position.set(S.lid*1.6,H+S.lid*1.5,0);o.lid.visible=S.lid<.98;
 r.shutDoor=!(S.door>0);
 o.jug.visible=S.jug==='room';
 const k=S.key;o.key.visible=!!k;if(k){o.key.scale.setScalar(K26);o.key.rotation.set(Math.PI/2*k.lie,0,0);o.key.position.set(0,k.y,k.z);if(S.ins>0){const e=ease(clamp(S.ins*1.6,0,1));o.key.position.set(0,mix(k.y,.215,e),mix(k.z,-1.22,e));o.key.rotation.set(Math.PI/2,0,0);if(S.ins>1){o.key.rotation.set(Math.PI/2,ease(S.ins-1)*1.57,0)}
   if(S.door>0){const a=-ease(S.door)*1.75,h=V(-.41,0,-W),p=o.key.position.sub(h).applyAxisAngle(V(0,1,0),a).add(h);o.key.position.copy(p);o.key.quaternion.premultiply(q0.setFromAxisAngle(V(0,1,0),a))}}}
 o.door.rotation.y=-ease(S.door)*1.75;
 r.glint.material.opacity=!S.found&&S.have&&S.trunk.z<1.05?.35+.3*Math.sin(T*4):0;
 const wet=S.level>.003;for(const w of r.wet)w.visible=wet;const fl=S.flow;r.fall.visible=r.spray.visible=fl>.02;
 if(fl>.02){q1.setFromUnitVectors(V(0,1,0),U.n.value);r.fall.quaternion.copy(q1);const bot=Math.max(0,U.lv.value);r.fallM.scale.set(.35+fl*.75,MOUTH-bot,.35+fl*.75);const t=V(0,-(MOUTH-bot),0).applyQuaternion(q1);r.spray.position.set(t.x,bot,t.z)}
 poseProps(r);
 r.drop.visible=S.drop!==null;if(S.drop!==null)r.drop.position.set(0,MOUTH-4.9*S.drop*S.drop,0)}
const place=(r,m)=>{r.g.matrixAutoUpdate=false;r.g.matrix.copy(m);r.g.updateMatrixWorld(true);r.inv.value.copy(m).invert()};

/* ---------- shadows of the lamp: what never moves is drawn once ---------- */
const TILE=640,shCam=[];const depthRT=()=>{const t=new THREE.WebGLRenderTarget(TILE*3,TILE*2);t.depthTexture=new THREE.DepthTexture(TILE*3,TILE*2,THREE.UnsignedIntType);t.depthTexture.compareFunction=THREE.LessEqualCompare;t.depthTexture.minFilter=t.depthTexture.magFilter=THREE.LinearFilter;return t};
const shS=depthRT(),shD=depthRT(),shSc=new THREE.Scene();shSc.matrixWorldAutoUpdate=false;
const deep=new THREE.ShaderMaterial({side:2,vertexShader:`#include <skinning_pars_vertex>
void main(){
#ifdef USE_SKINNING
mat4 m=getBoneMatrix(skinIndex.x)*skinWeight.x+getBoneMatrix(skinIndex.y)*skinWeight.y+getBoneMatrix(skinIndex.z)*skinWeight.z+getBoneMatrix(skinIndex.w)*skinWeight.w;vec4 w=m*vec4(position,1.);
#else
vec4 w=modelMatrix*vec4(position,1.);
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:'void main(){gl_FragColor=vec4(1.);}'});
function shadowCams(){const D=[[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];D.forEach((d,i)=>{const c=new THREE.PerspectiveCamera(93,1,.05,6);c.up.set(0,i?1:0,i?0:1);c.position.copy(BULB);c.lookAt(BULB.clone().add(V(...d)));c.updateMatrixWorld(true);c.updateProjectionMatrix();shCam.push(c);
  const x=i%3,y=i/3|0,b=new THREE.Matrix4().set(1/6,0,0,(x+.5)/3,0,.25,0,(y+.5)/2,0,0,.5,.5,0,0,0,1);U.shM.value.push(b.multiply(c.projectionMatrix).multiply(c.matrixWorldInverse))});U.shS.value=shS.depthTexture;U.shD.value=shD.depthTexture}
const shF=new THREE.Frustum();
function castShadows(t,want){coarse(A,t===shD);const mid=V(S.x,.95+(S.lift||0),S.z),mine=[];const vis=[];A.g.traverse(o=>{if(o.isMesh||o.isPoints||o.isSprite){vis.push([o,o.visible]);if(o.isMe)mine.push(o);const n=o.userData.n;o.visible=o.visible&&!!n&&want(n)&&!!o.parent.visible}});
 R.setRenderTarget(t);R.setClearColor(0xffffff,1);R.clear();scene.overrideMaterial=deep;t.scissorTest=true;const bv=[bA?.visible,B.g.visible,items.visible];if(bA)bA.visible=want('me')&&false;B.g.visible=false;items.visible=false;if(C2)C2.g.visible=false;
 shCam.forEach((c,i)=>{t.viewport.set((i%3)*TILE,(i/3|0)*TILE,TILE,TILE);t.scissor.copy(t.viewport);R.setRenderTarget(t);shF.setFromProjectionMatrix(m4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));const near=want('me')&&!focus&&shF.intersectsSphere(new THREE.Sphere(mid,1.0));for(const o of mine)o.visible=near;R.render(scene,c)});coarse(A,false);t.scissorTest=false;scene.overrideMaterial=null;bA.visible=bv[0];B.g.visible=bv[1];items.visible=bv[2];for(const[o,v]of vis)o.visible=v}
const items=new THREE.Group();
/* leave out the walls you look through; props that hang on them go too */
const cutWalls=(r,cut)=>{r.near.forEach((L,i)=>{for(const o of L)o.visible=!cut.includes(i)});if(r.shutDoor)for(const o of r.near[0])if(o===r.beyond)o.visible=false;const n=cut.includes(0);r.o.shelf.visible=r.o.door.visible=!n;r.p.count.visible=!cut.includes(2);r.p.cab.visible=!cut.includes(1);if(n)r.p.crate.visible=r.p.tiny.visible=r.p.tglint.visible=false};
const coarse=(r,v)=>{for(const o of r.solid)o.geometry=v?o.userData.lod:o.userData.full};

/* ---------- things to work out: number locks, drawers, papers, signs ---------- */
const CODE={trunk:[3,2,4],desk:[2,6,9],bed:[5,1,8,3]},SEQ='RUDL';
const INK='#2c2016',SYM={
 anchor(g){g.beginPath();g.arc(0,-34,8,0,7);g.moveTo(0,-26);g.lineTo(0,40);g.moveTo(-20,-14);g.lineTo(20,-14);g.moveTo(-34,14);g.quadraticCurveTo(-28,40,0,40);g.quadraticCurveTo(28,40,34,14);g.moveTo(-42,22);g.lineTo(-34,12);g.lineTo(-25,21);g.moveTo(42,22);g.lineTo(34,12);g.lineTo(25,21);g.stroke()},
 moon(g){g.beginPath();g.arc(0,0,36,.75,5.2);g.quadraticCurveTo(-14,-6,26,25);g.closePath();g.fill()},
 star(g){g.beginPath();for(let i=0;i<10;i++){const r=i%2?16:40,a=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill()},
 wave(g){for(const y of[-18,2,22]){g.beginPath();g.moveTo(-40,y);g.bezierCurveTo(-26,y-20,-14,y-20,0,y);g.bezierCurveTo(14,y+20,26,y+20,40,y);g.stroke()}},
 fish(g){g.beginPath();g.moveTo(-38,0);g.quadraticCurveTo(-8,-34,22,0);g.quadraticCurveTo(-8,34,-38,0);g.moveTo(20,0);g.lineTo(42,-20);g.lineTo(42,20);g.closePath();g.stroke();g.beginPath();g.arc(-20,-4,4,0,7);g.fill()},
 sun(g){g.beginPath();g.arc(0,0,17,0,7);g.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(Math.cos(a)*25,Math.sin(a)*25);g.lineTo(Math.cos(a)*40,Math.sin(a)*40);g.stroke()}}};
const sym=(g,n,x,y,s,c=INK)=>{g.save();g.translate(x,y);g.scale(s/90,s/90);g.strokeStyle=g.fillStyle=c;g.lineWidth=8;g.lineCap=g.lineJoin='round';SYM[n](g);g.restore()};
const arrow=(g,x,y,d,s,c=INK)=>{g.save();g.translate(x,y);g.rotate({R:0,D:1,L:2,U:3}[d]*Math.PI/2);g.strokeStyle=c;g.lineWidth=s*.13;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-s*.45,0);g.lineTo(s*.45,0);g.moveTo(s*.12,-s*.3);g.lineTo(s*.45,0);g.lineTo(s*.12,s*.3);g.stroke();g.restore()};
const old_=(g,w,h,c='#dcc9a0')=>{g.fillStyle=c;g.fillRect(0,0,w,h);let r=5;const q=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<260;i++){g.fillStyle=`rgba(${90+q()*60|0},${60+q()*40|0},30,${q()*.05})`;g.beginPath();g.arc(q()*w,q()*h,q()*w*.12,0,7);g.fill()}const e=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.72);e.addColorStop(0,'rgba(90,55,20,0)');e.addColorStop(1,'rgba(90,55,20,.45)');g.fillStyle=e;g.fillRect(0,0,w,h)};
const surface=(n,w,h,f,p=[1,0,.9])=>{P[n]=p;TX[n]={map:paint(w,h,f)}};
/* the note above the trunk: three things to count in the room */
surface('p_count',512,512,(g,w,h)=>{old_(g,w,h);g.strokeStyle=g.fillStyle=INK;g.lineWidth=6;g.lineCap='round';sym(g,'anchor',256,72,86);
 g.save();g.translate(98,240);for(const r of[56,40]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}for(let i=0;i<8;i++){g.beginPath();g.arc(Math.cos(i*.785+.4)*48,Math.sin(i*.785+.4)*48,3.4,0,7);g.fill()}g.restore();
 g.save();g.translate(256,240);g.strokeRect(-30,-62,60,124);for(const[y,r]of[[-24,23],[32,17]]){g.beginPath();g.arc(0,y,r,0,7);g.stroke();g.beginPath();g.moveTo(0,y);g.lineTo(r*.55,y-r*.55);g.stroke()}g.restore();
 g.save();g.translate(414,240);g.strokeRect(-44,-66,88,124);for(const y of[-36,-5,26]){g.beginPath();g.moveTo(-44,y);g.lineTo(44,y);g.stroke()}for(let r=0;r<4;r++)for(let i=0;i<7;i++){g.lineWidth=4;g.beginPath();g.moveTo(-34+i*11,-39+r*31);g.lineTo(-34+i*11,-57+r*31+(i*7%5));g.stroke()}g.lineWidth=5;for(const x of[-30,30]){g.beginPath();g.arc(x,66,6,0,7);g.stroke()}g.restore();
 g.lineWidth=5;for(const x of[98,256,414]){g.strokeRect(x-40,360,80,96)}g.lineWidth=4});
/* the giant table: sign and number */
surface('p_table',768,1024,(g,w,h)=>{old_(g,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;[['moon',2],['anchor',7],['fish',6],['wave',4],['star',9],['sun',5]].forEach(([n,d],i)=>{const y=120+i*140;sym(g,n,250,y,118);g.font='700 118px Georgia,serif';g.fillStyle=INK;g.fillText(d,530,y+4);g.strokeStyle='rgba(44,32,22,.4)';g.lineWidth=3;g.beginPath();g.moveTo(110,y+70);g.lineTo(w-110,y+70);g.stroke()});
 g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(50,40,w-100,h-80)});
/* the card in the desk: the bookcase looked at from above, and four signs in order */
surface('p_card',768,512,(g,w,h)=>{old_(g,w,h,'#e2d3b0');g.strokeStyle=g.fillStyle=INK;g.lineWidth=7;g.lineCap=g.lineJoin='round';
 g.save();g.translate(384,185);g.beginPath();g.moveTo(-150,-20);g.lineTo(-110,-60);g.lineTo(150,-60);g.lineTo(110,-20);g.closePath();g.stroke();g.strokeRect(-150,-20,260,130);g.beginPath();g.moveTo(110,110);g.lineTo(150,70);g.lineTo(150,-60);g.moveTo(-150,45);g.lineTo(110,45);g.stroke();for(let i=0;i<14;i++){g.beginPath();g.moveTo(-138+i*18,41);g.lineTo(-138+i*18,-2+(i*5%9));g.moveTo(-138+i*18,106);g.lineTo(-138+i*18,62+(i*7%9));g.stroke()}
 /* an eye, high above */g.beginPath();g.moveTo(-44,-134);g.quadraticCurveTo(0,-172,44,-134);g.quadraticCurveTo(0,-98,-44,-134);g.stroke();g.beginPath();g.arc(0,-134,11,0,7);g.fill();g.setLineDash([6,14]);g.beginPath();g.moveTo(0,-104);g.lineTo(0,-70);g.stroke();g.setLineDash([]);g.restore();
 ['anchor','wave','moon','star'].forEach((n,i)=>{sym(g,n,150+i*156,410,92);if(i<3){g.fillStyle=INK;g.beginPath();g.arc(228+i*156,410,6,0,7);g.fill()}})});
/* chalk on top of the bookcase */
const chalk=paint(1024,400,(g,w,h)=>{[['star','L'],['anchor','R'],['moon','D'],['wave','U']].forEach(([n,d],i)=>{const x=136+i*250;sym(g,n,x,116,160,'#fff');arrow(g,x,290,d,150,'#fff')})});
/* inside the wall cabinet: a lamp put out, an eye */
surface('p_dark',512,512,(g,w,h)=>{old_(g,w,h);g.strokeStyle=g.fillStyle=INK;g.lineWidth=9;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(256,30);g.lineTo(256,90);g.moveTo(150,190);g.quadraticCurveTo(170,95,256,90);g.quadraticCurveTo(342,95,362,190);g.closePath();g.stroke();g.beginPath();g.arc(256,208,24,0,3.15);g.stroke();g.strokeStyle='#8c2318';g.lineWidth=15;g.beginPath();g.moveTo(140,60);g.lineTo(372,262);g.moveTo(372,60);g.lineTo(140,262);g.stroke();
 g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(130,390);g.quadraticCurveTo(256,280,382,390);g.quadraticCurveTo(256,490,130,390);g.stroke();g.beginPath();g.arc(256,388,32,0,7);g.fill()},[1,0,.9,0,[2.2,2.0,1.8]]);
surface('dial',1024,64,(g,w,h)=>{g.fillStyle='#b98f4c';g.fillRect(0,0,w,h);g.fillStyle='rgba(60,34,10,.55)';for(let i=0;i<10;i++)g.fillRect((i+.5)*w/10-3,0,6,h);g.fillStyle='#1c1006';g.font='700 74px Georgia,serif';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<=10;i++){g.save();g.translate(i*w/10,h/2);g.rotate(Math.PI/2);g.fillText(i%10,0,5);g.restore()}},[1,.35,.42]);
const plateTex=n=>{const k='em_'+n;if(!P[k])surface(k,128,128,(g)=>{g.fillStyle='#8a662f';g.fillRect(0,0,128,128);sym(g,n,64,64,92,'#1c1006')},[1,.5,.45]);return k};
/* written on your own forehead, where you cannot see it */
const markTex=(()=>{const c=document.createElement('canvas');c.width=384;c.height=128;const g=c.getContext('2d');['moon','fish','star'].forEach((n,i)=>sym(g,n,64+i*128,64,96,'#fff'));const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t})();
/* paint that keeps the light: one number on each wall, the dots give the order */
const glowTex=(d,k)=>paint(128,160,g=>{g.fillStyle='#fff';g.strokeStyle='#fff';g.font='700 120px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#fff';g.shadowBlur=9;g.fillText(d,64,66);for(let i=0;i<k;i++){g.beginPath();g.arc(64+(i-(k-1)/2)*24,142,7,0,7);g.fill()}});
const glowMat=CODE.bed.map((d,i)=>new THREE.MeshBasicMaterial({map:glowTex(d,i+1),color:'#5dffb0',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0})),chalkMat=new THREE.MeshBasicMaterial({map:chalk,color:'#fff',transparent:true,depthWrite:false});

/* shapes made here carry a colour and a picture scale like the ones from the file */
const dress=(g,c=[1,1,1],s=0)=>{const n=g.attributes.position.count,a=new Uint8Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)a[i*3+k]=c[k]*255;g.setAttribute('color',new THREE.BufferAttribute(a,3,true));if(s){const p=g.attributes.position,m=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<n;i++){const x=Math.abs(m.getX(i)),y=Math.abs(m.getY(i)),z=Math.abs(m.getZ(i));if(z>=x&&z>=y)u.setXY(i,p.getY(i)/s+.3,p.getX(i)/s);else if(y>=x)u.setXY(i,p.getZ(i)/s+.6,p.getX(i)/s);else u.setXY(i,p.getZ(i)/s+.1,p.getY(i)/s)}}return g};
const bx=(w,h,d,x,y,z,c,s=1.1)=>{const g=dress(new THREE.BoxGeometry(w,h,d),c,s);return g.translate(x,y,z)},cy=(r,l,x,y,z,ax,c=[1,1,1],n=28)=>{const g=dress(new THREE.CylinderGeometry(r,r,l,n),c);if(ax==='x')g.rotateZ(Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);return g.translate(x,y,z)};
const MA=[.38,.20,.125],DK=[.40,.27,.20],dialGeo=dress(new THREE.CylinderGeometry(.024,.024,.021,40,1).rotateZ(Math.PI/2));
const merge=L=>{const g=new THREE.BufferGeometry();let n=0,k=0;for(const q of L){n+=q.attributes.position.count;k+=q.index.count}const o={position:new Float32Array(n*3),normal:new Float32Array(n*3),uv:new Float32Array(n*2),color:new Uint8Array(n*3)},ix=new Uint16Array(k);let v=0,i=0;for(const q of L){for(const a in o)o[a].set(q.attributes[a].array,v*q.attributes[a].itemSize);for(const j of q.index.array)ix[i++]=j+v;v+=q.attributes.position.count}for(const a in o)g.setAttribute(a,new THREE.BufferAttribute(o[a],a==='uv'?2:3,a==='color'));g.setIndex(new THREE.BufferAttribute(ix,1));g.computeBoundingSphere();return g};
const SHAPE={};{const lock=n=>{const w=.036*n+.03,L=[bx(w,.066,.018,0,0,.004,[1,1,1],.7),bx(.052,.05,.016,0,.054,.002,[1,1,1],.7)];for(const s of[-1,1]){L.push(cy(.006,.008,s*(w/2-.009),.022,.013,'z'),cy(.006,.008,s*(w/2-.009),-.022,.013,'z'))}for(let i=0;i<=n;i++)L.push(bx(.0125,.056,.026,(i-n/2)*.036,0,.017,[.9,.85,.8],.7));return merge(L)};
 const drawer=(w,h,d,knob)=>({wood:merge([bx(w,h,.03,0,0,0,MA),bx(w-.05,h-.05,.008,0,0,.017,[.68,.40,.27]),bx(.012,h-.03,d,-w/2+.02,0,-d/2,DK),bx(.012,h-.03,d,w/2-.02,0,-d/2,DK),bx(w-.03,.01,d,0,-h/2+.02,-d/2,DK),bx(w-.03,h-.03,.012,0,0,-d,DK)]),brass:merge(knob.map(x=>cy(.013,.026,x,0,.03,'z')))});
 Object.assign(SHAPE,{lock3:lock(3),lock4:lock(4),desk:drawer(.37,.185,.36,[]),bed:drawer(.655,.255,.42,[-.25,.25]),shutter:bx(.19,.078,.006,.0,0,.063,[1,1,1],.7),
  cab:merge([bx(.36,.02,.15,0,.20,.075,MA),bx(.36,.02,.15,0,-.20,.075,MA),bx(.02,.42,.15,-.17,0,.075,MA),bx(.02,.42,.15,.17,0,.075,MA),bx(.40,.022,.17,0,.22,.08,DK)]),cabdoor:merge([bx(.32,.38,.018,.16,0,0,MA),bx(.23,.29,.008,.16,0,.012,[.68,.40,.27])]),
  slot:merge([bx(.05,.13,.012,0,0,0,[1,1,1],.7),cy(.012,.03,0,-.0,.012,'x')]),lever:merge([cy(.0055,.095,0,.0475,.0,'y'),cy(.013,.03,0,.10,0,'x')]),crate:merge([bx(.24,.20,.20,0,.10,0,[.62,.5,.38])]),pin:cy(.006,.008,0,0,0,'z')})}
const sheet=(w,h,c)=>dress(new THREE.PlaneGeometry(w,h,1,1),c);
/* a coat button: 15 mm across in the hand, 39 cm once it has been through the bottle */
const btnGeo=merge([cy(.0075,.0013,0,.0007,0,'y',[.30,.17,.10],36),dress(new THREE.TorusGeometry(.0066,.0009,8,36).rotateX(Math.PI/2),[.36,.21,.12]).translate(0,.0014,0),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>cy(.0010,.0002,a*.0018,.00143,b*.0018,'y',[.02,.012,.01],12))]);
/* a lump of red wax with a small key in it */
const lumpGeo=(()=>{const g=dress(new THREE.SphereGeometry(.015,28,20),[.36,.022,.018]),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.10*Math.sin(x*310+y*170)+.08*Math.cos(z*290-y*210);p.setXYZ(i,x*k,y*k*1.25,z*k*.8)}g.computeVertexNormals();return g})();
const ANG=Math.PI/5;
function props(r,mat){const q=r.p={},add=(p,geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);if(typeof m==='string')o.userData.n='prop';p.add(o);return o},grp=(p,x,y,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
 q.dials={};const lock=(id,p,x,y,z,em)=>{const n=CODE[id].length,g=grp(p,x,y,z);add(g,SHAPE['lock'+n],'brass');add(g,sheet(.042,.042),plateTex(em),0,.055,.0106);q.dials[id]=CODE[id].map((_,i)=>add(g,dialGeo,'dial',(i-(n-1)/2)*.036,0,.012));q['lock_'+id]=g;return g};
 {const g=grp(r.o.trunk,0,.235,-.238,Math.PI);lock('trunk',g,0,0,0,'anchor')}
 q.count=grp(r.g,-.62,1.16,W-.022,Math.PI);add(q.count,sheet(.20,.20),'p_count');add(q.count,SHAPE.pin,'brass',0,.09,.004);
 q.desk=grp(r.g,1.133,.640,-.10,-Math.PI/2);add(q.desk,SHAPE.desk.wood,'wood');lock('desk',q.desk,0,-.01,.022,'fish');q.card=add(q.desk,sheet(.21,.14).rotateX(-Math.PI/2),'p_card',0,-.055,-.13);
 q.bed=grp(r.g,-.917,.255,-.725,Math.PI/2);add(q.bed,SHAPE.bed.wood,'wood');add(q.bed,SHAPE.bed.brass,'brass');lock('bed',q.bed,0,-.01,.022,'moon');q.shut=grp(q.bed,-.085,.02,.0);add(q.shut,SHAPE.shutter,'brass',.085,-.03,0);add(q.shut,SHAPE.pin,'iron',0,0,.068);
 q.cab=grp(r.g,W-.004,1.46,1.40,-Math.PI/2);add(q.cab,SHAPE.cab,'wood');q.cabp=add(q.cab,sheet(.32,.38),'p_dark',0,0,.012);q.cabdoor=grp(q.cab,-.16,0,.150);add(q.cabdoor,SHAPE.cabdoor,'wood');{const c=paint_;add(q.cabdoor,sheet(.10,.10),c,.16,0,.0165)}
 add(q.cab,SHAPE.slot,'brass',.105,-.11,.02);q.lever=grp(q.cab,.105,-.11,.032);add(q.lever,SHAPE.lever,'brass');
 q.crate=add(r.g,SHAPE.crate,'oak',.16,0,-2.02);q.tiny=add(r.g,sheet(.030,.040).rotateX(-Math.PI/2),'p_table',.16,.202,-2.0);q.tiny.rotation.y=.3;q.tglint=halo('#ffcf86',.16);q.tglint.position.set(.16,.21,-2.0);r.g.add(q.tglint);q.jglint=halo('#ffcf86',.2);r.g.add(q.jglint);
 q.btn=add(r.g,btnGeo,'wood');q.btn.scale.setScalar(K26);q.lump=add(r.g,lumpGeo,'wax',-.62,.013,1.40);q.lump.rotation.x=Math.PI/2;
 q.paper=add(r.g,sheet(.70,.93).rotateX(-Math.PI/2),'p_table');q.paper.material.side=THREE.DoubleSide;
 q.chalk=add(r.o.shelf,new THREE.PlaneGeometry(.94,.367).rotateX(-Math.PI/2),chalkMat,0,2.106,0);q.chalk.renderOrder=3;
 /* order: west, south, east, north */q.glow=[[-W+.03,2.14,.45,Math.PI/2],[-.55,2.16,W-.03,Math.PI],[W-.03,2.14,.35,-Math.PI/2],[-1.28,2.30,-W+.03,0]].map(([x,y,z,ry],i)=>{const g=grp(r.g,x,y,z,ry);const m=add(g,new THREE.PlaneGeometry(.30,.375),glowMat[i]);m.renderOrder=8;return g})}
surface('p_bottle',256,256,(g)=>{g.fillStyle='#8a662f';g.fillRect(0,0,256,256);g.strokeStyle='#1c1006';g.lineWidth=9;g.lineJoin='round';g.beginPath();g.moveTo(112,52);g.lineTo(112,92);g.quadraticCurveTo(72,98,72,130);g.lineTo(72,196);g.lineTo(184,196);g.lineTo(184,130);g.quadraticCurveTo(184,98,144,92);g.lineTo(144,52);g.closePath();g.stroke();arrow(g,36,146,'L',44,'#1c1006');arrow(g,220,146,'R',44,'#1c1006');arrow(g,128,24,'U',36,'#1c1006');arrow(g,128,228,'D',36,'#1c1006')},[1,.5,.45]);const paint_='p_bottle';
function poseProps(r){const q=r.p;for(const id in q.dials)q.dials[id].forEach((m,i)=>m.rotation.x=dialA[id][i]*ANG);
 q.lock_trunk.parent.visible=true;q.desk.position.x=1.133-ease(S.dr.desk)*.205;q.bed.position.x=-.917+ease(S.dr.bed)*.34;q.card.visible=S.dr.desk>0;q.shut.rotation.z=-ease(S.shut)*1.75;q.cabdoor.rotation.y=-ease(S.cab)*2.0;q.lever.rotation.x=mix(-.7,1.1,ease(S.lever))+.75;
 q.tiny.visible=S.paper==='room';q.tglint.visible=S.paper==='room'&&S.door>.8;q.tglint.material.opacity=.3+.25*Math.sin(T*4);q.crate.visible=S.ins>0;
 {const b=q.btn,t=S.bt;b.visible=t>0;if(t){/* falls, bounces, rolls away on its edge and lies down */const s=t*3.6,f=Math.min(1,s/.84),r=clamp((s-.84)/1.5,0,1),l=clamp((s-2.34)/1.0,0,1),e=ease(r),hop=s>.84?Math.abs(Math.sin((s-.84)*7))*.32*Math.exp(-(s-.84)*3.2):0;const bx_=BTN[0]*e*e,bz_=2*e*(1-e)*1.2+e*e*BTN[1];b.position.set(bx_,Math.max(.0,mix(3.7,.195,f*f)+hop-(1-Math.cos(l*l*Math.PI/2))*.195),bz_);const a=Math.atan2(2.4*(1-e)-2.4*e+2*e*BTN[1],2*e*BTN[0]+1e-3);b.quaternion.setFromAxisAngle(V(0,1,0),-a).multiply(q0.setFromAxisAngle(V(1,0,0),Math.PI/2*(1-l*l))).multiply(q1.setFromAxisAngle(V(0,1,0),e*6))}q.lump.visible=!S.found}
 const K=S.pp;q.paper.visible=!!K;if(K){q.paper.position.set(K.x,Math.max(K.y,.014),K.z);q.paper.rotation.set(K.a||0,K.r||0,K.b||0)}
 {const j=r.o.jug;if(S.dr.bed>0){const k=ease(S.dr.bed);j.position.set(-1.09+k*.34,.232,-.63);j.rotation.set(-Math.PI/2,0,0)}j.visible=S.jug==='room'&&S.dr.bed>0;q.jglint.visible=j.visible&&S.dr.bed>=1;q.jglint.position.set(-.72,.34,-.72);q.jglint.material.opacity=.3+.22*Math.sin(T*4)}}
const BTN=[1.10,1.35];
const dialA={};const dialsAt=()=>{for(const k in S.dl)dialA[k]=[...S.dl[k]]};
function propsTick(dt){for(const id in S.dl)S.dl[id].forEach((v,i)=>{let d=v-dialA[id][i];d-=Math.round(d/10)*10;dialA[id][i]+=d*(1-Math.exp(-dt*16))});
 const dark=(1-clamp(S.lit*3,0,1))*S.lamp1;for(const m of glowMat)m.opacity=dark*.95;chalkMat.opacity=.85;chalkMat.color.setScalar(.10+.62*S.lit);
 const K=S.pp;if(K&&K.y>.012){K.t+=dt;K.v=Math.min(1.1,K.v+dt*1.6);K.y=Math.max(.012,K.y-K.v*dt);const e=clamp((K.y-.05)/.8,0,1);K.x=Math.sin(K.t*2.1)*.30*e+K.gx*(1-e);K.z=Math.cos(K.t*1.7)*.22*e+K.gz*(1-e);K.a=Math.sin(K.t*3.1)*.5*e;K.b=Math.cos(K.t*2.6)*.5*e;K.r=mix(.12,K.t*.8,e);if(K.y<=.012){puff(500,.25,.25);say('巨大な紙が、落ちてきた。字が読める。',4)}}
 /* the order in which the bottle is tipped */
 if(S.have&&!S.cab){const l=11*RAD,d=S.tr>l?'R':S.tr<-l?'L':S.tp<-l?'U':S.tp>l?'D':'';if(d&&tiltArmed){tiltArmed=false;S.sq=(S.sq+d).slice(-4);if(S.dr.desk){sfx.click();if(S.sq.endsWith(SEQ.slice(0,1))||S.sq.length>1&&SEQ.includes(S.sq.slice(-2)))sfx.ting(.4)}if(S.sq===SEQ){S.cab=.001;later(()=>{sfx.click();sfx.thud(.4);act(1.2,k=>S.cab=k).then(()=>say('壁の戸棚が、ひとりでに開いた。窓のそば、机の右だ。',5))},500)}}if(!d&&Math.abs(S.tr)<.05&&Math.abs(S.tp)<.05)tiltArmed=true}}
let tiltArmed=true,busy=0;const act=(d,f)=>{busy++;return tween(d,f).then(()=>{busy--})};

/* ---------- looking closely ---------- */
let focus=null,fk=0;const FO={count:['count',.21,.21],trunk:['lock_trunk',.16,.13],desk:['lock_desk',.16,.13],bed:['lock_bed',.20,.13],card:['card',.23,.16,1],paper:['paper',.76,1.0,1],cab:['cabp',.36,.42],me:['me',.24,.26]};
/* everything else in the cabin can be looked at from near too: where it is, from which side, how much of it */
const ZF={candle:()=>[FLAME,[-1,.28,.15],.30,.34],desk:()=>[[1.45,.72,.35],[-1,.62,0],1.45,.95],shelf:()=>[[S.shelf.x,1.05,-1.5],[0,.12,1],1.15,2.15],door:()=>[[0,1.0,-1.8],[0,.1,1],1.0,2.05],nail:()=>[[.8,1.03,1.76],[0,.08,-1],1.0,2.0],sketch:()=>[[-1.785,1.62,.35],[1,0,0],.44,.54],
 winS:()=>[[-.04,1.52,1.78],[0,0,-1],.62,.62],winE:()=>[[1.78,1.52,.35],[-1,0,0],.62,.62],winW:()=>[[-1.78,1.52,-.75],[1,0,0],.62,.62],hole:()=>[[0,2.7,0],[0,-1,.35],.95,.95],trunk:()=>[[-.62,.36,S.trunk.z],[0,.75,-1],.95,.8],bed_:()=>[[-1.35,.42,-.72],[1,.6,0],2.0,1.0],
 bigkey:()=>[[0,.1,S.key?.z||0],[0,1,.45],.9,1.9],btn:()=>[[BTN[0],.05,BTN[1]],[-.6,1,-.5],.5,.5],chair:()=>[[S.chair.x,.45,.4],[-.5,.45,-1],.6,1.05],ball:()=>[[S.ball.x,.13,-1.1],[-.8,.8,.25],.42,.42],lamp:()=>[[.7,2.05,-.55],[-.5,-.12,1],.6,.7]};
const zoom=(id,s,d=4)=>{if(!focus||focus.id!==id)look(id);if(s)say(s,d)};
/* from one thing straight to another, the eye goes on from where it is */
function look(id){focus=focus&&!focus.out&&fk>=1?{id,b:0,p0:cD.position.clone(),q0:cD.quaternion.clone()}:{id,b:1};if(focus.b)fk=0;walkTo=null;S.peer=0}
const unlook=()=>{if(focus)focus.out=1};
function focusCam(){if(!focus)return;const z=FO[focus.id]?null:ZF[focus.id]();let[n,wd,ht,flat]=z?['',z[2],z[3],0]:FO[focus.id];const Q=new THREE.Quaternion(),c=V();if(z){if(z[0].isVector3)c.copy(z[0]);else c.set(...z[0]);const e=V(...z[1]).normalize();Q.setFromRotationMatrix(new THREE.Matrix4().lookAt(e,V(),V(0,1,0)))}else if(n==='me'){c.copy(bodyToRoom(V(0,1.515-(S.duck||0),.12)));Q.copy(body.quaternion)}else{const o=A.p[n];o.updateWorldMatrix(true,false);o.matrixWorld.decompose(c,Q,V())}const N=V(0,flat?1:0,flat?0:1).applyQuaternion(Q),up=V(0,flat?0:1,flat?-1:0).applyQuaternion(Q);if(focus.id in CODE)c.addScaledVector(up,.02);
 const t=Math.tan(cD.fov*RAD/2),d=Math.max(ht/2/t,wd/2/(t*cD.aspect))*1.22,p=c.clone().addScaledVector(N,d);if(flat){/* a page is read from where you stand, a little aslant */p.addScaledVector(up,-d*.18)}const m=new THREE.Matrix4().lookAt(p,c,up),q=new THREE.Quaternion().setFromRotationMatrix(m),k=ease(fk);if(focus.b<1){const b=ease(focus.b);p.lerpVectors(focus.p0,p,b);q.slerpQuaternions(focus.q0,q,b)}cD.position.lerp(p,k);cD.quaternion.slerp(q,k)}
function focusTap(x,y){const id=focus.id;if(focus.b<1)return;if(ZF[id]&&!FO[id]||id==='card'||id==='trunk'){const o=pickAt(x,y,id);if(o){o.go();if(focus?.id===id)unlook();return}}if(!(id in CODE)||S.ul[id]||id==='bed'&&S.shut<1){unlook();return}let b=-1,bd=1e9;const e=A.p.dials[id].map(m=>scr(V().setFromMatrixPosition(m.matrixWorld)));e.forEach((q,i)=>{const d=Math.abs(q.x-x);if(d<bd){bd=d;b=i}});const u=e.length>1?Math.abs(e[1].x-e[0].x):60;if(bd>u*.75||Math.abs(e[b].y-y)>u*1.6){if(Math.abs(e[b].y-y)>u*2.2)unlook();return}
 S.dl[id][b]=(S.dl[id][b]+1)%10;sfx.click();if(S.dl[id].join()===CODE[id].join()){S.ul[id]=1;const f=focus;busy++;later(()=>{sfx.thud(.5);sfx.ting(.6);later(()=>{busy--;if(focus===f)unlook();opened(id)},450)},300)}}
function opened(id){if(id==='trunk'){S.lidO=.001;puff(300,.4,.4);hit(130,.5,.25,'triangle',.8);act(1.1,k=>S.lidO=k).then(()=>say('錠が開いて、床の留め金も外れた。中には、瓶の形のくぼみだけがある。',5));return}
 puff(260,.35,.3);act(.9,k=>S.dr[id]=k).then(()=>{if(id==='desk'){look('card');say('引き出しに、絵が1枚入っていた。',4)}else say('引き出しに、水差しが入っていた。')})}
const LOCKSAY={trunk:'錨のしるしの錠だ。3けたの数字で開く。',desk:'魚のしるしの錠だ。3けたの数字で開く。',bed:'月のしるしの錠だ。4けたの数字で開く。'};
const useLock=id=>{look(id);say(LOCKSAY[id],3)};

/* ---------- picture ---------- */
const DPR=Math.min(devicePixelRatio||1,2),fit=n=>Math.min(DPR,Math.sqrt(n/(innerWidth*innerHeight)));
let ratio=fit(matchMedia('(pointer:coarse)').matches?1.0e6:2.2e6),w=1,h=1,expo=6,adapt=1,hk=0,pk=0,pz=0,sized='';
/* where on the page each picture goes: the cabin, and the hands with the bottle ([x, y from the top, width, height]) */
const box_=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));let rD=[0,0,1,1],rA=[0,0,1,1];
function layout(){w=innerWidth;h=innerHeight;const key=[w,h,ratio].join();if(key!==sized){sized=key;R.setPixelRatio(ratio);R.setSize(w,h,false)}VH.value=h*ratio/2;
 const full=[0,0,w,h],tall=w/h<1,k=ease(hk),a=tall?[0,56,w,h*.88-56]:[w*.06,30,w*.88,h-40],b=tall?[0,50,w,h*.555-94]:[0,30,w*.60,h-40];
 rD=box_(box_(a,b,k),full,ease(fk));rA=box_(tall?[0,h*.555,w,h*.445]:[w*.58,h*.10,w*.42,h*.86],full,ease(pk));
 cD.aspect=rD[2]/rD[3];const see=Math.max(3.02,3.72/cD.aspect);cD.fov=mix(2*Math.atan(see/2/9.4)/RAD,38,ease(fk));cD.near=mix(3,.05,Math.min(1,fk*4));cD.updateProjectionMatrix();
 cA.aspect=rA[2]/rA[3];cA.fov=mix(clamp(2*Math.atan(Math.max(.150,.176/cA.aspect)/.49)/RAD,20,70),46,ease(pk));cA.updateProjectionMatrix()}
const port=(r,on=true)=>{R.setViewport(r[0],h-r[1]-r[3],r[2],r[3])};
const ndc=(x,y,r)=>new THREE.Vector2((x-r[0])/r[2]*2-1,1-(y-r[1])/r[3]*2),spot=(p,c,r)=>{const n=p.clone().project(c);return{x:r[0]+(n.x+1)/2*r[2],y:r[1]+(1-n.y)/2*r[3],b:n.z>1}};
function aim(){layout();/* the hands: from your own eyes, always at the bottle */
 const j=calm?0:S.shake,jit=s=>V((Math.random()-.5)*j*s,(Math.random()-.5)*j*s,(Math.random()-.5)*j*s);
 cA.position.copy(eyeP).add(jit(.010));cA.up.set(0,1,0).applyQuaternion(body.quaternion);cA.lookAt(wq(0,.055,0).add(V(0,.011,0).applyQuaternion(body.quaternion)));bA.glass.forEach(m=>m.visible=pk<.5);
 if(pk>0){const k=ease(pk),z=ease(pz),sx=S.shelf.x*SC,e=wq(mix(sx*.45,sx,z),mix(.285,.182,z),mix(-.085,-.056,z)),at=wq(mix(sx*.45,sx,z),mix(.035,.081,z),mix(-.010,-.0595,z)),up=V(0,0,-1).applyQuaternion(btQ),q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(e,at,up));cA.position.lerp(e,k);cA.quaternion.slerp(q,k)}cA.updateMatrixWorld(true);
 /* the cabin: from outside, one side open. it leans the way the bottle leans */
 const a=S.vw*Math.PI/2,out=V(-Math.sin(a),0,Math.cos(a)),lx=S.roll*Math.cos(a)+S.pitch*Math.sin(a),lz=-S.roll*Math.sin(a)+S.pitch*Math.cos(a),el=.17+lz*.30;
 cD.position.copy(out).multiplyScalar(11.2*Math.cos(el)).add(V(0,1.30+11.2*Math.sin(el),0)).add(jit(.05));cD.up.set(0,1,0);cD.lookAt(0,1.30,0);cD.quaternion.multiply(q0.setFromAxisAngle(V(0,0,1),lx*.55+Math.PI*S.flip));focusCam();cD.updateMatrixWorld(true)}
const cutNow=()=>{const a=((S.vw+2)%4+4)%4,n=Math.floor(a+.12)%4,m=Math.ceil(a-.12)%4;return n===m?[n]:[n,m]};
let tick=0,shOnce=false,shKey='',flashV=0;
const fpHead=v=>A.head.value=v?1:0;
function render(){if(!HD){layout();return}tick++;R.info.reset();DAY.value=0;aim();
 if(S.lit>0||!shOnce){if(!shOnce){cutWalls(A,[]);castShadows(shS,n=>n==='static');shOnce=true}const key=[S.shelf.x,S.trunk.z,S.chair.x,S.ball.x,S.door,S.lidO,S.ins,S.key?.y,S.key?.z,S.bt,S.found,S.x,S.z,S.yaw,stride,S.lift,btP.y,S.jug,S.dr.desk,S.dr.bed,S.cab,S.pp?.y,S.roll,S.pitch,focus?1:0].map(v=>typeof v==='number'?Math.round(v*300):v).join();
  if(key!==shKey){shKey=key;A.head.value=0;cutWalls(A,[]);castShadows(shD,n=>n!=='static'&&n!=='lamp'&&n!=='pane'&&n!=='lid')}}
 const f=S.flash||0;if(f!==flashV){flashV=f;$('flash').style.opacity=f}U.ex.value=(S.end?.ex??expo*1.35)*mix(4.2,1,clamp(adapt,0,1))*(focus?.id==='me'?mix(1,.4,ease(fk)*S.lit):1);
 R.setRenderTarget(null);R.setViewport(0,0,w,h);R.setClearColor('#07090d',1);R.clear();
 const kids=A.g.children,vis=kids.map(o=>o.visible);
 for(const[b,g]of[[bA,glassMid],[bB,glassLow]])for(const m of b.glass)m.geometry=S.end?glassGeo:g;
 if(S.end){coarse(B,false);C2.g.visible=B.g.visible=bA.visible=true;fpHead(false);cutWalls(A,[0,3]);cutWalls(B,[0,3]);cutWalls(C2,[0,3]);drawEnd()}
 else{const cut=cutNow();C2.g.visible=false;bB.visible=true;coarse(B,true);
  if(pk<.99){/* the cabin */B.g.visible=false;coarse(A,fk<.02);fpHead(false);cutWalls(A,fk>.3?WD.map((f,i)=>f(cD.position.toArray())<.03?i:-1):cut);const me=!focus||fk<.25||focus.id==='me';A.o.me.visible=me;const bv=[bA.visible,cork.visible];bA.visible=me&&!(focus&&fk>.25)&&(S.have||S.lidO>0);if(focus&&fk>.25)cork.visible=false;port(rD);R.render(scene,cD);bA.visible=bv[0];cork.visible=bv[1];A.o.me.visible=true}
  if(S.have&&hk>.02&&fk<.02){/* the hands */if(pk>.01)R.clear();else R.clearDepth();B.g.visible=true;bA.visible=true;fpHead(true);cutWalls(B,pk>.3?[]:cut);kids.forEach(o=>o.visible=o===A.o.me);port(rA);R.render(scene,cA);kids.forEach((o,i)=>o.visible=vis[i])}}
 R.setViewport(0,0,w,h)}

/* ---------- words ---------- */
let sayT=0;function say(s,d=3.4){$('say').textContent=s;$('say').classList.add('on');sayT=d}
const HINTS=[['暗い部屋で、何かが光って揺れている。','ランプのひもだ。近づいて触れてみよう。'],
 ['トランクに、錨のしるしの錠がかかっている。同じしるしが、どこかにないだろうか。','トランクの上の壁に、紙が貼ってある。描いてある物を、部屋の四方の壁で数えよう。','丸窓は3つ、小さな丸い計器は2つ、車輪つきの本棚は4段。324に合わせる。'],
 ['瓶の中に、この部屋と自分がいる。手には、取れた上着のボタン。','「ボタンを入れる」を押してみよう。瓶の口は、この部屋の天井の穴だ。'],
 ['トランクの留め金が外れた。もう、床に固定されていない。','瓶を傾けると、この部屋の物も滑る。','瓶の上で指を上へ動かす。トランクが奥へ滑って、下から赤い蝋のかたまりが出てくる。触れて拾う。'],
 ['出口らしい扉は、板でふさがれている。ほかに扉はないだろうか。','本棚には車輪がついている。','奥に本棚が見える向きで、瓶の上の指を右へ動かす。本棚が滑って、裏の扉が出てくる。'],
 ['本棚の裏の扉は、鍵穴が大きすぎる。でも形は、小さな鍵と同じだ。','小さな鍵は、赤い蝋に埋まっている。蝋は熱に弱い。','机のろうそくに触れる。'],
 ['蝋は溶けた。鍵が使える。','瓶に入れたボタンは、この部屋でどうなった?','「小さな鍵を入れる」を押す。'],
 ['巨大な鍵は、重くて持てない。','滑らせればいい。鍵穴は扉の足もとにある。','奥に扉が見える向きで、瓶の上の指を上へ動かす。'],
 ['扉とガラスのすきまに、何か置いてある。','木箱の上に、豆粒のような紙がある。触れて拾う。'],
 ['紙の字は、小さすぎて読めない。','小さな鍵は、瓶に入れたらどうなった?','「小さな紙を入れる」を押す。落ちてきた巨大な紙に触れると読める。'],
 ['しるしと数字の表だ。しるしが3つ並んだ物が、どこかにあるはず。','自分では見えない場所に、書いてある。でも、いまは自分を外から見ている。','部屋の自分に触れると、額に月、魚、星のしるしがある。','表で数字に直すと269。机の左上の引き出しの錠に合わせる。'],
 ['引き出しの絵は、本棚を真上から見ろと言っている。','この部屋を上から見られる物を、手に持っている。','「上からのぞく」を押すと、本棚の上に、しるしと矢印がある。絵の順に、その矢印の向きへ瓶を傾ける。','錨は右、波は上、月は下、星は左。奥に本棚が見える向きで、1回ごとに指を離して、右、上、下、左の順に傾ける。'],
 ['壁の戸棚の中に、レバーがある。','机と同じ壁にある戸棚だ。触れるとレバーが動く。'],
 ['寝台の引き出しから、錠が出てきた。数字は、戸棚の絵が教えてくれる。','ランプを消すと、見えるものがある。','ランプのひもに触れて消し、部屋を回して4面の壁を見る。点の数が、読む順番。','5183に合わせる。'],
 ['寝台の引き出しが開いた。','水差しに触れて、手に取る。'],
 ['出口は、天井の穴しかない。でも高すぎる。','体を浮かせるものがあればいい。','「水差しを注ぐ」を押す。'],
 ['水が足りない。天井から、ときどき1滴落ちてくるのはなぜだろう。','瓶に入った水は、この部屋に落ちてくる。この部屋の水を、瓶に入れたらどうなるだろう。','栓を抜いたまま、部屋の水に触れる。'],
 ['水は増え続ける。','瓶を水から引き上げれば、滝は止まる。','瓶に触れて、引き上げる。'],
 ['天井の穴までは、あと少し届かない。','水ごと、外へ流れ出られないだろうか。瓶の水を出すときは、どうする?','栓に触れて閉めておく。それから、瓶の上で指を大きく上へ動かして、逆さにする。'],
 ['部屋がさかさまになった。水は天井の側にたまっている。','水をせき止めているのは、丸い板だけだ。','瓶に触れて、栓を抜く。']];
const step=()=>S.flip>.5?19:S.top?18:S.dunk>.5?17:!S.lamp1?0:S.btn==='hand'?2:!S.ul.trunk?1:!S.found?3:S.jug==='gone'?16:S.jug==='hand'?15:S.shelf.x<.95&&S.ins<1?4:!S.key?(S.wax>0?5:6):S.ins<1?7:S.paper==='room'?8:S.paper==='hand'?9:!S.ul.desk?10:!S.cab?11:!S.lever?12:!S.ul.bed?13:14;
let hs=-1,hl=0;const hintUI=()=>{const s=step();if(s!==hs){hs=s;hl=0}$('ht').textContent=HINTS[s][hl];$('hmore').hidden=hl>=HINTS[s].length-1;$('hint').hidden=false};
$('bhint').onclick=hintUI;$('hmore').onclick=()=>{hl++;hintUI()};$('hclose').onclick=()=>$('hint').hidden=true;
$('bmute').onclick=()=>{sound=!sound;$('bmute').textContent=sound?'音を消す':'音を出す';$('bmute').setAttribute('aria-pressed',!sound);if(out)out.gain.value=sound?.7:0};
function restart(){S=fresh();corkP=1;hs=-1;anims.length=0;busy=0;focus=null;fk=pk=pz=hk=0;dialsAt();corkBusy=false;hand=null;itemA=null;walkTo=null;drag.clear();shKey='';forget();$('end').hidden=true;$('hint').hidden=true;$('bar').classList.add('on');$('pad').classList.add('on')}
$('bre').onclick=restart;$('again').onclick=()=>{audio();restart()};
function buttons(){const s=(i,v)=>{if($(i).hidden!==!v)$(i).hidden=!v},free=!S.fin&&!S.dunk&&S.flip<.1&&!itemA&&!focus&&!S.melt,tx=(i,v)=>{if($(i).textContent!==v)$(i).textContent=v};s('hold',!!focus||!!S.peer);tx('hold','戻る');
 s('peer',S.have&&free&&S.hold>.6&&!S.top&&!S.peer);const it=free&&!S.peer,go=!focus&&!S.fin&&S.flip<.1&&!S.dunk&&!S.melt&&!S.peer&&!itemA;s('tl',go);s('tr',go);s('useBtn',S.btn==='hand'&&S.lit>.5&&it);s('useKey',S.found&&!S.key&&it);s('usePaper',S.paper==='hand'&&it);s('useJug',S.jug==='hand'&&it)}

/* ---------- things that take time ---------- */
const anims=[];const tween=(d,f)=>new Promise(r=>anims.push({t:0,d,f,r}));function tweens(d,f){return tween(d,f)}
let corkP=1,corkBusy=false,itemA=null;
const raise=()=>{S.hTo=1;S.peer=0};
async function toggleCork(){if(corkBusy||S.dunk||S.melt)return;const open=S.cork===1;if(open&&S.flip>.9){finale();return}corkBusy=true;const at=()=>V(0,.18,0).applyMatrix4(btl);
 hand={p:at(),k:0,c:.7};await tween(.28,k=>{hand.p=at();hand.k=k});if(open){S.cork=0;sfx.pop();S.lidHit=.09}else S.cork=1;await tween(.55,k=>{S.lid=open?ease(k):1-ease(k);hand.p=at().add(V(0,.05*Math.sin(k*3.14),0));hand.k=1-k*k});hand=null;if(!open){sfx.click();sfx.thud(.7);S.shake=.3}corkBusy=false}
$('hold').onclick=()=>{sfx.click();if(focus)unlook();else S.peer=0};$('peer').onclick=()=>{S.peer=1;S.wall=0;S.vw=Math.round(S.vw/4)*4;if(S.peer&&!S.seen.peer){S.seen.peer=1;say('天井のない部屋を、上から見下ろす。触れると近づく。',4)}};
/* the lump of wax over the candle on the desk */
async function melt(){if(S.melt)return;if(!S.found||!S.wax){zoom('candle',S.wax?'ろうそくが燃えている。蝋が、ゆっくり溶けていく。':'ろうそくが燃えている。');return}
 S.melt=1;zoom('candle');say('蝋のかたまりを、火にかざす。',3);const a=FLAME.clone().add(V(-.17,.02,.06)),b=FLAME.clone().add(V(0,.078,0));itemA={kind:'key',p:a.clone(),k:0,tip:0};
 await act(1.3,k=>itemA.p.lerpVectors(a,b,ease(k)));await act(2.8,k=>{S.wax=1-k;itemA.p.copy(b).add(V(Math.sin(T*2)*.002,0,0));if(Math.random()<.04)sfx.drip(.4)});S.wax=0;sfx.ting(.8);say('蝋が溶けて、小さな鍵が出てきた。',4);await act(1.5,k=>{const q=ease(clamp(k*2-1,0,1));itemA.p.lerpVectors(b,a,q)});itemA=null;S.melt=0;unlook()}
const mouthP=()=>V(0,.155,0).applyMatrix4(btl);
async function carry(kind){if(itemA||corkBusy)return;if(kind==='key'&&S.wax>0){sfx.click();say('鍵は、赤い蝋のかたまりに埋まっている。先に蝋を取りたい。',4);return}if(S.cork){await toggleCork();if(S.cork||itemA)return}
 const pap=kind==='paper',btn=kind==='btn',key=kind==='key'||pap||btn;itemA={kind,p:V(),k:0,tip:0};const from=()=>bodyToRoom(V(-.30,EYE.y-.42-(S.duck||0),.34)),to=()=>mouthP().add(key?V(0,.075,0):V(.13,.035,0).applyQuaternion(btQ));hand={p:V(),k:0,c:.9};
 await tween(1.15,k=>{const q=ease(k);itemA.p.lerpVectors(from(),to(),q);itemA.p.y+=Math.sin(q*3.14)*.06;itemA.k=q;hand.k=Math.min(1,k*4);hand.p.copy(itemA.p)});
 if(key){await tween(.3,()=>{itemA.p.copy(to());hand.p.copy(itemA.p)});if(btn){sfx.ting(.3);S.btn='gone';S.bt=.001;act(3.6,k=>S.bt=Math.max(.001,k)).then(()=>{say('瓶に入れたボタンが、巨大になって、この部屋に落ちてきた。',5);nudge()});later(()=>{sfx.boom();sfx.thud(.8);S.shake=1},840)}else if(pap){S.paper='gone';const g=S.x*S.x+S.z*S.z<.7&&S.z<.2;S.pp={x:0,z:0,y:MOUTH-.3,v:.3,t:0,gx:.05,gz:g?.55:-.45,a:0,b:0,r:0}}else{sfx.ting(.5);S.key={y:MOUTH,z:0,v:0,lie:0,n:0,vz:0}}itemA=null;tween(.6,k=>{if(hand)hand.k=1-k}).then(()=>hand=null);
  /* look up from the bottle: it is coming down here too */const l=Math.hypot(S.x,S.z);if(btn)walkTo={x:-.15,z:-.95,t:3,path:null};else if(l<.95)walkTo={x:S.x/(l||1)*1.0,z:(S.z||.1)/(l||1)*1.0,t:4.6,path:null};lookT={y:Math.atan2(S.x,S.z),p:.28,k:-.9,z:1};later(()=>lookT={y:Math.atan2(S.x,S.z),p:-.55,k:0},900)}
 else{S.jug='pour';await tween(.5,k=>{itemA.tip=k;itemA.p.copy(to());hand.p.copy(itemA.p)});S.goal=.5;await tween(4.2,()=>{itemA.p.copy(to());hand.p.copy(itemA.p)});S.jug='gone';S.dropIn=1.6;await tween(.6,k=>{itemA.tip=1-k;itemA.p.lerpVectors(to(),from(),k);hand.p.copy(itemA.p);hand.k=1-k*k});itemA=null;hand=null;say('水は、ひざまで。',3)}}
$('useBtn').onclick=()=>carry('btn');$('useKey').onclick=()=>carry('key');$('usePaper').onclick=()=>carry('paper');$('useJug').onclick=()=>carry('jug');
/* the bottle under the water of its own room: what runs in runs down from the ceiling, and runs in again */
function dunk(){if(S.dunk||S.top)return;if(S.cork){raise(true);say('瓶を沈めても、栓がしまっていて水が入らない。');return}S.sunk=1;S.hTo=1;lookT={y:S.yaw,p:-.62,k:0};S.dunk=.001;tween(1.3,k=>S.dunk=ease(k)).then(()=>{sfx.plop();S.rise=1;S.goal=TOP;S.full=0})}
const TOP=2.42;
function liftUp(){if(S.up)return;S.up=1;sfx.plop();S.goal=S.level;tween(1.0,k=>S.dunk=1-ease(k)).then(()=>{S.dunk=0;S.sunk=0;S.up=0;if(S.level>TOP-.1){S.top=1;S.hTo=1;say('水が止まった。天井の穴には、あと少し届かない。',4)}else say('水が止まった。まだ低い。')})}
async function flipOver(){if(S.over)return;S.over=1;if(!S.cork){sfx.plop();puff(500,1.4,.7);tween(1.6,k=>{S.pitchX=Math.sin(k*3.14)*1.3;S.level=mix(TOP,1.2,ease(k));S.goal=S.level;S.flow=Math.sin(k*3.14)}).then(()=>{S.over=0;S.top=0;S.pitchX=0;say('栓が開いていて、口から水がこぼれてしまった。水はまた増やせる。',5)});return}
 raise(true);sfx.boom();say('部屋が、ひっくり返る。',3);await tween(3.2,k=>{const q=ease(k);S.flip=q;S.shake=Math.max(S.shake,.5*Math.sin(k*3.14));S.flash=.0;S.x=mix(S.x,0,.03);S.z=mix(S.z,.10,.03)});S.shake=.8;sfx.thud(1);later(()=>{if(S.flip>.9&&!S.fin)say('水が、足もとの丸い板を押している。',4)},900)}
function finale(){S.fin=1;S.cork=0;sfx.pop();sfx.boom();S.shake=1.6;$('bar').classList.remove('on');$('pad').classList.remove('on');forget();
 tween(1.9,k=>{S.lid=ease(clamp(k*2,0,1));S.shake=1;S.gulp=ease(k);S.flash=ease(clamp((k-.45)/.5,0,1))}).then(()=>{S.gulp=0;Object.assign(S,{level:0,goal:0,flow:0,rise:0,top:0,flip:0,over:0,lid:1,x:0,z:.45,yaw:0,look:-.10,hold:1,hTo:1,pitch:0,roll:0,tr:0,tp:0,shake:0,lift:0,duck:0});S.trunk.z=Math.min(S.trunk.z,1.38);S.end={u:.0,t:0,n:0,beach:0,hold:0,ex:expo};tween(1.6,k=>S.flash=1-ease(k))})}

/* ---------- hands and feet of the player ---------- */
const drag=new Map();let walkTo=null,lookT=null;const keys={};
const scr=p=>spot(p,cD,rD),scrA=p=>spot(p,cA,rA),wq=(x,y,z)=>V(x,y,z).applyMatrix4(btl);
const onBottle=(x,y)=>{if(!S.have||hk<.5)return null;const c=scrA(wq(0,.055,0)),e=scrA(wq(0,.055,0).add(V(.115,0,0).applyQuaternion(cA.quaternion))),r=Math.abs(e.x-c.x),k=scrA(wq(0,.158,0));if(Math.hypot(k.x-x,k.y-y)<Math.max(30,r*.36))return'cork';return Math.abs(x-c.x)<r*1.5&&Math.abs(y-c.y)<r*1.15?'bottle':null};
const ray=new THREE.Raycaster();
const hitBox=(lo,hi)=>{const t=ray.ray.intersectBox(new THREE.Box3(V(...lo),V(...hi)),V());return t?t.distanceTo(ray.ray.origin):1e9};
/* what can be touched: a box, how near you must stand, what happens */
const THINGS=()=>{const f=U.lv.value,L=[];const add=(n,lo,hi,at,go)=>L.push({n,lo,hi,at,go});
 add('cord',S.lit?[.76,1.20,-.60]:[.62,1.55,-.75],S.lit?[.87,2.02,-.49]:[1.0,2.15,-.38],[.66,.02],pull);
 const z=S.trunk.z;add('trunk',[-1.0,0,z-.24],[-.24,.62,z+.24],[-.55,z-.62],()=>{if(!S.ul.trunk)useLock('trunk');else zoom('trunk','空のトランクだ。底に、瓶の形のくぼみがある。')});
 if(z>.95)add('count',[-.76,1.03,1.74],[-.48,1.30,1.8],[-.45,.92],()=>look('count'));
 if(!S.found&&z<1.02)add('key',[-.80,0,1.22],[-.44,.16,1.58],[-.5,.95],()=>{S.found=1;sfx.ting(1);say('赤い蝋のかたまりを拾った。小さな鍵が埋まっている。',4);S.seen.key=1});
 if(S.bt>=1)add('btn',[BTN[0]-.2,0,BTN[1]-.2],[BTN[0]+.2,.08,BTN[1]+.2],[.62,1.2],()=>zoom('btn','瓶に入れたボタンだ。小さかったのに、鍋のふたほどある。'));
 add('bed_',[-1.8,0,-1.75],[-.93,.75,.30],[-.45,-.6],()=>zoom('bed_',S.shut>=1?'寝台だ。引き出しに、月のしるしの錠がある。':'寝台だ。下に引き出しがある。'));
 add('chair',[S.chair.x-.22,0,.18],[S.chair.x+.22,.95,.64],[S.chair.x-.3,-.15],()=>zoom('chair','木の椅子だ。瓶を傾けると、床を滑る。'));
 add('ball',[S.ball.x-.14,0,-1.24],[S.ball.x+.14,.28,-.96],[S.ball.x-.1,-.7],()=>zoom('ball','ガラスの浮き玉だ。瓶を傾けると転がる。'));
 if(S.lit)add('lamp',[.52,1.86,-.73],[.76,2.30,-.37],[.5,.1],()=>zoom('lamp','つり下げたランプ。瓶を傾けると揺れる。'));
 const sx=S.shelf.x;add('shelf',[sx-.5,0,-1.78],[sx+.5,2.1,-1.38],[sx,-.75],()=>zoom('shelf',sx<.9?'車輪のついた本棚。手で押しても動かない。':'本棚は、壁の端で止まっている。'));
 if(sx>.9){if(S.paper==='room'&&S.door>.8)add('tiny',[.0,0,-2.15],[.32,.32,-1.85],[.1,-1.15],()=>{S.paper='hand';puff(900,.1,.2);say('豆粒のような紙を拾った。字が小さすぎて、読めない。',4)});
  add('door',[-.42,0,S.door>.8?-2.6:-1.86],[.42,2,S.door>.8?-2.4:-1.74],[0,-1.0],()=>zoom('door',S.door>.8?'外じゃない。ガラスの壁だ。向こうに、巨大な部屋がある。':S.found?'鍵穴が、人の頭ほどある。小さな鍵では、まるで合わない。':'扉だ。鍵穴が、人の頭ほどある。'))}
 if(S.dr.desk<1)add('ldesk',[1.09,.55,-.29],[1.2,.75,.09],[.66,-.1],()=>useLock('desk'));else add('card',[.86,.5,-.29],[1.2,.75,.09],[.60,-.1],()=>look('card'));
 if(S.dr.bed<1)add('lbed',[-.99,.12,-1.06],[-.87,.39,-.39],[-.38,-.725],()=>{if(S.shut>=1)useLock('bed');else zoom('bed','引き出しは開かない。月のしるしの金具が、何かを隠している。')});else if(S.jug==='room')add('jug',[-.95,.1,-1.06],[-.55,.42,-.39],[-.30,-.725],()=>{S.jug='hand';sfx.ting(.7);say('水差しだ。水が少し残っている。')});
 add('cab',[1.58,1.2,1.18],[1.8,1.72,1.62],[.70,1.40],()=>{if(!S.cab){zoom('cab','壁の戸棚。取っ手がない。瓶と、4つの矢印のしるしがある。',4);return}if(S.cab<1)return;if(!S.lever){S.lever=.001;look('cab');later(()=>act(.6,k=>S.lever=Math.max(.001,k)).then(()=>{sfx.thud(.6);later(()=>{sfx.click();act(.7,k=>S.shut=k).then(()=>say('どこかで、金具の外れる音がした。寝台のほうだ。',5))},700)}),700);return}look('cab')});
 add('candle',[1.49,.80,-.21],[1.70,1.10,.07],[1.0,-.58],melt);
 if(S.pp&&S.pp.y<.1&&S.level<.3)add('paper',[S.pp.x-.36,0,S.pp.z-.47],[S.pp.x+.36,Math.max(.03,f+.03),S.pp.z+.47],[S.pp.x,S.pp.z+.72],()=>look('paper'));
 if(S.key&&S.ins===0&&S.key.lie>=1)add('bigkey',[-.36,0,S.key.z-.75],[.36,.2,S.key.z+.75],[.0,S.key.z+1.0],()=>zoom('bigkey','巨大な鍵だ。重くて、びくともしない。'));
 if(f>.1)add('water',[-1.8,f-.04,-1.8],[1.8,f+.01,1.8],null,()=>{if(S.have)dunk()});
 for(const[n,a,b,c]of[['winS',[-.30,1.25,1.72],[.22,1.8,1.9],[-.04,1.15]],['winE',[1.7,1.3,.13],[1.9,1.75,.57],[.95,.35]],['winW',[-1.9,1.3,-.97],[-1.7,1.75,-.53],[-.75,-.75]]])add(n,a,b,c,()=>zoom(n,'丸窓の外は、まっ暗だ。'));
 add('nail',[.35,0,1.68],[1.25,2.05,1.85],[.8,1.1],()=>zoom('nail','板でふさがれた扉。びくともしない。'));
 add('desk',[1.1,.0,-.36],[1.8,.80,1.06],[.72,-.05],()=>zoom('desk','航海日誌がある。「瓶にしたことは、この部屋にも起きる」'));
 add('sketch',[-1.85,1.38,.15],[-1.72,1.86,.55],[-.75,.35],()=>zoom('sketch','瓶の中に部屋がある絵。その部屋の人も、瓶を持っている。'));
 add('hole',[-.42,2.68,-.42],[.42,2.9,.42],[0,.5],()=>zoom('hole',S.lid>.5?'穴の向こうで、巨大な何かが動いた。':'天井に、丸い板がはまっている。瓶の栓に似ている。'));
 if(S.lit||S.have){const y=S.lift||0;add('me',[S.x-.24,y+.05,S.z-.24],[S.x+.24,y+1.68,S.z+.24],null,()=>{if(!S.lit){say('自分だ。暗くて、よく見えない。');return}look('me');lookT={y:Math.atan2(-(BULB.x-S.x),-(BULB.z-S.z)),p:.12,k:0};say(S.pp?'自分だ。額に、しるしが3つある。':'自分だ。額に、見覚えのないしるしがある。',4)})}
 /* what hangs on the side you look through cannot be touched */const gone=focus?[]:[['shelf','door','tiny'],['cab','winE'],['count','nail','winS'],['sketch','winW']][((S.wall+2)%4+4)%4];return L.filter(o=>!gone.includes(o.n))};
function pull(){sfx.click();if(S.lit){if(S.lit<1)return;S.lvr+=1;act(.12,k=>S.lit=1-k).then(()=>{S.lit=0;say('暗闇で、壁の数字が光りだした。',4)});hand={p:V(.8,1.40,-.55),k:0,c:.9};tween(.3,k=>hand&&(hand.k=k)).then(()=>tween(.35,k=>hand&&(hand.k=1-k))).then(()=>hand=null);return}S.lamp1=1;S.lit=.01;hand={p:V(.8,1.80,-.55),k:0,c:.9};tween(.35,k=>hand&&(hand.k=k)).then(()=>tween(.4,k=>hand&&(hand.k=1-k))).then(()=>hand=null);tween(.6,k=>S.lit=k<.25?k*3:k<.45?.2:ease(k));if(!S.seen.turn){S.seen.turn=1;later(()=>say('◀ ▶ で部屋を回す。気になる物に触れる。',5),1500)}S.lvr+=1.2}
function nudge(){tween(1.7,k=>{if(!tilting)S.tr=Math.sin(k*9.42)*7*RAD*(1-k)}).then(()=>{if(!tilting){S.tr=0;say('瓶の上で指を動かすと、瓶が傾く。',4)}})}
let tilting=null;
const SMALL=['count','key','cord','candle','tiny','ldesk','lbed','jug','cab','paper','card','btn'],BIG=['bed_','lamp','desk','shelf','door','nail','sketch','water','winS','winE','winW','hole'];
/* while looking closely: what else is under the finger */
function pickAt(x,y,not){ray.setFromCamera(ndc(x,y,rD),cD);const L=[];for(const o of THINGS()){if(o.n===not||o.n==='me'||o.n==='water'||not==='trunk'&&o.n!=='key'||not==='card'&&SMALL.includes(o.n)===false)continue;const p=SMALL.includes(o.n)?.02:0,d=hitBox(o.lo.map(v=>v-p),o.hi.map(v=>v+p));if(d<1e8)L.push([d-(SMALL.includes(o.n)?.15:0),o])}L.sort((a,b)=>a[0]-b[0]);const o=L[0]?.[1];return o&&(SMALL.includes(o.n)||!BIG.includes(not))?o:null}
/* the thing meant by a touch at x, y */
function meant(x,y){ray.setFromCamera(ndc(x,y,rD),cD);const all=THINGS(),pick=pad=>{const L=[];for(const o of all){const p=SMALL.includes(o.n)?pad:0,d=hitBox(o.lo.map(v=>v-p),o.hi.map(v=>v+p));if(d<1e8)L.push([d,o])}return L.sort((a,b)=>a[0]-b[0])};let L=pick(.03);
 /* water: anywhere in it */if(S.jug==='gone'&&S.level>.1&&!S.top&&hitBox([-1.8,0,-1.8],[1.8,S.level+.05,1.8])<1e8&&!(L[0]&&L[0][1].n==='me'&&L[0][1].hi[1]-.4>S.level&&ray.ray.at(L[0][0],V()).y>S.level))return all.find(o=>o.n==='water');
 if(!L.some(q=>SMALL.includes(q[1].n))){const M=pick(.13).filter(q=>SMALL.includes(q[1].n));if(M.length)L=[M[0],...L]}
 /* a small thing wins over the big one it lies on; you may also be standing in front of what is meant */
 let best=L[0]?.[1];const sm=L.find(q=>SMALL.includes(q[1].n)&&q[0]-L[0][0]<(best.n==='me'?3:.8));if(sm)best=sm[1];else if(best?.n==='me'){const q=L.find(q=>q[1].n!=='me'&&!BIG.includes(q[1].n));if(q)best=q[1]}
 return best}
function tap(x,y){lookT=null;const best=meant(x,y);if(!best)return;const c=V((best.lo[0]+best.hi[0])/2,(best.lo[1]+best.hi[1])/2,(best.lo[2]+best.hi[2])/2);if(!best.at||S.float>.3||Math.hypot(best.at[0]-S.x,best.at[1]-S.z)<.12){best.go();return}walkTo={x:best.at[0],z:best.at[1],go:best.go,look:c,t:0}}
/* the arrows turn the cabin round */
const turnBy=d=>{if($('tl').hidden)return;S.wall+=d;puff(420,.18,.12)};
$('tl').onclick=()=>turnBy(-1);$('tr').onclick=()=>turnBy(1);
cv.addEventListener('pointerdown',e=>{if(!playing||S.done||S.fin||S.melt)return;audio();try{cv.setPointerCapture(e.pointerId)}catch(_){}const x=e.clientX,y=e.clientY,d={x,y,sx:x,sy:y,px:x,py:y,mv:0,what:'look',type:e.pointerType};
 if(focus){d.what='focus';drag.set(e.pointerId,d);return}
 const b=S.peer?'bottle':onBottle(x,y);if(S.flip>.9||S.dunk>=1)d.what='tapB';else if(b==='cork')d.what='cork';else if(b&&!S.dunk)d.what='bottle';drag.set(e.pointerId,d)});
cv.addEventListener('pointermove',e=>{const d=drag.get(e.pointerId);if(!d)return;d.x=e.clientX;d.y=e.clientY;const dx=d.x-d.sx,dy=d.y-d.sy;d.mv=Math.max(d.mv,Math.hypot(dx,dy));if(d.what==='cork'&&d.mv>12)d.what='bottle';if(d.what==='low'&&d.mv>12)d.what='look';
 if(d.what==='bottle'){const u=Math.min(w,460)*.28;tilting=d;{const a=S.peer?0:S.wall*Math.PI/2,sx=clamp(dx/u,-1,1)*18*RAD,sy=clamp(dy/u,-1,1)*18*RAD;S.tr=sx*Math.cos(a)-sy*Math.sin(a);S.tp=sx*Math.sin(a)+sy*Math.cos(a)}if(S.top&&-dy>h*.16)flipOver()}
 d.px=d.x;d.py=d.y});
const up_=e=>{const d=drag.get(e.pointerId);if(!d)return;drag.delete(e.pointerId);if(d.what==='focus'){if(focus&&!focus.out&&d.mv<14&&fk>.6)focusTap(d.x,d.y);return}if(d.what==='look'&&d.mv>=36&&Math.abs(d.x-d.sx)>Math.abs(d.y-d.sy)*1.3){turnBy(d.x<d.sx?1:-1);return}if(d===tilting){tilting=null}if(d.what==='bottle'){S.tr=S.tp=0;if(d.mv<8&&S.peer)S.peer=S.peer>1?1:2;else if(d.mv<8){hit(1500,.5,.12,'sine',.99);later(()=>{hit(95,.9,.5);S.shake=Math.max(S.shake,.3)},130)}return}
 if(d.what==='tapB'){if(d.mv<14){if(S.flip>.9)toggleCork();else if(S.dunk>=1)liftUp()}return}if(d.mv>=12)return;if(d.what==='cork')toggleCork();else tap(d.x,d.y)};
cv.addEventListener('pointerup',up_);cv.addEventListener('pointercancel',up_);
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&/Enter|Space/.test(e.code))return;keys[e.code]=1;if(e.code==='ArrowLeft'||e.code==='KeyQ'||e.code==='ArrowRight'){if(!e.repeat&&playing&&!$('tl').hidden)turnBy(e.code==='ArrowRight'?1:-1);return}if(e.code==='KeyE'&&S.have&&!$('hold').hidden)$('hold').click()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});

/* ---------- the world's rules ---------- */
const slide=(o,k,a,lo,hi,dt,hitV)=>{const g=Math.abs(a)>5*RAD?Math.sin(a)*9:0;o.v+=g*dt;if(!g)o.v*=Math.exp(-dt*7);o.v*=Math.exp(-dt*.9);o[k]+=o.v*dt;let b=0;if(o[k]<lo){b=-o.v;o[k]=lo;o.v*=-.18}if(o[k]>hi){b=o.v;o[k]=hi;o.v*=-.18}if(b>.35){sfx.thud(Math.min(1,b*.45)*hitV);S.shake=Math.max(S.shake,Math.min(.5,b*.2)*hitV)}return Math.abs(o.v)};
const blocks=()=>{const z=S.trunk.z,x=S.shelf.x,c=S.chair.x;return[[-1.8,-.93,-1.8,.35],[1.11,1.8,-.35,1.05],[x-.5,x+.5,-1.8,-1.37],[-1.0,-.24,z-.23,z+.23],[c-.22,c+.22,.2,.62],...(S.door>.3?[[-.52,-.36,-1.8,-1.0]]:[]),...(S.bt?[[BTN[0]-.16,BTN[0]+.16,BTN[1]-.16,BTN[1]+.16]]:[]),...(S.dr.bed>.3?[[-.93,-.58,-1.05,-.40]]:[]),...(S.dr.desk>.3?[[.95,1.11,-.27,.07]]:[])]};
/* find a way round the furniture on a 12 cm grid; ends at the free spot nearest the goal */
function route(gx,gz){if(S.float>.3)return[[gx,gz]];const N=27,D=.12,bs=blocks(),at=i=>(i-(N-1)/2)*D,ix=v=>clamp(Math.round(v/D+(N-1)/2),0,N-1),free=(i,j)=>{const x=at(i),z=at(j);return bs.every(([a,b,c,d])=>Math.hypot(x-clamp(x,a,b),z-clamp(z,c,d))>=.215)};
 const s=ix(S.x)*N+ix(S.z),from=new Int16Array(N*N).fill(-1),q=[s];from[s]=s;let best=s,bd=1e9;for(let k=0;k<q.length;k++){const c=q[k],i=c/N|0,j=c%N,d=Math.hypot(at(i)-gx,at(j)-gz);if(d<bd){bd=d;best=c}if(d<.07)break;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const u=i+a,v=j+b;if(u<0||v<0||u>=N||v>=N)continue;const e=u*N+v;if(from[e]<0&&free(u,v)&&(!a||!b||free(i+a,j)&&free(i,j+b))){from[e]=c;q.push(e)}}}
 const path=[];for(let c=best;c!==s;c=from[c])path.unshift([at(c/N|0),at(c%N)]);if(bd<.2&&path.length)path[path.length-1]=[mix(gx,path.at(-1)[0],bd<.08?0:1),mix(gz,path.at(-1)[1],bd<.08?0:1)];return path}
function move(dt){let mx=0,mz=0;mx+=(keys.KeyD?1:0)-(keys.KeyA?1:0);mz+=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(S.fin||S.dunk||S.flip||!playing||itemA||focus||S.melt)mx=mz=0;
 let vx=0,vz=0;const v=S.float>.3?.8:S.hold>.5?.95:1.45;if(mx||mz){walkTo=null;const c=Math.cos(S.yaw),s=Math.sin(S.yaw);vx=(mx*c+mz*s)*v;vz=(mz*c-mx*s)*v}
 else if(walkTo){const q=walkTo;q.path??=route(q.x,q.z);while(q.path.length>1&&Math.hypot(q.path[0][0]-S.x,q.path[0][1]-S.z)<.10)q.path.shift();const g=q.path[0]||[S.x,S.z],dx=g[0]-S.x,dz=g[1]-S.z,l=Math.hypot(dx,dz);q.t+=dt;if(q.path.length<2&&l<.06||q.t>6||S.fin){walkTo=null;if(q.go&&!S.fin){if(q.look){const e=q.look.clone().sub(eyeP);lookT={y:Math.atan2(-e.x,-e.z),p:clamp(Math.atan2(e.y,Math.hypot(e.x,e.z)),-1,.9),k:0}}if(Math.hypot(q.x-S.x,q.z-S.z)<.85)q.go()}}else{const k=Math.min(v,l/dt*.5);vx=dx/l*k;vz=dz/l*k;const ty=q.turn!==undefined?q.turn:q.look?Math.atan2(-(q.look.x-S.x),-(q.look.z-S.z)):Math.atan2(-dx,-dz);let dy=ty-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;S.yaw+=dy*(1-Math.exp(-dt*3.5))}}
 pk=clamp(pk+(S.peer?dt:-dt)*1.6,0,1);pz=clamp(pz+(S.peer>1?dt:-dt)*1.8,0,1);if(focus){focus.b=Math.min(1,focus.b+dt*1.7);fk=clamp(fk+(focus.out?-dt*2.4:dt*1.7),0,1);if(focus.out&&fk<=0)focus=null}
 if(lookT){lookT.k+=dt;let dy=lookT.y-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;const e=1-Math.exp(-dt*5);S.yaw+=dy*e;S.look+=(lookT.p-S.look)*e;if(lookT.k>1.2)lookT=null}
 const ox=S.x,oz=S.z;S.x=clamp(S.x+vx*dt,-1.52,1.52);S.z=clamp(S.z+vz*dt,-1.50,1.52);
 for(const[a,b,c,d]of S.float>.3?[blocks()[3],blocks()[4]]:blocks()){const r=.21,px=clamp(S.x,a,b),pz=clamp(S.z,c,d);let dx=S.x-px,dz=S.z-pz,l=Math.hypot(dx,dz);if(l>=r)continue;if(l>1e-4){S.x=px+dx/l*r;S.z=pz+dz/l*r}else{const e=[[S.x-a+r,-1,0],[b-S.x+r,1,0],[S.z-c+r,0,-1],[d-S.z+r,0,1]].sort((p,q)=>p[0]-q[0])[0];S.x+=e[1]*e[0];S.z+=e[2]*e[0]}}
 S.x=clamp(S.x,-1.58,1.58);S.z=clamp(S.z,-1.56,1.58);const sp=Math.hypot(S.x-ox,S.z-oz)/Math.max(dt,1e-4);const s0=Math.floor(stride/Math.PI+.5);S.spd=Math.min(sp,1.6);return[s0,S.spd]}
function update(dt,end=true){T+=dt;if(playing&&!S.done)S.secs+=dt;
 for(const a of[...anims]){a.t+=dt/a.d;a.f(Math.min(1,a.t));if(a.t>=1){const i=anims.indexOf(a);if(i>=0)anims.splice(i,1);a.r()}}
 if(sayT>0&&(sayT-=dt)<=0)$('say').classList.remove('on');
 const sp=(x,v,to,k,c)=>v+((to-x)*k-v*c)*dt;S.vr=sp(S.roll,S.vr,S.tr,90,16);S.roll+=S.vr*dt;const tp=S.tp+(S.pitchX?-S.pitchX:0);S.vp=sp(S.pitch,S.vp,tp,90,16);S.pitch+=S.vp*dt;
 const r=S.roll,p=S.pitch;
 S.lvr=sp(S.lampR,S.lvr,r,22,1.3);S.lampR+=S.lvr*dt;S.lvp=sp(S.lampP,S.lvp,-p,22,1.3);S.lampP+=S.lvp*dt;
 if(S.lidHit>0&&(S.lidHit-=dt)<=0)sfx.lid();
 if(S.have&&!S.end){const wtr=S.level>.45;if(!wtr&&S.lidO>=1)slide(S.trunk,'z',p,.20,1.38,dt,1);if(S.shelf.x<1&&!S.flip){slide(S.shelf,'x',r,0,1,dt,1);if(S.shelf.x>=1){sfx.click();S.shelf.x=1;S.shake=.5;if(!S.key)say('本棚の裏に、扉がある。',4)}}slide(S.chair,'x',r,.22,.80,dt,.6);slide(S.ball,'x',r,S.shelf.x>.3?S.shelf.x+.2:-.6,1.62,dt,.3);S.ball.x=Math.max(S.ball.x,-.75)}
 {const v=Math.abs(S.shelf.v)*(S.shelf.x<1?1:0)+Math.abs(S.trunk.v)+Math.abs(S.chair.v)*.4;if(v>.3&&Math.random()<dt*22)puff(130+v*60,.12,Math.min(.5,v*.16),2)}
 const K=S.key;if(K){if(K.y>.11||K.lie<1){K.v-=9.8*dt;K.y+=K.v*dt;const fl=mix(.95,.10,K.lie);if(K.y<fl){K.y=fl;if(K.v<-1&&K.n<3){if(!K.n){sfx.boom();sfx.ting(1);S.shake=1.5;later(()=>say('天井から、巨大な鍵が落ちてきた。',4),500)}else sfx.thud(.5);K.n++;K.v*=-.18}else K.v=0}if(K.n)K.lie=Math.min(1,K.lie+dt*2.1);if(K.lie>=1&&K.y<.11)K.y=.10}
  if(K.lie>=1&&S.ins===0){const o={z:K.z,v:K.vz};slide(o,'z',p,S.shelf.x>=1?-.62:-.35,.75,dt,.8);K.z=o.z;K.vz=o.v;if(K.z<=-.60&&S.shelf.x>=1){S.ins=.001;sfx.ting(.6)}}
  if(S.ins>0&&S.ins<2){const was=S.ins;S.ins=Math.min(2,S.ins+dt*.85);if(was<1&&S.ins>=1)sfx.click();if(was<1.9&&S.ins>=1.9){sfx.thud(1);tween(2,k=>S.door=Math.max(.001,k)).then(()=>{say('扉の向こうは外じゃない。ガラスの壁だ。',4)})}}}
 propsTick(dt);
 /* water */
 {const pouring=S.jug==='pour',under=S.sunk&&S.dunk>=1&&!S.up;let rate=0;if(S.level<S.goal){if(under)rate=mix(.12,.34,clamp(S.level/1.6,0,1));else if(pouring)rate=.13}S.level=Math.min(S.goal,S.level+rate*dt);const fl=S.over&&!S.cork?S.flow:under?(S.level<S.goal?1+S.level*.15:.5):pouring&&S.level<S.goal?.7:0;S.flow+=(fl-S.flow)*(1-Math.exp(-dt*3));
  if(under&&S.level>=TOP-.02&&!S.full){S.full=1;say('水が天井のすぐ下まで来た。瓶に触れて、引き上げよう。',5)}
  S.wvr=sp(S.wr,S.wvr,r,30,2.2);S.wr+=S.wvr*dt;S.wvp=sp(S.wp,S.wvp,p,30,2.2);S.wp+=S.wvp*dt;const fk=1-.75*(S.float||0);
  U.n.value.set(-Math.sin(clamp(S.wr,-.4,.4)*fk),1,-Math.sin(clamp(S.wp,-.4,.4)*fk)).normalize();U.lv.value=S.flip>.35?.30:S.level>.003?S.level:-9;U.up.value=S.flip>.35?-1:1;U.t.value=T%600;U.flow.value=S.flow;
  if(pourG&&AC)pourG.gain.setTargetAtTime(S.flow*.34,AC.currentTime,.15);if(S.flow>.4)S.shake=Math.max(S.shake,.04*S.flow)}
 S.float=sstep(1.1,1.5,S.level);S.lift=S.flip?mix(Math.max(0,S.level-1.42),2.55+(S.gulp||0)*1.2,S.flip):Math.max(0,S.level-1.42)+(S.float?Math.sin(T*1.3)*.012*S.float:0);
 S.duck=(S.dunk||0)*(1-sstep(.7,1.25,S.level))*.62;
 S.hold=clamp(S.hold+((S.hTo||S.top?1:0)-S.hold>0?1.9:-1.9)*dt,0,1);if(!S.have)S.hold=0;else if(!S.end)S.hTo=1;hk=clamp(hk+(S.have&&!S.end?dt:-dt)*1.1,0,1);{const d=S.wall-S.vw;S.vw+=d*(1-Math.exp(-dt*7));if(Math.abs(d)<.002)S.vw=S.wall}
 if(S.jug==='gone'&&!S.sunk&&!S.top&&!S.cork){S.dropIn-=dt;if(S.dropIn<=0&&S.drop===null){S.drop=0;sfx.drip(.3)}if(S.drop!==null){S.drop+=dt;if(MOUTH-4.9*S.drop*S.drop<U.lv.value){S.drop=null;S.dropIn=4.5;sfx.drip(1);S.flow=.25}}}else S.drop=null;
 adapt+=(Math.min(1,S.lit*1.2)-adapt)*(1-Math.exp(-dt*(S.lit>.5?2.2:4)));S.shake*=Math.exp(-dt*5);U.lit.value=S.lit*(1+0);U.can.value=(S.level>1.05?Math.max(0,1-(S.level-1.0)*8):1)*(1+(calm?0:.07*Math.sin(T*11)+.05*Math.sin(T*17.3)*Math.sin(T*3)));U.hole.value=S.lid*(.3+.7*S.lit);
 const[s0,spd]=move(dt);if(S.end)ending(dt);posture(dt,spd);if(Math.floor(stride/Math.PI+.5)!==s0&&spd>.2&&!S.end){if(S.level>.1)puff(700+Math.random()*300,.25,.2);else{hit(95+Math.random()*20,.09,.22);puff(1400,.04,.05)}}
 corkP+=(S.cork-corkP)*(1-Math.exp(-dt*11));if(end){buttons();settle(dt)}}
const mid4=new THREE.Matrix4(),s26=new THREE.Matrix4().makeScale(SC,SC,SC);
function settle(){if(!A)return;pose(A);pose(B);place(A,m4.identity());mB.copy(btl).multiply(s26);place(B,mB);pose(C2);place(C2,mid4.copy(mB).multiply(mB));
 const set=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.updateMatrixWorld(true)};set(bA,btl);set(bB,mid4.copy(mB).multiply(btl));bB.glass.forEach(m=>m.material.uniforms.inv.value.copy(mB).invert());
 {const q=ease(corkP),t=V(0,.105,0).lerp(V(.155,.02,-.02),1-q);t.y+=Math.sin(q*3.14)*.08;cork.visible=S.have||S.lidO>0;cork.matrixAutoUpdate=false;const loose=V(.0,EYE.y-.70,.12);const cm=new THREE.Matrix4().makeTranslation(t.x,t.y,t.z);if(q<.02)cork.visible=false;cork.matrix.copy(btl).multiply(cm);cork.updateMatrixWorld(true)}
 iKey.visible=itemA?.kind==='key';iPaper.visible=itemA?.kind==='paper';iBtn.visible=itemA?.kind==='btn';iKey.lump.visible=S.wax>0;iKey.lump.scale.setScalar(Math.max(.01,S.wax**.5));iJug.visible=itemA?.kind==='jug';stream.visible=false;if(itemA){const o=itemA.kind==='key'?iKey:itemA.kind==='paper'?iPaper:itemA.kind==='btn'?iBtn:iJug;o.matrixAutoUpdate=false;const e=new THREE.Quaternion();if(o===iJug){e.copy(btQ).multiply(q1.setFromAxisAngle(V(0,0,1),itemA.tip*1.75));o.matrix.compose(itemA.p.clone().add(V(0,-.05,0)),e,V(.55,.55,.55))}else o.matrix.compose(itemA.p.clone().add(V(0,-.035,0)),btQ,V(1,1,1));o.updateMatrixWorld(true);
  if(o===iJug&&itemA.tip>=1&&S.level<S.goal){stream.visible=true;const tip=V(-.05,.225,0).applyMatrix4(o.matrix),m=wq(0,.10,0);stream.matrixAutoUpdate=false;const L=Math.max(.02,tip.y-m.y);stream.matrix.compose(V((tip.x+m.x)/2,tip.y,(tip.z+m.z)/2),q1.identity(),V(1,L,1));stream.updateMatrixWorld(true)}}
 bead.visible=S.dropIn<.32&&S.drop===null&&S.jug==='gone'&&!S.cork&&!S.sunk&&!S.top;if(bead.visible){const m=mouthP();bead.position.set(m.x,m.y+.30*S.dropIn/.32,m.z);bead.updateMatrixWorld(true)}}

/* ---------- the way out: the room is in a bottle, in the hands of someone in a room ----------
   mB takes a room to the copy inside its bottle, so one steady pull-back can run for ever.
   P0 is the one point that stays put under that shrinking. */
const sE=new THREE.Scene(),cE=new THREE.PerspectiveCamera(60,1,.1,100),LOOPS=3,STOP=LOOPS+.80,DMAX=1.75;let gG,shell;
/* dawn, sea and sand in one drawing: the ground is found by looking along each pixel, so it has no edge */
const world=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:true,depthWrite:true,uniforms:{ex:U.ex,iv:{value:new THREE.Matrix4()},vp:{value:new THREE.Matrix4()},eye:{value:V()},t:U.t,h:{value:0},beach:{value:0},rise:{value:0}},vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`${TONE}uniform mat4 iv,vp;uniform vec3 eye;uniform float t,h,beach,rise;varying vec2 v;const vec3 SUN=vec3(.10,.115,-.98);
 float H(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=N(p)*w;p=p*2.03+7.;w*=.5;}return a;}
 vec3 sky(vec3 d){float y=max(d.y,0.);vec3 s=normalize(SUN);float g=max(dot(d,s),0.);vec3 c=mix(vec3(1.05,.62,.38),vec3(.50,.62,.72),smoothstep(0.,.28,y));c=mix(c,vec3(.13,.30,.50),smoothstep(.2,.95,y));c+=vec3(1.,.55,.25)*pow(g,6.)*.5+vec3(1.4,.9,.5)*pow(g,70.)*.7+vec3(9.,6.2,3.6)*smoothstep(.9992,.9996,g);
  vec2 q=d.xz/(y+.12);float k=smoothstep(.48,.78,fb(q*vec2(.5,1.3)+t*.01))*smoothstep(.02,.16,y);c=mix(c,mix(vec3(1.15,.62,.46),vec3(.86,.80,.80),smoothstep(.1,.6,y)),k*.6);return c;}
 float W(vec2 p){return .5*sin(p.x*1.3+t*.9+sin(p.y*.7))+.35*sin(p.y*2.1-t*1.2+p.x*.6)+.2*sin(p.x*3.7+p.y*2.9+t*1.9)+.12*sin(p.y*6.1-p.x*4.7-t*2.6);}
 vec3 sea(vec3 p,vec3 d,float far){float e=.03+far*.002;float a=.055/(1.+far*.05);vec2 q=p.xz*1.6;vec3 n=normalize(vec3(-(W(q+vec2(e,0))-W(q-vec2(e,0)))/e*a,1.,-(W(q+vec2(0,e))-W(q-vec2(0,e)))/e*a));n.xz+=(vec2(N(p.xz*9.+t),N(p.xz*9.-t))-.5)*.16/(1.+far*.12);n=normalize(n);
  float f=.03+.97*pow(1.-max(dot(n,-d),0.),5.);vec3 r=reflect(d,n);r.y=abs(r.y);vec3 c=mix(vec3(.02,.17,.20),sky(r),f);c+=vec3(3.,1.9,1.)*pow(max(dot(r,normalize(SUN)),0.),420.)*1.4;return mix(c,sky(normalize(vec3(d.x,.012,d.z))),smoothstep(25.,160.,far));}
 float foot(vec2 p,vec2 c,float s){p-=c;float a=.42;p=mat2(cos(a),sin(a),-sin(a),cos(a))*p;p.x-=s*.0;float b=length(p/vec2(.055,.075)-vec2(0.,-.75)),k=length(p/vec2(.042,.05)-vec2(0.,1.35));return max(1.-smoothstep(.75,1.1,b),1.-smoothstep(.75,1.1,k));}
 float feet(vec2 p){float a=0.;for(int i=0;i<7;i++){float k=float(i),s=mod(k,2.)*2.-1.;a=max(a,foot(p,vec2(.46+k*.13+s*.05,.34+k*.27-s*.03),s));}return a;}
 float sandH(vec2 p){return fb(p*3.)*.5+.25*sin(p.y*17.+fb(p*2.5)*7.)*.35-feet(p)*1.5;}
 void main(){vec4 a=iv*vec4(v,1.,1.);vec3 d=normalize(a.xyz/a.w-eye);vec3 c;gl_FragDepth=.99999;if(d.y>-.0004){c=sky(d);}else{float k=(h-eye.y)/d.y;if(k<0.){c=vec3(.02,.12,.14);}else{vec3 p=eye+d*k;vec4 q=vp*vec4(p,1.);gl_FragDepth=clamp(q.z/q.w*.5+.5,0.,.99999);
   if(beach<.5)c=sea(p,d,k);else{float edge=-1.15+.28*sin(t*.55)+.10*sin(p.x*1.7+t*.3)+.06*sin(p.x*4.3-t*.5);float s=p.z-edge;
    if(s<0.){c=sea(p,d,k);c=mix(c,vec3(.55,.47,.36),exp(s*2.2)*.55);float fo=smoothstep(.35,.75,N(p.xz*vec2(9.,16.)+t*.4)+.55*exp(s*7.));fo*=exp(s*3.2);float l2=exp(-abs(s+.95+.12*sin(p.x*2.+t))*9.)*N(p.xz*vec2(5.,14.)-t*.5);c=mix(c,vec3(1.05,.93,.84),clamp(fo+l2*.9,0.,.95));}
    else{float e=.012;vec2 g=vec2(sandH(p.xz+vec2(e,0))-sandH(p.xz-vec2(e,0)),sandH(p.xz+vec2(0,e))-sandH(p.xz-vec2(0,e)))/e*.011;vec3 n=normalize(vec3(-g.x,1.,-g.y));float l=max(dot(n,normalize(vec3(.25,.5,-.85))),0.);float wet=exp(-max(s-.12,0.)*3.4);c=vec3(.72,.55,.38)*(.30+l*1.25)*(.90+.2*H(floor(p.xz*260.)));c*=1.-.35*feet(p.xz);
     c=mix(c,c*vec3(.42,.42,.46),wet*.85);float f=.03+.97*pow(1.-max(-d.y,0.),4.);c=mix(c,sky(reflect(d,vec3(0.,1.,0.))),wet*f*.8);
     float b=length((p.xz-vec2(.02,.05))/vec2(.46,.30));c*=1.-.5*(1.-smoothstep(.55,1.15,b));}}}}
  gl_FragColor=vec4(tone(c*mix(.42,.66,rise)),1.);}`}));world.frustumCulled=false;world.renderOrder=-9;sE.add(world);
function makeEnd(){gG=bottleOf(1);gG.scale.setScalar(K26);gG.visible=false;scene.add(gG);gG.updateMatrixWorld(true);
 shell=new THREE.Group();const q=bottleOf(1);q.position.y=-.07*2.23;q.scale.setScalar(2.23);shell.add(q);shell.rotation.set(.12,.35,1.42,'YXZ');shell.position.set(0,.225,0);sE.add(shell);
 const c=shell.cork=new THREE.Mesh(new THREE.CylinderGeometry(.034,.030,.12,28),new THREE.MeshStandardMaterial({map:TX.cork.map,roughness:.95}));c.position.set(-.22,.034,.46);c.rotation.set(1.52,0,.9);sE.add(c);sE.add(new THREE.HemisphereLight('#bcd0dd','#a07850',1.6));const l=new THREE.DirectionalLight('#ffb27a',2.4);l.position.set(1,1.4,-3);sE.add(l)}
function ending(dt){const E=S.end;E.t+=dt;S.tr=S.tp=0;if(E.t<1.2)return;
 if(E.u<STOP){const v=mix(.10,.62,ease(clamp(E.u/1.6,0,1)))*mix(1,.07,ease(clamp((E.u-STOP+.55)/.55,0,1)));E.u=Math.min(STOP,E.u+v*dt);const n=Math.floor(E.u+.4);if(n>E.n){E.n=n;if(n<=LOOPS){hit(300+n*70,.12,.4,'sine',2);puff(700+n*160,.3,.35)}if(n===LOOPS)chord()}}
 else if(!E.beach){E.hold+=dt;if(E.hold>2.4){E.beach=-1;tween(1.1,k=>S.flash=ease(k)).then(()=>{E.beach=1;E.t=2;tween(1.4,k=>S.flash=1-ease(k));later(finish,2600)})}}
 E.ex=E.beach>0?1.85:mix(expo,1.85,ease(clamp((E.u-LOOPS)/.5,0,1)));if(seaG&&AC)seaG.gain.setTargetAtTime(E.u>LOOPS-.3?.3:.09,AC.currentTime,1)}
function chord(){[196,293.7,392,493.9,587.3].forEach((f,i)=>{if(!AC)return;const t=AC.currentTime+.3+i*.35,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+1.6);g.gain.linearRampToValueAtTime(0,t+11);o.connect(g).connect(out);o.start(t);o.stop(t+11.2)})}
function drawEnd(){const E=S.end,a=w/h,wu=world.material.uniforms;cE.aspect=a;
 const sea=()=>{cE.updateMatrixWorld(true);wu.vp.value.multiplyMatrices(cE.projectionMatrix,cE.matrixWorldInverse);wu.iv.value.copy(wu.vp.value).invert();wu.eye.value.copy(cE.position);R.render(sE,cE)};
 if(E.beach>0){const z=2.35/Math.min(1,a*1.9)*.62+.9,k=ease(clamp((E.t-2)/9,0,1));cE.fov=50;cE.near=.05;cE.far=60;cE.position.set(.12,mix(.95,.8,k),z*mix(1.12,1,k));cE.updateProjectionMatrix();cE.lookAt(.06,.02,-.55);wu.beach.value=1;DAY.value=1;wu.h.value=0;wu.rise.value=1;shell.visible=shell.cork.visible=true;sea();return}
 const n=Math.min(LOOPS,Math.floor(E.u)),e=E.u-n,out=n>=LOOPS;let P0=V();for(let i=0;i<14;i++)P0.applyMatrix4(mB);const d=DMAX*K26**(out?e:e-1);
 const o=out?ease(clamp(e/.5,0,1)):0,dir=V(-.62,.36,-.74).normalize().lerp(V(-.62,.16,-.80).normalize(),o).normalize();cE.fov=mix(a<1?66:52,a<1?58:42,o);cE.near=d*.015;cE.far=d*60+20;cE.position.copy(P0).addScaledVector(dir,d);cE.up.set(0,1,0);const at=P0.clone();at.y+=d*mix(a<1?-.10:0,-.03,o);cE.lookAt(at);cE.updateProjectionMatrix();cE.updateMatrixWorld(true);
 if(out){wu.beach.value=0;wu.h.value=.45+Math.sin(T*1.1)*.05;wu.rise.value=ease(clamp(e/.45,0,1));DAY.value=wu.rise.value;shell.visible=shell.cork.visible=false;gG.visible=true;sea();R.clearDepth()}
 R.render(scene,cE);gG.visible=false}

/* ---------- which bottle this was: one number, counted across everyone who has got out ---------- */
const TGX=window.TG,rec=TGX?TGX.game('bottle',{title:'瓶の中の、この部屋',order:'low',auto:false,rank:s=>Math.max(1,Math.round(s)),unrank:s=>s,format:s=>`${Math.floor(s/60)}分${Math.floor(s%60)}秒`}):null;
const LIVE=location.hostname==='tgarashigames.com',COL='mg_bottleout',num=v=>v.toLocaleString('ja-JP');let before=null,mine=null;
async function lastOut(){const q=await TGX.backend.top(COL,1,false);return q.length?q[0].score:0}
const carve=v=>{number=v};let number=0;
if(LIVE&&TGX)lastOut().then(v=>{before=v;carve(v)}).catch(()=>{});
async function finish(){if(S.done)return;S.done=true;rec?.finish(S.secs);const s=S;if(LIVE&&TGX){try{const wait=new Promise((_,n)=>setTimeout(n,4000));mine=await Promise.race([(async()=>{const v=await lastOut()+1;await TGX.backend.add(COL,'脱出',v,false);return v})(),wait])}catch(e){mine=null}}if(s!==S)return;
 $('eh').textContent=mine?`${num(mine)}本目の瓶から、出ました`:'瓶から、出ました';$('et').textContent=`${Math.floor(S.secs/60)}分${Math.floor(S.secs%60)}秒`;$('ec').hidden=!mine;$('share').hidden=!rec;$('end').hidden=false}
$('share').onclick=()=>{let c=null;try{render();c=document.createElement('canvas');c.width=1200;c.height=675;const g=c.getContext('2d'),k=Math.max(1200/cv.width,675/cv.height),dh=cv.height*k;g.drawImage(cv,(1200-cv.width*k)/2,Math.min(0,Math.max(675-dh,-dh*.42)),cv.width*k,dh);const q=g.createLinearGradient(0,330,0,675);q.addColorStop(0,'rgba(10,8,12,0)');q.addColorStop(1,'rgba(10,8,12,.8)');g.fillStyle=q;g.fillRect(0,0,1200,675);g.fillStyle='#fff6e6';g.textAlign='center';g.font='700 62px "Shippori Mincho",serif';g.fillText($('eh').textContent,600,560);g.font='500 30px "Shippori Mincho",serif';g.fillText('瓶の中の、この部屋｜とうがらしGAMES',600,622)}catch(e){c=null}
 rec?.share(mine?`あなたは、${num(mine)}本目の瓶から出ました。`:'瓶の中から、出ました。',c&&{image:c})};

/* ---------- leaving and coming back ---------- */
const SAVE='bottle-room4';let saveT=0;function forget(){try{localStorage.removeItem(SAVE);localStorage.removeItem('bottle-room');localStorage.removeItem('bottle-room2');localStorage.removeItem('bottle-room3')}catch(e){}}
const calmNow=()=>!busy&&!S.melt&&(S.lit===1||!S.lit&&S.lamp1)&&(!S.pp||S.pp.y<=.012)&&(!!S.cab===S.cab>=1)&&(!S.lever||S.shut>=1)&&S.ul.trunk===+(S.lidO===1)&&(S.bt===0||S.bt===1)&&S.ul.desk===+(S.dr.desk===1)&&S.ul.bed===+(S.dr.bed===1)&&!S.fin&&!S.sunk&&!S.flip&&!S.over&&!itemA&&!corkBusy&&(S.lidO===0||S.lidO===1)&&S.jug!=='pour'&&(S.ins===0||S.ins===2&&S.door===1)&&(!S.key||S.key.lie>=1)&&S.lid===(S.cork?0:1);
function keep(dt){if((saveT+=dt)<1.5)return;saveT=0;if(playing&&calmNow())try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
let old=null;try{old=JSON.parse(localStorage.getItem(SAVE)||'null')}catch(e){}if(!(old&&old.trunk&&old.seen))old=null;

/* ---------- loop ---------- */
let lastT=0,acc=0,n=0;
function frame(t){if(!manual)requestAnimationFrame(frame);const dt=Math.min(.05,(t-lastT)/1000||.016);const raw=t-lastT;lastT=t;if(document.hidden)return;let d=dt;while(d>1e-4){const s=Math.min(d,1/60);d-=s;update(s,d<=1e-4)}keep(dt);
 /* draw only when something has moved; the candle alone is worth twelve pictures a second */
 const moving=S.end||anims.length||walkTo||S.flow>.01||S.drop!==null||S.level>.01||sayT>0&&!playing||fk>0&&fk<1||pk>0&&pk<1||hk>0&&hk<1||S.shake>.02,k=[S.roll,S.pitch,S.vw,S.x,S.z,S.yaw,S.look,S.lampR,S.lampP,S.trunk.z,S.shelf.x,S.chair.x,S.ball.x,adapt,gait,pz,w,innerWidth,innerHeight,ratio].map(v=>Math.round(v*900)).join()+(S.key?.y??'')+(S.key?.z??'')+(S.pp?.y??'')+Object.values(dialA).flat().map(v=>Math.round(v*50));
 since+=raw;if(!moving&&k===last_&&since<83)return;const full=since<40;last_=k;since=0;render();
 if(raw<200&&full){acc+=raw;if(++n===40){const a=acc/n;acc=n=0;if(a>21&&a<29||a>38){ratio=Math.max(Math.min(DPR,fit(4e5)),ratio*.85)}}}}
let since=0,last_='';
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
const begin=()=>{audio();playing=true;rec?.start();$('title').classList.add('off');$('bar').classList.add('on');$('pad').classList.add('on');if(!old)later(()=>S.lit||say('暗い。何かが光って揺れている。触れてみよう。',5),900)};
$('start').onclick=()=>{if(old){S=Object.assign(fresh(),old,{tr:0,tp:0,flash:0,shake:0,hTo:old.hTo||0});corkP=S.cork}begin()};$('fresh').onclick=()=>{old=null;forget();begin()};
async function boot(){HD=await track(unpack());makeSkeleton();measure();shadowCams();
 {const c=[];for(const k of['lamp','candle'])c.push(HD.sh[k].map(v=>V(...v)));U.shL.value=c[0];U.shC.value=c[1]}
 A=room(0);B=room(1);C2=room(2);bA=bottleOf(0);bB=bottleOf(1);const inv={value:new THREE.Matrix4()};
 const part=(g,o={})=>{const q=new THREE.Group();for(const m of HD.mesh)if(m.g===g){const x=new THREE.Mesh(m.geo,solid(m.m,inv,null,{two:true,...o}));x.frustumCulled=false;q.add(x)}return q};
 iPaper=new THREE.Mesh(sheet(.022,.030),solid('p_table',inv,null,{two:true}));items.add(iPaper);dialsAt();
 iKey=part('key');iKey.lump=new THREE.Mesh(lumpGeo,solid('wax',inv,null));iKey.add(iKey.lump);iBtn=new THREE.Mesh(btnGeo,solid('wood',inv,null));items.add(iBtn);iJug=part('jug');cork=new THREE.Mesh(new THREE.CylinderGeometry(.0150,.0136,.052,28).translate(0,.026,0),solid('cork',inv,null));{const c=cork.geometry;c.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(c.attributes.position.count*3).fill(255),3,true));const u=c.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*.25,u.getY(i)*.14)}cork.renderOrder=2;
 stream=new THREE.Mesh(new THREE.CylinderGeometry(.0045,.003,1,10,1,true).translate(0,-.5,0),fallMat());bead=new THREE.Mesh(new THREE.SphereGeometry(.004,10,8),new THREE.MeshBasicMaterial({color:'#9fc3c5'}));
 items.add(cork,iKey,iJug,stream,bead);scene.add(A.g,B.g,C2.g,bA,bB,items);makeEnd();
 await Promise.all(need);ready=true;$('start').disabled=false;$('start').textContent=old?'つづきから':'はじめる';$('fresh').hidden=!old;layout();
 window.__g={aim,CODE,look,get focus(){return focus},get walk(){return walkTo},route,get T(){return T},get S(){return S},set S(v){S=v},update,render,scr,scrA,cA,cD,cE,get rD(){return rD},get rA(){return rA},A,B,C2,R,V,step,U,THINGS,tap,hit:(x,y)=>meant(x,y)?.n,wq,finale,HD,body,sk,scene,set expo(v){expo=v},get P(){return{mB,btl,eyeP}}};
 if(manual){update(.016);render()}else requestAnimationFrame(frame)}
const fail=e=>{console.error(e);$('start').disabled=false;$('start').textContent='もう一度読み込む';$('start').onclick=()=>location.reload()};
let lost=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;location.reload()});
boot().catch(fail);
