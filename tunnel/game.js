/* 「トンネルのあいだだけ」試作
   The screen is the window glass. You are what is reflected in it; the person beyond is real and does as you do.
   Metres. The glass is the plane z=0: the real car lies at z<0, yours at z>0. */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const $=i=>document.getElementById(i),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,ease=k=>k*k*(3-2*k),near=(r,dt)=>1-Math.exp(-r*dt);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,manual=location.hash==='#manual';
const STEP=.45,ME=[-2,1],THEY=[-2,3],WALLX=.74;/* how far each can go; the partition on your side stands at WALLX */
const R=new THREE.WebGLRenderer({canvas:$('view'),antialias:true,powerPreference:'high-performance'});
R.toneMapping=THREE.AgXToneMapping;R.toneMappingExposure=1.12;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.localClippingEnabled=true;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(66,1,.04,30);scene.background=new THREE.Color('#010203');

/* ---------- sound, all made here ---------- */
let AC=null,out,noise,rail,roar,muted=false;
function audio(){if(AC){AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 out=AC.createGain();out.gain.value=.75;out.connect(AC.destination);noise=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate);const d=noise.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=.97*b+.03*(Math.random()*2-1);d[i]=b*7}
 const loop=(t,f,q)=>{const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;s.loop=true;b.type=t;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(out);s.start();return{g:g.gain,f:b.frequency}};rail=loop('lowpass',900,.3);roar=loop('lowpass',170,.8)}
const to=(p,v,t=.4)=>{if(AC)p.setTargetAtTime(v,AC.currentTime,t)};
function place_(inside){if(!AC)return;to(rail.g,inside?.05:.16);to(rail.f,inside?420:1500);to(roar.g,inside?.55:.12,.25)}
function tone(f,len,v,type='sine',end=1,at=0){if(!AC)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(end!==1)o.frequency.exponentialRampToValueAtTime(f*end,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05)}
function hiss(f,len,v,type='bandpass',q=.8,at=0){if(!AC)return;const t=AC.currentTime+at,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*2);s.stop(t+len+.05)}
const snd={step:(at=0)=>{tone(95,.12,.22,'sine',.6,at);hiss(700,.09,.5,'bandpass',.7,at)},thunk:()=>{tone(130,.22,.5,'triangle',.45);tone(610,.5,.05);hiss(1800,.06,.7)},glass:()=>{tone(1480,1.3,.035);tone(2217,1.0,.016)},cloth:()=>hiss(2300,.35,.35),grab:()=>{hiss(1500,.12,.8);tone(240,.1,.12,'sine',.7)},key:()=>[0,.06,.13].forEach((a,i)=>tone(2600+i*430,.35,.05,'triangle',1,a)),clack:()=>{for(const a of[0,.13]){tone(72,.14,.22,'sine',.7,a);hiss(420,.07,.6,'bandpass',.8,a)}},blind:()=>{hiss(900,.7,1.4,'bandpass',.6);tone(110,.25,.45,'sine',.5,.62)},buzz:()=>[0,.3].forEach(a=>tone(150,.2,.10,'sawtooth',1,a)),low:()=>{tone(55,3.4,.4);tone(58.4,3.4,.3)}};
const shiver=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------- loading ---------- */
const TX={},man=new THREE.LoadingManager(),tl=new THREE.TextureLoader(man);
function tex(n,srgb,rep=1){const k=n+rep;if(TX[k])return TX[k];const t=tl.load('./tex/'+n+'.webp');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.setScalar(rep);t.anisotropy=6;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return TX[k]=t}
let HD,BUF;
async function unpack(){const r=await fetch('./car.bin');if(!r.ok)throw Error('car.bin');let b=await r.arrayBuffer();if(new Uint8Array(b,0,2)[0]===31)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();const n=new DataView(b).getUint32(0,true);HD=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));BUF=b.slice(4+n)}
const AR={uint16:Uint16Array,uint32:Uint32Array,int8:Int8Array,uint8:Uint8Array,int16:Int16Array},get=([o,n,t])=>new AR[t](BUF,o,n);
function shape(m){const g=new THREE.BufferGeometry(),q=get(m.p),n=q.length/3,P=new Float32Array(n*3),u=get(m.uv),U=new Float32Array(n*2);for(let i=0;i<n*3;i++)P[i]=q[i]/65535*m.ex+m.lo[i%3];for(let i=0;i<n*2;i++)U[i]=u[i]/65535*m.us+m.uo[i%2];
 g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(get(m.nr),3,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2));if(m.u2)g.setAttribute('uv1',new THREE.BufferAttribute(get(m.u2),2,true));if(m.j){g.setAttribute('skinIndex',new THREE.BufferAttribute(get(m.j),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(get(m.w),4,true))}
 if(m.m==='hair')for(let i=0;i<n;i++){/* the fringe is combed aside: both eyes have to be seen */const x=P[i*3],y=P[i*3+1],z=P[i*3+2];if(z<.05||x>.05)continue;const k=ease(clamp((1.553-y)/.055,0,1))*clamp((z-.05)/.03,0,1),t=x<-.092?x:-.092+.142*Math.pow((x+.092)/.142,2.2),dx=(t-x)*k;P[i*3]+=dx;P[i*3+2]+=dx*.55}
 if(m.mo){g.morphTargetsRelative=true;g.morphAttributes.position=['blink','wide','mouth'].map(k=>{const D=new Float32Array(n*3),[mx,w,d]=m.mo[k],W=get(w),Q=get(d);W.forEach((v,i)=>{for(let c=0;c<3;c++)D[v*3+c]=Q[i*3+c]/32767*mx});return new THREE.BufferAttribute(D,3)})}
 g.setIndex(new THREE.BufferAttribute(get(m.i),1));return g}

/* ---------- surfaces. The car's own light was worked out beforehand (light.webp, square-rooted); lamps here only touch people and things ---------- */
const LOOK={floor:['floor',1.1,'#6f726c',1,0],wall:['wall',1,'#c9c4b2',1,0],ceil:['wall',.8,'#dedcd2',1,0],door:['steel',.9,'#b9bcba',.9,.55],steel:['steel',2,'#c4c7c8',.75,1],seat:['seat',1.15,'#ffffff',1,0],kick:['wall',1,'#4a4038',1,0],rubber:[null,1,'#101112',.7,0],print:['print',1,'#ffffff',.6,0],
 leather:['leather',2.2,'#6b3a1e',.95,0],brassp:['steel',4,'#d6ad62',.6,1],phone:[null,1,'#0c0d10',.25,.3],tag:[null,1,'#a2252c',.45,0],outfit:['outfit',1,'#6d7688',1,0],skirt:['wool',7,'#272b35',1,0],belt:[null,1,'#141213',.42,0],scarf:['knit',1.9,'#b01f2b',1,0],shoes:['shoes',1,'#8a8a8a',.6,0],hair:['hair',1,'#1f1917',.5,0],skin:['skin',1,'#ffffff',.52,0],brows:['brows',1,'#5b4a45',.9,0],lashes:['lashes',1,'#2a2020',.9,0],eyes:['eyes',1,new THREE.Color(1.5,1.45,1.4),.08,0]};
