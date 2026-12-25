
/* ---------- things to work out: number locks, drawers, papers, signs ---------- */
const CODE={bed:[2,6,9]};
const INK='#2c2016',SYM={
 anchor(g){g.beginPath();g.arc(0,-34,8,0,7);g.moveTo(0,-26);g.lineTo(0,40);g.moveTo(-20,-14);g.lineTo(20,-14);g.moveTo(-34,14);g.quadraticCurveTo(-28,40,0,40);g.quadraticCurveTo(28,40,34,14);g.moveTo(-42,22);g.lineTo(-34,12);g.lineTo(-25,21);g.moveTo(42,22);g.lineTo(34,12);g.lineTo(25,21);g.stroke()},
 moon(g){g.beginPath();g.arc(0,0,36,.75,5.2);g.quadraticCurveTo(-14,-6,26,25);g.closePath();g.fill()},
 star(g){g.beginPath();for(let i=0;i<10;i++){const r=i%2?16:40,a=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill()},
 wave(g){for(const y of[-18,2,22]){g.beginPath();g.moveTo(-40,y);g.bezierCurveTo(-26,y-20,-14,y-20,0,y);g.bezierCurveTo(14,y+20,26,y+20,40,y);g.stroke()}},
 fish(g){g.beginPath();g.moveTo(-38,0);g.quadraticCurveTo(-8,-34,22,0);g.quadraticCurveTo(-8,34,-38,0);g.moveTo(20,0);g.lineTo(42,-20);g.lineTo(42,20);g.closePath();g.stroke();g.beginPath();g.arc(-20,-4,4,0,7);g.fill()},
 sun(g){g.beginPath();g.arc(0,0,17,0,7);g.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(Math.cos(a)*25,Math.sin(a)*25);g.lineTo(Math.cos(a)*40,Math.sin(a)*40);g.stroke()}}};
