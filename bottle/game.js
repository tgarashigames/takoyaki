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
const fresh=()=>({lit:0,lamp1:0,wall:0,vw:0,x:.05,z:.55,yaw:2.7,look:-.05,have:1,
 roll:0,pitch:0,vr:0,vp:0,tr:0,tp:0,trunk:{z:1.38,v:0},shelf:{x:0,v:0},chair:{x:.72,v:0},lampR:0,lampP:0,lvr:0,lvp:0,
 found:0,key:null,ins:0,door:0,glow:0,jug:'room',cork:1,lid:0,level:0,flow:0,wr:0,wp:0,wvr:0,wvp:0,
 pr:0,fin:0,shake:0,flash:0,done:false,end:null,secs:0,seen:{}});
let S=fresh(),playing=false,T=0;

/* ---------- sound: made here, except the music ---------- */
let AC=null,out,noise,sound=true,pourG,seaG;
function audio(){if(AC){AC.resume();return}try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 out=AC.createGain();out.gain.value=sound?.7:0;out.connect(AC.destination);
 noise=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const loop=(type,f,q)=>{const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(out);s.start();return g};
 seaG=loop('lowpass',320,.4);seaG.gain.value=.09;const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.11;lg.gain.value=.05;l.connect(lg).connect(seaG.gain);l.start();
 pourG=loop('bandpass',900,.5)}
/* the music, one file that goes round. The file has a little more than one round at both ends, so that whatever a decoder adds or drops there, the join is not heard.
   It sounds as you would hear it where you are: dull in the dark, duller still with the water over your head */
const ROUND_=[.4,116.571],bgm={raw:null,on:false};
async function fetchBgm(){try{bgm.raw=await(await fetch('./bgm.mp3')).arrayBuffer();startBgm()}catch(e){}}
async function startBgm(){if(!AC||!bgm.raw||bgm.on)return;bgm.on=true;try{/* kept at half the rate: nothing in it lies higher, and a phone has less to hold */const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,raw=bgm.raw;bgm.raw=null;let b;try{b=await new OC(2,1,24000).decodeAudioData(raw.slice(0))}catch(e){b=await AC.decodeAudioData(raw)}
 const s=bgm.s=AC.createBufferSource(),f=bgm.f=AC.createBiquadFilter(),g=bgm.g=AC.createGain();s.buffer=b;s.loop=true;s.loopStart=ROUND_[0];s.loopEnd=ROUND_[0]+ROUND_[1];f.type='lowpass';f.frequency.value=600;f.Q.value=.5;g.gain.value=0;s.connect(f).connect(g).connect(out);s.start(0,ROUND_[0])}catch(e){}}
function tuneBgm(lit,deep){if(!bgm.g)return;const t=AC.currentTime,k=clamp(lit,0,1),d=clamp(deep,0,1);bgm.g.gain.setTargetAtTime(mix(.36,.55,k)*mix(1,.85,d),t,1.2);bgm.f.frequency.setTargetAtTime(mix(1100,11000,k)*Math.pow(.075,d),t,.35)}
function hit(f,len,v,type='sine',end=.5){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*end,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05)}
function puff(f,len,v,q=1){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*2);s.stop(t+len)}
const later=(f,ms)=>tweens(ms/1000,()=>{}).then(f);
const sfx={thud:v=>{hit(78,.5,.7*v);puff(180,.3,.6*v);puff(2400,.05,.12*v)},ting:v=>{hit(2300,.9,.16*v,'sine',.98);hit(3480,.6,.08*v,'sine',.98)},boom:()=>{hit(52,1.4,1);puff(140,.7,1);hit(392,2.2,.14,'triangle',.97);hit(587,1.7,.07,'triangle',.98)},
 pop:()=>{hit(420,.09,.5,'sine',2.2);puff(900,.06,.3)},lid:()=>{puff(210,.6,.8);hit(64,.5,.6)},drip:v=>{hit(900,.12,.3*v,'sine',1.9)},plop:()=>{hit(240,.3,.5,'sine',1.7);puff(700,.5,.4)},click:()=>{puff(1900,.04,.3);hit(700,.05,.12)}};
/* one long breath in: low to high, louder and wider, and gone when it is let go */
function swell(len){if(!AC)return;const t=AC.currentTime,f=AC.createBiquadFilter(),g=AC.createGain();f.type='lowpass';f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(3400,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.30,t+len*.92);g.gain.linearRampToValueAtTime(0,t+len+1.6);f.connect(g).connect(out);/* C and G only: at home in the music */[65.4,98,130.8,196,261.6,392,523.3,784].forEach((h,i)=>{for(const d of[-3,3]){const o=AC.createOscillator(),v=AC.createGain(),s=t+i*len*.085;o.type=i<3?'triangle':'sawtooth';o.frequency.value=h;o.detune.value=d;v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(i<3?.16:.045,s+1.8);o.connect(v).connect(f);o.start(s);o.stop(t+len+1.7)}})}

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
 envL:{value:tex('env_lamp',{clamp:false,an:1})},envC:{value:tex('env_candle',{clamp:false,an:1})},shS:{value:null},shD:{value:null},shM:{value:[]},shL:{value:[]},shC:{value:[]},hole:{value:0},ex:{value:6},roof:{value:99},up:{value:1},pk:{value:0},fo:{value:0},pl:{value:new THREE.Vector4(0,1,0,-99)},glowk:{value:0}};
/* light to screen colour, done where each thing is drawn */
const TONE=`uniform float ex;vec3 fit_(vec3 x){vec3 p=x*(x+.0245786)-.000090537,q=x*(.983729*x+.4329510)+.238081;return p/q;}
 vec3 tone(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=clamp(O*fit_(I*(min(c,vec3(40.))*ex*vec3(.90,1.,1.20))),0.,1.);return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));}`;