const NOR=new Set(['floor','wall','steel','seat','leather','wool','knit']),CLIP={real:new THREE.Plane(V(0,0,-1),0),mine:new THREE.Plane(V(0,0,1),0)};let flick={value:1};
function surf(n,baked,side){const[t,rep,c,r,m]=LOOK[n]||LOOK.wall,o={color:c,roughness:r,metalness:m,envMapIntensity:baked?1:.78};if(t){if(n!=='leather')o.map=tex(t+'_c',1,rep);if(NOR.has(t)){o.normalMap=o.roughnessMap=tex(t+'_n',0,rep);{const b=baked?(n==='seat'?.9:.6):n==='steel'||n==='leather'?.35:.75;o.normalScale=new THREE.Vector2(b,b)}o.roughness=r}}
 if(baked){o.lightMap=TX.light;o.lightMapIntensity=Math.PI*HD.k.lm;o.clippingPlanes=[CLIP[side]]}
 if(n==='hair'||n==='brows'||n==='lashes'){o.side=2;if(n==='hair'){o.alphaTest=.3;o.alphaToCoverage=true;o.envMapIntensity=.22}else{o.transparent=true;o.depthWrite=false;o.polygonOffset=true;o.polygonOffsetFactor=-2}}if(n==='eyes'){o.alphaTest=.3;o.envMapIntensity=1.3}if(n==='skirt'||n==='belt')o.side=2;
 const M=new THREE.MeshStandardMaterial(o);M.onBeforeCompile=s=>{let f=s.fragmentShader;
  if(o.normalMap)f=f.replace('#include <normal_fragment_maps>',THREE.ShaderChunk.normal_fragment_maps.replace(/mapN = texture2D\( normalMap, vNormalMapUv \)\.xyz \* 2\.0 - 1\.0/,'mapN=nmap(texture2D(normalMap,vNormalMapUv).xy)')).replace('#include <common>','#include <common>\nvec3 nmap(vec2 q){q=q*2.-1.;return vec3(q,sqrt(max(.05,1.-dot(q,q))));}').replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness;\n#ifdef USE_ROUGHNESSMAP\nroughnessFactor*=mix(.12,1.,texture2D(roughnessMap,vRoughnessMapUv).b);\n#endif');
  if(baked){s.uniforms.flick=flick;f=f.replace('#include <common>','#include <common>\nuniform float flick;').replace('#include <lights_fragment_begin>',THREE.ShaderChunk.lights_fragment_begin.replace(/#if \( NUM_(DIR|POINT|SPOT)_LIGHTS > 0 \)/g,'#if 0 && ( NUM_$1_LIGHTS > 0 )')).replace('#include <lights_fragment_maps>',THREE.ShaderChunk.lights_fragment_maps.replace('vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;','vec3 lightMapIrradiance=lightMapTexel.rgb*lightMapTexel.rgb*lightMapIntensity*flick;').replace('iblIrradiance += getIBLIrradiance( geometryNormal );',''))}
  if(n==='skin')f=f.replace('#include <opaque_fragment>','{float e=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*vec3(.10,.03,.02)*e;}\n#include <opaque_fragment>');
  s.fragmentShader=f};M.customProgramCacheKey=()=>(baked?'b':'d')+(o.normalMap?'n':'')+(n==='skin'?'s':'');return M}

/* ---------- the person ---------- */
const Y=V(0,1),B={},rest={},body=new THREE.Group(),faces=[];let skel;const arm={};
function people(){const bs=HD.bones.map(([n,p,x,y,z,a,b,c])=>{const o=B[n]=new THREE.Bone();o.name=n;rest[n]=V(x,y,z);return o});HD.bones.forEach(([n,p],i)=>{bs[i].position.copy(rest[n]);if(p<0)body.add(bs[i]);else{bs[i].position.sub(rest[HD.bones[p][0]]);bs[p].add(bs[i])}});
 skel=new THREE.Skeleton(bs,HD.bones.map(b=>new THREE.Matrix4().makeTranslation(-b[2],-b[3],-b[4])));scene.add(body);
 for(const m of HD.mesh)if(m.g==='me'){const o=new THREE.SkinnedMesh(shape(m),surf(m.m));o.frustumCulled=false;scene.add(o);o.bindMode='detached';o.bind(skel,new THREE.Matrix4());o.castShadow=!['brows','lashes','eyes'].includes(m.m);o.receiveShadow=o.castShadow;if(m.mo)faces.push(o);if(m.m==='brows'||m.m==='lashes')o.renderOrder=2}
 {const o=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshStandardMaterial({color:'#120e0d',roughness:.8}));o.scale.set(.068,.10,.045);o.position.set(0,1.44,-.004).sub(rest.head);B.head.add(o)}
 for(const s of['L','R']){const sg=s==='L'?1:-1,r=n=>rest[n+'.'+s],sh=r('upperarm01'),el=r('lowerarm01'),wr=r('wrist'),a=el.clone().sub(sh),b=wr.clone().sub(el),f=r('finger3-1').clone().sub(wr).normalize(),ac=r('finger2-1').clone().sub(r('finger5-1')),p=V().crossVectors(ac,f).normalize();if(p.dot(V(-sg,-.6,0))<0)p.negate();
  arm[s]={s,sg,sh,a,b,la:a.length(),lb:b.length(),n:V().crossVectors(a,b).normalize(),f,p,curl:V().crossVectors(f,p).normalize(),q:new THREE.Quaternion(),c:.35,at:V(),pal:rest['finger3-1.'+s].distanceTo(wr)};
  /* the turn-back of the cuff, wide enough for a hand bent right back, and the wrist inside it */
  const lb=B['lowerarm02.'+s],d=b.clone().normalize(),w0=wr.clone().sub(r('lowerarm02')),c=new THREE.Mesh(new THREE.CylinderGeometry(.043,.040,.075,28,1,true),surf('skirt')),k=new THREE.Mesh(new THREE.SphereGeometry(.0225,18,12),surf('skin'));k.material.map=null;k.material.color.set('#cfa48c');c.quaternion.setFromUnitVectors(Y,d);c.position.copy(w0).addScaledVector(d,-.028);k.scale.set(1.12,1.35,1);k.quaternion.copy(c.quaternion);k.position.copy(w0).addScaledVector(d,-.017);c.castShadow=true;lb.add(c,k)}}
const basis=(a,n)=>{const x=a.clone().normalize(),z=V().crossVectors(x,n).normalize(),y=V().crossVectors(z,x);return new THREE.Matrix4().makeBasis(x,y,z)},turn=(a0,n0,a1,n1)=>new THREE.Quaternion().setFromRotationMatrix(basis(a1,n1).multiply(basis(a0,n0).transpose()));
const X=V(1),Z=V(0,0,1),qa=new THREE.Quaternion(),qb=new THREE.Quaternion(),rot=(n,ax,a)=>B[n].quaternion.setFromAxisAngle(ax,a),rot3=(n,x,y,z)=>B[n].quaternion.setFromEuler(new THREE.Euler(x,y,z,'YXZ'));
/* wrist to a point in the world, hand turned to a world orientation; worked out in the frame of the chest, where every bone rests unturned */
function reach(A,wrist,q,curl,thumb,out=.5){const s=A.s,par=B['upperarm01.'+s].parent,inv=par.matrixWorld.clone().invert(),pq=new THREE.Quaternion().setFromRotationMatrix(par.matrixWorld),org=rest[par.name],t=wrist.clone().applyMatrix4(inv).add(org),hq=pq.clone().invert().multiply(q);
 const d=t.sub(A.sh);let L=d.length();const mx=(A.la+A.lb)*.993;if(L>mx){d.multiplyScalar(mx/L);L=mx}const dir=d.clone().normalize(),x=(A.la*A.la-A.lb*A.lb+L*L)/(2*L),h=Math.sqrt(Math.max(0,A.la*A.la-x*x)),hint=V(A.sg*out,-1,-.35);hint.addScaledVector(dir,-hint.dot(dir)).normalize();
 const a1=dir.clone().multiplyScalar(x).addScaledVector(hint,h),b1=d.clone().sub(a1),n1=V().crossVectors(a1,b1).normalize(),q1=turn(A.a,A.n,a1,n1),q2=turn(A.b,A.n,b1,n1),by=n=>B[n+'.'+s];by('upperarm01').quaternion.copy(q1);by('lowerarm01').quaternion.copy(q1).invert().multiply(q2);
 const rel=q2.clone().invert().multiply(hq),ax=A.b.clone().normalize(),k=rel.x*ax.x+rel.y*ax.y+rel.z*ax.z,tw=new THREE.Quaternion(ax.x*k,ax.y*k,ax.z*k,rel.w).normalize();if(tw.w<0){tw.x*=-1;tw.y*=-1;tw.z*=-1;tw.w*=-1}const half=new THREE.Quaternion().slerp(tw,.6);by('lowerarm02').quaternion.copy(half);by('wrist').quaternion.copy(half.invert().multiply(rel));
 for(let i=2;i<=5;i++)for(let k=1;k<=3;k++)by(`finger${i}-${k}`).quaternion.setFromAxisAngle(A.curl,curl*(1+(i-2)*.05)*(k===1?.75:1.05));
 by('finger1-1').quaternion.setFromAxisAngle(A.f,A.sg*-thumb*.9);by('finger1-3').quaternion.setFromAxisAngle(A.curl,thumb*.4)}
const facing=(A,f,p)=>{const n=V(...p),d=V(...f).normalize();n.addScaledVector(d,-n.dot(d)).normalize();return turn(A.f,A.p,d,n)};

/* ---------- state ---------- */
const S={i:0,off:0,px:0,pz:-.95,cx:0,duck:0,bend:0,lean:0,walk:1,dir:1,bump:0,bumpT:0,hand:{L:{on:0,f:V()},R:{on:0,f:V()}},look:null,gaze:1,blink:1,wide:0,mouth:0,nextBlink:3,zoom:0,zoomAt:V(),zd:.3,lid:1,dark:1,blind:0,sway:0,own:null},T={now:0,lamp:0,left:0,n:0,run:false};
const fing={down:false,x:0,y:0,s:null,F:V(),on:false,t:0,obj:null};let mode='title',lock=true,hold=null,tunnels=0,bumps=0,started=0;
const idle=(A)=>({w:V(A.sg*.235,.815,.03),q:facing(A,[A.sg*.04,-1,.10],[-A.sg*1,0,.25]),c:.42,t:.3});
const GR={glass:A=>({o:V(-A.sg*.0,-.105,-.030),q:facing(A,[A.sg*.05,1,.10],[0,-.08,1]),c:.06,t:.05}),
 phoneFloor:A=>({o:V(0,.10,-.06),q:facing(A,[0,-1,.35],[0,-.35,-1]),c:.55,t:.4}),phone:A=>({o:V(A.sg*.030,-.108,-.052),q:facing(A,[-A.sg*.14,1,.05],[-A.sg*.1,0,1]),c:-.10,t:-.05}),
 bag:A=>({o:V(0,.012,-.082),q:facing(A,[-A.sg*.15,.05,1],[0,-1,.05]),c:1.35,t:.6}),flap:A=>({o:V(A.sg*.02,.02,-.10),q:facing(A,[-A.sg*.2,-.5,1],[-A.sg*.3,-1,-.3]),c:.5,t:.4}),
 key:A=>({o:V(A.sg*.035,-.088,-.052),q:facing(A,[-A.sg*.45,.85,.45],[-A.sg*.6,-.2,.5]),c:.95,t:.5}),blind:A=>({o:V(0,-.02,-.075),q:facing(A,[0,.45,1],[0,-1,.3]),c:1.25,t:.5})};
let car,mine,things={},blindM,straps,lampsG,lampM,fog,ring,shade1,key1,rim,glassM,part;

/* ---------- the set ---------- */
function build(){car=new THREE.Group();mine=new THREE.Group();mine.scale.z=-1;const mats={real:{},mine:{}};
 for(const m of HD.mesh){if(m.g==='me')continue;const g=shape(m);
  if(m.g==='static'){for(const[k,G]of[['real',car],['mine',mine]]){const M=m.m==='light'?new THREE.MeshBasicMaterial({color:new THREE.Color(5,4.8,4.4),clippingPlanes:[CLIP[k]]}):surf(m.m,true,k);if(k==='mine'&&(m.m==='print'||m.m==='seat'||m.m==='kick'))continue;G.add(new THREE.Mesh(g,M))}}
  else if(m.g==='pane'){const M=new THREE.MeshStandardMaterial({color:'#000',roughness:.06,metalness:0,envMapIntensity:1.1,transparent:true,opacity:.35,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor});car.add(new THREE.Mesh(g,M))}
  else{const G=things[m.g]||(things[m.g]=new THREE.Group());let M;if(m.m==='screen')M=new THREE.MeshBasicMaterial({map:phoneFace(),toneMapped:false});else if(m.m==='taglabel')M=new THREE.MeshStandardMaterial({map:label(),roughness:.5});else M=surf(m.m);const o=new THREE.Mesh(g,M);o.castShadow=true;G.add(o)}}
 scene.add(car,mine);for(const k in things)scene.add(things[k]);
 /* the tunnel: wall and passing lamps, beyond the far windows */
 const w=new THREE.Mesh(new THREE.PlaneGeometry(26,5),new THREE.MeshBasicMaterial({map:strip(),color:'#2b2e30'}));w.material.map.repeat.set(5,1);w.position.set(0,1.4,-3.5);car.add(w);lampsG=w;lampM=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color('#ffe6b0')}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform vec3 c;void main(){float a=1.-smoothstep(.0,1.,length(v*vec2(1.,1.4)));float k=smoothstep(.16,.08,abs(v.x))*smoothstep(.10,.05,abs(v.y));gl_FragColor=vec4(c*(a*a*.55+k*1.6),1.);\n#include <colorspace_fragment>\n}'}));lampM.scale.set(4.2,2.2,1);lampM.position.set(9,1.72,-3.44);car.add(lampM);
 /* straps, swaying together */
 const rg=new THREE.TorusGeometry(.052,.0085,8,20,Math.PI*2);rg.scale(1,.92,1);rg.translate(0,-.235,0);const bg=new THREE.BoxGeometry(.021,.185,.005);bg.translate(0,-.095,0);const N=9,mr=surf('wall');mr.map=mr.normalMap=mr.roughnessMap=null;mr.color.set('#cfc9b4');mr.roughness=.35;const mb=surf('rubber');mb.color.set('#2c2a27');straps=[new THREE.InstancedMesh(rg,mr,N),new THREE.InstancedMesh(bg,mb,N)];straps.forEach(o=>{o.frustumCulled=false;car.add(o)});
 /* the roller blind of the real window */
 const bc=canvas(64,512,(g,w,h)=>{g.fillStyle='#8f8a78';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=4){g.fillStyle=y%8?'rgba(0,0,0,.05)':'rgba(255,255,255,.05)';g.fillRect(0,y,w,2)}});bc.wrapS=bc.wrapT=THREE.RepeatWrapping;bc.repeat.set(20,1);
 blindM=new THREE.Group();const cl=new THREE.Mesh(new THREE.PlaneGeometry(4.3,1.6).translate(0,-.8,0),new THREE.MeshStandardMaterial({map:bc,side:2,roughness:.95,envMapIntensity:.25}));blindM.cloth=cl;const bar=new THREE.Mesh(new THREE.BoxGeometry(4.3,.03,.016),surf('steel'));blindM.bar=bar;blindM.add(cl,bar);blindM.position.set(0,1.985,-.022);scene.add(blindM);
 /* the glass itself: smears that catch the light, and breath where a hand has been */
 glassM=new THREE.Mesh(new THREE.PlaneGeometry(4.3,1.58),new THREE.MeshBasicMaterial({map:tex('glass',0),color:'#8fa5ad',transparent:true,opacity:.13,blending:THREE.AdditiveBlending,depthWrite:false}));tex('glass',0).repeat.set(2.7,1);glassM.position.set(0,1.21,.002);glassM.renderOrder=6;scene.add(glassM);
 const sp=(tx,c,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tx,color:c,transparent:true,opacity:o,depthWrite:false,toneMapped:false}));m.renderOrder=7;scene.add(m);return m};
 fog=sp(blob((d)=>Math.max(0,1-d)**1.6),'#c3ced2',0);ring=sp(blob(d=>Math.max(0,1-Math.abs(d-.82)/.13)**2),'#ffffff',0);ring.material.blending=THREE.AdditiveBlending;
 shade1=[0,1,2].map(()=>{const m=sp(blob(d=>Math.max(0,1-d)**1.3),'#000',.6);m.rotation.x=-Math.PI/2;m.renderOrder=1;return m});
 /* on your side only: a partition, clear above, that stops you one step short */
 part=new THREE.Group();const st=surf('steel'),pn=surf('wall'),bx=(w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);part.add(o)};bx(.022,.9,1.5,0,.45,.80,pn);bx(.03,.03,1.52,0,.91,.80,st);const cy=(r,h,x,y,z)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,16),st);o.position.set(x,y,z);part.add(o)};cy(.017,2.24,0,1.12,.055);const ac=new THREE.Mesh(new THREE.PlaneGeometry(1.48,1.05).rotateY(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#9fb4b8',roughness:.1,transparent:true,opacity:.10,side:2,depthWrite:false}));ac.position.set(0,1.45,.80);ac.renderOrder=8;part.add(ac);part.position.x=WALLX+.03;scene.add(part);
 /* two lamps for the living: one overhead, one from the windows behind */
 key1=new THREE.DirectionalLight('#fff1dc',2.0);key1.castShadow=true;key1.shadow.mapSize.set(1024,1024);const c=key1.shadow.camera;c.left=-1;c.right=1;c.top=1.3;c.bottom=-1.1;c.near=.2;c.far=5;key1.shadow.bias=-.0012;key1.shadow.normalBias=.012;key1.shadow.radius=4;scene.add(key1,key1.target);rim=new THREE.DirectionalLight('#ffdfae',0);scene.add(rim,rim.target);
 things.bag.home=V(1.545,1.335,-.36)}
function canvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=6;return t}
function blob(f){const n=96,d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=255*clamp(f(Math.hypot(x/(n-1)*2-1,y/(n-1)*2-1)),0,1)}const t=new THREE.DataTexture(d,n,n);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t}
function strip(){const t=canvas(512,256,(g,w,h)=>{g.fillStyle='#4d4f4d';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle=`rgba(${i%2?0:120},${i%2?0:115},${i%2?0:105},.10)`;g.fillRect((i*97)%w,0,3+(i*13)%30,h)}g.fillStyle='#1c1d1d';g.fillRect(0,0,14,h);g.fillStyle='#2a2b2b';for(const y of[96,112,150])g.fillRect(0,y,w,5)});t.wrapS=THREE.RepeatWrapping;return t}
const FONT='"Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif';
function phoneFace(){return canvas(540,1152,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#16242e');q.addColorStop(1,'#0a0f14');g.fillStyle=q;g.fillRect(0,0,w,h);g.textAlign='center';g.fillStyle='#f3f1ea';g.font='300 128px '+FONT;g.fillText('0:47',w/2,230);g.font='500 30px '+FONT;g.fillStyle='#b9c4c8';g.fillText('12月25日 金曜日',w/2,290);
 const card=(y,H,L)=>{g.fillStyle='rgba(238,240,238,.95)';g.beginPath();g.roundRect(26,y,w-52,H,28);g.fill();g.textAlign='left';L.forEach(([t,s,c],i)=>{g.fillStyle=c;g.font=`600 ${s}px ${FONT}`;g.fillText(t,56,y+[52,112,170,228][i])})};card(400,206,[['家から',27,'#7a8286'],['つぎの駅で降りて。',44,'#15191b'],['終点まで行かないで。',44,'#15191b']]);card(630,206,[['家から',27,'#7a8286'],['右はしに掛けた鞄、',44,'#15191b'],['忘れないでね。',44,'#15191b']])})}