const sym=(g,n,x,y,s,c=INK)=>{g.save();g.translate(x,y);g.scale(s/90,s/90);g.strokeStyle=g.fillStyle=c;g.lineWidth=8;g.lineCap=g.lineJoin='round';SYM[n](g);g.restore()};
const old_=(g,w,h,c='#dcc9a0')=>{g.fillStyle=c;g.fillRect(0,0,w,h);let r=5;const q=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<260;i++){g.fillStyle=`rgba(${90+q()*60|0},${60+q()*40|0},30,${q()*.05})`;g.beginPath();g.arc(q()*w,q()*h,q()*w*.12,0,7);g.fill()}const e=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.72);e.addColorStop(0,'rgba(90,55,20,0)');e.addColorStop(1,'rgba(90,55,20,.45)');g.fillStyle=e;g.fillRect(0,0,w,h)};
const surface=(n,w,h,f,p=[1,0,.9])=>{P[n]=p;TX[n]={map:paint(w,h,f)}};
/* the giant table: sign and number */
surface('p_table',768,1024,(g,w,h)=>{old_(g,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;[['moon',2],['anchor',7],['fish',6],['wave',4],['star',9],['sun',5]].forEach(([n,d],i)=>{const y=120+i*140;sym(g,n,250,y,118);g.font='700 118px Georgia,serif';g.fillStyle=INK;g.fillText(d,530,y+4);g.strokeStyle='rgba(44,32,22,.4)';g.lineWidth=3;g.beginPath();g.moveTo(110,y+70);g.lineTo(w-110,y+70);g.stroke()});
 g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(50,40,w-100,h-80)});
surface('dial',1024,64,(g,w,h)=>{g.fillStyle='#b98f4c';g.fillRect(0,0,w,h);g.fillStyle='rgba(60,34,10,.55)';for(let i=0;i<10;i++)g.fillRect((i+.5)*w/10-3,0,6,h);g.fillStyle='#1c1006';g.font='700 74px Georgia,serif';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<=10;i++){g.save();g.translate(i*w/10,h/2);g.rotate(Math.PI/2);g.fillText(i%10,0,5);g.restore()}},[1,.35,.42]);
const plateTex=n=>{const k='em_'+n;if(!P[k])surface(k,128,128,(g)=>{g.fillStyle='#8a662f';g.fillRect(0,0,128,128);sym(g,n,64,64,92,'#1c1006')},[1,.5,.45]);return k};
/* written on your own forehead, where you cannot see it */
const markTex=(()=>{const c=document.createElement('canvas');c.width=384;c.height=128;const g=c.getContext('2d');['moon','fish','star'].forEach((n,i)=>sym(g,n,64+i*128,64,96,'#fff'));const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t})();
/* shapes made here carry a colour and a picture scale like the ones from the file */
const dress=(g,c=[1,1,1],s=0)=>{const n=g.attributes.position.count,a=new Uint8Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)a[i*3+k]=c[k]*255;g.setAttribute('color',new THREE.BufferAttribute(a,3,true));if(s){const p=g.attributes.position,m=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<n;i++){const x=Math.abs(m.getX(i)),y=Math.abs(m.getY(i)),z=Math.abs(m.getZ(i));if(z>=x&&z>=y)u.setXY(i,p.getY(i)/s+.3,p.getX(i)/s);else if(y>=x)u.setXY(i,p.getZ(i)/s+.6,p.getX(i)/s);else u.setXY(i,p.getZ(i)/s+.1,p.getY(i)/s)}}return g};
const bx=(w,h,d,x,y,z,c,s=1.1)=>{const g=dress(new THREE.BoxGeometry(w,h,d),c,s);return g.translate(x,y,z)},cy=(r,l,x,y,z,ax,c=[1,1,1],n=28)=>{const g=dress(new THREE.CylinderGeometry(r,r,l,n),c);if(ax==='x')g.rotateZ(Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);return g.translate(x,y,z)};
const MA=[.38,.20,.125],DK=[.40,.27,.20],dialGeo=dress(new THREE.CylinderGeometry(.024,.024,.021,40,1).rotateZ(Math.PI/2));
const merge=L=>{const g=new THREE.BufferGeometry();let n=0,k=0;for(const q of L){n+=q.attributes.position.count;k+=q.index.count}const o={position:new Float32Array(n*3),normal:new Float32Array(n*3),uv:new Float32Array(n*2),color:new Uint8Array(n*3)},ix=new Uint16Array(k);let v=0,i=0;for(const q of L){for(const a in o)o[a].set(q.attributes[a].array,v*q.attributes[a].itemSize);for(const j of q.index.array)ix[i++]=j+v;v+=q.attributes.position.count}for(const a in o)g.setAttribute(a,new THREE.BufferAttribute(o[a],a==='uv'?2:3,a==='color'));g.setIndex(new THREE.BufferAttribute(ix,1));g.computeBoundingSphere();return g};
const SHAPE={};{const lock=n=>{const w=.036*n+.03,L=[bx(w,.066,.018,0,0,.004,[1,1,1],.7),bx(.052,.05,.016,0,.054,.002,[1,1,1],.7)];for(const s of[-1,1]){L.push(cy(.006,.008,s*(w/2-.009),.022,.013,'z'),cy(.006,.008,s*(w/2-.009),-.022,.013,'z'))}for(let i=0;i<=n;i++)L.push(bx(.0125,.056,.026,(i-n/2)*.036,0,.017,[.9,.85,.8],.7));return merge(L)};
 const drawer=(w,h,d,knob)=>({wood:merge([bx(w,h,.03,0,0,0,MA),bx(w-.05,h-.05,.008,0,0,.017,[.68,.40,.27]),bx(.012,h-.03,d,-w/2+.02,0,-d/2,DK),bx(.012,h-.03,d,w/2-.02,0,-d/2,DK),bx(w-.03,.01,d,0,-h/2+.02,-d/2,DK),bx(w-.03,h-.03,.012,0,0,-d,DK)]),brass:merge(knob.map(x=>cy(.013,.026,x,0,.03,'z')))});
 Object.assign(SHAPE,{lock3:lock(3),desk:drawer(.37,.185,.36,[0]),bed:drawer(.655,.255,.42,[-.25,.25]),crate:merge([bx(.24,.20,.20,0,.10,0,[.62,.5,.38])]),pin:cy(.006,.008,0,0,0,'z')})}
