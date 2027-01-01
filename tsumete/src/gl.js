/* 絵。three.js で、行列の50人と係員と通路を描く。見た目だけで、決まりは sim.js が持つ。
   なおしたら src/build.sh で ../gl.js を作り直す。
   向き: 行列は -z が先頭。係員は +z の端から押す。カメラは +x 側にいる（画面では左が係員、右が先頭） */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,HemisphereLight,DirectionalLight,Mesh,Group,MeshStandardMaterial,MeshBasicMaterial,
 PlaneGeometry,BoxGeometry,SphereGeometry,CapsuleGeometry,LatheGeometry,CylinderGeometry,TorusGeometry,BufferGeometry,Float32BufferAttribute,CanvasTexture,
 SRGBColorSpace,ACESFilmicToneMapping,PCFSoftShadowMap,RepeatWrapping,Vector2,Vector3} from 'three';
const N=50,rng=(a=>()=>{a=a*16807%2147483647;return a/2147483647})(20270101),R=(a,b)=>a+(b-a)*rng(),pick=a=>a[rng()*a.length|0];
const cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};

/* ---- 形を1つにまとめる。色は頂点に塗る ---- */
function merge(parts){const P=[],Nn=[],C=[],I=[];let o=0;const c=new Color();
 for(const [g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1] of parts){
  const h=g.clone();h.scale(sx,sy,sz);if(rx)h.rotateX(rx);if(rz)h.rotateZ(rz);if(ry)h.rotateY(ry);h.translate(x,y,z);h.computeVertexNormals&&0;
  const p=h.attributes.position,n=h.attributes.normal;c.set(col);
  for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));Nn.push(n.getX(i),n.getY(i),n.getZ(i));C.push(c.r,c.g,c.b)}
  if(h.index)for(const i of h.index.array)I.push(i+o);else for(let i=0;i<p.count;i++)I.push(i+o);o+=p.count}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(P,3));g.setAttribute('normal',new Float32BufferAttribute(Nn,3));g.setAttribute('color',new Float32BufferAttribute(C,3));g.setIndex(I);return g}
const cap=(r,l)=>new CapsuleGeometry(r,l,4,10),sph=(...a)=>new SphereGeometry(...a),lathe=(p,s=16)=>new LatheGeometry(p.map(q=>new Vector2(q[0],q[1])),s);
const S=sph(1,18,14);