function label(){return canvas(112,320,(g,w,h)=>{g.fillStyle='#f3ead6';g.fillRect(0,0,w,h);g.fillStyle='#8d1d25';g.fillRect(0,0,w,34);g.fillStyle='#1b1b1b';g.textAlign='center';g.font='700 70px '+FONT;['運','転','室'].forEach((c,i)=>g.fillText(c,w/2,112+i*84))})}
function environment(){const t=TX.env_;const s=new THREE.Scene(),m=new THREE.Mesh(new THREE.SphereGeometry(5,48,32),new THREE.ShaderMaterial({side:1,uniforms:{t:{value:t},k:{value:HD.k.env}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;uniform sampler2D t;uniform float k;void main(){vec3 n=normalize(d);vec3 c=textureLod(t,vec2(.5+atan(n.x,-n.z)/6.28318,.5+asin(clamp(n.y,-.9999,.9999))/3.14159),0.).rgb;gl_FragColor=vec4(c*c*k,1.);}'}));s.add(m);const p=new THREE.PMREMGenerator(R);const E=p.fromScene(s,.01,.1,20).texture;scene.traverse(o=>{if(o.material&&o.material.isMeshStandardMaterial)o.material.envMap=E})}

/* ---------- words and small things on the screen ---------- */
let sayT=0;const say=t=>{$('say').textContent=t},wait=s=>new Promise(r=>waits.push([T.now+s,r])),waits=[];let tapped=null;const tap=()=>new Promise(r=>tapped=r);
async function night(lines,hold=2.0){const p=$('dtext');for(const l of lines){p.textContent=l;p.classList.add('on');await wait(hold);p.classList.remove('on');await wait(.8)}}
function feet(){const x=i=>34+(i+2)*42,f=(cx,y,c,fill)=>[-6,6].map(d=>`<ellipse cx="${cx+d}" cy="${y}" rx="4.2" ry="8" fill="${fill?c:'none'}" stroke="${c}" stroke-width="1.6"/>`).join('');let h=`<path d="M8 32H272" stroke="rgba(236,234,226,.5)" stroke-width="1.2"/>`;for(let i=THEY[0];i<=THEY[1];i++)h+=`<circle cx="${x(i)}" cy="16" r="1.8" fill="rgba(236,234,226,.35)"/>`+(i<=ME[1]?`<circle cx="${x(i)}" cy="48" r="1.8" fill="rgba(236,234,226,.35)"/>`:'');h+=`<path d="M${x(ME[1])+23} 35V62" stroke="#eceae2" stroke-width="4"/>`+f(x(S.i+S.off),16,'#e0535b',1)+f(x(S.i),48,'#eceae2',0);$('feet').innerHTML=h;$('feet').setAttribute('aria-label',`あの人との、ずれは${Math.abs(S.off)}歩`)}
const DOTS=12;$('lamps').innerHTML='<i></i>'.repeat(DOTS);function lampsUI(){[...$('lamps').children].forEach((e,i)=>{const on=i<Math.ceil(T.left/T.n*DOTS);e.className=on?(T.left<=T.n/DOTS*2?'last':''):'off'})}

/* ---------- finger on the glass ---------- */
const ray=new THREE.Raycaster();
function aim(e){const x=e.x/innerWidth*2-1,y=1-e.y/innerHeight*2;cam.updateMatrixWorld();ray.setFromCamera({x,y},cam);const o=ray.ray.origin,d=ray.ray.direction,k=d.z<-.01?-o.z/d.z:9,p=o.clone().addScaledVector(d,k);const lim=WALLX-.05,hit=p.x>lim&&S.i>=0;p.x=clamp(p.x,-2.05,lim);p.y=clamp(p.y,.5,1.93);p.z=0;return{p,hit}}
/* what the finger is after: the thing itself, or the empty place on your side that answers to it */
function sought(p){for(const k of['phone','bag']){const t=things[k];if(!t.live||hold)continue;const g=t.grab(),e=g.clone();e.x-=S.off*STEP;const reachT=Math.abs(g.x-S.px)<.66;const d=ray.ray.distanceToPoint(e),q=Math.hypot(p.x+S.off*STEP-g.x,(p.y-g.y)*.8);if(k==='phone'?(d<.17):(d<.13||q<.24))return e.x<WALLX+.02&&reachT?t:'far'}return null}
function press(e){if(tapped){const r=tapped;tapped=null;r();return}if(lock)return;fing.down=true;fing.t=T.now;fing.x=e.clientX;fing.y=e.clientY;const{p}=aim(fing);fing.s=p.x+S.off*STEP>=S.px?'L':'R';fing.met=false;fing.hit=false;track()}
function track(){const{p,hit}=aim(fing);fing.F.copy(p);const o=sought(p);fing.obj=o&&o!=='far'?o:null;if((hit||o==='far')&&!fing.obj&&!fing.hit&&mode==='bag'){fing.hit=true;if(S.i===ME[1]){snd.thunk();shiver(12);S.bumpT=1;S.bump=.35;if(S.off<2)say(S.off?'もう少し。手が、あと一歩ぶん届かない。':'仕切りに、手がぶつかった。\nあなたの側では、ここまでしか行けない。')}else if(o==='far')say('遠い。もっと右へ。')}}
const cv=$('view');cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}press(e)});cv.addEventListener('pointermove',e=>{if(fing.down){fing.x=e.clientX;fing.y=e.clientY;track()}});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{fing.down=false;fing.obj=null});$('dark').addEventListener('pointerdown',()=>{});

/* ---------- walking ---------- */
let onStep=null;
function step(d){if(lock||S.walk<1)return;fing.down=false;const a=S.i+d,b=S.i+S.off+d,mb=a<ME[0]||a>ME[1],tb=b<THEY[0]||b>THEY[1];S.dir=d;S.x0=S.px;if(!mb)S.i=a;if(mb&&!tb)S.off+=d;if(!mb&&tb)S.off-=d;
 if(!tb){S.walk=0;snd.step(.12);snd.step(.40)}if(!mb)snd.step(.2);else{S.bumpT=1;S.bump=d;snd.thunk();shiver(30);bumps++}feet();onStep&&onStep(mb,tb)}
$('left').onclick=()=>step(-1);$('right').onclick=()=>step(1);addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});