/* water stands level: in a room that is upright a height over the floor (lv), in one that is going over a plane (pl) */
const waterOf=()=>({lv:{value:-9},pk:{value:0},fo:{value:0},pl:{value:new THREE.Vector4(0,1,0,-99)},v:0,th:0});
const SURF=`uniform float lv,t,up,pk,fo;uniform vec3 n;uniform vec4 pl;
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
const FRAG=`precision highp sampler2DShadow;uniform mat4 inv;uniform sampler2D map,nr;uniform vec3 tint,dif,emi;uniform float metal,rgh,bump,hole,real,alphaT,head;uniform vec3 bulb,flame;uniform float roof,dist;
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
 #ifndef LM
  if(vR.y>roof)discard;
 #endif
 #ifdef HEAD
  /* only in the last scene: whoever stands between the eye and the bottle melts away */if(dist>0.){float g=smoothstep(.46,.64,length((inv*vec4(cameraPosition,1.)).xyz-vR)/dist);if(vO.y>1.40){/* a head comes all at once, and only when you are well away from it */g=smoothstep(.62,.86,dist);if(!gl_FrontFacing)g-=.5;
   #ifdef CUT
   g=g*2.-1.;
   #endif
  }if(g<fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))))discard;}
  if(head>.5&&vO.y>1.40)discard;
 #endif
  vec4 tx=texture2D(map,vU);
 #ifdef CUT
  tx.a=(tx.a-alphaT)/max(fwidth(tx.a),1e-4)+.5;if(tx.a<=0.)discard;
 #endif
  vec3 al=tx.rgb*vC*tint;vec3 eye=(inv*vec4(cameraPosition,1.)).xyz,E=normalize(eye-vR),N=normalize(vN);if(!gl_FrontFacing)N=-N;
  float ro=rgh,wetk=0.;
 #ifdef NR
  vec3 q=texture2D(nr,vU).xyz;vec2 b=(q.xy*2.-1.)*bump;ro*=q.z;vec3 px=dFdx(vR),py=dFdy(vR);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 r1=cross(py,N),r2=cross(N,px);vec3 Tn=r1*ux.x+r2*uy.x,Bn=r1*ux.y+r2*uy.y;float dt=max(dot(Tn,Tn),dot(Bn,Bn));if(dt>0.){dt=inversesqrt(dt);N=normalize(N+Tn*dt*b.x+Bn*dt*b.y);}
 #endif
  float dep=lv>.0?(pk>.5?pl.w-dot(pl.xyz,vR)+wave(vR.xz):up*(surf(vR.xz)-vR.y)):-9.;float near=vR.y<3.?(1.-smoothstep(0.,.12,-dep)):0.;ro=mix(ro,ro*.35,near*(1.-metal));al*=1.-.4*near;ro=clamp(ro,.05,1.);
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
  #ifdef GOLD
  /* the key keeps its shape in any light: a soft light over your shoulder, a bright line along each edge, darker below */
  {vec3 sd=normalize(cross(vec3(0.,1.,0.),E)),L2=normalize(E*.7+vec3(0.,.9,0.)-sd*.7);float d2=dot(N,L2),s2=max(dot(N,normalize(L2+E)),0.),rim=pow(1.-nv,2.5);float w=lit+.12*can;
   col=col*.8+al*w*(.050*smoothstep(-.35,1.,d2)+.16*pow(s2,14.)+.55*pow(s2,90.)+.09*rim*smoothstep(-.4,.6,N.y+dot(N,sd)*-.4));}
  #endif
  col+=emi*lit+vec3(1.,.82,.6)*hole*.10*dc*max(N.y,0.)*exp(-dot(vR.xz,vR.xz)*3.);
  if(lv>0.&&vR.y<3.){if(dep>0.){float cs=caus(vR.xz*2.6+vR.y*1.3);col=col*exp(-vec3(1.25,.42,.44)*min(dep,1.6)*.8)+dc*vec3(.45,.85,.8)*cs*.13*(.10+lit)*exp(-dep*.5);}
   else col+=dc*vec3(.6,.8,.75)*caus(vR.xz*2.+vR.y*2.2)*.06*(.12+lit)*exp(dep*.8);}
 #ifdef CUT
  gl_FragColor=vec4(tone(col),clamp(tx.a,0.,1.));
 #else
  gl_FragColor=vec4(tone(col),1.);
 #endif
  /* and what is far behind it is lost in the dark */if(dist>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.027,.035,.051),smoothstep(1.35,2.3,length(eye-vR)/dist));
 }`;
const fill=(s,h)=>s.replace(/__(EL|EC|LL|LC|KL|KC)__/g,(_,k)=>h.k[k].toFixed(5));
const white=(()=>{const t=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t})();
const P={/* name: colour, metal, roughness, bump, tint */
 wood:[1,0,1,.8],gold:[1,1,.8,.35,[.95,.66,.27]],oak:[1,0,1,.9],paint:[1,0,1,.8],brass:[1,1,1,.5,[.88,.60,.28]],iron:[1,.8,1,1],leather:[1,0,1,.6],linen:[1,0,1,.7],wool:[1,0,1,1],cork:[1,0,1,.8],rope:[1,0,1,1],print:[2,0,.85],wax:[0,0,.4],black:[0,0,.5],glassy:[0,0,.08],
 skin:[3,0,.50],outfit:[4,0,.92,.9],shoes:[4,0,.6,.7],hair:[5,0,.62],brows:[5,0,.8],lashes:[5,0,.8],eyes:[5,0,.09]};
const TX={};for(const k in P){const p=P[k];if(p[0]&&k!=='gold'){TX[k]={map:tex(k+'_c',{srgb:true,clamp:p[0]>1&&p[0]!==4&&k!=='print'?false:false})};if(p[3])TX[k].nr=tex(k+'_n')}}
TX.gold=TX.brass;
const LMX={static:['lm_static_lamp','lm_static_candle'],mov:['lm_mov_lamp','lm_mov_candle']};for(const k in LMX)LMX[k]=LMX[k].map(n=>tex(n,{clamp:true,an:2}));
let HD=null;const glOf=w=>w?{lv:w.lv,pk:w.pk,fo:w.fo,pl:w.pl}:{};
function solid(name,inv,lm,o={}){const p=P[name],t=TX[name]||{},d={};if(lm)d.LM=1;if(t.nr)d.NR=1;d.NLMIN=p[0]===3?'-.35':'0.';if(p[0]===3){d.SKIN=1}if(p[0]===5)d.CUT=1;if(p[0]>=3)d.HEAD=1;if(name==='gold')d.GOLD=1;
 const u={...U,...glOf(o.w),inv,map:{value:t.map||white},tint:{value:new THREE.Color(...(p[4]||[1,1,1]))},emi:{value:o.emi||V()},metal:{value:p[1]},rgh:{value:p[2]},bump:{value:p[3]||0},real:{value:o.real??1},alphaT:{value:name==='hair'?.35:.4},head:o.head||{value:0},dist:o.dist||{value:0}};
 if(t.nr)u.nr={value:t.nr};if(lm){u.lmL={value:LMX[lm][0]};u.lmC={value:LMX[lm][1]}}
 const m=new THREE.ShaderMaterial({uniforms:u,defines:d,vertexShader:VERT,fragmentShader:fill(FRAG,HD),vertexColors:true,side:p[0]===5||name==='outfit'||o.two?THREE.DoubleSide:THREE.FrontSide});if(p[0]===5){m.alphaToCoverage=true}return m}

/* ---------- water ---------- */
const waterMat=(inv,side,w_)=>new THREE.ShaderMaterial({uniforms:{...U,...glOf(w_),inv,front:{value:side}},transparent:true,depthWrite:false,side:2,
 vertexShader:`${SURF}uniform mat4 inv;varying vec3 vR;varying float raw;varying vec2 vW;uniform float front;void main(){vec3 p=position;vW=p.xz;raw=surf(p.xz);if(pk>.5){raw=1.;if(front>1.5)p=position;else if(front>.5)p.y=uv.y*2.69;else{vec3 b=normalize(vec3(pl.z,0.,-pl.x)+vec3(0.,0.,1e-5)),a=cross(b,pl.xyz),c0=vec3(0.,1.35,0.);p=c0+pl.xyz*(pl.w-dot(pl.xyz,c0)+wave(position.xz)*1.5)+(a*position.x+b*position.z)*1.45;}}else if(front>.5)p.y=up>0.?(uv.y>.5?clamp(raw,0.,2.7):0.):(uv.y>.5?2.7:clamp(raw,0.,2.7));else p.y=clamp(raw,0.,2.7);vR=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`${SURF}${CAUS}${TONE}uniform mat4 inv;uniform vec3 bulb;uniform float front,flow;varying vec3 vR;varying float raw;varying vec2 vW;__ENV__void main(){if(raw<.004)discard;bool lean=pk>.5;vec3 up3=lean?pl.xyz:vec3(0.,1.,0.);if(lean&&(abs(vR.x)>1.799||abs(vR.z)>1.799||vR.y<0.||vR.y>2.70))discard;vec3 eye=(inv*vec4(cameraPosition,1.)).xyz,E=normalize(eye-vR);
  if(front>.5){float d=lean?pl.w-dot(pl.xyz,vR)+wave(vR.xz+vR.y)*1.5:up*(surf(vR.xz)-vR.y);if(lean&&d<0.)discard;float edge=(1.-smoothstep(.0,.05,d));vec3 c=mix(vec3(.03,.13,.12),vec3(.006,.04,.045),clamp(d/2.4,0.,1.))*(.10+lit*.45);c+=vec3(.4,.7,.62)*edge*.12*(.15+lit);gl_FragColor=vec4(tone(c),clamp(.20+d*.10,0.,.42)+edge*.25);return;}
  if(raw>2.696)discard;
  float e=.02;vec2 p=vW;vec3 N=normalize(vec3(-(wave(p+vec2(e,0.))-wave(p-vec2(e,0.)))/e*1.1,1.,-(wave(p+vec2(0.,e))-wave(p-vec2(0.,e)))/e*1.1));
  float r=length(p);N.xz+=normalize(p+1e-4)*sin(r*26.-t*11.)*.22*flow*exp(-r*1.8);N=normalize(N);float pull=0.;if(lean){/* drawn to the hole: long ripples that run toward it, and froth where it goes through */vec3 b=normalize(vec3(pl.z,0.,-pl.x)+vec3(0.,0.,1e-5)),a=cross(b,pl.xyz);vec3 hd=vR-vec3(0.,2.7,0.);float hr=length(hd);vec3 g=hd/max(hr,1e-3);pull=fo*exp(-hr*1.5);N=normalize(a*N.x+b*N.z+pl.xyz*N.y+g*sin(hr*15.+t*13.)*.30*pull);pull*=smoothstep(.35,.9,.5+.5*sin(hr*21.+t*15.+3.*sin(atan(g.z,g.x)*3.+t)));}bool und=dot(E,up3)<0.;vec3 M=und?-N:N;
  float f=.02+.98*pow(1.-max(dot(M,E),0.),5.);if(und)f=smoothstep(.75,.55,dot(M,E))*.9;vec3 Lr=normalize(bulb-vR);float sp=pow(max(dot(reflect(-E,N),Lr),0.),500.);
  vec3 rf=reflect(-E,M);{float k=dot(rf,up3);rf+=up3*((und?-abs(k):abs(k))-k);}vec3 c=mix(vec3(.010,.045,.042)*(.06+lit*.6),env(vR,rf,.03),f);c+=vec3(1.,.72,.42)*sp*14.*lit;
  float foam=(1.-smoothstep(.12,.42,r+.06*sin(atan(p.y,p.x)*7.+t*9.)))*flow+pull*.8;c+=vec3(.75,.88,.84)*foam*(.03+lit*.16);gl_FragColor=vec4(tone(c),clamp(.38+f*.6+foam*.5,0.,.97));}`.replace('__ENV__',fill(ENV,HD).replace('uniform float lit,can;','uniform float lit,can;')).replace('smoothstep(.75,.55,dot(M,E))','(1.-smoothstep(.55,.75,dot(M,E)))')});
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
const glassMat=(side,k,R0)=>new THREE.ShaderMaterial({side,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{...U,k:{value:k},inv:R0||{value:new THREE.Matrix4()}},
 vertexShader:'uniform mat4 inv;varying vec3 N,P,O;void main(){O=position;vec4 w=modelMatrix*vec4(position,1.);P=(inv*w).xyz;N=normalize(mat3(inv)*mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`uniform mat4 inv;uniform float k;varying vec3 N,P,O;${fill(ENV,HD)}${TONE}
 void main(){vec3 n=normalize(N),E=normalize((inv*vec4(cameraPosition,1.)).xyz-P);if(dot(n,E)<0.)n=-n;float d=max(dot(n,E),0.),f=.04+.96*pow(1.-d,5.);vec3 r=reflect(-E,n);
 vec3 c=env(P,r,.04)*f*1.3+env(P,r,.0)*.02;float rim=1.-smoothstep(.0,.40,d),rm=rim*rim;
 vec3 through=env(P,normalize(refract(-E,n,.72)+vec3(0.,.15,0.)),.45);c+=through*vec3(.45,.85,.76)*rm*.55;
 float base=1.-smoothstep(-.004,.010,O.y);c+=through*vec3(.4,.8,.7)*base*.5;float a=clamp(rm*.72+.02+base*.35,0.,.9);gl_FragColor=vec4(tone(c*k),a*k);}`});
const PROF=[[0,-.008],[.088,-.008],[.101,-.004],[.1055,.006],[.106,.02],[.106,.098],[.105,.106],[.098,.1125],[.080,.1165],[.045,.119],[.024,.1215],[.0178,.126],[.0165,.131],[.0165,.142],[.0200,.1435],[.0208,.148],[.019,.1515],[.0150,.1510],[.0140,.146],[.0140,.122]];
const lathe=(n,seg)=>new THREE.LatheGeometry(new THREE.CatmullRomCurve3(PROF.map(q=>V(q[0],q[1],0)),false,'centripetal').getPoints(n).map(q=>new THREE.Vector2(Math.max(0,q.x),q.y)),seg);
const glassGeo=lathe(110,96),glassMid=lathe(56,64),glassLow=lathe(22,24);

/* ---------- one copy of everything ---------- */
const ORDER=['static','pane','shelf','trunk','trunklid','chair','door','lamp','key','jug','me'];
const sk={bones:[],by:{},rest:{},skel:null},body=new THREE.Group();
function makeSkeleton(){const bs=HD.bones.map(([n,p,x,y,z,tx,ty,tz])=>{const b=new THREE.Bone();b.name=n;sk.by[n]=b;sk.rest[n]={h:V(x,y,z),t:V(tx,ty,tz)};return b});HD.bones.forEach(([n,p],i)=>{const h=sk.rest[n].h;if(p<0){bs[i].position.copy(h);body.add(bs[i])}else{bs[i].position.copy(h).sub(sk.rest[HD.bones[p][0]].h);bs[p].add(bs[i])}});
 sk.bones=bs;sk.skel=new THREE.Skeleton(bs,HD.bones.map(b=>new THREE.Matrix4().makeTranslation(-b[2],-b[3],-b[4])))}
const beamMat=new THREE.ShaderMaterial({uniforms:{t:U.t,k:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:2,vertexShader:'varying vec2 v;varying vec3 N,E;void main(){v=uv;vec4 w=modelMatrix*vec4(position,1.);N=normalize(mat3(modelMatrix)*normal);E=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'uniform float t,k;varying vec2 v;varying vec3 N,E;void main(){float f=pow(abs(dot(normalize(N),normalize(E))),1.6);float s=.8+.2*sin(v.x*50.+t*.4)*sin(v.x*23.-t*.3);gl_FragColor=vec4(vec3(1.,.86,.62)*(.10+.30*v.y*v.y)*f*s*k,1.);}'});
const star=paint(128,128,g=>{g.translate(64,64);for(const[a,l,w]of[[0,62,5],[Math.PI/2,62,5],[Math.PI/4,30,3],[-Math.PI/4,30,3]]){g.save();g.rotate(a);const q=g.createLinearGradient(-l,0,l,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,'rgba(255,255,255,1)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(-l,0);g.lineTo(0,-w/2);g.lineTo(l,0);g.lineTo(0,w/2);g.fill();g.restore()}});
function room(kind){/* 0 the room you are in, 1 the one in the bottle, 2 the one in the bottle in the bottle */
 const inv={value:new THREE.Matrix4()},r={g:new THREE.Group(),inv,kind,head:{value:0},dist:{value:0},w:waterOf(),o:{},solid:[],near:[[],[],[],[]]};const M={},mat=(m,lm,o={})=>{const k=m+(lm||'')+(o.k||'');return M[k]||(M[k]=solid(m,inv,lm,{...o,w:r.w,head:r.head,dist:r.dist,mini:kind>0}))};
 for(const n of ORDER){const g=r.o[n]=new THREE.Group();r.g.add(g)}
 for(const m of HD.mesh){const g=r.o[m.g];if(!g)continue;let mt,ob;if(m.g==='me'){ob=new THREE.SkinnedMesh(m.geo,mat(m.m,null));ob.bindMode='detached';ob.bind(sk.skel,new THREE.Matrix4());ob.frustumCulled=false;ob.isMe=1}
  else{const lm=m.g==='static'?'static':m.g==='pane'||m.g==='key'?null:'mov';if(m.g==='pane')mt=paneMat(inv);else if(m.g==='lamp')mt=mat(m.m,lm,{k:'L',real:0,emi:V()});else mt=mat(m.m,lm);if(m.g==='static'||m.g==='pane'){const f=byWall(m.geo),l=byWall(m.lod);f.forEach((q,i)=>{if(!q)return;const o=new THREE.Mesh(q,mt);o.userData={n:m.g,full:q,lod:l[i]||q};if(kind)o.geometry=o.userData.lod;g.add(o);r.solid.push(o);if(i<4)r.near[i].push(o)});continue}
   ob=new THREE.Mesh(m.geo,mt);if(m.g==='trunklid'||m.g==='jug'||m.g==='lamp'||m.g==='door')mt.side=THREE.DoubleSide;g.position.set(...m.at)}
  ob.userData.n=m.g;ob.userData.full=m.geo;ob.userData.lod=m.lod;if(kind)ob.geometry=m.lod;g.add(ob);r.solid.push(ob)}
 r.home={};for(const n of ORDER)r.home[n]=r.o[n].position.clone();
 /* bulb, flame */
 const bulb=r.bulb=new THREE.Mesh(new THREE.SphereGeometry(.030,18,14),new THREE.MeshBasicMaterial({color:'#000'}));bulb.position.set(0,-.545,0);r.o.lamp.add(bulb);r.halo=halo('#ffb668',.75);r.halo.position.copy(bulb.position);r.o.lamp.add(r.halo);r.pull=halo('#ffd59a',.12);r.pull.position.set(.117,-.79,0);r.o.lamp.add(r.pull);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(.026,.046).translate(0,.019,0),flameMat);fl.position.set(FLAME.x,.952,FLAME.z);fl.renderOrder=8;fl.frustumCulled=false;r.g.add(fl);r.fh=halo('#ff9a48',.34);r.fh.position.copy(FLAME);r.g.add(r.fh);
 /* water */
 const ws=new THREE.PlaneGeometry(2*W-.004,2*W-.004,36,36).rotateX(-Math.PI/2);r.ws=new THREE.Mesh(ws,waterMat(inv,0,r.w));r.ws.renderOrder=4;r.wet=[r.ws];
 for(let i=0;i<4;i++){const q=new THREE.PlaneGeometry(2*W-.004,1,30,1).translate(0,0,W-.002).rotateY(i*Math.PI/2);const m=new THREE.Mesh(q,waterMat(inv,1,r.w));m.renderOrder=7;m.material.side=THREE.FrontSide;r.wet.push(m)}
 r.lids=[2.692,.03].map((y,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2*W-.004,2*W-.004).rotateX(i?Math.PI/2:-Math.PI/2).translate(0,y,0),waterMat(inv,2,r.w));m.renderOrder=7;m.material.side=THREE.FrontSide;r.wet.push(m);return m});
 for(const o of r.wet){o.frustumCulled=false;r.g.add(o)}
 r.fall=new THREE.Group();r.fall.position.y=MOUTH;r.fallM=new THREE.Mesh(new THREE.CylinderGeometry(.13,.2,1,24,1,true).translate(0,-.5,0),fallMat());r.fallM.renderOrder=5;r.fallM.frustumCulled=false;r.fall.add(r.fallM);r.g.add(r.fall);r.spray=new THREE.Points(sprayGeo,sprayMat(kind?SC:1));r.spray.renderOrder=6;r.g.add(r.spray);
 /* past the door, and up the hole: curved glass, then the outside */
 {const m=paneMat(inv),a=new THREE.Mesh(new THREE.CylinderGeometry(2.72,2.72,2.1,24,1,true,Math.PI-.18,.36),m);a.position.set(0,1.0,0);r.beyond=a;r.g.add(a);r.near[0].push(a)}
 props(r,(m,o)=>mat(m,null,o));
 r.glint=halo('#ffc66a',1.0);r.glint.material.depthTest=false;r.glint.position.set(-.62,.10,1.36);r.star=halo('#fff1cf',.5);r.star.material.map=star;r.star.material.depthTest=false;r.star.position.copy(r.glint.position);r.g.add(r.glint,r.star);
 /* the hole in the ceiling: stopped by the cork, or letting the daylight of your own cabin in */
 r.plug=new THREE.Mesh(dress(new THREE.CylinderGeometry(.325,.325,.10,28),[.55,.42,.30]),mat('cork',null));r.plug.position.y=2.715;r.g.add(r.plug);
 r.beam=new THREE.Mesh(new THREE.CylinderGeometry(.31,.52,2.69,40,1,true).translate(0,1.345,0),beamMat);r.beam.renderOrder=8;r.g.add(r.beam);r.pool=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.9).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:glow,color:'#ffdca8',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));r.pool.position.y=.036;r.pool.renderOrder=2;r.g.add(r.pool);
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
function reach(s,to,fd,pd,c,th,out=.55){const A=arm[s],sh=A.sh.clone();sh.y-=S.duck||0;const d=to.clone().sub(sh);let L=d.length();const mx=(A.la+A.lb)*.995;const bs=sk.by['upperarm01.'+s];bs.userData.p??=bs.position.clone();bs.position.copy(bs.userData.p);if(L>mx){/* the shoulder comes along a little */const ex=Math.min(.075,L-mx),u=d.clone().multiplyScalar(ex/L);bs.position.add(u);d.sub(u);L=d.length();if(L>mx){d.multiplyScalar(mx/L);L=mx}}const dir=d.clone().normalize(),x=(A.la*A.la-A.lb*A.lb+L*L)/(2*L),h=Math.sqrt(Math.max(0,A.la*A.la-x*x));
 const hint=V(A.sg*out,-1,-.35);hint.addScaledVector(dir,-hint.dot(dir)).normalize();const el=dir.clone().multiplyScalar(x).addScaledVector(hint,h),a1=el.clone(),b1=d.clone().sub(el),n1=V().crossVectors(a1,b1).normalize();
 const by=n=>sk.by[n+'.'+s];q1.copy(turn(A.a,A.n,a1,n1));q2.copy(turn(A.b,A.n,b1,n1));q3.copy(turn(A.f,A.p,fd,pd));
 by('upperarm01').quaternion.copy(q1);q0.copy(q1).invert().multiply(q2);by('lowerarm01').quaternion.copy(q0);
 /* share the twist of the hand along the forearm, as skin and bone do */
 const rel=q2.clone().invert().multiply(q3),ax=A.b.clone().normalize(),pr=ax.clone().multiplyScalar(rel.x*ax.x+rel.y*ax.y+rel.z*ax.z),tw=new THREE.Quaternion(pr.x,pr.y,pr.z,rel.w).normalize(),half=new THREE.Quaternion().slerp(tw,.55);by('lowerarm02').quaternion.copy(half);by('wrist').quaternion.copy(half.clone().invert().multiply(rel));
 for(let i=2;i<=5;i++){const q=c.length?c[i-2]:c*(1+(i-2)*.05);for(let k=1;k<=3;k++)by(`finger${i}-${k}`).quaternion.setFromAxisAngle(A.curl,q*(k===1?.75:1.05))}
 /* the thumb: resting along a thing (one number), or set joint by joint (nine) */
 const T1=V().crossVectors(A.f,A.p).multiplyScalar(-1),t0=th.length?.55:th;by('finger1-1').quaternion.setFromAxisAngle(A.f,A.sg*-t0*.9);by('finger1-2').quaternion.setFromAxisAngle(T1.clone().add(A.p).normalize(),-t0*.2);by('finger1-3').quaternion.setFromAxisAngle(A.curl,t0*.3);
 if(th.length)for(let k=0;k<3;k++){const v=V().addScaledVector(A.f,th[k*3]).addScaledVector(A.p,th[k*3+1]).addScaledVector(A.curl,th[k*3+2]),l=v.length();by('finger1-'+(k+1)).quaternion.slerp(q0.setFromAxisAngle(l?v.multiplyScalar(1/l):A.f,l),kT)}}
let kT=1;
/* ---------- the right hand: what it holds, and where. RH.x, RH.y is the held point, seen from the mouth of the bottle ---------- */
const TH=[.37,.19,-.02,-.15,.46,-.11,-.4,.5,.19];
const HANDS={key:{f:[.52,-.42,.74],p:[.25,-.85,-.45],c:[.62,.70,.95,1.1],t:TH,w:[1,0,0]},
 cork:{f:[.52,-.42,.74],p:[.25,-.85,-.45],c:[.50,.95,1.45,1.55],t:[.38,-.08,.17,-.22,.61,-.28,-.44,.67,-.06],w:[1,0,0]},
 jug:{f:[.42,.05,.9],p:[.75,-.25,-.4],c:[1.15,1.2,1.25,1.3],t:[.3,.3,.1,-.2,.6,-.1,-.3,.6,.1],w:[0,1,0]},
 palm:{f:[.62,-.10,.78],p:[-.10,1,.10],c:[.24,.26,.30,.36],t:[.55,.10,.10,0,.1,0,0,0,0],w:[0,0,1]}};
const RH={x:.1,y:0,k:0,want:0,mode:'key',tuck:0,tip:0,over:null,ok:0,at:V(),f:V(0,-1,0),p:V(0,0,-1),c:[1,1,1,1],t:[...TH],w:[1,0,0],q:new THREE.Quaternion()};
function gripTo(dt){const g=HANDS[RH.mode],e=RH.k<.01?1:1-Math.exp(-dt*11),l=(a,b)=>b.forEach((v,i)=>a[i]+=(v-a[i])*e);RH.f.lerp(V(...g.f),e);RH.p.lerp(V(...g.p),e);l(RH.c,g.c);l(RH.t,g.t);l(RH.w,g.w);RH.k+=clamp(RH.want-RH.k,-1.9*dt,1.9*dt)}
const endOf=n=>{const b=sk.by[n+'.R'],r=sk.rest[n+'.R'];return b.localToWorld(r.t.clone().sub(r.h))};
/* the point of the hand that does the holding: between finger and thumb, inside the fist, or the end of the finger */
function holdPt(){const o=V(),a=endOf('finger2-3');if(RH.w[0]>.001)o.addScaledVector(a.clone().add(endOf('finger1-3')).multiplyScalar(.5),RH.w[0]);if(RH.w[1]>.001)o.addScaledVector(V().setFromMatrixPosition(sk.by['finger3-1.R'].matrixWorld).lerp(endOf('finger3-3'),.5),RH.w[1]);if(RH.w[2]>.001){/* the hollow of the open hand */const p=n=>V().setFromMatrixPosition(sk.by[n+'.R'].matrixWorld),q=new THREE.Quaternion().setFromRotationMatrix(sk.by['wrist.R'].matrixWorld);o.addScaledVector(p('wrist').lerp(p('finger3-1'),.78).addScaledVector(arm.R.p.clone().applyQuaternion(q),.016),RH.w[2])}return o.multiplyScalar(1/(RH.w[0]+RH.w[1]+RH.w[2]))}
let stride=0,gait=0;
function legs(dt,speed){stride+=speed*dt*4.4;gait+=((speed>.05?1:0)-gait)*(1-Math.exp(-dt*9));const fl=S.float||0,duck=S.duck||0;const kn=duck>0?Math.acos(clamp(1-duck/.40,-1,1)):0;
 for(const[s,o]of[['L',0],['R',Math.PI]]){const a=stride+o,sw=Math.sin(a)*.42*gait,kb=(Math.max(0,Math.cos(a))*.75+.06)*gait,fk=fl*(.25*Math.sin(T*2.2+o)),fn=fl*(.55+.3*Math.sin(T*2.2+o+1));
  sk.by['upperleg01.'+s].quaternion.setFromAxisAngle(V(1,0,0),-sw-kn*.95-fk);sk.by['lowerleg01.'+s].quaternion.setFromAxisAngle(V(1,0,0),kb+kn*1.9+fn);sk.by['foot.'+s].quaternion.setFromAxisAngle(V(1,0,0),(sw-kb)*.5-kn*.95+fl*.5)}
 return Math.abs(Math.sin(stride))*.022*gait}

/* ---------- where you, your eyes and the bottle are ---------- */
const cA=new THREE.PerspectiveCamera(70,1,.03,60),cD=new THREE.PerspectiveCamera(30,1,1,40),scene=new THREE.Scene();scene.matrixWorldAutoUpdate=false;
const EYE=V(0,1.545,.115);const eyeP=V(),fw=V(),rt=V(),yawQ=new THREE.Quaternion(),btl=new THREE.Matrix4(),tiltQ=new THREE.Quaternion(),btP=V(),btQ=new THREE.Quaternion();
let A,B,C2,bA,bB,cork,iKey,iJug,stream,twine,big;
const bodyToRoom=p=>p.clone().applyQuaternion(body.quaternion).add(body.position),roomToBody=p=>p.clone().sub(body.position).applyQuaternion(body.quaternion.clone().invert());
/* how far the arms are let down, to hold the bottle under the water of the cabin */let armDn=0;
const tiltK=()=>ease(clamp(S.pr/1.6,0,1));
function posture(dt,speed){const bob=legs(dt,speed),duck=S.duck||0;gripTo(dt);
 body.position.set(S.x,S.lift||0,S.z);body.quaternion.setFromAxisAngle(V(0,1,0),S.yaw+Math.PI);
 sk.by.root.position.y=sk.rest.root.h.y-duck-bob*.6;
 const lk=S.look;sk.by.head.quaternion.setFromAxisAngle(V(1,0,0),-lk*.55+.18);sk.by.neck01.quaternion.setFromAxisAngle(V(1,0,0),-lk*.3+.12);
 eyeP.copy(EYE);eyeP.y-=duck+bob;eyeP.copy(bodyToRoom(eyeP));
 btP.copy(bodyToRoom(V(.035*tiltK(),EYE.y-.240-duck-bob-armDn+.060*tiltK(),mix(.425,.37,clamp(armDn*4,0,1)))));btQ.copy(body.quaternion).multiply(q0.setFromAxisAngle(V(0,1,0),Math.PI));
 tiltQ.setFromEuler(new THREE.Euler(S.pitch,0,-S.roll,'XYZ'));const th=q3.setFromAxisAngle(V(0,1,0),S.vw*Math.PI/2).clone(),rl=k=>new THREE.Quaternion().setFromAxisAngle(V(0,0,1),-S.pr*k),q=btQ.clone().multiply(rl(1)).multiply(th).multiply(tiltQ),/* it rolls in the left hand, which itself turns only a little */qh=btQ.clone().multiply(rl(.20)).multiply(th).multiply(tiltQ).multiply(th.clone().invert());
 /* turn it about its middle, not its foot */
 const mid=V(0,.055,0),base=btP.clone().add(mid).sub(mid.clone().applyQuaternion(q));btl.compose(base,q,V(1,1,1));const baseH=btP.clone().add(mid).sub(mid.clone().applyQuaternion(qh));
 for(const s of['L','R']){const sg=arm[s].sg,r=.106,lp=(x,y,z)=>roomToBody(V(-x,y,-z).applyQuaternion(qh).add(baseH));/* bottle frame faces the other way round */
  const to=lp(sg*(r+.030),.020,-.075),a=lp(sg*(r+.012),.030,.04),up=lp(0,.03,0),fd=a.sub(to).normalize(),pd=up.sub(to);pd.addScaledVector(fd,-pd.dot(fd)).normalize();
  if(s==='L'||RH.k<=.001){reach(s,to,fd,pd,.40,.55);continue}
  /* the right hand leaves the bottle to carry something: turn it, see where its fingers end up, then move it so that they are where they should be */
  const k=ease(RH.k),rl=q0.setFromAxisAngle(V(0,0,1),-RH.tip*.75).clone(),f2=RH.f.clone().applyQuaternion(rl),p2=RH.p.clone().applyQuaternion(rl),R_=arm.R,qa=turn(R_.f,R_.p,fd,pd);p2.addScaledVector(f2.normalize(),-p2.dot(f2)).normalize();qa.slerp(turn(R_.f,R_.p,f2,p2),k);const f=R_.f.clone().applyQuaternion(qa),n=R_.p.clone().applyQuaternion(qa);
  const c=RH.c.map((v,i)=>mix(.40*(1+i*.05),v,k));kT=k;reach(s,to,f,n,c,RH.t,.7);body.updateMatrixWorld(true);
  const P=off(neck0(),RH.x,RH.y);if(RH.over)P.lerp(RH.over,RH.ok);to.lerp(roomToBody(P).sub(roomToBody(holdPt())).add(to),k);reach(s,to,f,n,c,RH.t,.7);kT=1}
 body.updateMatrixWorld(true);RH.at.copy(holdPt());sk.by['wrist.R'].getWorldQuaternion(RH.q);sk.skel.update()}

/* put one copy into the pose the state describes */
const surfAt=(x,z)=>U.lv.value-(U.n.value.x*x+U.n.value.z*z)/U.n.value.y;
function float(o,x,z,draft,bob,w_,tall=.4){if(w_&&w_.pk.value>.5){/* the room goes over: things stay with the water, and lie in the low corner when it has gone */
  const p4=w_.pl.value,n=V(p4.x,p4.y,p4.z),c=Math.max(p4.w,-5),q=o.quaternion,b=sstep(0,.12,w_.th);q.setFromEuler(new THREE.Euler(Math.cos(T*1.1+bob)*.04,0,Math.sin(T*1.3+bob)*.05)).premultiply(q2.setFromUnitVectors(V(0,1,0),n).slerp(q3.identity(),.18));const C=V(x,tall/2,z);C.addScaledVector(n,c-n.dot(C)-draft+tall/2+Math.sin(T*1.7+bob)*.02);C.set(clamp(C.x,-1.36,1.36),clamp(C.y,mix(tall/2,.44,b),2.28),clamp(C.z,-1.36,1.36));o.position.copy(C.sub(V(0,tall/2,0).applyQuaternion(q)));return true}
 const s=surfAt(x,z)-draft+Math.sin(T*1.7+bob)*.02,f=s>0;o.position.y=Math.max(0,s);o.rotation.z=f?Math.sin(T*1.3+bob)*.05-U.n.value.x*.8:0;o.rotation.x=f?Math.cos(T*1.1+bob)*.04+U.n.value.z*.8:0;return f}
function pose(r){const o=r.o,L=S.lit,w_=r.w,lean=w_.pk.value>.5;for(const m of r.lids)m.visible=lean;
 o.shelf.position.x=S.shelf.x;
 {const f=lean?1:S.float||0;/* afloat, things drift to the back and leave the middle free */if(lean)float(o.trunk,-1.04,-1.15,.17,0,w_);else{float(o.trunk,-.62,S.trunk.z,.17,0);o.trunk.position.x=-.62-.42*f;o.trunk.position.z=mix(S.trunk.z,-1.15,f)}}
 {const t=o.trunk;o.trunklid.position.copy(V(0,.385,.22).applyEuler(t.rotation).add(t.position));o.trunklid.rotation.set(t.rotation.x,t.rotation.y,t.rotation.z)}
 if(lean)float(o.chair,S.chair.x+.35,r.home.chair.z-.9,.40,2,w_,.8);else{float(o.chair,S.chair.x,.40,.40,2);o.chair.position.x=S.chair.x+.35*(S.float||0);o.chair.position.z=r.home.chair.z-.9*(S.float||0)}
 o.lamp.rotation.set(S.lampP,0,S.lampR);if(lean){const p=w_.pl.value;q2.setFromUnitVectors(V(0,1,0),V(p.x,p.y,p.z));const a=2*Math.acos(clamp(q2.w,-1,1));q3.identity().slerp(q2,Math.min(1,1.2/Math.max(a,.01)));o.lamp.quaternion.premultiply(q3)}r.bulb.material.color.setRGB(14*L,9.5*L,5*L);r.halo.material.opacity=.42*L;r.pull.material.opacity=(1-Math.min(1,L))*(.5+.35*Math.sin(T*3));r.fh.material.opacity=.30*U.can.value;
 r.shutDoor=!(S.door>0);
 const k=S.key;o.key.visible=!!k;if(k){o.key.scale.setScalar(K26);o.key.rotation.set(Math.PI/2*k.lie,0,0);o.key.position.set(0,k.y,k.z);if(S.ins>0){const e=ease(clamp(S.ins*1.6,0,1));o.key.position.set(0,mix(k.y,.235,e),mix(k.z,-1.22,e));o.key.rotation.set(Math.PI/2,0,0);if(S.ins>1){o.key.rotation.set(Math.PI/2,ease(S.ins-1)*1.57,0)}
   if(S.door>0){const a=-ease(S.door)*1.75,h=V(-.41,0,-W),p=o.key.position.sub(h).applyAxisAngle(V(0,1,0),a).add(h);o.key.position.copy(p);o.key.quaternion.premultiply(q0.setFromAxisAngle(V(0,1,0),a))}}}
 o.door.rotation.y=-ease(S.door)*1.75;
 {/* the small key twinkles as soon as the trunk is off it */const on=!S.found&&S.trunk.z<1.05,k=(T%1.7)/1.7,tw=Math.max(0,1-Math.abs(k-.25)*5);r.glint.visible=r.star.visible=on;r.glint.material.opacity=.55+.3*Math.sin(T*4);r.star.material.opacity=tw;r.star.material.rotation=k*.5;r.star.scale.setScalar(.3+.9*tw)}
 {const o=S.lid;r.plug.visible=o<.02;r.beam.visible=r.pool.visible=o>.01;beamMat.uniforms.k.value=o*(.35+.65*S.lit)*(S.end?0:1)*(1-.7*(S.float||0));const lv=Math.max(0,U.lv.value);r.pool.position.y=Math.max(.036,lv+.01);r.pool.material.opacity=.30*beamMat.uniforms.k.value}
 const wet=w_.lv.value>0;for(const w of r.wet)w.visible=wet&&(lean||!r.lids.includes(w));const fl=S.flow;r.fall.visible=r.spray.visible=fl>.02;
 if(fl>.02){q1.setFromUnitVectors(V(0,1,0),U.n.value);r.fall.quaternion.copy(q1);const bot=Math.max(0,U.lv.value);r.fall.position.y=r.kind?MOUTH:H;r.fallM.scale.set(.35+fl*.75,(r.kind?MOUTH:H)-bot,.35+fl*.75);const t=V(0,-(MOUTH-bot),0).applyQuaternion(q1);r.spray.position.set(t.x,bot,t.z)}
 poseProps(r);}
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
 shCam.forEach((c,i)=>{t.viewport.set((i%3)*TILE,(i/3|0)*TILE,TILE,TILE);t.scissor.copy(t.viewport);R.setRenderTarget(t);shF.setFromProjectionMatrix(m4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));const near=want('me')&&!focus&&!S.fin&&shF.intersectsSphere(new THREE.Sphere(mid,1.0));for(const o of mine)o.visible=near;R.render(scene,c)});coarse(A,false);t.scissorTest=false;scene.overrideMaterial=null;bA.visible=bv[0];B.g.visible=bv[1];items.visible=bv[2];for(const[o,v]of vis)o.visible=v}
const items=new THREE.Group();
/* leave out the walls you look through; props that hang on them go too */
const cutWalls=(r,cut)=>{r.near.forEach((L,i)=>{for(const o of L)o.visible=!cut.includes(i)});if(r.shutDoor)for(const o of r.near[0])if(o===r.beyond)o.visible=false;const n=cut.includes(0);r.o.shelf.visible=r.o.door.visible=!n;if(n)r.o.jug.visible=r.p.jglint.visible=r.p.jstar.visible=false};
const coarse=(r,v)=>{for(const o of r.solid)o.geometry=v?o.userData.lod:o.userData.full};

/* ---------- small things added to the cabin ---------- */
/* shapes made here carry a colour and a picture scale like the ones from the file */
const dress=(g,c=[1,1,1],s=0)=>{const n=g.attributes.position.count,a=new Uint8Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)a[i*3+k]=c[k]*255;g.setAttribute('color',new THREE.BufferAttribute(a,3,true));if(s){const p=g.attributes.position,m=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<n;i++){const x=Math.abs(m.getX(i)),y=Math.abs(m.getY(i)),z=Math.abs(m.getZ(i));if(z>=x&&z>=y)u.setXY(i,p.getY(i)/s+.3,p.getX(i)/s);else if(y>=x)u.setXY(i,p.getZ(i)/s+.6,p.getX(i)/s);else u.setXY(i,p.getZ(i)/s+.1,p.getY(i)/s)}}return g};
const bx=(w,h,d,x,y,z,c,s=1.1)=>{const g=dress(new THREE.BoxGeometry(w,h,d),c,s);return g.translate(x,y,z)},cy=(r,l,x,y,z,ax,c=[1,1,1],n=28)=>{const g=dress(new THREE.CylinderGeometry(r,r,l,n),c);if(ax==='x')g.rotateZ(Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);return g.translate(x,y,z)};
const MA=[.38,.20,.125],DK=[.40,.27,.20];
const merge=L=>{const g=new THREE.BufferGeometry();let n=0,k=0;for(const q of L){n+=q.attributes.position.count;k+=q.index.count}const o={position:new Float32Array(n*3),normal:new Float32Array(n*3),uv:new Float32Array(n*2),color:new Uint8Array(n*3)},ix=new Uint16Array(k);let v=0,i=0;for(const q of L){for(const a in o)o[a].set(q.attributes[a].array,v*q.attributes[a].itemSize);for(const j of q.index.array)ix[i++]=j+v;v+=q.attributes.position.count}for(const a in o)g.setAttribute(a,new THREE.BufferAttribute(o[a],a==='uv'?2:3,a==='color'));g.setIndex(new THREE.BufferAttribute(ix,1));g.computeBoundingSphere();return g};
const SHAPE={};{ const drawer=(w,h,d,knob)=>({wood:merge([bx(w,h,.03,0,0,0,MA),bx(w-.05,h-.05,.008,0,0,.017,[.68,.40,.27]),bx(.012,h-.03,d,-w/2+.02,0,-d/2,DK),bx(.012,h-.03,d,w/2-.02,0,-d/2,DK),bx(w-.03,.01,d,0,-h/2+.02,-d/2,DK),bx(w-.03,h-.03,.012,0,0,-d,DK)]),brass:merge(knob.map(x=>cy(.013,.026,x,0,.03,'z')))});
 Object.assign(SHAPE,{desk:drawer(.37,.185,.36,[0]),bed:drawer(.655,.255,.42,[-.25,.25])})}
/* the key. up close it is as tall as a man, so it has real edges: turned rings, a bow with knobs, a bit with filed corners */
const flat=g=>{if(!g.index){const n=g.attributes.position.count;g.setIndex([...Array(n).keys()])}return g};
const shade=(g,f)=>{const p=g.attributes.position,c=g.attributes.color;for(let i=0;i<p.count;i++){const k=f(p.getX(i),p.getY(i),p.getZ(i));c.setXYZ(i,k,k,k)}return g};
function keyShape(n){const L=[],put=(g,x=0,y=0,z=0)=>{L.push(dress(flat(g),[1,1,1]).translate(x,y,z));return g};
 const P=[[0,-.0345],[.0022,-.0340],[.0030,-.0328],[.0036,-.0322],[.0036,-.0110],[.0031,-.0106],[.0031,-.0098],[.0036,-.0094],[.0036,.0030],[.0032,.0034],[.0060,.0046],[.0066,.0058],[.0060,.0070],[.0040,.0078],[.0036,.0092],[.0040,.0106],[.0068,.0116],[.0076,.0130],[.0068,.0144],[.0042,.0152],[.0040,.0190]].map(q=>new THREE.Vector2(...q));
 shade(put(new THREE.LatheGeometry(P,n)),(x,y)=>{const r=Math.hypot(x,0);return y>-.0112&&y<-.0092||y>.0028&&y<.0042||y>.0076&&y<.0108?.45:1});
 put(new THREE.TorusGeometry(.0118,.0034,Math.max(6,n/2),n*2),0,.0318,0);
 put(new THREE.TorusGeometry(.0052,.0017,Math.max(5,n/3),n),0,.0318,0);for(const a of[0,1,2,3]){const t=a*Math.PI/2+Math.PI/4,q=new THREE.CylinderGeometry(.0013,.0019,.0056,Math.max(5,n/3)).rotateZ(t-Math.PI/2);put(q,Math.cos(t)*.0082,.0318+Math.sin(t)*.0082,0)}
 for(const a of[0,Math.PI/2,Math.PI]){put(new THREE.SphereGeometry(.0040,n,n/2),Math.cos(a)*.0158*(a===Math.PI/2?1:.98),.0318+Math.sin(a)*.0150,0)}
 const s=new THREE.Shape();[[.0020,-.0312],[.0076,-.0312],[.0076,-.0284],[.0104,-.0284],[.0104,-.0312],[.0152,-.0312],[.0152,-.0262],[.0122,-.0262],[.0122,-.0232],[.0152,-.0232],[.0152,-.0166],[.0100,-.0166],[.0100,-.0186],[.0068,-.0186],[.0068,-.0166],[.0020,-.0166]].forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));
 shade(put(new THREE.ExtrudeGeometry(s,{depth:.0040,bevelThickness:.0007,bevelSize:.0006,bevelSegments:n>14?2:1,curveSegments:1}),0,0,-.0020),(x,y)=>x<.0045?.55:x>.0068&&x<.0100&&y>-.0186||y<-.0232&&y>-.0262&&x>.0122?.6:1);
 return merge(L)}
/* rails of brass let into the floor, with a stop at each end: along them things slide, and nowhere else */
const TRK={trunk:[-.62,.27,-.10,1.68,'z'],chair:[.40,.17,.13,1.09,'x'],shelf:[-1.415,0,-.56,1.56,'x'],key:[0,.15,-1.66,1.66,'z']};
function rails(){const m=[],w=[];for(const n in TRK){const[c,o,a,b,ax]=TRK[n],put=(L,l,h,d,s,y,t,col)=>L.push(ax==='x'?bx(l,h,d,s,y,t,col,.4):bx(d,h,l,t,y,s,col,.4)),mid=(a+b)/2,len=b-a;
  for(const s of o?[-1,1]:[0]){put(m,len,.026,.026,mid,.013,c+s*o,[1,1,1]);put(w,len,.008,.066,mid,.004,c+s*o,[.16,.10,.07]);for(let k=0,N=Math.round(len/.34);k<=N;k++)m.push(cy(.0085,.007,...(ax==='x'?[mix(a+.06,b-.06,k/N),.010,c+s*o+.024]:[c+s*o+.024,.010,mix(a+.06,b-.06,k/N)]),'y',[.8,.8,.8],10))}
  for(const e of[a,b]){const wd=o?o*2+.07:.10;put(w,.055,.085,wd,e+(e===a?-.01:.01),.0425,c,[.42,.23,.15]);put(m,.012,.05,wd*.96,e+(e===a?.022:-.022),.045,c,[1,1,1])}}
 return{brass:merge(m),wood:merge(w)}}
const RAIL=rails();
/* the soft dark under the key as it lies */
const under=paint(128,256,g=>{g.shadowColor='#000';g.shadowBlur=11;g.shadowOffsetX=400;g.translate(-400,0);g.strokeStyle=g.fillStyle='#000';g.lineWidth=15;g.beginPath();g.arc(64,64,30,0,7);g.stroke();g.fillRect(56,90,16,142);g.fillRect(64,176,40,48)});
/* what shines behind the door */
const gleam=paint(64,128,g=>{const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,128);const s=g.createLinearGradient(0,0,64,0);s.addColorStop(0,'rgba(0,0,0,1)');s.addColorStop(.3,'rgba(0,0,0,0)');s.addColorStop(.7,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=s;g.fillRect(0,0,64,128)});
const streak=paint(32,128,g=>{const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.25,'rgba(255,255,255,1)');q.addColorStop(.6,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(4,0,24,128)});
const shine=(geo,map,col,k=1)=>{const o=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map,color:col,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:2}));o.renderOrder=8;o.userData.k=k;return o};
/* the open pages of the diary: the same words that are shown when you read it */
const WORDS=[['部屋のものは、みんなレールの上にある。','傾いた方へ行き、端で止まる。','わたしも、たぶん。'],['栓を抜くと、頭の上で、','栓の抜ける音がした。'],['夜、部屋が大きく傾いた。','気がつくと、手のひらの上にいた。','手相に、見覚えがある。']];
const PAGE=(()=>{const g=new THREE.PlaneGeometry(.42,.30,24,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/.42+.5;p.setXYZ(i,p.getY(i),.014*(1-Math.abs(2*a-1)**2.2)*(Math.abs(a-.5)>.02?1:.55),p.getX(i))}g.computeVertexNormals();return g})();
const write=(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#2a1a10';g.font='500 34px "Shippori Mincho","Hiragino Mincho ProN","Yu Mincho",serif';g.textAlign='center';g.textBaseline='middle';let x=w-74;for(const s of WORDS){for(const l of s){let y=74;for(const c of l){if('、。'.includes(c)){g.fillText(c,x+13,y-13)}else g.fillText(c,x,y);y+=33}x-=62;if(x>w/2-52&&x<w/2+52)x=w/2-62}x-=22}
 /* water got at the rest */g.fillStyle='rgba(60,52,40,.20)';for(const[a,b,r]of[[90,440,120],[190,600,95],[60,620,130]]){g.beginPath();g.arc(a,b,r,0,7);g.fill()}};
const ink=paint(1024,731,write);document.fonts?.load('500 34px "Shippori Mincho"',WORDS.flat().join('')).then(()=>{write(ink.image.getContext('2d'),1024,731);ink.needsUpdate=true}).catch(()=>{});
function props(r,mat){const q=r.p={},add=(p,geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);if(typeof m==='string')o.userData.n='prop';p.add(o);return o},grp=(p,x,y,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
 q.desk=grp(r.g,1.133,.640,-.10,-Math.PI/2);add(q.desk,SHAPE.desk.wood,'wood');add(q.desk,SHAPE.desk.brass,'brass');
 q.bed=grp(r.g,-.917,.255,-.725,Math.PI/2);add(q.bed,SHAPE.bed.wood,'wood');add(q.bed,SHAPE.bed.brass,'brass');
 q.rail=grp(r.g,0,0,0);add(q.rail,RAIL.brass,'brass');add(q.rail,RAIL.wood,'wood');
 q.jglint=halo('#ffcf86',.75);q.jglint.position.set(.10,.26,-1.80);q.jstar=halo('#fff1cf',.5);q.jstar.material.map=star;q.jstar.position.set(.06,.42,-1.78);r.g.add(q.jglint,q.jstar);
 q.small=grp(r.g,-.62,.007,1.36,.5);{const k=grp(q.small,0,0,0);k.rotation.x=Math.PI/2-.55;k.scale.setScalar(2.4);k.position.y=.045;for(const m of HD.mesh)if(m.g==='key')add(k,m.geo,mat(m.m,{k:'E',emi:V(.075,.050,.016)})).userData.n='prop'}
 {const o=new THREE.Mesh(PAGE,new THREE.MeshBasicMaterial({map:ink,transparent:true,opacity:.86,depthWrite:false}));o.position.set(1.405,.7872,.37);o.rotation.y=.05;o.renderOrder=1;r.g.add(o);q.dglint=halo('#ffd48c',.55);q.dglint.position.set(1.36,.84,.37);r.g.add(q.dglint)}
 q.under=new THREE.Mesh(new THREE.PlaneGeometry(1.7,3.4).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:under,transparent:true,opacity:0,depthWrite:false}));q.under.renderOrder=1;r.g.add(q.under);
 /* light: a bright field beyond the door, lines of it round the shut door, and a long patch on the floor */
 const lg=q.light=grp(r.g,0,0,0),warm='#ffdca6';q.field=new THREE.Mesh(new THREE.PlaneGeometry(1.06,2.02),new THREE.MeshBasicMaterial({color:'#fff3d8',transparent:true,opacity:0,depthWrite:false}));q.field.position.set(0,1.02,-2.12);lg.add(q.field);
 q.lines=[[.014,1.96,-.415,.98],[.014,1.96,.415,.98],[.84,.014,0,1.965],[.84,.022,0,.012]].map(([w,h,x,y])=>{const o=shine(new THREE.PlaneGeometry(w,h),null,warm);o.position.set(x,y,-1.735);lg.add(o);const s=shine(new THREE.PlaneGeometry(w+.16,h+.16),glow,'#ffb45c',.55);s.position.set(x,y,-1.72);lg.add(s);return[o,s]}).flat();
 {const s=new THREE.PlaneGeometry(1,1,1,1);const p=s.attributes.position;/* near edge wide, door edge narrow */[[-.42,-1.72],[.42,-1.72],[-1.15,1.5],[1.15,1.5]].forEach(([x,z],i)=>p.setXYZ(i,x,.034,z));q.spill=shine(s,gleam,'#ffc27a');q.spill.frustumCulled=false;lg.add(q.spill)}
 q.bloom=halo('#ffc887',8);q.bloom.material.depthTest=false;q.bloom.position.set(0,1.0,-1.2);lg.add(q.bloom);
 /* once the light is gone: glass, bent round, with a streak of the lamp down each side */q.streak=[[-.115,.030,.8],[-.06,.010,.5],[.085,.018,.7]].map(([a,wd,k])=>{const o=shine(new THREE.CylinderGeometry(2.70,2.70,1.9,4,1,true,Math.PI+a,wd),streak,'#a9e0cf',k);o.position.set(0,1.05,0);r.g.add(o);return o});
}
function poseProps(r){const q=r.p,j=r.o.jug;q.small.visible=!S.found;j.position.set(.10,.05,-1.88);j.scale.setScalar(JS*2);j.visible=S.jug==='room'&&S.ins>0;q.jglint.visible=j.visible&&S.door>.8&&S.glow<.05;{const k=(T%1.9)/1.9,tw=Math.max(0,1-Math.abs(k-.25)*5);q.jstar.visible=q.jglint.visible;q.jstar.material.opacity=tw;q.jstar.scale.setScalar(.2+.6*tw)}q.jglint.material.opacity=.42+.3*Math.sin(T*4);q.dglint.material.opacity=S.lit>=1&&!S.seen.diary&&!focus?.22+.16*Math.sin(T*2.4):0;
 {const k=S.key,o=q.under;o.visible=!!k&&k.y<1.2&&S.door<=0;if(o.visible){o.position.set(0,.03,r.o.key.position.z);o.material.opacity=.85*k.lie*clamp(1.4-k.y*2,0,1);o.rotation.y=0}}
 const G=S.glow,d=ease(S.door);q.light.visible=G>.003;if(q.light.visible){q.field.material.opacity=Math.min(1,G*1.4);for(const o of q.lines)o.material.opacity=Math.min(1,G*2.2)*o.userData.k*(1-sstep(0,.12,S.door));q.spill.material.opacity=.75*G*(.12+.88*d);q.bloom.material.opacity=.8*G*(.06+.94*d)}
 for(const o of q.streak){o.visible=S.door>.02&&G<.98&&r.o.door.visible;o.material.opacity=o.userData.k*.42*(1-G)*S.lit}}
const JS=.44;
let busy=0;const act=(d,f)=>{busy++;return tween(d,f).then(()=>{busy--})};

/* ---------- looking closely: only at the open diary; and you are made to look when the door opens ---------- */
let focus=null,fk=0;
const ZF={shelf:()=>[[S.shelf.x,1.30,-1.45],[0,.06,1],.98,1.5],diary:()=>[[1.43,.74,.35],[-1,1.5,0],.62,.52],door:()=>[[0,1.02,-1.5],[0,.10,1],1.9,2.5]};
function look(id){if(id==='diary'||id==='shelf'){S.seen[id]=1;for(const o of $('page').children)o.hidden=o.dataset.of!==id}focus={id};fk=0;walkTo=null}
const unlook=()=>{if(focus)focus.out=1;$('page').hidden=true};
function focusCam(){if(!focus)return;const z=ZF[focus.id](),Q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(V(...z[1]).normalize(),V(),V(0,1,0))),c=V(...z[0]),N=V(0,0,1).applyQuaternion(Q),up=V(0,1,0).applyQuaternion(Q),t=Math.tan(cD.fov*RAD/2),d=Math.max(z[3]/2/t,z[2]/2/(t*cD.aspect))*1.12*(focus.id==='door'?mix(1.12,.80,ease(S.push||0)):1),p=c.clone().addScaledVector(N,d),q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(p,c,up)),k=ease(fk);cD.position.lerp(p,k);cD.quaternion.slerp(q,k)}

/* ---------- picture ---------- */
const DPR=Math.min(devicePixelRatio||1,2),fit=n=>Math.min(DPR,Math.sqrt(n/(innerWidth*innerHeight)));
let ratio=fit(matchMedia('(pointer:coarse)').matches?1.0e6:2.2e6),w=1,h=1,expo=6,adapt=1,hk=0,sized='';
/* where on the page each picture goes: the cabin, and the hands with the bottle ([x, y from the top, width, height]) */
const box_=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));let seeUp=1.3;let rD=[0,0,1,1],rA=[0,0,1,1];
function layout(){w=innerWidth;h=innerHeight;const key=[w,h,ratio].join();if(key!==sized){sized=key;R.setPixelRatio(ratio);R.setSize(w,h,false)}VH.value=h*ratio/2;
 const full=[0,0,w,h],tall=w/h<1,k=ease(hk),a=tall?[0,0,w,h*.88]:[w*.06,0,w*.88,h-10],b=tall?[0,0,w,h*.555-44*(1-tiltK())]:[0,0,w*.60,h-10];
 rD=box_(box_(a,b,k),full,ease(fk));rA=tall?[0,h*.555,w,h*.445]:[w*.58,h*.10,w*.42,h*.86];
 cD.aspect=rD[2]/rD[3];const bar=(tall?50:30)/rD[3],see0=Math.max(3.02/(1-bar),3.72/cD.aspect),see=see0*mix(1,2.35,tiltK());seeUp=1.30+see0*bar/2*(1-tiltK());cD.fov=mix(2*Math.atan(see/2/9.4)/RAD,38,ease(fk));cD.near=mix(4,.05,Math.min(1,fk*4));cD.updateProjectionMatrix();
 cA.aspect=rA[2]/rA[3];cA.fov=clamp(2*Math.atan(Math.max(.172,.208/cA.aspect)/.49)/RAD,20,70);cA.updateProjectionMatrix()}
const port=(r,on=true)=>{R.setViewport(r[0],h-r[1]-r[3],r[2],r[3])};
const ndc=(x,y,r)=>new THREE.Vector2((x-r[0])/r[2]*2-1,1-(y-r[1])/r[3]*2),spot=(p,c,r)=>{const n=p.clone().project(c);return{x:r[0]+(n.x+1)/2*r[2],y:r[1]+(1-n.y)/2*r[3],b:n.z>1}};
function aim(){layout();/* the hands: from your own eyes, always at the bottle */
 const j=calm?0:S.shake,jit=s=>V((Math.random()-.5)*j*s,(Math.random()-.5)*j*s,(Math.random()-.5)*j*s);
 cA.position.copy(eyeP).add(jit(.010));cA.up.set(0,1,0).applyQuaternion(body.quaternion);cA.lookAt(wq(0,.055,0).add(V(-.050*tiltK(),mix(.026,-.030,tiltK()),0).applyQuaternion(body.quaternion)));
 cA.updateMatrixWorld(true);
 /* the cabin: from outside, one side open. it leans the way the bottle leans */
 const a=S.vw*Math.PI/2,out=V(-Math.sin(a),0,Math.cos(a)),lx=S.roll*Math.cos(a)+S.pitch*Math.sin(a),lz=-S.roll*Math.sin(a)+S.pitch*Math.cos(a),el=.17+lz*.30;
 cD.position.copy(out).multiplyScalar(11.2*Math.cos(el)).add(V(0,seeUp+11.2*Math.sin(el),0)).add(jit(.05));cD.up.set(0,1,0);cD.lookAt(0,seeUp,0);cD.quaternion.multiply(q0.setFromAxisAngle(V(0,0,1),lx*.55+S.pr));{/* as the bottle goes over, make room for the hand below its mouth */const k=tiltK();cD.position.add(V(1.55*k,-1.15*k,0).applyQuaternion(cD.quaternion))}focusCam();cD.updateMatrixWorld(true)}
const cutNow=()=>{const a=((S.vw+2)%4+4)%4,n=Math.floor(a+.12)%4,m=Math.ceil(a-.12)%4;return n===m?[n]:[n,m]};
let tick=0,shOnce=false,shKey='',flashV=0;
const fpHead=v=>A.head.value=v?1:0;
function render(){if(!HD){layout();return}tick++;R.info.reset();aim();
 if(S.lit>0||!shOnce){if(!shOnce){cutWalls(A,[]);castShadows(shS,n=>n==='static');shOnce=true}const key=[S.shelf.x,S.trunk.z,S.chair.x,S.door,S.ins,S.key?.y,S.key?.z,S.found,S.x,S.z,S.yaw,stride,S.lift,btP.y,S.jug,S.roll,S.pitch,RH.k,RH.x,RH.y,RH.ok,focus?1:0].map(v=>typeof v==='number'?Math.round(v*300):v).join();
  if(key!==shKey){shKey=key;A.head.value=0;cutWalls(A,[]);castShadows(shD,n=>n!=='static'&&n!=='lamp'&&n!=='pane')}}
 const f=S.flash||0;if(f!==flashV){flashV=f;$('flash').style.opacity=f}U.ex.value=(S.end?.ex??expo*1.35)*mix(4.2,1,clamp(adapt,0,1));
 R.setRenderTarget(null);R.setViewport(0,0,w,h);R.setClearColor('#07090d',1);R.clear();
 
 for(const[b,g]of[[bA,glassMid],[bB,glassLow]])for(const m of b.glass)m.geometry=S.end?glassGeo:g;
 {const cut=cutNow(),end=S.end;C2.g.visible=bB.visible=!!end;gG.visible=big.visible=false;bB.visible=true;coarse(B,!end);
  if(end)drawLoop(cut);
  else{/* the cabin */B.g.visible=false;coarse(A,fk<.02);fpHead(false);const door=focus?.id==='door';cutWalls(A,fk>.3?WD.map((f,i)=>f(cD.position.toArray())<.03?i:-1):cut);const me=!focus||fk<.25||door;A.o.me.visible=me;const bv=[bA.visible,items.visible];bA.visible=items.visible=me;{/* as the bottle goes over, the bottle you are in, and whose hands hold it, come out of the dark */const k=sstep(.45,1.5,S.pr);big.visible=gG.visible=k>.01;big.dist.value=mix(.9,cD.position.distanceTo(btP)*SC,k);gG.glass.forEach((m,i)=>m.material.uniforms.k.value=k)}if(washing()&&me){putMe(false,A,true);bA.visible=false;big.wash.visible=!!S.fin;items.wash.visible=false}U.roof.value=2.74;port(rD);R.render(scene,cD);if(washing())homeB();items.wash.visible=big.wash.visible=!!S.fin;U.roof.value=99;big.visible=gG.visible=false;gG.glass.forEach(m=>m.material.uniforms.k.value=1);bA.visible=bv[0];items.visible=bv[1];A.o.me.visible=true}
  if(hk>.02&&fk<.02){/* what you see yourself: first the cabin round you, a little darker, then your hands */
   R.clearDepth();port(rA);coarse(A,true);if(end){stateOf(A,0,POURED);pose(A);place(A,m4.identity())}cutWalls(A,[]);A.o.me.visible=bA.visible=items.visible=B.g.visible=C2.g.visible=false;R.render(scene,cA);R.render(veilS,veilC);R.clearDepth();
   A.o.me.visible=bA.visible=items.visible=B.g.visible=true;if(washing())putMe(!!end&&end.t>0,B);items.wash.visible=!!S.fin&&!(end&&end.n);if(end){stateOf(B,0,POURED);pose(B);place(B,mB)}fpHead(true);cutWalls(B,cut);const kids=A.g.children,vis=kids.map(o=>o.visible);kids.forEach(o=>o.visible=o===A.o.me);R.render(scene,cA);kids.forEach((o,i)=>o.visible=vis[i]);homeB();items.wash.visible=!!S.fin;B.o.me.visible=true}}
 R.setViewport(0,0,w,h)}

/* laid over the cabin behind the hands, so that the bottle stands out from it */
const veilS=new THREE.Scene(),veilC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);veilS.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;void main(){float r=length(v*vec2(.75,1.));gl_FragColor=vec4(.012,.016,.022,mix(.30,.62,smoothstep(.2,1.3,r))+.38*smoothstep(.93,1.,v.y));}'})));

/* ---------- words: none in play, only behind the hint button and in the diary ---------- */
const HINTS=[['光っているひもに触れる。'],
 ['瓶の上で指を動かしてみる。','奥に本棚が見える向きで、指を上へ。トランクの下に何かある。'],
 ['家具は、床のレールに沿って動く。','奥に本棚が見える向きで、指を右へ。'],
 ['小さな鍵と、大きな鍵穴。','瓶の口は、この部屋の天井の穴。','まず栓を抜く。それから、右手の鍵を瓶の口へ。'],
 ['巨大な鍵も、レールの上なら滑る。'],
 ['扉の向こうに、まだ何か残っている。'],
 ['水差しの中身を、瓶の口へ。'],
 ['水差しは空になった。でも、水なら足元にある。','瓶を下へ動かして、この部屋の水に沈めてみる。'],
 ['天井の穴は、もう頭のすぐ上にある。','右手は、もう受けとめる形をしている。','下の画面で、瓶を右へ動かして傾ける。']];
const step=()=>S.level>=TOP-.01?8:S.jug==='empty'?7:S.jug==='hand'?6:S.ins>=1?5:!S.lamp1?0:!S.found?1:S.shelf.x<.95?2:!S.key?3:4;
let hs=-1,hl=0;const hintUI=()=>{const s=step();if(s!==hs){hs=s;hl=0}$('ht').textContent=HINTS[s][hl];$('hmore').hidden=hl>=HINTS[s].length-1;$('hint').hidden=false};
$('bhint').onclick=hintUI;$('hmore').onclick=()=>{hl++;hintUI()};$('hclose').onclick=()=>$('hint').hidden=true;
$('bmute').onclick=()=>{sound=!sound;$('bmute').textContent=sound?'音を消す':'音を出す';$('bmute').setAttribute('aria-pressed',!sound);if(out)out.gain.value=sound?.7:0};
function restart(){S=fresh();corkP=1;hs=-1;anims.length=0;busy=0;focus=null;fk=hk=0;corkBusy=picking=false;aimAt=null;prT=corkOff=0;Object.assign(Wz,ALL,{H:[],R:null,exit:null,gl:0});jet.d?.forEach(d=>d.l=0);A.dist.value=B.dist.value=0;dip=dipT=armDn=0;corkW=0;Object.assign(RH,{k:0,want:0,tuck:0,tip:0,ok:0,over:null,mode:'key'});walkTo=null;drag.clear();shKey='';forget();$('end').hidden=$('hint').hidden=$('page').hidden=true;$('bar').classList.add('on');$('pad').classList.add('on')}
$('bre').onclick=restart;$('again').onclick=()=>{audio();restart()};
function buttons(){const s=(i,v)=>{if($(i).hidden!==!v)$(i).hidden=!v},go=!focus&&!S.fin;const rd=!!focus&&focus.id!=='door'&&!focus.out;s('hold',rd);s('page',rd&&fk>.75);s('tl',go);s('tr',go)}

/* ---------- things that take time ---------- */
const anims=[];const tween=(d,f)=>new Promise(r=>anims.push({t:0,d,f,r}));function tweens(d,f){return tween(d,f)}
let corkP=1,corkBusy=false,picking=false,corkW=0;
$('hold').onclick=()=>{sfx.click();if(focus)unlook()};
const mouthP=()=>V(0,.155,0).applyMatrix4(btl),TOP=2.12;
/* right and up as your eyes have them when they look at the bottle */const side=()=>V(-1,0,0).applyQuaternion(body.quaternion),upA=()=>V(0,1,0).applyQuaternion(body.quaternion),neck0=()=>btP.clone().add(V(0,.155,0).applyQuaternion(body.quaternion)),off=(o,x,y)=>o.clone().addScaledVector(side(),x).addScaledVector(upA(),y);
const perM=()=>{const o=neck0();return Math.abs(scrA(off(o,.1,0)).x-scrA(o).x)*10};
const wiggle=()=>{sfx.click();hit(420,.35,.09,'triangle',.9);tween(.6,k=>corkW=1-k)};
/* what the right hand carries. you move the hand; it is the same hand up in the cabin, and the same one coming down over the cabin's roof */
const having=()=>S.found&&!S.key?'key':S.jug==='hand'?'jug':S.level>=TOP-.02&&S.jug==='empty'?'palm':null,REST={key:[.096,.022],jug:[.114,-.004],palm:[.116,-.210]},KG=.040,POUR=[.079,.059];
const full=()=>having()==='palm'&&!S.fin;let aimAt=null,prT=0,knocked=false;
function handTick(dt){if(S.fin||S.end||corkBusy||picking)return;const k=having();if(!k){RH.want=0;return}
 if(RH.k<.02){RH.x=REST[k][0];RH.y=REST[k][1]}RH.mode=k;RH.want=1;if(k==='palm'){aimAt=null;/* open, under where the mouth will be */const e=1-Math.exp(-dt*6);RH.x+=(REST.palm[0]-RH.x)*e;RH.y+=(REST.palm[1]-RH.y)*e;if(!S.fin)lookT={y:Math.PI-S.wall*Math.PI/2,p:-.2,k:0};return}
 let[x,y]=aimAt||REST[k],tip=0;const len=k==='key'?.0745:0,inX=Math.abs(RH.x)<.006,deep=RH.y<len+.004&&Math.abs(RH.x)<.02;
 if(k==='jug'){if(aimAt&&x<POUR[0]+.018&&y>-.05&&y<.17){x=POUR[0];y=POUR[1];if(Math.hypot(RH.x-x,RH.y-y)<.02)tip=1}}
 else{const over=Math.abs(x)<.042;if(over||deep){if(S.cork){if(y<len+.010&&Math.abs(RH.x)<.03&&!knocked){knocked=true;wiggle()}y=Math.max(y,len+.008)}else if(over){x=0;y=inX?Math.max(y,k==='key'?.045:0):Math.max(y,len+.012)}else{/* out the way it went in */x=0;y=len+.02}}else if(Math.abs(x-RH.x)>.03&&Math.abs(RH.x)<.03)y=Math.max(y,len+.012)}
 if(!aimAt||y>len+.03)knocked=false;
 const e=1-Math.exp(-dt*(k==='jug'&&tip?9:aimAt?22:7));RH.x+=(x-RH.x)*e;RH.y+=(y-RH.y)*e;RH.tip+=clamp(tip-RH.tip,-dt*2.2,dt*1.5);
 if(k==='key'&&!S.cork){if(Math.abs(RH.x)<.03&&aimAt&&!stepped){const l=Math.hypot(S.x,S.z);if(l<.95){stepped=true;const s=S.x>=0?1:-1;walkTo={x:.62*s,z:Math.max(.72,S.z),t:3,path:[[.62*s,Math.max(.72,S.z)]]}}}if(inX&&RH.y<.064)letFall()}}
let stepped=false;
/* let go: what falls into the bottle is, that same instant, what falls into the cabin */
function letFall(){sfx.ting(.5);aimAt=null;drag.clear();S.key={y:(.155+RH.y-KG)*K26,z:0,v:-5.2,lie:0,n:0,vz:0};puff(500,.35,.5)}
function letGo(){if(RH.mode==='key'&&!S.cork&&Math.abs(RH.x)<.012&&RH.y<.082&&having()==='key')letFall();aimAt=null}
/* down to the floor for something, and up again with it */
async function pick(kind,at,got){if(picking||corkBusy)return;picking=true;Object.assign(RH,{mode:kind,want:1,over:V(...at),ok:1,x:REST[kind][0],y:REST[kind][1],tip:0,tuck:0});await tween(.55,k=>S.duck=.46*ease(k));got();await tween(.6,k=>{S.duck=.46*(1-ease(k));RH.ok=1-ease(k)});RH.over=null;S.duck=0;picking=false}
/* the cork, from the neck (1) to the shoulder of the glass (0), where its string lets it lie */
function corkAt(q){const a=off(neck0(),-.036,-.021).lerp(off(wq(0,.128,0),-.022,-.012),tiltK()),b=wq(0,.105,0),k=ease(q),o=a.lerp(b,k).addScaledVector(upA(),Math.sin(k*3.14)*.062),lie=body.quaternion.clone().multiply(q0.setFromAxisAngle(V(0,0,1),-1.72)),Q=lie.slerp(q0.setFromRotationMatrix(btl),sstep(.05,.8,q)).multiply(q1.setFromAxisAngle(V(0,0,1),corkW*Math.sin(T*52)*.16));return{o,Q,top:V(0,.042,0).applyQuaternion(Q).add(o)}}
/* the key goes into the palm, under the two last fingers, so that finger and thumb are free for the cork */
async function pullCork(){if(corkBusy||picking||S.fin||S.end||having()==='jug')return;if(!S.cork){sfx.click();return}corkBusy=true;aimAt=null;const key=having()==='key';if(RH.k<.02){RH.x=.10;RH.y=.05}RH.mode='cork';RH.want=1;const t0=key?1:0;
 RH.over=corkAt(1).top;await tween(.55,k=>{RH.tuck=Math.max(RH.tuck,t0*ease(clamp(k*1.6,0,1)));RH.over=corkAt(1).top;RH.ok=ease(k)});
 await tween(.34,k=>{corkW=.55*k;corkP=1-.018*k;RH.over=corkAt(corkP).top});corkW=0;S.cork=0;sfx.pop();sfx.lid();S.shake=.35;
 await tween(1.0,k=>{corkP=.98*(1-ease(k));RH.over=corkAt(corkP).top});corkP=0;sfx.click();
 RH.x=REST.key[0];RH.y=REST.key[1];RH.mode='key';RH.want=key?1:0;await tween(.5,k=>{RH.ok=1-ease(k);RH.tuck=t0*(1-ease(clamp(k*1.5-.5,0,1)))});RH.over=null;corkBusy=false}
async function emptied(){picking=true;S.jug='done';aimAt=null;await tween(.35,k=>RH.tip=1-k);const y=RH.y;await tween(.5,k=>RH.y=mix(y,-.34,k*k));S.jug='empty';RH.want=0;picking=false}
/* the full bottle, tipped over: the water goes, and what was floating in it goes with it, into your own open hand */
function finale(){if(S.fin)return;S.fin=1;drag.clear();tilting=null;S.tr=S.tp=0;sfx.boom();sfx.plop();$('bar').classList.remove('on');$('pad').classList.remove('on');forget();const a=S.pr,l=S.level;S.yaw=Math.PI-S.wall*Math.PI/2;S.wall=S.vw=((S.wall%4)+4)%4;S.yaw=Math.PI-S.wall*Math.PI/2;lookT=null;puff(300,2.4,.8);
 Object.assign(Wz,{v:l,pt:-1,go:0,land:0,H:[],R:null,exit:null});tween(2.4,k=>{S.pr=mix(a,POURED,k*(2-k));S.flow=0;corkOff=clamp((k-.12)*2.4,0,1)})}
const POURED=2.02;let corkOff=0;const washing=()=>S.fin||S.pr>.002||Wz.th>.002,stateOf=(r,v,th,fo)=>{fillRoom(r.w,v,th,fo);r.w.th=th};

/* the door: first only lines of light round it, then it opens, very slowly, and the light comes in. what is behind it shows when the light goes */
/* never stand between the eye and the jug */
const aside=()=>{walkTo={x:.66,z:-.30,t:2,path:null}};
async function opening(){S.wall=Math.round(S.wall/4)*4;look('door');focus.show=1;busy++;S.push=0;walkTo={x:.34,z:-.05,t:2,look:V(.1,1.2,-1.8),path:null,go:()=>{}};tween(9,k=>S.push=k);await tween(.7,()=>{});swell(7.6);await tween(1.9,k=>S.glow=.55*ease(k));sfx.thud(1);puff(300,1.6,.5);
 await tween(4.6,k=>{const q=k*k*(3-2*k);S.door=Math.max(.001,q);S.glow=mix(.55,1,q)});await tween(1.1,()=>{});sfx.ting(.6);await tween(2.4,k=>S.glow=1-ease(k));S.glow=0;S.door=1;aside();sfx.click();hit(1500,.9,.12,'sine',.99);await tween(1.3,()=>{});busy--;if(focus?.id==='door')unlook()}

/* ---------- hands and feet of the player ---------- */
const drag=new Map();let walkTo=null,lookT=null;const keys={};
const scr=p=>spot(p,cD,rD),scrA=p=>spot(p,cA,rA),wq=(x,y,z)=>V(x,y,z).applyMatrix4(btl);
const near=(p,x,y,r)=>{const q=scrA(p);return Math.hypot(q.x-x,q.y-y)<r};
const onCork=(x,y)=>near(corkAt(corkP).o.lerp(corkAt(corkP).top,.6),x,y,Math.max(32,perM()*.030)),onHand=(x,y)=>{if(corkBusy||picking||S.fin||RH.k<.5||!having()||full())return false;const m=perM(),p=RH.mode==='jug'?off(RH.at,-.045,.0):off(RH.at,0,-.02);return near(p,x,y,Math.max(46,m*(RH.mode==='jug'?.062:.048)))||near(off(RH.at,.045,.02),x,y,m*.045)};
const onBottle=(x,y)=>{if(hk<.5)return false;const c=scrA(wq(0,.055,0)),r=perM()*.115;return Math.abs(x-c.x)<r*1.5&&Math.abs(y-c.y)<r*1.15};
const ray=new THREE.Raycaster();
const hitBox=(lo,hi)=>{const t=ray.ray.intersectBox(new THREE.Box3(V(...lo),V(...hi)),V());return t?t.distanceTo(ray.ray.origin):1e9};
/* what can be touched: a box, how near you must stand, what happens */
const THINGS=()=>{const L=[],add=(n,lo,hi,at,go)=>L.push({n,lo,hi,at,go});if(S.float>.3)return L;
 add('cord',S.lit?[.76,1.20,-.60]:[.62,1.55,-.75],S.lit?[.87,2.02,-.49]:[1.0,2.15,-.38],[.66,.02],pull);
 const z=S.trunk.z,sx=S.shelf.x;add('trunk',[-1.0,0,z-.24],[-.24,.62,z+.24],[-.55,z-.62],()=>shove(S.trunk));
 if(!S.found&&z<1.02)add('key',[-.80,0,1.22],[-.44,.16,1.58],[-.45,.98],()=>pick('key',[-.62,.05,1.36],()=>{S.found=1;sfx.ting(1)}));
 add('chair',[S.chair.x-.22,0,.18],[S.chair.x+.22,.95,.64],[S.chair.x-.45,-.15],()=>shove(S.chair));
 add('diary',[1.12,.70,.0],[1.74,.86,.70],[.72,-.05],()=>{puff(1600,.25,.25);look('diary')});
 add('shelf',[sx-.5,0,-1.78],[sx+.5,2.1,-1.38],[sx,-.75],()=>{puff(1600,.25,.25);look('shelf')});
 if(sx>.9){if(S.jug==='room'&&S.door>=1&&!S.glow)add('jug',[-.10,0,-2.1],[.34,.52,-1.70],[.1,-1.15],()=>pick('jug',[.14,.08,-1.85],()=>{S.jug='hand';sfx.ting(.7)}));else if(!S.door)add('door',[-.42,0,-1.86],[.42,2,-1.74],[0,-1.0],()=>{sfx.click();hit(160,.12,.5);later(()=>{sfx.click();hit(150,.12,.45)},170);S.shake=.12})}
 /* what hangs on the side you look through cannot be touched */return((S.wall%4)+4)%4===2?L.filter(o=>o.n!=='shelf'&&o.n!=='door'):L};
/* too heavy to push: it only stirs on its rails */
const shove=o=>{o.v+=.22;sfx.thud(.35);S.shake=Math.max(S.shake,.1)};
function pull(){sfx.click();S.lvr+=1.2;if(S.lit){if(S.lit<1)return;act(.12,k=>S.lit=1-k).then(()=>S.lit=0);return}S.lamp1=1;S.lit=.01;tween(.6,k=>S.lit=k<.25?k*3:k<.45?.2:ease(k));if(!S.seen.turn){S.seen.turn=1;later(nudge,1400)}}
/* the bottle rocks by itself, and the cabin with it, until you have tried it */
function nudge(){if(S.seen.tilt||S.fin)return;if(focus||RH.k>.3){later(nudge,6000);return}tween(1.9,k=>{if(!tilting)S.tr=Math.sin(k*9.42)*9*RAD*(1-k)}).then(()=>{if(!tilting)S.tr=0;later(nudge,9000)})}
let tilting=null;
const SMALL=['key','cord','jug'];
/* the thing meant by a touch at x, y */
function meant(x,y){ray.setFromCamera(ndc(x,y,rD),cD);const all=THINGS(),pick=pad=>{const L=[];for(const o of all){const p=SMALL.includes(o.n)?pad:0,d=hitBox(o.lo.map(v=>v-p),o.hi.map(v=>v+p));if(d<1e8)L.push([d,o])}return L.sort((a,b)=>a[0]-b[0])};let L=pick(.03);
 if(!L.some(q=>SMALL.includes(q[1].n))){const M=pick(.13).filter(q=>SMALL.includes(q[1].n));if(M.length)L=[M[0],...L]}
 /* a small thing wins over the big one it lies on */
 let best=L[0]?.[1];const sm=L.find(q=>SMALL.includes(q[1].n)&&q[0]-L[0][0]<.8);return sm?sm[1]:best}
function tap(x,y){lookT=null;if(picking||S.float>.3)return;const best=meant(x,y);if(!best){/* the floor: go there */const p=ray.ray.intersectPlane(new THREE.Plane(V(0,1,0),0),V());if(p&&Math.abs(p.x)<1.75&&Math.abs(p.z)<1.75)walkTo={x:p.x,z:p.z,t:0};return}const c=V((best.lo[0]+best.hi[0])/2,(best.lo[1]+best.hi[1])/2,(best.lo[2]+best.hi[2])/2);if(Math.hypot(best.at[0]-S.x,best.at[1]-S.z)<.12&&best.n!=='key'&&best.n!=='jug'){best.go();return}walkTo={x:best.at[0],z:best.at[1],go:best.go,look:c,t:0}}
/* the arrows turn the cabin round */
const turnBy=d=>{if($('tl').hidden)return;S.wall+=d;puff(420,.18,.12)};
$('tl').onclick=()=>turnBy(-1);$('tr').onclick=()=>turnBy(1);
const planeAt=(x,y)=>{const o=scrA(neck0()),m=perM();return[(x-o.x)/m,-(y-o.y)/m]};
cv.addEventListener('pointerdown',e=>{if(!playing||S.done||S.fin)return;audio();try{cv.setPointerCapture(e.pointerId)}catch(_){}const x=e.clientX,y=e.clientY,d={x,y,sx:x,sy:y,mv:0,what:'look'};drag.set(e.pointerId,d);
 if(focus){d.what='focus';return}
 if(hk>.5){if(S.cork&&onCork(x,y)&&having()!=='jug')d.what='cork';else if(full()&&x>rA[0]&&y>rA[1])d.what='pour';else if(onHand(x,y)){d.what='item';const p=planeAt(x,y);d.o=[RH.x-p[0],RH.y-p[1]];sfx.click()}else if(!S.cork&&onCork(x,y))d.what='rest';else if(onBottle(x,y))d.what='bottle'}});
cv.addEventListener('pointermove',e=>{const d=drag.get(e.pointerId);if(!d)return;d.x=e.clientX;d.y=e.clientY;const dx=d.x-d.sx,dy=d.y-d.sy;d.mv=Math.max(d.mv,Math.hypot(dx,dy));if(d.what==='item'){if(d.mv>5&&!picking){const p=planeAt(d.x,d.y);aimAt=[p[0]+d.o[0],p[1]+d.o[1]]}return}
 /* a cork can be pulled as well as touched */if(d.what==='cork'&&d.mv>16){if(-dy>Math.abs(dx)){d.what='done';pullCork()}else d.what='bottle'}
 if(d.what==='pour'){/* the whole of a turn, in the finger's own time */prT=clamp((dx-8)/(Math.min(w,460)*.42),0,1)*1.5;return}
 if(d.what==='bottle'){const u=Math.min(w,460)*.28;tilting=d;if(d.mv>u*.5)S.seen.tilt=1;const a=S.wall*Math.PI/2,g=18*RAD,sx=clamp(dx/u,-1,1)*g,sy=clamp(dy/u,-1,1)*g;S.tr=sx*Math.cos(a)-sy*Math.sin(a);S.tp=sx*Math.sin(a)+sy*Math.cos(a);
  /* down, and further down: into the water you stand in */if(S.jug==='empty'&&S.level<TOP){dipT=dy>u*.45&&dy>Math.abs(dx)*.8?clamp((dy-u*.45)/(u*.55),0,1):0;S.tr*=1-dipT;S.tp*=1-Math.min(1,dipT*1.6)}}});
const up_=e=>{const d=drag.get(e.pointerId);if(!d)return;drag.delete(e.pointerId);if(d.what==='focus'){if(focus&&focus.id!=='door'&&d.mv<14&&fk>.6)unlook();return}if(d.what==='look'&&d.mv>=36&&Math.abs(d.x-d.sx)>Math.abs(d.y-d.sy)*1.3){turnBy(d.x<d.sx?1:-1);return}if(d===tilting){tilting=null;dipT=0}if(d.what==='pour'){prT=0;if(d.mv<10){sfx.click();tween(.9,k=>{if(!S.fin&&!drag.size)prT=.42*Math.sin(k*3.14)})}return}if(d.what==='item'){letGo();return}if(d.what==='done')return;
 if(d.what==='bottle'){S.tr=S.tp=0;if(d.mv<8){hit(1500,.5,.12,'sine',.99);later(()=>{hit(95,.9,.5);S.shake=Math.max(S.shake,.3)},130)}return}
 if(d.mv>=12)return;if(d.what==='cork'||d.what==='rest')pullCork();else tap(d.x,d.y)};
cv.addEventListener('pointerup',up_);cv.addEventListener('pointercancel',up_);
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&/Enter|Space/.test(e.code))return;keys[e.code]=1;if(e.code==='ArrowLeft'||e.code==='KeyQ'||e.code==='ArrowRight'){if(!e.repeat&&playing&&!$('tl').hidden)turnBy(e.code==='ArrowRight'?1:-1);return}if(e.code==='KeyE'&&!$('hold').hidden)$('hold').click()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});

/* ---------- the world's rules ---------- */
const slide=(o,k,a,lo,hi,dt,hitV)=>{const g=Math.abs(a)>5*RAD?Math.sin(a)*9:0;o.v+=g*dt;if(!g)o.v*=Math.exp(-dt*7);o.v*=Math.exp(-dt*.9);o[k]+=o.v*dt;let b=0;if(o[k]<lo){b=-o.v;o[k]=lo;o.v*=-.18}if(o[k]>hi){b=o.v;o[k]=hi;o.v*=-.18}if(b>.35){sfx.thud(Math.min(1,b*.45)*hitV);S.shake=Math.max(S.shake,Math.min(.5,b*.2)*hitV)}return Math.abs(o.v)};
const blocks=()=>{const z=S.trunk.z,x=S.shelf.x,c=S.chair.x;return[[-1.8,-.93,-1.8,.35],[1.11,1.8,-.35,1.05],[x-.5,x+.5,-1.8,-1.37],[-1.0,-.24,z-.23,z+.23],[c-.22,c+.22,.2,.62],...(S.door>.3?[[-.52,-.36,-1.8,-1.0]]:[]),]};
/* find a way round the furniture on a 12 cm grid; ends at the free spot nearest the goal */
function route(gx,gz){const N=27,D=.12,bs=blocks(),at=i=>(i-(N-1)/2)*D,ix=v=>clamp(Math.round(v/D+(N-1)/2),0,N-1),free=(i,j)=>{const x=at(i),z=at(j);return bs.every(([a,b,c,d])=>Math.hypot(x-clamp(x,a,b),z-clamp(z,c,d))>=.215)};
 const s=ix(S.x)*N+ix(S.z),from=new Int16Array(N*N).fill(-1),q=[s];from[s]=s;let best=s,bd=1e9;for(let k=0;k<q.length;k++){const c=q[k],i=c/N|0,j=c%N,d=Math.hypot(at(i)-gx,at(j)-gz);if(d<bd){bd=d;best=c}if(d<.07)break;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const u=i+a,v=j+b;if(u<0||v<0||u>=N||v>=N)continue;const e=u*N+v;if(from[e]<0&&free(u,v)&&(!a||!b||free(i+a,j)&&free(i,j+b))){from[e]=c;q.push(e)}}}
 const path=[];for(let c=best;c!==s;c=from[c])path.unshift([at(c/N|0),at(c%N)]);if(bd<.2&&path.length)path[path.length-1]=[mix(gx,path.at(-1)[0],bd<.08?0:1),mix(gz,path.at(-1)[1],bd<.08?0:1)];return path}
function move(dt){let mx=0,mz=0;mx+=(keys.KeyD?1:0)-(keys.KeyA?1:0);mz+=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(S.fin||S.float>.3||!playing||picking||focus||dip>.05)mx=mz=0;if(dip>.05){walkTo=null;if(S.float<.3)lookT={y:Math.PI-S.wall*Math.PI/2+.7,p:-.4,k:0}}
 let vx=0,vz=0;const v=1.65;if(S.float>.3)walkTo=null;if(mx||mz){walkTo=null;const c=Math.cos(S.yaw),s=Math.sin(S.yaw);vx=(mx*c+mz*s)*v;vz=(mz*c-mx*s)*v}
 else if(walkTo){const q=walkTo;q.path??=route(q.x,q.z);while(q.path.length>1&&Math.hypot(q.path[0][0]-S.x,q.path[0][1]-S.z)<.10)q.path.shift();const g=q.path[0]||[S.x,S.z],dx=g[0]-S.x,dz=g[1]-S.z,l=Math.hypot(dx,dz);q.t+=dt;if(q.path.length<2&&l<.06||q.t>6||S.fin){walkTo=null;if(q.go&&!S.fin){if(q.look){const e=q.look.clone().sub(eyeP);lookT={y:Math.atan2(-e.x,-e.z),p:clamp(Math.atan2(e.y,Math.hypot(e.x,e.z)),-1,.9),k:0}}if(Math.hypot(q.x-S.x,q.z-S.z)<.85)q.go()}}else{const k=Math.min(v,l/dt*.5);vx=dx/l*k;vz=dz/l*k;const ty=q.turn!==undefined?q.turn:q.look?Math.atan2(-(q.look.x-S.x),-(q.look.z-S.z)):Math.atan2(-dx,-dz);let dy=ty-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;S.yaw+=dy*(1-Math.exp(-dt*3.5))}}
 if(focus){fk=clamp(fk+(focus.out?-dt*1.8:dt*1.4),0,1);if(focus.out&&fk<=0)focus=null}
 if(lookT){lookT.k+=dt;let dy=lookT.y-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;const e=1-Math.exp(-dt*5);S.yaw+=dy*e;S.look+=(lookT.p-S.look)*e;if(lookT.k>1.2)lookT=null}
 const ox=S.x,oz=S.z;S.x=clamp(S.x+vx*dt,-1.52,1.52);S.z=clamp(S.z+vz*dt,-1.50,1.52);
 /* afloat you drift to the middle, under the hole */if(S.float>.02){const e=Math.exp(-dt*.9*S.float);S.x*=e;S.z=S.z*e+.04*(1-e)}
 for(const[a,b,c,d]of S.float>.02||S.fin?[]:blocks()){const r=.21,px=clamp(S.x,a,b),pz=clamp(S.z,c,d);let dx=S.x-px,dz=S.z-pz,l=Math.hypot(dx,dz);if(l>=r)continue;if(l>1e-4){S.x=px+dx/l*r;S.z=pz+dz/l*r}else{const e=[[S.x-a+r,-1,0],[b-S.x+r,1,0],[S.z-c+r,0,-1],[d-S.z+r,0,1]].sort((p,q)=>p[0]-q[0])[0];S.x+=e[1]*e[0];S.z+=e[2]*e[0]}}
 S.x=clamp(S.x,-1.58,1.58);S.z=clamp(S.z,-1.56,1.58);const sp=Math.hypot(S.x-ox,S.z-oz)/Math.max(dt,1e-4);const s0=Math.floor(stride/Math.PI+.5);S.spd=Math.min(sp,1.6);return[s0,S.spd]}
function update(dt,end=true){T+=dt;if(playing&&!S.done)S.secs+=dt;
 for(const a of[...anims]){a.t+=dt/a.d;a.f(Math.min(1,a.t));if(a.t>=1){const i=anims.indexOf(a);if(i>=0)anims.splice(i,1);a.r()}}
 const sp=(x,v,to,k,c)=>v+((to-x)*k-v*c)*dt;S.vr=sp(S.roll,S.vr,S.tr,90,16);S.roll+=S.vr*dt;const tp=S.tp;S.vp=sp(S.pitch,S.vp,tp,90,16);S.pitch+=S.vp*dt;
 const r=S.roll,p=S.pitch;
 S.lvr=sp(S.lampR,S.lvr,r,22,1.3);S.lampR+=S.lvr*dt;S.lvp=sp(S.lampP,S.lvp,-p,22,1.3);S.lampP+=S.lvp*dt;
 if(S.lidHit>0&&(S.lidHit-=dt)<=0)sfx.lid();
 if(!S.end){if(S.level<=.45){slide(S.trunk,'z',p,.20,1.38,dt,1);slide(S.chair,'x',r,.40,.80,dt,.6)}if(S.shelf.x<1){slide(S.shelf,'x',r,0,1,dt,1);if(S.shelf.x>=1){sfx.click();S.shelf.x=1;S.shake=.5}}else S.shelf.v=0}
 {const v=Math.abs(S.shelf.v)*(S.shelf.x<1?1:0)+Math.abs(S.trunk.v)+Math.abs(S.chair.v)*.4;if(v>.3&&Math.random()<dt*22)puff(130+v*60,.12,Math.min(.5,v*.16),2)}
 const K=S.key;if(K){const LY=.140;if(K.y>LY+.01||K.lie<1){K.v-=11*dt;K.y+=K.v*dt;const fl=mix(.90,LY,K.lie);if(K.y<fl){K.y=fl;if(K.v<-1&&K.n<3){if(!K.n){sfx.boom();sfx.ting(1);S.shake=1.5;}else sfx.thud(.5);K.n++;K.v*=-.18}else K.v=0}if(K.n)K.lie=Math.min(1,K.lie+dt*1.7);if(K.lie>=1&&K.y<LY+.01)K.y=LY}
  if(K.lie>=1&&S.ins===0){const o={z:K.z,v:K.vz};slide(o,'z',p,S.shelf.x>=1?-.62:-.35,.60,dt,.8);K.z=o.z;K.vz=o.v;if(K.z<=-.60&&S.shelf.x>=1){S.ins=.001;sfx.ting(.6);S.tr=S.tp=0;drag.clear();tilting=null;opening()}}
  if(S.ins>0&&S.ins<2){const was=S.ins;S.ins=Math.min(2,S.ins+dt*.85);if(was<1&&S.ins>=1)sfx.click();if(was<1.9&&S.ins>=1.9)sfx.thud(1)}}
 handTick(dt);
 /* water: as long as you pour here, it falls there */
 {const run=S.jug==='hand'&&RH.tip>.93&&!S.cork;pouring=run;if(run){if(!pourT&&!(S.x>.45&&S.z>.4))walkTo={x:.66,z:.80,t:1.5,path:null};pourT+=dt;if(pourT>.35)S.level=Math.min(JUGFUL,S.level+dt*.17);if(S.level>=JUGFUL)emptied()}else pourT=0;
  /* the bottle held under the water of its own cabin: what runs in at its mouth runs in at the hole in the ceiling, and so there is always more */
  const can=S.jug==='empty'&&S.level<TOP&&!S.fin&&!S.end,want=can?dipT:0;dip+=clamp(want-dip,-1.5*dt,1.1*dt);const was=drink;drink=can&&dip>.93;if(drink!==was){sfx.plop();puff(drink?420:900,.7,.5)}
  if(drink){if((bubT-=dt)<0){bubT=.10+Math.random()*.22;hit(260+Math.random()*420,.09,.16,'sine',1.7)}S.level=Math.min(TOP,S.level+dt*mix(.16,.34,sstep(.5,1.5,S.level)));if(S.level>=TOP){dipT=0;drag.clear();tilting=null;S.tr=S.tp=0;sfx.plop()}}
  if(!picking){const lift=Math.max(0,S.level-1.40),drop=Math.max(0,lift+EYE.y-.240-(S.level-.185))*ease(dip);S.duck=Math.min(.62,drop*.66);armDn=drop-S.duck}
  const fl=run||drink?.75+S.level*.12:0;S.flow+=(fl-S.flow)*(1-Math.exp(-dt*(run||drink?6:9)));
  S.wvr=sp(S.wr,S.wvr,r,30,2.2);S.wr+=S.wvr*dt;S.wvp=sp(S.wp,S.wvp,p,30,2.2);S.wp+=S.wvp*dt;const fk=1-.75*(S.float||0);
  U.n.value.set(-Math.sin(clamp(S.wr,-.4,.4)*fk),1,-Math.sin(clamp(S.wp,-.4,.4)*fk)).normalize();U.lv.value=S.level>.003?S.level:-9;U.t.value=T%600;U.flow.value=S.flow;if(!washing())for(const r of[A,B,C2]){r.w.lv.value=U.lv.value;r.w.pk.value=0;r.w.th=0}
  if(playing)tuneBgm(S.lit,S.end?0:drink?1:sstep(.9,2.0,S.level)*.75);
  if(pourG&&AC)pourG.gain.setTargetAtTime((S.fin?Wz.q*(S.end?.12:.42):S.flow*.34),AC.currentTime,.15);if(S.flow>.4)S.shake=Math.max(S.shake,.04*S.flow)}
 S.float=sstep(1.1,1.5,S.level);S.lift=Math.max(0,S.level-1.40)+(S.float?Math.sin(T*1.3)*.012*S.float*(S.fin?0:1):0);
 if(S.jug==='room'&&S.door>=1&&!S.glow&&!focus&&!walkTo&&!picking&&((S.wall%4)+4)%4===0&&Math.abs(S.x-.10)<.42){if((asideT+=dt)>1){asideT=0;aside()}}else asideT=0;
 if(!S.fin&&!S.end){if(!full())prT=0;let t=prT;/* until you try it, it leans toward the open hand by itself */if(full()&&!prT&&!drag.size)t=.20*Math.max(0,Math.sin(T*1.7))**3;S.pr+=(t-S.pr)*(1-Math.exp(-dt*9));if(Math.abs(S.pr)<1e-4)S.pr=0;if(full()&&S.pr>1.02)finale()}
 hk=clamp(hk+dt*1.1,0,1);{const d=S.wall-S.vw;S.vw+=d*(1-Math.exp(-dt*7));if(Math.abs(d)<.002)S.vw=S.wall}
 S.lid=1-corkP;adapt+=(Math.min(1,S.lit*1.2)-adapt)*(1-Math.exp(-dt*(S.lit>.5?2.2:4)));S.shake*=Math.exp(-dt*5);U.lit.value=S.lit;U.can.value=(S.level>1.05?Math.max(0,1-(S.level-1.0)*8):1)*(1+(calm?0:.07*Math.sin(T*11)+.05*Math.sin(T*17.3)*Math.sin(T*3)));U.hole.value=S.lid*(.3+.7*S.lit);
 const[s0,spd]=move(dt);if(S.end)ending(dt);posture(dt,spd);if(washing())pourTick(dt);if(S.fin&&!S.end){S.level=Wz.v;S.shake=Math.max(S.shake,.10*Wz.q);if(Wz.land&&Wz.v===0&&Wz.pt-Wz.lt>1.5){S.level=0;S.x=S.z=0;startLoop()}}if(Math.floor(stride/Math.PI+.5)!==s0&&spd>.2&&!S.end){if(S.level>.1)puff(700+Math.random()*300,.25,.2);else{hit(95+Math.random()*20,.09,.22);puff(1400,.04,.05)}}
 if(end){buttons();settle(dt)}}
let dip=0,dipT=0,drink=false,bubT=0;const JUGFUL=.46;let pouring=false,pourT=0,asideT=0;
const mid4=new THREE.Matrix4(),s26=new THREE.Matrix4().makeScale(SC,SC,SC);
function settle(){if(!A)return;if(washing()&&!S.end)for(const r of[A,B])stateOf(r,Wz.v,Wz.th,Wz.q);pose(A);pose(B);place(A,m4.identity());mB.copy(btl).multiply(s26);place(B,mB);if(S.end){pose(C2);place(C2,mid4.copy(mB).multiply(mB))}
 const set=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.updateMatrixWorld(true)};set(bA,btl);set(bB,mid4.copy(mB).multiply(btl));bB.glass.forEach(m=>m.material.uniforms.inv.value.copy(mB).invert());
 cork.visible=twine.visible=corkOff<.9;{const c=corkAt(corkP);cork.matrixAutoUpdate=false;c.o.y-=corkOff*corkOff*1.3;cork.matrix.compose(c.o,c.Q,V(1,1,1));cork.updateMatrixWorld(true);const k=Math.round(corkP*200)+corkW+corkOff*9+S.pr*7;if(k!==twK){twK=k;tie(c)}set(twine,btl)}
 /* what the hand holds follows the fingers; out of their way, it lies in the palm */
 const kind=S.end?null:having()==='key'?'key':S.jug==='hand'||S.jug==='done'?'jug':null;iKey.visible=kind==='key'&&(!picking||S.found);iJug.visible=kind==='jug';stream.visible=false;const e=body.quaternion.clone().multiply(q0.setFromAxisAngle(V(0,1,0),Math.PI));
 if(iKey.visible){const c=arm.R.curl.clone().applyQuaternion(RH.q),n=arm.R.p.clone().applyQuaternion(RH.q),f=arm.R.f.clone().applyQuaternion(RH.q),pinP=RH.at.clone().addScaledVector(upA(),-KG),pal=V().setFromMatrixPosition(sk.by['finger4-1.R'].matrixWorld).addScaledVector(n,.021).addScaledVector(f,.004).addScaledVector(c,-.004),qp=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V().crossVectors(c,n),c,n)),k=RH.tuck,q=e.clone().slerp(q0.setFromRotationMatrix(btl),Math.abs(RH.x)<.02?1-sstep(.02,.08,RH.y):0);
  if(Math.abs(RH.x)<.02&&RH.y<.03&&!RH.ok){const m=neck0(),a=1-sstep(.012,.03,RH.y);pinP.lerp(off(m,0,RH.y-KG),a)}iKey.matrixAutoUpdate=false;iKey.matrix.compose(pinP.lerp(pal,k),q.slerp(qp,k),V(1,1,1));iKey.updateMatrixWorld(true)}
 if(iJug.visible){const q=e.multiply(q1.setFromAxisAngle(V(0,0,1),RH.tip*1.0));iJug.matrixAutoUpdate=false;iJug.matrix.compose(RH.at.clone().sub(V(.098,.125,0).multiplyScalar(JS).applyQuaternion(q)),q,V(JS,JS,JS));iJug.updateMatrixWorld(true);
  if(pouring){stream.visible=true;const tip=V(-.066,.226,0).applyMatrix4(iJug.matrix),m=wq(0,.10,0),L=Math.max(.02,tip.y-m.y);stream.matrixAutoUpdate=false;stream.matrix.compose(V(mix(tip.x,m.x,.6),tip.y,mix(tip.z,m.z,.6)),q1.identity(),V(1,L*Math.min(1,pourT*5+.2),1));stream.updateMatrixWorld(true)}}
 /* the world outside the cabin's bottle is this one, 26 times as large */
 if(S.end||S.pr>.3){big.inv.value.copy(mB);mid4.copy(mB).invert();set(big,mid4);set(gG,mid4.multiply(btl));gG.glass.forEach(m=>m.material.uniforms.inv.value.copy(mB))}}
let twK=-1;
/* a string from the neck to the cork */
function tie(c){const I=btl.clone().invert(),e=V(0,.028,0).applyQuaternion(c.Q).add(c.o).applyMatrix4(I),a=V(e.x,0,e.z);if(a.length()<.004)a.set(0,0,1);a.normalize().multiplyScalar(.0172);a.y=.1335;const m=a.clone().lerp(e,.5);m.y-=.010*(1-corkP);m.addScaledVector(V(a.x,0,a.z).normalize(),.010);twine.children[0].geometry.dispose();twine.children[0].geometry=dress(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a,m,e]),14,.0009,5),[.75,.62,.42])}

/* ---------- the pouring: water that keeps its level while the bottle goes over, runs out at the mouth, falls, breaks on the palm; and you in it ----------
   One small simulation, in the measure of the bottle you hold. The picture above shows the same thing 26 times as large. */
const GF=1.25,ALL={v:0,th:0,thv:0,q:0,ql:0,t:0,pt:-1,go:0,land:0,H:[]},Wz={...ALL};
const upIn=(th,o)=>{const a=((Math.round(S.vw)%4)+4)%4*Math.PI/2;return o.set(0,1,0).applyAxisAngle(V(0,0,1),th).applyAxisAngle(V(0,1,0),-a)};
/* how high it stands, measured along "up", when so much of it is in a room leaning like that */
function brim(n,v){const s=Math.hypot(n.x,n.z),c=n.y,A_=v*2*W;let lo=-W*s+Math.min(0,H*c),hi=W*s+Math.max(0,H*c);const N=48;for(let k=0;k<17;k++){const m=(lo+hi)/2;let a=0;
  if(Math.abs(c)>s){for(let i=0;i<N;i++){const x=-W+(i+.5)*2*W/N,y=(m-s*x)/c;a+=c>0?clamp(y,0,H):H-clamp(y,0,H)}a*=2*W/N}else{for(let i=0;i<N;i++){const y=(i+.5)*H/N,x=(m-c*y)/s;a+=clamp(x,-W,W)+W}a*=H/N}
  if(a<A_)lo=m;else hi=m}return(lo+hi)/2}
function fillRoom(w_,v,th,foam=0){w_.lv.value=v>.012?Math.max(v,.02):-9;w_.pk.value=v>.012||th>.01?1:0;w_.fo.value=foam;w_.v=v;const n=upIn(th,V());w_.pl.value.set(n.x,n.y,n.z,v>.012?brim(n,v):-99)}
const lying=w_=>w_.pk.value>.5&&w_.th>.01;

const jet={};
function makeJets(){const env=fill(ENV,HD),RN=44,SEG=12;
 const mat=()=>new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:2,vertexShader:`attribute vec2 fl;attribute vec3 nn;varying vec3 N,E;varying vec2 F;varying float g;void main(){vec4 w=modelMatrix*vec4(position,1.);N=mat3(modelMatrix)*nn;E=cameraPosition-w.xyz;F=fl;g=uv.x;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`${env}${TONE}uniform float t;varying vec3 N,E;varying vec2 F;varying float g;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float w=10.;return mix(mix(h(vec2(mod(i.x,w),i.y)),h(vec2(mod(i.x+1.,w),i.y)),f.x),mix(h(vec2(mod(i.x,w),i.y+1.)),h(vec2(mod(i.x+1.,w),i.y+1.)),f.x),f.y);}
  void main(){if(F.y<.004)discard;float a=ns(vec2(g*10.,F.x*9.)),b=ns(vec2(g*10.+3.,F.x*23.));vec3 e=normalize(E),n=normalize(N+(vec3(a,b,a*b)-.45)*.9);if(dot(n,e)<0.)n=reflect(n,e);
   float f=.03+.97*pow(1.-max(dot(n,e),0.),3.);vec3 P=vec3(0.,1.3,.6),r=reflect(-e,n);vec3 c=env(P,r,.10)*(f*1.5+.05)+env(P,normalize(-e+n*-.35),.35)*vec3(.62,.86,.80)*.55;float s=smoothstep(.62,.95,a*.55+b*.55);c=c*vec3(.72,1.,.97)+vec3(.007,.034,.034)*(.06+lit)*(1.-.5*f);c+=vec3(.80,.90,.87)*s*(.02+lit*.13);
   float thin=1.-smoothstep(.0,.35,F.y);if(a*.6+b*.4<thin*.62)discard;gl_FragColor=vec4(tone(c),clamp(.30+f*.55+s*.35,0.,.93));}`});
 const tube=()=>{const n=RN*(SEG+1),g=new THREE.BufferGeometry(),ix=[];for(const[k,s]of[['position',3],['nn',3],['fl',2],['uv',2]])g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(n*s),s).setUsage(THREE.DynamicDrawUsage));for(let i=0;i<RN;i++)for(let j=0;j<=SEG;j++)g.attributes.uv.setXY(i*(SEG+1)+j,j/SEG,i/RN);
  for(let i=0;i<RN-1;i++)for(let j=0;j<SEG;j++){const a=i*(SEG+1)+j,b=a+SEG+1;ix.push(a,b,a+1,b,b+1,a+1)}g.setIndex(ix);return g};
 /* pts: [position, radius, how much, what part of the water it is] from the source on */
 jet.lay=(g,pts)=>{const p=g.attributes.position,nn=g.attributes.nn,f=g.attributes.fl,m=pts.length;let sd=V(0,0,1);for(let i=0;i<RN;i++){const q=pts[Math.min(i,m-1)],a=pts[Math.max(0,Math.min(i,m-1)-1)][0],b=pts[Math.min(m-1,i+1)][0],d=b.clone().sub(a);if(d.lengthSq()<1e-12)d.set(0,-1,0);d.normalize();sd=sd.addScaledVector(d,-sd.dot(d)).normalize();const up=V().crossVectors(d,sd);
   for(let j=0;j<=SEG;j++){const t=j/SEG*6.2832,k=i*(SEG+1)+j,x=Math.cos(t),y=Math.sin(t),r=i<m?q[1]*(1+.13*Math.sin(t*2+q[3]*31)+.08*Math.sin(t*3-q[3]*47)):0;nn.setXYZ(k,sd.x*x+up.x*y,sd.y*x+up.y*y,sd.z*x+up.z*y);p.setXYZ(k,q[0].x+nn.getX(k)*r,q[0].y+nn.getY(k)*r,q[0].z+nn.getZ(k)*r);f.setXY(k,q[3],i<m?q[2]:0)}}
  p.needsUpdate=nn.needsUpdate=f.needsUpdate=true};
 jet.main=tube();jet.run=[0,1,2,3].map(tube);
 /* the water lying in the palm */{const g=new THREE.SphereGeometry(1,28,14);g.setAttribute('nn',g.attributes.normal.clone());const n=g.attributes.position.count,f=new Float32Array(n*2);for(let i=0;i<n;i++){f[i*2]=g.attributes.position.getX(i)*.5+g.attributes.position.getZ(i)*.3;f[i*2+1]=1}g.setAttribute('fl',new THREE.BufferAttribute(f,2));jet.pool=g}
 jet.N=260;jet.d=[...Array(jet.N)].map(()=>({p:V(),v:V(),l:0,s:0}));{const g=jet.drops=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(jet.N*3),3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('s',new THREE.BufferAttribute(new Float32Array(jet.N),1).setUsage(THREE.DynamicDrawUsage))}
 const dropMat=k=>new THREE.ShaderMaterial({uniforms:{...U,vh:VH,k:{value:k}},transparent:true,depthWrite:false,vertexShader:'attribute float s;uniform float vh,k;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float z=s*k*vh*projectionMatrix[1][1]/max(-m.z,.001);gl_PointSize=clamp(z,1.2,26.);a=s>0.?min(1.,z/1.2):0.;}',
  fragmentShader:`${TONE}uniform float lit;varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.||a<.02)discard;float hi=1.-smoothstep(.0,.16,dot(p-vec2(-.3,-.35),p-vec2(-.3,-.35)));vec3 c=vec3(.42,.58,.55)*(.03+lit*(.09-.05*r))+vec3(1.,.9,.75)*hi*(.05+lit*.5);gl_FragColor=vec4(tone(c),a*(.60+hi*.4)*(1.-smoothstep(.55,1.,r)));}`});
 jet.group=k=>{const g=new THREE.Group(),m=mat();g.flow=[];for(const q of[jet.main,...jet.run]){const o=new THREE.Mesh(q,m);o.renderOrder=9;g.flow.push(o);g.add(o)}g.pool=new THREE.Mesh(jet.pool,m);g.pool.renderOrder=9;g.pool.matrixAutoUpdate=false;g.add(g.pool);const d=new THREE.Points(jet.drops,dropMat(k));d.renderOrder=21;g.add(d);for(const o of g.children)o.frustumCulled=false;g.visible=false;return g}}

