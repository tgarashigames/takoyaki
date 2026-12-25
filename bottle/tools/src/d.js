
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
