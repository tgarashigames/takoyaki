// 蔵の中の形と絵。大人(A)と子ども(C)で同じ形を使い、木の色・さび・ほこりだけを入れ替える。
import * as T from './three.module.min.js';
export const R=1.7,H=2.78;               // 部屋の半分の幅、天井の高さ
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(20070);
const rr=(a,b)=>a+(b-a)*rnd();
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const tex=(c,rep=true)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
const L=s=>window.$L?window.$L(s):s,JA=!window.TGL||window.TGL.lang==='ja';
const MUD='"Shippori Mincho","Hiragino Mincho ProN",serif';

const blobs=(g,w,h,n,cols,a,sz)=>{for(let i=0;i<n;i++){const x=rnd()*w,y=rnd()*h,r=rr(...sz),c=cols[rnd()*cols.length|0];for(const ox of[-w,0,w])for(const oy of[-h,0,h]){if(x+ox+r<0||x+ox-r>w||y+oy+r<0||y+oy-r>h)continue;const q=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,r);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.globalAlpha=rr(...a);g.fillStyle=q;g.fillRect(x+ox-r,y+oy-r,2*r,2*r)}}g.globalAlpha=1};
/* ---- 手がきの質感 ---- */
function noise(g,w,h,n,a,cols){for(let i=0;i<n;i++){g.globalAlpha=rr(.2,1)*a;g.fillStyle=cols[rnd()*cols.length|0];const s=rr(.5,2.2);g.fillRect(rnd()*w,rnd()*h,s,s)}g.globalAlpha=1}
function grain(g,x,y,w,h,base,dark,light,old){ // たて目の木
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=base;g.fillRect(x,y,w,h);
  for(let i=0;i<w*.9;i++){const px=x+rnd()*w,a=rr(-3,3);g.globalAlpha=rr(.05,old?.34:.24);g.strokeStyle=rnd()<.6?dark:light;g.lineWidth=rr(.4,1.8);g.beginPath();g.moveTo(px,y-4);g.bezierCurveTo(px+a,y+h*.3,px-a,y+h*.7,px+a*.6,y+h+4);g.stroke()}
  const k=w>46?(rnd()<.55?1:0)+(rnd()<.3?1:0):0;
  for(let i=0;i<k;i++){const kx=x+rr(.25,.75)*w,ky=y+rr(.1,.9)*h,r=rr(4,9);for(let j=6;j>0;j--){g.globalAlpha=.16;g.strokeStyle=dark;g.lineWidth=1.4;g.beginPath();g.ellipse(kx,ky,r*j*.42,r*j*.8,0,0,7);g.stroke()}g.globalAlpha=.75;g.fillStyle=dark;g.beginPath();g.ellipse(kx,ky,r*.45,r*.7,0,0,7);g.fill()}
  if(old){g.save();g.translate(x,y);blobs(g,w,h,5,['#0e0a08','#b8b2a4'],[.08,.26],[16,h*.16]);g.restore();
    for(let i=0;i<3;i++){g.globalAlpha=.4;g.strokeStyle='#1a110b';g.lineWidth=rr(.6,1.6);const px=x+rnd()*w,py=y+rnd()*h;g.beginPath();g.moveTo(px,py);g.lineTo(px+rr(-2,2),py+rr(30,120));g.stroke()}}
  g.restore();g.globalAlpha=1}
const PAL={A:{wood:['#6d5f50','#2b221b','#9b8d7b'],dark:['#463c33','#17110d','#6f6256'],pale:['#8b7d6b','#4a3e33','#b5a892']},
           C:{wood:['#a87f55','#5c3d24','#d6ad7c'],dark:['#6c4e35','#2c1c10','#9a7451'],pale:['#cda674','#8c6a42','#eed0a0']}};
function woodTex(era,kind){const[c,g]=cv(256,512),p=PAL[era][kind];grain(g,0,0,256,512,p[0],p[1],p[2],era==='A');if(era==='A')noise(g,256,512,900,.35,['#c9c2b3','#1a140f']);return tex(c)}
function plankTex(era,kind,n=4){const[c,g]=cv(512,512),p=PAL[era][kind],w=512/n;
  for(let i=0;i<n;i++){grain(g,i*w,0,w,512,p[0],p[1],p[2],era==='A');g.globalAlpha=rr(0,.2);g.fillStyle=rnd()<.5?'#000':p[2];g.fillRect(i*w,0,w,512);g.globalAlpha=.85;g.fillStyle='#0c0704';g.fillRect(i*w-1.5,0,3.5,512);g.globalAlpha=.25;g.fillStyle=p[2];g.fillRect(i*w+2.5,0,1.5,512)}
  g.globalAlpha=1;if(era==='A')noise(g,512,512,2200,.35,['#cfc8b8','#16100c']);return tex(c)}
