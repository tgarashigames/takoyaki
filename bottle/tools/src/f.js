
/* ---------- the way out: the room is in a bottle, in the hands of someone in a room ----------
   mB takes a room to the copy inside its bottle, so one steady pull-back can run for ever.
   P0 is the one point that stays put under that shrinking. */
const sE=new THREE.Scene(),cE=new THREE.PerspectiveCamera(60,1,.1,100),LOOPS=3,STOP=LOOPS+.80,DMAX=1.75;let gG,shell;
/* dawn, sea and sand in one drawing: the ground is found by looking along each pixel, so it has no edge */
const world=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:true,depthWrite:true,uniforms:{ex:U.ex,iv:{value:new THREE.Matrix4()},vp:{value:new THREE.Matrix4()},eye:{value:V()},t:U.t,h:{value:0},beach:{value:0},rise:{value:0}},vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`${TONE}uniform mat4 iv,vp;uniform vec3 eye;uniform float t,h,beach,rise;varying vec2 v;const vec3 SUN=vec3(.10,.115,-.98);
 float H(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=N(p)*w;p=p*2.03+7.;w*=.5;}return a;}
 vec3 sky(vec3 d){float y=max(d.y,0.);vec3 s=normalize(SUN);float g=max(dot(d,s),0.);vec3 c=mix(vec3(1.05,.62,.38),vec3(.50,.62,.72),smoothstep(0.,.28,y));c=mix(c,vec3(.13,.30,.50),smoothstep(.2,.95,y));c+=vec3(1.,.55,.25)*pow(g,6.)*.5+vec3(1.4,.9,.5)*pow(g,70.)*.7+vec3(9.,6.2,3.6)*smoothstep(.9992,.9996,g);
  vec2 q=d.xz/(y+.12);float k=smoothstep(.48,.78,fb(q*vec2(.5,1.3)+t*.01))*smoothstep(.02,.16,y);c=mix(c,mix(vec3(1.15,.62,.46),vec3(.86,.80,.80),smoothstep(.1,.6,y)),k*.6);return c;}
 float W(vec2 p){return .5*sin(p.x*1.3+t*.9+sin(p.y*.7))+.35*sin(p.y*2.1-t*1.2+p.x*.6)+.2*sin(p.x*3.7+p.y*2.9+t*1.9)+.12*sin(p.y*6.1-p.x*4.7-t*2.6);}
 vec3 sea(vec3 p,vec3 d,float far){float e=.03+far*.002;float a=.055/(1.+far*.05);vec2 q=p.xz*1.6;vec3 n=normalize(vec3(-(W(q+vec2(e,0))-W(q-vec2(e,0)))/e*a,1.,-(W(q+vec2(0,e))-W(q-vec2(0,e)))/e*a));n.xz+=(vec2(N(p.xz*9.+t),N(p.xz*9.-t))-.5)*.16/(1.+far*.12);n=normalize(n);
  float f=.03+.97*pow(1.-max(dot(n,-d),0.),5.);vec3 r=reflect(d,n);r.y=abs(r.y);vec3 c=mix(vec3(.02,.17,.20),sky(r),f);c+=vec3(3.,1.9,1.)*pow(max(dot(r,normalize(SUN)),0.),420.)*1.4;return mix(c,sky(normalize(vec3(d.x,.012,d.z))),smoothstep(25.,160.,far));}
 float foot(vec2 p,vec2 c,float s){p-=c;float a=.42;p=mat2(cos(a),sin(a),-sin(a),cos(a))*p;p.x-=s*.0;float b=length(p/vec2(.055,.075)-vec2(0.,-.75)),k=length(p/vec2(.042,.05)-vec2(0.,1.35));return max(1.-smoothstep(.75,1.1,b),1.-smoothstep(.75,1.1,k));}
 float feet(vec2 p){float a=0.;for(int i=0;i<7;i++){float k=float(i),s=mod(k,2.)*2.-1.;a=max(a,foot(p,vec2(.46+k*.13+s*.05,.34+k*.27-s*.03),s));}return a;}
 float sandH(vec2 p){return fb(p*3.)*.5+.25*sin(p.y*17.+fb(p*2.5)*7.)*.35-feet(p)*1.5;}
 void main(){vec4 a=iv*vec4(v,1.,1.);vec3 d=normalize(a.xyz/a.w-eye);vec3 c;gl_FragDepth=.99999;if(d.y>-.0004){c=sky(d);}else{float k=(h-eye.y)/d.y;if(k<0.){c=vec3(.02,.12,.14);}else{vec3 p=eye+d*k;vec4 q=vp*vec4(p,1.);gl_FragDepth=clamp(q.z/q.w*.5+.5,0.,.99999);
   if(beach<.5)c=sea(p,d,k);else{float edge=-1.15+.28*sin(t*.55)+.10*sin(p.x*1.7+t*.3)+.06*sin(p.x*4.3-t*.5);float s=p.z-edge;
    if(s<0.){c=sea(p,d,k);c=mix(c,vec3(.55,.47,.36),exp(s*2.2)*.55);float fo=smoothstep(.35,.75,N(p.xz*vec2(9.,16.)+t*.4)+.55*exp(s*7.));fo*=exp(s*3.2);float l2=exp(-abs(s+.95+.12*sin(p.x*2.+t))*9.)*N(p.xz*vec2(5.,14.)-t*.5);c=mix(c,vec3(1.05,.93,.84),clamp(fo+l2*.9,0.,.95));}
    else{float e=.012;vec2 g=vec2(sandH(p.xz+vec2(e,0))-sandH(p.xz-vec2(e,0)),sandH(p.xz+vec2(0,e))-sandH(p.xz-vec2(0,e)))/e*.011;vec3 n=normalize(vec3(-g.x,1.,-g.y));float l=max(dot(n,normalize(vec3(.25,.5,-.85))),0.);float wet=exp(-max(s-.12,0.)*3.4);c=vec3(.72,.55,.38)*(.30+l*1.25)*(.90+.2*H(floor(p.xz*260.)));c*=1.-.35*feet(p.xz);
     c=mix(c,c*vec3(.42,.42,.46),wet*.85);float f=.03+.97*pow(1.-max(-d.y,0.),4.);c=mix(c,sky(reflect(d,vec3(0.,1.,0.))),wet*f*.8);
     float b=length((p.xz-vec2(.02,.05))/vec2(.46,.30));c*=1.-.5*(1.-smoothstep(.55,1.15,b));}}}}
  gl_FragColor=vec4(tone(c*mix(.42,.66,rise)),1.);}`}));world.frustumCulled=false;world.renderOrder=-9;sE.add(world);
