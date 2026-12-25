
/* ---------- the way out: out of the bottle, onto a hand; and the hand is yours, and you are in a bottle ----------
   mB takes the cabin to the copy in the bottle. The view goes back along the one spiral that mB itself describes,
   so the picture at the end of a turn is the picture at its beginning, and it can go on for ever.
   Nobody moves while it does: every you holds the same bottle and the same open hand. Only the smallest one slides out. */
const LOOP=7.2,TURNS=2;let gG,spin=null;const X=new THREE.Matrix4(),cL=new THREE.PerspectiveCamera(20,1,.1,200);
function startLoop(){S.end={t:0,u:0,e:0,n:0};spin=null;slip()}
const slip=()=>{puff(900,.5,.5);hit(330,.5,.3,'sine',.55);later(()=>{sfx.drip(1);puff(260,.25,.6);hit(150,.22,.6)},1250)};
function ending(dt){const E=S.end;E.t+=dt;S.tr=S.tp=0;const n=Math.floor(E.t/LOOP),t=E.t-n*LOOP;if(n>E.n){E.n=n;slip()}if(E.k!==n&&t>2.5){E.k=n;note(n)}
 E.e=clamp((t-.15)/1.35,0,1);E.u=ease(clamp((t-2.3)/(LOOP-2.3),0,1));if(!E.done&&E.t>TURNS*LOOP+1.9){E.done=1;finish()}}
/* each turn a chord, always rising, always the same */
function note(){if(!AC)return;[196,293.7,392,493.9,587.3].forEach((f,i)=>{const t=AC.currentTime+i*.32,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+1);g.gain.linearRampToValueAtTime(0,t+4.6);o.connect(g).connect(out);o.start(t);o.stop(t+4.8)})}
/* where the smallest one is: in the bottle (0), through its neck, on your palm (1) */
function putOut(e){const F=body.position,q0_=new THREE.Quaternion().setFromRotationMatrix(btl),half=.85,p0=V(F.x,F.y+half,F.z).applyMatrix4(mB),p1=wq(0,.195,0),p2=RH.at.clone().addScaledVector(V(0,1,0),half*SC-.002),q2_=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.PI),p=V(),q=new THREE.Quaternion();
 if(e<.5){const k=(e/.5)**1.7;p.lerpVectors(p0,p1,k);q.copy(q0_)}else{const k=(e-.5)/.5;p.lerpVectors(p1,p2,k);p.y=mix(p1.y,p2.y,k*k);q.copy(q0_).slerp(q2_,ease(k))}
 X.compose(p,q,V(SC,SC,SC)).multiply(m4.makeTranslation(-F.x,-F.y-half,-F.z));const put=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.matrixWorld.copy(m);for(const c of o.children){c.matrixWorld.copy(m)}};
 put(tiny,X);put(bB,mid4.copy(X).multiply(btl));bB.glass.forEach(m=>m.material.uniforms.inv.value.copy(X).invert());tiny.inv.value.copy(X).invert();B.o.me.visible=false;tiny.visible=true}