function plasterTex(era){const[c,g]=cv(512,512),A=era==='A';g.fillStyle=A?'#a49a86':'#e0cda4';g.fillRect(0,0,512,512);
  blobs(g,512,512,60,A?['#6d6351','#c6beab']:['#c2a672','#f4e6c4'],[.1,.32],[30,130]);
  g.globalAlpha=.5;for(let i=0;i<210;i++){g.strokeStyle=A?'#7d7159':'#c19c5c';g.lineWidth=rr(.5,1.3);const x=rnd()*512,y=rnd()*512,a=rnd()*6.3,l=rr(4,13);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
  noise(g,512,512,2600,.25,A?['#5c5344','#d0c8b4']:['#b99358','#fff2d4']);
  if(A){for(let i=0;i<7;i++){let x=rnd()*512,y=rnd()*512,a=rnd()*6.3;g.globalAlpha=.55;g.strokeStyle='#40372b';g.lineWidth=rr(.8,1.8);g.beginPath();g.moveTo(x,y);for(let j=0;j<16;j++){a+=rr(-.6,.6);x+=Math.cos(a)*13;y+=Math.sin(a)*13;g.lineTo(x,y)}g.stroke()}
    for(let i=0;i<9;i++){const x=rnd()*470,y=rr(10,120),hh=rr(120,330),q=g.createLinearGradient(0,y,0,y+hh);q.addColorStop(0,'rgba(77,61,41,0)');q.addColorStop(.3,'rgba(77,61,41,.16)');q.addColorStop(1,'rgba(77,61,41,0)');g.globalAlpha=1;g.fillStyle=q;const ww=rr(8,34);g.fillRect(x,y,ww,hh);g.fillRect(x+ww*.2,y,ww*.5,hh)}}
  g.globalAlpha=1;return tex(c)}
function earthTex(era){const[c,g]=cv(512,512),A=era==='A';g.fillStyle=A?'#585047':'#7a5c3e';g.fillRect(0,0,512,512);
  blobs(g,512,512,120,['#2b2119',A?'#8d8475':'#a98259'],[.12,.42],[10,90]);
  noise(g,512,512,5200,.5,A?['#332b24','#8f8676','#6b6255']:['#4d3621','#b18d61','#8c6a45']);g.globalAlpha=1;return tex(c)}
function stoneTex(era){const[c,g]=cv(256,256);g.fillStyle='#7d7f7e';g.fillRect(0,0,256,256);noise(g,256,256,5200,.55,['#55585a','#a5a8a6','#8d8f8c','#3e4143']);if(era==='A')for(let i=0;i<14;i++){g.globalAlpha=.16;g.fillStyle='#55603f';g.beginPath();g.ellipse(rnd()*256,rnd()*256,rr(8,40),rr(6,28),0,0,7);g.fill()}g.globalAlpha=1;return tex(c)}
function ironTex(era){const[c,g]=cv(128,128),A=era==='A';g.fillStyle=A?'#5d3b28':'#2c2d31';g.fillRect(0,0,128,128);noise(g,128,128,2600,.7,A?['#8a4a22','#3a2219','#a5612f','#2c2522']:['#3b3d43','#1d1e21','#50535a']);return tex(c)}

/* ---- 材質。era で中身を差しかえる ---- */
// age は 0 が七つのころ、1 が今。木も壁も、明るい所から順に古びていく
const M={},AGE={value:1};
function aging(a,c,o={}){const m=new T.MeshStandardMaterial({map:a,roughness:.92,metalness:0,...o});
  m.onBeforeCompile=s=>{s.uniforms.mapC={value:c};s.uniforms.uAge=AGE;s.fragmentShader='uniform sampler2D mapC;uniform float uAge;\n'+s.fragmentShader.replace('#include <map_fragment>','vec4 cA=texture2D(map,vMapUv),cC=texture2D(mapC,vMapUv);diffuseColor*=mix(cC,cA,smoothstep(0.,1.,clamp(uAge*1.5-.5*cC.g,0.,1.)));')};return m}
function mk(name,f,o={}){M[name]=aging(f('A'),f('C'),o)}
function buildMats(){mk('wood',e=>woodTex(e,'wood'));mk('dark',e=>woodTex(e,'dark'));mk('pale',e=>woodTex(e,'pale'));mk('crate',e=>woodTex(e,'pale'),{color:'#a39482'});
  mk('plank',e=>plankTex(e,'wood',4));mk('darkplank',e=>plankTex(e,'dark',4));mk('door',e=>plankTex(e,'pale',5));mk('plaster',plasterTex,{roughness:1});mk('earth',earthTex,{roughness:1});mk('stone',stoneTex);mk('iron',ironTex,{roughness:.6,metalness:.25})}
function box(w,h,d,mat,x=0,y=0,z=0,dens=1){const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,D=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]],o=rnd(),q=rnd();
  for(let f=0;f<6;f++){const[a,b]=D[f],flip=a>b*1.25;for(let i=f*4;i<f*4+4;i++){let s=u.getX(i)*a*dens,t=u.getY(i)*b*dens;if(flip)[s,t]=[t,s];u.setXY(i,s*1.1+o,t*.62+q)}}
  const m=new T.Mesh(g,typeof mat==='string'?M[mat]:mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
function cyl(r1,r2,h,mat,x=0,y=0,z=0,s=18,open=false){const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,s,1,open),typeof mat==='string'?M[mat]:mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
function decal(w,h,cw,ch,draw,x,y,z,o={}){const[c,g]=cv(cw,ch);draw(g,cw,ch);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex(c,false),transparent:true,roughness:1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,...o}));m.position.set(x,y,z);m.receiveShadow=true;return m}
const G=(...a)=>{const g=new T.Group();a.forEach(x=>x&&g.add(x));return g};
export function rope(pts,mat,r=.011){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'catmullrom',.08);const m=new T.Mesh(new T.TubeGeometry(c,Math.max(12,pts.length*10),r,7),mat);m.castShadow=true;return m}
function ropeTex(old){const[c,g]=cv(64,64);g.fillStyle=old?'#7b6f5c':'#c9a466';g.fillRect(0,0,64,64);g.lineWidth=7;for(let i=-4;i<8;i++){g.strokeStyle=old?'#4b4236':'#8d6a35';g.beginPath();g.moveTo(i*16,64);g.lineTo(i*16+40,0);g.stroke()}const t=tex(c);t.repeat.set(26,2);return t}

export const NAIL=[[.80,1.72],[1.20,1.72],[.80,1.42],[1.20,1.42],[.80,1.12],[1.20,1.12]]; // 左上 右上 左中 右中 左下 右下
export const ROPE_ANS=[4,1,0,5];                       // 左下 右上 左上 右下
export const PEG=[['far','L'],['far','R'],['near','L'],['near','R']];
export const KNOT=[.34,.55,.77,.98,1.16,1.33,1.5,1.68,1.87,2.05,2.24,2.42],knotX=i=>-1.305+.27*(.3+.42*((i*37%10)/10)); // ふしの高さ。七つの背は 4 番めの 1.16
export const BELL_LV=[3,1,5,2,4],BELL_U=[-.62,-.37,-.12,.13,.38];
const LVH=.44;                                          // 光の玉が上がる高さ（一段）