/* out at the mouth: from where, and how fast */
const lipDir=()=>V(0,1,0).transformDirection(btl),lipLow=()=>{const n=lipDir(),d=V(0,-1,0);return d.addScaledVector(n,-d.dot(n)).normalize()};
function shoot(q){const a=lipDir(),o=wq(0,.1515,0).addScaledVector(lipLow(),.0075*(1-q)),to=RH.at.clone(),d=to.sub(o),h=Math.hypot(d.x,d.z),ah=Math.hypot(a.x,a.z);let v=.22;if(ah>.3){const k=2*(h*a.y/ah-d.y)/GF;if(k>0)v=clamp(h/ah/Math.sqrt(k),.10,.42)}return{o,v:a.multiplyScalar(v*mix(.45,1,q))}}
const at=(s,t)=>s.o.clone().addScaledVector(s.v,t).add(V(0,-GF*t*t/2,0));
const past=t=>{const H=Wz.H,x=Wz.t-t;for(let i=H.length-1;i>0;i--)if(H[i-1].t<=x)return H[i-1];return null};
/* the hand, as something water breaks on */
const onPalm=p=>{const d=p.clone().sub(RH.at);return d.y<.001&&d.y>-.03&&Math.hypot(d.x,d.z)<.052};
const drop=(p,v,s,l)=>{const d=jet.d[jet.i=((jet.i||0)+1)%jet.N];d.p.copy(p);d.v.copy(v);d.s=s;d.l=l};
const rnd=k=>(Math.random()-.5)*2*k;
function flow(dt){const W_=Wz,q=W_.q;W_.t+=dt;/* you sink as the water in your own cabin falls: what is in the air comes along */{const b=body.position,m=W_.b?b.clone().sub(W_.b):V();W_.b=b.clone();if(m.lengthSq()>0){for(const h of W_.H)h.o.add(m);for(const H of W_.R||[])for(const h of H)h.o.add(m);for(const d of jet.d)d.p.add(m);if(W_.exit)W_.exit.o.add(m)}}const s=shoot(clamp(q*1.1,0,1));W_.H.push({t:W_.t,q,...s});while(W_.H.length>90)W_.H.shift();
 /* the main fall */
 let hit=null,T1=.62;for(let t=.02;t<.62;t+=.02){const h=past(t);if(!h)continue;if(onPalm(at(h,t))){T1=t;hit=at(h,t);W_.hq=h.q;break}}
 const pts=[],fat=r=>.0118*Math.sqrt(clamp(r,0,1.15)),low=lipLow();for(let i=0;i<5;i++){const y=mix(.100,.1515,i/5),r=fat(q);pts.push([wq(0,y,0).addScaledVector(low,Math.max(0,.0125-r)),r,q>.01?1:0,(W_.t*.9)-(i-5)*.012])}
 for(let i=0;i<39;i++){const t=T1*i/38,h=past(t);if(!h){pts.push([pts[pts.length-1][0],0,0,0]);continue}const p=at(h,t),sp=Math.hypot(h.v.x,h.v.y-GF*t,h.v.z),r=fat(h.q)*Math.sqrt(Math.min(1,(h.v.length()+.06)/(sp+.06)))*(1+.16*Math.sin(h.t*37)+.10*Math.sin(h.t*71));pts.push([p,Math.max(0,r),h.q>.01?clamp(h.q*4,0,1)*(hit?1:1-sstep(.3,.62,t)):0,h.t*.9+i*.002])}
 jet.lay(jet.main,pts);
 /* over the hand and off its edges */
 const land=hit?W_.hq:0;W_.ql+=(land-W_.ql)*(1-Math.exp(-dt*(land>W_.ql?9:2.6)));const f=arm.R.f.clone().applyQuaternion(RH.q),c=arm.R.curl.clone().applyQuaternion(RH.q),n=arm.R.p.clone().applyQuaternion(RH.q);W_.R??=[[],[],[],[]];
 [[.004,.040,.9],[-.004,-.041,1],[.050,.012,.7],[-.052,.010,.6]].forEach(([a,b,k],i)=>{const H=W_.R[i],o=RH.at.clone().addScaledVector(f,a).addScaledVector(c,b).addScaledVector(n,-.010),out=f.clone().multiplyScalar(a).addScaledVector(c,b).normalize().multiplyScalar(.05);H.push({t:W_.t,q:Math.max(0,W_.ql*k*(1+.5*Math.sin(W_.t*9+i*2))-.05),o,v:out});if(H.length>70)H.shift();const P_=[];for(let j=0;j<44;j++){const t=.55*j/43,x=W_.t-t;let h=null;for(let m=H.length-1;m>=0;m--)if(H[m].t<=x+1e-6){h=H[m];break}if(!h){P_.push([o,0,0,0]);continue}const r=.0062*Math.sqrt(h.q)*(1-.45*t/.55)*(1+.25*Math.sin(h.t*53+i));P_.push([at(h,t),r,h.q>.01?clamp(h.q*5,0,1)*(1-sstep(.25,.55,t)):0,h.t*1.3+i])}jet.lay(jet.run[i],P_)});
 /* drops: thrown up where it breaks, and shed by the fall */
 const many=(r)=>{let n=r*dt;return Math.floor(n)+(Math.random()<n%1?1:0)};
 if(hit&&land>.03)for(let i=many(150*land);i--;){const a=Math.random()*6.283,b=.05+Math.random()*.16;drop(hit,V(Math.cos(a)*b,.10+Math.random()*.26,Math.sin(a)*b),.0008+Math.random()**3*.0022,.7)}
 for(let i=many(46*q);i--;){const t=.05+Math.random()*.25,h=past(t);if(h&&h.q>.05&&t<T1){const v=h.v.clone();v.y-=GF*t;drop(at(h,t),v.add(V(rnd(.035),rnd(.035),rnd(.035))),.0008+Math.random()**2*.0022,.7)}}
 if(W_.ql>.02)for(let i=many(20*W_.ql+(q<.02?6:0));i--;)drop(RH.at.clone().addScaledVector(f,rnd(.05)).addScaledVector(c,(Math.random()<.5?-1:1)*.040).addScaledVector(n,-.012),V(rnd(.02),0,rnd(.02)),.0009+Math.random()*.0014,.8);
 const P=jet.drops.attributes.position,Z=jet.drops.attributes.s;jet.d.forEach((d,i)=>{if(d.l>0){d.l-=dt;d.v.y-=GF*dt;d.p.addScaledVector(d.v,dt)}P.setXYZ(i,d.p.x,d.p.y,d.p.z);Z.setX(i,d.l>0?d.s*Math.min(1,d.l*6):0)});P.needsUpdate=Z.needsUpdate=true;
 const pk=clamp(W_.ql*1.6,0,1);for(const g of[items.wash,big.wash]){g.pool.visible=pk>.03;g.pool.matrix.compose(RH.at.clone().addScaledVector(n,-.0035),q1.setFromUnitVectors(V(0,1,0),n),V(.034*pk,.0035,.030*pk));g.pool.matrixWorld.multiplyMatrices(g.matrixWorld,g.pool.matrix)}}

