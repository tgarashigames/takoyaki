/* Room three: only shadows keep other hours. The great clock is turned by hand; things stay as they are now,
   their shadows go to whatever time it shows. No lamp in the player's hand: the light comes from behind them.
   K = helpers shared by index.html */
export default function room3(K){
const lk=K.lk;
const {THREE,V,M,canvasTex,limb,lathe,box,cyl,flat,cast,tone,bell,click,anim,ease,say,book,learn,T,L,LM,WALL,solidGH:GH,brass,stone,dark,wood,rnd}=K;
const S=new THREE.Scene();S.background=new THREE.Color('#0b0806');S.fog=new THREE.Fog('#0b0806',13,30);S.environment=K.env;S.environmentIntensity=.34;
const mk=(g,m,x=0,y=0,z=0,p=S,c=true)=>K.add(g,m,x,y,z,p,c);
/* latch: the cage has come down. open: its door. out: the bird saw that. key: the clock can be wound. x: the chair */
const NEW={v:2,latch:0,open:0,out:0,key:0,done:0,x:-.02};let q={...NEW};const wait=t=>anim(t,()=>{});
/* one light, one plane where people, the chair and the cage stand; their shadows are QK times as large */
const L0=V(0,1.2,3),PZ=-.6,QK=(L0.z-WALL)/(L0.z-PZ),on=(x,y)=>[x/QK,L0.y+(y-L0.y)/QK];

/* ---------- room ---------- */
mk(new THREE.PlaneGeometry(30,16),lk.polished(lk.plain(lk.surf('board',[30/2.3,16/2.3]),.8,'#c9ab90')),0,0,4,S,false).rotation.x=-Math.PI/2;S.userData.floor=S.children[S.children.length-1];
mk(new THREE.PlaneGeometry(30,16),lk.plain(lk.surf('wall',[30/3.1,16/3.1]),1.1,'#a9988c'),0,8,WALL,S,false);
mk(box(30,.8,.05),wood,0,.4,WALL+.025);mk(box(30,.07,.12),dark,0,.83,WALL+.06);mk(box(30,.2,.1),dark,0,.1,WALL+.05);
for(let x=-6;x<=6;x+=.86)mk(box(.66,.42,.03),dark,x,.5,WALL+.055,S,false);
mk(box(30,.12,.18),dark,0,8.35,WALL+.09);mk(box(30,.5,.4),dark,0,8.7,WALL+.2);
for(const s of[-1,1]){mk(box(.34,8.4,.3),dark,s*3.0,4.2,WALL+.15);mk(box(.16,8,.06),wood,s*3.0,4.2,WALL+.33)}
{const sh=(w,h,x,y,f)=>{const p=lk.shade(w,h,f);p.position.set(x,y,WALL+.007);S.add(p)};sh(30,2,0,1.8,(u,v)=>.5*Math.max(0,v)**2.2);sh(30,1.7,0,7.6,(u,v)=>.7*Math.max(0,-v)**2);for(const x of[-1,1])sh(2,9,x*2.9,4.4,(u,v)=>.6*(1-Math.min(1,Math.abs(u)))**1.5);const e=lk.shade(30,2.2,(u,v)=>.65*Math.max(0,-v)**2);e.rotation.x=-Math.PI/2;e.position.set(0,.0045,WALL+1.1);S.add(e)}
/* gears: they turn with time, and against it */
const gear=(r,n)=>{const s=new THREE.Shape();for(let i=0;i<n;i++){const a=i/n*6.2832,b=6.2832/n;for(const[u,d]of[[0,0],[.18,.09],[.42,.09],[.6,0]]){const x=Math.cos(a+u*b)*(r+d),y=Math.sin(a+u*b)*(r+d);i||u?s.lineTo(x,y):s.moveTo(x,y)}}s.closePath();for(let i=0;i<5;i++){const a=i*1.2566,h=new THREE.Path();h.absellipse(Math.cos(a)*r*.56,Math.sin(a)*r*.56,r*.21,r*.21,0,6.2832);s.holes.push(h)}return new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false,curveSegments:10})};
const gearM=brass.clone();gearM.metalness=.72;gearM.color.set('#8a6a42');gearM.envMapIntensity=2;const holeM=M('#0d0806',1);const gears=[[-1.72,7.35,.62,18,1],[-2.45,6.42,.42,12,-1.5],[1.66,7.4,.55,16,-1.1],[2.42,6.55,.5,14,1.24]].map(([x,y,r,n,v])=>{const m=mk(gear(r,n),gearM,x,y,WALL+.05);mk(cyl(.07,.07,.12,16),brass,x,y,WALL+.1).rotation.x=Math.PI/2;m.userData.v=v;return m});
/* the great clock */
const CK=V(0,6.35,WALL),CR=1.12,ck=new THREE.Group();ck.position.copy(CK);S.add(ck);
{const t=canvasTex(1024,1024,g=>{g.fillStyle='#e8dcc0';g.beginPath();g.arc(512,512,510,0,7);g.fill();const v=g.createRadialGradient(512,512,250,512,512,510);v.addColorStop(0,'rgba(90,50,10,0)');v.addColorStop(1,'rgba(90,50,10,.4)');g.fillStyle=v;g.fill();g.fillStyle='#231b20';for(let i=0;i<60;i++){g.save();g.translate(512,512);g.rotate(i*Math.PI/30);const b=i%5===0;g.fillRect(b?-8:-3,-490,b?16:6,b?46:22);g.restore()}g.textAlign='center';g.textBaseline='middle';g.font='700 78px "Shippori Mincho",serif';'XII I II III IV V VI VII VIII IX X XI'.split(' ').forEach((n,i)=>{const a=i*Math.PI/6;g.fillText(n,512+Math.sin(a)*384,512-Math.cos(a)*384)})});
 mk(new THREE.CircleGeometry(CR,72),M('#ffffff',.65,0,{map:t}),0,0,.08,ck);mk(new THREE.TorusGeometry(CR+.03,.1,16,90),brass,0,0,.1,ck)}
