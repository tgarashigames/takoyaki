
/* ---------- picture ---------- */
const HF=THREE.HalfFloatType,rt_=(s,d)=>new THREE.WebGLRenderTarget(8,8,{type:HF,samples:s,depthBuffer:d}),hdr=rt_(4,true),bl=[rt_(0,false),rt_(0,false),rt_(0,false),rt_(0,false)];
const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);
const pass=(u,f)=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+f});
const down=pass({t:{value:null},p:{value:new THREE.Vector2}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++)c+=min(texture2D(t,v+(vec2(x,y)-1.5)*p).rgb,vec3(8.));gl_FragColor=vec4(c/16.,1.);}');
const blur=pass({t:{value:null},p:{value:new THREE.Vector2}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);float W=0.;for(int i=-7;i<=7;i++){float w=exp(-float(i*i)/22.);c+=texture2D(t,v+p*float(i)).rgb*w;W+=w;}gl_FragColor=vec4(c/W,1.);}');
const last=pass({t:{value:hdr.texture},a:{value:bl[0].texture},z:{value:bl[2].texture},s:{value:0},asp:{value:1},fl:{value:0},ex:{value:2}},`uniform sampler2D t,a,z;uniform float s,asp,fl,ex;vec3 fit(vec3 x){vec3 p=x*(x+.0245786)-.000090537,q=x*(.983729*x+.4329510)+.238081;return p/q;}
 vec3 film(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(O*fit(I*c),0.,1.);}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+s)*43758.5453);}
 void main(){vec3 c=texture2D(t,v).rgb;c=mix(c,texture2D(a,v).rgb,.05)+texture2D(z,v).rgb*.045;vec2 d=(v-.5)*vec2(min(asp,1.2),1.);c*=1.-.38*smoothstep(.3,.95,length(d)*1.2);c=film(c*ex*vec3(.90,1.,1.20));float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c*vec3(.93,.99,1.06),c*vec3(1.02,1.,.96),smoothstep(.05,.5,l));c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));c=mix(c,vec3(1.,.97,.9),fl);c+=(h(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`);
const draw=(m,to)=>{quad.material=m;R.setRenderTarget(to);R.render(qs,qc)};
let ratio=Math.min(devicePixelRatio||1,2),w=1,h=1,expo=6,adapt=1;
function layout(){w=innerWidth;h=innerHeight;R.setPixelRatio(ratio);R.setSize(w,h,false);const a=w/h;cA.aspect=a;cA.fov=a<1?mix(74,70,clamp(a-.5,0,1)):clamp(2*Math.atan(Math.tan(44*RAD)/a)/RAD,46,66);cA.updateProjectionMatrix();
 const x=Math.round(w*ratio),y=Math.round(h*ratio);if(hdr.width!==x||hdr.height!==y){hdr.setSize(x,y);bl[0].setSize(x>>2,y>>2);bl[1].setSize(x>>2,y>>2);bl[2].setSize(x>>4,y>>4);bl[3].setSize(x>>4,y>>4);OUT.setSize(x>>1,y>>1)}VH.value=y/2;last.uniforms.asp.value=a}
const camUp=V();
function aim(){/* your eyes */q0.setFromEuler(new THREE.Euler(S.look+(calm?0:S.pitch*.10),S.yaw,(calm?0:S.roll*.30),'YXZ'));if(S.flip)q0.premultiply(q1.setFromAxisAngle(V(-Math.sin(S.yaw),0,-Math.cos(S.yaw)),Math.PI*S.flip));cA.quaternion.copy(q0);const j=calm?0:S.shake*.018;cA.position.copy(eyeP).add(V((Math.random()-.5)*j,(Math.random()-.5)*j,(Math.random()-.5)*j));cA.updateMatrixWorld(true)}
const fr=new THREE.Frustum(),looksOut=()=>{if(!OU.on.value)return false;fr.setFromProjectionMatrix(m4.multiplyMatrices(cA.projectionMatrix,cA.matrixWorldInverse));const s=(x,y,z,r)=>fr.intersectsSphere(new THREE.Sphere(V(x,y,z),r)),p=cA.position;return p.x<1.75&&s(W,1.52,.35,.2)||s(-W,1.52,-.75,.2)||s(-.04,1.52,W,.24)||S.door>0&&s(0,1,-W-.5,1.0)||S.lid>.02&&s(0,H+.2,0,.4)};
let tick=0,shOnce=false,shKey='';
const fpHead=v=>A.head.value=v?1:0;
function render(){layout();if(!HD)return;tick++;R.info.reset();DAY.value=0;U.uw.value=S.flip>.4?1:0;
 aim();scene.updateMatrixWorld&&0;
 if(S.lit>0||!shOnce){if(!shOnce){castShadows(shS,n=>n==='static');shOnce=true}const key=[S.shelf.x,S.trunk.z,S.chair.x,S.ball.x,S.door,S.lidO,S.ins,S.key?.y,S.key?.z,S.x,S.z,S.yaw,stride,S.lift,btP.y,S.level>.1?tick>>1:0,S.jug].map(v=>typeof v==='number'?Math.round(v*400):v).join();if(key!==shKey){shKey=key;A.head.value=0;castShadows(shD,n=>n!=='static'&&n!=='lamp'&&n!=='pane'&&n!=='lid')}}
 fpHead(!S.end);C2.g.visible=!!S.end||S.hold>.5;for(const o of C2.o.me.children)o.visible=true;
 if(!S.end&&looksOut()){/* the room you are in stands in the bottle in your hands: look out from there */
  const Q=new THREE.Quaternion(),p=V(),s=V();btl.decompose(p,Q,s);cO.position.copy(cA.position).multiplyScalar(SC).add(V(0,0,0)).applyQuaternion(Q).add(p);{const f=V(0,0,-1).applyQuaternion(cA.quaternion),k=Math.max(0,f.z)**2*(S.flip?0:1);/* the round glass bends the view up to the face */cO.quaternion.copy(Q).multiply(cA.quaternion).multiply(q1.setFromAxisAngle(V(1,0,0),.37*k));}cO.aspect=cA.aspect;cO.fov=cA.fov;cO.updateProjectionMatrix();cO.updateMatrixWorld(true);
  const v=[bA.visible];bA.visible=false;B.g.visible=C2.g.visible=false;fpHead(false);const pv=A.o.pane.visible,by=A.beyond.visible,sk_=A.sky.visible;A.o.pane.visible=A.beyond.visible=A.sky.visible=false;const c0=cork.visible;cork.visible=S.cork>0;
  R.setRenderTarget(OUT);R.setClearColor('#020304',1);R.clear();R.render(scene,cO);A.o.pane.visible=pv;A.beyond.visible=by;A.sky.visible=sk_;bA.visible=v[0];cork.visible=c0;B.g.visible=true;C2.g.visible=S.hold>.5;fpHead(true);R.getDrawingBufferSize(OU.res.value)}
 last.uniforms.fl.value=S.flash||0;last.uniforms.ex.value=(S.end?.ex??expo)*mix(2.6,1,clamp(adapt,0,1));
 R.setRenderTarget(hdr);R.setClearColor('#010203',1);R.clear();if(S.end)drawEnd();else R.render(scene,cA);
 down.uniforms.t.value=hdr.texture;down.uniforms.p.value.set(1/hdr.width,1/hdr.height);draw(down,bl[0]);const B2=(i,j)=>{blur.uniforms.t.value=bl[i].texture;blur.uniforms.p.value.set(1/bl[i].width,0);draw(blur,bl[j]);blur.uniforms.t.value=bl[j].texture;blur.uniforms.p.value.set(0,1/bl[i].height);draw(blur,bl[i])};
 B2(0,1);down.uniforms.t.value=bl[0].texture;down.uniforms.p.value.set(1/bl[0].width,1/bl[0].height);draw(down,bl[2]);B2(2,3);last.uniforms.s.value=calm?0:T%7;draw(last,null)}

