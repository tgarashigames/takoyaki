
/* ---------- things to work out: number locks, drawers, papers, signs ---------- */
const CODE={trunk:[3,2,4],desk:[2,6,9],bed:[5,1,8,3]},SEQ='RUDL';
const INK='#2c2016',SYM={
 anchor(g){g.beginPath();g.arc(0,-34,8,0,7);g.moveTo(0,-26);g.lineTo(0,40);g.moveTo(-20,-14);g.lineTo(20,-14);g.moveTo(-34,14);g.quadraticCurveTo(-28,40,0,40);g.quadraticCurveTo(28,40,34,14);g.moveTo(-42,22);g.lineTo(-34,12);g.lineTo(-25,21);g.moveTo(42,22);g.lineTo(34,12);g.lineTo(25,21);g.stroke()},
 moon(g){g.beginPath();g.arc(0,0,36,.75,5.2);g.quadraticCurveTo(-14,-6,26,25);g.closePath();g.fill()},
 star(g){g.beginPath();for(let i=0;i<10;i++){const r=i%2?16:40,a=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill()},
 wave(g){for(const y of[-18,2,22]){g.beginPath();g.moveTo(-40,y);g.bezierCurveTo(-26,y-20,-14,y-20,0,y);g.bezierCurveTo(14,y+20,26,y+20,40,y);g.stroke()}},
 fish(g){g.beginPath();g.moveTo(-38,0);g.quadraticCurveTo(-8,-34,22,0);g.quadraticCurveTo(-8,34,-38,0);g.moveTo(20,0);g.lineTo(42,-20);g.lineTo(42,20);g.closePath();g.stroke();g.beginPath();g.arc(-20,-4,4,0,7);g.fill()},
 sun(g){g.beginPath();g.arc(0,0,17,0,7);g.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(Math.cos(a)*25,Math.sin(a)*25);g.lineTo(Math.cos(a)*40,Math.sin(a)*40);g.stroke()}}};
const sym=(g,n,x,y,s,c=INK)=>{g.save();g.translate(x,y);g.scale(s/90,s/90);g.strokeStyle=g.fillStyle=c;g.lineWidth=8;g.lineCap=g.lineJoin='round';SYM[n](g);g.restore()};
const arrow=(g,x,y,d,s,c=INK)=>{g.save();g.translate(x,y);g.rotate({R:0,D:1,L:2,U:3}[d]*Math.PI/2);g.strokeStyle=c;g.lineWidth=s*.13;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-s*.45,0);g.lineTo(s*.45,0);g.moveTo(s*.12,-s*.3);g.lineTo(s*.45,0);g.lineTo(s*.12,s*.3);g.stroke();g.restore()};
const old_=(g,w,h,c='#dcc9a0')=>{g.fillStyle=c;g.fillRect(0,0,w,h);let r=5;const q=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<260;i++){g.fillStyle=`rgba(${90+q()*60|0},${60+q()*40|0},30,${q()*.05})`;g.beginPath();g.arc(q()*w,q()*h,q()*w*.12,0,7);g.fill()}const e=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.72);e.addColorStop(0,'rgba(90,55,20,0)');e.addColorStop(1,'rgba(90,55,20,.45)');g.fillStyle=e;g.fillRect(0,0,w,h)};
const surface=(n,w,h,f,p=[1,0,.9])=>{P[n]=p;TX[n]={map:paint(w,h,f)}};
/* the note above the trunk: three things to count in the room */
surface('p_count',512,512,(g,w,h)=>{old_(g,w,h);g.strokeStyle=g.fillStyle=INK;g.lineWidth=6;g.lineCap='round';sym(g,'anchor',256,72,86);
 g.save();g.translate(98,240);for(const r of[56,40]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}for(let i=0;i<8;i++){g.beginPath();g.arc(Math.cos(i*.785+.4)*48,Math.sin(i*.785+.4)*48,3.4,0,7);g.fill()}g.restore();
 g.save();g.translate(256,240);g.strokeRect(-30,-62,60,124);for(const[y,r]of[[-24,23],[32,17]]){g.beginPath();g.arc(0,y,r,0,7);g.stroke();g.beginPath();g.moveTo(0,y);g.lineTo(r*.55,y-r*.55);g.stroke()}g.restore();
 g.save();g.translate(414,240);g.strokeRect(-44,-66,88,124);for(const y of[-36,-5,26]){g.beginPath();g.moveTo(-44,y);g.lineTo(44,y);g.stroke()}for(let r=0;r<4;r++)for(let i=0;i<7;i++){g.lineWidth=4;g.beginPath();g.moveTo(-34+i*11,-39+r*31);g.lineTo(-34+i*11,-57+r*31+(i*7%5));g.stroke()}g.lineWidth=5;for(const x of[-30,30]){g.beginPath();g.arc(x,66,6,0,7);g.stroke()}g.restore();
 g.lineWidth=5;for(const x of[98,256,414]){g.strokeRect(x-40,360,80,96)}g.lineWidth=4});