export function build(scene){
  buildMats();const W={M,hot:[],rope};const Z=-R;
  const hot=(id,w,h,d,x,y,z,par)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({visible:false}));m.position.set(x,y,z);m.userData.id=id;(par||scene).add(m);W.hot.push(m);return m};
  // 面ごとの入れ物。中では「前が -z、右が +x」で書けるようにする
  const F=[0,1,2,3].map(i=>{const g=new T.Group();g.rotation.y=-i*Math.PI/2;scene.add(g);return g});W.F=F;
  /* 床・壁・天井 */
  const fl=new T.Mesh(new T.PlaneGeometry(2*R,2*R),M.earth);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;const fu=fl.geometry.attributes.uv;for(let i=0;i<4;i++)fu.setXY(i,fu.getX(i)*1.7,fu.getY(i)*1.7);scene.add(fl);
  const ce=box(2*R,.05,2*R,'darkplank',0,H+.03,0);ce.castShadow=false;scene.add(ce);
  for(const x of[-1.05,0,1.05])scene.add(box(.17,.2,2*R,'dark',x,H-.1,0));
  F.forEach((g,i)=>{
    const wall=(w,h,x,y)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),M.plaster),u=m.geometry.attributes.uv;for(let k=0;k<4;k++)u.setXY(k,(x-w/2+u.getX(k)*w)*.55+i*.31,(y-h/2+u.getY(k)*h)*.55);m.position.set(x,y,Z);m.receiveShadow=true;g.add(m)};
    if(i===0){const[wx,wy,ww,wh]=[1.0,2.2,.56,.44];wall(.85,H,-1.275,H/2);wall(1.3,H-2.05,-.2,(H+2.05)/2);wall(.27,H,.585,H/2);wall(R-wx-ww/2,H,(wx+ww/2+R)/2,H/2);wall(ww,H-wy-wh/2,wx,(H+wy+wh/2)/2);wall(ww,wy-wh/2,wx,(wy-wh/2)/2)}
    else wall(2*R,H,0,H/2);
    if(i!==0){const w=box(2*R,.8,.03,'plank',0,.4,Z+.015);g.add(w);g.add(box(2*R,.05,.05,'dark',0,.82,Z+.025))}
    else{g.add(box(.62,.8,.03,'plank',1.39,.4,Z+.015));g.add(box(.62,.05,.05,'dark',1.39,.82,Z+.025));}
    g.add(box(.17,H,.17,'dark',-R+.07,H/2,Z+.07));
    g.add(box(2*R,.17,.12,'dark',0,H-.28,Z+.06));
  });

  /* 1. 扉の面 */
  {const g=F[0];
   const d=W.door=G();d.position.set(.45,0,Z+.02);g.add(d);
   d.add(box(1.3,2.02,.1,'door',-.65,1.03,.03));for(const y of[.3,1.03,1.76])d.add(box(1.3,.13,.05,'dark',-.65,y,.1));
   for(const y of[.3,1.76])for(let i=0;i<7;i++){const s=new T.Mesh(new T.SphereGeometry(.021,10,6),M.iron);s.position.set(-.1-i*.183,y,.128);d.add(s)}
   d.add(box(.07,.5,.05,'iron',-1.19,1.03,.13));const rg=new T.Mesh(new T.TorusGeometry(.07,.013,8,22),M.iron);rg.position.set(-1.19,.95,.17);d.add(rg);
   g.add(box(.12,2.2,.18,'dark',-.91,1.1,Z+.07));g.add(box(.12,2.2,.18,'dark',.51,1.1,Z+.07));g.add(box(1.54,.14,.2,'dark',-.2,2.14,Z+.08));
   // すきまの光
   const gl=(w,h,x,y)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:'#fff'}));m.position.set(x,y,Z+.155);g.add(m);return m};
   W.crack=[gl(1.3,.016,-.2,.012)];const v=gl(.007,1.96,-.853,1.02);W.crack.push(v);
   hot('door',1.3,2.0,.2,-.2,1.05,Z+.1,g);
   // 背くらべの柱。ふしは12。子どもの背の高さ(0.98)のふしが少し大きい
   const p=box(.27,H,.24,'pale',-1.17,H/2,Z+.12);g.add(p);
   const kn=KNOT;
   g.add(decal(.27,2.2,135,1100,(c,w,h)=>{const Y=y=>h-(y-.3)*500;kn.forEach((y,i)=>{const x=w*(.3+.42*((i*37%10)/10)),r=7;for(let j=5;j;j--){c.globalAlpha=.22;c.strokeStyle='#2c170a';c.lineWidth=2;c.beginPath();c.ellipse(x,Y(y),r*j*.38,r*j*.6,0,0,7);c.stroke()}c.globalAlpha=.9;c.fillStyle='#2b160a';c.beginPath();c.ellipse(x,Y(y),r*.6,r*.85,0,0,7);c.fill()});c.globalAlpha=1},-1.17,1.4,Z+.243));
   W.marks=decal(.27,.5,270,500,(c,w,h)=>{c.strokeStyle='#1d120b';c.fillStyle='#1d120b';c.lineWidth=7;c.lineCap='round';c.font='600 50px '+MUD;for(const[y,t]of[[330,'九つ'],[210,'十']]){c.globalAlpha=.9;c.beginPath();c.moveTo(18,y);c.lineTo(w-22,y+4);c.stroke();c.fillText(L(t),!JA||t.length>1?96:128,y-16)}},-1.17,1.44,Z+.247);g.add(W.marks);
   hot('pillar',.34,1.5,.26,-1.17,1.62,Z+.14,g);hot('below',.36,.72,.28,-1.17,.78,Z+.15,g);
   // 小窓
   const sky=(era)=>{const[c,k]=cv(128,128);const q=k.createLinearGradient(0,0,0,128);if(era==='A'){q.addColorStop(0,'#bfe0f5');q.addColorStop(1,'#fff8e2')}else{q.addColorStop(0,'#ff9a4d');q.addColorStop(.6,'#ffcf7a');q.addColorStop(1,'#ffe9b0')}k.fillStyle=q;k.fillRect(0,0,128,128);k.globalAlpha=.9;for(let i=0;i<46;i++){k.fillStyle=era==='A'?['#c9782c','#a24c1e','#e0a63a'][i%3]:['#6b2f14','#8f4217'][i%2];k.beginPath();k.ellipse(20+rnd()*120,-6+rnd()*46,rr(3,8),rr(2,5),rnd()*3,0,7);k.fill()}return tex(c,false)};
   W.skyT={A:sky('A'),C:sky('C')};W.sky=new T.Mesh(new T.PlaneGeometry(.95,.8),new T.MeshBasicMaterial({map:W.skyT.A}));W.sky.position.set(1.0,2.22,Z-.3);g.add(W.sky);
   for(const[w,h,x,y]of[[.68,.06,1,2.45],[.68,.06,1,1.95],[.06,.56,.69,2.2],[.06,.56,1.31,2.2]])g.add(box(w,h,.13,'dark',x,y,Z+.03));
   const sh=W.shutter=G(box(.55,.43,.03,'plank',0,-.215,0),box(.55,.05,.02,'dark',0,-.08,.024),box(.55,.05,.02,'dark',0,-.35,.024));sh.position.set(1.0,2.415,Z+.03);g.add(sh);
   hot('window',.66,.56,.16,1.0,2.2,Z+.08,g);
   const ring=new T.Mesh(new T.TorusGeometry(.028,.008,8,16),M.iron);ring.position.set(1.0,1.915,Z+.09);ring.rotation.y=Math.PI/2;g.add(ring);
   W.nails=NAIL.map(([x,y],i)=>{const n=cyl(.011,.011,.1,'iron',x,y,Z+.05,8);n.rotation.x=Math.PI/2;const hd=cyl(.02,.02,.012,'iron',x,y,Z+.1,10);hd.rotation.x=Math.PI/2;g.add(n,hd);return n});
   hot('nails',.66,.9,.1,1.0,1.42,Z+.05,g);
   // 縄がすれたあと（大人だけ）
   W.groove=decal(.62,.95,496,760,(c,w,h)=>{const P=([x,y])=>[(x-.69)*800,(1.9-y)*800];const pts=[[1.0,1.9],...ROPE_ANS.map(i=>NAIL[i])].map(P);c.lineCap=c.lineJoin='round';
     for(const[lw,al,co,dy]of[[21,.20,'#2b2014',0],[12,.42,'#2f2115',0],[6,.5,'#190f08',-2],[3,.4,'#f6ecd4',7]]){c.lineWidth=lw;c.globalAlpha=al;c.strokeStyle=co;for(let i=0;i<4;i++){const[a,b]=[pts[i],pts[i+1]];c.beginPath();c.moveTo(a[0],a[1]+dy);const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2+6;c.quadraticCurveTo(mx,my+dy,b[0],b[1]+dy);c.stroke()}}
     c.globalCompositeOperation='destination-out';c.globalAlpha=.6;for(let i=0;i<420;i++){c.beginPath();c.arc(rnd()*w,rnd()*h,rr(1,4.5),0,7);c.fill()}},1.0,1.425,Z+.006);g.add(W.groove);
   {const q=aging(ropeTex(1),ropeTex(0),{roughness:1});W.ropeMat={A:q,C:q}}
   W.ropeHolder=G();g.add(W.ropeHolder)}

  // 戸が20年あいていたしるし：外から入ってきた蔦、日に焼けた壁、落ち葉
   {const iv=W.ivy=G();F[0].add(iv);W.leaves=[];const st=new T.MeshStandardMaterial({color:'#5a4630',roughness:1}),lf=['#55702f','#6d8436','#88542a'].map(c=>new T.MeshStandardMaterial({map:leafTex(),color:c,transparent:true,alphaTest:.5,roughness:.9,side:2}));
    W.vines=[[[1.26,1.99,Z-.1],[1.27,2.0,Z+.05],[1.35,1.94,Z+.11],[1.42,1.76,Z+.05],[1.37,1.55,Z+.04],[1.46,1.34,Z+.04],[1.41,1.12,Z+.04],[1.5,.9,Z+.05]],[[.76,1.99,Z-.1],[.74,2.01,Z+.06],[.66,2.0,Z+.12],[.62,2.14,Z+.09],[.66,2.32,Z+.11],[.6,2.47,Z+.1]],[[1.28,2.02,Z-.1],[1.3,2.1,Z+.08],[1.36,2.26,Z+.1],[1.46,2.4,Z+.05],[1.58,2.44,Z+.05]]].map((pp,q)=>{const c=new T.CatmullRomCurve3(pp.map(a=>new T.Vector3(...a))),m=rope(pp,st,.0055);iv.add(m);const n=[17,9,9][q];for(let i=0;i<n;i++){const t=(i+.6)/n,o=c.getPoint(t),l=new T.Mesh(new T.PlaneGeometry(1,1),lf[i%5===4?2:i%2]);l.position.set(o.x+rr(-.045,.045),o.y+rr(-.03,.03),o.z+rr(.012,.05));l.rotation.set(rr(-.5,.3),rr(-.6,.6),rr(-.9,.9));l.userData={s:rr(.075,.125),t};l.castShadow=true;iv.add(l);W.leaves.push(l)}return[m,m.geometry.index.count]});
    W.fallen=G();scene.add(W.fallen);const fm=['#a5571f','#7c4a22','#b98433'].map(c=>new T.MeshStandardMaterial({map:leafTex(),color:c,transparent:true,alphaTest:.5,roughness:1,side:2}));for(let i=0;i<22;i++){const l=new T.Mesh(new T.PlaneGeometry(.09,.09),fm[i%3]);l.position.set(rr(.55,1.5),.012+rnd()*.012,rr(-1.5,-.35));l.rotation.set(-Math.PI/2+rr(-.25,.25),rr(-.2,.2),rnd()*6);l.receiveShadow=true;W.fallen.add(l)}}

  /* 2. 棚の面 */
  {const g=F[1],sz=Z+.21;
   for(const x of[-1.12,1.12]){g.add(box(.07,2.2,.07,'dark',x,1.1,Z+.05));g.add(box(.07,2.2,.07,'dark',x,1.1,Z+.39))}
   for(const y of[.34,.95])g.add(box(2.24,.045,.42,'wood',0,y,sz));
   // いちばん上は、すのこ。下から箱の底が見える
   g.add(box(2.24,.04,.05,'wood',0,1.5,Z+.39));g.add(box(2.24,.04,.05,'wood',0,1.5,Z+.05));for(const x of[-.95,-.62,.62,.95])g.add(box(.22,.03,.4,'wood',x,1.505,sz));
   const b=W.box=G();b.position.set(0,1.53,sz+.01);g.add(b);const[w,h,d]=[.62,.2,.40];
   b.add(box(w,.02,d,'pale',0,.01,0),box(w,h,.02,'pale',0,h/2,d/2),box(w,h,.02,'pale',0,h/2,-d/2),box(.02,h,d,'pale',-w/2,h/2,0),box(.02,h,d,'pale',w/2,h/2,0));
   for(const x of[-.29,.29])b.add(box(.05,h+.01,d+.012,'dark',x,h/2,0));
   b.add(box(.1,.07,.01,'iron',0,h-.03,d/2+.012));
   W.lid=G(box(w+.03,.03,d+.03,'pale',0,.015,(d+.03)/2));W.lid.position.set(0,h,-d/2-.015);b.add(W.lid);
   W.kanji=decal(w,d,620,400,(c,W_,H_)=>{c.textAlign='center';c.textBaseline='middle';for(const[t,x,y]of[['一',92,92],['三',424,92],['五',532,92],['四',92,312],['二',532,312]]){c.globalAlpha=.55;c.fillStyle='#241709';c.beginPath();c.arc(x,y,47,0,7);c.fill();c.globalAlpha=.9;c.lineWidth=5;c.strokeStyle='#120a04';c.beginPath();c.arc(x,y,47,0,7);c.stroke();c.globalAlpha=.5;c.lineWidth=2.5;c.strokeStyle='#f3e4c4';c.beginPath();c.arc(x+1,y+3,49,.2,2.9);c.stroke();
     c.font='600 68px '+MUD;c.globalAlpha=1;c.strokeStyle=c.fillStyle='#f0dfb8';c.lineWidth=3.5;c.strokeText(L(t),x,y+2);c.fillText(L(t),x,y+2)}
     c.globalAlpha=.5;c.strokeStyle='#150c06';c.lineWidth=3;c.strokeRect(18,16,W_-36,H_-32)},0,.0335,(d+.03)/2);W.kanji.rotation.x=-Math.PI/2;W.lid.add(W.kanji);
   W.dust=decal(w+.02,d+.02,310,200,(c,a,b2)=>{c.fillStyle='#a9a294';c.globalAlpha=.97;c.fillRect(0,0,a,b2);c.globalAlpha=1;noise(c,a,b2,3000,.6,['#c8c2b4','#8b8475','#b9b2a2'])},0,.036,(d+.03)/2);W.dust.rotation.x=-Math.PI/2;W.lid.add(W.dust);
   W.cylInBox=G(cyl(.045,.045,.26,new T.MeshStandardMaterial({color:'#b08a3c',metalness:.6,roughness:.45}),0,.07,.02,24));W.cylInBox.children[0].rotation.z=Math.PI/2;b.add(W.cylInBox);hot('cylinder',.34,.16,.2,0,.1,.02,b);
   // 底の棒
   W.pegs=PEG.map(([f,s],i)=>{const x=s==='L'?-.22:.22,z=f==='far'?-.13:.13;const p=G(cyl(.03,.03,.1,'wood',0,-.05,0,16),cyl(.033,.033,.012,'dark',0,-.1,0,16));p.position.set(x,0,z);b.add(p);hot('peg'+i,.2,.16,.17,x,-.05,z,b);return p});
   hot('box',w+.06,.34,d+.06,0,.12,0,b);
   // ふたが20年あいていたしるし：くもの巣と、箱の中のほこり
   W.boxOld=G();b.add(W.boxOld);{const wm=new T.MeshBasicMaterial({map:webTex(),transparent:true,opacity:.6,depthWrite:false,side:2}),m=new T.Mesh(new T.PlaneGeometry(.27,.27),wm);m.position.set(-.17,h+.13,-d/2+.06);m.rotation.set(0,.5,0);m.scale.y=-1;W.boxOld.add(m);const q=decal(w-.05,d-.05,300,180,(c,a,b2)=>{const g2=c.createRadialGradient(150,90,40,150,90,170);g2.addColorStop(0,'rgba(170,163,147,.55)');g2.addColorStop(1,'rgba(185,178,162,.95)');c.fillStyle=g2;c.fillRect(0,0,a,b2);noise(c,a,b2,2400,.5,['#cfc9bb','#8b8475'])},0,.024,0);q.rotation.x=-Math.PI/2;W.boxOld.add(q)}
   // 瓶が5本。子どものほうは中身がある
   W.liquid=[];W.vins=[];const glass=['#5d7f63','#6a4a2c','#8a7a3c','#4c6f86','#6d6a3a'];
   for(let i=0;i<5;i++){const x=[-.9,-.71,-.52,.57,.8][i],bm=new T.MeshStandardMaterial({color:glass[i],transparent:true,opacity:.62,roughness:.18,metalness:.05}),bt=G(cyl(.062,.066,.24,bm,0,.12,0),cyl(.024,.058,.06,bm,0,.27,0),cyl(.023,.023,.07,bm,0,.33,0),cyl(.027,.024,.035,'dark',0,.375,0));bt.position.set(x,.974,Z+.2);g.add(bt);W.vins.push(bt);
     const lq=cyl(.056,.06,.2,new T.MeshStandardMaterial({color:['#e8d9a0','#14110f','#8a3f1c','#e0b73c','#b9822e'][i],roughness:.25}),0,.105,0);bt.add(lq);W.liquid.push(lq);
     const lab=k=>{const[c,g2]=cv(340,480);g2.scale(4,4);g2.fillStyle='#e9dfc4';g2.fillRect(4,4,77,112);g2.globalAlpha=.3;noise(g2,85,120,200,.6,['#8c7b55']);g2.globalAlpha=1;g2.fillStyle=g2.strokeStyle='#241710';if(k&&!JA){g2.textAlign='center';const q=L(['酢','墨','柿渋','松やに','椿油'][i]).split('\n'),z=i===4?15:q.length>1?15:19,y0=i===4?28:66-(q.length-1)*10;g2.font='600 '+z+'px '+MUD;q.forEach((t,j)=>g2.fillText(t,42.500,y0+j*(z+2),72));if(i===4){g2.font='600 8.5px '+MUD;L('刃物のさび止め\nばあさんは髪に使う').split('\n').forEach((t,j)=>g2.fillText(t,42.500,y0+34+j*13,72))}}else if(k&&i===4){g2.textAlign='center';g2.font='600 24px '+MUD;[...'椿油'].forEach((t,j)=>g2.fillText(t,61,36+j*27));g2.font='600 10px '+MUD;[...'ばあさんは髪に使う'].forEach((t,j)=>g2.fillText(t,18,19+j*11));[...'刃物のさび止め'].forEach((t,j)=>g2.fillText(t,35,19+j*11))}else if(k){g2.font='600 '+(i===3?25:27)+'px '+MUD;g2.textAlign='center';[...['酢','墨','柿渋','松やに','椿油'][i]].forEach((t,j,q)=>g2.fillText(t,42,(q.length>2?40:q.length>1?52:70)+j*(q.length>2?30:34)))}else{g2.lineWidth=3;for(let j=0;j<(i<2?1:2);j++){g2.beginPath();for(let a=0;a<16;a++){g2[a?'lineTo':'moveTo'](42+Math.sin(a*2.3+i)*(16-a*.3),(i<2?52:34)+j*38+Math.cos(a*1.7+i*2)*14)}g2.stroke()}}return tex(c,false)};
     const lm=new T.Mesh(new T.PlaneGeometry(.085,.12),aging(lab(1),lab(0),{roughness:1,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));lm.position.set(0,.13,.068);bt.add(lm);hot('vin'+i,.17,.44,.2,x,1.18,Z+.24,g)}
   hot('bottles',1.9,.46,.3,0,1.18,Z+.22,g);
   // まわりの道具
   const jar=(x,y,r,h,co)=>{const pts=[[0,0],[r*.62,0],[r,h*.45],[r*.9,h*.75],[r*.5,h*.92],[r*.56,h]].map(p=>new T.Vector2(...p));const m=new T.Mesh(new T.LatheGeometry(pts,22),new T.MeshStandardMaterial({color:co,roughness:.55,side:2}));m.position.set(x,y,sz);m.castShadow=m.receiveShadow=true;g.add(m)};
   jar(-.84,1.52,.13,.3,'#4a3426');g.add(box(.36,.22,.32,'dark',.82,1.63,sz));g.add(box(.3,.13,.28,'wood',.8,1.805,sz));
   g.add(box(.5,.26,.34,'wood',-.78,.49,sz));g.add(box(.42,.2,.3,'dark',.8,.46,sz));jar(.32,.362,.11,.25,'#6a5a48');
   W.slab=box(.52,.03,.2,'pale',-.14,.385,sz+.06);W.slab.rotation.y=.12;g.add(W.slab);hot('low',1.9,.44,.4,0,.52,sz,g);
   g.add(box(.7,.2,.38,'wood',-.55,.1,sz),box(.6,.24,.36,'dark',.5,.12,sz));}

  /* 3. 机の面 */
  {const g=F[2],z=Z+.28;
   g.add(box(1.2,.05,.52,'wood',.32,.7,z));for(const x of[-.22,.86])for(const q of[-.2,.2])g.add(box(.06,.68,.06,'dark',x,.34,z+q));g.add(box(1.1,.16,.44,'wood',.32,.59,z));
   for(const x of[.04,.6]){g.add(box(.5,.12,.02,'pale',x,.59,z+.23));const k=cyl(.014,.014,.03,'iron',x,.59,z+.25,10);k.rotation.x=Math.PI/2;g.add(k)}
   W.deskC=G();g.add(W.deskC);const pen=cyl(.008,.008,.2,new T.MeshStandardMaterial({color:'#2f7a4a'}),.2,.734,z+.06,8);pen.rotation.z=Math.PI/2;pen.rotation.y=.5;W.deskC.add(pen);
   for(let i=0;i<26;i++){const s=box(rr(.015,.04),.006,rr(.008,.014),'pale',rr(.35,.72),.73,z+rr(-.1,.16));s.rotation.set(rr(-.4,.4),rr(0,3),rr(-.4,.4));W.deskC.add(s)}
   W.deskA=decal(1.14,.46,570,230,(c,a,b)=>{noise(c,a,b,2600,.5,['#b9b2a2','#cfc8ba']);c.clearRect(130,70,120,90)},.32,.7275,z);W.deskA.rotation.x=-Math.PI/2;g.add(W.deskA);
   hot('desk',1.2,.5,.56,.32,.66,z,g);
   // 机と壁のすきま
   g.add(box(.44,2.3,.42,'darkplank',1.36,1.15,Z+.21));g.add(box(.02,2.2,.43,'dark',1.145,1.12,Z+.22));
   W.stick=G(cyl(.021,.024,1.42,'pale',0,.71,0,10));W.stick.position.set(1.04,0,Z+.17);W.stick.rotation.z=.2;g.add(W.stick);hot('gap',.46,1.6,.5,.95,.8,Z+.3,g);
   // ばあちゃんの鏡台
   const k=G(box(.46,.3,.34,'dark',0,.15,0),box(.5,.03,.38,'wood',0,.31,0),box(.03,.5,.03,'dark',-.2,.56,-.06),box(.03,.5,.03,'dark',.2,.56,-.06));for(const x of[-.11,.11])k.add(box(.19,.12,.01,'wood',x,.17,.175));
   W.mirMat=new T.MeshStandardMaterial({color:'#9fb0b4',roughness:.15,metalness:.55});const mi=new T.Mesh(new T.CircleGeometry(.17,36),W.mirMat);mi.scale.y=1.28;mi.position.set(0,.6,-.03);const mf=new T.Mesh(new T.TorusGeometry(.175,.016,10,40),M.dark);mf.scale.y=1.28;mf.position.set(0,.6,-.03);k.add(mi,mf);
   W.comb=G(box(.13,.04,.012,new T.MeshStandardMaterial({color:'#b0512a',roughness:.4}),0,.035,0));for(let i=0;i<11;i++)W.comb.add(box(.006,.035,.008,new T.MeshStandardMaterial({color:'#b0512a'}),-.055+i*.011,0,0));W.comb.position.set(.05,.335,.1);W.comb.rotation.x=-1.35;k.add(W.comb);
   k.position.set(-.84,0,Z+.24);k.rotation.y=.14;g.add(k);hot('mirror',.56,1.05,.42,-.84,.52,Z+.24,g);
   // 壁のもの
   const hat=new T.Mesh(new T.ConeGeometry(.23,.13,28,1,true),new T.MeshStandardMaterial({color:'#b99757',roughness:1,side:2}));hat.rotation.x=Math.PI/2;hat.position.set(.02,1.62,Z+.08);hat.castShadow=true;g.add(hat);
   g.add(rope([[.5,1.92,Z+.03],[.43,1.6,Z+.05],[.5,1.36,Z+.06],[.6,1.34,Z+.06],[.66,1.6,Z+.05],[.53,1.92,Z+.03]],M.pale,.016));
   g.add(box(1.15,.05,.06,'dark',.3,1.94,Z+.03))}

  /* 4. 長持の面 */
  {const g=F[3],z=Z+.33;
   g.add(box(1.26,.5,.52,'plank',-.3,.33,z),box(1.32,.1,.58,'wood',-.3,.05,z));W.chestLid=G(box(1.34,.09,.6,'wood',0,.045,.3));W.chestLid.position.set(-.3,.58,z-.3);g.add(W.chestLid);W.strap=aging(ironTex('A'),ironTex('C'),{roughness:.6,metalness:.25});
   for(const x of[-.86,-.3,.26]){g.add(box(.07,.52,.012,'iron',x,.33,z+.267));W.chestLid.add(box(.075,.1,.63,W.strap,x+.3,.047,.3))}
   g.add(box(.16,.17,.03,'iron',-.3,.52,z+.29));W.lock=G(box(.11,.1,.045,'iron',0,0,0));const sk=new T.Mesh(new T.TorusGeometry(.036,.009,8,16,Math.PI),M.iron);sk.position.y=.05;W.lock.add(sk);W.lock.position.set(-.3,.42,z+.33);g.add(W.lock);
   {const tg=k=>{const[c,x]=cv(300,210);x.fillStyle=k?'#d8c9a2':'#efe3c2';x.fillRect(6,6,288,198);x.globalAlpha=.3;noise(x,300,210,k?900:300,1.2,['#7d6840','#a08a5c']);x.globalAlpha=1;x.strokeStyle='#5a4526';x.lineWidth=4;x.strokeRect(14,14,272,182);x.fillStyle=x.strokeStyle='#1d130b';if(k){x.textAlign='center';x.font='800 92px '+MUD;x.fillText(L('長持'),150,JA?148:136,250);if(JA){x.font='600 27px '+MUD;x.fillText('な が も ち',150,52)}}else{x.lineWidth=8;x.lineCap='round';for(const X of[92,206]){x.beginPath();for(let a=0;a<22;a++)x[a?'lineTo':'moveTo'](X+Math.sin(a*2.1+X)*(44-a),104+Math.cos(a*1.7+X)*(58-a*1.4));x.stroke()}}return tex(c,false)};const m=new T.Mesh(new T.PlaneGeometry(.4,.28),aging(tg(1),tg(0),{roughness:1,polygonOffset:true,polygonOffsetFactor:-3}));m.position.set(-.58,.37,z+.272);m.receiveShadow=true;g.add(m);W.tag=m}
   hot('chest',1.36,.72,.66,-.3,.36,z,g);
   // 鈴の梁
   g.add(box(1.4,.09,.09,'dark',-.12,2.2,Z+.5));g.add(box(.07,.07,.5,'dark',-.76,2.2,Z+.25),box(.07,.07,.5,'dark',.52,2.2,Z+.25));
   W.bellMat={A:new T.MeshStandardMaterial({map:ironTex('A'),roughness:.9,side:2}),C:new T.MeshStandardMaterial({side:2,color:'#e2b23e',metalness:.55,roughness:.32,emissive:'#3a2400'})};
   W.bells=BELL_U.map((x,i)=>{const pts=[[0,0],[.035,-.006],[.056,-.03],[.06,-.07],[.072,-.105],[.064,-.105],[.05,-.07]].map(p=>new T.Vector2(...p));const b=new T.Mesh(new T.LatheGeometry(pts,24),W.bellMat.A);b.castShadow=true;const cl=new T.Mesh(new T.SphereGeometry(.016,10,8),M.iron);cl.position.y=-.1;const s=G(b,cl,cyl(.006,.006,.07,'pale',0,.03,0,6));s.position.set(x,2.09,Z+.5);g.add(s);hot('bell'+i,.24,.34,.26,x,2.05,Z+.5,g);return s});
   // 2階への口。右の天井
   const hx=.84,hz=Z+.66;for(const[w,d,x,q]of[[.86,.07,hx,hz-.44],[.86,.07,hx,hz+.44],[.07,.95,hx-.42,hz],[.07,.95,hx+.42,hz]])g.add(box(w,.13,d,'dark',x,H-.03,q));
   W.upper=new T.Mesh(new T.PlaneGeometry(.78,.82),new T.MeshBasicMaterial({map:upTex()}));W.upper.rotation.x=Math.PI/2;W.upper.position.set(hx,H-.004,hz);g.add(W.upper);
   W.hatch=G(box(.77,.04,.8,'plank',0,0,.4));W.hatch.position.set(hx,H-.06,hz-.4);g.add(W.hatch);
   W.ladder=G();const LL=2.86;for(const x of[-.22,.22])W.ladder.add(box(.055,LL,.05,'pale',x,LL/2,0));W.steps=[];for(let i=0;i<9;i++){const s=box(.42,.035,.075,'pale',0,.24+i*.3,.01);W.ladder.add(s);W.steps.push(s)}
   W.towel=new T.Mesh(new T.PlaneGeometry(.2,.42,6,10),new T.MeshStandardMaterial({map:towelTex(),color:'#9c968a',roughness:1,side:2}));{const a=W.towel.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin(a.getX(i)*40)*.008+(a.getY(i)>.19?-.02:0))}W.towel.position.set(-.06,.24+4*.3-.19,.055);W.towel.castShadow=true;W.ladder.add(W.towel);
   W.ladder.position.set(hx,0,Z+.98);W.ladder.rotation.x=-.14;g.add(W.ladder);
   hot('hatch',.9,.5,.95,hx,H-.15,hz,g);W.hLadder=hot('ladder',.6,2.4,.4,hx,1.2,Z+.85,g);
   // 光の玉と、高さの目もり
   const gt=glowTex();W.orbs=BELL_U.map(x=>{const s=new T.Sprite(new T.SpriteMaterial({map:gt,color:'#ffd873',transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));s.scale.setScalar(.2);s.position.set(x,1,Z+.55);g.add(s);return s});
   W.scale=[1,2,3,4,5].map(l=>{const m=new T.Mesh(new T.PlaneGeometry(1.26,.007),new T.MeshBasicMaterial({color:'#ffe2a0',transparent:true,opacity:0,depthWrite:false}));m.position.set(-.12,1.02+l*.155,Z+.44);g.add(m);return m});W.orbY=l=>1.02+l*.155;
   // 床の大きな石
   const st=W.stone=new T.Mesh(new T.CylinderGeometry(.34,.37,.07,9),M.stone);st.scale.z=.78;st.position.set(-.1,.02,-.28);st.rotation.y=.4;st.receiveShadow=st.castShadow=true;g.add(st);
   for(let i=0;i<4;i++){const a=.785+i*1.571,m=new T.Mesh(new T.CircleGeometry(.055,14),new T.MeshBasicMaterial({color:'#120c07'}));m.rotation.x=-Math.PI/2;m.position.set(-.1+Math.cos(a)*.41,.004,-.28+Math.sin(a)*.33);g.add(m)}
   W.gaps=[0,1,2,3].map(i=>[-.1+Math.cos(.785+i*1.571)*.41,-.28+Math.sin(.785+i*1.571)*.33]);hot('stone',.66,.14,.5,-.1,.06,-.28,g)}

  /* 影のにじみ（ものの足もと・部屋のすみ） */
  const blob=(w,d,x,z,a=.6,par=scene)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:W.ao||(W.ao=aoTex()),transparent:true,opacity:a,depthWrite:false,color:'#000'}));m.rotation.x=-Math.PI/2;m.position.set(x,.006,z);par.add(m)};
  blob(3,1.1,0,Z+.24,.75,F[1]);blob(1.7,1.1,.35,Z+.3,.7,F[2]);blob(.9,.8,-.84,Z+.25,.7,F[2]);blob(1.9,1.2,-.3,Z+.34,.75,F[3]);blob(3.6,.7,0,Z+.05,.6,F[0]);
  F.forEach(g=>{const m=new T.Mesh(new T.PlaneGeometry(2*R,.9),new T.MeshBasicMaterial({map:W.edge||(W.edge=edgeTex()),transparent:true,opacity:.62,depthWrite:false,color:'#000'}));m.position.set(0,H-.45,Z+.012);g.add(m);for(const s of[-1,1]){const q=new T.Mesh(new T.PlaneGeometry(H,.8),m.material);q.rotation.z=-s*Math.PI/2;q.position.set(s*(R-.4),H/2,Z+.011);g.add(q)}});
  // くもの巣（大人だけ）
  W.webs=G();scene.add(W.webs);const wt=webTex();for(const[f,x,y,s]of[[0,-1.38,2.28,.5],[1,1.3,2.25,.55],[2,-1.3,2.25,.6],[3,-1.25,2.3,.5]]){const m=new T.Mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({map:wt,transparent:true,opacity:.34,depthWrite:false,side:2}));m.position.set(x,y,Z+.2);m.scale.x=x>0?-1:1;const q=new T.Group();q.rotation.y=-f*Math.PI/2;q.add(m);W.webs.add(q)}

  W.petal=petalTex();
  /* あかり */
  W.hemi=new T.HemisphereLight('#8ea0b8','#2a211a',.5);scene.add(W.hemi);
  W.sun=new T.SpotLight('#ffe6b8',0,9,.34,.35,.6);W.sun.position.set(1.95,4.15,-4.05);W.sun.target.position.set(.35,.35,.35);W.sun.castShadow=true;W.sun.shadow.mapSize.set(1024,1024);W.sun.shadow.camera.near=1;W.sun.shadow.camera.far=8;W.sun.shadow.bias=-.0012;W.sun.shadow.normalBias=.02;scene.add(W.sun,W.sun.target);
  W.bounce=new T.PointLight('#ffdca6',0,6,1.2);W.bounce.position.set(.5,.75,.2);scene.add(W.bounce);
  W.crackL=new T.PointLight('#ffe9c4',1,3.4,1.4);W.crackL.position.set(.55,.42,Z+.5);scene.add(W.crackL);
  W.fill=new T.PointLight('#a9bdd6',.5,5,1);W.fill.position.set(0,1.9,0);scene.add(W.fill);
  // 光のすじ
  W.shaft=shaft();scene.add(W.shaft);
  // 窓が開いてすぐの低い日。まっすぐ棚の箱に当たる。箱が開いたころには日が動いて、床の石のそばに落ちる
  W.beam=new T.SpotLight('#ffe9c2',0,7,.21,1,0);W.beam.position.set(.55,2.42,-2.05);W.beam.target.position.set(1.28,1.67,-.08);scene.add(W.beam,W.beam.target);
  W.shaft2=shaft(new T.Vector3(.98,2.2,-R),new T.Vector3(1.26,1.66,.12),[.24,.2],[.2,.15]);scene.add(W.shaft2);
  // 窓が開くまで、蔵の明かりは扉のすきまからもれる光だけ
  W.doorL=new T.SpotLight('#f6e6c6',0,5,.8,.7,0);W.doorL.position.set(.06,1.55,.25);W.doorL.target.position.set(.06,1.42,-R);scene.add(W.doorL,W.doorL.target);W.postL=new T.PointLight('#f6e6c6',0,1.3,.8);W.postL.position.set(-.6,1.5,-R+.72);scene.add(W.postL);
  const pg=new T.BufferGeometry(),n=90,pp=new Float32Array(n*3);W.pd=[];for(let i=0;i<n;i++){const k=rnd();W.pd.push([k,rr(-.24,.24),rr(-.22,.22),rnd()*9]);}pg.setAttribute('position',new T.BufferAttribute(pp,3));W.dustP=new T.Points(pg,new T.PointsMaterial({map:gt2(),size:.022,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,color:'#fff0cf'}));W.dustP.frustumCulled=false;scene.add(W.dustP);
  // さわった所の光
  W.touch=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:'#fff2c0',transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,opacity:0}));W.touch.renderOrder=9;scene.add(W.touch);
  W.addHot=hot;return W}