function makeEnd(){gG=bottleOf(1);gG.scale.setScalar(K26);gG.visible=false;scene.add(gG);gG.updateMatrixWorld(true);
 shell=new THREE.Group();const q=bottleOf(1);q.position.y=-.07*2.23;q.scale.setScalar(2.23);shell.add(q);shell.rotation.set(.12,.35,1.42,'YXZ');shell.position.set(0,.225,0);sE.add(shell);
 const c=shell.cork=new THREE.Mesh(new THREE.CylinderGeometry(.034,.030,.12,28),new THREE.MeshStandardMaterial({map:TX.cork.map,roughness:.95}));c.position.set(-.22,.034,.46);c.rotation.set(1.52,0,.9);sE.add(c);sE.add(new THREE.HemisphereLight('#bcd0dd','#a07850',1.6));const l=new THREE.DirectionalLight('#ffb27a',2.4);l.position.set(1,1.4,-3);sE.add(l)}
function ending(dt){const E=S.end;E.t+=dt;S.tr=S.tp=0;if(E.t<1.2)return;
 if(E.u<STOP){const v=mix(.10,.62,ease(clamp(E.u/1.6,0,1)))*mix(1,.07,ease(clamp((E.u-STOP+.55)/.55,0,1)));E.u=Math.min(STOP,E.u+v*dt);const n=Math.floor(E.u+.4);if(n>E.n){E.n=n;if(n<=LOOPS){hit(300+n*70,.12,.4,'sine',2);puff(700+n*160,.3,.35)}if(n===LOOPS)chord()}}
 else if(!E.beach){E.hold+=dt;if(E.hold>2.4){E.beach=-1;tween(1.1,k=>S.flash=ease(k)).then(()=>{E.beach=1;E.t=2;tween(1.4,k=>S.flash=1-ease(k));later(finish,2600)})}}
 E.ex=E.beach>0?1.85:mix(expo,1.85,ease(clamp((E.u-LOOPS)/.5,0,1)));if(seaG&&AC)seaG.gain.setTargetAtTime(E.u>LOOPS-.3?.3:.09,AC.currentTime,1)}
