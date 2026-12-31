/* ---------- the way out: out of the bottle, onto a hand; and whoever holds out that hand is standing on one too ----------
   X takes you to the small one on your palm. The view goes back along the one spiral that X itself describes, so the
   picture at the end of a turn is the picture at its beginning. Nobody does anything: all of them stand there, at the same time. */
const LOOP=6.6;let gG,spin=null;const X=new THREE.Matrix4(),cL=new THREE.PerspectiveCamera(20,1,.1,200);
function startLoop(){S.end={t:0,p:0,u:0,n:0,k:-1};spin=null}
/* it sets off gently and never quite stops again; a little slower where the palm is near */
function ending(dt){const E=S.end;E.t+=dt;S.tr=S.tp=0;E.p+=dt/LOOP*sstep(0,1.6,E.t);E.n=Math.floor(E.p);const k=E.p-E.n;E.u=k-.105*Math.sin(k*6.28318);if(E.k!==E.n&&k>.10){E.k=E.n;note(E.n)}
 if(!E.done&&E.p>2.02){E.done=1;finish()}}
/* each turn a chord, always rising, always the same */
function note(){if(!AC)return;[196,293.7,392,493.9,587.3].forEach((f,i)=>{const t=AC.currentTime+i*.32,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+1);g.gain.linearRampToValueAtTime(0,t+4.6);o.connect(g).connect(out);o.start(t);o.stop(t+4.8)})}
let tiny;
const facing=d=>new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(d,V(),V(0,1,0)));
function drawLoop(cut){const E=S.end;
 if(!spin){pt2m(true);const x=X.clone(),xi=x.clone().invert(),p=V();for(let i=0;i<16;i++)p.applyMatrix4(x);const o=V(),r=new THREE.Quaternion(),s=V();x.decompose(o,r,s);r.normalize();const bq=new THREE.Quaternion().setFromRotationMatrix(btl),d0=cD.position.clone().applyMatrix4(mB).sub(p),D=d0.length()*K26,q0_=bq.multiply(cD.quaternion);
  /* one turn: 26 times as far away, and half round, since the small one looks back at you */spin={x,xi,p,D,a:Math.atan2(d0.x,d0.z),da:0,e:Math.asin(d0.y/d0.length()),r:facing(d0).invert().multiply(q0_)};const d1=d0.clone().applyQuaternion(r.invert());let a=Math.atan2(d1.x,d1.z)-spin.a;a-=Math.round(a/6.28318)*6.28318;if(Math.abs(a)>.3&&a>0!==SIDE>0)a+=SIDE*6.28318;spin.da=a}
 const u=E.u,s=K26**(u-1),a=spin.a+spin.da*(u),e=spin.e+RISE*Math.sin(u*Math.PI)**2,D=spin.D*s,d=V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
 cL.aspect=cD.aspect;cL.fov=cD.fov;cL.near=D*.30;cL.far=60+140*s;cL.updateProjectionMatrix();cL.position.copy(d).multiplyScalar(D).add(spin.p);cL.quaternion.copy(facing(d)).multiply(spin.r);/* half way, look toward the one who stands there */cL.quaternion.premultiply(q0.setFromAxisAngle(V(0,1,0),-.21*Math.sin(u*Math.PI)**2));cL.updateMatrixWorld(true);
 /* three sizes at once: the small one, you, and the one whose hand you stand on, each with a bottle and the cabin full of water in it */
 const far=u>.25,m=new THREE.Matrix4();self.dist.value=D;tiny.dist.value=D*K26;big.dist.value=D*SC;B.dist.value=D*K26;A.dist.value=D;C2.dist.value=D*K26*K26;
 place(B,mB);place(A,m.copy(spin.xi).multiply(mB));place(C2,m.copy(spin.x).multiply(mB));coarse(A,false);coarse(B,u>.5);coarse(C2,true);for(const q of[A,B,C2])cutWalls(q,cut);
 putMe(true,B);C2.o.me.visible=A.o.me.visible=false;put_(self,m.identity());self.inv.value.identity();outer(spin.x);
 self.visible=bA.visible=items.visible=B.g.visible=true;C2.g.visible=!far;A.g.visible=big.visible=gG.visible=far;items.drops.visible=false;port(rD);R.setScissor(rD[0],h-rD[1]-rD[3],rD[2],rD[3]);R.setScissorTest(true);R.render(scene,cL);R.setScissorTest(false);
 self.visible=big.visible=gG.visible=C2.g.visible=false;A.g.visible=A.o.me.visible=C2.o.me.visible=true;homeB();A.dist.value=B.dist.value=tiny.dist.value=0;place(A,m.identity())}