/* one step of all of it. full: how far it is to be emptied (0 not at all) */
function pourTick(dt){const Z=Wz;if(!S.fin)Z.b=null;/* the water comes after: it swings past level and back */const a=(S.pr-Z.th)*150-Z.thv*9;Z.thv+=a*dt;Z.th+=Z.thv*dt;if(S.pr===0&&Math.abs(Z.th)<.002&&Math.abs(Z.thv)<.01)Z.th=Z.thv=0;
 if(!S.fin)Z.v=S.level;let q=0;
 if(S.fin&&Z.v>0){const n=upIn(Z.th,V()),c=brim(n,Z.v),s=Math.hypot(n.x,n.z),lip=n.y*MOUTH-s*.36,head=c-lip+1.5*sstep(1.55,1.95,S.pr);if(head>0){q=Math.sqrt(Math.min(1,head/1.5))*Math.min(1,Z.v/.30+.12);/* air has to come in as water goes out */Z.gl=(Z.gl||0)+dt*(4.4+Math.sin(Z.t*2.3));q*=1-.34*Math.max(0,Math.sin(Z.gl*6.283))*sstep(.5,1.2,Z.v)}}
 Z.q+=(q-Z.q)*(1-Math.exp(-dt*14));if(Z.v>0&&S.fin){Z.v=Math.max(0,Z.v-dt*Z.q*.78);if(Z.v<.02)Z.v=0}
 if(Z.q>.02){const c=Math.floor(Z.gl||0);if(c!==Z.gc){Z.gc=c;if(Z.v>.3)hit(150+Math.random()*90,.13,.22*(S.end?.4:1),'sine',1.9)}}
 if(S.fin){flow(dt);if(!Z.go&&Z.q>.30)Z.go=1;if(Z.go&&Z.pt<SW+9){const was=Z.pt<0?0:Z.pt;Z.pt=was+dt;if(was<SW&&Z.pt>=SW){sfx.plop();puff(900,.4,.4)}pt2m(Z)}}}