/* ---------- words ---------- */
let sayT=0;function say(s,d=3.4){$('say').textContent=s;$('say').classList.add('on');sayT=d}
const HINTS=[['暗い部屋で、何かが光って揺れている。','ランプのひもだ。近づいて触れてみよう。'],
 ['明るくなった。部屋を見て回ろう。','扉のそばに、古いトランクがある。','左下の丸で歩き、トランクに触れて開ける。'],
 ['瓶の中に、同じ部屋と、自分がいる。','瓶を持ち上げて傾けると、この部屋の物も滑る。何かの下が気になる。','瓶を見て、瓶の上で指を上へ動かす。トランクが奥へ滑って、下から鍵が出てくる。'],
 ['出口らしい扉は、板でふさがれている。ほかに扉はないだろうか。','本棚には車輪がついている。','瓶を見て、瓶の上で指を右へ動かす。本棚が滑って、裏の扉が出てくる。'],
 ['鍵穴は大きすぎる。でも形は、小さな鍵と同じだ。','瓶に入れた物は、この部屋にも入ってくる。瓶の栓に触れると抜ける。','瓶を見て栓を抜き、「小さな鍵」のボタンを押して、鍵を瓶に落とす。'],
 ['巨大な鍵は、重くて持てない。','滑らせればいい。鍵穴は扉の足もとにある。','瓶を見て、瓶の上で指を上へ動かす。'],
 ['扉とガラスのすきまに、何か置いてある。','水差しだ。近づいて触れると手に取れる。'],
 ['出口は、天井の穴しかない。でも高すぎる。','体を浮かせるものがあればいい。','瓶を見て栓を抜き、「水差し」のボタンを押して、水を瓶に注ぐ。'],
 ['水が足りない。天井から、ときどき1滴落ちてくるのはなぜだろう。','瓶に入った水は、この部屋に落ちてくる。この部屋の水を、瓶に入れたらどうなるだろう。','栓を抜いた瓶を持って、足もとの水に触れる。'],
 ['水は増え続ける。','瓶を水から引き上げれば、滝は止まる。','瓶に触れて、引き上げる。'],
 ['天井の穴までは、あと少し届かない。','水ごと、外へ流れ出られないだろうか。瓶の水を出すときは、どうする?','瓶を見て、瓶の上で指を大きく上へ動かして、逆さにする。その前に、栓を閉めておく。'],
 ['部屋がさかさまになった。水は天井の側にたまっている。','水をせき止めているのは、丸い板だけだ。','瓶に触れて、栓を抜く。']];