let tiny;
const facing=d=>new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(d,V(),V(0,1,0)));
function drawLoop(cut){const E=S.end;/* one turn: 26 times as far away, half round you, and rolled by as much as the bottle is tipped. both ends show the same picture */
 if(!spin){const p=V();for(let i=0;i<16;i++)p.applyMatrix4(mB);const r=new THREE.Quaternion().setFromRotationMatrix(btl),d1=cD.position.clone().sub(p),D=d1.length(),d0=d1.clone().applyQuaternion(r),q0_=r.clone().multiply(cD.quaternion),az=d=>Math.atan2(d.x,d.z),el=d=>Math.asin(d.y/D);let a0=az(d0),a1=az(d1);const m=a1-a0;a1=a0+(m-Math.round(m/6.2832)*6.2832);if(Math.abs(a1-a0)>2.2&&a1>a0!==SIDE>0)a1+=SIDE*6.2832;
  spin={p,D,a0,a1,e0:el(d0),e1:el(d1),r0:facing(d0).invert().multiply(q0_),r1:facing(d1).invert().multiply(cD.quaternion)}}
 const u=E.u,s=K26**(u-1),k=1-(1-u)**1.7,a=mix(spin.a0,spin.a1,k),e=mix(spin.e0,spin.e1,u)+.12*Math.sin(u*Math.PI),D=spin.D*s,d=V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
 cL.aspect=cD.aspect;cL.fov=cD.fov;cL.near=D*.30;cL.far=60+140*s;cL.updateProjectionMatrix();cL.position.copy(d).multiplyScalar(D).add(spin.p);cL.quaternion.copy(facing(d)).multiply(spin.r0.clone().slerp(spin.r1,u));cL.updateMatrixWorld(true);
 A.dist.value=D;B.dist.value=big.dist.value=0;B.dist.value=D*K26;big.dist.value=D*SC;coarse(A,false);coarse(B,u>.5);cutWalls(A,cut);cutWalls(B,cut);C2.g.visible=false;fpHead(false);A.o.me.visible=bA.visible=items.visible=B.g.visible=true;putOut(E.e);big.visible=gG.visible=u>.3;port(rD);R.setScissor(rD[0],h-rD[1]-rD[3],rD[2],rD[3]);R.setScissorTest(true);R.render(scene,cL);R.setScissorTest(false);big.visible=gG.visible=tiny.visible=false;A.dist.value=B.dist.value=0}
const SIDE=-1;

/* ---------- which bottle this was: one number, counted across everyone who has got out ---------- */
const TGX=window.TG,rec=TGX?TGX.game('bottle',{title:'瓶の中の、この部屋',order:'low',auto:false,rank:s=>Math.max(1,Math.round(s)),unrank:s=>s,format:s=>`${Math.floor(s/60)}分${Math.floor(s%60)}秒`}):null;
const LIVE=location.hostname==='tgarashigames.com',COL='mg_bottleout',num=v=>v.toLocaleString('ja-JP');let before=null,mine=null;
async function lastOut(){const q=await TGX.backend.top(COL,1,false);return q.length?q[0].score:0}
const carve=v=>{number=v};let number=0;
if(LIVE&&TGX)lastOut().then(v=>{before=v;carve(v)}).catch(()=>{});
async function finish(){if(S.done)return;S.done=true;rec?.finish(S.secs);const s=S;if(LIVE&&TGX){try{const wait=new Promise((_,n)=>setTimeout(n,4000));mine=await Promise.race([(async()=>{const v=await lastOut()+1;await TGX.backend.add(COL,'脱出',v,false);return v})(),wait])}catch(e){mine=null}}if(s!==S)return;
 $('eh').textContent=mine?`${num(mine)}本目の瓶から、出ました`:'瓶から、出ました';$('et').textContent=`${Math.floor(S.secs/60)}分${Math.floor(S.secs%60)}秒`;$('ec').hidden=!mine;$('share').hidden=!rec;$('end').hidden=false}
$('share').onclick=()=>{let c=null;try{const E=S.end,was=E&&[E.u,E.e];if(E){E.u=0;E.e=1}render();if(E)[E.u,E.e]=was;c=document.createElement('canvas');c.width=1200;c.height=675;const g=c.getContext('2d'),k=Math.max(1200/cv.width,675/cv.height),dh=cv.height*k,top=w/h<1?-(rD[3]/h*dh-675)*.38:(675-dh)/2;g.drawImage(cv,(1200-cv.width*k)/2,Math.min(0,Math.max(675-dh,top)),cv.width*k,dh);const q=g.createLinearGradient(0,330,0,675);q.addColorStop(0,'rgba(10,8,12,0)');q.addColorStop(1,'rgba(10,8,12,.8)');g.fillStyle=q;g.fillRect(0,0,1200,675);g.fillStyle='#fff6e6';g.textAlign='center';g.font='700 62px "Shippori Mincho",serif';g.fillText($('eh').textContent,600,560);g.font='500 30px "Shippori Mincho",serif';g.fillText('瓶の中の、この部屋｜とうがらしGAMES',600,622)}catch(e){c=null}
 rec?.share(mine?`あなたは、${num(mine)}本目の瓶から出ました。`:'瓶の中から、出ました。',c&&{image:c})};