/* ---------- you, in it. Three stretches: carried to the hole, through the neck, and down with the water into the palm ---------- */
const SW=1.75,THRU=.24;let limp,limpSk,limpB=[];
function makeLimp(){limp=body.clone(true);const by={};limp.traverse(o=>{if(o.isBone)by[o.name]=o});limpB=sk.bones.map(b=>by[b.name]);limpB.by=by;limpSk=new THREE.Skeleton(limpB,sk.skel.boneInverses.map(m=>m.clone()))}
const bend=(n,x,y,z,a)=>limpB.by[n].quaternion.multiply(q0.setFromAxisAngle(V(x,y,z).normalize(),a));
function pt2m(Z,rest,out){/* where the body goes, as a change of the cabin's frame -> world */
 const F=body.position,half=.85,C0=V(F.x,F.y+half,F.z),t=rest?99:Z.pt,q0_=new THREE.Quaternion().setFromRotationMatrix(btl),n=upIn(Z.th,V()),id=new THREE.Quaternion();
 /* afloat: upright in the water, not in the room */
 const fl=rest?0:(S.end?1-0:1)*sstep(.03,.9,Z.th)*(S.end?sstep(0,.5,t):1),c=Z.v>.02?brim(n,Z.v):-9,ctr=V(0,1.35,0),sf=ctr.clone().addScaledVector(n,c-n.dot(ctr)-.50);sf.set(clamp(sf.x,-1.25,1.25),clamp(sf.y,.62,1.95),clamp(sf.z,-1.25,1.25));
 const qf=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),n),p=C0.clone().lerp(sf,fl),q=id.clone().slerp(qf,fl*.62);let g=0,crouch=0;const swim=rest?0:clamp(sstep(.1,1.1,Z.th)*(S.end?sstep(0,.4,t):1),0,1);let lm=swim;
 if(t>0){const k=clamp(t/SW,0,1),e=k*k*(.35+.65*k);/* drawn to the hole, slowly, then not slowly at all; the head goes first */const hole=V(0,2.55-half*.55,0);p.lerp(hole,sstep(0,1,e**.8)).add(V(Math.sin(t*3.1)*.07,Math.sin(t*4.3)*.05,Math.cos(t*2.7)*.07).multiplyScalar((1-e)*Math.min(1,t*2)));q.slerp(id,sstep(.15,.9,e));q.multiply(q1.setFromAxisAngle(V(0,1,0),Math.sin(t*2.6)*.5*(1-e)*Math.min(1,t*2)+e*e*.8)).multiply(q1.setFromAxisAngle(V(1,0,0),.28*Math.sin(t*3.7)*(1-e)*Math.min(1,t*2)))}
 const inside=mB.clone(),P=p.clone().applyMatrix4(inside),Q=q0_.clone().multiply(q);
 if(t>SW){const s=Z.exit||(Z.exit=shoot(1)),a=wq(0,(2.55-half*.55)*SC,0),u=clamp((t-SW)/THRU,0,1);P.lerpVectors(a,s.o,u*(.45+.55*u));
  if(t>SW+THRU){const fall=t-SW-THRU,feet=RH.at.clone().add(V(0,half*SC-.002,0)),ty=Math.max(.02,2*(s.v.y+Math.sqrt(Math.max(0,s.v.y**2+2*GF*(s.o.y-feet.y))))/(2*GF)),k=clamp(fall/ty,0,1);P.copy(at(s,Math.min(fall,ty)));const e=at(s,ty);P.x+=(feet.x-e.x)*k;P.z+=(feet.z-e.z)*k;
   const up=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),S.yaw);Q.slerp(up,sstep(.05,1,k));if(k>=1){const L=fall-ty;P.copy(feet);crouch=Math.exp(-Math.max(0,L-.35)*2.4)*sstep(0,.10,L);lm=0;g=L;if(!Z.land&&!rest){Z.land=1;Z.lt=t;sfx.drip(1);puff(300,.25,.5);hit(140,.18,.5)}Q.multiply(q1.setFromAxisAngle(V(1,0,0),.42*crouch)).multiply(q1.setFromAxisAngle(V(0,0,1),.10*Math.sin(L*7)*Math.exp(-L*1.8)))}}}
 if(t>SW+THRU)lm=Math.max(0,1-(crouch>0||g>0?1:0));
 /* its own limbs */limp.position.copy(body.position);limp.quaternion.copy(body.quaternion);limpB.forEach((b,i)=>{b.position.copy(sk.bones[i].position);b.quaternion.copy(sk.bones[i].quaternion)});
 if(lm>.001){const w_=T*7.5,b=lm;for(const[s,o]of[['L',0],['R',3.1]]){bend('upperleg01.'+s,1,0,0,b*(.10-.42*Math.sin(w_+o)));bend('upperleg01.'+s,0,0,1,b*(s==='L'?1:-1)*.10);bend('lowerleg01.'+s,1,0,0,b*(.35+.35*Math.sin(w_+o-1.2)));bend('foot.'+s,1,0,0,b*.6)}
  /* the free arm looks for something to hold */const A_=limpB.by['upperarm01.R'],B_=limpB.by['lowerarm01.R'],k=b*.85;A_.quaternion.slerp(id,k);B_.quaternion.slerp(id,k);bend('upperarm01.R',0,0,1,k*(-.55+.35*Math.sin(w_*.8)));bend('upperarm01.R',1,0,0,k*.5*Math.sin(w_*.63));bend('lowerarm01.R',1,0,0,-k*(.4+.3*Math.sin(w_*.9)));bend('head',1,0,0,-b*.25);bend('head',0,1,0,b*.3*Math.sin(w_*.4))}
 if(crouch>.001){const kn=crouch*1.05,d=.40*(1-Math.cos(kn));limpB.by.root.position.y-=d;for(const s of['L','R']){bend('upperleg01.'+s,1,0,0,-kn*.95);bend('lowerleg01.'+s,1,0,0,kn*1.9);bend('foot.'+s,1,0,0,-kn*.95)}}
 limp.updateMatrixWorld(true);limpSk.update();
 X.compose(P,Q,V(SC,SC,SC)).multiply(m4.makeTranslation(-C0.x,-C0.y,-C0.z));return X}
