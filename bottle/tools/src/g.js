
/* ---------- small things added to the cabin ---------- */
/* shapes made here carry a colour and a picture scale like the ones from the file */
const dress=(g,c=[1,1,1],s=0)=>{const n=g.attributes.position.count,a=new Uint8Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)a[i*3+k]=c[k]*255;g.setAttribute('color',new THREE.BufferAttribute(a,3,true));if(s){const p=g.attributes.position,m=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<n;i++){const x=Math.abs(m.getX(i)),y=Math.abs(m.getY(i)),z=Math.abs(m.getZ(i));if(z>=x&&z>=y)u.setXY(i,p.getY(i)/s+.3,p.getX(i)/s);else if(y>=x)u.setXY(i,p.getZ(i)/s+.6,p.getX(i)/s);else u.setXY(i,p.getZ(i)/s+.1,p.getY(i)/s)}}return g};
const bx=(w,h,d,x,y,z,c,s=1.1)=>{const g=dress(new THREE.BoxGeometry(w,h,d),c,s);return g.translate(x,y,z)},cy=(r,l,x,y,z,ax,c=[1,1,1],n=28)=>{const g=dress(new THREE.CylinderGeometry(r,r,l,n),c);if(ax==='x')g.rotateZ(Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);return g.translate(x,y,z)};
const MA=[.38,.20,.125],DK=[.40,.27,.20];
const merge=L=>{const g=new THREE.BufferGeometry();let n=0,k=0;for(const q of L){n+=q.attributes.position.count;k+=q.index.count}const o={position:new Float32Array(n*3),normal:new Float32Array(n*3),uv:new Float32Array(n*2),color:new Uint8Array(n*3)},ix=new Uint16Array(k);let v=0,i=0;for(const q of L){for(const a in o)o[a].set(q.attributes[a].array,v*q.attributes[a].itemSize);for(const j of q.index.array)ix[i++]=j+v;v+=q.attributes.position.count}for(const a in o)g.setAttribute(a,new THREE.BufferAttribute(o[a],a==='uv'?2:3,a==='color'));g.setIndex(new THREE.BufferAttribute(ix,1));g.computeBoundingSphere();return g};
const SHAPE={};{ const drawer=(w,h,d,knob)=>({wood:merge([bx(w,h,.03,0,0,0,MA),bx(w-.05,h-.05,.008,0,0,.017,[.68,.40,.27]),bx(.012,h-.03,d,-w/2+.02,0,-d/2,DK),bx(.012,h-.03,d,w/2-.02,0,-d/2,DK),bx(w-.03,.01,d,0,-h/2+.02,-d/2,DK),bx(w-.03,h-.03,.012,0,0,-d,DK)]),brass:merge(knob.map(x=>cy(.013,.026,x,0,.03,'z')))});
 Object.assign(SHAPE,{desk:drawer(.37,.185,.36,[0]),bed:drawer(.655,.255,.42,[-.25,.25])})}
/* the key. up close it is as tall as a man, so it has real edges: turned rings, a bow with knobs, a bit with filed corners */
const flat=g=>{if(!g.index){const n=g.attributes.position.count;g.setIndex([...Array(n).keys()])}return g};
const shade=(g,f)=>{const p=g.attributes.position,c=g.attributes.color;for(let i=0;i<p.count;i++){const k=f(p.getX(i),p.getY(i),p.getZ(i));c.setXYZ(i,k,k,k)}return g};
function keyShape(n){const L=[],put=(g,x=0,y=0,z=0)=>{L.push(dress(flat(g),[1,1,1]).translate(x,y,z));return g};
 const P=[[0,-.0345],[.0022,-.0340],[.0030,-.0328],[.0036,-.0322],[.0036,-.0110],[.0031,-.0106],[.0031,-.0098],[.0036,-.0094],[.0036,.0030],[.0032,.0034],[.0060,.0046],[.0066,.0058],[.0060,.0070],[.0040,.0078],[.0036,.0092],[.0040,.0106],[.0068,.0116],[.0076,.0130],[.0068,.0144],[.0042,.0152],[.0040,.0190]].map(q=>new THREE.Vector2(...q));
 shade(put(new THREE.LatheGeometry(P,n)),(x,y)=>{const r=Math.hypot(x,0);return y>-.0112&&y<-.0092||y>.0028&&y<.0042||y>.0076&&y<.0108?.45:1});
 put(new THREE.TorusGeometry(.0118,.0034,Math.max(6,n/2),n*2),0,.0318,0);
 put(new THREE.TorusGeometry(.0052,.0017,Math.max(5,n/3),n),0,.0318,0);for(const a of[0,1,2,3]){const t=a*Math.PI/2+Math.PI/4,q=new THREE.CylinderGeometry(.0013,.0019,.0056,Math.max(5,n/3)).rotateZ(t-Math.PI/2);put(q,Math.cos(t)*.0082,.0318+Math.sin(t)*.0082,0)}
 for(const a of[0,Math.PI/2,Math.PI]){put(new THREE.SphereGeometry(.0040,n,n/2),Math.cos(a)*.0158*(a===Math.PI/2?1:.98),.0318+Math.sin(a)*.0150,0)}
 const s=new THREE.Shape();[[.0020,-.0312],[.0076,-.0312],[.0076,-.0284],[.0104,-.0284],[.0104,-.0312],[.0152,-.0312],[.0152,-.0262],[.0122,-.0262],[.0122,-.0232],[.0152,-.0232],[.0152,-.0166],[.0100,-.0166],[.0100,-.0186],[.0068,-.0186],[.0068,-.0166],[.0020,-.0166]].forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));
 shade(put(new THREE.ExtrudeGeometry(s,{depth:.0040,bevelThickness:.0007,bevelSize:.0006,bevelSegments:n>14?2:1,curveSegments:1}),0,0,-.0020),(x,y)=>x<.0045?.55:x>.0068&&x<.0100&&y>-.0186||y<-.0232&&y>-.0262&&x>.0122?.6:1);
 return merge(L)}