/* ---------- every frame ---------- */
const tmp=V(),headP=V();
function update(dt){T.now+=dt;for(let i=waits.length-1;i>=0;i--)if(waits[i][0]<=T.now)waits.splice(i,1)[0][1]();
 /* lamps of the tunnel: one each second and a half */
 T.lamp+=dt/1.55;if(T.lamp>=1){T.lamp-=1;if(S.dark<.5&&!calm)snd.clack();if(T.run&&!T.stop){T.left--;lampsUI();if(T.left<=0&&T.out){T.run=false;const f=T.out;T.out=null;f()}}}
 const lx=mix(9,-9,T.lamp);lampM.position.x=lx;lampM.material.uniforms.c.value.set(T.run&&T.left<=2?'#ff5a4a':'#ffe6b0');lampsG.material.map.offset.x=(T.now*1.75)%1;rim.intensity=1.5*Math.max(0,1-Math.abs(lx)/2.6);rim.color.copy(lampM.material.uniforms.c.value);rim.position.set(S.px+lx*.8,1.75,-3.2);rim.target.position.set(S.px,1.3,S.pz);
 S.sway=calm?0:(Math.sin(T.now*2.1)*.5+Math.sin(T.now*3.37+1)*.3+Math.sin(T.now*.83)*.6);flick.value=1+(calm?0:.012*Math.sin(T.now*50)*Math.sin(T.now*1.7));
 /* walking */
 const goal=STEP*(S.i+S.off);if(S.walk<1){S.walk=Math.min(1,S.walk+dt/.62);S.px=mix(S.x0,goal,ease(S.walk))}else S.px+=(goal-S.px)*near(10,dt);
 S.bumpT=Math.max(0,S.bumpT-dt*2.6);const bk=S.bumpT>0?Math.sin(S.bumpT*Math.PI*3)*S.bumpT*.05*Math.sign(S.bump)*Math.min(1,Math.abs(S.bump)*1):0;S.cx+=(STEP*S.i-S.cx)*near(7,dt);part.rotation.z=-bk*.10;
 /* where each hand should be */
 const want={L:null,R:null};if(fing.down&&!lock){const o=fing.obj,A=arm[fing.s];if(o){const p=o.grab(),g=GR[o.near](A);want[fing.s]={w:p.clone().add(g.o),q:g.q,c:.18,t:g.t,p,o}}else{const p=V(clamp(fing.F.x+S.off*STEP,-2.1,2.1),fing.F.y,0),g=GR.glass(A);want[fing.s]={w:p.clone().add(g.o),q:g.q,c:g.c,t:g.t,p,glass:1}}}
 if(S.own)for(const k in S.own)if(S.own[k])want[k]=S.own[k];
 if(hold&&hold.hand&&!(S.own&&S.own[hold.hand])){const A=arm[hold.hand],g=GR[hold.grip](A);want[hold.hand]={w:hold.pos.clone().add(g.o),q:g.q,c:g.c,t:g.t}}
 /* body goes where the hands need it */
 let duck=0,z=-.93,ln=0,bend=0;for(const k of['L','R']){const w=want[k];if(!w)continue;duck=Math.max(duck,clamp((.86-w.w.y)*.80,0,.50));bend=Math.max(bend,clamp((.80-w.w.y)*.95,0,.62));z=w.w.y<.6?-.98:Math.max(z,clamp(w.w.z-.365,-.95,-.40));ln=clamp((w.w.x-S.px-arm[k].sg*.16)*.55,-.22,.22)}
 S.duck+=(duck-S.duck)*near(6,dt);S.bend+=(bend-S.bend)*near(6,dt);S.pz+=((S.z??z)-S.pz)*near(5.5,dt);S.lean+=(ln-S.lean)*near(6,dt);
 pose(dt,want);
 /* meeting the glass, taking hold */
 const w=want[fing.s];if(fing.down&&w&&w.p){const A=arm[fing.s],d=A.at.distanceTo(w.w);if(d<.05&&!fing.met){fing.met=true;if(w.glass){snd.glass();shiver(8);ringT=0;ring.position.set(fing.F.x,fing.F.y,.004);meets++;onMeet&&onMeet()}else if(w.o){fing.down=false;w.o.take(fing.s)}}}
 fing.touch=fing.down&&w&&w.glass&&fing.met;fog.material.opacity+=((fing.touch?.30:0)-fog.material.opacity)*near(fing.touch?1.6:.7,dt);if(fing.touch)fog.position.set(w.p.x,w.p.y-.02,.003);fog.scale.setScalar(.34);
 ringT+=dt;ring.material.opacity=Math.max(0,.5-ringT*.9);ring.scale.setScalar(.06+ringT*.35);
 for(const k in things)things[k].tick&&things[k].tick(dt);
 straps.forEach((o,j)=>{for(let i=0;i<9;i++){qa.setFromEuler(new THREE.Euler(.05*S.sway*Math.sin(i*1.7+T.now*.6)+.02,0,.055*S.sway*(1+.2*Math.sin(i*2.3))));m4.compose(tmp.set(-2.6+i*.42,1.787,-1.88),qa,ONE);o.setMatrixAt(i,m4)}o.instanceMatrix.needsUpdate=true});
 const bl=S.blind;blindM.cloth.scale.y=Math.max(.02,bl);blindM.cloth.material.map.repeat.y=Math.max(.02,bl);blindM.bar.position.y=-1.6*Math.max(.02,bl);blindM.visible=bl>0||true;
 [['foot.L',.42],['foot.R',.42]].forEach(([n,s],i)=>{const m=shade1[i];m.position.setFromMatrixPosition(B[n].matrixWorld);m.position.y=.006+i*.001;m.position.z+=.05;m.scale.set(s*.75,s,1);m.material.opacity=.62});shade1[2].position.set(S.px,.005,S.pz);shade1[2].scale.set(1.15,.9,1);shade1[2].material.opacity=.42;
 key1.position.set(S.px+.55,2.75,S.pz+1.75);key1.target.position.set(S.px,.95,S.pz);
 /* eyes */
 const po=innerHeight>innerWidth,f0=po?66:52;const zk=ease(S.zoom);const ey=V(S.cx+bk+.004*S.sway,1.42-S.duck*.62+.002*S.sway,.98);let tg;if(S.look)tg=S.look.clone();else tg=V(mix(S.cx,S.px,.80),(po?1.06:1.14)-S.duck*.55,mix(-.95,S.pz,.5));S.aim??=tg.clone();S.aim.lerp(tg,near(S.look?2.6:4.2,dt));
 cam.position.copy(ey);cam.up.set(.004*S.sway-bk*.5,1,0);tmp.copy(S.aim).lerp(S.zoomAt,zk);cam.lookAt(tmp);if(zk>0)cam.position.lerp(V(S.zoomAt.x*.96+S.cx*.04,S.zoomAt.y+.02,S.zoomAt.z+S.zd*(po?1:.8)),zk),cam.lookAt(tmp);cam.fov=mix(f0,30,zk*.0);cam.updateProjectionMatrix();
 $('dark').style.opacity=S.dark;const L=$('lid').children,o=S.lid;$('lid').style.display=o>.001?'':'none';L[0].style.transform=`translateY(${-(1-o)*78}%)`;L[1].style.transform=`translateY(${(1-o)*78}%)`}