/* put that body into the picture. lift: seen in the larger bottle, 26 times as large */
function putMe(rest,room_,lift){pt2m(Wz,rest);const put=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.matrixWorld.copy(m);for(const c of o.children)c.matrixWorld.copy(m)};
 const w_=tiny.w;/* the same water, as the body meets it */if(!rest&&(Wz.pt<SW)&&room_.w.pk.value>.5){const M=mB.clone().invert().multiply(X),n=V(room_.w.pl.value.x,room_.w.pl.value.y,room_.w.pl.value.z),o=V().applyMatrix4(M),c=room_.w.pl.value.w-n.dot(o),ni=n.clone().transformDirection(M.clone().invert());w_.pl.value.set(ni.x,ni.y,ni.z,c);w_.lv.value=room_.w.lv.value;w_.pk.value=1}else{w_.lv.value=-9;w_.pk.value=0}
 if(lift)X.premultiply(mid4.copy(mB).invert());put(tiny,X);put(bB,mid4.copy(X).multiply(btl));bB.glass.forEach(m=>m.material.uniforms.inv.value.copy(X).invert());tiny.inv.value.copy(X).invert();room_.o.me.visible=false;tiny.visible=true}
/* back to where they belong */
const homeB=()=>{tiny.visible=false;bB.matrix.copy(mB).multiply(btl);bB.updateMatrixWorld(true)};
/* ---------- the way out: out of the bottle, onto a hand; and whoever holds out that hand is standing on one too ----------
   X takes you to the small one on your palm. The view goes back along the one spiral that X itself describes, so the
   picture at the end of a turn is the picture at its beginning. Nobody does anything: all of them stand there, at the same time. */
