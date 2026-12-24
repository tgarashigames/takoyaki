/* 「瓶の中の、この部屋」試作。
   The room is built twice by the same function: once at full size, once at 1/10 inside the bottle.
   One state (S) drives both, so the two can never disagree. Everything is in metres, room origin at its centre. */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const $=i=>document.getElementById(i),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const W=3,H=3.6,D=3,F=-H/2,C=H/2,SC=.1,HOLE=.36,MOUTH=3.75,RAD=Math.PI/180;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,ease=k=>k*k*(3-2*k);
const cv=$('view'),R=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});
R.autoClear=false;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;

/* ---------- state ---------- */
const fresh=()=>({lit:0,roll:0,pitch:0,vr:0,vp:0,tr:0,tp:0,
 trunk:{z:-1.2,v:0},shelf:{x:0,v:0},chair:{x:-1.05,v:0},ball:{x:-.9,v:0},lampR:0,lampP:0,lvr:0,lvp:0,
 found:false,key:null,ins:0,door:0,jug:'room',cork:1,lid:0,level:0,goal:0,flow:0,wr:0,wp:0,wvr:0,wvp:0,
 drop:null,dropIn:6,sunk:0,rise:0,shake:0,k:0,done:false,secs:0});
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
const later=(f,ms)=>{const s=S;setTimeout(()=>{if(s===S)f()},ms)};
const sfx={thud:v=>{hit(78,.5,.7*v);puff(180,.3,.6*v);puff(2400,.05,.12*v)},ting:v=>{hit(2300,.9,.16*v,'sine',.98);hit(3480,.6,.08*v,'sine',.98)},boom:()=>{hit(52,1.4,1);puff(140,.7,1);hit(392,2.2,.14,'triangle',.97);hit(587,1.7,.07,'triangle',.98)},
 pop:()=>{hit(420,.09,.5,'sine',2.2);puff(900,.06,.3)},lid:()=>{puff(210,.6,.8);hit(64,.5,.6)},drip:v=>{hit(900,.12,.3*v,'sine',1.9)},plop:()=>{hit(240,.3,.5,'sine',1.7);puff(700,.5,.4)},click:()=>{puff(1900,.04,.3);hit(700,.05,.12)}};