let ringT=9,meets=0,onMeet=null;const m4=new THREE.Matrix4(),ONE=V(1,1,1);
function pose(dt,want){const k=S.walk<1?Math.sin(Math.PI*S.walk):0,d=S.dir,lth=.375,kn=Math.acos(clamp(1-S.duck/(2*lth),-1,1)),br=Math.sin(T.now*1.35);
 body.position.set(S.px,0,S.pz);B.root.position.copy(rest.root);B.root.position.y-=S.duck+.012*k;B.root.position.x=.006*S.sway;
 for(const[s,sg]of[['L',1],['R',-1]]){const lead=sg===d,a=(lead?Math.sin(Math.PI*Math.min(1,S.walk*1.7)):Math.sin(Math.PI*clamp((S.walk-.35)/.65,0,1)))*(S.walk<1?1:0);B['upperleg01.'+s].quaternion.setFromEuler(new THREE.Euler(-kn*(1)-a*.18,0,(lead?.20:-.10)*a*d+sg*.035*Math.min(1,kn*3)));rot('lowerleg01.'+s,X,kn*2+a*.32);rot('foot.'+s,X,-kn-a*.14)}
 const sp=S.bend;rot3('spine05',sp*.35,0,0);rot3('spine03',sp*.30,S.lean*.25,-S.lean*.35);rot3('spine02',sp*.25+.008*br,S.lean*.25,-S.lean*.35-.05*k*d);rot3('spine01',.02+.006*br,S.lean*.15,-S.lean*.2);
 body.updateMatrixWorld(true);
 /* looks where you look: at the other pair of eyes */
 const eye=S.eye||cam.position;headP.setFromMatrixPosition(B.head.matrixWorld).add(tmp.set(0,.06,.04));tmp.copy(eye).sub(headP);const yaw=clamp(Math.atan2(tmp.x,tmp.z),-1.25,1.25),pit=clamp(Math.atan2(tmp.y,Math.hypot(tmp.x,tmp.z)),-.9,.5),g=near(S.slow?1.5:5,dt);S.hy=mix(S.hy??0,yaw,g);S.hp=mix(S.hp??0,pit,g);S.ey=mix(S.ey??0,yaw,near(14,dt));S.ep=mix(S.ep??0,pit,near(14,dt));
 const p0=-S.hp-sp*.9-.02;rot3('neck01',p0*.25,S.hy*.25,0);rot3('neck02',p0*.15,S.hy*.15,0);rot3('head',p0*.45,S.hy*.45,.02*Math.sin(T.now*.6));const ex=clamp(S.ey-S.hy*.85,-.5,.5),ep=clamp(S.ep-S.hp*.85,-.35,.35);for(const s of['L','R'])rot3('eye.'+s,-ep+.0,ex,0);
 /* faces */
 S.nextBlink-=dt;let bl=0;if(S.nextBlink<.16){bl=Math.sin(Math.PI*clamp(1-S.nextBlink/.16,0,1));if(S.nextBlink<=0)S.nextBlink=2.2+Math.random()*3.6}const v=[Math.max(S.blink,S.wide>.3?0:bl),S.wide,S.mouth];for(const f of faces)v.forEach((x,i)=>f.morphTargetInfluences[i]=x);
 for(const s of['L','R']){const A=arm[s],id=idle(A),w=want[s];if(!A.w){A.w=id.w.clone();A.q.copy(id.q);A.c=id.c;A.t=id.t}/* kept in the body's own frame, so that it travels with the person */
  const g=w?{w:w.w.clone().sub(body.position),q:w.q,c:w.c,t:w.t}:id;if(!w){g.w=id.w.clone();g.w.y-=S.duck*.8;g.w.z+=.02*Math.sin(T.now*1.1+A.sg)+S.bend*.3;g.w.x+=.008*S.sway}
  const sp=w?(w.fast||8.5):5.5,e=near(sp,dt);/* an arc rather than a line: up from the side, over any sill */const df=g.w.clone().sub(A.w),far=df.length();A.w.addScaledVector(df,Math.min(e,2.6*dt/Math.max(far,.001)));A.q.slerp(g.q,near(sp*.9,dt));A.c+=(g.c-A.c)*near(9,dt);A.t+=(g.t-A.t)*near(9,dt);
  const W=A.w.clone().add(body.position);reach(A,W,A.q,A.c,A.t);A.at.copy(W)}
 body.updateMatrixWorld(true);skel.update()}