/* the giant table: sign and number */
surface('p_table',768,1024,(g,w,h)=>{old_(g,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;[['moon',2],['anchor',7],['fish',6],['wave',4],['star',9],['sun',5]].forEach(([n,d],i)=>{const y=120+i*140;sym(g,n,250,y,118);g.font='700 118px Georgia,serif';g.fillStyle=INK;g.fillText(d,530,y+4);g.strokeStyle='rgba(44,32,22,.4)';g.lineWidth=3;g.beginPath();g.moveTo(110,y+70);g.lineTo(w-110,y+70);g.stroke()});
 g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(50,40,w-100,h-80)});
/* the card in the desk: the bookcase looked at from above, and four signs in order */
surface('p_card',768,512,(g,w,h)=>{old_(g,w,h,'#e2d3b0');g.strokeStyle=g.fillStyle=INK;g.lineWidth=7;g.lineCap=g.lineJoin='round';
 g.save();g.translate(384,185);g.beginPath();g.moveTo(-150,-20);g.lineTo(-110,-60);g.lineTo(150,-60);g.lineTo(110,-20);g.closePath();g.stroke();g.strokeRect(-150,-20,260,130);g.beginPath();g.moveTo(110,110);g.lineTo(150,70);g.lineTo(150,-60);g.moveTo(-150,45);g.lineTo(110,45);g.stroke();for(let i=0;i<14;i++){g.beginPath();g.moveTo(-138+i*18,41);g.lineTo(-138+i*18,-2+(i*5%9));g.moveTo(-138+i*18,106);g.lineTo(-138+i*18,62+(i*7%9));g.stroke()}
 /* an eye, high above */g.beginPath();g.moveTo(-44,-134);g.quadraticCurveTo(0,-172,44,-134);g.quadraticCurveTo(0,-98,-44,-134);g.stroke();g.beginPath();g.arc(0,-134,11,0,7);g.fill();g.setLineDash([6,14]);g.beginPath();g.moveTo(0,-104);g.lineTo(0,-70);g.stroke();g.setLineDash([]);g.restore();
 ['anchor','wave','moon','star'].forEach((n,i)=>{sym(g,n,150+i*156,410,92);if(i<3){g.fillStyle=INK;g.beginPath();g.arc(228+i*156,410,6,0,7);g.fill()}})});
/* chalk on top of the bookcase */
const chalk=paint(1024,400,(g,w,h)=>{[['star','L'],['anchor','R'],['moon','D'],['wave','U']].forEach(([n,d],i)=>{const x=136+i*250;sym(g,n,x,116,160,'#fff');arrow(g,x,290,d,150,'#fff')})});
/* inside the wall cabinet: a lamp put out, an eye */
surface('p_dark',512,512,(g,w,h)=>{old_(g,w,h);g.strokeStyle=g.fillStyle=INK;g.lineWidth=9;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(256,30);g.lineTo(256,90);g.moveTo(150,190);g.quadraticCurveTo(170,95,256,90);g.quadraticCurveTo(342,95,362,190);g.closePath();g.stroke();g.beginPath();g.arc(256,208,24,0,3.15);g.stroke();g.strokeStyle='#8c2318';g.lineWidth=15;g.beginPath();g.moveTo(140,60);g.lineTo(372,262);g.moveTo(372,60);g.lineTo(140,262);g.stroke();
 g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(130,390);g.quadraticCurveTo(256,280,382,390);g.quadraticCurveTo(256,490,130,390);g.stroke();g.beginPath();g.arc(256,388,32,0,7);g.fill()},[1,0,.9,0,[2.2,2.0,1.8]]);
surface('dial',1024,64,(g,w,h)=>{g.fillStyle='#b98f4c';g.fillRect(0,0,w,h);g.fillStyle='rgba(60,34,10,.55)';for(let i=0;i<10;i++)g.fillRect((i+.5)*w/10-3,0,6,h);g.fillStyle='#1c1006';g.font='700 74px Georgia,serif';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<=10;i++){g.save();g.translate(i*w/10,h/2);g.rotate(Math.PI/2);g.fillText(i%10,0,5);g.restore()}},[1,.35,.42]);
const plateTex=n=>{const k='em_'+n;if(!P[k])surface(k,128,128,(g)=>{g.fillStyle='#8a662f';g.fillRect(0,0,128,128);sym(g,n,64,64,92,'#1c1006')},[1,.5,.45]);return k};
/* written on your own forehead, where you cannot see it */
const markTex=(()=>{const c=document.createElement('canvas');c.width=384;c.height=128;const g=c.getContext('2d');['moon','fish','star'].forEach((n,i)=>sym(g,n,64+i*128,64,96,'#fff'));const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t})();
/* paint that keeps the light: one number on each wall, the dots give the order */
const glowTex=(d,k)=>paint(128,160,g=>{g.fillStyle='#fff';g.strokeStyle='#fff';g.font='700 120px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#fff';g.shadowBlur=9;g.fillText(d,64,66);for(let i=0;i<k;i++){g.beginPath();g.arc(64+(i-(k-1)/2)*24,142,7,0,7);g.fill()}});
const glowMat=CODE.bed.map((d,i)=>new THREE.MeshBasicMaterial({map:glowTex(d,i+1),color:'#5dffb0',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0})),chalkMat=new THREE.MeshBasicMaterial({map:chalk,color:'#fff',transparent:true,depthWrite:false});