export{box,cyl,decal,G,tex,cv,noise,rr,rnd,M,aging,grain,MUD,leafTex,webTex,glowTex,blobs,st as step,mixC};
function glowTex(){const[c,g]=cv(128,128),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.18,'rgba(255,255,255,.85)');q.addColorStop(.45,'rgba(255,255,255,.22)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return tex(c,false)}
const gt2=glowTex;
function upTex(){const[c,g]=cv(256,256);g.fillStyle='#1a130c';g.fillRect(0,0,256,256);const q=g.createRadialGradient(150,110,4,130,128,170);q.addColorStop(0,'#c9b17a');q.addColorStop(.5,'#6b5836');q.addColorStop(1,'rgba(26,19,12,0)');g.fillStyle=q;g.fillRect(0,0,256,256);g.fillStyle='rgba(18,12,7,.88)';for(const x of[18,92,166,240])g.fillRect(x,0,15,256);g.fillRect(0,64,256,20);return tex(c,false)}
function leafTex(){const[c,g]=cv(64,64);g.fillStyle='#fff';g.beginPath();g.moveTo(32,62);g.bezierCurveTo(10,58,2,44,8,34);g.lineTo(3,20);g.lineTo(19,22);g.lineTo(32,2);g.lineTo(45,22);g.lineTo(61,20);g.lineTo(56,34);g.bezierCurveTo(62,44,54,58,32,62);g.fill();g.strokeStyle='rgba(60,60,30,.45)';g.lineWidth=2;for(const[x,y]of[[32,6],[8,24],[56,24]]){g.beginPath();g.moveTo(32,60);g.lineTo(x,y);g.stroke()}return tex(c,false)}
function petalTex(){const[c,g]=cv(64,64);g.fillStyle='#fff';g.beginPath();g.moveTo(32,60);g.bezierCurveTo(8,44,8,18,24,5);g.lineTo(32,14);g.lineTo(40,5);g.bezierCurveTo(56,18,56,44,32,60);g.fill();return tex(c,false)}
function towelTex(){const[c,g]=cv(64,128);g.fillStyle='#b9b4a2';g.fillRect(0,0,64,128);g.fillStyle='#4f6a80';g.fillRect(0,92,64,6);g.fillRect(0,102,64,14);g.globalAlpha=.3;for(let i=0;i<300;i++){g.fillStyle=rnd()<.5?'#8a8572':'#d8d3c2';g.fillRect(rnd()*64,rnd()*128,2,2)}g.globalAlpha=1;return tex(c,false)}
function aoTex(){const[c,g]=cv(128,128),q=g.createRadialGradient(64,64,8,64,64,64);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.6,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return tex(c,false)}
function edgeTex(){const[c,g]=cv(8,128),q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.35,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,8,128);return tex(c,false)}
function webTex(){const[c,g]=cv(256,256);g.strokeStyle='#fff';g.lineWidth=1.1;const a=[0,.28,.55,.83,1.12,1.4,1.57],P=(t,r)=>[Math.sin(t)*r,Math.cos(t)*r];a.forEach(t=>{g.beginPath();g.moveTo(0,0);g.lineTo(...P(t,250));g.stroke()});for(let r=26;r<235;r+=23){g.beginPath();a.forEach((t,i)=>{const p=P(t,r+(i%2?3:-3));if(!i)g.moveTo(...p);else{const o=P((a[i-1]+t)/2,r*.9);g.quadraticCurveTo(...o,...p)}});g.stroke()}return tex(c,false)}
function shaft(A=new T.Vector3(1,2.2,-R),B=new T.Vector3(.05,.0,.85),s=[.27,.21],e=[.46,.42]){const g=new T.BufferGeometry(),pos=[],uv=[],ix=[];let k=0;
  for(let i=0;i<5;i++)for(const ax of[0,1]){const t=-1+i*.5;const p=(c,w,u)=>ax?[c.x+t*w[0],c.y+u*w[1],c.z]:[c.x+u*w[0],c.y+t*w[1],c.z+(w===e?t*.25:0)];for(const[c,w,v]of[[A,s,1],[B,e,0]])for(const u of[-1,1]){pos.push(...p(c,w,u));uv.push((u+1)/2,v)}ix.push(k,k+1,k+2,k+2,k+1,k+3);k+=4}
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const[c,x]=cv(64,128),q=x.createLinearGradient(0,0,0,128);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.55,'rgba(255,255,255,.42)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,128);x.globalCompositeOperation='destination-in';const h=x.createLinearGradient(0,0,64,0);h.addColorStop(0,'rgba(0,0,0,0)');h.addColorStop(.3,'rgba(0,0,0,1)');h.addColorStop(.7,'rgba(0,0,0,1)');h.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=h;x.fillRect(0,0,64,128);
  const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex(c,false),transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:2,color:'#ffe3ad'}));m.frustumCulled=false;return m}