const sheet=(w,h,c)=>dress(new THREE.PlaneGeometry(w,h,1,1),c);
/* a coat button: 15 mm across in the hand, 39 cm once it has been through the bottle */
const btnGeo=merge([cy(.0075,.0013,0,.0007,0,'y',[.30,.17,.10],36),dress(new THREE.TorusGeometry(.0066,.0009,8,36).rotateX(Math.PI/2),[.36,.21,.12]).translate(0,.0014,0),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>cy(.0010,.0002,a*.0018,.00143,b*.0018,'y',[.02,.012,.01],12))]);
const ANG=Math.PI/5;
function props(r,mat){const q=r.p={},add=(p,geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);if(typeof m==='string')o.userData.n='prop';p.add(o);return o},grp=(p,x,y,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
 q.dials={};const lock=(id,p,x,y,z,em)=>{const n=CODE[id].length,g=grp(p,x,y,z);add(g,SHAPE['lock'+n],'brass');add(g,sheet(.042,.042),plateTex(em),0,.055,.0106);q.dials[id]=CODE[id].map((_,i)=>add(g,dialGeo,'dial',(i-(n-1)/2)*.036,0,.012));q['lock_'+id]=g;return g};
 q.desk=grp(r.g,1.133,.640,-.10,-Math.PI/2);add(q.desk,SHAPE.desk.wood,'wood');add(q.desk,SHAPE.desk.brass,'brass');
 q.bed=grp(r.g,-.917,.255,-.725,Math.PI/2);add(q.bed,SHAPE.bed.wood,'wood');add(q.bed,SHAPE.bed.brass,'brass');lock('bed',q.bed,0,-.01,.022,'moon');
 q.crate=add(r.g,SHAPE.crate,'oak',.16,0,-2.02);q.tiny=add(r.g,sheet(.030,.040).rotateX(-Math.PI/2),'p_table',.16,.202,-2.0);q.tiny.rotation.y=.3;q.tglint=halo('#ffcf86',.16);q.tglint.position.set(.16,.21,-2.0);r.g.add(q.tglint);q.jglint=halo('#ffcf86',.2);r.g.add(q.jglint);
 q.btn=add(r.g,btnGeo,'wood');q.btn.scale.setScalar(K26);q.small=grp(r.g,-.62,.007,1.36,.5);{const k=grp(q.small,0,0,0);k.rotation.x=Math.PI/2;for(const m of HD.mesh)if(m.g==='key')add(k,m.geo,m.m)}
 q.paper=add(r.g,sheet(.70,.93).rotateX(-Math.PI/2),'p_table');q.paper.material.side=THREE.DoubleSide;
}
function poseProps(r){const q=r.p;for(const id in q.dials)q.dials[id].forEach((m,i)=>m.rotation.x=dialA[id][i]*ANG);
 q.bed.position.x=-.917+ease(S.dr.bed)*.34;
 q.tiny.visible=S.paper==='room';q.tglint.visible=S.paper==='room'&&S.door>.8;q.tglint.material.opacity=.3+.25*Math.sin(T*4);q.crate.visible=S.ins>0;
 {const b=q.btn,t=S.bt;b.visible=t>0;if(t){/* falls, bounces, rolls away on its edge and lies down */const s=t*3.6,f=Math.min(1,s/.84),r=clamp((s-.84)/1.5,0,1),l=clamp((s-2.34)/1.0,0,1),e=ease(r),hop=s>.84?Math.abs(Math.sin((s-.84)*7))*.32*Math.exp(-(s-.84)*3.2):0;const bx_=BTN[0]*e*e,bz_=2*e*(1-e)*1.2+e*e*BTN[1];b.position.set(bx_,Math.max(.0,mix(3.7,.195,f*f)+hop-(1-Math.cos(l*l*Math.PI/2))*.195),bz_);const a=Math.atan2(2.4*(1-e)-2.4*e+2*e*BTN[1],2*e*BTN[0]+1e-3);b.quaternion.setFromAxisAngle(V(0,1,0),-a).multiply(q0.setFromAxisAngle(V(1,0,0),Math.PI/2*(1-l*l))).multiply(q1.setFromAxisAngle(V(0,1,0),e*6))}q.small.visible=!S.found}
 const K=S.pp;q.paper.visible=!!K;if(K){q.paper.position.set(K.x,Math.max(K.y,.014),K.z);q.paper.rotation.set(K.a||0,K.r||0,K.b||0)}
 {const j=r.o.jug;if(S.dr.bed>0){const k=ease(S.dr.bed);j.position.set(-1.09+k*.34,.232,-.63);j.rotation.set(-Math.PI/2,0,0)}j.visible=S.jug==='room'&&S.dr.bed>0;q.jglint.visible=j.visible&&S.dr.bed>=1;q.jglint.position.set(-.72,.34,-.72);q.jglint.material.opacity=.3+.22*Math.sin(T*4)}}