/* shapes made here carry a colour and a picture scale like the ones from the file */
const dress=(g,c=[1,1,1],s=0)=>{const n=g.attributes.position.count,a=new Uint8Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)a[i*3+k]=c[k]*255;g.setAttribute('color',new THREE.BufferAttribute(a,3,true));if(s){const p=g.attributes.position,m=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<n;i++){const x=Math.abs(m.getX(i)),y=Math.abs(m.getY(i)),z=Math.abs(m.getZ(i));if(z>=x&&z>=y)u.setXY(i,p.getY(i)/s+.3,p.getX(i)/s);else if(y>=x)u.setXY(i,p.getZ(i)/s+.6,p.getX(i)/s);else u.setXY(i,p.getZ(i)/s+.1,p.getY(i)/s)}}return g};
const bx=(w,h,d,x,y,z,c,s=1.1)=>{const g=dress(new THREE.BoxGeometry(w,h,d),c,s);return g.translate(x,y,z)},cy=(r,l,x,y,z,ax,c=[1,1,1],n=28)=>{const g=dress(new THREE.CylinderGeometry(r,r,l,n),c);if(ax==='x')g.rotateZ(Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);return g.translate(x,y,z)};
const MA=[.38,.20,.125],DK=[.40,.27,.20],dialGeo=dress(new THREE.CylinderGeometry(.024,.024,.021,40,1).rotateZ(Math.PI/2));
const merge=L=>{const g=new THREE.BufferGeometry();let n=0,k=0;for(const q of L){n+=q.attributes.position.count;k+=q.index.count}const o={position:new Float32Array(n*3),normal:new Float32Array(n*3),uv:new Float32Array(n*2),color:new Uint8Array(n*3)},ix=new Uint16Array(k);let v=0,i=0;for(const q of L){for(const a in o)o[a].set(q.attributes[a].array,v*q.attributes[a].itemSize);for(const j of q.index.array)ix[i++]=j+v;v+=q.attributes.position.count}for(const a in o)g.setAttribute(a,new THREE.BufferAttribute(o[a],a==='uv'?2:3,a==='color'));g.setIndex(new THREE.BufferAttribute(ix,1));g.computeBoundingSphere();return g};
const SHAPE={};{const lock=n=>{const w=.036*n+.03,L=[bx(w,.066,.018,0,0,.004,[1,1,1],.7),bx(.052,.05,.016,0,.054,.002,[1,1,1],.7)];for(const s of[-1,1]){L.push(cy(.006,.008,s*(w/2-.009),.022,.013,'z'),cy(.006,.008,s*(w/2-.009),-.022,.013,'z'))}for(let i=0;i<=n;i++)L.push(bx(.0125,.056,.026,(i-n/2)*.036,0,.017,[.9,.85,.8],.7));return merge(L)};
 const drawer=(w,h,d,knob)=>({wood:merge([bx(w,h,.03,0,0,0,MA),bx(w-.05,h-.05,.008,0,0,.017,[.68,.40,.27]),bx(.012,h-.03,d,-w/2+.02,0,-d/2,DK),bx(.012,h-.03,d,w/2-.02,0,-d/2,DK),bx(w-.03,.01,d,0,-h/2+.02,-d/2,DK),bx(w-.03,h-.03,.012,0,0,-d,DK)]),brass:merge(knob.map(x=>cy(.013,.026,x,0,.03,'z')))});
 Object.assign(SHAPE,{lock3:lock(3),lock4:lock(4),desk:drawer(.37,.185,.36,[]),bed:drawer(.655,.255,.42,[-.25,.25]),shutter:bx(.19,.078,.006,.0,0,.063,[1,1,1],.7),
  cab:merge([bx(.36,.02,.15,0,.20,.075,MA),bx(.36,.02,.15,0,-.20,.075,MA),bx(.02,.42,.15,-.17,0,.075,MA),bx(.02,.42,.15,.17,0,.075,MA),bx(.40,.022,.17,0,.22,.08,DK)]),cabdoor:merge([bx(.32,.38,.018,.16,0,0,MA),bx(.23,.29,.008,.16,0,.012,[.68,.40,.27])]),
  slot:merge([bx(.05,.13,.012,0,0,0,[1,1,1],.7),cy(.012,.03,0,-.0,.012,'x')]),lever:merge([cy(.0055,.095,0,.0475,.0,'y'),cy(.013,.03,0,.10,0,'x')]),crate:merge([bx(.24,.20,.20,0,.10,0,[.62,.5,.38])]),pin:cy(.006,.008,0,0,0,'z')})}