const LOOP=6.6;let gG,spin=null;const X=new THREE.Matrix4(),cL=new THREE.PerspectiveCamera(20,1,.1,200);
function startLoop(){S.end={t:0,p:0,u:0,n:0,k:-1};spin=null}
/* it sets off gently and never quite stops again; a little slower where the palm is near */
function ending(dt){const E=S.end;E.t+=dt;S.tr=S.tp=0;E.p+=dt/LOOP*sstep(0,1.6,E.t);E.n=Math.floor(E.p);const k=E.p-E.n;E.u=k-.105*Math.sin(k*6.28318);if(E.k!==E.n&&k>.10){E.k=E.n;note(E.n)}
 if(!E.done&&E.p>2.02){E.done=1;finish()}}
/* each turn a chord, always rising, always the same */
function note(){if(!AC)return;[130.8,196,261.6,392,523.3].forEach((f,i)=>{const t=AC.currentTime+i*.32,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+1);g.gain.linearRampToValueAtTime(0,t+4.6);o.connect(g).connect(out);o.start(t);o.stop(t+4.8)})}
let tiny;
const facing=d=>new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(d,V(),V(0,1,0)));
function drawLoop(cut){const E=S.end;
 if(!spin){pt2m(Wz,true);const x=X.clone(),xi=x.clone().invert(),p=V();for(let i=0;i<16;i++)p.applyMatrix4(x);const o=V(),r=new THREE.Quaternion(),s=V();x.decompose(o,r,s);r.normalize();const bq=new THREE.Quaternion().setFromRotationMatrix(btl),d0=cD.position.clone().applyMatrix4(mB).sub(p),D=d0.length()*K26,q0_=bq.multiply(cD.quaternion);
  /* one turn: 26 times as far away, and half round, since the small one looks back at you */spin={x,xi,p,D,a:Math.atan2(d0.x,d0.z),da:0,e:Math.asin(d0.y/d0.length()),r:facing(d0).invert().multiply(q0_)};const d1=d0.clone().applyQuaternion(r.invert());let a=Math.atan2(d1.x,d1.z)-spin.a;a-=Math.round(a/6.28318)*6.28318;if(Math.abs(a)>.3&&a>0!==SIDE>0)a+=SIDE*6.28318;spin.da=a}
 const u=E.u,s=K26**(u-1),a=spin.a+spin.da*(u),e=spin.e+RISE*Math.sin(u*Math.PI)**2,D=spin.D*s,d=V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
 cL.aspect=cD.aspect;cL.fov=cD.fov;cL.near=D*.30;cL.far=60+140*s;cL.updateProjectionMatrix();cL.position.copy(d).multiplyScalar(D).add(spin.p);cL.quaternion.copy(facing(d)).multiply(spin.r);/* half way, look toward the one who stands there */cL.quaternion.premultiply(q0.setFromAxisAngle(V(0,1,0),-.21*Math.sin(u*Math.PI)**2));cL.updateMatrixWorld(true);
 /* three sizes at once: the small one, you, and the one whose hand you stand on, each with a bottle and the empty cabin in it */
 const far=u>.25,m=new THREE.Matrix4();self.dist.value=D;tiny.dist.value=D*K26;big.dist.value=D*SC;B.dist.value=D*K26;A.dist.value=D;C2.dist.value=D*K26*K26;
 for(const q of[A,B,C2]){stateOf(q,0,POURED);pose(q)}place(B,mB);place(A,m.copy(spin.xi).multiply(mB));place(C2,m.copy(spin.x).multiply(mB));coarse(A,false);coarse(B,u>.5);coarse(C2,true);for(const q of[A,B,C2])cutWalls(q,cut);
 putMe(false,B);tiny.emi.copy(LIFT).multiplyScalar(E.n?0:1-u);C2.o.me.visible=A.o.me.visible=false;put_(self,m.identity());self.inv.value.identity();put_(big,spin.xi);big.inv.value.copy(spin.x);put_(gG,m.copy(spin.xi).multiply(btl));gG.glass.forEach(g=>g.material.uniforms.inv.value.copy(spin.x));
 self.visible=bA.visible=items.visible=B.g.visible=true;C2.g.visible=!far;A.g.visible=big.visible=gG.visible=far;items.wash.visible=!E.n;big.wash.visible=false;port(rD);R.setScissor(rD[0],h-rD[1]-rD[3],rD[2],rD[3]);R.setScissorTest(true);R.render(scene,cL);R.setScissorTest(false);
 self.visible=big.visible=gG.visible=C2.g.visible=false;A.g.visible=A.o.me.visible=C2.o.me.visible=true;tiny.emi.copy(LIFT);homeB();A.dist.value=B.dist.value=tiny.dist.value=0;place(A,m.identity())}
