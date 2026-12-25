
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