/* ---------- things that can be held ---------- */
function outfitThings(){const P=things.phone,G=things.bag,K=things.key;
 P.near='phoneFloor';P.grip='phone';P.grab=()=>P.position.clone();P.take=s=>{hold=P;P.hand=s;P.pos=P.position.clone();P.live=false;snd.grab();shiver(15);onTake&&onTake('phone')};
 P.reset=()=>{P.visible=true;P.live=true;P.position.set(.10,.012,-.60);P.rotation.set(-Math.PI/2,0,.5);P.k=0;P.hand=null;P.goal=null;P.q0=P.quaternion.clone()};
 P.tick=dt=>{if(hold===P){P.k=Math.min(1,P.k+dt/.9);const g=P.goal||V(S.px,1.24,-.10);P.pos.lerp(g,near(3.6,dt));P.position.copy(P.pos);qa.setFromEuler(new THREE.Euler(0,0,0));P.quaternion.copy(P.q0).slerp(qa,ease(P.k))}else if(P.live&&P.visible){const b=T.now%3.2;P.position.x=.10+(b<.5?Math.sin(T.now*150)*.0012:0);if(b<.03+dt&&b>=.03-dt&&!lock)snd.buzz()}};
 G.near='bag';G.grip='bag';G.sw=0;G.sv=0;G.grab=()=>G.position.clone();G.take=s=>{hold=G;G.hand=s;G.pos=G.position.clone();G.live=false;snd.grab();shiver(20);onTake&&onTake('bag')};G.reset=()=>{G.visible=true;G.live=false;G.position.copy(G.home);G.hand=null;G.lx=G.home.x};
 G.tick=dt=>{if(hold===G){G.pos.lerp(G.goal||V(S.px+arm[G.hand].sg*.17,1.19,-.36),near(3.2,dt));G.position.copy(G.pos)}const a=(G.position.x-G.lx)/dt;G.lx=G.position.x;G.sv+=(-G.sw*38-G.sv*2.6-a*3+S.sway*.35)*dt;G.sw=clamp(G.sw+G.sv*dt,-.35,.35);G.rotation.set(.0,hold===G?0:-.55,G.sw)};
 K.reset=()=>{K.visible=false;K.hand=null};K.tick=dt=>{if(K.hand){const A=arm[K.hand];K.pos.lerp(K.goal,near(3.4,dt));K.position.copy(K.pos);K.rotation.set(0,.12*S.sway,.05*S.sway)}}}