const step=()=>S.flip>.5?11:S.top?10:S.dunk>.5?9:!S.lit?0:!S.have?1:!S.found?2:S.shelf.x<.95&&S.ins<1?3:!S.key?4:S.ins<1?5:S.jug==='room'?6:S.jug==='hand'?7:8;
let hs=-1,hl=0;const hintUI=()=>{const s=step();if(s!==hs){hs=s;hl=0}$('ht').textContent=HINTS[s][hl];$('hmore').hidden=hl>=HINTS[s].length-1;$('hint').hidden=false};
$('bhint').onclick=hintUI;$('hmore').onclick=()=>{hl++;hintUI()};$('hclose').onclick=()=>$('hint').hidden=true;
$('bmute').onclick=()=>{sound=!sound;$('bmute').textContent=sound?'音を消す':'音を出す';$('bmute').setAttribute('aria-pressed',!sound);if(out)out.gain.value=sound?.7:0};
function restart(){S=fresh();corkP=1;hs=-1;anims.length=0;corkBusy=false;hand=null;itemA=null;walkTo=null;drag.clear();shKey='';forget();$('end').hidden=true;$('hint').hidden=true;$('bar').classList.add('on');$('pad').classList.add('on')}
$('bre').onclick=restart;$('again').onclick=()=>{audio();restart()};
function buttons(){const s=(i,v)=>{if($(i).hidden!==!v)$(i).hidden=!v},free=!S.fin&&!S.dunk&&S.flip<.1&&!itemA;s('hold',S.have&&free&&!S.top);const tx=S.hold>.5||S.hTo?'瓶を下ろす':'瓶を見る';if($('hold').textContent!==tx)$('hold').textContent=tx;s('useKey',S.found&&!S.key&&free);s('useJug',S.jug==='hand'&&free)}

/* ---------- things that take time ---------- */
const anims=[];const tween=(d,f)=>new Promise(r=>anims.push({t:0,d,f,r}));function tweens(d,f){return tween(d,f)}
let corkP=1,corkBusy=false,itemA=null;
const raise=v=>{S.hTo=v?1:0;if(v)lookT={y:S.yaw,p:-.30,k:0}};
async function toggleCork(){if(corkBusy||S.dunk)return;const open=S.cork===1;if(open&&S.flip>.9){finale();return}corkBusy=true;const at=()=>V(0,.18,0).applyMatrix4(btl);
 hand={p:at(),k:0,c:.7};await tween(.28,k=>{hand.p=at();hand.k=k});if(open){S.cork=0;sfx.pop();S.lidHit=.09}else S.cork=1;await tween(.55,k=>{S.lid=open?ease(k):1-ease(k);hand.p=at().add(V(0,.05*Math.sin(k*3.14),0));hand.k=1-k*k});hand=null;if(!open){sfx.click();sfx.thud(.7);S.shake=.3}corkBusy=false}
$('hold').onclick=()=>raise(!(S.hTo));
const mouthP=()=>V(0,.155,0).applyMatrix4(btl);
async function carry(kind){if(itemA||corkBusy)return;if(!S.hTo){raise(true)}if(S.cork){sfx.click();say('瓶に入れようとしたが、栓がしまっている。');return}
 const key=kind==='key';itemA={kind,p:V(),k:0,tip:0};const from=()=>bodyToRoom(V(-.30,EYE.y-.42-(S.duck||0),.34)),to=()=>mouthP().add(key?V(0,.075,0):V(.13,.035,0).applyQuaternion(btQ));hand={p:V(),k:0,c:.9};
 await tween(1.15,k=>{const q=ease(k);itemA.p.lerpVectors(from(),to(),q);itemA.p.y+=Math.sin(q*3.14)*.06;itemA.k=q;hand.k=Math.min(1,k*4);hand.p.copy(itemA.p)});
 if(key){await tween(.3,()=>{itemA.p.copy(to());hand.p.copy(itemA.p)});sfx.ting(.5);S.key={y:MOUTH,z:0,v:0,lie:0,n:0,vz:0};itemA=null;tween(.6,k=>{if(hand)hand.k=1-k}).then(()=>hand=null);
  /* look up from the bottle: it is coming down here too */S.hTo=0;const l=Math.hypot(S.x,S.z);if(l<.95)walkTo={x:S.x/(l||1)*1.0,z:(S.z||.1)/(l||1)*1.0,t:4.6,path:null};lookT={y:Math.atan2(S.x,S.z),p:.28,k:-.9,z:1};later(()=>lookT={y:Math.atan2(S.x,S.z),p:-.55,k:0},900)}
 else{S.jug='pour';await tween(.5,k=>{itemA.tip=k;itemA.p.copy(to());hand.p.copy(itemA.p)});S.goal=.5;await tween(4.2,()=>{itemA.p.copy(to());hand.p.copy(itemA.p)});S.jug='gone';S.dropIn=1.6;await tween(.6,k=>{itemA.tip=1-k;itemA.p.lerpVectors(to(),from(),k);hand.p.copy(itemA.p);hand.k=1-k*k});itemA=null;hand=null;say('水は、ひざまで。',3)}}
$('useKey').onclick=()=>carry('key');$('useJug').onclick=()=>carry('jug');
/* the bottle under the water of its own room: what runs in runs down from the ceiling, and runs in again */
function dunk(){if(S.dunk||S.top)return;if(S.cork){raise(true);say('瓶を沈めても、栓がしまっていて水が入らない。');return}S.sunk=1;S.hTo=1;lookT={y:S.yaw,p:-.62,k:0};S.dunk=.001;tween(1.3,k=>S.dunk=ease(k)).then(()=>{sfx.plop();S.rise=1;S.goal=TOP;S.full=0})}
const TOP=2.42;
function liftUp(){if(S.up)return;S.up=1;sfx.plop();S.goal=S.level;tween(1.0,k=>S.dunk=1-ease(k)).then(()=>{S.dunk=0;S.sunk=0;S.up=0;if(S.level>TOP-.1){S.top=1;S.hTo=1;say('水が止まった。天井の穴には、あと少し届かない。',4)}else say('水が止まった。まだ低い。')})}
async function flipOver(){if(S.over)return;S.over=1;if(!S.cork){sfx.plop();puff(500,1.4,.7);tween(1.6,k=>{S.pitchX=Math.sin(k*3.14)*1.3;S.level=mix(TOP,1.2,ease(k));S.goal=S.level;S.flow=Math.sin(k*3.14)}).then(()=>{S.over=0;S.top=0;S.pitchX=0;say('栓が開いていて、口から水がこぼれてしまった。水はまた増やせる。',5)});return}
 raise(true);lookT={y:0,p:-.42,k:-2};sfx.boom();say('部屋が、ひっくり返る。',3);await tween(3.2,k=>{const q=ease(k);S.flip=q;S.shake=Math.max(S.shake,.5*Math.sin(k*3.14));S.flash=.0;S.x=mix(S.x,0,.03);S.z=mix(S.z,.55,.03)});S.shake=.8;sfx.thud(1);later(()=>{if(S.flip>.9&&!S.fin)say('水が、足もとの丸い板を押している。',4)},900)}