const sheet=(w,h,c)=>dress(new THREE.PlaneGeometry(w,h,1,1),c);
const ANG=Math.PI/5;
function props(r,mat){const q=r.p={},add=(p,geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);if(typeof m==='string')o.userData.n='prop';p.add(o);return o},grp=(p,x,y,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
 q.dials={};const lock=(id,p,x,y,z,em)=>{const n=CODE[id].length,g=grp(p,x,y,z);add(g,SHAPE['lock'+n],'brass');add(g,sheet(.042,.042),plateTex(em),0,.055,.0106);q.dials[id]=CODE[id].map((_,i)=>add(g,dialGeo,'dial',(i-(n-1)/2)*.036,0,.012));q['lock_'+id]=g;return g};
 {const g=grp(r.o.trunk,0,.235,-.238,Math.PI);lock('trunk',g,0,0,0,'anchor')}
 q.count=grp(r.g,-.62,1.16,W-.022,Math.PI);add(q.count,sheet(.20,.20),'p_count');add(q.count,SHAPE.pin,'brass',0,.09,.004);
 q.desk=grp(r.g,1.133,.640,-.10,-Math.PI/2);add(q.desk,SHAPE.desk.wood,'wood');lock('desk',q.desk,0,-.01,.022,'fish');q.card=add(q.desk,sheet(.21,.14).rotateX(-Math.PI/2),'p_card',0,-.055,-.13);
 q.bed=grp(r.g,-.917,.255,-.725,Math.PI/2);add(q.bed,SHAPE.bed.wood,'wood');add(q.bed,SHAPE.bed.brass,'brass');lock('bed',q.bed,0,-.01,.022,'moon');q.shut=grp(q.bed,-.085,.02,.0);add(q.shut,SHAPE.shutter,'brass',.085,-.03,0);add(q.shut,SHAPE.pin,'iron',0,0,.068);
 q.cab=grp(r.g,W-.004,1.46,1.40,-Math.PI/2);add(q.cab,SHAPE.cab,'wood');q.cabp=add(q.cab,sheet(.32,.38),'p_dark',0,0,.012);q.cabdoor=grp(q.cab,-.16,0,.150);add(q.cabdoor,SHAPE.cabdoor,'wood');{const c=paint_;add(q.cabdoor,sheet(.10,.10),c,.16,0,.0165)}
 add(q.cab,SHAPE.slot,'brass',.105,-.11,.02);q.lever=grp(q.cab,.105,-.11,.032);add(q.lever,SHAPE.lever,'brass');
 q.crate=add(r.g,SHAPE.crate,'oak',.16,0,-2.02);q.tiny=add(r.g,sheet(.030,.040).rotateX(-Math.PI/2),'p_table',.16,.202,-2.0);q.tiny.rotation.y=.3;q.tglint=halo('#ffcf86',.16);q.tglint.position.set(.16,.21,-2.0);r.g.add(q.tglint);q.jglint=halo('#ffcf86',.2);r.g.add(q.jglint);
 q.paper=add(r.g,sheet(.70,.93).rotateX(-Math.PI/2),'p_table');q.paper.material.side=THREE.DoubleSide;
 q.chalk=add(r.o.shelf,new THREE.PlaneGeometry(.94,.367).rotateX(-Math.PI/2),chalkMat,0,2.106,0);q.chalk.renderOrder=3;
 /* order: west, south, east, north */q.glow=[[-W+.03,2.14,.45,Math.PI/2],[-.55,2.16,W-.03,Math.PI],[W-.03,2.14,.35,-Math.PI/2],[-1.28,2.30,-W+.03,0]].map(([x,y,z,ry],i)=>{const g=grp(r.g,x,y,z,ry);const m=add(g,new THREE.PlaneGeometry(.30,.375),glowMat[i]);m.renderOrder=8;return g})}