const RISE=.12,LIFT=V(.0042,.0040,.0044),put_=(o,m)=>{o.matrixAutoUpdate=false;o.matrix.copy(m);o.updateMatrixWorld(true)};let self;
const SIDE=-1;

/* ---------- which bottle this was: one number, counted across everyone who has got out ---------- */
const TGX=window.TG,rec=TGX?TGX.game('bottle',{title:$L`瓶の中の、この部屋`,order:'low',rank:s=>Math.max(1,Math.round(s)),unrank:s=>s,format:s=>$L`${Math.floor(s/60)}分${Math.floor(s%60)}秒`}):null;
const LIVE=location.hostname==='tgarashigames.com',COL='mg_bottleout',num=v=>v.toLocaleString('ja-JP');let before=null,mine=null;
async function lastOut(){const q=await TGX.backend.top(COL,1,false);return q.length?q[0].score:0}
const carve=v=>{number=v};let number=0;
if(LIVE&&TGX)lastOut().then(v=>{before=v;carve(v)}).catch(()=>{});
let escB=null;
async function finish(){if(S.done)return;S.done=true;rec?.finish(S.secs);const s=S;
 /* 番号は lib/tg-escape.js が受け持つ（本番だけ数える。同じ端末の2回目は同じ番号）。数え方は今までどおり mg_bottleout */
 const no=()=>Promise.reject(new Error('no backend'));
 const esc=window.TGEscape?TGEscape.start('bottle',{bump:TGX?async()=>{const v=await lastOut()+1;await TGX.backend.add(COL,'脱出',v,false);return v}:no,peek:TGX?async()=>await lastOut()+1:no}):null;
 const put=()=>{if(s!==S)return;mine=esc&&esc.state==='ok'&&!esc.preview?esc.n:null;$('eh').textContent=mine?$L`${num(mine)}本目の瓶から、出ました`:$L`瓶から、出ました`;$('ec').hidden=!mine};
 escB=esc;put();esc&&esc.on(put);
 $('et').textContent=$L`${Math.floor(S.secs/60)}分${Math.floor(S.secs%60)}秒`;$('share').hidden=!rec;$('rank').hidden=!(rec&&TGX.ui);$('end').hidden=false;
 if(esc){$('escImg').hidden=false;TGEscape.paint($('escImg'),esc,{secs:S.secs})}}
$('rank').onclick=()=>{if(rec&&TGX.ui)TGX.ui.ranking(rec)};
$('share').onclick=()=>{let c=null;try{/* the picture to keep: one of them on the palm, wherever the view is now */const E=S.end,was=E?.u;if(E)E.u=0;render();if(E)E.u=was;c=document.createElement('canvas');c.width=1200;c.height=675;const g=c.getContext('2d'),k=Math.max(1200/cv.width,675/cv.height),dh=cv.height*k,top=w/h<1?-(rD[3]/h*dh-675)*.38:(675-dh)/2;g.drawImage(cv,(1200-cv.width*k)/2,Math.min(0,Math.max(675-dh,top)),cv.width*k,dh);const q=g.createLinearGradient(0,330,0,675);q.addColorStop(0,'rgba(10,8,12,0)');q.addColorStop(1,'rgba(10,8,12,.8)');g.fillStyle=q;g.fillRect(0,0,1200,675);g.fillStyle='#fff6e6';g.textAlign='center';g.font='700 62px "Shippori Mincho",serif';g.fillText($('eh').textContent,600,560);g.font='500 30px "Shippori Mincho",serif';g.fillText($L`瓶の中の、この部屋｜とうがらしGAMES`,600,622)}catch(e){c=null}
 {const ei=$('escImg');if(escB&&escB.state!=='wait'&&ei&&!ei.hidden)c=ei}
 rec?.share(mine?$L`あなたは、${num(mine)}本目の瓶から出ました。`:$L`瓶の中から、出ました。`,c&&{image:c})};