const hands={};{const m=M('#1b1518',.4,.4);for(const[k,l,w]of[['h',.52,.075],['m',.88,.05]]){const g=new THREE.Group();g.position.z=k==='h'?.12:.15;ck.add(g);mk(box(w,l,.02),m,0,l/2-.08,0,g,false);mk(new THREE.ConeGeometry(w*.9,.16,4),m,0,l-.02,0,g,false);hands[k]=g}mk(cyl(.07,.07,.1,20),brass,0,0,.16,ck).rotation.x=Math.PI/2}

for(const m of gears){const r=m.geometry.boundingSphere?m.geometry.boundingSphere.radius:(m.geometry.computeBoundingSphere(),m.geometry.boundingSphere.radius),R=r*.86;mk(new THREE.TorusGeometry(R*.88,.016,10,60),brass,0,0,.062,m);mk(new THREE.TorusGeometry(R*.24,.02,10,36),brass,0,0,.062,m);for(let i=0;i<5;i++){const a=i*1.2566,x=Math.cos(a)*R*.56,y=Math.sin(a)*R*.56;mk(new THREE.CircleGeometry(R*.2,28),holeM,x,y,.0625,m,false);mk(new THREE.TorusGeometry(R*.2,.01,8,32),gearM,x,y,.062,m)}}

/* the winding hole, empty, and what belongs in it */
const HO=V(.36,5.92,WALL);mk(new THREE.TorusGeometry(.085,.022,12,36),brass,HO.x,HO.y,WALL+.1);mk(new THREE.CircleGeometry(.075,28),M('#050303',1),HO.x,HO.y,WALL+.095,S,false);mk(box(.045,.045,.01),M('#2a1c10',.6,.6),HO.x,HO.y,WALL+.1,S,false);
const kM=brass.clone();kM.emissive=new THREE.Color('#ffb050');kM.emissiveIntensity=0;
const windShape=(m,p)=>{for(const s of[-1,1]){const r=mk(new THREE.TorusGeometry(.066,.021,12,32),m,s*.082,0,0,p);r.scale.y=.86}mk(cyl(.026,.026,.05,16),m,0,0,0,p).rotation.x=Math.PI/2};
const windG=new THREE.Group();windG.position.set(HO.x,HO.y,WALL+.3);windG.visible=false;S.add(windG);windShape(kM,windG);mk(cyl(.02,.02,.26,14),kM,0,0,-.12,windG).rotation.x=Math.PI/2;

/* door, held by a bolt too high to reach */
const DX=1.9,beyond=new THREE.Group();beyond.visible=false;S.add(beyond);
/* the wall has no hole in it. what lies behind the opening is drawn after the wall, over a patch where the depth has been set back to the horizon */
const HZN=-6.6,TURN=-5.2;{const g=beyond,hole=new THREE.Mesh(new THREE.PlaneGeometry(1.1,2.32),new THREE.ShaderMaterial({colorWrite:false,depthFunc:THREE.AlwaysDepth,vertexShader:'void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=vec4(p.xy,p.w*.99999,p.w);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'}));hole.position.set(DX,1.16,WALL+.128);hole.renderOrder=-2;g.add(hole);
 const wm=lk.wall.clone();wm.color.setRGB(2.7,2.2,1.7);wm.emissive=new THREE.Color('#2b2018');wm.emissiveIntensity=.55;const side=(w,h,x,y,z,ry,m=wm)=>{const G=new THREE.PlaneGeometry(w,h),u=G.attributes.uv;if(m===wm)for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/30,u.getY(i)*h/16);const o=mk(G,m,x,y,z,g,false);o.rotation.y=ry;return o};
 const a=DX-.66,b=DX+.66,H=2.7,z0=WALL+.1,l=z0-HZN;side(l,H,a,H/2,(z0+HZN)/2,Math.PI/2);side(z0-TURN,H,b,H/2,(z0+TURN)/2,-Math.PI/2);side(5,H,a+2.5,H/2,HZN,0);side(4,H,b+2,H/2,TURN,Math.PI);
 const flat=(y,m)=>{const o=mk(new THREE.PlaneGeometry(5,l),m,a+2.5,y,(z0+HZN)/2,g,false);o.rotation.x=y>1?Math.PI/2:-Math.PI/2;return o};{const fm=M('#ffffff',.8);fm.color.setRGB(1.5,1.02,.66);flat(.006,fm)}flat(H,M('#6a5444',.95));
 mk(box(l,.16,.03),dark,a+.02,.08,(z0+HZN)/2,g,false).rotation.y=Math.PI/2;mk(box(z0-TURN,.16,.03),dark,b-.02,.08,(z0+TURN)/2,g,false).rotation.y=Math.PI/2;mk(box(5,.16,.03),dark,a+2.5,.08,HZN+.02,g,false);
 g.traverse(o=>{if(o.isMesh&&o!==hole)o.renderOrder=-1});
 /* the wall keeps the light out of the passage, except through the door */
 for(const[w,h,x,y]of[[9,9,DX-.55-4.5,4.5],[9,9,DX+.55+4.5,4.5],[1.2,7,DX,2.34+3.5]])mk(box(w,h,.04),GH,x,y,WALL-.1,g)}