/* 毎コマ。v は 0..1 の進みぐあい、v.age は 0 が七つのころ、1 が今。L は年がたつ場面の光（ふだんは null） */
const cA=new T.Color(),cB=new T.Color(),mixC=(o,c,a,k)=>o.copy(cA.set(c)).lerp(cB.set(a),k),ml=(c,a,k)=>c+(a-c)*k,st=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
export function paint(W,v,t,L){
  const a=v.age,A=a>.5,w=v.win,era=A?'A':'C';AGE.value=a;
  if(W.era!==era){W.era=era;W.sky.material.map=W.skyT[era];W.bells.forEach(b=>b.children[0].material=W.bellMat[era]);W.deskC.visible=W.comb.visible=!A}W.slab.visible=!A&&!v.gotPlank;
  const show=(o,k)=>{o.visible=k>.01;const m=o.material;if(m){if(m.userData.o===undefined)m.userData.o=m.opacity;m.opacity=m.userData.o*k}};
  W.webs.visible=a>.3;W.vins.forEach((b,i)=>b.visible=v.vin!==i);W.webs.children.forEach(q=>show(q.children[0],st(.3,.9,a)));show(W.marks,st(.08,.2,a));show(W.groove,st(.4,1,a));show(W.deskA,st(.4,1,a));W.liquid.forEach((l,i)=>{const k=1-st(.05,.55+i*.06,a);l.visible=k>.02;l.scale.y=Math.max(.02,k);l.position.y=.005+.1*k});
  mixC(W.mirMat.color,'#b9c8c8','#5f6664',a);W.mirMat.roughness=ml(.15,.7,a);
  W.shutter.rotation.x=w*1.35;
  W.lid.rotation.x=-v.box*1.75;W.dust.visible=v.dust>.01&&v.box<.01&&a>.3;W.dust.material.opacity=v.dust*st(.3,.9,a);W.kanji.visible=A;
  W.cylInBox.visible=v.box>.3&&!v.gotCyl;
  W.stick.visible=!A&&!v.gotStick;
  // 20年のしるし
  const iv=w*st(.15,.95,a);W.ivy.visible=iv>.01;W.vines.forEach(([m,n])=>m.geometry.setDrawRange(0,Math.floor(n*Math.min(1,iv*1.1)/6)*6));W.leaves.forEach(l=>l.scale.setScalar(Math.max(.001,l.userData.s*st(l.userData.t*.85,l.userData.t*.85+.14,iv))));
  W.fallen.visible=iv>.3;W.fallen.children.forEach((l,i)=>l.visible=iv>.3+i*.03);
  W.boxOld.visible=v.box>.5&&a>.35;W.boxOld.children.forEach(o=>show(o,st(.35,1,a)));W.towel.visible=v.lad>.5&&a>.55;
  W.hatch.rotation.x=v.lad*1.45;W.ladder.visible=v.lad>.02;W.ladder.position.y=(1-v.lad)*2.5;W.hLadder.userData.off=v.lad<.9;mixC(W.upper.material.color,'#6b3d1c','#fff3d2',a).multiplyScalar(.3+.7*v.lad);
  W.steps.forEach((q,i)=>{q.scale.y=ml(1,.72,a)});
  const fl=ml(1+.05*Math.sin(t*2.3)+.04*Math.sin(t*5.1),1,a),sun=L?L.sun:1,amb=L?L.amb:1,D=(1-w)*st(.3,1,a),lo=(v.lo||0)*(L?st(.84,1,L.t):1);
  mixC(W.sun.color,'#ffb066','#ffe9c2',a);W.sun.intensity=w*ml(78,95,a)*sun*(1-lo);W.beam.intensity=26*lo*sun;W.doorL.intensity=1.9*D*fl;W.postL.intensity=2.0*D*fl;W.tag.material.color.setScalar(1-.7*D);W.sun.target.position.set(.35+(L?L.x:0),.35,.35+(L?L.z:0));mixC(W.bounce.color,'#ffb573','#ffe4bb',a);W.bounce.intensity=w*ml(1.9,2.3,a)*sun*(1-.6*lo);
  mixC(W.hemi.color,'#e2c4a8','#a9b6c8',a);mixC(W.hemi.groundColor,'#6a4d3a','#4a4038',a);W.hemi.intensity=(ml(.95,1.2,a)*(1-.58*D)+w*(.5+.8*lo))*amb;
  mixC(W.fill.color,'#ffd2a0','#a9bdd6',a);W.fill.intensity=(ml(1.2,.75,a)*(1-.95*D)+w*ml(.5,.7,a)*(1+.9*lo))*amb;
  mixC(W.crackL.color,'#ffa45c','#ffe6bd',a);W.crackL.intensity=ml(1.25,1.5,a)*(1-w*.5)*(1-.6*D)*fl*sun;W.crack.forEach(c=>mixC(c.material.color,'#ffb066','#fff3d6',a).multiplyScalar(fl*(.25+.75*sun)));
  W.sky.material.color.setScalar(.12+.88*sun);
  W.shaft.visible=!L;W.shaft.material.opacity=w*ml(.1,.085,a)*(1-lo);W.shaft2.material.opacity=.2*lo;W.shaft2.visible=lo>.01;mixC(W.shaft.material.color,'#ff9a48','#ffe9bf',a);
  W.dustP.material.opacity=L?0:w*ml(.5,.75,a)*(1-.6*lo);if(w>.01&&!L){const p=W.dustP.geometry.attributes.position;W.pd.forEach(([k,x,b,o],i)=>{const q=(k+t*.008)%1;p.setXYZ(i,1-.95*q+x+Math.sin(t*.23+o)*.04,2.2-2.1*q+b+Math.sin(t*.17+o*2)*.05,-R+2.5*q+Math.cos(t*.2+o)*.05)});p.needsUpdate=true}
}