const RISE=.12,LIFT=V(.007,.0075,.009),put_=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.updateMatrixWorld(true)};let self;
const SIDE=-1;

/* ---------- which bottle this was: one number, counted across everyone who has got out ---------- */
const TGX=window.TG,rec=TGX?TGX.game('bottle',{title:'瓶の中の、この部屋',order:'low',auto:false,rank:s=>Math.max(1,Math.round(s)),unrank:s=>s,format:s=>`${Math.floor(s/60)}分${Math.floor(s%60)}秒`}):null;
const LIVE=location.hostname==='tgarashigames.com',COL='mg_bottleout',num=v=>v.toLocaleString('ja-JP');let before=null,mine=null;
async function lastOut(){const q=await TGX.backend.top(COL,1,false);return q.length?q[0].score:0}
const carve=v=>{number=v};let number=0;
if(LIVE&&TGX)lastOut().then(v=>{before=v;carve(v)}).catch(()=>{});
async function finish(){if(S.done)return;S.done=true;rec?.finish(S.secs);const s=S;if(LIVE&&TGX){try{const wait=new Promise((_,n)=>setTimeout(n,4000));mine=await Promise.race([(async()=>{const v=await lastOut()+1;await TGX.backend.add(COL,'脱出',v,false);return v})(),wait])}catch(e){mine=null}}if(s!==S)return;
 $('eh').textContent=mine?`${num(mine)}本目の瓶から、出ました`:'瓶から、出ました';$('et').textContent=`${Math.floor(S.secs/60)}分${Math.floor(S.secs%60)}秒`;$('ec').hidden=!mine;$('share').hidden=!rec;$('end').hidden=false}
$('share').onclick=()=>{let c=null;try{/* the picture to keep: one of them on the palm, wherever the view is now */const E=S.end,was=E?.u;if(E)E.u=0;render();if(E)E.u=was;c=document.createElement('canvas');c.width=1200;c.height=675;const g=c.getContext('2d'),k=Math.max(1200/cv.width,675/cv.height),dh=cv.height*k,top=w/h<1?-(rD[3]/h*dh-675)*.38:(675-dh)/2;g.drawImage(cv,(1200-cv.width*k)/2,Math.min(0,Math.max(675-dh,top)),cv.width*k,dh);const q=g.createLinearGradient(0,330,0,675);q.addColorStop(0,'rgba(10,8,12,0)');q.addColorStop(1,'rgba(10,8,12,.8)');g.fillStyle=q;g.fillRect(0,0,1200,675);g.fillStyle='#fff6e6';g.textAlign='center';g.font='700 62px "Shippori Mincho",serif';g.fillText($('eh').textContent,600,560);g.font='500 30px "Shippori Mincho",serif';g.fillText('瓶の中の、この部屋｜とうがらしGAMES',600,622)}catch(e){c=null}
 rec?.share(mine?`あなたは、${num(mine)}本目の瓶から出ました。`:'瓶の中から、出ました。',c&&{image:c})};

/* ---------- leaving and coming back ---------- */
const SAVE='bottle-room7';let saveT=0;function forget(){try{localStorage.removeItem(SAVE);localStorage.removeItem('bottle-room');localStorage.removeItem('bottle-room2');localStorage.removeItem('bottle-room3');localStorage.removeItem('bottle-room4');localStorage.removeItem('bottle-room5');localStorage.removeItem('bottle-room6')}catch(e){}}
const calmNow=()=>!busy&&(S.lit===1||!S.lit&&S.lamp1)&&!S.fin&&!corkBusy&&!picking&&!pouring&&dip<.01&&S.pr<.3&&S.jug!=='done'&&(S.ins===0||S.ins===2&&S.door===1&&!S.glow)&&(!S.key||S.key.lie>=1);
function keep(dt){if((saveT+=dt)<1.5)return;saveT=0;if(playing&&calmNow())try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
let old=null;try{old=JSON.parse(localStorage.getItem(SAVE)||'null')}catch(e){}if(!(old&&old.trunk&&old.seen))old=null;

/* ---------- loop ---------- */
let lastT=0,acc=0,n=0;
function frame(t){if(!manual)requestAnimationFrame(frame);const dt=Math.min(.05,(t-lastT)/1000||.016);const raw=t-lastT;lastT=t;if(document.hidden)return;let d=dt;while(d>1e-4){const s=Math.min(d,1/60);d-=s;update(s,d<=1e-4)}keep(dt);
 /* draw only when something has moved; the candle alone is worth twelve pictures a second */
 const moving=S.end||anims.length||walkTo||S.flow>.01||S.level>.01||RH.k>0&&RH.k<1||S.pr!==0||dip>0&&dip<1||RH.ok>0||fk>0&&fk<1||hk>0&&hk<1||S.shake>.02,k=[S.roll,S.pitch,S.vw,S.x,S.z,S.yaw,S.look,S.lampR,S.lampP,S.trunk.z,S.shelf.x,S.chair.x,RH.x*5,RH.y*5,RH.tip,corkP,adapt,gait,w,innerWidth,innerHeight,ratio].map(v=>Math.round(v*900)).join()+(S.key?.y??'')+(S.key?.z??'');
 since+=raw;if(!moving&&k===last_&&since<83)return;const full=since<40;last_=k;since=0;render();
 if(raw<200&&full){acc+=raw;if(++n===40){const a=acc/n;acc=n=0;if(a>21&&a<29||a>38){ratio=Math.max(Math.min(DPR,fit(4e5)),ratio*.85)}}}}
let since=0,last_='';
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
const begin=()=>{audio();startBgm();playing=true;rec?.start();$('title').classList.add('off');$('bar').classList.add('on');$('pad').classList.add('on');};
$('start').onclick=()=>{if(old){S=Object.assign(fresh(),old,{tr:0,tp:0,flash:0,shake:0});corkP=S.cork}begin()};$('fresh').onclick=()=>{old=null;forget();begin()};
async function boot(){HD=await track(unpack());for(const m of HD.mesh)if(m.g==='key'){m.m='gold';m.geo=keyShape(22);m.lod=keyShape(8)}else if(m.g==='jug')m.m='gold';makeSkeleton();measure();shadowCams();
 {const c=[];for(const k of['lamp','candle'])c.push(HD.sh[k].map(v=>V(...v)));U.shL.value=c[0];U.shC.value=c[1]}
 A=room(0);B=room(1);C2=room(2);bA=bottleOf(0);bB=bottleOf(1);const inv={value:new THREE.Matrix4()};
 const part=(g,o={})=>{const q=new THREE.Group();for(const m of HD.mesh)if(m.g===g){const x=new THREE.Mesh(m.geo,solid(m.m,inv,null,{two:true,...o}));x.frustumCulled=false;q.add(x)}return q};
 iKey=part('key');iJug=part('jug');cork=new THREE.Mesh(new THREE.CylinderGeometry(.0150,.0136,.052,28).translate(0,.026,0),solid('cork',inv,null));{const c=cork.geometry;c.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(c.attributes.position.count*3).fill(255),3,true));const u=c.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*.25,u.getY(i)*.14)}cork.renderOrder=2;
 stream=new THREE.Mesh(new THREE.CylinderGeometry(.0034,.0052,1,14,1,true).translate(0,-.5,0),fallMat());twine=new THREE.Group();{const rope=solid('rope',inv,null);twine.add(new THREE.Mesh(new THREE.BufferGeometry(),rope),new THREE.Mesh(dress(new THREE.TorusGeometry(.0172,.0011,6,28),[.75,.62,.42]).rotateX(Math.PI/2).translate(0,.1335,0),rope),new THREE.Mesh(dress(new THREE.TorusGeometry(.0170,.0010,6,28),[.66,.54,.36]).rotateX(Math.PI/2+.1).translate(0,.1352,0),rope))}
 makeJets();makeLimp();items.wash=jet.group(1);items.add(cork,twine,iKey,iJug,stream,items.wash);
 /* the same body twice more: 26 times as large, and 26 times as small */const copyMe=(sk_,w_,lift)=>{const g=new THREE.Group(),v={value:new THREE.Matrix4()},ds={value:0};for(const m of HD.mesh)if(m.g==='me'){const o=new THREE.SkinnedMesh(m.geo,solid(m.m,v,null,{dist:ds,w:w_,emi:lift}));o.bindMode='detached';o.bind(sk_,new THREE.Matrix4());o.frustumCulled=false;g.add(o)}g.visible=false;g.inv=v;g.dist=ds;g.emi=lift;return g};big=copyMe(sk.skel,waterOf());big.wash=jet.group(K26);big.add(big.wash);{const w_=waterOf();tiny=copyMe(limpSk,w_,LIFT.clone());tiny.w=w_}self=copyMe(sk.skel,waterOf());gG=bottleOf(1);gG.visible=false;scene.add(tiny,self,gG);
 scene.add(A.g,B.g,C2.g,bA,bB,items,big);
 await Promise.all(need);ready=true;fetchBgm();$('start').disabled=false;$('start').textContent=old?'つづきから':'はじめる';$('fresh').hidden=!old;layout();
 window.__g={bgm:Object.assign(bgm,{out:()=>out}),aim,look,setCork:v=>corkP=v,corkAt,RH,off,neck0,having,get busy(){return corkBusy||picking},get focus(){return focus},get walk(){return walkTo},route,get T(){return T},get S(){return S},set S(v){S=v},update,render,scr,scrA,cA,cD,cL,get rD(){return rD},get rA(){return rA},A,B,C2,R,V,step,U,THINGS,tap,hit:(x,y)=>meant(x,y)?.n,wq,finale,Wz,jet,HD,body,sk,scene,set expo(v){expo=v},get P(){return{mB,btl,eyeP}}};
 if(manual){update(.016);render()}else requestAnimationFrame(frame)}
const fail=e=>{console.error(e);$('start').disabled=false;$('start').textContent='もう一度読み込む';$('start').onclick=()=>location.reload()};
let lost=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;location.reload()});
boot().catch(fail);