const behindDoor=()=>{const o=new THREE.Box3(),d=new THREE.Box3(V(DX-.55,.02,WALL-1),V(DX+.55,2.3,WALL+.127));S.updateMatrixWorld(true);S.traverse(m=>{if(!m.isMesh||m.material===GH)return;for(let p=m;p;p=p.parent)if(p===beyond||p===door)return;o.setFromObject(m);if(o.intersectsBox(d)&&o.max.z<WALL+.13)m.renderOrder=-3})};
for(const s of[-1,1])mk(box(.15,2.45,.24),dark,DX+s*.63,1.22,WALL+.12);mk(box(1.5,.18,.28),dark,DX,2.48,WALL+.14);
const door=new THREE.Group();door.position.set(DX+.55,0,WALL+.17);S.add(door);mk(box(1.1,2.34,.06),wood,-.55,1.18,0,door);for(const y of[.62,1.7])mk(box(.8,.86,.03),dark,-.55,y,.03,door);mk(new THREE.SphereGeometry(.05,14,10),brass,-1.0,1.15,.08,door);
mk(box(.26,.1,.03),brass,-.55,2.24,.05,door);
const BY=3.0,bolt=new THREE.Group();bolt.position.set(DX,BY,WALL+.2);S.add(bolt);mk(box(.2,.85,.05),dark,DX,3.02,WALL+.03);for(const y of[2.72,3.32])mk(box(.2,.07,.24),brass,DX,y,WALL+.14);mk(cyl(.034,.034,1.05,18),brass,0,-.22,0,bolt);{const r=mk(new THREE.TorusGeometry(.1,.024,12,36),brass,0,.0,.04,bolt);r.rotation.x=.12}mk(new THREE.SphereGeometry(.05,16,12),brass,0,.32,0,bolt);
/* desk and the round book */
const DK=V(-1.95,0,WALL+.55);mk(box(1.25,.07,.7),wood,DK.x,1.02,DK.z);for(const s of[-1,1]){mk(box(.08,1,.62),dark,DK.x+s*.55,.5,DK.z)}mk(box(1.05,.2,.05),dark,DK.x,.88,DK.z+.28);
{const g=new THREE.Group();g.position.set(DK.x,1.09,DK.z+.08);g.rotation.x=.5;S.add(g);const t=canvasTex(256,180,c=>{c.fillStyle='#e6d9bd';c.fillRect(0,0,256,180);c.strokeStyle='#5a4650';for(let i=0;i<8;i++){c.beginPath();c.moveTo(14,24+i*18);c.lineTo(118,24+i*18);if(i<4){c.moveTo(138,24+i*18);c.lineTo(236,24+i*18)}c.stroke()}c.strokeStyle='#8a6d50';c.beginPath();c.moveTo(128,0);c.lineTo(128,180);c.stroke()});mk(box(.66,.05,.46),M('#4a1c22',.6),0,0,0,g);const p=mk(new THREE.PlaneGeometry(.6,.42),M('#ffffff',.85,0,{map:t}),0,.03,0,g,false);p.rotation.x=-Math.PI/2}


/* ---------- the candle: burnt down to nothing now ---------- */
const CX=-.62,CZ=1,CB=1.03,CKK=(L0.z-WALL)/(L0.z-CZ),wax=M('#8d806a',.6,0,{envMapIntensity:.8}),SX=CX*CKK;
{const g=new THREE.Group();g.position.set(CX,0,CZ);S.add(g);mk(lathe([[0,0],[.2,.0],[.2,.03],[.12,.06],[.045,.1],[.03,.2],[.045,.26],[.026,.34],[.024,.72],[.045,.78],[.026,.84],[.035,.94],[.13,.985],[.14,1.0],[.13,1.01],[0,1.0]],44),brass,0,0,0,g);
 mk(lathe([[0,.0],[.1,.0],[.095,.015],[.06,.022],[.05,.06],[.052,.085],[.03,.07],[0,.066]],30),wax,0,1.005,0,g);for(const[a,l]of[[.4,.1],[2.1,.06],[3.9,.13],[5.2,.07]])mk(limb([[Math.cos(a)*.09,1.015,Math.sin(a)*.09],[Math.cos(a)*.135,1.0,Math.sin(a)*.135],[Math.cos(a)*.138,1.0-l,Math.sin(a)*.138]],.016,.01),wax,0,0,0,g);mk(cyl(.004,.004,.04,6),M('#120c08',1),0,1.09,0,g,false);S.add(lk.pool(.8,.8,CX,CZ,.7))}
const tall=mk(cyl(.043,.047,1,24),GH,CX,CB,CZ);

/* ---------- a latch high on the wall holds up a cage ---------- */
const LY=3.5,lever=new THREE.Group();lever.position.set(SX-.3,LY+.05,WALL+.14);S.add(lever);mk(cyl(.07,.07,.2,20),brass,SX-.3,LY+.05,WALL+.08).rotation.x=Math.PI/2;mk(box(.22,.42,.05),dark,SX-.3,LY+.05,WALL+.03);
mk(limb([[0,0,0],[.2,.01,0],[.46,-.02,0]],.03,.022),brass,0,0,0,lever);mk(box(.24,.03,.12),brass,.34,-.04,0,lever);
const PU=V(-.5,5.0,PZ);mk(limb([[PU.x-.25,4.86,WALL],[PU.x-.2,5.0,WALL+.9],[PU.x,5.05,PZ]],.03,.024),dark);{const w=mk(new THREE.TorusGeometry(.07,.022,12,30),brass,PU.x,PU.y,PZ)}
const ropeM=M('#8a7352',.9),rope=(()=>{const a=V(SX-.02,LY+.12,WALL+.16),b=V(-1.55,4.78,WALL+.14);mk(cyl(.05,.05,.06,18),brass,b.x,b.y,WALL+.1).rotation.x=Math.PI/2;const g=new THREE.Group();S.add(g);mk(limb([[a.x,a.y,a.z],[a.x+.05,(a.y+b.y)/2,a.z],[b.x,b.y,b.z]],.011,.011,8),ropeM,0,0,0,g);mk(limb([[b.x,b.y,b.z],[-1.05,4.84,-1.6],[PU.x-.07,PU.y,PZ]],.011,.011,8),ropeM);return g})();
const HI=4.42,LO=2.5,CR2=.27,cage=new THREE.Group();S.add(cage);
{const w=(p,r=.0075)=>mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(a=>V(...a))),24,r,6),brass,0,0,0,cage);
 mk(cyl(CR2+.02,CR2+.02,.035,44),brass,0,-.3,0,cage);mk(cyl(CR2-.02,CR2-.02,.01,40),dark,0,-.278,0,cage,false);for(const y of[-.02,.16])for(const[a,b]of y>0?[[0,6.2832]]:[[.52,5.76]]){const t=mk(new THREE.TorusGeometry(CR2,.009,8,60,b-a),brass,0,y,0,cage);t.rotation.set(-Math.PI/2,0,a)}
 for(let i=0;i<20;i++){const a=(i+.5)/20*6.2832,c=Math.cos(a),s=Math.sin(a),front=Math.cos(a)>.86;w(front?[[c*CR2,.16,s*CR2],[c*CR2*.8,.32,s*CR2*.8],[c*.03,.42,s*.03]]:[[c*CR2,-.29,s*CR2],[c*CR2,.0,s*CR2],[c*CR2,.16,s*CR2],[c*CR2*.8,.32,s*CR2*.8],[c*.03,.42,s*.03]])}
 mk(new THREE.SphereGeometry(.035,16,12),brass,0,.43,0,cage);mk(new THREE.TorusGeometry(.04,.009,8,24),brass,0,.49,0,cage);mk(cyl(.009,.009,.44,8),dark,0,-.1,0,cage).rotation.x=Math.PI/2;
 const f=mk(new THREE.SphereGeometry(1,16,8),M('#d8d2c4',.8),-.06,-.262,.1,cage,false);f.scale.set(.075,.006,.018);f.rotation.y=.5}