/* ---------- leaving and coming back ---------- */
const SAVE='bottle-room7';let saveT=0;function forget(){try{localStorage.removeItem(SAVE);localStorage.removeItem('bottle-room');localStorage.removeItem('bottle-room2');localStorage.removeItem('bottle-room3');localStorage.removeItem('bottle-room4');localStorage.removeItem('bottle-room5');localStorage.removeItem('bottle-room6')}catch(e){}}
const calmNow=()=>!busy&&(S.lit===1||!S.lit&&S.lamp1)&&!S.fin&&!corkBusy&&!picking&&!pouring&&dip<.01&&S.jug!=='done'&&(S.ins===0||S.ins===2&&S.door===1&&!S.glow)&&(!S.key||S.key.lie>=1);
function keep(dt){if((saveT+=dt)<1.5)return;saveT=0;if(playing&&calmNow())try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
let old=null;try{old=JSON.parse(localStorage.getItem(SAVE)||'null')}catch(e){}if(!(old&&old.trunk&&old.seen))old=null;

/* ---------- loop ---------- */
let lastT=0,acc=0,n=0;
function frame(t){if(!manual)requestAnimationFrame(frame);const dt=Math.min(.05,(t-lastT)/1000||.016);const raw=t-lastT;lastT=t;if(document.hidden)return;let d=dt;while(d>1e-4){const s=Math.min(d,1/60);d-=s;update(s,d<=1e-4)}keep(dt);
 /* draw only when something has moved; the candle alone is worth twelve pictures a second */
 const moving=S.end||anims.length||walkTo||S.flow>.01||S.level>.01||RH.k>0&&RH.k<1||dip>0&&dip<1||RH.ok>0||fk>0&&fk<1||hk>0&&hk<1||S.shake>.02,k=[S.roll,S.pitch,S.vw,S.x,S.z,S.yaw,S.look,S.lampR,S.lampP,S.trunk.z,S.shelf.x,S.chair.x,RH.x*5,RH.y*5,RH.tip,corkP,adapt,gait,w,innerWidth,innerHeight,ratio].map(v=>Math.round(v*900)).join()+(S.key?.y??'')+(S.key?.z??'');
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
 makeDrops();makeLimp();items.drops=wet.points(1);items.add(cork,twine,iKey,iJug,stream,items.drops);
 /* the same body three times more: 26 times as large, 26 times as small, and as it is. Outside the cabin its lamp does not reach them; a little light of their own instead */const copyMe=(sk_,w_)=>{const g=new THREE.Group(),v={value:new THREE.Matrix4()},ds={value:0};for(const m of HD.mesh)if(m.g==='me'){const o=new THREE.SkinnedMesh(m.geo,solid(m.m,v,null,{dist:ds,w:w_,real:0,emi:LIFT}));o.bindMode='detached';o.bind(sk_,new THREE.Matrix4());o.frustumCulled=false;g.add(o)}g.visible=false;g.inv=v;g.dist=ds;return g};big=copyMe(sk.skel,waterOf());big.drops=wet.points(K26);big.add(big.drops);{const w_=waterOf();tiny=copyMe(limpSk,w_);tiny.w=w_}self=copyMe(sk.skel,waterOf());gG=bottleOf(1);gG.visible=false;scene.add(tiny,self,gG);
 scene.add(A.g,B.g,C2.g,bA,bB,items,big);
 await Promise.all(need);ready=true;$('start').disabled=false;$('start').textContent=old?$L`つづきから`:$L`はじめる`;$('fresh').hidden=!old;layout();
 window.__g={aim,look,setCork:v=>corkP=v,corkAt,RH,off,neck0,having,get busy(){return corkBusy||picking},get focus(){return focus},get walk(){return walkTo},route,get T(){return T},get S(){return S},set S(v){S=v},update,render,scr,scrA,cA,cD,cL,get rD(){return rD},get rA(){return rA},A,B,C2,R,V,step,U,THINGS,tap,hit:(x,y)=>meant(x,y)?.n,wq,finale,Wz,HD,body,sk,scene,set expo(v){expo=v},get P(){return{mB,btl,eyeP}}};
 if(manual){update(.016);render()}else requestAnimationFrame(frame)}
const fail=e=>{console.error(e);$('start').disabled=false;$('start').textContent=$L`もう一度読み込む`;$('start').onclick=()=>location.reload()};
let lost=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;location.reload()});
boot().catch(fail);