function finale(){S.fin=1;S.cork=0;sfx.pop();sfx.boom();S.shake=1.6;$('bar').classList.remove('on');$('pad').classList.remove('on');forget();
 tween(1.9,k=>{S.lid=ease(clamp(k*2,0,1));S.shake=1;S.gulp=ease(k);S.flash=ease(clamp((k-.45)/.5,0,1))}).then(()=>{S.gulp=0;Object.assign(S,{level:0,goal:0,flow:0,rise:0,top:0,flip:0,over:0,lid:1,x:0,z:.45,yaw:0,look:-.10,hold:1,hTo:1,pitch:0,roll:0,tr:0,tp:0,shake:0,lift:0,duck:0});S.trunk.z=Math.min(S.trunk.z,1.38);S.end={u:.0,t:0,n:0,beach:0,hold:0,ex:expo};tween(1.6,k=>S.flash=1-ease(k))})}

/* ---------- hands and feet of the player ---------- */
const drag=new Map();let stick=null,walkTo=null,lookT=null;const keys={};
const scr=p=>{const n=p.clone().project(cA);return{x:(n.x+1)/2*w,y:(1-n.y)/2*h,b:n.z>1}},wq=(x,y,z)=>V(x,y,z).applyMatrix4(btl);
const onBottle=(x,y)=>{if(!S.have)return null;const c=scr(wq(0,.055,0)),e=scr(wq(0,.055,0).add(V(.115,0,0).applyQuaternion(cA.quaternion))),r=Math.abs(e.x-c.x);if(c.b)return null;const k=scr(wq(0,.158,0));if(S.hold>.5&&Math.hypot(k.x-x,k.y-y)<Math.max(30,r*.33))return'cork';return Math.abs(x-c.x)<r*1.05&&Math.abs(y-c.y)<r*.85?'bottle':null};
const ray=new THREE.Raycaster();
const hitBox=(lo,hi)=>{const t=ray.ray.intersectBox(new THREE.Box3(V(...lo),V(...hi)),V());return t?t.distanceTo(ray.ray.origin):1e9};
/* what can be touched: a box, how near you must stand, what happens */
const THINGS=()=>{const f=U.lv.value,L=[];const add=(n,lo,hi,at,go)=>L.push({n,lo,hi,at,go});
 if(!S.lit)add('cord',[.62,1.55,-.75],[1.0,2.15,-.38],[.66,.02],pull);
 const z=S.trunk.z;add('trunk',[-1.0,0,z-.24],[-.24,.62,z+.24],[-.55,z-.62],()=>{if(S.have){say(S.seen.key?'空のトランクだ。':'重いトランクだ。手で押しても動かない。');return}if(!S.lidO){S.lidO=.001;puff(300,.4,.4);hit(130,.5,.25,'triangle',.8);tween(1.1,k=>S.lidO=k).then(()=>say('藁の中に、瓶がある。'));return}if(S.lidO>=1)take()});
 if(S.have&&!S.found&&z<1.02)add('key',[-.80,0,1.22],[-.44,.16,1.58],[-.5,.95],()=>{S.found=1;sfx.ting(1);say('小さな鍵を拾った。');S.seen.key=1});
 const sx=S.shelf.x;add('shelf',[sx-.5,0,-1.78],[sx+.5,2.1,-1.38],[sx,-.75],()=>say(sx<.9?'車輪のついた本棚。手で押しても動かない。':'本棚は、壁の端で止まっている。'));
 if(sx>.9){if(S.jug==='room'&&S.door>.8)add('jug',[-.05,0,-2.15],[.38,.32,-1.85],[.1,-1.15],()=>{S.jug='hand';sfx.ting(.7);say('水差しだ。水が少し残っている。')});
  add('door',[-.42,0,S.door>.8?-2.6:-1.86],[.42,2,S.door>.8?-2.4:-1.74],[0,-1.0],()=>say(S.door>.8?'外じゃない。ガラスの壁だ。向こうに、巨大な部屋がある。':S.found?'鍵穴が、人の頭ほどある。小さな鍵では、まるで合わない。':'扉だ。鍵穴が、人の頭ほどある。'))}
 if(S.key&&S.ins===0&&S.key.lie>=1)add('bigkey',[-.36,0,S.key.z-.75],[.36,.2,S.key.z+.75],[.0,S.key.z+1.0],()=>say('重い。びくともしない。'));
 if(f>.1)add('water',[-1.8,f-.04,-1.8],[1.8,f+.01,1.8],null,()=>{if(S.have)dunk()});
 const o=S.have;add('winS',[-.30,1.25,1.72],[.22,1.8,1.9],[-.04,1.15],()=>say(o?'丸窓の外から、巨大な自分がのぞいている。':'丸窓の外は、まっ暗だ。'));
 add('winE',[1.7,1.3,.13],[1.9,1.75,.57],[.95,.35],()=>say(o?'丸窓の外に、大きな影がある。指だ。':'丸窓の外は、まっ暗だ。'));add('winW',[-1.9,1.3,-.97],[-1.7,1.75,-.53],[-.75,-.75],()=>say(o?'丸窓の外に、大きな影がある。指だ。':'丸窓の外は、まっ暗だ。'));
 add('nail',[.35,0,1.68],[1.25,2.05,1.85],[.8,1.1],()=>say('板でふさがれた扉。びくともしない。'));
 add('desk',[1.1,.0,-.36],[1.8,1.0,1.06],[.72,-.05],()=>say('航海日誌だ。「瓶にしたことは、この部屋にも起きる」'));
 add('sketch',[-1.85,1.38,.15],[-1.72,1.86,.55],[-.75,.35],()=>say('瓶の中に部屋がある絵。その部屋の人も、瓶を持っている。'));
 add('hole',[-.42,2.6,-.42],[.42,2.9,.42],[0,.5],()=>say(S.lid>.5?'穴の向こうで、巨大な何かが動いた。':'天井に、丸い板がはまっている。瓶の栓に似ている。'));
 return L};