/* its door faces the empty side of the room */
const cdoor=new THREE.Group();cdoor.position.set(Math.cos(.52)*CR2,0,-Math.sin(.52)*CR2);cage.add(cdoor);{const d=2*Math.sin(.52)*CR2;for(let i=0;i<=5;i++)mk(cyl(.007,.007,.42,6),brass,.03*Math.sin(i/5*Math.PI),-.07,i/5*d,cdoor);for(const y of[-.27,-.07,.13])mk(limb([[0,y,0],[.03,y,d/2],[0,y,d]],.009,.009,8),brass,0,0,0,cdoor)}
const chain=mk(cyl(.009,.009,1,8),brass,PU.x,0,PZ);

/* the bird is the bird of the first room; only its shadow is ever here */
const bird=new THREE.Group(),wing=new THREE.Group();bird.visible=false;S.add(bird);
{const k=.0125,p=a=>a.map(q=>q.map((v,i)=>i%2?(18-v)*k:(v-18)*k)),e=(a,to)=>{const m=mk(flat(p(a),.012),GH,0,0,0,to);return m};
 e([[2,18],[5,14,10,15],[14,17],[20,16,27,24],[37,28],[27,27],[23,30,17,31],[8,30,6,22]],bird);e([[12,20],[14,8,27,4],[26,12,24,20],[20,24,14,24]],wing);bird.add(wing)}
const beak=new THREE.Group();beak.position.set(-.25,-.03,0);beak.scale.setScalar(1/QK);bird.add(beak);windShape(GH,beak);

/* ---------- the chair ---------- */
const chair=new THREE.Group();chair.position.z=PZ;S.add(chair);const SEAT=.46;
{const r=M('#6d1d22',.85),a=(g,m,x=0,y=0,z=0)=>mk(g,m,x,y,z,chair);for(const z of[-.17,.17]){a(limb([[-.19,0,z],[-.17,.44,z],[-.2,.8,z],[-.25,1.06,z]],.022,.019),wood);a(limb([[.19,0,z],[.18,.2,z],[.18,.44,z]],.018,.026),wood);a(box(.36,.03,.025),wood,0,.18,z)}for(const x of[-.18,.18])a(box(.03,.05,.34),wood,x,.4,0);a(box(.42,.035,.4),wood,0,.425,0);const c=a(box(.36,.045,.35),r,.01,.455,0);for(const[y,h]of[[1.02,.09],[.82,.05],[.66,.05]])a(box(.025,h,.34),wood,-.2-(y-.8)*.2,y,0)}
const chairPool=lk.pool(.75,.7,0,PZ,.7);S.add(chairPool);
/* people of whom only shadows are left */
const you=K.people('guard',true),legs=you.children.filter(c=>c.knee),hat=you.children[0].children[1];S.add(you);you.position.z=PZ;
/* k: how far down onto the chair */
const sit=k=>{legs.forEach((p,i)=>{p.rotation.z=(-1.42-.08*i)*k;p.knee.rotation.z=1.45*k+.04*(1-k)});you.arms[0].rotation.z=-.62*k;you.arms[1].rotation.z=-.55*k};const SIT=SEAT+.02-.76;
/* the watchman's night in this room, as (minute, place): in by the far door, candle, bird, on to the next room; back again when there was no way out */
const PATH=[[78,.9],[80,-.72],[92,-.72],[95.5,.5],[112,.5],[115.5,-.2],[126,-.2],[132,-2.6],[158,-2.6],[162.5,.5]];

/* ---------- light: held by nobody you can see ---------- */
const spot=new THREE.SpotLight('#ffc68a',28,26,1.2,.5,.95);spot.castShadow=true;spot.shadow.mapSize.copy(K.spot.shadow.mapSize);spot.shadow.camera.near=.25;spot.shadow.camera.far=20;spot.shadow.bias=-.0006;spot.shadow.normalBias=.012;spot.shadow.radius=2.2;S.add(spot,spot.target);
const fill=new THREE.PointLight('#ffb070',1.5,9,1.6);fill.position.set(0,2.6,4);const hemi=new THREE.HemisphereLight('#a88f78','#1a0f0a',.36),bounce=new THREE.PointLight('#c9905c',2,9,1.8);bounce.position.set(0,3.2,WALL+1);S.add(fill,hemi,bounce);let dim=1,sway=0;
const spark=(()=>{const n=70,p=new Float32Array(n*3),v=[],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(g,new THREE.PointsMaterial({map:K.halo.material.map,color:'#ffc676',size:.075,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));m.frustumCulled=false;S.add(m);let life=0;
 return{at(x,y,z,w,h){life=1;for(let i=0;i<n;i++){p[i*3]=x+(Math.random()-.5)*2*w;p[i*3+1]=y+(Math.random()-.5)*2*h;p[i*3+2]=z;v[i]=[(Math.random()-.5)*.7,(Math.random()-.15)*.8,Math.random()*.9]}},step(dt){if(life<=0)return;life-=dt/1.7;for(let i=0;i<n;i++)for(let k=0;k<3;k++)p[i*3+k]+=v[i][k]*dt;g.attributes.position.needsUpdate=true;m.material.opacity=Math.max(0,life)}}})();

/* ---------- time, in minutes after midnight ---------- */
const NOW=165,MIN=78,END=182,STAND=.5,REACH=1.17;let min=NOW,shown=NOW,fall=0,falling=false,opened=false,heard={},stuck=0,lift=0,climb=0,gone=false,flap=0,lastSec=0,arm=0,phase=0,cine=false,pose=0,real=null;const view={p:V(),l:V(),k:0};
const lim=()=>q.key?END:NOW,mix=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u)),span=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const waxAt=t=>mix(.05,1.13,(NOW-t)/(NOW-80)),tipAt=t=>L0.y+(CB+waxAt(t)-L0.y)*CKK;
const once=(k,t)=>{if(!heard[k]&&K.playing){heard[k]=1;say(t)}};
const near=()=>Math.abs(chair.position.x-REACH)<.26;