let onTake=null;
async function glide(o,k,v,t){const a=o[k],t0=T.now;return new Promise(r=>{const f=()=>{const x=clamp((T.now-t0)/t,0,1);o[k]=mix(a,v,ease(x));if(x<1)anims.push(f);else r()};anims.push(f)})}let anims=[];

/* ---------- the story ---------- */
let run=0;/* a new run makes every older script stop at its next pause */
const alive=r=>{if(r!==run)throw'old'};
function clean(){Object.assign(S,{i:0,off:0,walk:1,duck:0,bend:0,lean:0,zoom:0,look:null,own:null,wide:0,mouth:0,blind:0,eye:null,slow:false,z:undefined});S.px=S.cx=0;S.aim=null;hold=null;for(const k in things){things[k].reset();things[k].goal=null}for(const s of['L','R'])arm[s].w=null;fing.down=false;onTake=onStep=onMeet=null;T.run=false;T.out=null;T.stop=false;say('');$('lamps').classList.remove('on');$('walk').classList.remove('on');$('hint').hidden=true;feet()}
async function sceneOne(){const r=++run;clean();mode='one';lock=true;S.dark=1;S.lid=1;S.blink=1;things.bag.reset();things.phone.live=false;place_(false);await night(['終電の窓は、夜の街を透かしている。','トンネルに入ると、\n窓は鏡になる。'],2.1);alive(r);place_(true);tunnels=1;S.nextBlink=9;await glide(S,'dark',0,.5);alive(r);
 await wait(.5);glide(S,'blink',.55,.9);await glide(S,'lid',.72,.9);await glide(S,'lid',.93,.35);alive(r);glide(S,'blink',0,1.3);await glide(S,'lid',0,1.3);alive(r);await wait(.7);say('窓に、指を置いてみる。');lock=false;const m=meets;await new Promise(q=>onMeet=()=>{onMeet=null;q()});alive(r);await wait(.9);say('手を動かすと、あの人もついてくる。');
 const st={x:fing.F.x,y:fing.F.y};let far=0;while(far<.9){await wait(.12);alive(r);if(fing.touch){far+=Math.hypot(fing.F.x-st.x,fing.F.y-st.y);st.x=fing.F.x;st.y=fing.F.y}if(meets>m+3)far=1}
 say('まねをしているのは、あの人のほう。\nあなたは、窓に映った像だ。');await wait(3.4);alive(r);fing.down=false;lock=true;snd.buzz();shiver([20,60,20]);S.look=V(.08,.35,-.6);S.eye=V(.1,0,-.3);await wait(1.5);alive(r);say('あの人の足もとに、何か落ちている。\nあなたの足もとには、何もない。');await wait(2.0);S.eye=null;S.look=V(.05,.62,-.7);things.phone.live=true;lock=false;$('hint').hidden=false;
 await new Promise(q=>onTake=()=>{onTake=null;q()});alive(r);lock=true;$('hint').hidden=true;S.look=null;say('あなたがつかんだのは、空気だけ。');await wait(1.7);alive(r);const g=things.phone.goal=V(0,1.26,-.085);S.zoomAt.copy(g);S.zd=.195;await wait(.7);await glide(S,'zoom',1,1.1);alive(r);say('');await wait(.5);await Promise.race([tap(),wait(9)]);tapped=null;alive(r);await glide(S,'zoom',0,.8);say('降ろさなければ。\nあの人を、終点に着く前に。');await wait(2.8);alive(r);say('');
 place_(false);snd.low();await glide(S,'dark',1,.35);alive(r);await night(['トンネルを出た。','あなたは、どこにも映っていない。\nいないあいだのことは、分からない。'],2.3);alive(r);sceneTwo(true)}