function pull(){sfx.click();S.lit=.01;hand={p:V(.8,1.80,-.55),k:0,c:.9};tween(.35,k=>hand&&(hand.k=k)).then(()=>tween(.4,k=>hand&&(hand.k=1-k))).then(()=>hand=null);tween(.6,k=>S.lit=k<.25?k*3:k<.45?.2:ease(k));S.lvr+=1.2}
function take(){sfx.ting(.5);S.have=1;S.hTo=1;S.hold=.0;lookT={y:S.yaw,p:-.30,k:0};later(()=>say('瓶の中に、この部屋がある。自分も、いる。',4.5),900);later(()=>nudge(),3200)}
function nudge(){tween(1.7,k=>{if(!tilting)S.tr=Math.sin(k*9.42)*7*RAD*(1-k)}).then(()=>{if(!tilting){S.tr=0;if(!S.found)say('瓶の上で指を動かすと、瓶が傾く。',4)}})}
let tilting=null;
const f_=(o,d,t)=>o.y+d.y*t;
function tap(x,y){ray.setFromCamera(new THREE.Vector2(x/w*2-1,1-y/h*2),cA);let best=null,bd=1e9;for(const o of THINGS()){const d=hitBox(o.lo,o.hi);if(d<bd){bd=d;best=o}}const o=ray.ray.origin,d=ray.ray.direction;const tf=d.y<0?-(o.y)/d.y:1e9;
 if(best&&best.n!=='water'&&S.have&&d.y<-.25&&f_(o,d,bd)<U.lv.value+.4&&U.lv.value>.3&&!S.top){dunk();return}
 if(best&&bd<tf+.02){const near=Math.hypot((best.lo[0]+best.hi[0])/2-S.x,(best.lo[2]+best.hi[2])/2-S.z);if(!best.at||near<1.25||S.float>.3){best.go();return}walkTo={x:best.at[0],z:best.at[1],go:best.go,look:V((best.lo[0]+best.hi[0])/2,(best.lo[1]+best.hi[1])/2,(best.lo[2]+best.hi[2])/2),t:0};return}
 if(tf<8){const p=o.clone().addScaledVector(d,tf);walkTo={x:clamp(p.x,-1.5,1.5),z:clamp(p.z,-1.5,1.5),t:0}}}
cv.addEventListener('pointerdown',e=>{if(!playing||S.done||S.fin)return;audio();try{cv.setPointerCapture(e.pointerId)}catch(_){}const x=e.clientX,y=e.clientY,d={x,y,sx:x,sy:y,px:x,py:y,mv:0,what:'look',type:e.pointerType};
 const b=onBottle(x,y),pr=$('stick').getBoundingClientRect();if(S.flip>.9||S.dunk>=1)d.what='tapB';else if(b==='cork')d.what='cork';else if(b&&!S.dunk)d.what=S.hold>.5?'bottle':'low';else if(!stick&&Math.hypot(x-pr.left-pr.width/2,y-pr.top-pr.height/2)<pr.width*.75){d.what='stick';stick=d;walkTo=null}drag.set(e.pointerId,d)});
cv.addEventListener('pointermove',e=>{const d=drag.get(e.pointerId);if(!d)return;d.x=e.clientX;d.y=e.clientY;const dx=d.x-d.sx,dy=d.y-d.sy;d.mv=Math.max(d.mv,Math.hypot(dx,dy));if(d.what==='cork'&&d.mv>12)d.what='bottle';if(d.what==='low'&&d.mv>12)d.what='look';
 if(d.what==='bottle'){const u=Math.min(w,460)*.28;tilting=d;S.tr=clamp(dx/u,-1,1)*18*RAD;S.tp=clamp(dy/u,-1,1)*18*RAD;if(S.top&&-dy>h*.16)flipOver()}
 else if(d.what==='look'){if(d.mv>6)lookT=null;const k=(d.type==='mouse'?.0042:.0058);S.yaw+=(d.x-d.px)*k;S.look=clamp(S.look+(d.y-d.py)*k,-1.25,1.15)}d.px=d.x;d.py=d.y});