/* ---- 顔。0ふつう 1うっすら嫌 2苦しい 3限界 ---- */
function face(kind,ex){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.lineCap='round';g.lineJoin='round';
 const ink='#2b1d18';g.strokeStyle=g.fillStyle=ink;
 const L=(w,...p)=>{g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);if(p.length===4)g.lineTo(p[2],p[3]);else g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()};
 if(ex>=2){g.fillStyle=ex===3?'rgba(214,60,50,.34)':'rgba(222,80,60,.2)';for(const x of[66,190]){g.beginPath();g.ellipse(x,160,34,24,0,0,7);g.fill()}g.fillStyle=ink}
 for(const d of[-1,1]){const x=128+d*46,bw=kind==='f'?6:10,by=kind==='o'?78:84;
  if(ex===0)L(bw,x-d*22,by,x,by-9,x+d*24,by+2);
  if(ex===1)L(bw,x-d*22,by-7,x+2*d,by-7,x+d*24,by+9);
  if(ex===2)L(bw,x-d*26,by-2,x,by-14,x+d*24,by+14);
  if(ex===3)L(bw+1,x-d*26,by+10,x,by-8,x+d*24,by+20);
  if(ex===0||ex===1){g.beginPath();g.ellipse(x,118,9.5,ex?8:12,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+3,113,3,0,7);g.fill();g.fillStyle=ink;
   L(5,x-17,ex?109:106,x,ex?103:97,x+17,ex?109:106);if(kind==='f')L(5,x+d*17,106,x+d*23,100)}
  if(ex===1)L(4,x-12,134,x,138,x+12,134);
  if(ex===2){L(7,x-18,120,x,108,x+18,120);L(4,x-13,130,x,134,x+13,130)}
  if(ex===3){L(8,x-d*16,118,x+d*16,106);L(8,x-d*16,118,x+d*16,130)}
  if(kind==='g'){g.lineWidth=6;g.strokeStyle='#26282c';g.beginPath();g.roundRect(x-29,92,58,46,14);g.stroke();g.strokeStyle=ink}}
 if(kind==='g')L(6,113,110,143,110);
 if(kind==='o'){g.globalAlpha=.5;for(const d of[-1,1])L(4,128+d*32,166,128+d*48,182,128+d*48,200);L(4,100,52,128,48,156,52);g.globalAlpha=1}
 if(ex===0)L(7,108,194,128,199,148,194);
 if(ex===1)L(7,110,200,128,191,148,199);
 if(ex===2){L(8,98,200,112,188,128,198);L(8,128,198,144,206,158,192)}
 if(ex===3){g.fillStyle='#fff';g.lineWidth=6;g.beginPath();g.roundRect(98,184,60,24,9);g.fill();g.stroke();for(const x of[113,128,143])L(4,x,186,x,206)}
 if(ex>=2){g.fillStyle='#9fd6ee';g.strokeStyle='#4f9dc0';for(const[x,y]of ex===3?[[34,74],[222,100]]:[[222,76]]){g.lineWidth=4;g.beginPath();g.moveTo(x,y-18);g.quadraticCurveTo(x+14,y+10,x,y+12);g.quadraticCurveTo(x-14,y+10,x,y-18);g.fill();g.stroke()}}
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;return t}
const FM={};for(const k of['m','f','g','o'])FM[k]=[0,1,2,3].map(e=>new MeshStandardMaterial({map:face(k,e),transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
const faceG=(()=>{const g=new SphereGeometry(1.012,16,12,Math.PI*1.5-.95,1.9,.62,1.72);g.scale(.105,.135,.112);g.translate(0,.12,0);return g})(); // -z を向いた、顔だけの曲面

/* ---- 人をつくる ---- */
const SK=['#f0c6a4','#e6b48f','#f3d0b4','#dba67f','#eabf9d'],HR=['#1d1a1b','#2c211d','#3b2a22','#15161b','#4a3226'];
const CO=['#2c3547','#5b5e62','#b08a5b','#7a2f33','#2f4a42','#8a8f98','#c9b79b','#1f2126','#48586f','#a4573c','#d3c7b4','#55432f'],TR=['#23252b','#39404d','#4a4238','#2b2f3a','#6b6459'];
const vm=new MeshStandardMaterial({vertexColors:true,roughness:.86});
function body(o){const q=[],c=o.coat,t=o.pants,d=new Color(c).multiplyScalar(.72).getStyle();
 for(const x of[-.085,.085]){q.push([cap(.072,.62),o.skirt?o.skin:t,x,.42,0,0,0,0,1,1,1]);q.push([S,o.shoe,x,.045,-.04,0,0,0,.062,.05,.13])}
 const hem=o.long?.48:.78;                                    // 上着（すそ→肩）
 q.push([lathe([[0,hem],[.2,hem],[.212,hem+.05],[.185,1.0],[.19,1.18],[.205,1.3],[.17,1.4],[.08,1.455],[0,1.46]],20),c,0,0,0,0,0,0,1.03,1,.72]);
 if(o.skirt&&!o.long)q.push([lathe([[0,.5],[.235,.5],[.17,.86],[0,.86]],18),t,0,0,0,0,0,0,1,1,.75]);
 for(const k of[-1,1]){q.push([cap(.055,.42),c,k*.235,1.12,-.01,.1,0,k*.07]);q.push([S,o.skin,k*.262,.835,-.045,0,0,0,.042,.055,.045]);q.push([lathe([[0,0],[.058,0],[.058,.045],[0,.045]],10),d,k*.257,.87,-.04])}
 q.push([cap(.05,.07),o.skin,0,1.475,0]);
 q.push([new TorusGeometry(.068,.024,6,14),d,0,1.445,0,Math.PI/2+.1,0,0,1,1,1]);
 q.push([new BoxGeometry(.012,.5,.01),d,0,1.1,-.139]);
 if(o.scarf){q.push([new TorusGeometry(.075,.042,8,16),o.scarf,0,1.47,0,Math.PI/2]);q.push([new BoxGeometry(.085,.3,.03),o.scarf,.06,1.3,.15,-.06])}
 if(o.pack){q.push([cap(.13,.2),o.pack,0,1.17,.185,0,0,0,1.05,1,.62]);q.push([cap(.08,.08),new Color(o.pack).multiplyScalar(.75).getStyle(),0,1.07,.265,0,0,Math.PI/2,1,1,.5])}
 if(o.tote){q.push([new BoxGeometry(.05,.27,.28),o.tote,.315,.7,-.03]);q.push([new TorusGeometry(.07,.01,5,14),o.tote,.3,.86,-.03,0,Math.PI/2,0,1,1,1])}
 return merge(q)}
function head(o){const q=[[S,o.skin,0,.12,0,0,0,0,.105,.135,.112],[S,o.skin,0,.108,-.114,0,0,0,.017,.02,.02]],h=o.hair;
 for(const k of[-1,1])q.push([S,o.skin,k*.105,.11,.005,0,0,0,.016,.032,.024]);
 const half=(a,r)=>new SphereGeometry(1,18,12,0,6.2832,0,a);
 if(o.style==='bald'){q.push([new TorusGeometry(.1,.022,6,18,Math.PI*1.25),h,0,.1,.012,Math.PI/2,Math.PI*1.125+Math.PI,0,1,1.1,1.3])}
 else if(o.style==='cap'){q.push([half(1.5),o.hat,0,.145,.004,0,0,0,.116,.128,.124],[S,o.hat,0,.165,-.13,.12,0,0,.085,.012,.08],[S,h,0,.09,.03,0,0,0,.108,.1,.1])}
 else if(o.style==='knit'){q.push([half(1.55),o.hat,0,.15,.006,-.12,0,0,.118,.14,.126],[S,o.hat,0,.3,.02,0,0,0,.034,.034,.034],[S,h,0,.085,.035,0,0,0,.108,.1,.095])}
 else{q.push([half(1.35),h,0,.14,.006,.28,0,0,.116,.134,.126],[S,h,0,.125,.03,0,0,0,.111,.125,.104]);
  if(o.style==='bob')q.push([S,h,0,.06,.03,0,0,0,.125,.13,.1]);
  if(o.style==='long')q.push([cap(.088,.2),h,0,-.03,.055,0,0,0,1.15,1,.62]);
  if(o.style==='bun')q.push([S,h,0,.25,.06,0,0,0,.055,.05,.055]);
  if(o.style==='pony')q.push([cap(.032,.16),h,0,.05,.15,.28])}
 return merge(q)}
function person(i){const f=rng()<.48,old=rng()<.2,o={skin:pick(SK),hair:old?pick(['#9a9a98','#c9c7c2','#77767a']):pick(HR),coat:CO[(i*5+(rng()*3|0))%CO.length],pants:pick(TR),shoe:pick(['#191818','#3a2a20','#e6e3dc','#2a2c33'])};
 o.skirt=f&&rng()<.35;o.long=rng()<.4;if(rng()<.3)o.scarf=pick(['#b8352f','#e2b23c','#3c6d8f','#e9e2d2','#4f7a52']);
 if(rng()<.28)o.pack=pick(['#22252b','#3a5a78','#8a3b2c','#4c5a3a']);else if(rng()<.35)o.tote=pick(['#5a3b28','#1e1f24','#d9cdb4','#96403a']);
 o.hat=pick(['#26324a','#8e3a33','#d8d2c4','#39453a','#d7a53a']);
 o.style=f?pick(['bob','long','bun','pony','knit']):old?pick(['bald','short','cap']):pick(['short','short','short','cap','knit']);
 const g=new Group();g.rotation.order='YXZ';const b=new Mesh(body(o),vm),hd=new Group(),hm=new Mesh(head(o),vm);b.castShadow=hm.castShadow=b.receiveShadow=true;
 const kind=old?'o':f?'f':rng()<.35?'g':'m',fm=new Mesh(faceG,FM[kind][0]);hd.add(hm,fm);const hp=new Group(),nk=new Mesh(undefined,vm);nk.geometry=merge([[cap(.045,.2),o.skin,0,0,0,0,0,Math.PI/2+.25]]);nk.visible=false;hp.add(hd,nk);hp.position.y=1.5;g.add(b,hp);
 return{g,hd,hp,nk,pk:0,fm,kind,h:f?R(.88,.97):R(.96,1.07),w:1,thr:rng(),ph:R(0,6.28),side:R(-.035,.035),ex:0,yaw:0,st:'q',t:0}}

/* ---- 係員 ---- */
function staff(){const navy='#1d2b4f',q=[];const g=new Group();
 const legs=new Mesh(merge([[cap(.078,.6),navy,-.09,.42,-.05,.16],[cap(.078,.6),navy,.09,.43,.2,-.36],[S,'#111',-.09,.045,-.14,0,0,0,.066,.05,.135],[S,'#111',.09,.06,.36,-.3,0,0,.066,.05,.135]]),vm);
 q.push([lathe([[0,-.06],[.2,-.06],[.205,0],[.185,.22],[.2,.4],[.215,.5],[.17,.6],[.08,.655],[0,.66]],20),navy,0,0,0,0,0,0,1.05,1,.72]);
 q.push([lathe([[0,0],[.19,0],[.19,.045],[0,.045]],18),'#0f1420',0,.14,0,0,0,0,1.07,1,.76]);
 for(const k of[-1,1]){q.push([cap(.055,.44),navy,k*.2,.47,-.26,Math.PI/2+.06]);q.push([S,'#fbfbf8',k*.19,.49,-.545,0,0,0,.055,.085,.045]);q.push([lathe([[0,0],[.06,0],[.06,.05],[0,.05]],10),'#fbfbf8',k*.195,.485,-.47,Math.PI/2])}
 q.push([lathe([[0,0],[.066,0],[.066,.1],[0,.1]],14),'#f5c518',.2,.455,-.13,Math.PI/2]);
 q.push([cap(.05,.07),'#e6b48f',0,.68,0]);
 const up=new Group(),m=new Mesh(merge(q),vm);
 const hq=[[S,'#e6b48f',0,.12,0,0,0,0,.105,.135,.112],[S,'#e6b48f',0,.108,-.114,0,0,0,.017,.02,.02],[S,'#1d1a1b',0,.09,.03,0,0,0,.11,.1,.1],
  [lathe([[0,0],[.118,0],[.12,.05],[.145,.085],[.13,.11],[0,.115]],20),navy,0,.165,0,-.08],[lathe([[0,0],[.121,0],[.121,.022],[0,.022]],20),'#f5c518',0,.172,0,-.08],[S,'#0d0f16',0,.165,-.125,.25,0,0,.085,.01,.065]];
 for(const k of[-1,1])hq.push([S,'#e6b48f',k*.105,.11,.005,0,0,0,.016,.032,.024]);
 const hd=new Group(),hm=new Mesh(merge(hq),vm);hd.add(hm,new Mesh(faceG,FM.m[0]));hd.position.y=.7;up.add(m,hd);up.position.y=.8;g.add(legs,up);
 for(const x of[legs,m,hm])x.castShadow=x.receiveShadow=true;return{g,up,hd,legs}}

/* ---- 通路 ---- */
const tex=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(...rep)}return t};
const FONT='"Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif';
function place(sc){
 const add=(g,m,x,y,z,ry=0,rx=0)=>{const a=new Mesh(g,m);a.position.set(x,y,z);a.rotation.set(rx,ry,0);a.receiveShadow=true;sc.add(a);return a};
 const fl=tex(512,512,(g)=>{g.fillStyle='#c6c2b8';g.fillRect(0,0,512,512);for(let i=0;i<2600;i++){g.fillStyle=pick(['#b3aea2','#d6d2c8','#a59f92','#cfc8b8','#bcb6aa']);g.beginPath();g.ellipse(rng()*512,rng()*512,R(1,4),R(1,3),rng()*3,0,7);g.fill()}g.strokeStyle='#a8a296';g.lineWidth=3;g.strokeRect(0,0,512,512)},[14,40]);
 add(new PlaneGeometry(14,40),new MeshStandardMaterial({map:fl,roughness:.55}),0,0,13,0,-Math.PI/2);
 const wl=tex(512,512,g=>{g.fillStyle='#e9e6dc';g.fillRect(0,0,512,512);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=R(-5,5)|0;g.fillStyle=`rgb(${231+v},${228+v},${217+v})`;g.fillRect(x*128+2,y*128+2,124,124)}},[14,1.4]);
 add(new PlaneGeometry(40,4),new MeshStandardMaterial({map:wl,roughness:.35}),-1.9,2,13,Math.PI/2);
 add(new PlaneGeometry(40,.34),new MeshStandardMaterial({color:'#2f5d50',roughness:.5}),-1.89,1.05,13,Math.PI/2);
 add(new BoxGeometry(.06,.14,40),new MeshStandardMaterial({color:'#55564f'}),-1.88,.07,13);
 // 突き当たり: 閉まったシャッター
 const sh=tex(512,512,g=>{for(let y=0;y<512;y+=16){const a=g.createLinearGradient(0,y,0,y+16);a.addColorStop(0,'#aeb4b6');a.addColorStop(.6,'#8f9698');a.addColorStop(1,'#6c7375');g.fillStyle=a;g.fillRect(0,y,512,16)}});
 add(new PlaneGeometry(14,4),new MeshStandardMaterial({map:wl,roughness:.4}),5.1,2,-.92);
 add(new PlaneGeometry(2.3,2.5),new MeshStandardMaterial({map:sh,roughness:.5,metalness:.3}),-.3,1.25,-.9);
 add(new BoxGeometry(2.5,.22,.12),new MeshStandardMaterial({color:'#4b5250'}),-.3,2.55,-.9);
 add(new PlaneGeometry(.62,.44),new MeshBasicMaterial({map:tex(620,440,g=>{g.fillStyle='#fffef8';g.fillRect(0,0,620,440);g.fillStyle='#222';g.textAlign='center';g.font='700 76px '+FONT;g.fillText('本日は',310,180);g.fillText('終了しました',310,300)}),color:'#e8e8e8'}),.38,1.72,-.885);
 // 床の巻き尺
 const tk=tex(128,1024,(g,w,h)=>{g.fillStyle='#f5c518';g.fillRect(0,0,w,h);g.fillStyle='#161616';for(let i=0;i<100;i++){const l=i%10?i%5?28:44:78,y=h-i*h/100;g.fillRect(0,y-(i%10?1.5:3),l,i%10?3:6)}},[1,26]);
 add(new PlaneGeometry(.2,26),new MeshStandardMaterial({map:tk,roughness:.6}),.62,.006,13,0,-Math.PI/2);
 const num=(s,z,k)=>{const a=add(new PlaneGeometry(.26*k,.13*k),new MeshStandardMaterial({map:tex(256,128,g=>{g.fillStyle='#1b1b1b';g.font='800 '+(k>1?104:92)+'px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(s,128,68)}),transparent:true,roughness:.7}),.78+.1*k,.007,z,0,-Math.PI/2);if(z<=3){a.rotation.z=Math.PI/2;a.position.x=.82+.05*k}};
 for(let m=1;m<=25;m++)num(m+'m',m,1.7);for(let c=10;c<100;c+=10)num(''+c,c/100,.5);
 add(new PlaneGeometry(1.1,.05),new MeshStandardMaterial({color:'#d9412f',roughness:.6}),0,.008,-.03,0,-Math.PI/2);
}

function poke(p,to,dt,sz){p.pk+=(to-p.pk)*Math.min(1,dt*16);const k=p.pk;if(k<.01&&!to){if(p.nk.visible){p.nk.visible=false;p.hp.position.set(0,1.5,0);p.hp.scale.z=1}return}
 p.nk.visible=k>.1;p.nk.position.set(-.13*k,-.03,0);p.hp.position.set(.3*k,1.5+.05*k,0);p.hp.scale.z=mix(1,1/Math.max(sz,.004),k)}
export function make(cv){
 const rd=new WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});rd.toneMapping=ACESFilmicToneMapping;rd.toneMappingExposure=1.12;rd.shadowMap.enabled=true;rd.shadowMap.type=PCFSoftShadowMap;
 const sc=new Scene();sc.background=new Color('#cfd3cc');sc.fog=new Fog('#cfd3cc',16,40);
 const cam=new PerspectiveCamera(40,1,.1,70);
 sc.add(new HemisphereLight('#f4f8ff','#a89a86',1.5));const sun=new DirectionalLight('#fff1da',2.5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;sc.add(sun,sun.target);
 place(sc);
 const ps=[...Array(N)].map((_,i)=>person(i));ps.forEach(p=>sc.add(p.g));
 const sf=staff();sc.add(sf.g);
 let q=ps.slice(),out=[],W=1,H=1,T=0,stz=25.4,cz=null,shake=0,Pw=Array(N).fill(0);const v=new Vector3();
 /* 画面に映っている人から選ぶ（列が長いうちは、うしろの数人） */
 const pickNear=()=>{const n=q.length,m=cl(Math.round(2.3/(len/n)),3,n*.55);return cl(Math.floor(n-1-R(.5,m)),0,n-1)};let len=25;
 const api={cam,ps,talker:null,quiet:false,info:()=>rd.info.render,
  size(w,h,dpr){W=w;H=h;rd.setPixelRatio(dpr);rd.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()},
  reset(){q=ps.slice();out=[];ps.forEach(p=>{p.st='q';p.w=1;p.yaw=0;p.g.rotation.set(0,0,0);p.g.position.y=0})},
  /* 列から1人、横へ飛び出す */
  pop(){const k=pickNear(),p=q.splice(k,1)[0];p.st='fly';p.t=0;p.z0=p.g.position.z;p.s0=p.g.scale.z;p.x0=p.g.position.x;p.x1=1.05;p.z1=Math.max(p.z0+.25,.95,len-1.3);out.push(p);shake=1;return p},
  who(k){return q[k===undefined?pickNear():k]},
  /* その人の頭の、画面の中の場所（0〜1） */
  at(p){p.hd.getWorldPosition(v);v.y+=.36;v.project(cam);return[(v.x+1)/2,(1-v.y)/2]},
  /* L 長さ / P がまん / on 押している / mood 0〜3 / view 0=遊び 1=結果 */
  draw(dt,L,P,on,mood,view=0){
   T+=dt;len=L;shake=Math.max(0,shake-dt*3);
   let sum=0;for(const p of q){if(p.w<1)p.w=Math.min(1,p.w+dt*1.6);sum+=p.w}
   const d=L/sum;let z=0;
   for(let i=0;i<q.length;i++){const p=q[i];
    Pw[i]+=(P-Pw[i])*Math.min(1,dt*(26-16*(1-i/N)));const e=Pw[i],sp=d*p.w;z+=sp/2;
    const br=Math.sin(T*1.7+p.ph)*.5+.5,roomy=ss(.3,.5,d),sz=Math.min(1,sp/.44),sq=1-sz;
    const tr=mood>=2?(mood-1)*.006*Math.sin(T*(41+p.thr*17)+p.ph):0;
    p.g.position.set(p.side*(1+sq)+tr,0,z);p.g.scale.set(p.h*(1+.16*sq*(1-e*.35)+.012*br),p.h*(1+.03*sq+e*.05*sq),sz*p.h*(1-.16*e*(1-roomy)-.05*(1-br)*(1-roomy)));
    p.g.rotation.x=-.05*e*roomy;
    const look=p.thr<(mood===0?.05+.12*sq:mood===1?.35:mood===2?.72:1.1),yt=look?-1.45+p.side*6:Math.sin(T*.4+p.ph)*.18;p.yaw+=(yt-p.yaw)*Math.min(1,dt*(5+p.thr*7));p.hd.rotation.y=p.yaw;p.hd.rotation.x=mood>=2?-.1:0;const on1=p===api.talker;poke(p,on1?1:0,dt,sz);if(on1)p.yaw+=(-1.5-p.yaw)*Math.min(1,dt*14);
    const ex=on1&&mood<1?1:on1?[0,0,2,3][mood]:mood>=3?3:mood===2?(p.thr<.75?2:1):mood===1?1:sq>.5?1:p.thr<.3?1:0;if(ex!==p.ex){p.ex=ex;p.fm.material=FM[p.kind][ex]}
    z+=sp/2}
   for(const p of out.slice()){p.t+=dt;const t=p.t,g=p.g;
    if(t<.55){const u=t/.55;g.position.set(mix(p.x0,p.x1,u),1.1*u*(1-u)*2.4,mix(p.z0,p.z1,u));const b=1+.45*Math.exp(-u*3)*Math.sin(u*16);g.scale.set(p.h*(2-b),p.h*b,p.h*mix(p.s0,b,Math.min(1,u*5)));g.rotation.set(0,0,-Math.sin(u*3.14)*.35);p.yaw=mix(p.yaw,-1.2,.2);p.fm.material=FM[p.kind][1];p.ex=1}
    else if(t<1.15){const u=(t-.55)/.6;g.position.y=0;g.scale.set(p.h,p.h*(1-.12*Math.exp(-u*6)*Math.cos(u*14)),p.h);g.rotation.y=-1.25*ss(0,.3,u);g.rotation.x=-.6*Math.sin(Math.min(1,u*1.1)*3.14);p.yaw=mix(p.yaw,0,.2)}
    else{const u=ss(0,1,(t-1.15)/.75),e=L+.1;g.rotation.set(0,mix(-1.25,2.6,Math.min(1,u*3))*(u<.8?1:(1-u)*5),Math.sin(t*22)*.05);g.position.set(mix(p.x1,0,ss(.6,1,u)),Math.abs(Math.sin(t*11))*.05,mix(p.z1,e,Math.min(1,u*1.25)));
     if(t>1.9){p.st='q';p.w=.02;g.rotation.set(0,0,0);out.splice(out.indexOf(p),1);q.push(p)}}
    p.hd.rotation.y=p.yaw;poke(p,0,dt,1)}
   // 係員
   const st=L+.62+(on?0:.1)+(view?.5:0);stz+=(st-stz)*Math.min(1,dt*(view?3:14));sf.g.position.set(0,0,stz);const ln=on?.12+P*.2:.03;sf.up.rotation.x+=(-ln-sf.up.rotation.x)*Math.min(1,dt*10);sf.up.position.z=sf.up.rotation.x*.1;sf.g.position.x=on&&P>.5?Math.sin(T*33)*.004*P:0;sf.hd.rotation.y+=((view?-1.2:0)-sf.hd.rotation.y)*Math.min(1,dt*5);
   // カメラ: 長いうちは後ろのほうから見通し、短くなるほど真横へ回って寄る
   const k=ss(Math.log(7),Math.log(1.3),Math.log(L))<0?0:1-ss(Math.log(1.3),Math.log(7),Math.log(L)),as=cam.aspect,near=Math.max(3.9,(Math.min(L,3)+1.5)/(2*Math.tan(.349)*as)*(as>.5?1.02:.93));
   const z1=L*.5+.42,tx=mix(-.1,0,k),ty=mix(.9,as>.5?1.13:.96,k),tz=mix(L-.75,z1,k),cx=mix(3.5,near*.97,k),cy=mix(2.7,1.75,k),c2=mix(L+4.9,z1+near*.16,k);
   if(!cz)cz=[cx,cy,c2,tx,ty,tz];const f=Math.min(1,dt*5),b=view?k:0;[cx*(1+.2*b),cy+.35*b,c2+.12*b,tx,ty+.42*b,tz+.12*b].forEach((a,i)=>cz[i]+=(a-cz[i])*f);
   const jt=shake*shake*.05+(mood===3?.006:0);cam.position.set(cz[0],cz[1]+jt*Math.sin(T*57),cz[2]+jt*Math.sin(T*49));cam.lookAt(cz[3],cz[4],cz[5]);
   sun.position.set(cz[3]+3.2,6.5,cz[5]+2.2);sun.target.position.set(0,.5,cz[5]);const r=mix(7,2.6,k),sh=sun.shadow.camera;if(Math.abs(sh.right-r)>.2){sh.left=-r;sh.right=r;sh.top=r;sh.bottom=-r;sh.near=.5;sh.far=22;sh.updateProjectionMatrix()}
   if(!api.quiet)rd.render(sc,cam)},
  snapCam(){cz=null}};
 return api}