surface('p_bottle',256,256,(g)=>{g.fillStyle='#8a662f';g.fillRect(0,0,256,256);g.strokeStyle='#1c1006';g.lineWidth=9;g.lineJoin='round';g.beginPath();g.moveTo(112,52);g.lineTo(112,92);g.quadraticCurveTo(72,98,72,130);g.lineTo(72,196);g.lineTo(184,196);g.lineTo(184,130);g.quadraticCurveTo(184,98,144,92);g.lineTo(144,52);g.closePath();g.stroke();arrow(g,36,146,'L',44,'#1c1006');arrow(g,220,146,'R',44,'#1c1006');arrow(g,128,24,'U',36,'#1c1006');arrow(g,128,228,'D',36,'#1c1006')},[1,.5,.45]);const paint_='p_bottle';
function poseProps(r){const q=r.p;for(const id in q.dials)q.dials[id].forEach((m,i)=>m.rotation.x=dialA[id][i]*ANG);
 q.lock_trunk.parent.visible=true;q.desk.position.x=1.133-ease(S.dr.desk)*.205;q.bed.position.x=-.917+ease(S.dr.bed)*.34;q.card.visible=S.dr.desk>0;q.shut.rotation.z=-ease(S.shut)*1.75;q.cabdoor.rotation.y=-ease(S.cab)*2.0;q.lever.rotation.x=mix(-.7,1.1,ease(S.lever))+.75;
 q.tiny.visible=S.paper==='room';q.tglint.visible=S.paper==='room'&&S.door>.8;q.tglint.material.opacity=.3+.25*Math.sin(T*4);q.crate.visible=S.ins>0;
 const K=S.pp;q.paper.visible=!!K;if(K){q.paper.position.set(K.x,Math.max(K.y,.014),K.z);q.paper.rotation.set(K.a||0,K.r||0,K.b||0)}
 {const j=r.o.jug;if(S.dr.bed>0){const k=ease(S.dr.bed);j.position.set(-1.09+k*.34,.232,-.63);j.rotation.set(-Math.PI/2,0,0)}j.visible=S.jug==='room'&&S.dr.bed>0;q.jglint.visible=j.visible&&S.dr.bed>=1;q.jglint.position.set(-.72,.34,-.72);q.jglint.material.opacity=.3+.22*Math.sin(T*4)}}
const dialA={};const dialsAt=()=>{for(const k in S.dl)dialA[k]=[...S.dl[k]]};
function propsTick(dt){for(const id in S.dl)S.dl[id].forEach((v,i)=>{let d=v-dialA[id][i];d-=Math.round(d/10)*10;dialA[id][i]+=d*(1-Math.exp(-dt*16))});
 const dark=(1-clamp(S.lit*3,0,1))*S.lamp1;for(const m of glowMat)m.opacity=dark*(.16+.012*Math.sin(T*2));chalkMat.opacity=.85;chalkMat.color.setScalar(.018+.15*S.lit);
 const K=S.pp;if(K&&K.y>.012){K.t+=dt;K.v=Math.min(1.1,K.v+dt*1.6);K.y=Math.max(.012,K.y-K.v*dt);const e=clamp((K.y-.05)/.8,0,1);K.x=Math.sin(K.t*2.1)*.30*e+K.gx*(1-e);K.z=Math.cos(K.t*1.7)*.22*e+K.gz*(1-e);K.a=Math.sin(K.t*3.1)*.5*e;K.b=Math.cos(K.t*2.6)*.5*e;K.r=mix(.12,K.t*.8,e);if(K.y<=.012){puff(500,.25,.25);say('巨大な紙が、落ちてきた。字が読める。',4)}}
 /* the order in which the bottle is tipped */
 if(S.have&&!S.cab){const l=11*RAD,d=S.tr>l?'R':S.tr<-l?'L':S.tp<-l?'U':S.tp>l?'D':'';if(d&&tiltArmed){tiltArmed=false;S.sq=(S.sq+d).slice(-4);if(S.dr.desk){sfx.click();if(S.sq.endsWith(SEQ.slice(0,1))||S.sq.length>1&&SEQ.includes(S.sq.slice(-2)))sfx.ting(.4)}if(S.sq===SEQ){S.cab=.001;later(()=>{sfx.click();sfx.thud(.4);act(1.2,k=>S.cab=k).then(()=>say('壁の戸棚が、ひとりでに開いた。窓のそば、机の右だ。',5))},500)}}if(!d&&Math.abs(S.tr)<.05&&Math.abs(S.tp)<.05)tiltArmed=true}}