const up_=e=>{const d=drag.get(e.pointerId);if(!d)return;drag.delete(e.pointerId);if(d===stick)stick=null;if(d===tilting){tilting=null}if(d.what==='bottle'){S.tr=S.tp=0;if(d.mv<8){hit(1500,.5,.12,'sine',.99);later(()=>{hit(95,.9,.5);S.shake=Math.max(S.shake,.3)},130)}return}
 if(d.what==='tapB'){if(d.mv<14){if(S.flip>.9)toggleCork();else if(S.dunk>=1)liftUp()}return}if(d.mv>=12)return;if(d.what==='cork')toggleCork();else if(d.what==='low')raise(true);else if(d.what!=='stick')tap(d.x,d.y)};
cv.addEventListener('pointerup',up_);cv.addEventListener('pointercancel',up_);
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&/Enter|Space/.test(e.code))return;keys[e.code]=1;if(e.code==='KeyE'&&S.have&&!$('hold').hidden)$('hold').click()});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});

/* ---------- the world's rules ---------- */
const slide=(o,k,a,lo,hi,dt,hitV)=>{const g=Math.abs(a)>5*RAD?Math.sin(a)*9:0;o.v+=g*dt;if(!g)o.v*=Math.exp(-dt*7);o.v*=Math.exp(-dt*.9);o[k]+=o.v*dt;let b=0;if(o[k]<lo){b=-o.v;o[k]=lo;o.v*=-.18}if(o[k]>hi){b=o.v;o[k]=hi;o.v*=-.18}if(b>.35){sfx.thud(Math.min(1,b*.45)*hitV);S.shake=Math.max(S.shake,Math.min(.5,b*.2)*hitV)}return Math.abs(o.v)};
const blocks=()=>{const z=S.trunk.z,x=S.shelf.x,c=S.chair.x;return[[-1.8,-.93,-1.8,.35],[1.11,1.8,-.35,1.05],[x-.5,x+.5,-1.8,-1.37],[-1.0,-.24,z-.23,z+.23],[c-.22,c+.22,.2,.62],...(S.door>.3?[[-.52,-.36,-1.8,-1.0]]:[])]};
/* find a way round the furniture on a 12 cm grid; ends at the free spot nearest the goal */
function route(gx,gz){if(S.float>.3)return[[gx,gz]];const N=27,D=.12,bs=blocks(),at=i=>(i-(N-1)/2)*D,ix=v=>clamp(Math.round(v/D+(N-1)/2),0,N-1),free=(i,j)=>{const x=at(i),z=at(j);return bs.every(([a,b,c,d])=>Math.hypot(x-clamp(x,a,b),z-clamp(z,c,d))>=.215)};
 const s=ix(S.x)*N+ix(S.z),from=new Int16Array(N*N).fill(-1),q=[s];from[s]=s;let best=s,bd=1e9;for(let k=0;k<q.length;k++){const c=q[k],i=c/N|0,j=c%N,d=Math.hypot(at(i)-gx,at(j)-gz);if(d<bd){bd=d;best=c}if(d<.07)break;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const u=i+a,v=j+b;if(u<0||v<0||u>=N||v>=N)continue;const e=u*N+v;if(from[e]<0&&free(u,v)&&(!a||!b||free(i+a,j)&&free(i,j+b))){from[e]=c;q.push(e)}}}
 const path=[];for(let c=best;c!==s;c=from[c])path.unshift([at(c/N|0),at(c%N)]);if(bd<.2&&path.length)path[path.length-1]=[mix(gx,path.at(-1)[0],bd<.08?0:1),mix(gz,path.at(-1)[1],bd<.08?0:1)];return path}
function move(dt){let mx=0,mz=0;if(stick){const r=$('stick').getBoundingClientRect(),u=r.width*.5;mx=clamp((stick.x-r.left-r.width/2)/u,-1,1);mz=clamp((stick.y-r.top-r.height/2)/u,-1,1);const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l}if(l<.12)mx=mz=0}
 $('knob').style.transform=`translate(${mx*26}px,${mz*26}px)`;
 mx+=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);mz+=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(S.fin||S.dunk||S.flip||!playing||itemA)mx=mz=0;
 let vx=0,vz=0;const v=S.float>.3?.8:S.hold>.5?.95:1.45;if(mx||mz){walkTo=null;const c=Math.cos(S.yaw),s=Math.sin(S.yaw);vx=(mx*c+mz*s)*v;vz=(mz*c-mx*s)*v}
 else if(walkTo){const q=walkTo;q.path??=route(q.x,q.z);while(q.path.length>1&&Math.hypot(q.path[0][0]-S.x,q.path[0][1]-S.z)<.10)q.path.shift();const g=q.path[0]||[S.x,S.z],dx=g[0]-S.x,dz=g[1]-S.z,l=Math.hypot(dx,dz);q.t+=dt;if(q.path.length<2&&l<.06||q.t>6||S.fin){walkTo=null;if(q.go&&!S.fin){if(q.look){const e=q.look.clone().sub(eyeP);lookT={y:Math.atan2(-e.x,-e.z),p:clamp(Math.atan2(e.y,Math.hypot(e.x,e.z)),-1,.9),k:0}}if(Math.hypot(q.x-S.x,q.z-S.z)<.85)q.go()}}else{const k=Math.min(v,l/dt*.5);vx=dx/l*k;vz=dz/l*k;const ty=q.look?Math.atan2(-(q.look.x-S.x),-(q.look.z-S.z)):Math.atan2(-dx,-dz);let dy=ty-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;S.yaw+=dy*(1-Math.exp(-dt*3.5))}}
 if(lookT){lookT.k+=dt;let dy=lookT.y-S.yaw;dy-=Math.round(dy/6.2832)*6.2832;const e=1-Math.exp(-dt*5);S.yaw+=dy*e;S.look+=(lookT.p-S.look)*e;if(lookT.k>1.2)lookT=null}
 const ox=S.x,oz=S.z;S.x=clamp(S.x+vx*dt,-1.52,1.52);S.z=clamp(S.z+vz*dt,-1.50,1.52);
 for(const[a,b,c,d]of S.float>.3?[blocks()[3],blocks()[4]]:blocks()){const r=.21,px=clamp(S.x,a,b),pz=clamp(S.z,c,d);let dx=S.x-px,dz=S.z-pz,l=Math.hypot(dx,dz);if(l>=r)continue;if(l>1e-4){S.x=px+dx/l*r;S.z=pz+dz/l*r}else{const e=[[S.x-a+r,-1,0],[b-S.x+r,1,0],[S.z-c+r,0,-1],[d-S.z+r,0,1]].sort((p,q)=>p[0]-q[0])[0];S.x+=e[1]*e[0];S.z+=e[2]*e[0]}}
 S.x=clamp(S.x,-1.58,1.58);S.z=clamp(S.z,-1.56,1.58);const sp=Math.hypot(S.x-ox,S.z-oz)/Math.max(dt,1e-4);const s0=Math.floor(stride/Math.PI+.5);S.spd=Math.min(sp,1.6);return[s0,S.spd]}