const LAMPS=48;
async function sceneTwo(first){const r=++run;clean();mode='bag';lock=true;S.dark=1;S.lid=0;S.blink=0;things.phone.visible=false;place_(true);if(!first)tunnels++;else tunnels=2;T.n=T.left=LAMPS;T.lamp=0;lampsUI();S.look=V(0,1.1,-.9);await glide(S,'dark',0,.5);alive(r);await wait(.4);
 if(first||!seenBag){seenBag=true;S.look=V(1.30,1.12,-.5);S.eye=V(1.55,1.2,-.36);say('右はしの柱に、鞄が掛かっている。');await wait(2.7);alive(r);S.eye=null}
 S.look=null;say('窓ぎわを、一歩ずつ動ける。');await wait(.9);alive(r);things.bag.live=true;lock=false;$('walk').classList.add('on');$('lamps').classList.add('on');$('hint').hidden=false;T.run=true;let told=0;
 onStep=(mb,tb)=>{if(mb&&!tb){if(!told++)say('ぶつかったのは、あなただけ。\nあの人は、一歩進んだ。');else say(S.off>0?`ずれは、${S.off}歩。`:S.off?`ずれは、反対に${-S.off}歩。`:'ずれが、なくなった。')}else if(mb&&tb)say('もう、どちらも進めない。');else if(S.i===ME[1]&&S.off===0&&!told)say('すぐ右に、仕切りがある。\nあの人の側には、ない。');else if(S.off>=2&&told<9){told=9}};
 T.out=async()=>{if(hold||r!==run)return;lock=true;fing.down=false;$('hintbox').hidden=true;say('');place_(false);snd.low();await glide(S,'dark',1,.35);if(r!==run)return;await night(['間に合わなかった。\nトンネルを出ると、ずれは元に戻る。'],2.4);if(r===run)sceneTwo(false)};
 await new Promise(q=>onTake=()=>{onTake=null;q()});alive(r);T.stop=true;lock=true;onStep=null;$('walk').classList.remove('on');$('lamps').classList.remove('on');$('hint').hidden=true;say('届いた。');await wait(1.9);alive(r);
 const G=things.bag,A=arm[G.hand],o=G.hand==='L'?'R':'L',O=arm[o],K=things.key;S.slow=true;G.goal=V(S.px+A.sg*.13,1.20,-.40);await wait(1.0);const fl=()=>{const g=GR.flap(O),p=G.position.clone().add(V(0,-.46,.07));return{w:p.add(g.o),q:g.q,c:g.c,t:g.t}};S.eye=V(S.px,.6,-.35);S.own={[o]:fl()};snd.cloth();await wait(1.0);alive(r);S.own={[o]:{...fl(),c:1.1}};S.own[o].w.y-=.07;await wait(.6);snd.key();
 K.visible=true;K.hand=o;K.pos=S.own[o].w.clone().add(V(0,.09,.05));K.goal=V(S.px+O.sg*.02,1.27,-.13);G.goal=V(S.px+A.sg*.24,1.02,-.55);const kg=()=>{const g=GR.key(O);return{w:K.pos.clone().add(g.o),q:g.q,c:g.c,t:g.t}};let kk=true;(async()=>{while(kk&&r===run){S.own={[o]:kg()};await wait(.001)}})();S.eye=null;await wait(1.1);alive(r);S.zoomAt.copy(K.goal).add(V(-.03,.0,0));S.zd=.30;await glide(S,'zoom',1,1.0);say('運転室の鍵だ。');await wait(2.3);alive(r);await glide(S,'zoom',0,.9);say('');await wait(.5);
 /* it dawns on them */
 S.eye=V(S.px,1.42,1.1);await wait(1.5);alive(r);say('あの人が、窓の正面を見ている。\n映っているはずの自分が、いない。');await wait(3.0);alive(r);S.slow=true;S.eye=null;S.look=V(mix(S.cx,S.px,.9),1.30,-.7);snd.low();await wait(1.3);glide(S,'wide',1,.35);glide(S,'mouth',.8,.5);say('');await wait(1.7);alive(r);
 kk=false;K.goal=V(S.px+O.sg*.10,1.02,-.45);S.own={};const bh=GR.blind(O);K.hand=null;K.visible=false;const bx=S.px+O.sg*.16,bw=()=>({w:V(bx,Math.min(1.985-1.6*S.blind,1.80),-.05).add(bh.o),q:bh.q,c:bh.c,t:bh.t,fast:14});S.own={[o]:bw()};await wait(.62);alive(r);snd.blind();shiver([30,30,60]);(async()=>{while(S.blind<1&&r===run){S.own={[o]:bw()};await wait(.001)}})();await glide(S,'blind',1,.62);alive(r);await wait(1.0);await glide(S,'dark',1,.5);alive(r);
 $('result').textContent=`鞄は、トンネル${tunnels-1}本目で取れた。\nあの人は、窓の日よけを全部下ろしてしまった。`;await wait(.6);place_(false);$('end').hidden=false;$('again').focus({preventScroll:true})}
let seenBag=false;const go=f=>f().catch(e=>{if(e!=='old')throw e});
const HINTS={one:['落ちている物は、向こうの床にある。\nあなたの床は、空のまま。','向こうの床で光っている電話に、指を置く。\nあなたが空気をつかめば、あの人が電話をつかむ。'],bag:['あなたの側には仕切りがあって、右はしまで行けない。\nあの人の側には、仕切りがない。','仕切りにぶつかっても、右へ進もうとしてみる。\n止まるのは、あなただけ。','仕切りに2回ぶつかって、ずれを2歩にする。\nそのまま、鞄に指を置く。']};let hintN={one:0,bag:0};
function showHint(){const l=HINTS[mode];if(!l)return;const n=hintN[mode]=Math.min(hintN[mode],l.length-1);$('hinttext').textContent=l[n];$('more').hidden=n>=l.length-1;$('hintbox').hidden=false;T.stop=true;$('close').focus({preventScroll:true})}
$('hint').onclick=showHint;$('more').onclick=()=>{hintN[mode]++;showHint()};$('close').onclick=()=>{$('hintbox').hidden=true;T.stop=false};
$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'音を出す':'音を消す';$('mute').setAttribute('aria-pressed',muted);if(AC)out.gain.setTargetAtTime(muted?0:.75,AC.currentTime,.05)};
$('start').onclick=()=>{audio();$('title').hidden=true;$('mute').hidden=false;S.dark=1;started=T.now;go(sceneOne)};$('again').onclick=()=>{audio();$('end').hidden=true;hintN={one:0,bag:0};go(sceneOne)};$('again2').onclick=()=>{audio();$('end').hidden=true;tunnels=1;go(()=>sceneTwo(true))};

/* ---------- running ---------- */
let ratio=Math.min(devicePixelRatio||1,2),fs=0,fn=0;function size(){R.setPixelRatio(ratio);R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',size);
function frame(dt){const a=anims;anims=[];a.forEach(f=>f());update(dt)}
const draw=()=>R.render(scene,cam);
async function boot(){TX.light=tl.load('./tex/light.webp');TX.light.channel=1;TX.light.anisotropy=4;TX.env_=tl.load('./tex/env.webp');TX.env_.generateMipmaps=false;TX.env_.minFilter=THREE.LinearFilter;TX.env_.wrapS=THREE.RepeatWrapping;
 man.itemStart('all');man.onProgress=(u,a,b)=>{$('start').textContent=`読み込み中 ${Math.min(99,Math.round(a/b*100))}%`};const done=new Promise(r=>{man.onLoad=r});man.onError=u=>console.warn('image',u);
 await unpack();people();build();outfitThings();clean();size();man.itemEnd('all');await done;man.onProgress=null;environment();S.dark=0;S.lid=0;S.blink=0;S.eye=V(.9,.9,.6);update(.016);update(.016);await(R.compileAsync?R.compileAsync(scene,cam):0);draw();$('start').textContent='はじめる';$('start').disabled=false;
 if(manual){window.__g={S,T,B,arm,fing,things,frame,draw,step,cam,scene,R,get lock(){return lock},get mode(){return mode},get hold(){return hold},go,sceneTwo,sceneOne,V};return}
 let last=performance.now(),sk=0;const loop=n=>{requestAnimationFrame(loop);const dt=clamp((n-last)/1000,0,.05);last=n;if(document.hidden)return;frame(dt);if(S.dark<.999||sk++%30===0)draw();
  if(S.dark<.1){fs+=dt;if(++fn===70){const a=fs/70;if(a>.026&&ratio>1){ratio=Math.max(1,ratio-.35);size()}else if(a>.034&&key1.shadow.mapSize.x>512){key1.shadow.mapSize.set(512,512);key1.shadow.map?.dispose();key1.shadow.map=null}fs=fn=0}}};requestAnimationFrame(loop)}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
boot().catch(e=>{console.error(e);$('start').textContent='3Dを表示できませんでした'});