const BTN=[1.10,1.35];
const dialA={};const dialsAt=()=>{for(const k in S.dl)dialA[k]=[...S.dl[k]]};
function propsTick(dt){for(const id in S.dl)S.dl[id].forEach((v,i)=>{let d=v-dialA[id][i];d-=Math.round(d/10)*10;dialA[id][i]+=d*(1-Math.exp(-dt*16))});
 const K=S.pp;if(K&&K.y>.012){K.t+=dt;K.v=Math.min(1.1,K.v+dt*1.6);K.y=Math.max(.012,K.y-K.v*dt);const e=clamp((K.y-.05)/.8,0,1);K.x=Math.sin(K.t*2.1)*.30*e+K.gx*(1-e);K.z=Math.cos(K.t*1.7)*.22*e+K.gz*(1-e);K.a=Math.sin(K.t*3.1)*.5*e;K.b=Math.cos(K.t*2.6)*.5*e;K.r=mix(.12,K.t*.8,e);if(K.y<=.012){puff(500,.25,.25);say('巨大な紙が、落ちてきた。字が読める。',4)}}
}
let busy=0;const act=(d,f)=>{busy++;return tween(d,f).then(()=>{busy--})};

/* ---------- looking closely ---------- */
let focus=null,fk=0;const FO={bed:['lock_bed',.16,.13],paper:['paper',.76,1.0,1],me:['me',.24,.26]};
/* everything else in the cabin can be looked at from near too: where it is, from which side, how much of it */
const ZF={candle:()=>[FLAME,[-1,.28,.15],.30,.34],desk:()=>[[1.45,.72,.35],[-1,.62,0],1.45,.95],shelf:()=>[[S.shelf.x,1.05,-1.5],[0,.12,1],1.15,2.15],door:()=>[[0,1.0,-1.8],[0,.1,1],1.0,2.05],nail:()=>[[.8,1.03,1.76],[0,.08,-1],1.0,2.0],sketch:()=>[[-1.785,1.62,.35],[1,0,0],.44,.54],
 winS:()=>[[-.04,1.52,1.78],[0,0,-1],.62,.62],winE:()=>[[1.78,1.52,.35],[-1,0,0],.62,.62],winW:()=>[[-1.78,1.52,-.75],[1,0,0],.62,.62],hole:()=>[[0,2.7,0],[0,-1,.35],.95,.95],trunk:()=>[[-.62,.36,S.trunk.z],[0,.75,-1],.95,.8],bed_:()=>[[-1.35,.42,-.72],[1,.6,0],2.0,1.0],
 bigkey:()=>[[0,.1,S.key?.z||0],[0,1,.45],.9,1.9],btn:()=>[[BTN[0],.05,BTN[1]],[-.6,1,-.5],.5,.5],chair:()=>[[S.chair.x,.45,.4],[-.5,.45,-1],.6,1.05],ball:()=>[[S.ball.x,.13,-1.1],[-.8,.8,.25],.42,.42],lamp:()=>[[.7,2.05,-.55],[-.5,-.12,1],.6,.7]};