/* ---------- examining ---------- */
const need=()=>!q.latch?'latch':!q.open?'open':!q.key?'key':'next';
const HINTS={latch:[$L`この部屋で動くのは、時計の針だけではないけれど、最初は針だ。`,$L`針を戻すと、影だけがさっきへ戻る。替えたばかりの蝋燭は、いまより背が高い。`,$L`一時半のあたりまで針を戻して。伸びた影が、左の高い留め金を押し上げる。`],
open:[$L`鳥籠が降りてきた。籠は、空だ。いまは。`,$L`二時より前、籠の影には鳥がいる。扉は閉まっている。`,$L`籠に触れて、扉を開けてごらん。`],
key:[$L`扉は開いた。でも、さっきの鳥は、まだ気づいていない。`,$L`開けたまま、鳥のいた時刻へ戻ってごらん。それから、ゆっくり進める。`,$L`二時より前まで針を戻し、そのまま二時二十分まで進めて。鳥が、くわえた物を時計へ運ぶ。`],
next:[$L`針は、いまより先へ行けるようになった。`,$L`これから起きることを、影が先にする。その手は、まだ届いていない。`,$L`椅子を扉の前へ動かしておく。それから針を三時へ。影が椅子に乗って、開けてくれる。座るのは、そのあとでいい。`]};
Object.assign(K.clues,{me3:[$L`自分の影`,$L`開けてきた扉の向こうで、\n銅像に渡した灯がともっている。\nその光が、背中から自分の影を映している。\n\nこの部屋の影は、体ではなく、時計に従う。`,''],list3:[$L`展示目録（三枚目）`,$L`時計の間　全三点\n\n一　蝋燭\n二　鳥籠\n三　椅子`,''],
rounds:[$L`見回り簿（今夜）`,$L`一時二十分　　蝋燭を替える\n二時　　　　　鳥に餌をやる\n二時二十分　　楽器の間へ\n二時三十分　　彫刻の間　見回り終わり\n\n二時四十七分　椅子で休む\n\n最後の行だけ、書いた覚えがない。`,''],
clock3:[$L`大時計`,$L`二時四十五分。\n「ここでは、影だけが時を守る」と彫られている。`,''],
light3:[$L`灯`,$L`ランプは、銅像に渡した。\n灯は、自分の背中の側から差している。`,''],cords3:[$L`消えた頁`,$L`破り取られている。`,'']});
const boxes={},PROX={me:[()=>L0.x+(you.position.x-L0.x)*QK,1.05,WALL+.06,.85,1.7,.05],clk:[()=>CK.x,CK.y,WALL+.2,2.4,2.4,.2],chair:[()=>chair.position.x,.55,PZ,.62,1.2,.5],cage:[()=>PU.x,()=>cage.position.y+.05,PZ,.75,.95,.5],cand:[()=>CX,.75,CZ,.4,1.0,.4],latch:[()=>SX-.05,LY+.05,WALL+.15,.8,.6,.2],door:[()=>DX,1.25,WALL+.2,1.4,2.4,.3],bolt:[()=>DX,3.02,WALL+.2,.8,.95,.2],desk:[()=>DK.x,.75,DK.z,1.3,1.4,.7]};
for(const k in PROX){const p=PROX[k];boxes[k]=new THREE.Mesh(box(p[3],p[4],p[5]),GH)}
const place=()=>{for(const k in PROX){const p=PROX[k];boxes[k].position.set(p[0](),typeof p[1]==='function'?p[1]():p[1],p[2]);boxes[k].updateMatrixWorld()}};
function pick(ray,list){place();let n=null,b=1e9;for(const k of list){const h=ray.intersectObject(boxes[k])[0];if(h&&h.distance<b){b=h.distance;n=k}}return n}
const hang=y=>{cage.position.set(PU.x,y,PZ);const a=y+.52,h=PU.y-.06-a;chain.scale.y=h;chain.position.y=a+h/2};
const fov=v=>{if(K.cam.fov!==v){K.cam.fov=v;K.cam.updateProjectionMatrix()}};
function sync(){min=shown=NOW;chair.position.x=q.x;hang(q.latch?LO:HI);lever.rotation.z=q.latch?.95:0;rope.visible=!q.latch;cdoor.rotation.y=q.open?2.0:0;windG.visible=!!q.key;windG.rotation.z=0;windG.position.z=WALL+.3;kM.emissiveIntensity=0;bolt.position.y=BY;door.rotation.y=0;beyond.visible=false;dim=1;sway=0;falling=opened=gone=cine=false;phase=pose=0;view.k=0;fov(40);door.visible=true;heard={};climb=arm=0;you.scale.setScalar(1);you.position.set(STAND,0,PZ);}