function chord(){[196,293.7,392,493.9,587.3].forEach((f,i)=>{if(!AC)return;const t=AC.currentTime+.3+i*.35,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+1.6);g.gain.linearRampToValueAtTime(0,t+11);o.connect(g).connect(out);o.start(t);o.stop(t+11.2)})}
function drawEnd(){const E=S.end,a=w/h,wu=world.material.uniforms;cE.aspect=a;
 const sea=()=>{cE.updateMatrixWorld(true);wu.vp.value.multiplyMatrices(cE.projectionMatrix,cE.matrixWorldInverse);wu.iv.value.copy(wu.vp.value).invert();wu.eye.value.copy(cE.position);R.render(sE,cE)};
 if(E.beach>0){const z=2.35/Math.min(1,a*1.9)*.62+.9,k=ease(clamp((E.t-2)/9,0,1));cE.fov=50;cE.near=.05;cE.far=60;cE.position.set(.12,mix(.95,.8,k),z*mix(1.12,1,k));cE.updateProjectionMatrix();cE.lookAt(.06,.02,-.55);wu.beach.value=1;DAY.value=1;wu.h.value=0;wu.rise.value=1;shell.visible=shell.cork.visible=true;sea();return}
 const n=Math.min(LOOPS,Math.floor(E.u)),e=E.u-n,out=n>=LOOPS;let P0=V();for(let i=0;i<14;i++)P0.applyMatrix4(mB);const d=DMAX*K26**(out?e:e-1);
 const o=out?ease(clamp(e/.5,0,1)):0,dir=V(-.62,.36,-.74).normalize().lerp(V(-.62,.16,-.80).normalize(),o).normalize();cE.fov=mix(a<1?66:52,a<1?58:42,o);cE.near=d*.015;cE.far=d*60+20;cE.position.copy(P0).addScaledVector(dir,d);cE.up.set(0,1,0);const at=P0.clone();at.y+=d*mix(a<1?-.10:0,-.03,o);cE.lookAt(at);cE.updateProjectionMatrix();cE.updateMatrixWorld(true);
 if(out){wu.beach.value=0;wu.h.value=.45+Math.sin(T*1.1)*.05;wu.rise.value=ease(clamp(e/.45,0,1));DAY.value=wu.rise.value;shell.visible=shell.cork.visible=false;gG.visible=true;sea();R.clearDepth()}
 R.render(scene,cE);gG.visible=false}

/* ---------- which bottle this was: one number, counted across everyone who has got out ---------- */
const TGX=window.TG,rec=TGX?TGX.game('bottle',{title:'瓶の中の、この部屋',order:'low',auto:false,rank:s=>Math.max(1,Math.round(s)),unrank:s=>s,format:s=>`${Math.floor(s/60)}分${Math.floor(s%60)}秒`}):null;
const LIVE=location.hostname==='tgarashigames.com',COL='mg_bottleout',num=v=>v.toLocaleString('ja-JP');let before=null,mine=null;
async function lastOut(){const q=await TGX.backend.top(COL,1,false);return q.length?q[0].score:0}
const carve=v=>{number=v};let number=0;
if(LIVE&&TGX)lastOut().then(v=>{before=v;carve(v)}).catch(()=>{});
async function finish(){if(S.done)return;S.done=true;rec?.finish(S.secs);const s=S;if(LIVE&&TGX){try{const wait=new Promise((_,n)=>setTimeout(n,4000));mine=await Promise.race([(async()=>{const v=await lastOut()+1;await TGX.backend.add(COL,'脱出',v,false);return v})(),wait])}catch(e){mine=null}}if(s!==S)return;
 $('eh').textContent=mine?`${num(mine)}本目の瓶から、出ました`:'瓶から、出ました';$('et').textContent=`${Math.floor(S.secs/60)}分${Math.floor(S.secs%60)}秒`;$('ec').hidden=!mine;$('share').hidden=!rec;$('end').hidden=false}
