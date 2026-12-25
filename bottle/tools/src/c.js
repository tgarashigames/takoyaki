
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