/* ---------- leaving and coming back ---------- */
const SAVE='bottle-room7';let saveT=0;function forget(){try{localStorage.removeItem(SAVE);localStorage.removeItem('bottle-room');localStorage.removeItem('bottle-room2');localStorage.removeItem('bottle-room3');localStorage.removeItem('bottle-room4');localStorage.removeItem('bottle-room5');localStorage.removeItem('bottle-room6')}catch(e){}}
const calmNow=()=>!busy&&(S.lit===1||!S.lit&&S.lamp1)&&!S.fin&&!corkBusy&&!picking&&!pouring&&dip<.01&&S.pr<.3&&S.jug!=='done'&&(S.ins===0||S.ins===2&&S.door===1&&!S.glow)&&(!S.key||S.key.lie>=1);
function keep(dt){if((saveT+=dt)<1.5)return;saveT=0;if(playing&&calmNow())try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
let old=null;try{old=JSON.parse(localStorage.getItem(SAVE)||'null')}catch(e){}if(!(old&&old.trunk&&old.seen))old=null;

/* ---------- loop ---------- */
let lastT=0,acc=0,n=0;
function frame(t){if(!manual)requestAnimationFrame(frame);const dt=Math.min(.05,(t-lastT)/1000||.016);const raw=t-lastT;lastT=t;if(document.hidden)return;let d=dt;while(d>1e-4){const s=Math.min(d,1/60);d-=s;update(s,d<=1e-4)}keep(dt);
 /* draw only when something has moved; the candle alone is worth twelve pictures a second */
 const moving=S.end||anims.length||walkTo||S.flow>.01||S.level>.01||RH.k>0&&RH.k<1||S.pr!==0||dip>0&&dip<1||RH.ok>0||fk>0&&fk<1||hk>0&&hk<1||S.shake>.02,k=[S.roll,S.pitch,S.vw,S.x,S.z,S.yaw,S.look,S.lampR,S.lampP,S.trunk.z,S.shelf.x,S.chair.x,RH.x*5,RH.y*5,RH.tip,corkP,adapt,gait,w,innerWidth,innerHeight,ratio].map(v=>Math.round(v*900)).join()+(S.key?.y??'')+(S.key?.z??'');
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
 pourOut=new THREE.Mesh(new THREE.CylinderGeometry(.0045,.009,1,16,1,true).translate(0,-.5,0),fallMat());items.add(cork,twine,iKey,iJug,stream,pourOut);
 /* the same body twice more: 26 times as large, and 26 times as small */const copyMe=()=>{const g=new THREE.Group(),v={value:new THREE.Matrix4()},ds={value:0};for(const m of HD.mesh)if(m.g==='me'){const o=new THREE.SkinnedMesh(m.geo,solid(m.m,v,null,{dist:ds}));o.bindMode='detached';o.bind(sk.skel,new THREE.Matrix4());o.frustumCulled=false;g.add(o)}g.visible=false;g.inv=v;g.dist=ds;return g};big=copyMe();tiny=copyMe();big.pour=new THREE.Mesh(pourOut.geometry,pourOut.material);big.pour.matrixAutoUpdate=false;big.pour.frustumCulled=false;big.add(big.pour);gG=bottleOf(1);gG.visible=false;scene.add(tiny,gG);
 scene.add(A.g,B.g,C2.g,bA,bB,items,big);
 await Promise.all(need);ready=true;$('start').disabled=false;$('start').textContent=old?'つづきから':'はじめる';$('fresh').hidden=!old;layout();
 window.__g={aim,look,setCork:v=>corkP=v,corkAt,RH,off,neck0,having,get busy(){return corkBusy||picking},get focus(){return focus},get walk(){return walkTo},route,get T(){return T},get S(){return S},set S(v){S=v},update,render,scr,scrA,cA,cD,cL,get rD(){return rD},get rA(){return rA},A,B,C2,R,V,step,U,THINGS,tap,hit:(x,y)=>meant(x,y)?.n,wq,finale,HD,body,sk,scene,set expo(v){expo=v},get P(){return{mB,btl,eyeP}}};
 if(manual){update(.016);render()}else requestAnimationFrame(frame)}
const fail=e=>{console.error(e);$('start').disabled=false;$('start').textContent='もう一度読み込む';$('start').onclick=()=>location.reload()};
let lost=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;location.reload()});
boot().catch(fail);