/* ---------- events ---------- */
async function drop(){K.busy=true;min=88;K.sfx('bolt');say($L`留め金が、影に押し上げられて外れた。`);await anim(.35,k=>lever.rotation.z=.32+.63*k);rope.visible=false;K.sfx('cage');await anim(1.0,k=>hang(HI+(LO-HI)*k*k));K.sfx('cage',{r:.8,v:.8});await anim(.9,k=>{hang(LO+.09*Math.sin(k*9)*(1-k))});hang(LO);cage.rotation.y=0;q.latch=1;K.reset();K.save();await wait(.3);say($L`鳥籠が、手の届く所まで降りてきた。`);K.busy=false}
async function bring(){K.busy=true;min=141;K.sfx('shadow',{t:.1});await wait(1.0);say($L`影に、形が返っていく。`);windG.visible=true;windG.position.z=WALL+.3;windG.rotation.z=0;beak.visible=false;spark.at(HO.x,HO.y,WALL+.35,.18,.12);await anim(1.7,k=>{const e=ease(k);windG.scale.set(1,1,.03+.97*e);kM.emissiveIntensity=.6*Math.sin(k*Math.PI)});kM.emissiveIntensity=0;q.key=1;await wait(.4);for(let i=0;i<4;i++){if(!(i%2))K.sfx('wind',{at:i?1.15:0,d:.95});await anim(.5,k=>windG.rotation.z=-(i+ease(k))*Math.PI/2)}say($L`巻き鍵が、ひとりでに回った。時計が、息を吹き返す。`);for(let i=0;i<4;i++)K.sfx(i%2?'tock':'tick',{t:.3+i*.5,v:1.4});K.reset();K.save();await wait(1);K.busy=false}
let tired=0,meN=0;
async function leave(){K.busy=true;opened=true;min=179;K.sfx('bolt');say($L`影の手が、かんぬきを押し上げた。`);await anim(.9,k=>bolt.position.y=BY+.34*ease(k));await wait(.5);beyond.visible=true;K.sfx('open');await anim(2,k=>door.rotation.y=1.7*ease(k));say($L`まだ触れていない扉が、開いた。`);await wait(2.8);say($L`二時五十九分の自分が、先に開けたのだ。`);await wait(3);
 say($L`針が、ひとりでに「今」へ戻っていく。`);await anim(3.2,k=>min=shown=179-14*ease(k));K.sfx('tock',{v:1.6,r:.8});await wait(1);say($L`二時四十五分。扉は、開いたままだ。`);K.reset();tired=0;phase=1;K.busy=false}
/* first person: the walk to the chair, and what gets up from it */
const eye=()=>V(chair.position.x+.0,1.2,PZ+.16);
async function blink(f,d=.35){await anim(.45,k=>dim=1-.985*ease(k));f&&f();await wait(d);await anim(.7,k=>dim=.015+.985*ease(k))}
async function settle(){K.busy=true;phase=2;K.chrome(false);K.hush(.03);K.sfx('chime');say($L`二時四十七分。時計が鳴る。`);await wait(2.8);say($L`急に、体が重くなった。`);await wait(2.2);say($L`少しだけ。少しだけ、座ろう。`);
 view.p.copy(eye());view.l.set(chair.position.x*QK+.02,1.62,WALL);let st=0;await anim(K.calm?.1:6.5,k=>{const e=ease(k);view.k=e;view.p.y=1.2+.42*(1-Math.max(0,k-.82)/.18)+(K.calm?0:.02*Math.sin(k*30)*(1-k));fov(40+26*e);if(k<.85&&k*9>st){st++;K.step()}});K.sfx('step3',{r:.7,v:.9});say($L`椅子に、腰を下ろした。`);cine=true;await wait(3);
 say($L`背中からの灯が、座った自分を壁に映している。`);await wait(3);say($L`まぶたが、重い。`);await blink();await wait(1.6);await blink(null,.8);await wait(1.2);
 await blink(()=>{pose=0;sit(0);you.pace(0,0);you.position.set(chair.position.x+.02,0,PZ);you.rotation.y=Math.PI},1.4);await wait(1.4);say($L`影が、立っている。`);await wait(3);say($L`あなたは、座っている。`);await wait(3.4);say($L`影は、時計に従う。さっき針を進めて見たとおりに、動きはじめる。`);await wait(4.2);
 you.rotation.y=0;K.sfx('dread');say($L`影は一度だけ、こちらを振り返った。`);await wait(3.4);say($L`立ち上がろうとした。体が、動かない。……毎晩、ここで動かなくなる。`);await wait(3);
 you.rotation.y=Math.PI;say($L`影だけが、扉を出ていく。`);const x=you.position.x,W1=V(DX,0,WALL+.35),W2=V(DX+.1,0,-5.7);await anim(2.6,k=>{you.position.set(x+(W1.x-x)*k,0,PZ+(W1.z-PZ)*k);you.rotation.y=Math.PI*(1-.62*Math.min(1,k*2.2));you.pace(k*11,1)});await anim(4.6,k=>{you.position.lerpVectors(W1,W2,k);you.rotation.y=-Math.PI/2;you.pace(11+k*18,1)});await anim(2,k=>{you.position.set(W2.x+2.2*k,0,W2.z);you.rotation.y=Math.PI;you.pace(29+k*8,1)});you.visible=false;gone=true;await wait(1.2);
 say($L`扉が、向こう側から閉まる。`);K.sfx('open',{r:.85,v:.8});await anim(2.6,k=>door.rotation.y=1.7*(1-ease(k)));beyond.visible=false;K.sfx('close');await wait(2.2);
 say($L`灯が、背中の側で揺れた。`);anim(8,k=>sway=.5*Math.sin(k*Math.PI*4)*(1-k*.5));await wait(3);say($L`椅子の影が揺れる。`);await wait(3);say($L`そこに、あなたの影はない。`);await wait(4);await anim(2.4,k=>dim=1-.985*k);await wait(1);q.done=1;K.busy=false;K.finish()}

