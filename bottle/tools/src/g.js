
/* ---------- small things added to the cabin ---------- */
/* shapes made here carry a colour and a picture scale like the ones from the file */
const dress=(g,c=[1,1,1],s=0)=>{const n=g.attributes.position.count,a=new Uint8Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)a[i*3+k]=c[k]*255;g.setAttribute('color',new THREE.BufferAttribute(a,3,true));if(s){const p=g.attributes.position,m=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<n;i++){const x=Math.abs(m.getX(i)),y=Math.abs(m.getY(i)),z=Math.abs(m.getZ(i));if(z>=x&&z>=y)u.setXY(i,p.getY(i)/s+.3,p.getX(i)/s);else if(y>=x)u.setXY(i,p.getZ(i)/s+.6,p.getX(i)/s);else u.setXY(i,p.getZ(i)/s+.1,p.getY(i)/s)}}return g};
const bx=(w,h,d,x,y,z,c,s=1.1)=>{const g=dress(new THREE.BoxGeometry(w,h,d),c,s);return g.translate(x,y,z)},cy=(r,l,x,y,z,ax,c=[1,1,1],n=28)=>{const g=dress(new THREE.CylinderGeometry(r,r,l,n),c);if(ax==='x')g.rotateZ(Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);return g.translate(x,y,z)};
const MA=[.38,.20,.125],DK=[.40,.27,.20];
const merge=L=>{const g=new THREE.BufferGeometry();let n=0,k=0;for(const q of L){n+=q.attributes.position.count;k+=q.index.count}const o={position:new Float32Array(n*3),normal:new Float32Array(n*3),uv:new Float32Array(n*2),color:new Uint8Array(n*3)},ix=new Uint16Array(k);let v=0,i=0;for(const q of L){for(const a in o)o[a].set(q.attributes[a].array,v*q.attributes[a].itemSize);for(const j of q.index.array)ix[i++]=j+v;v+=q.attributes.position.count}for(const a in o)g.setAttribute(a,new THREE.BufferAttribute(o[a],a==='uv'?2:3,a==='color'));g.setIndex(new THREE.BufferAttribute(ix,1));g.computeBoundingSphere();return g};
const SHAPE={};{ const drawer=(w,h,d,knob)=>({wood:merge([bx(w,h,.03,0,0,0,MA),bx(w-.05,h-.05,.008,0,0,.017,[.68,.40,.27]),bx(.012,h-.03,d,-w/2+.02,0,-d/2,DK),bx(.012,h-.03,d,w/2-.02,0,-d/2,DK),bx(w-.03,.01,d,0,-h/2+.02,-d/2,DK),bx(w-.03,h-.03,.012,0,0,-d,DK)]),brass:merge(knob.map(x=>cy(.013,.026,x,0,.03,'z')))});
 Object.assign(SHAPE,{desk:drawer(.37,.185,.36,[0]),bed:drawer(.655,.255,.42,[-.25,.25])})}
function props(r,mat){const q=r.p={},add=(p,geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);if(typeof m==='string')o.userData.n='prop';p.add(o);return o},grp=(p,x,y,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
 q.desk=grp(r.g,1.133,.640,-.10,-Math.PI/2);add(q.desk,SHAPE.desk.wood,'wood');add(q.desk,SHAPE.desk.brass,'brass');
 q.bed=grp(r.g,-.917,.255,-.725,Math.PI/2);add(q.bed,SHAPE.bed.wood,'wood');add(q.bed,SHAPE.bed.brass,'brass');
 q.jglint=halo('#ffcf86',.2);q.jglint.position.set(.16,.14,-1.95);r.g.add(q.jglint);
 q.small=grp(r.g,-.62,.007,1.36,.5);{const k=grp(q.small,0,0,0);k.rotation.x=Math.PI/2;for(const m of HD.mesh)if(m.g==='key')add(k,m.geo,m.m)}
}
function poseProps(r){const q=r.p,j=r.o.jug;q.small.visible=!S.found;j.position.set(.16,0,-2.0);j.visible=S.jug==='room'&&S.ins>0;q.jglint.visible=j.visible&&S.door>.8;q.jglint.material.opacity=.3+.22*Math.sin(T*4)}
let busy=0;const act=(d,f)=>{busy++;return tween(d,f).then(()=>{busy--})};

/* ---------- looking closely ---------- */
let focus=null,fk=0;
/* everything else in the cabin can be looked at from near too: where it is, from which side, how much of it */
const ZF={candle:()=>[FLAME,[-1,.28,.15],.30,.34],desk:()=>[[1.45,.72,.35],[-1,.62,0],1.45,.95],shelf:()=>[[S.shelf.x,1.05,-1.5],[0,.12,1],1.15,2.15],door:()=>[[0,1.0,-1.8],[0,.1,1],1.0,2.05],nail:()=>[[.8,1.03,1.76],[0,.08,-1],1.0,2.0],sketch:()=>[[-1.785,1.62,.35],[1,0,0],.44,.54],
 winS:()=>[[-.04,1.52,1.78],[0,0,-1],.62,.62],winE:()=>[[1.78,1.52,.35],[-1,0,0],.62,.62],winW:()=>[[-1.78,1.52,-.75],[1,0,0],.62,.62],hole:()=>[[0,2.7,0],[0,-1,.35],.95,.95],trunk:()=>[[-.62,.36,S.trunk.z],[0,.75,-1],.95,.8],bed_:()=>[[-1.35,.42,-.72],[1,.6,0],2.0,1.0],
 bigkey:()=>[[0,.1,S.key?.z||0],[0,1,.45],.9,1.9],chair:()=>[[S.chair.x,.45,.4],[-.5,.45,-1],.6,1.05],ball:()=>[[S.ball.x,.13,-1.1],[-.8,.8,.25],.42,.42],lamp:()=>[[.7,2.05,-.55],[-.5,-.12,1],.6,.7]};
/* from one thing straight to another, the eye goes on from where it is */
function look(id){focus=focus&&!focus.out&&fk>=1?{id,b:0,p0:cD.position.clone(),q0:cD.quaternion.clone()}:{id,b:1};if(focus.b)fk=0;walkTo=null}
const unlook=()=>{if(focus)focus.out=1};
function focusCam(){if(!focus)return;const Q=new THREE.Quaternion(),c=V();let wd=.24,ht=.26;if(focus.id==='me'){c.copy(bodyToRoom(V(0,1.515-(S.duck||0),.12)));Q.copy(body.quaternion)}else{const z=ZF[focus.id]();wd=z[2];ht=z[3];if(z[0].isVector3)c.copy(z[0]);else c.set(...z[0]);Q.setFromRotationMatrix(new THREE.Matrix4().lookAt(V(...z[1]).normalize(),V(),V(0,1,0)))}
 const N=V(0,0,1).applyQuaternion(Q),up=V(0,1,0).applyQuaternion(Q),t=Math.tan(cD.fov*RAD/2),d=Math.max(ht/2/t,wd/2/(t*cD.aspect))*1.22,p=c.clone().addScaledVector(N,d),m=new THREE.Matrix4().lookAt(p,c,up),q=new THREE.Quaternion().setFromRotationMatrix(m),k=ease(fk);if(focus.b<1){const b=ease(focus.b);p.lerpVectors(focus.p0,p,b);q.slerpQuaternions(focus.q0,q,b)}cD.position.lerp(p,k);cD.quaternion.slerp(q,k)}
function focusTap(x,y){const id=focus.id;if(focus.b<1)return;const o=ZF[id]&&pickAt(x,y,id);if(o)o.go();if(focus?.id===id)unlook()}