function update(dt){T+=dt;if(playing&&!S.done)S.secs+=dt;
 for(const a of[...anims]){a.t+=dt/a.d;a.f(Math.min(1,a.t));if(a.t>=1){const i=anims.indexOf(a);if(i>=0)anims.splice(i,1);a.r()}}
 if(sayT>0&&(sayT-=dt)<=0)$('say').classList.remove('on');
 const sp=(x,v,to,k,c)=>v+((to-x)*k-v*c)*dt;S.vr=sp(S.roll,S.vr,S.tr,90,16);S.roll+=S.vr*dt;const tp=S.tp+(S.pitchX?-S.pitchX:0);S.vp=sp(S.pitch,S.vp,tp,90,16);S.pitch+=S.vp*dt;
 const sway=calm?0:.005,r=S.roll+Math.sin(T*.55)*sway,p=S.pitch+Math.sin(T*.43+1)*sway*.7;
 S.lvr=sp(S.lampR,S.lvr,r,22,1.3);S.lampR+=S.lvr*dt;S.lvp=sp(S.lampP,S.lvp,-p,22,1.3);S.lampP+=S.lvp*dt;
 if(S.lidHit>0&&(S.lidHit-=dt)<=0)sfx.lid();
 if(S.have&&!S.end){const wtr=S.level>.45;if(!wtr)slide(S.trunk,'z',p,.20,1.38,dt,1);if(S.shelf.x<1&&!S.flip){slide(S.shelf,'x',r,0,1,dt,1);if(S.shelf.x>=1){sfx.click();S.shelf.x=1;S.shake=.5;if(!S.key)say('本棚の裏に、扉がある。',4)}}slide(S.chair,'x',r,.22,.80,dt,.6);slide(S.ball,'x',r,S.shelf.x>.3?S.shelf.x+.2:-.6,1.62,dt,.3);S.ball.x=Math.max(S.ball.x,-.75)}
 {const v=Math.abs(S.shelf.v)*(S.shelf.x<1?1:0)+Math.abs(S.trunk.v)+Math.abs(S.chair.v)*.4;if(v>.3&&Math.random()<dt*22)puff(130+v*60,.12,Math.min(.5,v*.16),2)}
 const K=S.key;if(K){if(K.y>.11||K.lie<1){K.v-=9.8*dt;K.y+=K.v*dt;const fl=mix(.95,.10,K.lie);if(K.y<fl){K.y=fl;if(K.v<-1&&K.n<3){if(!K.n){sfx.boom();sfx.ting(1);S.shake=1.5;later(()=>say('天井から、巨大な鍵が落ちてきた。',4),500)}else sfx.thud(.5);K.n++;K.v*=-.18}else K.v=0}if(K.n)K.lie=Math.min(1,K.lie+dt*2.1);if(K.lie>=1&&K.y<.11)K.y=.10}
  if(K.lie>=1&&S.ins===0){const o={z:K.z,v:K.vz};slide(o,'z',p,S.shelf.x>=1?-.62:-.35,.75,dt,.8);K.z=o.z;K.vz=o.v;if(K.z<=-.60&&S.shelf.x>=1){S.ins=.001;sfx.ting(.6)}}
  if(S.ins>0&&S.ins<2){const was=S.ins;S.ins=Math.min(2,S.ins+dt*.85);if(was<1&&S.ins>=1)sfx.click();if(was<1.9&&S.ins>=1.9){sfx.thud(1);tween(2,k=>S.door=Math.max(.001,k)).then(()=>{say('扉の向こうは外じゃない。ガラスの壁だ。',4)})}}}
 /* water */
 {const pouring=S.jug==='pour',under=S.sunk&&S.dunk>=1&&!S.up;let rate=0;if(S.level<S.goal){if(under)rate=mix(.12,.34,clamp(S.level/1.6,0,1));else if(pouring)rate=.13}S.level=Math.min(S.goal,S.level+rate*dt);const fl=S.over&&!S.cork?S.flow:under?(S.level<S.goal?1+S.level*.15:.5):pouring&&S.level<S.goal?.7:0;S.flow+=(fl-S.flow)*(1-Math.exp(-dt*3));
  if(under&&S.level>=TOP-.02&&!S.full){S.full=1;say('水が天井のすぐ下まで来た。瓶に触れて、引き上げよう。',5)}
  S.wvr=sp(S.wr,S.wvr,r,30,2.2);S.wr+=S.wvr*dt;S.wvp=sp(S.wp,S.wvp,p,30,2.2);S.wp+=S.wvp*dt;const fk=1-.75*(S.float||0);
  U.n.value.set(-Math.sin(clamp(S.wr,-.4,.4)*fk),1,-Math.sin(clamp(S.wp,-.4,.4)*fk)).normalize();U.lv.value=S.flip>.35?9:S.level>.003?S.level:-9;U.t.value=T%600;U.flow.value=S.flow;
  if(pourG&&AC)pourG.gain.setTargetAtTime(S.flow*.34,AC.currentTime,.15);if(S.flow>.4)S.shake=Math.max(S.shake,.04*S.flow)}
 S.float=sstep(1.1,1.5,S.level);S.lift=S.flip?mix(Math.max(0,S.level-1.42),3.05-(S.gulp||0)*-1.0,S.flip):Math.max(0,S.level-1.42)+(S.float?Math.sin(T*1.3)*.012*S.float:0);
 S.duck=(S.dunk||0)*(1-sstep(.7,1.25,S.level))*.62;
 S.hold=clamp(S.hold+((S.hTo||S.top?1:0)-S.hold>0?1.9:-1.9)*dt,0,1);if(!S.have)S.hold=0;
 if(S.jug==='gone'&&!S.sunk&&!S.top&&!S.cork){S.dropIn-=dt;if(S.dropIn<=0&&S.drop===null){S.drop=0;sfx.drip(.3)}if(S.drop!==null){S.drop+=dt;if(MOUTH-4.9*S.drop*S.drop<U.lv.value){S.drop=null;S.dropIn=4.5;sfx.drip(1);S.flow=.25}}}else S.drop=null;
 adapt+=(Math.min(1,S.lit*1.2)-adapt)*(1-Math.exp(-dt*(S.lit>.5?2.2:4)));S.shake*=Math.exp(-dt*5);U.lit.value=S.lit*(1+(calm?0:.02*Math.sin(T*9)+.015*Math.sin(T*23)));U.can.value=(S.level>1.05?Math.max(0,1-(S.level-1.0)*8):1)*(1+(calm?0:.07*Math.sin(T*11)+.05*Math.sin(T*17.3)*Math.sin(T*3)));U.hole.value=S.lid*(.3+.7*S.lit);
 const[s0,spd]=move(dt);if(S.end)ending(dt);posture(dt,spd);if(Math.floor(stride/Math.PI+.5)!==s0&&spd>.2&&!S.end){if(S.level>.1)puff(700+Math.random()*300,.25,.2);else{hit(95+Math.random()*20,.09,.22);puff(1400,.04,.05)}}
 corkP+=(S.cork-corkP)*(1-Math.exp(-dt*11));buttons();settle(dt)}
