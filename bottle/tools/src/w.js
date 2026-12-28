/* ---------- the way up: the water has reached the ceiling and stands in the neck; you float in it, come up in the mouth of the bottle, and step over onto the palm ----------
   All of it follows from how high the water stands (S.level). The picture above shows the same thing 26 times as large. */
const GF=1.25,ALL={t:0,pt:-1,land:0,lt:0},Wz={...ALL};

/* drops: thrown up as you leave the water, and falling from your clothes */
const wet={N:160};
function makeDrops(){wet.d=[...Array(wet.N)].map(()=>({p:V(),v:V(),l:0,s:0}));const g=wet.geo=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(wet.N*3),3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('s',new THREE.BufferAttribute(new Float32Array(wet.N),1).setUsage(THREE.DynamicDrawUsage));
 wet.points=k=>{const m=new THREE.ShaderMaterial({uniforms:{...U,vh:VH,k:{value:k}},transparent:true,depthWrite:false,vertexShader:'attribute float s;uniform float vh,k;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float z=s*k*vh*projectionMatrix[1][1]/max(-m.z,.001);gl_PointSize=clamp(z,1.2,26.);a=s>0.?min(1.,z/1.2):0.;}',
  fragmentShader:`${TONE}uniform float lit;varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.||a<.02)discard;float hi=1.-smoothstep(.0,.16,dot(p-vec2(-.3,-.35),p-vec2(-.3,-.35)));vec3 c=vec3(.42,.58,.55)*(.03+lit*(.09-.05*r))+vec3(1.,.9,.75)*hi*(.05+lit*.5);gl_FragColor=vec4(tone(c),a*(.60+hi*.4)*(1.-smoothstep(.55,1.,r)));}`}),o=new THREE.Points(g,m);o.renderOrder=21;o.frustumCulled=false;o.visible=false;return o}}
const rnd=k=>(Math.random()-.5)*2*k;
const drop=(p,v,s,l)=>{const d=wet.d[wet.i=((wet.i||0)+1)%wet.N];d.p.copy(p);d.v.copy(v);d.s=s;d.l=l};
/* a ring of them, from the water in the mouth */
function splash(n,up){const o=wq(0,S.level*SC,0);for(let i=0;i<n;i++){const a=Math.random()*6.283,b=.03+Math.random()*.10;drop(o.clone().add(V(Math.cos(a)*.010,.001,Math.sin(a)*.010)),V(Math.cos(a)*b,up*(.4+Math.random()*.6),Math.sin(a)*b),.0007+Math.random()**3*.0018,.8)}}
function dripTick(dt){const Z=Wz;if(S.fin&&Z.pt>.2&&!S.end){const many=(Z.land?10*Math.exp(-(Z.pt-Z.lt)*.9):46)*dt;if(Math.random()<many)drop(V(rnd(.30),.45+Math.random()*.9,rnd(.16)).add(body.position).applyMatrix4(X),V(rnd(.02),0,rnd(.02)),.0007+Math.random()*.0009,.7)}
 const P=wet.geo.attributes.position,Q=wet.geo.attributes.s;wet.d.forEach((d,i)=>{if(d.l>0){d.l-=dt;d.v.y-=GF*dt;d.p.addScaledVector(d.v,dt)}P.setXYZ(i,d.p.x,d.p.y,d.p.z);Q.setX(i,d.l>0?d.s*Math.min(1,d.l*6):0)});P.needsUpdate=Q.needsUpdate=true}

/* one step of it */
function outTick(dt){const Z=Wz;Z.t+=dt;if(S.fin){const was=Z.pt;Z.pt=Math.max(0,Z.pt)+dt;if(was<.16&&Z.pt>=.16){sfx.plop();puff(900,.4,.4);splash(46,.34)}}pt2m();dripTick(dt)}