/* rails of brass let into the floor, with a stop at each end: along them things slide, and nowhere else */
const TRK={trunk:[-.62,.27,-.10,1.68,'z'],chair:[.40,.17,.13,1.09,'x'],shelf:[-1.415,0,-.56,1.56,'x'],key:[0,.15,-1.66,1.66,'z']};
function rails(){const m=[],w=[];for(const n in TRK){const[c,o,a,b,ax]=TRK[n],put=(L,l,h,d,s,y,t,col)=>L.push(ax==='x'?bx(l,h,d,s,y,t,col,.4):bx(d,h,l,t,y,s,col,.4)),mid=(a+b)/2,len=b-a;
  for(const s of o?[-1,1]:[0]){put(m,len,.026,.026,mid,.013,c+s*o,[1,1,1]);put(w,len,.008,.066,mid,.004,c+s*o,[.16,.10,.07]);for(let k=0,N=Math.round(len/.34);k<=N;k++)m.push(cy(.0085,.007,...(ax==='x'?[mix(a+.06,b-.06,k/N),.010,c+s*o+.024]:[c+s*o+.024,.010,mix(a+.06,b-.06,k/N)]),'y',[.8,.8,.8],10))}
  for(const e of[a,b]){const wd=o?o*2+.07:.10;put(w,.055,.085,wd,e+(e===a?-.01:.01),.0425,c,[.42,.23,.15]);put(m,.012,.05,wd*.96,e+(e===a?.022:-.022),.045,c,[1,1,1])}}
 return{brass:merge(m),wood:merge(w)}}