const mid4=new THREE.Matrix4(),s26=new THREE.Matrix4().makeScale(SC,SC,SC);
function settle(){if(!A)return;pose(A);pose(B);place(A,m4.identity());mB.copy(btl).multiply(s26);place(B,mB);pose(C2);place(C2,mid4.copy(mB).multiply(mB));
 const set=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.updateMatrixWorld(true)};set(bA,btl);set(bB,mid4.copy(mB).multiply(btl));bB.glass.forEach(m=>m.material.uniforms.inv.value.copy(mB).invert());
 {const q=ease(corkP),t=V(0,.105,0).lerp(V(.155,.02,-.02),1-q);t.y+=Math.sin(q*3.14)*.08;cork.visible=S.have||S.lidO>0;cork.matrixAutoUpdate=false;const loose=V(.0,EYE.y-.70,.12);const cm=new THREE.Matrix4().makeTranslation(t.x,t.y,t.z);if(q<.02)cork.visible=false;cork.matrix.copy(btl).multiply(cm);cork.updateMatrixWorld(true)}
 iKey.visible=itemA?.kind==='key';iJug.visible=itemA?.kind==='jug';stream.visible=false;if(itemA){const o=itemA.kind==='key'?iKey:iJug;o.matrixAutoUpdate=false;const e=new THREE.Quaternion();if(o===iJug){e.copy(btQ).multiply(q1.setFromAxisAngle(V(0,0,1),itemA.tip*1.75));o.matrix.compose(itemA.p.clone().add(V(0,-.05,0)),e,V(.55,.55,.55))}else o.matrix.compose(itemA.p.clone().add(V(0,-.035,0)),btQ,V(1,1,1));o.updateMatrixWorld(true);
  if(o===iJug&&itemA.tip>=1&&S.level<S.goal){stream.visible=true;const tip=V(-.05,.225,0).applyMatrix4(o.matrix),m=wq(0,.10,0);stream.matrixAutoUpdate=false;const L=Math.max(.02,tip.y-m.y);stream.matrix.compose(V((tip.x+m.x)/2,tip.y,(tip.z+m.z)/2),q1.identity(),V(1,L,1));stream.updateMatrixWorld(true)}}
 bead.visible=S.dropIn<.32&&S.drop===null&&S.jug==='gone'&&!S.cork&&!S.sunk&&!S.top;if(bead.visible){const m=mouthP();bead.position.set(m.x,m.y+.30*S.dropIn/.32,m.z);bead.updateMatrixWorld(true)}}