behindDoor();let filming=false,behind=0,seenAt=0;const flame=new THREE.Sprite(new THREE.SpriteMaterial({map:K.halo.material.map,color:'#ffb860',transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));flame.scale.setScalar(.3);S.add(flame);const quill=M('#2c2a33',.7);
function film(on){filming=on;q={...NEW,latch:1};sync();flame.material.opacity=on?.9:0;tall.material=on?wax:GH;bird.traverse(o=>{if(o.isMesh)o.material=on?quill:GH});min=shown=on?120:NOW;gone=on;if(on)lk.onTex(()=>{lk.surround(S);S.environmentIntensity=.34})}
/* ---------- hooks for the page ---------- */
return{scene:S,view,film,boxes,place,q:()=>q,get form(){return Math.round(shown)+(q.latch?'L':'')+(q.open?'O':'')+(q.out?'B':'')+(q.key?'K':'')},it:{chair},setMin(m){min=Math.max(MIN,Math.min(lim(),m))},
 start(o){if(filming)film(false);q={...NEW,...(o&&o.v===2?o:{})};if(q.done)q={...NEW};T.copy(L0);L.copy(L0);LM.set(0,-60,0);learn('list3');K.bag(null);K.pocket(false);document.getElementById('tools').style.visibility='hidden';sync();lk.onTex(()=>{lk.surround(S);S.environmentIntensity=.34});say(q.latch?$L`時計の間。影は、まだ時刻を守っている。`:$L`時計の間へ戻ってきた。灯は、銅像に渡した。それなのに、影が落ちている。`);clearTimeout(behind);behind=setTimeout(()=>{if(performance.now()-seenAt<600&&K.playing&&!K.busy&&!phase&&!K.covered()&&Math.abs(shown-NOW)<2)say($L`開けてきた扉から、銅像の灯が差している。背中が、すこし温かい。`)},7000)},
 data:()=>({...q,x:chair.position.x}),
 grab(r){return phase?'none':pick(r,['chair','clk'])||'none'},
 drag(k,dx,scale,dy,e){if(k==='chair'){chair.position.x=Math.max(-.1,Math.min(1.5,chair.position.x+dx*scale(PZ)));if(Math.random()<.12)K.scrape()}
  else if(k==='clk'&&e){const v=CK.clone().project(K.cam),r=K.canvas.getBoundingClientRect(),cx=(v.x+1)/2*r.width+r.left,cy=(1-v.y)/2*r.height+r.top,a=Math.atan2(e.clientX-cx,cy-e.clientY),b=Math.atan2(e.clientX-dx-cx,cy-(e.clientY-dy)),d=Math.atan2(Math.sin(a-b),Math.cos(a-b)),w=min+d/6.2832*60;min=Math.max(MIN,Math.min(lim(),w));if(w>lim()+.2&&!q.key&&stuck<=0){stuck=1.4;K.sfx('bolt',{r:1.5,v:.4});say($L`針は、今より先へは回らない。文字盤の穴が、空いている。`)}}},
 key(d){if(!phase)min=Math.max(MIN,Math.min(lim(),min+d*3))},
 hint:()=>HINTS[need()],
 tap(r){const n=pick(r,Object.keys(PROX).filter(k=>k!=='me'||you.visible));if(!n)return;click();
  if(n==='me'){learn('me3');meN++;say(shown>166?$L`影が、これから先の自分を歩いている。時計の針が、そこにあるからだ。`:shown<163?$L`影だけが、さっきの自分に戻っている。時計の針が、そこにあるからだ。`:meN%2?$L`後ろからの灯が、自分の影を映している。開けてきた扉の向こうで、銅像の灯がともったままだ。`:$L`手を上げてみた。影は、上げない。時計の針ばかり、気にしている。`);return}
  if(n==='clk'){learn('clock3');say(phase?$L`針は、もう止められない。`:q.key?$L`大時計。針は、今より先へも動く。`:$L`大時計。長い針は、留まっていない。右下の穴に、巻き鍵がない。`)}
  else if(n==='chair')say(phase?$L`座れば、楽になる。`:pose>.5?$L`椅子は空だ。影だけが、先に座っている。`:$L`古い椅子。見回りのあいだ、一度も座らなかった。`);
  else if(n==='cand')say(shown<150?$L`蝋燭は溶けきっている。影だけが、背を伸ばしている。`:$L`溶けきった蝋燭。替えたのは、ついさっきなのに。`);
  else if(n==='latch')say(q.latch?$L`外れた留め金。`:$L`高い所の留め金。鳥籠の綱を押さえている。手は届かない。`);
  else if(n==='cage'){if(!q.latch)say($L`鳥籠。高すぎて、手が届かない。`);else if(!q.open){q.open=1;K.save();K.reset();K.sfx('unlock',{r:1.4,v:.5});K.sfx('cage',{t:.1,r:1.2,v:.6});say($L`籠の扉を開けた。中には、白い羽が一枚だけ。`);anim(.8,k=>cdoor.rotation.y=2.0*ease(k))}else say($L`扉の開いた、空の籠。さっきまで、鳥がいた。`)}
  else if(n==='door'){if(phase){say($L`足が、重い。扉が、ひどく遠い。`);tired+=.5}else say($L`高い所で、かんぬきが下りている。来たときは、開いていたのに。`)}
  else if(n==='bolt')say(opened?$L`かんぬきは、上がっている。`:$L`高い所のかんぬき。押し上げれば外れそうだ。手は、届かない。`);
  else if(n==='desk'){learn('rounds');say($L`今夜の見回り簿。あなたの字だ。`);book('rounds')}},
 notice(){q.x=chair.position.x},
 update(dt,t){seenAt=performance.now();if(filming)L.copy(T);else{T.copy(L0);LM.set(0,-60,0);L.set(L0.x+sway+(K.calm?0:.012*Math.sin(t*.7)),L0.y+(K.calm?0:.008*Math.sin(t*1.13)),L0.z)}flame.position.set(CX,CB+waxAt(shown)+.06,CZ);flame.scale.y=.42+.04*Math.sin(t*9);stuck=Math.max(0,stuck-dt);spark.step(dt);
  const was=shown;shown+=(min-shown)*(1-Math.exp(-dt*9));if(Math.abs(min-shown)<.01)shown=min;const h=shown,flow=(h-was)/Math.max(dt,.001);
  hands.m.rotation.z=-h/60*6.2832;hands.h.rotation.z=-h/720*6.2832;for(const g of gears)g.rotation.z+=g.userData.v*((q.key?.25:0)+Math.max(-9,Math.min(9,flow*.1)))*dt;
  if(K.playing&&Math.floor(h)!==Math.floor(was))K.sfx(Math.floor(h)%2?'tock':'tick',{gap:.055,v:.8});else if(q.key&&K.playing&&!K.busy&&Math.floor(t)!==lastSec)K.sfx(Math.floor(t)%2?'tock':'tick',{v:.6});lastSec=Math.floor(t);
  /* the candle remembers its height */
  const w=waxAt(h);tall.scale.y=w;tall.position.y=CB+w/2;const over=tipAt(h)-LY;
  if(!q.latch&&!K.busy){lever.rotation.z=Math.max(0,Math.min(.32,over*1.3));if(over>.1)drop();else if(over>0)once('push',$L`影の先が、留め金に触れた。`)}
  if(h<140&&h>95)once('tall',$L`溶けたはずの蝋燭が、影の中で背を伸ばしていく。`);
  /* the bird */
  flap+=dt;const inCage=h<150&&!(q.out&&h>=118);if(q.open&&!q.out&&h<117&&!K.busy){q.out=1;K.save();K.sfx('wings');say($L`影の鳥が、開いた扉に気づいた。`)}
  const C=cage.position,[hx,hy]=on(HO.x,HO.y),rest=V(hx+.25,hy+.02,PZ);bird.visible=h<150;beak.visible=!q.key;
  if(inCage){const c=q.latch&&h<118?Math.sin(t*2.2)*.02:0;bird.position.set(C.x+.03+c,C.y-.03+Math.abs(c)*.6,PZ);bird.scale.set(.72,.72,1);wing.rotation.x=.9+.5*Math.max(0,Math.sin(t*9)*(Math.sin(t*1.3)>.6?1:0));if(!K.busy&&q.latch&&!q.open&&h<140)once('caged',$L`籠の影に、鳥がいる。何かをくわえている。籠は、空なのに。`)}
  else{const a=span(h,118,122),b=span(h,122,139),p=V(C.x+.03,C.y-.03,PZ).lerp(V(C.x+.62,C.y+.12,PZ),ease(a));if(b>0){const e=ease(b);p.lerp(rest,e);p.x+=.55*Math.sin(e*Math.PI);p.y-=.1*Math.sin(e*Math.PI*2)}bird.position.copy(p);bird.scale.set(.72+.28*b,.72+.28*b,1);wing.rotation.x=b>0&&b<1?1.15*Math.sin(h*4.2+t*(Math.abs(flow)>.5?0:7)):.9}
  if(q.out&&!q.key&&!K.busy&&h>=139){if(h<146||was<139)bring();else{min=Math.min(min,141)}}
  /* the night's walk, read off the clock */
  if(!cine){let x,see=true,face=0,up=0,walk=0,s1=0;const cx=chair.position.x,goal=near()?Math.max(cx-.13,Math.min(cx+.13,REACH)):REACH;
   const pts=[...PATH,[165.5,STAND],[166.4,cx],[169.4,cx],[172.6,goal]];let n=pts.findIndex(p=>p[0]>h);if(n<0)n=pts.length;const a=pts[Math.max(0,n-1)],b=pts[Math.min(pts.length-1,n)],u=b[0]>a[0]?span(h,a[0],b[0]):1;x=mix(a[1],b[1],u);const dx=b[1]-a[1];if(u<1&&Math.abs(dx)>.02){walk=1;face=dx>0?Math.PI:0}
   see=!(h>131.5&&h<158.4);s1=span(h,166.45,166.9)*(1-span(h,168.7,169.3));if(h>166.4&&!walk||h>172)face=Math.PI;if(h>=172)up=2.95*span(h,175.6,177.2);
   if(h>80&&h<92)up=1.25+.08*Math.sin(h*1.7);if(h>115.5&&h<126){up=2.15+.1*Math.sin(h*2.1);if(q.out&&h>121)face=Math.PI,up=1.9}
   hat.visible=h<145;you.visible=see&&!gone;you.rotation.y=face;you.pace(x*9,walk);you.position.z=PZ;pose=s1;you.position.x=x-.03*s1;arm+=(up-arm)*Math.min(1,dt*10);if(arm>.01)you.arms[1].rotation.z=-arm;if(s1>0)sit(s1);
   const onSeat=Math.abs(x-cx)<.17&&!walk&&(h<=165||h>173.6);climb+=((onSeat?SEAT:0)-climb)*Math.min(1,dt*7);you.position.y=climb+SIT*s1;
   if(K.playing&&!K.busy&&!phase){if(h>81&&h<91)once('wax',$L`一時二十分。影が、蝋燭を替えている。さっきの、あなただ。`);else if(h>116&&h<120&&q.latch)once('feed',$L`二時。影が、鳥に餌をやっている。手つきまで、覚えている。`);else if(h>121&&h<131&&you.visible)once('hat',$L`影が、帽子をかぶっている。……銅像にあげる前の、自分だ。`);else if(h>136&&h<155&&!heard.feed)once('away',$L`影がいない。あなたが、ほかの部屋を見回っていた時刻だ。`);
    if(h<=165&&h>164.9&&onSeat)once('step',$L`影が、椅子に乗った。あなたは、床に立っている。`);if(s1>.9)once('sit',$L`二時四十七分。影が、椅子に腰を下ろした。まだ、来ていない時刻だ。`)}
   if(q.key&&!opened&&!K.busy&&h>177.2){if(near()&&climb>SEAT*.9)leave();else if(!near()&&h>178)once('short'+Math.round(cx*2),$L`影は、かんぬきへ手を伸ばしている。届いていない。`)}}
  if(phase===1&&!K.busy&&K.playing&&!K.covered()){tired+=dt;min=Math.min(167.1,165+tired*.16);if(tired>3)once('lead',$L`針が進む。影が、あなたより先に椅子へ向かう。`);if(shown>=167)settle()}
  chairPool.position.x=chair.position.x;
  const fl=K.calm?1:1+.025*Math.sin(t*11)+.02*Math.sin(t*17.3);spot.position.copy(L);if(filming)spot.target.position.set(L.x*.8,2.6,WALL);else spot.target.position.set(sway*.4,3.7,WALL);spot.intensity=(filming?20:36)*fl*dim;fill.intensity=1.2*dim;hemi.intensity=.36*dim;bounce.intensity=2*dim;S.environmentIntensity=.34*dim}}}