/* ---------- surfaces ---------- */
const man=new THREE.LoadingManager(),ld=new THREE.TextureLoader(man);
const tex=(n,srgb)=>{const t=ld.load(new URL(`./tex/${n}.jpg`,document.baseURI).href);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const X={board:{map:tex('board_c',1),normalMap:tex('board_n'),roughnessMap:tex('board_r')},wood:{map:tex('wood_c',1),normalMap:tex('wood_n'),roughnessMap:tex('wood_r')},brass:{map:tex('brass_c',1),roughnessMap:tex('brass_r')}};
const paint=(w,h,f,srgb=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
/* water shared by both rooms */
const U={lv:{value:-9},n:{value:V(0,1,0)},t:{value:0},lamp:{value:V(.85,1,0)},lit:{value:0},flow:{value:0}};
const SURF=`uniform float lv,t;uniform vec3 n;
 float wave(vec2 p){float a=.009*sin(p.x*3.1+p.y*1.2+t*1.6)+.007*sin(p.y*4.3-p.x*1.9-t*1.9);a+=.0035*sin(p.x*7.7+p.y*5.1+t*2.7+a*90.)+.003*sin(p.y*10.3-p.x*6.7-t*3.1+a*120.);return a+.0016*sin(p.x*17.+p.y*13.+t*4.3+a*160.);}
 float surf(vec2 p){return lv-(n.x*p.x+n.z*p.y)/n.y+wave(p);}`;
const CAUS=`float caus(vec2 p){vec2 i=p;float c=1.;for(int k=0;k<3;k++){float s=t*.7*(1.-3.5/float(k+1));i=p+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x));c+=1./length(vec2(p.x/(sin(i.x+s)/.005),p.y/(cos(i.y+s)/.005)));}c=1.17-pow(c/3.,1.4);return clamp(pow(abs(c),8.),0.,3.);}`;
function wet(m,inv){m.onBeforeCompile=s=>{Object.assign(s.uniforms,{lv:U.lv,n:U.n,t:U.t,lit:U.lit,inv});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vR;uniform mat4 inv;').replace('#include <project_vertex>',`#include <project_vertex>
  {vec4 q=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  q=instanceMatrix*q;
  #endif
  vR=(inv*modelMatrix*q).xyz;}`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vR;uniform float lit;${SURF}${CAUS}`).replace('#include <opaque_fragment>',`{float d=surf(vR.xz)-vR.y;if(lv>-1.79){
  if(d>0.){float c=caus(vR.xz*2.6+vR.y*1.3);outgoingLight=outgoingLight*exp(-vec3(1.1,.34,.26)*min(d,1.6)*.8)+diffuseColor.rgb*vec3(.35,.9,.95)*c*.55*(.25+lit)*exp(-d*.5);}
  else{float w=(1.-smoothstep(0.,.10,-d));outgoingLight*=1.-.35*w;outgoingLight+=diffuseColor.rgb*vec3(.4,.8,.85)*caus(vR.xz*2.+vR.y*2.2)*.16*(.2+lit)*exp(d*.8);}}}
 #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'wet';return m}
function materials(inv){const M=o=>wet(new THREE.MeshStandardMaterial(o),inv),n=v=>new THREE.Vector2(v,v);
 return{floor:M({...X.board,roughness:.9,normalScale:n(1),color:'#e8d3bd'}),wall:M({normalMap:X.board.normalMap,roughnessMap:X.board.roughnessMap,roughness:1,normalScale:n(1.3),color:'#4f7f79'}),
 wood:M({...X.wood,roughness:1,normalScale:n(.8),color:'#d9bfa4'}),dark:M({...X.wood,roughness:.95,normalScale:n(.8),color:'#97806f'}),brass:M({...X.brass,metalness:1,roughness:.75,color:'#f0cf9c'}),
 iron:M({color:'#2c2d31',metalness:.7,roughness:.55}),leather:M({color:'#5b2c22',roughness:.55}),cloth:M({color:'#8e3b31',roughness:.95}),paper:M({roughness:.95,map:chart}),book:M({color:'#fff',roughness:.8}),coat:M({color:'#20283a',roughness:.95}),skin:M({color:'#e0b592',roughness:.8}),
 lamp:new THREE.MeshBasicMaterial({color:'#000'}),night:new THREE.MeshBasicMaterial({map:moon,color:'#fff'}),beyond:new THREE.MeshBasicMaterial({map:giant,color:'#fff'}),fl:M({color:'#3f8f7d',roughness:.12,metalness:.1})}}
const chart=paint(512,384,(g,w,h)=>{g.fillStyle='#d8c49a';g.fillRect(0,0,w,h);g.strokeStyle='rgba(90,60,30,.35)';for(let i=0;i<w;i+=42){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke()}for(let i=0;i<h;i+=42){g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}
 g.fillStyle='#a88a55';g.strokeStyle='#5b3e1e';g.lineWidth=3;for(const[a,b,r]of[[110,120,62],[360,250,88],[250,70,30],[90,300,40]]){g.beginPath();for(let i=0;i<=24;i++){const q=i/24*6.283,k=r*(1+.24*Math.sin(q*3+a)+.12*Math.sin(q*7+b));g.lineTo(a+Math.cos(q)*k,b+Math.sin(q)*k*.8)}g.closePath();g.fill();g.stroke()}
 g.setLineDash([9,8]);g.strokeStyle='#8c2f22';g.beginPath();g.moveTo(120,170);g.bezierCurveTo(190,260,230,130,300,220);g.stroke();g.setLineDash([]);g.strokeStyle='#5b3e1e';g.lineWidth=12;g.strokeRect(0,0,w,h)});
const moon=paint(256,256,(g)=>{const a=g.createLinearGradient(0,0,0,256);a.addColorStop(0,'#1b3350');a.addColorStop(.55,'#5d86a4');a.addColorStop(.56,'#17334a');a.addColorStop(1,'#071521');g.fillStyle=a;g.fillRect(0,0,256,256);g.fillStyle='#f4f1dc';g.beginPath();g.arc(165,80,20,0,7);g.fill();g.fillStyle='rgba(244,241,220,.5)';for(let i=0;i<16;i++)g.fillRect(165-26+Math.sin(i*5)*12,148+i*6,30+Math.cos(i*3)*16,2)});
/* what lies past the door: a desk as large as a harbour, seen through thick curved glass */
const giant=paint(512,1024,(g,w,h)=>{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#0c1a20');a.addColorStop(.62,'#24434a');a.addColorStop(.63,'#5a3a22');a.addColorStop(1,'#2a180e');g.fillStyle=a;g.fillRect(0,0,w,h);g.filter='blur(14px)';
 let q=g.createRadialGradient(370,250,10,370,250,260);q.addColorStop(0,'#ffe2a6');q.addColorStop(.25,'rgba(255,186,96,.75)');q.addColorStop(1,'rgba(255,160,70,0)');g.fillStyle=q;g.fillRect(0,0,w,h);
 g.fillStyle='#120d0b';g.beginPath();g.ellipse(120,420,150,250,0,0,7);g.fill();g.beginPath();g.arc(130,130,105,0,7);g.fill();g.fillStyle='#c99a7a';for(let i=0;i<4;i++){g.beginPath();g.ellipse(40+i*62,690-i*10,34,90,.5,0,7);g.fill()}
 g.filter='none';g.fillStyle='rgba(200,240,240,.10)';g.fillRect(40,0,34,h);g.fillRect(92,0,10,h);g.fillRect(440,0,22,h)});

/* ---------- shapes, shared by both rooms ---------- */
const geo={};const G=(k,f)=>geo[k]||(geo[k]=f());
function box(w,h,d,k=.9){return G(`b${w},${h},${d},${k}`,()=>{const g=new THREE.BoxGeometry(w,h,d),u=g.attributes.uv,n=g.attributes.normal,o=(w*7.3+h*3.1+d*5.7)%1;const L=[w,h,d];for(let i=0;i<u.count;i++){const ax=[n.getX(i),n.getY(i),n.getZ(i)].findIndex(v=>Math.abs(v)>.5),[a,b]=[[2,1],[0,2],[0,1]][ax];let p=u.getX(i)*L[a],q=u.getY(i)*L[b];if(L[a]>L[b])[p,q]=[q,p];u.setXY(i,p*k+o,q*k+o)}return g})}
const plane=(w,h,ru,rv,rot)=>G(`p${w},${h},${ru},${rot}`,()=>{const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<u.count;i++){const a=u.getX(i)*ru,b=u.getY(i)*rv;rot?u.setXY(i,b,a):u.setXY(i,a,b)}return g});
const cyl=(a,b,h,n=24)=>G(`c${a},${b},${h},${n}`,()=>new THREE.CylinderGeometry(a,b,h,n));
const tor=(r,t,a=6.2832)=>G(`t${r},${t},${a}`,()=>new THREE.TorusGeometry(r,t,10,36,a));
const lathe=(k,p,n=48)=>G(k,()=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n));
const wallHoled=G('ceil',()=>{const s=new THREE.Shape([[-W/2,-D/2],[W/2,-D/2],[W/2,D/2],[-W/2,D/2]].map(p=>new THREE.Vector2(...p))),h=new THREE.Path();h.absarc(0,0,HOLE,0,6.2832,true);s.holes.push(h);const g=new THREE.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false,curveSegments:36});const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*.5,u.getY(i)*.5);return g});
/* the key: made at the size it falls into the room; in the hand it is 1/10 of this */
const KS=1.35;
function keyMesh(m){const g=new THREE.Group(),a=(q,x,y,z)=>{const o=new THREE.Mesh(q,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};a(tor(.13,.036),0,.36,0);a(cyl(.034,.034,.66,14),0,-.09,0);a(cyl(.055,.055,.05,14),0,.2,0);a(cyl(.05,.05,.03,14),0,-.16,0);a(box(.17,.07,.045),.1,-.36,0);a(box(.12,.06,.045),.08,-.25,0);return g}
function jugMesh(m){const g=new THREE.Group(),b=new THREE.Mesh(lathe('jug',[[0,0],[.08,0],[.105,.05],[.1,.13],[.06,.2],[.055,.24],[.075,.28],[.068,.275],[.048,.24]],32),m);m.side=2;g.add(b);const h=new THREE.Mesh(tor(.075,.012,3.6),m);h.position.set(.09,.16,0);h.rotation.z=-1.85;g.add(h);g.traverse(o=>o.castShadow=true);return g}

const waterMat=front=>new THREE.ShaderMaterial({uniforms:{...U,front:{value:front}},transparent:true,depthWrite:false,side:2,
 vertexShader:`${SURF}varying vec3 vR,vW;varying float raw;uniform float front;void main(){vec3 p=position;if(front>.5){p.z=${(D/2).toFixed(2)};raw=surf(p.xz);p.y=uv.y>.5?clamp(raw,${F.toFixed(2)},${C.toFixed(2)}):${F.toFixed(2)};}else{raw=surf(p.xz);p.y=clamp(raw,${F.toFixed(2)},${C.toFixed(2)});}vR=p;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`${SURF}${CAUS}uniform vec3 lamp;uniform float lit,front,flow;varying vec3 vR,vW;varying float raw;void main(){if(raw<${(F+.004).toFixed(3)})discard;
  if(front>.5){float d=surf(vR.xz)-vR.y;float edge=(1.-smoothstep(.0,.035,d));vec3 c=mix(vec3(.035,.20,.22),vec3(.008,.055,.085),clamp(d/2.4,0.,1.))*(.35+lit*.9);c+=vec3(.35,.8,.78)*edge*.5*(.3+lit);gl_FragColor=vec4(c,clamp(.26+d*.13,0.,.55)+edge*.3);return;}
  if(raw>${(C-.004).toFixed(3)})discard;
  float e=.02;vec2 p=vR.xz;vec3 N=normalize(vec3(-(wave(p+vec2(e,0.))-wave(p-vec2(e,0.)))/e*1.4,1.,-(wave(p+vec2(0.,e))-wave(p-vec2(0.,e)))/e*1.4));
  float r=length(p);N.xz+=normalize(p+1e-4)*sin(r*26.-t*11.)*.22*flow*exp(-r*1.8);N=normalize(N);
  vec3 E=normalize(cameraPosition-vW);float f=.04+.96*pow(1.-max(dot(N,E),0.),4.);vec3 Lr=normalize(lamp-vR);float sp=pow(max(dot(reflect(-E,N),Lr),0.),140.);
  vec3 c=mix(vec3(.02,.15,.17),vec3(.10,.22,.25),f)*(.35+lit);c+=vec3(1.,.72,.38)*sp*2.2*lit+vec3(.4,.6,.8)*pow(max(dot(reflect(-E,N),normalize(vec3(-.5,.5,-.8))),0.),90.)*.3;
  float foam=(1.-smoothstep(.12,.42,r+.06*sin(atan(p.y,p.x)*7.+t*9.)))*flow;c+=vec3(.75,.9,.9)*foam*(.25+lit*.6);gl_FragColor=vec4(c,clamp(.42+f*.5+foam*.5,0.,.96));}`});
const fallMat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:2,vertexShader:`varying vec2 v;varying vec3 N,E;void main(){v=vec2(uv.x,position.y*length(modelMatrix[1].xyz)/length(modelMatrix[0].xyz));vec4 w=modelMatrix*vec4(position,1.);N=normalize(mat3(modelMatrix)*vec3(normal.x,0.,normal.z));E=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float t,lit;varying vec2 v;varying vec3 N,E;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float w=24.;return mix(mix(h(vec2(mod(i.x,w),i.y)),h(vec2(mod(i.x+1.,w),i.y)),f.x),mix(h(vec2(mod(i.x,w),i.y+1.)),h(vec2(mod(i.x+1.,w),i.y+1.)),f.x),f.y);}
 void main(){float y=v.y*.9+t*7.;float a=ns(vec2(v.x*24.,y*.55)),b=ns(vec2(v.x*24.+7.,y*1.3+t*2.));float s=smoothstep(.3,.85,a*.65+b*.5);float rim=pow(1.-abs(dot(normalize(N),normalize(E))),1.5);vec3 c=mix(vec3(.07,.24,.27),vec3(.85,.95,.95),s*.8+rim*.25)*(.22+lit*.75);gl_FragColor=vec4(c,clamp(.28+s*.5+rim*.35,0.,.92));}`});
const sprayGeo=(()=>{const N=110,g=new THREE.BufferGeometry(),a=new Float32Array(N*3);for(let i=0;i<N*3;i++)a[i]=Math.random();g.setAttribute('position',new THREE.BufferAttribute(a,3));g.boundingSphere=new THREE.Sphere(V(),9);return g})();
const sprayMat=s=>new THREE.ShaderMaterial({uniforms:{...U,s:{value:s},vh:VH},transparent:true,depthWrite:false,vertexShader:`uniform float t,flow,s,vh;varying float a;void main(){float k=fract(t*(.9+position.x*.7)+position.y*7.);float g=position.z*6.283;float r=.12+k*(.18+.5*position.x);float y=k*(1.5+position.y*1.3)-k*k*(2.1+position.x);vec4 m=modelViewMatrix*vec4(cos(g)*r,y*.62,sin(g)*r,1.);a=(1.-k)*flow;gl_Position=projectionMatrix*m;gl_PointSize=max(1.,(.018+.03*position.y)*s*vh*projectionMatrix[1][1]/-m.z);}`,fragmentShader:`uniform float lit;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vec3(.75,.92,.94)*(.3+lit*.8),a*(1.-smoothstep(.1,.5,d))*.8);}`});
const VH={value:800};

/* ---------- the room ---------- */
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(77);
const BOOKS=[];for(let r=0;r<4;r++){let x=-.39;while(x<.36){const w=.025+rnd()*.035,h=.22+rnd()*.13;if(rnd()>.13)BOOKS.push([x+w/2,r,w,h,rnd(),rnd()]);x+=w+.003;if(rnd()<.06)x+=.09}}
const BC=['#6e2a24','#27483f','#8a6a34','#2b3654','#54301f','#7c7360'];
function room(mini){const inv={value:new THREE.Matrix4()},m=materials(inv),g=new THREE.Group(),r={g,m,inv};
 const add=(q,mt,x=0,y=0,z=0,to=g)=>{const o=new THREE.Mesh(q,mt);o.position.set(x,y,z);o.castShadow=o.receiveShadow=!mini;to.add(o);return o},grp=(x=0,y=0,z=0,to=g)=>{const o=new THREE.Group();o.position.set(x,y,z);to.add(o);return o};
 {const f=add(plane(W,D,1.5,1.5),m.floor,0,F,0);f.rotation.x=-Math.PI/2;add(box(W+.2,.1,D+.1),m.dark,0,F-.052,.0)}
 /* back wall leaves a gap for the door */
 const wp=(w,h,x,y)=>add(plane(w,h,h*.62,w*.62,1),m.wall,x,y,-D/2);wp(1.1,H,-.95,0);wp(1.1,H,.95,0);wp(.8,H-2,0,1);
 for(const s of[-1,1]){const w=add(plane(D,H,H*.62,D*.62,1),m.wall,s*W/2,0,0);w.rotation.y=-s*Math.PI/2;add(box(.1,H+.2,D+.1),m.dark,s*(W/2+.055),0,0);
  add(box(.05,1,D),m.wood,s*(W/2-.02),F+.5,0);add(box(.08,.07,D),m.dark,s*(W/2-.03),F+1.03,0);for(const z of[-1.42,-.45,.5,1.42])add(box(.11,H,.11),m.dark,s*(W/2-.05),0,z)}
 for(const x of[-.96,.96]){add(box(1.08,1,.05),m.wood,x,F+.5,-D/2+.02);add(box(1.08,.07,.08),m.dark,x,F+1.03,-D/2+.03)}
 /* ceiling, with the round board that is the underside of the cork */
 {const c=add(wallHoled,m.dark,0,C+.1,0);c.rotation.x=Math.PI/2;for(const z of[-1,-.5,.5,1])add(box(W,.13,.12),m.wood,0,C-.06,z);const t=add(tor(HOLE+.025,.03),m.brass,0,C-.005,0);t.rotation.x=Math.PI/2;
  r.lid=add(cyl(HOLE-.01,HOLE-.01,.16,36),corkM(inv),0,C+.07,0)}
 /* porthole */
 {const p=grp(-.98,.62,-D/2+.01);add(new THREE.CircleGeometry(.27,40),m.night,0,0,.012,p).castShadow=false;add(tor(.3,.05),m.brass,0,0,.04,p);add(tor(.225,.014),m.brass,0,0,.03,p);for(let i=0;i<8;i++){const a=i*.785+.39,b=add(cyl(.018,.018,.04,8),m.brass,Math.cos(a)*.3,Math.sin(a)*.3,.09,p);b.rotation.x=Math.PI/2}}
 {const p=grp(.0,.86,-D/2+.02);add(plane(.74,.52,1,1),m.paper,0,0,.03,p);add(box(.82,.6,.03),m.dark,0,0,0,p)}
 {const p=grp(.98,.75,-D/2+.04);const a=add(tor(.21,.055),m.cloth,0,0,0,p);for(let i=0;i<4;i++){const q=i*1.571+.785,b=add(box(.1,.13,.13),m.paper,Math.cos(q)*.21,Math.sin(q)*.21,0,p);b.rotation.z=q}}
 /* door and what is past it */
 {const bx=.41;for(const s of[-1,1])add(box(.09,2.05,.13),m.dark,s*(bx+.03),F+1.02,-D/2+.04);add(box(1,.1,.13),m.dark,0,F+2.05,-D/2+.04);
  const f=add(plane(.82,.46,.5,.5),m.floor,0,F+.002,-D/2-.22);f.rotation.x=-Math.PI/2;for(const s of[-1,1]){const q=add(plane(.46,2.05,1,.4,1),m.dark,s*.41,F+1.02,-D/2-.22);q.rotation.y=-s*Math.PI/2}
  const c=add(G('curve',()=>new THREE.CylinderGeometry(.75,.75,2.05,24,1,true,-.62,1.24)),m.beyond,0,F+1.02,-D/2-1.02);c.castShadow=false;r.beyond=c;
  r.door=grp(-.4,F,-D/2+.02);const d=r.door;add(box(.8,2,.07),m.wood,.4,1,0,d);for(const y of[.25,1,1.75])add(box(.74,.12,.03),m.dark,.4,y,.045,d);for(const y of[.45,1.55]){add(box(.42,.05,.02),m.iron,.22,y,.065,d)}
  add(cyl(.17,.17,.03,32),m.brass,.42,.95,.05,d).rotation.x=Math.PI/2;add(cyl(.062,.062,.035,20),m.lampOff||(m.lampOff=new THREE.MeshBasicMaterial({color:'#020202'})),.42,.985,.055,d).rotation.x=Math.PI/2;add(box(.05,.14,.034),m.lampOff,.42,.91,.055,d);
  r.dkey=grp(.42,.95,.40,d);const k=keyMesh(m.brass);k.scale.setScalar(1.05);k.rotation.x=Math.PI/2;r.dkeyIn=k;r.dkey.add(k)}
 r.jug=jugMesh(m.brass.clone());r.jug.children.forEach(o=>o.material=m.brass2||(m.brass2=wet(Object.assign(m.brass.clone(),{side:2}),inv)));r.jug.position.set(.12,F,-D/2-.12);r.jug.scale.setScalar(1.3);g.add(r.jug);
 /* bookshelf on wheels */
 {const s=r.shelf=grp(0,F,-1.27);for(const x of[-.43,.43])add(box(.04,1.95,.36),m.wood,x,1.06,0,s);add(box(.9,1.95,.02),m.dark,0,1.06,-.17,s);for(let i=0;i<5;i++)add(box(.86,.035,.35),m.wood,0,.11+i*.47,0,s);add(box(.96,.05,.4),m.dark,0,2.05,0,s);
  for(const x of[-.36,.36])for(const z of[-.12,.12]){const w=add(cyl(.045,.045,.04,16),m.brass,x,.045,z,s);w.rotation.x=Math.PI/2}
  const b=new THREE.InstancedMesh(box(1,1,1),m.book,BOOKS.length),q=new THREE.Matrix4(),c=new THREE.Color();BOOKS.forEach(([x,row,w,h,a,e],i)=>{q.makeScale(w,h,.22);q.setPosition(x,.13+row*.47+h/2,.02-e*.04);b.setMatrixAt(i,q);b.setColorAt(i,c.set(BC[a*6|0]))});b.castShadow=b.receiveShadow=!mini;s.add(b);for(const y of[.32,.79,1.26,1.73])add(cyl(.008,.008,.84,8),m.brass,0,y,.17,s).rotation.z=Math.PI/2}
 /* trunk */
 {const t=r.trunk=grp(.85,F,-1.2);add(box(.58,.3,.42),m.leather,0,.17,0,t);const l=add(G('lidt',()=>new THREE.CylinderGeometry(.21,.21,.58,28,1,false,0,Math.PI)),m.leather,0,.32,0,t);l.rotation.z=Math.PI/2;l.scale.x=.62;
  for(const x of[-.2,.2]){add(box(.05,.31,.435),m.wood,x,.17,0,t);const q=add(G('strap',()=>new THREE.CylinderGeometry(.218,.218,.05,28,1,true,0,Math.PI)),m.wood,x,.32,0,t);q.rotation.z=Math.PI/2;q.scale.x=.62}add(box(.6,.03,.44),m.brass,0,.32,0,t);add(box(.09,.11,.03),m.brass,0,.29,.225,t)}
 r.fkey=grp(.85,F+.012,-1.12);{const k=keyMesh(m.brass);k.scale.setScalar(.2);k.rotation.set(-Math.PI/2,0,.9);r.fkey.add(k);r.glint=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:'#ffcf86',blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));r.glint.scale.setScalar(.5);r.glint.position.y=.08;r.fkey.add(r.glint)}
 /* chair and a glass float */
 {const c=r.chair=grp(-1.05,F,.3);add(box(.4,.045,.4),m.wood,0,.44,0,c);add(box(.36,.05,.36),m.cloth,0,.475,0,c);for(const x of[-.17,.17])for(const z of[-.17,.17])add(box(.04,z<0?.95:.44,.04),m.dark,x,z<0?.475:.22,z,c);for(const y of[.66,.78,.9])add(box(.34,.05,.025),m.wood,0,y,-.17,c)}
 r.ball=grp(-.9,F+.12,1.15);add(G('ball',()=>new THREE.SphereGeometry(.12,28,20)),m.fl,0,0,0,r.ball);for(let i=0;i<3;i++){const q=add(tor(.121,.006),m.wood,0,0,0,r.ball);q.rotation.y=i*1.05}
 /* lamp */
 {const l=r.lamp=grp(.85,C-.1,.1);add(cyl(.008,.008,.75,6),m.iron,0,-.37,0,l);add(cyl(.03,.09,.06,20),m.brass,0,-.74,0,l);add(cyl(.05,.27,.17,28),r.shade=m.brass2,0,-.84,0,l);const b=add(G('bulb',()=>new THREE.SphereGeometry(.075,18,14)),m.lamp,0,-.93,0,l);b.castShadow=false;add(cyl(.004,.004,.5,5),m.paper,.16,-1.15,0,l);add(G('bead',()=>new THREE.SphereGeometry(.028,12,10)),m.brass,.16,-1.42,0,l);
  r.halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:'#ffb05a',blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));r.halo.scale.setScalar(1.7);r.halo.position.y=-.93;l.add(r.halo);
  r.pull=new THREE.Sprite(r.halo.material.clone());r.pull.scale.setScalar(.34);r.pull.position.set(.16,-1.42,0);l.add(r.pull)}
 r.key=grp(0,0,0);r.key.add(keyMesh(m.brass));r.key.scale.setScalar(KS);
 /* the desk, a smaller bottle and you: only ever seen inside the bottle */
 if(mini){const d=r.desk=grp(0,F,1.02);add(box(1.15,.06,.42),m.wood,0,.62,0,d);for(const x of[-.5,.5])for(const z of[-.15,.15])add(box(.06,.6,.06),m.dark,x,.3,z,d);const b=add(cyl(.09,.09,.17,18),new THREE.MeshBasicMaterial({color:'#ffce8a'}),0,.74,0,d);r.tiny=b;add(cyl(.03,.03,.07,12),b.material,0,.86,0,d)}
 {const y=r.me=grp(0,F,1.33);add(cyl(.09,.17,.62,18),m.coat,0,.62,0,y);add(cyl(.1,.09,.33,14),m.coat,0,.17,0,y);add(G('head',()=>new THREE.SphereGeometry(.105,20,16)),m.skin,0,1.05,0,y);add(G('hair',()=>new THREE.SphereGeometry(.115,20,14,0,6.3,0,2.0)),m.dark,0,1.065,.015,y).rotation.x=.35;for(const s of[-1,1]){const a=add(cyl(.035,.04,.4,10),m.coat,s*.15,.74,-.1,y);a.rotation.set(-.9,0,s*.25)}}
 /* water */
 {const s=new THREE.Mesh(G('ws',()=>{const g=new THREE.PlaneGeometry(W-.01,D-.01,28,28);g.rotateX(-Math.PI/2);return g}),waterMat(0)),f=new THREE.Mesh(G('wf',()=>new THREE.PlaneGeometry(W-.01,1,28,1)),waterMat(1));for(const o of[s,f]){o.frustumCulled=false;g.add(o)}s.renderOrder=4;f.renderOrder=7;r.ws=s;r.wf=f;
  r.fall=grp(0,MOUTH,0);const q=new THREE.Mesh(G('fall',()=>{const g=new THREE.CylinderGeometry(.13,.2,1,24,1,true);g.translate(0,-.5,0);return g}),fallMat);q.renderOrder=5;q.frustumCulled=false;r.fall.add(q);r.fallM=q;r.spray=new THREE.Points(sprayGeo,sprayMat(mini?SC:1));r.spray.renderOrder=6;g.add(r.spray)
  r.drop=new THREE.Mesh(G('drop',()=>new THREE.SphereGeometry(.035,12,10)),new THREE.MeshBasicMaterial({color:'#bfe9ea'}));r.drop.scale.y=1.7;g.add(r.drop)}
 r.shaft=new THREE.Mesh(G('shaft',()=>{const g=new THREE.CylinderGeometry(HOLE,.75,H,32,1,true);return g}),new THREE.ShaderMaterial({uniforms:{k:{value:0}},transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 v;varying vec3 N,E;void main(){v=uv;vec4 w=modelMatrix*vec4(position,1.);N=normalize(mat3(modelMatrix)*normal);E=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'uniform float k;varying vec2 v;varying vec3 N,E;void main(){gl_FragColor=vec4(vec3(1.,.82,.55),k*.07*v.y*pow(abs(dot(N,E)),1.5));}'}));r.shaft.renderOrder=3;g.add(r.shaft);
 return r}