let tiltArmed=true,busy=0;const act=(d,f)=>{busy++;return tween(d,f).then(()=>{busy--})};

/* ---------- looking closely ---------- */
let focus=null,fk=0;const FO={count:['count',.21,.21],trunk:['lock_trunk',.16,.13],desk:['lock_desk',.16,.13],bed:['lock_bed',.20,.13],card:['card',.23,.16,1],paper:['paper',.76,1.0,1],cab:['cabp',.36,.42]};
function look(id){focus={id,k:0};fk=0;walkTo=null;S.hTo=0;S.peer=0}
const unlook=()=>{if(focus)focus.out=1};
function focusCam(){if(!focus)return;const[n,wd,ht,flat]=FO[focus.id],o=A.p[n];o.updateWorldMatrix(true,false);const c=V().setFromMatrixPosition(o.matrixWorld),Q=new THREE.Quaternion(),s=V();o.matrixWorld.decompose(V(),Q,s);const N=V(0,flat?1:0,flat?0:1).applyQuaternion(Q),up=V(0,flat?0:1,flat?-1:0).applyQuaternion(Q);if(focus.id in CODE)c.addScaledVector(up,.02);
 const t=Math.tan(cA.fov*RAD/2),d=Math.max(ht/2/t,wd/2/(t*cA.aspect))*1.22,p=c.clone().addScaledVector(N,d);if(flat){/* a page is read from where you stand, a little aslant */p.addScaledVector(up,-d*.18)}const m=new THREE.Matrix4().lookAt(p,c,up),q=new THREE.Quaternion().setFromRotationMatrix(m),k=ease(fk);cA.position.lerp(p,k);cA.quaternion.slerp(q,k)}
function focusTap(x,y){const id=focus.id;if(!(id in CODE)||S.ul[id]){unlook();return}let b=-1,bd=1e9;const e=A.p.dials[id].map(m=>scr(V().setFromMatrixPosition(m.matrixWorld)));e.forEach((q,i)=>{const d=Math.abs(q.x-x);if(d<bd){bd=d;b=i}});const u=e.length>1?Math.abs(e[1].x-e[0].x):60;if(bd>u*.75||Math.abs(e[b].y-y)>u*1.6){if(Math.abs(e[b].y-y)>u*2.2)unlook();return}
 S.dl[id][b]=(S.dl[id][b]+1)%10;sfx.click();if(S.dl[id].join()===CODE[id].join()){S.ul[id]=1;const f=focus;busy++;later(()=>{sfx.thud(.5);sfx.ting(.6);later(()=>{busy--;if(focus===f)unlook();opened(id)},450)},300)}}
function opened(id){if(id==='trunk'){S.lidO=.001;puff(300,.4,.4);hit(130,.5,.25,'triangle',.8);act(1.1,k=>S.lidO=k).then(()=>say('錠が開いた。藁の中に、瓶がある。'));return}
 puff(260,.35,.3);act(.9,k=>S.dr[id]=k).then(()=>{if(id==='desk'){look('card');say('引き出しに、絵が1枚入っていた。',4)}else say('引き出しに、水差しが入っていた。')})}
const LOCKSAY={trunk:'錨のしるしの錠だ。3けたの数字で開く。',desk:'魚のしるしの錠だ。3けたの数字で開く。',bed:'月のしるしの錠だ。4けたの数字で開く。'};
const useLock=id=>{look(id);say(LOCKSAY[id],3)};