const zoom=(id,s,d=4)=>{if(!focus||focus.id!==id)look(id);if(s)say(s,d)};
/* from one thing straight to another, the eye goes on from where it is */
function look(id){focus=focus&&!focus.out&&fk>=1?{id,b:0,p0:cD.position.clone(),q0:cD.quaternion.clone()}:{id,b:1};if(focus.b)fk=0;walkTo=null}
const unlook=()=>{if(focus)focus.out=1};
function focusCam(){if(!focus)return;const z=FO[focus.id]?null:ZF[focus.id]();let[n,wd,ht,flat]=z?['',z[2],z[3],0]:FO[focus.id];const Q=new THREE.Quaternion(),c=V();if(z){if(z[0].isVector3)c.copy(z[0]);else c.set(...z[0]);const e=V(...z[1]).normalize();Q.setFromRotationMatrix(new THREE.Matrix4().lookAt(e,V(),V(0,1,0)))}else if(n==='me'){c.copy(bodyToRoom(V(0,1.515-(S.duck||0),.12)));Q.copy(body.quaternion)}else{const o=A.p[n];o.updateWorldMatrix(true,false);o.matrixWorld.decompose(c,Q,V())}const N=V(0,flat?1:0,flat?0:1).applyQuaternion(Q),up=V(0,flat?0:1,flat?-1:0).applyQuaternion(Q);if(focus.id in CODE)c.addScaledVector(up,.02);
 const t=Math.tan(cD.fov*RAD/2),d=Math.max(ht/2/t,wd/2/(t*cD.aspect))*1.22,p=c.clone().addScaledVector(N,d);if(flat){/* a page is read from where you stand, a little aslant */p.addScaledVector(up,-d*.18)}const m=new THREE.Matrix4().lookAt(p,c,up),q=new THREE.Quaternion().setFromRotationMatrix(m),k=ease(fk);if(focus.b<1){const b=ease(focus.b);p.lerpVectors(focus.p0,p,b);q.slerpQuaternions(focus.q0,q,b)}cD.position.lerp(p,k);cD.quaternion.slerp(q,k)}
function focusTap(x,y){const id=focus.id;if(focus.b<1)return;if(ZF[id]){const o=pickAt(x,y,id);if(o){o.go();if(focus?.id===id)unlook();return}}if(!(id in CODE)||S.ul[id]){unlook();return}let b=-1,bd=1e9;const e=A.p.dials[id].map(m=>scr(V().setFromMatrixPosition(m.matrixWorld)));e.forEach((q,i)=>{const d=Math.abs(q.x-x);if(d<bd){bd=d;b=i}});const u=e.length>1?Math.abs(e[1].x-e[0].x):60;if(bd>u*.75||Math.abs(e[b].y-y)>u*1.6){if(Math.abs(e[b].y-y)>u*2.2)unlook();return}
 S.dl[id][b]=(S.dl[id][b]+1)%10;sfx.click();if(S.dl[id].join()===CODE[id].join()){S.ul[id]=1;const f=focus;busy++;later(()=>{sfx.thud(.5);sfx.ting(.6);later(()=>{busy--;if(focus===f)unlook();opened(id)},450)},300)}}
function opened(id){puff(260,.35,.3);act(.8,k=>S.dr[id]=k).then(()=>say('引き出しに、水差しが入っていた。'))}
const useLock=id=>{look(id);say('月のしるしの錠だ。3けたの数字で開く。',3)};