$('share').onclick=()=>{let c=null;try{render();c=document.createElement('canvas');c.width=1200;c.height=675;const g=c.getContext('2d'),k=Math.max(1200/cv.width,675/cv.height),dh=cv.height*k;g.drawImage(cv,(1200-cv.width*k)/2,Math.min(0,Math.max(675-dh,-dh*.42)),cv.width*k,dh);const q=g.createLinearGradient(0,330,0,675);q.addColorStop(0,'rgba(10,8,12,0)');q.addColorStop(1,'rgba(10,8,12,.8)');g.fillStyle=q;g.fillRect(0,0,1200,675);g.fillStyle='#fff6e6';g.textAlign='center';g.font='700 62px "Shippori Mincho",serif';g.fillText($('eh').textContent,600,560);g.font='500 30px "Shippori Mincho",serif';g.fillText('瓶の中の、この部屋｜とうがらしGAMES',600,622)}catch(e){c=null}
 rec?.share(mine?`あなたは、${num(mine)}本目の瓶から出ました。`:'瓶の中から、出ました。',c&&{image:c})};

/* ---------- leaving and coming back ---------- */
const SAVE='bottle-room7';let saveT=0;function forget(){try{localStorage.removeItem(SAVE);localStorage.removeItem('bottle-room');localStorage.removeItem('bottle-room2');localStorage.removeItem('bottle-room3');localStorage.removeItem('bottle-room4');localStorage.removeItem('bottle-room5');localStorage.removeItem('bottle-room6')}catch(e){}}
const calmNow=()=>!busy&&(S.lit===1||!S.lit&&S.lamp1)&&!S.fin&&!corkBusy&&!picking&&!pouring&&S.jug!=='done'&&(S.ins===0||S.ins===2&&S.door===1&&!S.glow)&&(!S.key||S.key.lie>=1);
function keep(dt){if((saveT+=dt)<1.5)return;saveT=0;if(playing&&calmNow())try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
let old=null;try{old=JSON.parse(localStorage.getItem(SAVE)||'null')}catch(e){}if(!(old&&old.trunk&&old.seen))old=null;

/* ---------- loop ---------- */
let lastT=0,acc=0,n=0;
function frame(t){if(!manual)requestAnimationFrame(frame);const dt=Math.min(.05,(t-lastT)/1000||.016);const raw=t-lastT;lastT=t;if(document.hidden)return;let d=dt;while(d>1e-4){const s=Math.min(d,1/60);d-=s;update(s,d<=1e-4)}keep(dt);
 /* draw only when something has moved; the candle alone is worth twelve pictures a second */
 const moving=S.end||anims.length||walkTo||S.flow>.01||S.level>.01||sky>0&&sky<.998||RH.k>0&&RH.k<1||RH.ok>0||fk>0&&fk<1||hk>0&&hk<1||S.shake>.02,k=[S.roll,S.pitch,S.vw,S.x,S.z,S.yaw,S.look,S.lampR,S.lampP,S.trunk.z,S.shelf.x,S.chair.x,RH.x*5,RH.y*5,RH.tip,corkP,adapt,gait,w,innerWidth,innerHeight,ratio].map(v=>Math.round(v*900)).join()+(S.key?.y??'')+(S.key?.z??'');
 since+=raw;if(!moving&&k===last_&&since<83)return;const full=since<40;last_=k;since=0;render();
 if(raw<200&&full){acc+=raw;if(++n===40){const a=acc/n;acc=n=0;if(a>21&&a<29||a>38){ratio=Math.max(Math.min(DPR,fit(4e5)),ratio*.85)}}}}
let since=0,last_='';
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
const begin=()=>{audio();playing=true;rec?.start();$('title').classList.add('off');$('bar').classList.add('on');$('pad').classList.add('on');};
$('start').onclick=()=>{if(old){S=Object.assign(fresh(),old,{tr:0,tp:0,flash:0,shake:0});corkP=S.cork}begin()};$('fresh').onclick=()=>{old=null;forget();begin()};
async function boot(){HD=await track(unpack());for(const m of HD.mesh)if(m.g==='key'){m.m='gold';m.geo=keyShape(22);m.lod=keyShape(8)}else if(m.g==='jug')m.m='gold';makeSkeleton();measure();shadowCams();
 {const c=[];for(const k of['lamp','candle'])c.push(HD.sh[k].map(v=>V(...v)));U.shL.value=c[0];U.shC.value=c[1]}
 A=room(0);B=room(1);C2=room(2);bA=bottleOf(0);bB=bottleOf(1);const inv={value:new THREE.Matrix4()};
 const part=(g,o={})=>{const q=new THREE.Group();for(const m of HD.mesh)if(m.g===g){const x=new THREE.Mesh(m.geo,solid(m.m,inv,null,{two:true,...o}));x.frustumCulled=false;q.add(x)}return q};
 iKey=part('key');iJug=part('jug');cork=new THREE.Mesh(new THREE.CylinderGeometry(.0150,.0136,.052,28).translate(0,.026,0),solid('cork',inv,null));{const c=cork.geometry;c.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(c.attributes.position.count*3).fill(255),3,true));const u=c.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*.25,u.getY(i)*.14)}cork.renderOrder=2;
 stream=new THREE.Mesh(new THREE.CylinderGeometry(.0034,.0052,1,14,1,true).translate(0,-.5,0),fallMat());twine=new THREE.Group();{const rope=solid('rope',inv,null);twine.add(new THREE.Mesh(new THREE.BufferGeometry(),rope),new THREE.Mesh(dress(new THREE.TorusGeometry(.0172,.0011,6,28),[.75,.62,.42]).rotateX(Math.PI/2).translate(0,.1335,0),rope),new THREE.Mesh(dress(new THREE.TorusGeometry(.0170,.0010,6,28),[.66,.54,.36]).rotateX(Math.PI/2+.1).translate(0,.1352,0),rope))}
 items.add(cork,twine,iKey,iJug,stream);
 big=new THREE.Group();bigI=new THREE.Group();big.add(bigI);big.visible=false;held_=[cork,iKey,iJug,stream];for(const o of held_)bigI.add(o.isGroup?o.clone():new THREE.Mesh(o.geometry,o.material));bigI.traverse(o=>o.frustumCulled=false);
 for(const m of HD.mesh)if(m.g==='me'){const o=new THREE.SkinnedMesh(m.geo,solid(m.m,inv,null,{giant:1}));o.bindMode='detached';o.bind(sk.skel,new THREE.Matrix4());o.frustumCulled=false;big.add(o)}
 scene.add(A.g,B.g,C2.g,bA,bB,items,big);makeEnd();
 await Promise.all(need);ready=true;$('start').disabled=false;$('start').textContent=old?'つづきから':'はじめる';$('fresh').hidden=!old;layout();
 window.__g={aim,look,setCork:v=>corkP=v,corkAt,RH,off,neck0,having,get sky(){return sky},get busy(){return corkBusy||picking},get focus(){return focus},get walk(){return walkTo},route,get T(){return T},get S(){return S},set S(v){S=v},update,render,scr,scrA,cA,cD,cE,get rD(){return rD},get rA(){return rA},A,B,C2,R,V,step,U,THINGS,tap,hit:(x,y)=>meant(x,y)?.n,wq,finale,HD,body,sk,scene,set expo(v){expo=v},get P(){return{mB,btl,eyeP}}};
 if(manual){update(.016);render()}else requestAnimationFrame(frame)}
const fail=e=>{console.error(e);$('start').disabled=false;$('start').textContent='もう一度読み込む';$('start').onclick=()=>location.reload()};
let lost=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;location.reload()});
boot().catch(fail);