const RAIL=rails();
/* the soft dark under the key as it lies */
const under=paint(128,256,g=>{g.shadowColor='#000';g.shadowBlur=11;g.shadowOffsetX=400;g.translate(-400,0);g.strokeStyle=g.fillStyle='#000';g.lineWidth=15;g.beginPath();g.arc(64,64,30,0,7);g.stroke();g.fillRect(56,90,16,142);g.fillRect(64,176,40,48)});
/* what shines behind the door */
const gleam=paint(64,128,g=>{const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,128);const s=g.createLinearGradient(0,0,64,0);s.addColorStop(0,'rgba(0,0,0,1)');s.addColorStop(.3,'rgba(0,0,0,0)');s.addColorStop(.7,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=s;g.fillRect(0,0,64,128)});
const streak=paint(32,128,g=>{const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.25,'rgba(255,255,255,1)');q.addColorStop(.6,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(4,0,24,128)});
const shine=(geo,map,col,k=1)=>{const o=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map,color:col,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:2}));o.renderOrder=8;o.userData.k=k;return o};
/* the open pages of the diary: the same words that are shown when you read it */
const WORDS=[['部屋のものは、みんなレールの上にある。','傾いた方へ行き、端で止まる。','わたしも、たぶん。'],['栓を抜くと、頭の上で、','栓の抜ける音がした。'],['夜、水が天井に届いた。','気がつくと、手のひらの上にいた。','手相に、見覚えがある。']];
const PAGE=(()=>{const g=new THREE.PlaneGeometry(.42,.30,24,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/.42+.5;p.setXYZ(i,p.getY(i),.014*(1-Math.abs(2*a-1)**2.2)*(Math.abs(a-.5)>.02?1:.55),p.getX(i))}g.computeVertexNormals();return g})();
/* other languages are written across, one paragraph to a half page */
const across=(g,w,h)=>{g.font='500 30px "Shippori Mincho","Apple SD Gothic Neo","Malgun Gothic",serif';g.textAlign='left';g.textBaseline='middle';let y=84,x=66;WORDS.forEach((s,i)=>{if(i===2){x=w/2+66;y=84}for(const l of i===1?[s.join('')]:s){let t='';for(const c of TGL.chunks($L(l))){if(t&&g.measureText(t+c).width>w/2-120){g.fillText(t.trim(),x,y);y+=44;t=''}t+=c}g.fillText(t.trim(),x,y);y+=44}y+=34})};
const write=(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#2a1a10';if(window.TGL&&TGL.lang!=='ja')across(g,w,h);else{g.font='500 34px "Shippori Mincho","Hiragino Mincho ProN","Yu Mincho",serif';g.textAlign='center';g.textBaseline='middle';let x=w-74;for(const s of WORDS){for(const l of s){let y=74;for(const c of l){if('、。'.includes(c)){g.fillText(c,x+13,y-13)}else g.fillText(c,x,y);y+=33}x-=62;if(x>w/2-52&&x<w/2+52)x=w/2-62}x-=22}}
 /* water got at the rest */g.fillStyle='rgba(60,52,40,.20)';for(const[a,b,r]of[[90,440,120],[190,600,95],[60,620,130]]){g.beginPath();g.arc(a,b,r,0,7);g.fill()}};
