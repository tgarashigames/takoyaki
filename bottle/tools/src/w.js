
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