const glow=paint(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.18,'rgba(255,255,255,.42)');q.addColorStop(.5,'rgba(255,255,255,.09)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
const corkT=paint(256,256,g=>{g.fillStyle='#b98a58';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){const v=Math.random();g.fillStyle=v<.5?`rgba(70,40,18,${.1+v*.7})`:`rgba(235,196,140,${(v-.5)*.6})`;g.beginPath();g.ellipse(Math.random()*256,Math.random()*256,1+Math.random()*5,1+Math.random()*3,Math.random()*3,0,7);g.fill()}});
const corkM=inv=>wet(new THREE.MeshStandardMaterial({map:corkT,roughness:.95}),inv);

/* put one room into the pose the state describes */
const q1=new THREE.Quaternion(),up=V(0,1,0),tmp=V();
const surfAt=(x,z)=>U.lv.value-(U.n.value.x*x+U.n.value.z*z)/U.n.value.y;
function float(o,x,z,draft,bob){const s=surfAt(x,z)-draft+Math.sin(T*1.7+bob)*.02,f=s>F;o.position.y=Math.max(F,s);o.rotation.z=f?Math.sin(T*1.3+bob)*.05-U.n.value.x*.8:0;o.rotation.x=f?Math.cos(T*1.1+bob)*.04+U.n.value.z*.8:0;return f}
function pose(r){const full=r===A;
 r.shelf.position.x=S.shelf.x;r.chair.position.x=S.chair.x;
 const k=ease(S.rise),tx=mix(.85,.98,k),tz=mix(S.trunk.z,.75,k);r.trunk.position.set(tx,F,tz);float(r.trunk,tx,tz,.2,0);
 float(r.chair,S.chair.x,.3,.38,2);r.ball.position.set(S.ball.x,Math.max(F+.12,surfAt(S.ball.x,1.15)+.04),1.15);r.ball.rotation.z=-S.ball.x/.12;
 r.lamp.rotation.z=S.lampR;r.lamp.rotation.x=S.lampP;const L=S.lit;r.m.lamp.color.setRGB(.05+7*L,.04+4.4*L,.03+2*L);r.halo.material.opacity=.55*L;r.pull.material.opacity=(1-L)*(.55+.45*Math.sin(T*3));
 r.m.beyond.color.setScalar(.15+S.door*1.05);r.beyond.visible=S.door>0;
 r.fkey.visible=!S.found;r.glint.material.opacity=S.trunk.z>-.7&&!S.found?.5+.4*Math.sin(T*4):0;
 r.lid.position.set(S.lid*1.2,C+.07+S.lid*1.5,0);r.lid.visible=S.lid<.98;r.shaft.material.uniforms.k.value=S.lid*(.5+.5*L);
 r.jug.visible=S.jug==='room'&&S.door>0;
 const K=S.key;r.key.visible=!!K&&S.ins<1;if(K){r.key.position.set(0,K.y,K.z);r.key.rotation.set(-Math.PI/2*K.lie,0,0);if(S.ins>0){const e=ease(clamp(S.ins*2,0,1));r.key.position.set(mix(0,.02,e),mix(K.y,F+.95,e),mix(K.z,-.9,e))}}
 r.dkey.visible=S.ins>=1;r.dkeyIn.rotation.y=clamp((S.ins-1),0,1)*1.57;r.door.rotation.y=-ease(S.door)*1.75;
 const wet=S.level>.003;r.ws.visible=r.wf.visible=wet;const fl=S.flow;r.fall.visible=r.spray.visible=fl>.02;
 if(fl>.02){q1.setFromUnitVectors(up,U.n.value);r.fall.quaternion.copy(q1);const bot=Math.max(F,U.lv.value);r.fallM.scale.set(.35+fl*.75,MOUTH-bot,.35+fl*.75);tmp.set(0,-(MOUTH-bot),0).applyQuaternion(q1);r.spray.position.set(tmp.x,bot,tmp.z);r.spray.quaternion.copy(q1)}
 r.drop.visible=S.drop!==null;if(S.drop!==null)r.drop.position.set(0,MOUTH-4.9*S.drop*S.drop,0);
 r.me.visible=!full||S.rise>0;if(S.rise>0){r.trunk.updateMatrix();r.me.position.set(tx,r.trunk.position.y+.42,tz);r.me.scale.set(.95,.62,.95);r.me.rotation.y=0}else{r.me.position.set(0,F,1.33);r.me.scale.set(1,1,1)}
 if(r.tiny)r.tiny.visible=!S.sunk;
 r.g.updateMatrixWorld(true);r.inv.value.copy(r.g.matrixWorld).invert()}