/* ---------- you, in it: a second body with joints of its own, since what it does is not what your hands down here are doing ---------- */
const CLIMB=1.15;let limp,limpSk,limpB=[],bLimp=new THREE.Matrix4();
function makeLimp(){limp=body.clone(true);const by={};limp.traverse(o=>{if(o.isBone)by[o.name]=o});limpB=sk.bones.map(b=>by[b.name]);limpB.by=by;limpSk=new THREE.Skeleton(limpB,sk.skel.boneInverses.map(m=>m.clone()))}
const bend=(n,x,y,z,a)=>limpB.by[n].quaternion.multiply(q0.setFromAxisAngle(V(x,y,z).normalize(),a));
/* rest: standing on the palm, all done. writes into X where the body goes, as a change of the cabin's frame -> world */
function pt2m(rest){const F=body.position,half=.85,C0=V(F.x,F.y+half,F.z),L=S.level,t=rest?99:Wz.pt,turn_=new THREE.Quaternion().setFromRotationMatrix(btl);
 /* afloat: under the hole, then up in the neck, then out as far as the chest */
 const k=sstep(2.2,2.7,L),out=sstep(3.1,LIP,L),swim=Math.sin(T*1.9)*k,p=V(mix(C0.x,0,k),L-1.40+half+.34*out+.022*swim,mix(C0.z,0,k)),P=p.clone().applyMatrix4(mB),Q=turn_.clone().multiply(q1.setFromAxisAngle(V(0,1,0),.10*Math.sin(T*.8)*k)).multiply(q1.setFromAxisAngle(V(0,0,1),.035*Math.sin(T*1.3)*k));
 const c=clamp(t/CLIMB,0,1);let crouch=0,done=0;
 if(t>0){/* up and over the lip, and down on both feet */const to=RH.at.clone().add(V(0,half*SC-.002,0)),top=wq(0,MOUTH*SC,0).y+half*SC+.005,g=sstep(.30,1,c),y=c<.5?mix(P.y,top,Math.sin(c*Math.PI)):mix(top,to.y,(c*2-1)**2);P.set(mix(P.x,to.x,g),y,mix(P.z,to.z,g));Q.slerp(turn_,sstep(.2,1,c));
  if(c>=1){const l=t-CLIMB;P.copy(to);crouch=Math.exp(-Math.max(0,l-.30)*2.4)*sstep(0,.10,l);done=sstep(.35,1.3,l);if(!Wz.land&&!rest){Wz.land=1;Wz.lt=t;sfx.drip(1);puff(300,.25,.5);hit(140,.18,.5)}Q.multiply(q1.setFromAxisAngle(V(1,0,0),.10*crouch)).multiply(q1.setFromAxisAngle(V(0,0,1),.08*Math.sin(l*7)*Math.exp(-l*1.8)))}}
 S.stand=S.fin?sstep(.5,1,c):0;
 /* the arms: up through the narrow neck first; then the bottle goes out to one side, and the other hand to the rim, or toward the palm */
 const feet=p.y-half,over=sstep(2.25,2.8,L)*(1-done),aside=sstep(3.0,3.7,L),near_=S.fin?1-sstep(.4,.9,c):clamp(1-(RH.x-.062)/.05,0,1)*(RH.k>.5?1:0)*out,keep_=sk.bones.map(b=>b.quaternion.clone()),{L:l_,R:r_}=held;
 const dL=V(.03,.58,-.30).lerp(V(.33,.30,-.22),aside).multiplyScalar(over);if(over>.001){reach('L',l_.to.clone().add(dL),l_.f,l_.p,.40,.55);
  const rim=V(-.40,MOUTH-feet+.05+.01*swim,.10),call=V(-.66,1.62+.05*Math.sin(T*5),.16),bal=V(-.62,1.25,.05),hi=V(-.08,1.95,.14),g=hi.lerp(rim.lerp(call,near_).lerp(bal,S.fin?sstep(.2,.6,c):0),aside),f=V(-.15,1,.1).lerp(V(-.75,-.25,.45).lerp(V(-.8,.55,.15),near_),aside),n=V(.1,.1,1).lerp(V(0,-1,0).lerp(V(-.2,-.2,1),near_),aside);f.normalize();n.addScaledVector(f,-n.dot(f)).normalize();
  reach('R',r_.to.clone().lerp(g,over),r_.f.clone().lerp(f,over).normalize(),r_.p.clone().lerp(n,over).normalize(),.25,.4)}
 limp.position.copy(F);limp.quaternion.copy(body.quaternion);limpB.forEach((b,i)=>{b.position.copy(sk.bones[i].position);b.quaternion.copy(sk.bones[i].quaternion)});sk.bones.forEach((b,i)=>b.quaternion.copy(keep_[i]));
 bLimp.makeTranslation(dL.applyQuaternion(body.quaternion)).multiply(btl);
 const lm=k*(1-S.stand);if(lm>.001){const w_=T*4.6;for(const[s,o]of[['L',0],['R',3.1]]){bend('upperleg01.'+s,1,0,0,lm*(.05-.26*Math.sin(w_+o)));bend('lowerleg01.'+s,1,0,0,lm*(.25+.25*Math.sin(w_+o-1.2)));bend('foot.'+s,1,0,0,lm*.4)}/* looks up to where it is going, then at the one outside */bend('head',1,0,0,lm*(-.45*(1-out)-.12*out))}
 if(crouch>.001){const kn=crouch*1.05,d=.40*(1-Math.cos(kn));limpB.by.root.position.y-=d;for(const s of['L','R']){bend('upperleg01.'+s,1,0,0,-kn*.95);bend('lowerleg01.'+s,1,0,0,kn*1.9);bend('foot.'+s,1,0,0,-kn*.95)}}
 limp.updateMatrixWorld(true);limpSk.update();
 X.compose(P,Q,V(SC,SC,SC)).multiply(m4.makeTranslation(-C0.x,-C0.y,-C0.z));
 /* the same water, as this body meets it */tiny.w.lv.value=t<CLIMB*.4?C0.y+(wq(0,L*SC,0).y-P.y)/SC:-9;return X}
/* put that body into the picture. lift: seen in the larger bottle, 26 times as large */
function putMe(rest,room_,lift){pt2m(rest);const put=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.matrixWorld.copy(m);for(const c of o.children)c.matrixWorld.copy(m)};
 if(lift)X.premultiply(mid4.copy(mB).invert());put(tiny,X);put(bB,mid4.copy(X).multiply(bLimp));bB.glass.forEach(m=>m.material.uniforms.inv.value.copy(X).invert());tiny.inv.value.copy(X).invert();room_.o.me.visible=false;tiny.visible=true}
/* back to where they belong */
const homeB=()=>{tiny.visible=false;bB.matrix.copy(mB).multiply(btl);bB.updateMatrixWorld(true)};