const ink=paint(1024,731,write);document.fonts?.load('500 34px "Shippori Mincho"',WORDS.flat().join('')).then(()=>{write(ink.image.getContext('2d'),1024,731);ink.needsUpdate=true}).catch(()=>{});
function props(r,mat){const q=r.p={},add=(p,geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);if(typeof m==='string')o.userData.n='prop';p.add(o);return o},grp=(p,x,y,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
 q.desk=grp(r.g,1.133,.640,-.10,-Math.PI/2);add(q.desk,SHAPE.desk.wood,'wood');add(q.desk,SHAPE.desk.brass,'brass');
 q.bed=grp(r.g,-.917,.255,-.725,Math.PI/2);add(q.bed,SHAPE.bed.wood,'wood');add(q.bed,SHAPE.bed.brass,'brass');
 q.rail=grp(r.g,0,0,0);add(q.rail,RAIL.brass,'brass');add(q.rail,RAIL.wood,'wood');
 q.jglint=halo('#ffcf86',.75);q.jglint.position.set(.10,.26,-1.80);q.jstar=halo('#fff1cf',.5);q.jstar.material.map=star;q.jstar.position.set(.06,.42,-1.78);r.g.add(q.jglint,q.jstar);
 q.small=grp(r.g,-.62,.007,1.36,.5);{const k=grp(q.small,0,0,0);k.rotation.x=Math.PI/2-.55;k.scale.setScalar(2.4);k.position.y=.045;for(const m of HD.mesh)if(m.g==='key')add(k,m.geo,mat(m.m,{k:'E',emi:V(.075,.050,.016)})).userData.n='prop'}
 {const o=new THREE.Mesh(PAGE,new THREE.MeshBasicMaterial({map:ink,transparent:true,opacity:.86,depthWrite:false}));o.position.set(1.405,.7872,.37);o.rotation.y=.05;o.renderOrder=1;r.g.add(o);q.dglint=halo('#ffd48c',.55);q.dglint.position.set(1.36,.84,.37);r.g.add(q.dglint)}
 q.under=new THREE.Mesh(new THREE.PlaneGeometry(1.7,3.4).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:under,transparent:true,opacity:0,depthWrite:false}));q.under.renderOrder=1;r.g.add(q.under);
 /* light: a bright field beyond the door, lines of it round the shut door, and a long patch on the floor */
 const lg=q.light=grp(r.g,0,0,0),warm='#ffdca6';q.field=new THREE.Mesh(new THREE.PlaneGeometry(1.06,2.02),new THREE.MeshBasicMaterial({color:'#fff3d8',transparent:true,opacity:0,depthWrite:false}));q.field.position.set(0,1.02,-2.12);lg.add(q.field);
 q.lines=[[.014,1.96,-.415,.98],[.014,1.96,.415,.98],[.84,.014,0,1.965],[.84,.022,0,.012]].map(([w,h,x,y])=>{const o=shine(new THREE.PlaneGeometry(w,h),null,warm);o.position.set(x,y,-1.735);lg.add(o);const s=shine(new THREE.PlaneGeometry(w+.16,h+.16),glow,'#ffb45c',.55);s.position.set(x,y,-1.72);lg.add(s);return[o,s]}).flat();
 {const s=new THREE.PlaneGeometry(1,1,1,1);const p=s.attributes.position;/* near edge wide, door edge narrow */[[-.42,-1.72],[.42,-1.72],[-1.15,1.5],[1.15,1.5]].forEach(([x,z],i)=>p.setXYZ(i,x,.034,z));q.spill=shine(s,gleam,'#ffc27a');q.spill.frustumCulled=false;lg.add(q.spill)}
 q.bloom=halo('#ffc887',8);q.bloom.material.depthTest=false;q.bloom.position.set(0,1.0,-1.2);lg.add(q.bloom);
 /* once the light is gone: glass, bent round, with a streak of the lamp down each side */q.streak=[[-.115,.030,.8],[-.06,.010,.5],[.085,.018,.7]].map(([a,wd,k])=>{const o=shine(new THREE.CylinderGeometry(2.70,2.70,1.9,4,1,true,Math.PI+a,wd),streak,'#a9e0cf',k);o.position.set(0,1.05,0);r.g.add(o);return o});
}
function poseProps(r){const q=r.p,j=r.o.jug;q.small.visible=!S.found;j.position.set(.10,.05,-1.88);j.scale.setScalar(JS*2);j.visible=S.jug==='room'&&S.ins>0;q.jglint.visible=j.visible&&S.door>.8&&S.glow<.05;{const k=(T%1.9)/1.9,tw=Math.max(0,1-Math.abs(k-.25)*5);q.jstar.visible=q.jglint.visible;q.jstar.material.opacity=tw;q.jstar.scale.setScalar(.2+.6*tw)}q.jglint.material.opacity=.42+.3*Math.sin(T*4);q.dglint.material.opacity=S.lit>=1&&!S.seen.diary&&!focus?.22+.16*Math.sin(T*2.4):0;
 {const k=S.key,o=q.under;o.visible=!!k&&k.y<1.2&&S.door<=0;if(o.visible){o.position.set(0,.03,r.o.key.position.z);o.material.opacity=.85*k.lie*clamp(1.4-k.y*2,0,1);o.rotation.y=0}}
 const G=S.glow,d=ease(S.door);q.light.visible=G>.003;if(q.light.visible){q.field.material.opacity=Math.min(1,G*1.4);for(const o of q.lines)o.material.opacity=Math.min(1,G*2.2)*o.userData.k*(1-sstep(0,.12,S.door));q.spill.material.opacity=.75*G*(.12+.88*d);q.bloom.material.opacity=.8*G*(.06+.94*d)}
 for(const o of q.streak){o.visible=S.door>.02&&G<.98&&r.o.door.visible;o.material.opacity=o.userData.k*.42*(1-G)*S.lit}}
const JS=.44;
let busy=0;const act=(d,f)=>{busy++;return tween(d,f).then(()=>{busy--})};

/* ---------- looking closely: only at the open diary; and you are made to look when the door opens ---------- */
let focus=null,fk=0;
const ZF={shelf:()=>[[S.shelf.x,1.30,-1.45],[0,.06,1],.98,1.5],diary:()=>[[1.43,.74,.35],[-1,1.5,0],.62,.52],door:()=>[[0,1.02,-1.5],[0,.10,1],1.9,2.5]};
function look(id){if(id==='diary'||id==='shelf'){S.seen[id]=1;for(const o of $('page').children)o.hidden=o.dataset.of!==id}focus={id};fk=0;walkTo=null}
const unlook=()=>{if(focus)focus.out=1;$('page').hidden=true};
function focusCam(){if(!focus)return;const z=ZF[focus.id](),Q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(V(...z[1]).normalize(),V(),V(0,1,0))),c=V(...z[0]),N=V(0,0,1).applyQuaternion(Q),up=V(0,1,0).applyQuaternion(Q),t=Math.tan(cD.fov*RAD/2),d=Math.max(z[3]/2/t,z[2]/2/(t*cD.aspect))*1.12*(focus.id==='door'?mix(1.12,.80,ease(S.push||0)):1),p=c.clone().addScaledVector(N,d),q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(p,c,up)),k=ease(fk);cD.position.lerp(p,k);cD.quaternion.slerp(q,k)}