/* ---------- two scenes: the room, and the desk in front of you ---------- */
const sA=new THREE.Scene(),sB=new THREE.Scene(),cA=new THREE.PerspectiveCamera(50,1,.1,60),cB=new THREE.PerspectiveCamera(24,1,.1,20);
const A=room(false),B=room(true);sA.add(A.g);
const spot=new THREE.SpotLight('#ffd09a',0,9,1.25,.75,1.6);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.camera.near=.25;spot.shadow.camera.far=6;spot.shadow.bias=-.0012;spot.shadow.normalBias=.02;spot.shadow.radius=5;
A.lamp.add(spot);spot.position.set(0,-.95,0);spot.add(spot.target);spot.target.position.set(-.25,-1,-.05);
const bulb=new THREE.PointLight('#ffc78c',0,8,1.7);A.lamp.add(bulb);bulb.position.set(0,-1.0,.05);
const night=new THREE.HemisphereLight('#7fa6c4','#1a1410',.5);sA.add(night);const front=new THREE.DirectionalLight('#9ec3dd',.35);front.position.set(-1.5,2.5,5);sA.add(front);
const hole=new THREE.PointLight('#ffd9a0',0,6,1.6);hole.position.set(0,1.5,0);A.g.add(hole);const inA=new THREE.PointLight('#ffb468',0,3,1.7);sA.add(inA);
/* desk scene */
const mB=materials({value:new THREE.Matrix4()});const dry=o=>{const m=o.clone();m.onBeforeCompile=()=>{};m.customProgramCacheKey=()=>'dry';return m};const dk={wood:dry(mB.wood),brass:dry(mB.brass)};dk.brass.side=2;
{const top=new THREE.Mesh(new THREE.BoxGeometry(2.6,.06,1.5),dk.wood);const u=top.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i)*.55,u.getX(i)*1.5);top.position.set(0,-.03,-.13);dk.wood.color.set('#d8b89c');top.receiveShadow=true;sB.add(top);
 const e=new THREE.Mesh(new THREE.BoxGeometry(2.6,.012,.012),dk.brass);e.position.set(0,.001,-.875);sB.add(e);
 const n=new THREE.Mesh(new THREE.PlaneGeometry(.2,.066),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:paint(256,84,g=>{g.font='700 62px "Shippori Mincho",serif';g.textAlign='center';g.fillStyle='rgba(18,8,3,.85)';g.fillText('1,203',128,62);g.fillStyle='rgba(255,214,160,.42)';g.fillText('1,203',129.5,64)})}));n.rotation.set(-Math.PI/2,0,.06);n.position.set(.13,.002,.36);sB.add(n);
 const s=new THREE.Mesh(new THREE.PlaneGeometry(.75,.6),new THREE.MeshBasicMaterial({map:glow,color:'#000',transparent:true,opacity:.75,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.set(0,.003,.02);sB.add(s);B.shadow=s}
const hemiB=new THREE.HemisphereLight('#89a9bd','#2a1a10',.55);sB.add(hemiB);const keyB=new THREE.DirectionalLight('#ffca8f',.8);keyB.position.set(1.2,2,1.4);sB.add(keyB);const inB=new THREE.PointLight('#ffb468',0,1.6,1.7);sB.add(inB);

/* the bottle */
const bottle=new THREE.Group(),hold=new THREE.Group();sB.add(bottle);bottle.add(hold);hold.position.y=.23;const YB=-.23;
const prof=[[0,.004],[.19,.004],[.226,.016],[.236,.045],[.236,.385],[.226,.43],[.185,.468],[.115,.492],[.08,.512],[.07,.54],[.068,.585],[.078,.592],[.081,.606],[.077,.618],[.066,.62]];
const glassMat=(side,k)=>new THREE.ShaderMaterial({side,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{k:{value:k},lit:U.lit,lp:{value:V()}},
 vertexShader:'varying vec3 N,P,O;void main(){O=position;vec4 w=modelMatrix*vec4(position,1.);P=w.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`uniform float k,lit;varying vec3 N,P,O;float bx(vec2 p,vec2 c,vec2 s){vec2 d=abs(p-c)-s;return 1.-smoothstep(-.03,.05,max(d.x,d.y));}
 vec3 env(vec3 d){float a=atan(d.x,d.z),y=d.y;vec3 c=mix(vec3(.02,.03,.04),vec3(.10,.15,.18),smoothstep(-.3,.9,y));c+=vec3(.75,1.05,1.25)*bx(vec2(a,y),vec2(-.95,.28),vec2(.17,.34))*(1.-.85*step(abs(a+.95),.012))*(1.-.85*step(abs(y-.28),.015));c+=vec3(1.5,.95,.45)*bx(vec2(a,y),vec2(1.25,.45),vec2(.10,.22));c+=vec3(.16,.09,.04)*(1.-smoothstep(-.8,-.1,y));return c;}
 void main(){vec3 n=normalize(N),E=normalize(cameraPosition-P);if(dot(n,E)<0.)n=-n;float d=max(dot(n,E),0.),f=.035+.965*pow(1.-d,4.);vec3 r=reflect(-E,n);vec3 c=env(r)*(f*.8+.10)*k;float rim=(1.-smoothstep(.0,.42,d));c+=vec3(.05,.17,.165)*rim*rim*.5*k*(.6+lit*.6);c+=vec3(1.,.7,.36)*lit*.10*rim*k;
 float base=(1.-smoothstep(.0,.05,O.y));c+=vec3(.07,.19,.18)*base*.5*(.4+lit);float a=clamp(rim*.3+.02+base*.2,0.,.8)*k;gl_FragColor=vec4(c,a);}`});
{const g=new THREE.LatheGeometry(new THREE.SplineCurve(prof.map(p=>new THREE.Vector2(...p))).getPoints(90),96);const b=new THREE.Mesh(g,glassMat(THREE.BackSide,.55)),f=new THREE.Mesh(g,glassMat(THREE.FrontSide,1));b.renderOrder=-1;f.renderOrder=20;b.position.y=f.position.y=YB;hold.add(b,f)}
B.g.scale.setScalar(SC);B.g.position.y=YB+.215;hold.add(B.g);
const cork=new THREE.Mesh(new THREE.CylinderGeometry(.07,.06,.09,28),new THREE.MeshStandardMaterial({map:corkT,roughness:.95}));sB.add(cork);
const MY=YB+.62;
const iKey=keyMesh(dk.brass);sB.add(iKey);const iJug=jugMesh(dk.brass);iJug.scale.setScalar(.62);sB.add(iJug);
const iGl=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:'#ffcf86',blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));iGl.scale.setScalar(.2);sB.add(iGl);
const stream=new THREE.Mesh(new THREE.CylinderGeometry(.009,.006,1,10,1,true).translate(0,-.5,0),fallMat);sB.add(stream);const bead=new THREE.Mesh(new THREE.SphereGeometry(.007,10,8),new THREE.MeshBasicMaterial({color:'#bfe9ea'}));sB.add(bead);

/* light the metal */
{const e=new THREE.Scene();e.background=new THREE.Color('#0a0f13');const p=(c,i,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};p('#ffbd78',6,3,2.5,1,1.6,1.6);p('#8fc0dc',3,-3,2,3,1.4,2);p('#6b4a32',1,0,-3,0,8,8);p('#ffe0b0',2,0,4,0,2,2);const g=new THREE.PMREMGenerator(R),t=g.fromScene(e,.04).texture;sA.environment=sB.environment=t;sA.environmentIntensity=.22;sB.environmentIntensity=.55;g.dispose()}

/* ---------- picture ---------- */
const HF=THREE.HalfFloatType,rt=(s,d)=>new THREE.WebGLRenderTarget(8,8,{type:HF,samples:s,depthBuffer:d}),hdr=rt(4,true),b=[rt(0,false),rt(0,false),rt(0,false),rt(0,false)];
const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);
const pass=(u,f)=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+f});
const down=pass({t:{value:null},p:{value:new THREE.Vector2}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++)c+=min(texture2D(t,v+(vec2(x,y)-1.5)*p).rgb,vec3(8.));gl_FragColor=vec4(c/16.,1.);}');
const blur=pass({t:{value:null},p:{value:new THREE.Vector2}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);float W=0.;for(int i=-7;i<=7;i++){float w=exp(-float(i*i)/22.);c+=texture2D(t,v+p*float(i)).rgb*w;W+=w;}gl_FragColor=vec4(c/W,1.);}');
const last=pass({t:{value:hdr.texture},a:{value:b[0].texture},z:{value:b[2].texture},s:{value:0},asp:{value:1}},`uniform sampler2D t,a,z;uniform float s,asp;vec3 fit(vec3 x){vec3 p=x*(x+.0245786)-.000090537,q=x*(.983729*x+.4329510)+.238081;return p/q;}
 vec3 film(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(O*fit(I*(c/.6)),0.,1.);}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+s)*43758.5453);}
 void main(){vec3 c=texture2D(t,v).rgb;c=mix(c,texture2D(a,v).rgb,.07)+texture2D(z,v).rgb*.075;vec2 d=(v-.5)*vec2(min(asp,1.2),1.);c*=1.-.45*smoothstep(.3,.95,length(d)*1.2);c=film(c*1.12);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.94);c=mix(c*vec3(.92,.99,1.07),c*vec3(1.03,1.,.95),smoothstep(.05,.5,l));c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy)-.5)*.022;gl_FragColor=vec4(c,1.);}`);
const draw=(m,to)=>{quad.material=m;R.setRenderTarget(to);R.render(qs,qc)};
let ratio=Math.min(devicePixelRatio||1,2),w=1,h=1;
const lay={c:.3,Hv:6.4,f:.78,Hf:1.6};
function layout(){w=innerWidth;h=innerHeight;R.setPixelRatio(ratio);R.setSize(w,h,false);const a=w/h,k=ease(S.k);
 const Hv=mix(Math.max(3.05/a,3.8/.585),Math.max(3.3/a,4.5),k),c=mix(.305,.47,k),ey=.42,dist=Hv/2/Math.tan(25*RAD);
 cA.aspect=a;cA.position.set(look.x,ey+look.y,D/2+dist);cA.setViewOffset(w,h,0,h/2+ey/Hv*h-c*h,w,h);cA.updateProjectionMatrix();lay.Hv=Hv;lay.c=c;
 const Hf=Math.max(1.86,.62/a),d2=Hf/2/Math.tan(12*RAD),tl=15*RAD;cB.aspect=a;cB.position.set(0,.3+Math.sin(tl)*d2,Math.cos(tl)*d2);cB.lookAt(0,.3,0);cB.setViewOffset(w,h,0,h/2-(.755+k*.6)*h,w,h);cB.updateProjectionMatrix();lay.Hf=Hf;
 const x=Math.round(w*ratio),y=Math.round(h*ratio);if(hdr.width!==x||hdr.height!==y){hdr.setSize(x,y);b[0].setSize(x>>2,y>>2);b[1].setSize(x>>2,y>>2);b[2].setSize(x>>4,y>>4);b[3].setSize(x>>4,y>>4)}VH.value=y/2;last.uniforms.asp.value=a}
const look={x:0,y:0,tx:0,ty:0};
function render(){layout();A.g.updateMatrixWorld(true);
 R.setRenderTarget(hdr);R.setClearColor('#06080b',1);R.clear();R.render(sA,cA);R.clearDepth();if(S.k<.98)R.render(sB,cB);
 down.uniforms.t.value=hdr.texture;down.uniforms.p.value.set(1/hdr.width,1/hdr.height);draw(down,b[0]);const bl=(i,j)=>{blur.uniforms.t.value=b[i].texture;blur.uniforms.p.value.set(1/b[i].width,0);draw(blur,b[j]);blur.uniforms.t.value=b[j].texture;blur.uniforms.p.value.set(0,1/b[i].height);draw(blur,b[i])};
 bl(0,1);down.uniforms.t.value=b[0].texture;down.uniforms.p.value.set(1/b[0].width,1/b[0].height);draw(down,b[2]);bl(2,3);last.uniforms.s.value=calm?0:T%7;draw(last,null)}

/* ---------- words ---------- */
let sayT=0;function say(s,d=3.2){$('say').textContent=s;$('say').classList.add('on');sayT=d}
const HINTS=[['暗い部屋で、何かが光って揺れている。','ランプのひもを引けそうだ。','部屋の右上で光っている、ランプのひもに触れる。'],
 ['瓶の中の部屋は、この部屋とそっくりだ。瓶に触れてみよう。','瓶を指でなぞると傾く。本棚は、何かにつかえている。','瓶を下へなぞってトランクを手前にどかし、床の鍵に触れて拾う。'],
 ['扉は本棚の裏にある。','本棚には車輪がついている。右へ傾ければ滑りそうだ。','瓶を右へなぞって、本棚を端まで滑らせる。'],
 ['鍵穴は大きすぎる。でも形は、小さな鍵と同じだ。','瓶に入れた物は、この部屋にも入ってくる。瓶の栓に触れると抜ける。','栓を抜いて、鍵を瓶の口まで運んで離す。'],
 ['巨大な鍵は、重くて持てない。','滑らせればいい。扉は部屋の奥にある。','瓶を上へなぞって、奥へ傾ける。'],
 ['扉とガラスのすきまに、何か置いてある。','水差しだ。触れると手に取れる。','扉の足もとにある水差しに触れる。'],
 ['出口は、天井の穴しかない。でも高すぎる。','体を浮かせるものがあればいい。','水差しを瓶の口まで運ぶ。栓は抜いておく。'],
 ['水が足りない。天井から、ときどき1滴落ちてくるのはなぜだろう。','瓶に入った水は、この部屋に落ちてくる。この部屋の水を、瓶に入れたらどうなるだろう。','栓を抜いた瓶を、上の部屋の水まで指で運んで離す。']];
const step=()=>!S.lit?0:!S.found?1:!S.key&&S.shelf.x<.99?2:!S.key?3:S.ins<1?(S.shelf.x<.99?2:4):S.jug==='room'?5:S.jug==='hand'?6:7;
let hs=-1,hl=0;const hintUI=()=>{const s=step();if(s!==hs){hs=s;hl=0}$('ht').textContent=HINTS[s][hl];$('hmore').hidden=hl>1;$('hint').hidden=false};
$('bhint').onclick=hintUI;$('hmore').onclick=()=>{hl++;hintUI()};$('hclose').onclick=()=>$('hint').hidden=true;
$('bmute').onclick=()=>{sound=!sound;$('bmute').textContent=sound?'音を消す':'音を出す';$('bmute').setAttribute('aria-pressed',!sound);if(out)out.gain.value=sound?.7:0};
function restart(){S=fresh();hs=-1;anims.length=0;drag=null;itemAt.key=null;itemAt.jug=null;sB.add(bottle);bottle.scale.setScalar(1);bottle.position.set(0,0,0);bottle.rotation.set(0,0,0);carry.set(0,0,0);$('end').hidden=true;$('hint').hidden=true;look.tx=look.ty=0}
$('bre').onclick=restart;$('again').onclick=()=>{audio();restart()};

/* ---------- things that take time ---------- */
const anims=[];const tween=(d,f)=>new Promise(r=>anims.push({t:0,d,f,r}));
let corkP=1,corkBusy=false;
async function toggleCork(){if(corkBusy)return;corkBusy=true;const open=S.cork===1;if(open){S.cork=0;sfx.pop();later(()=>sfx.lid(),90)}await tween(.55,k=>{S.lid=open?ease(k):1-ease(k)});if(!open){S.cork=1;sfx.click();sfx.thud(.7);S.shake=.3}corkBusy=false}
function dropKey(){S.key={y:MOUTH,z:0,v:0,lie:0,n:0,vz:0};sfx.ting(.5)}
async function pour(){S.jug='pour';S.goal=.5;await tween(4.6,()=>{});S.jug='gone';S.dropIn=1.6}
function sink(){S.sunk=1;S.jug='gone';sfx.plop();
 /* hand the bottle from the desk scene to the room, keeping it where the finger left it */
 const p=V();hold.getWorldPosition(p);const n=p.clone().project(cB);const o=V(n.x,n.y,.5).unproject(cA).sub(cA.position).normalize();const at=cA.position.clone().addScaledVector(o,(D/2-.35-cA.position.z)/o.z);A.g.worldToLocal(at);
 const s0=lay.Hv/lay.Hf*.82;A.g.add(bottle);bottle.position.set(at.x,at.y-.23*s0,at.z);bottle.scale.setScalar(s0);carry.set(0,0,0);const a=bottle.position.clone(),e=V(-.52,F+.01,.95);
 tween(1.5,k=>{const q=ease(k);bottle.position.lerpVectors(a,e,q);bottle.position.y+=Math.sin(q*3.14)*.25;bottle.scale.setScalar(mix(s0,1.45,q))}).then(()=>{sfx.plop();S.rise=.0001;S.goal=2.3})}

/* ---------- hands ---------- */
let drag=null;const itemAt={key:null,jug:null},carry=V();
const restKey=V(-.16,.012,.4),restJug=V(.27,0,.27),restCork=V(-.3,.045,.24);
const scr=(p,c)=>{const n=p.clone().project(c);return{x:(n.x+1)/2*w,y:(1-n.y)/2*h}},near=(p,c,x,y)=>{const s=scr(p,c);return Math.hypot(s.x-x,s.y-y)};
const local=(x,y,z)=>A.g.localToWorld(V(x,y,z)),mouthP=()=>hold.localToWorld(V(0,MY,0));
const onDesk=(x,y,z=.12)=>{const o=V(x/w*2-1,1-y/h*2,.5).unproject(cB).sub(cB.position).normalize();return cB.position.clone().addScaledVector(o,(z-cB.position.z)/o.z)};
function pick(x,y){if(S.sunk)return'room';const u=Math.min(1.25,h/760);
 if(S.found&&!S.key&&near(iKey.position,cB,x,y)<46*u)return'key';if(S.jug==='hand'&&near(iJug.position.clone().add(V(0,.08,0)),cB,x,y)<52*u)return'jug';
 if(near(cork.position,cB,x,y)<34*u)return'cork';const c=scr(hold.localToWorld(V(0,0,0)),cB),q=h/lay.Hf;if(Math.abs(x-c.x)<.29*q&&y>c.y-.42*q&&y<c.y+.33*q)return'bottle';return'room'}
cv.addEventListener('pointerdown',e=>{if(!playing||drag||S.done)return;audio();try{cv.setPointerCapture(e.pointerId)}catch(_){}drag={id:e.pointerId,sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY,mv:0,what:pick(e.clientX,e.clientY)}});
cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;drag.x=e.clientX;drag.y=e.clientY;const dx=drag.x-drag.sx,dy=drag.y-drag.sy;drag.mv=Math.max(drag.mv,Math.hypot(dx,dy));
 if(drag.what==='cork'&&drag.mv>14)drag.what='bottle';
 if(drag.what==='bottle'){const u=Math.min(w,460)*.3;S.tr=clamp(dx/u,-1,1)*17*RAD;S.tp=clamp(dy/u,-1,1)*17*RAD;drag.lift=S.level>.3&&!S.sunk?clamp((-dy-h*.13)/(h*.08),0,1):0}
 else if(drag.what==='room'){look.tx=clamp(-dx/w,-1,1)*1.1;look.ty=clamp(dy/h,-1,1)*.7}
 else if(drag.what==='key'||drag.what==='jug')itemAt[drag.what]=onDesk(drag.x,drag.y-(e.pointerType==='touch'?30:0))});
const up_=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;S.tr=S.tp=0;look.tx=look.ty=0;
 if(d.what==='cork'){toggleCork();return}
 if(d.what==='bottle'){if(d.lift>.6){if(scr(hold.localToWorld(V()),cB).y<h*.62){if(S.cork)say('栓がしまっていて、水が入らない。');else if(S.jug!=='pour')sink()}}else if(d.mv<8){hit(1500,.5,.12,'sine',.99);later(()=>{hit(95,.9,.5);S.shake=Math.max(S.shake,.25)},130)}return}
 if(d.what==='key'||d.what==='jug'){const p=itemAt[d.what];itemAt[d.what]=null;if(!p)return;const m=mouthP();if(Math.hypot(p.x-m.x,p.y-m.y)<.17){if(S.cork){sfx.click();say('栓がしまっている。')}else if(d.what==='key')dropKey();else pour()}return}
 if(d.mv<12)tap(d.x,d.y)};cv.addEventListener('pointerup',up_);cv.addEventListener('pointercancel',up_);
function tap(x,y){const n=(a,b,c)=>near(local(a,b,c),cA,x,y),u=Math.min(1.3,h/700);
 if(!S.lit){if(near(A.lamp.localToWorld(V(.1,-1.2,0)),cA,x,y)<85*u){sfx.click();S.lit=.01;tween(.5,k=>S.lit=k<.25?k*3:k<.4?.25:ease(k)).then(()=>nudge())}return}
 if(!S.found&&S.trunk.z>-.7&&n(.85,F,-1.12)<55*u){S.found=true;sfx.ting(1);say('小さな鍵を拾った。');return}
 if(S.jug==='room'&&S.door>.8&&n(.12,F+.2,-1.6)<62*u){S.jug='hand';sfx.ting(.7);say('水差しだ。水が少し残っている。');return}
 if(S.door>.8&&n(0,F+1.1,-1.6)<80*u){say('ガラスだ。向こうに、巨大な机が見える。');return}
 if(S.shelf.x>.9&&S.ins<1&&n(0,F+.95,-1.45)<80*u){say('鍵穴が、人の頭ほどある。');return}
 if(S.key&&S.ins===0&&n(0,F,S.key.z)<60*u){say('重い。びくともしない。');return}
 if(n(0,C,0)<60*u){say(S.lid>.5?'穴の向こうは暗い。とても手が届かない。':'天井に、丸い板がはまっている。');return}
 if(n(-.98,.62,-1.5)<50*u){say('夜の海が見える。');return}
 if(S.shelf.x<.9&&n(0,F+1,-1.1)<90*u){say('車輪のついた本棚。手で押しても動かない。');return}
 if(n(.85,F+.2,S.trunk.z)<55*u)say('重いトランクだ。')}
function nudge(){/* the bottle stirs once by itself, and the room with it */tween(1.6,k=>{if(!drag){S.tr=Math.sin(k*9.42)*9*RAD*(1-k)}}).then(()=>{if(!drag)S.tr=0})}

/* ---------- the world's rules ---------- */
const slide=(o,k,a,lo,hi,dt,hitV)=>{const g=Math.abs(a)>5*RAD?Math.sin(a)*9:0;o.v+=g*dt;if(!g)o.v*=Math.exp(-dt*7);o.v*=Math.exp(-dt*.9);o[k]+=o.v*dt;let b=0;if(o[k]<lo){b=-o.v;o[k]=lo;o.v*=-.18}if(o[k]>hi){b=o.v;o[k]=hi;o.v*=-.18}if(b>.35){sfx.thud(Math.min(1,b*.45)*hitV);S.shake=Math.max(S.shake,Math.min(.5,b*.2)*hitV)}return Math.abs(o.v)};
function update(dt){T+=dt;if(playing&&!S.done)S.secs+=dt;
 for(const a of[...anims]){a.t+=dt/a.d;a.f(Math.min(1,a.t));if(a.t>=1){const i=anims.indexOf(a);if(i>=0)anims.splice(i,1);a.r()}}
 if(sayT>0&&(sayT-=dt)<=0)$('say').classList.remove('on');
 const lift=drag?.lift||0,sp=(x,v,to,k,c)=>v+((to-x)*k-v*c)*dt;
 const tr=S.tr*(1-lift),tp=S.tp*(1-lift);S.vr=sp(S.roll,S.vr,tr,90,16);S.roll+=S.vr*dt;S.vp=sp(S.pitch,S.vp,tp,90,16);S.pitch+=S.vp*dt;
 const sway=calm?0:.006;const r=S.roll+Math.sin(T*.55)*sway,p=S.pitch+Math.sin(T*.43+1)*sway*.7;
 /* roll > 0 : right side goes down. pitch > 0 : the near side goes down */
 S.lvr=sp(S.lampR,S.lvr,r,22,1.3);S.lampR+=S.lvr*dt;S.lvp=sp(S.lampP,S.lvp,-p,22,1.3);S.lampP+=S.lvp*dt;
 const deep=S.level>.42;
 if(!S.rise){const c=S.shelf.x>.1;slide(S.trunk,'z',p,c?-.82:-1.2,1.12,dt,1);if(S.shelf.x<1){const free=S.trunk.z>-.62;const v=slide(S.shelf,'x',r,0,free||S.shelf.x>.1?1:.085,dt,1);if(S.shelf.x>=1){sfx.click();S.shelf.x=1;S.shake=.5}}
  slide(S.chair,'x',r,-1.1,-.55,dt,.6)}slide(S.ball,'x',r,-1.3,1.3,dt,.3);
 {const v=Math.abs(S.shelf.v)*(S.shelf.x<1?1:0)+Math.abs(S.trunk.v)+Math.abs(S.chair.v)*.4;if(v>.3&&Math.random()<dt*22)puff(130+v*60,.12,Math.min(.5,v*.16),2)}
 const K=S.key;if(K){if(K.y>F+.075||K.lie<1){K.v-=9.8*dt;K.y+=K.v*dt;const fl=F+mix(.62,.06,K.lie);if(K.y<fl){K.y=fl;if(K.v<-1&&K.n<3){if(!K.n){sfx.boom();sfx.ting(1);S.shake=1.3}else sfx.thud(.5);K.n++;K.v*=-.22}else K.v=0}if(K.n)K.lie=Math.min(1,K.lie+dt*2.1);if(K.lie>=1&&K.y<F+.075){K.y=F+.06}}
  if(K.lie>=1&&S.ins===0){K.lay??=1;const o={z:K.z,v:K.vz};slide(o,'z',p,S.shelf.x>=1?-.86:-.5,.5,dt,.8);K.z=o.z;K.vz=o.v;if(K.z<=-.84&&S.shelf.x>=1){S.ins=.001;sfx.ting(.6)}}
  if(S.ins>0&&S.ins<2){const was=S.ins;S.ins=Math.min(2,S.ins+dt*.85);if(was<1&&S.ins>=1)sfx.click();if(was<1.9&&S.ins>=1.9){sfx.thud(1);tween(2,k=>S.door=Math.max(.001,k)).then(()=>{say('外じゃない。ガラスの壁だ。',4);})}}}
 /* water */
 {const pouring=S.jug==='pour';let rate=0;if(S.level<S.goal){if(S.rise)rate=mix(.1,.42,clamp(S.level/2,0,1));else if(pouring)rate=.125}S.level=Math.min(S.goal,S.level+rate*dt);const fl=S.rise?(S.level<S.goal?1+S.level*.15:.6):pouring&&S.level<S.goal?.7:0;S.flow+=(fl-S.flow)*(1-Math.exp(-dt*3));
  if(S.rise){S.rise=Math.min(1,S.rise+dt*.16);S.k=Math.min(1,S.k+dt*.3);if(S.level>=S.goal-.02&&!S.done){S.done=true;later(()=>{$("et").innerHTML=`${Math.floor(S.secs/60)}分${Math.floor(S.secs%60)}秒。<br>この先は、まだ作っていません。`;$('end').hidden=false},1800)}}
  S.wvr=sp(S.wr,S.wvr,r,30,2.2);S.wr+=S.wvr*dt;S.wvp=sp(S.wp,S.wvp,p,30,2.2);S.wp+=S.wvp*dt;
  U.n.value.set(-Math.sin(S.wr),1,-Math.sin(S.wp)).normalize();U.lv.value=S.level>.003?F+S.level:-9;U.t.value=T%600;U.lit.value=S.lit;U.flow.value=S.flow;U.lamp.value.set(.85+Math.sin(S.lampR)*.9,C-1,.1);
  if(pourG&&AC)pourG.gain.setTargetAtTime(S.flow*.34,AC.currentTime,.15);if(S.flow>.4)S.shake=Math.max(S.shake,.05*S.flow)}
 /* one drop into the bottle is one drop into the room */
 if(S.jug==='gone'&&!S.sunk&&!S.cork){S.dropIn-=dt;if(S.dropIn<=0&&S.drop===null){S.drop=0;sfx.drip(.3)}if(S.drop!==null){S.drop+=dt;if(MOUTH-4.9*S.drop*S.drop<U.lv.value){S.drop=null;S.dropIn=4.5;sfx.drip(1);S.flow=.25}}}else S.drop=null;
 S.shake*=Math.exp(-dt*5);look.x+=(look.tx-look.x)*(1-Math.exp(-dt*7));look.y+=(look.ty-look.y)*(1-Math.exp(-dt*7));
 const j=calm?0:S.shake*.03,vis=calm?0:1;A.g.rotation.set(p*vis,0,-r*vis);A.g.position.set((Math.random()-.5)*j,(Math.random()-.5)*j,0);
 const L=S.lit*(1+(calm?0:.03*Math.sin(T*9)+.02*Math.sin(T*23)));spot.intensity=24*L;bulb.intensity=7*L;hole.intensity=S.lid*1.3;night.intensity=mix(.8,.9,S.lit);
 /* bottle on the desk */
 if(!S.sunk){if(lift>0){const q=onDesk(drag.x,drag.y,0);carry.lerp(V(q.x*lift,Math.max(0,q.y-.2)*lift,0),1-Math.exp(-dt*14))}else carry.multiplyScalar(Math.exp(-dt*8));bottle.position.set(carry.x,carry.y,0);hold.rotation.set(p,0,-r);hold.position.y=.23+(Math.abs(Math.sin(r))+Math.abs(Math.sin(p)))*.2;B.shadow.material.opacity=.75*Math.exp(-carry.y*4)}else{hold.rotation.set(0,0,0);hold.position.y=.23;B.shadow.material.opacity=.3}
 bottle.updateMatrixWorld(true);corkP+=(S.cork-corkP)*(1-Math.exp(-dt*11));{const m=hold.localToWorld(V(0,MY+.012,0)),q=ease(corkP);cork.position.lerpVectors(restCork,m,q);cork.position.y+=Math.sin(q*3.14)*.12;cork.quaternion.identity();cork.rotation.set(p*q,0,-r*q);if(S.sunk)cork.position.copy(restCork)}
 pose(A);pose(B);
 {const l=B.lamp.localToWorld(V(0,-1,0)),s=S.sunk;inB.position.copy(l);inB.intensity=s?0:.24*L;inA.position.copy(l);inA.intensity=s?.35*L:0}
 /* what is in the hand */
 iKey.visible=S.found&&!S.key;if(iKey.visible){const to=itemAt.key||restKey;iKey.position.lerp(to,1-Math.exp(-dt*16));const q=itemAt.key?1:0;iKey.rotation.x+=((q?0:-1.57)-iKey.rotation.x)*(1-Math.exp(-dt*12));iKey.rotation.z=q?0:.6;const m=mouthP(),d=itemAt.key?clamp(iKey.position.distanceTo(m)/.3,0,1):1;iKey.scale.setScalar(SC*KS*(1+.45*d))}else iKey.position.set(-.1,.5,-.2);
 iJug.visible=S.jug==='hand'||S.jug==='pour';stream.visible=false;if(iJug.visible){const m=mouthP();if(S.jug==='pour'){iJug.position.lerp(V(m.x+.17,m.y+.07,.02),1-Math.exp(-dt*9));const a=anims.length?clamp(S.level/.5,0,1):1;iJug.rotation.z+=((S.level<S.goal?1.25+a*.35:.2)-iJug.rotation.z)*(1-Math.exp(-dt*5));if(S.level<S.goal&&iJug.rotation.z>.9){stream.visible=true;const tip=iJug.localToWorld(V(-.075,.275,0));stream.position.copy(tip);stream.position.x=mix(tip.x,m.x,.5);stream.scale.y=Math.max(.02,tip.y-m.y+.12)}}
  else{iJug.position.lerp(itemAt.jug?itemAt.jug.clone().add(V(0,-.08,0)):restJug,1-Math.exp(-dt*16));iJug.rotation.z*=Math.exp(-dt*8)}}else iJug.position.set(.1,.5,-.2);
 iGl.visible=(iKey.visible&&!itemAt.key)||(S.jug==='hand'&&!itemAt.jug);if(iGl.visible){iGl.position.copy(iKey.visible?iKey.position:iJug.position.clone().add(V(0,.1,0)));iGl.material.opacity=.28+.2*Math.sin(T*4)}
 bead.visible=S.dropIn<.32&&S.drop===null&&S.jug==='gone'&&!S.cork&&!S.sunk;if(bead.visible){const m=mouthP();bead.position.set(m.x,m.y+.45*S.dropIn/.32,m.z)}}

/* ---------- loop ---------- */
let lastT=0,acc=0,n=0;const manual=location.hash==='#manual';
function frame(t){if(!manual)requestAnimationFrame(frame);const dt=Math.min(.05,(t-lastT)/1000||.016);const raw=t-lastT;lastT=t;if(document.hidden)return;let d=dt;while(d>0){update(Math.min(d,1/60));d-=1/60}render();
 if(raw<200){acc+=raw;if(++n===50){const a=acc/n;acc=n=0;if(a>24&&ratio>1)ratio=Math.max(1,ratio-.25)}}}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
const begin=()=>{audio();playing=true;$('title').classList.add('off');$('bar').classList.add('on')};$('start').onclick=begin;
man.onLoad=()=>{$('start').disabled=false;$('start').textContent='はじめる'};man.onError=()=>man.onLoad();
window.__g={get S(){return S},update,render,begin,scr,cA,cB,local,mouthP,cork,iKey,iJug,hold,A,R,step,get lay(){return lay},V};
if(manual){update(.016);render()}else requestAnimationFrame(frame);
