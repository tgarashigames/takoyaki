/* How things look: photographed-style surfaces, lamp-sized soft shadows, a wet-looking floor, glow and film grade.
   Everything the puzzles measure is computed elsewhere; nothing here changes a rule. */
export function look(THREE,R,{calm,onReady}){
const V2=THREE.Vector2,man=new THREE.LoadingManager();let pend=true,subs=[];man.onStart=()=>pend=true;man.onLoad=()=>{pend=false;onReady();const q=subs;subs=[];q.forEach(f=>f())};const onTex=f=>pend?subs.push(f):f();man.onProgress=(u,a,b)=>dispatchEvent(new CustomEvent('tex',{detail:a/b}));man.onError=u=>console.warn('texture',u);
const loader=new THREE.TextureLoader(man),tex=(n,srgb,rep)=>{const t=loader.load(new URL(`./tex/${n}.jpg`,document.baseURI).href);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep)t.repeat.set(...rep);return t};
const set=(n,rep,parts='cnr')=>({...(parts.includes('c')?{map:tex(n+'_c',1,rep)}:{}),...(parts.includes('n')?{normalMap:tex(n+'_n',0,rep)}:{}),...(parts.includes('r')?{roughnessMap:tex(n+'_r',0,rep)}:{}),roughness:1});

/* ---- shadows that widen with distance, as from a small flame ---- */
{const k='shadowmap_pars_fragment',s=THREE.ShaderChunk[k],a=s.indexOf('#if defined( SHADOWMAP_TYPE_PCF )'),b=s.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )');
 const head=s.lastIndexOf('float getShadow(',a);
 const lib=`
 float flameDepth(float d){return .25*20./(20.-d*(20.-.25));}
 vec2 spiral(int i,float n,float r){float a=float(i)*2.39996+r;return vec2(cos(a),sin(a))*sqrt((float(i)+.5)/n);}
 `;
 const body=`#if defined( SHADOWMAP_TYPE_PCF )
  float rot=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,zr=flameDepth(shadowCoord.z),span=4.6*zr;
  float find=clamp(.02*(zr-.9)/.9/span,.0012,.012),zb=0.,nb=0.;
  for(int i=0;i<12;i++){float d=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+(i==0?vec2(0.):spiral(i,12.,rot)*find)));if(d<shadowCoord.z){zb+=flameDepth(d);nb+=1.;}}
  if(nb>0.){zb/=nb;float w=clamp(.021*(zr-zb)/zb/span,1.1/shadowMapSize.x,.02),sum=0.;
   for(int i=0;i<16;i++)sum+=texture2DCompare(shadowMap,shadowCoord.xy+spiral(i,16.,rot)*w,shadowCoord.z);shadow=sum/16.;}
 `;
 THREE.ShaderChunk[k]=s.slice(0,head)+lib+s.slice(head,a)+body+s.slice(b)}
R.shadowMap.type=THREE.PCFShadowMap;

/* ---- shapes with softened edges and surfaces measured in metres ---- */
let seed=1;const off=()=>((seed=seed*16807%2147483647)/2147483647)*3;
function box(w,h,d){const r=Math.min(.016,Math.min(w,h,d)*.32),g=new THREE.BoxGeometry(1,1,1,4,4,4),p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv,S=[w/2,h/2,d/2],long=S.indexOf(Math.max(...S)),o=[off(),off()];
 const place=(t,s)=>{const a=Math.abs(t),q=a>.4?s:a>.2?s-r*.8:0;return Math.sign(t)*q};
 for(let i=0;i<p.count;i++){const N=[n.getX(i),n.getY(i),n.getZ(i)],ax=N.findIndex(v=>Math.abs(v)>.5),q=[p.getX(i),p.getY(i),p.getZ(i)].map((t,k)=>place(t,S[k])),c=q.map((v,k)=>Math.max(-(S[k]-r),Math.min(S[k]-r,v))),e=q.map((v,k)=>v-c[k]),l=Math.hypot(...e)||1,m=e.map(v=>v/l);
  p.setXYZ(i,c[0]+m[0]*r,c[1]+m[1]*r,c[2]+m[2]*r);n.setXYZ(i,...m);const rest=[0,1,2].filter(k=>k!==ax),u=rest.includes(long)?rest.find(k=>k!==long):rest[0],v=rest.includes(long)?long:rest[1];uv.setXY(i,q[u]+o[0],q[v]+o[1])}
 return g}
const lite={on:false};
const metres=(g,cu,cv)=>{const u=g.attributes.uv,o=off();for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*cu+o,u.getY(i)*cv);return g};
const cyl=(a,b,h,n=32)=>metres(new THREE.CylinderGeometry(a,b,h,n),Math.max(.05,Math.round(6.28*Math.max(a,b)*2)/2||.5),h);
const lathe=(p,n=40)=>{let h=0;for(let i=1;i<p.length;i++)h+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const g=new THREE.LatheGeometry(p.map(q=>new V2(...q)),n),u=g.attributes.uv,L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])/h);for(let i=0;i<u.count;i++)u.setY(i,L[i%p.length]);return metres(g,Math.max(.5,Math.round(6.28*Math.max(...p.map(q=>q[0])))),h)};

/* ---- materials ---- */
const mat=(o)=>new THREE.MeshStandardMaterial(o),ns=v=>new V2(v,v);
const maps={marble:set('marble',[.7,.7],'cr'),wood:set('wood',[.9,.9]),brass:set('brass',[1.6,1.6],'cr'),wall:set('wall',[30/3.1,16/3.1]),floor:set('floor',[30/2.1,16/2.1])};
const brass=mat({...maps.brass,metalness:1,color:'#e8c79a'}),stone=mat({...maps.marble,color:'#a59f9f'}),wood=mat({...maps.wood,normalScale:ns(.8),color:'#c9ab95'}),dark=mat({...maps.wood,normalScale:ns(.8),color:'#6d5046'}),trim=mat({...maps.marble,color:'#7f80a2'}),wall=mat({...maps.wall,normalScale:ns(1.1)});
/* carved marble: the veins run through the block, so they are projected from three sides; cavities hold shade and dust */
function carved(o,bronze){const m=mat({...maps.marble,vertexColors:true,...o});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vO=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vO;vec4 tri(sampler2D t,float k){vec3 w=pow(abs(normalize(vO)),vec3(4.));w/=w.x+w.y+w.z;return texture2D(t,vP.zy*k)*w.x+texture2D(t,vP.xz*k)*w.y+texture2D(t,vP.xy*k)*w.z;}')
 .replace('#include <map_fragment>','diffuseColor*=tri(map,1.15);').replace('#include <color_fragment>','float cav=vColor.r;'+(bronze?'float ver=smoothstep(.62,.2,cav)*.8+smoothstep(.55,.85,tri(roughnessMap,.7).r)*.35;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.23,.19),clamp(ver,0.,.85));':'diffuseColor.rgb*=mix(vec3(.30,.235,.20),vec3(1.),smoothstep(.12,.95,cav));'))
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(tri(roughnessMap,1.15).g*.95+(1.-cav)*.35,.05,1.);')
 .replace('#include <opaque_fragment>','{float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*vec3(.05,.045,.06)*rim*cav;}\n#include <opaque_fragment>')};if(bronze)m.customProgramCacheKey=()=>'bronze';return m}
const unpack=(b,T)=>new T(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer);
function carve(d){const p=unpack(d.p,Uint16Array),n=unpack(d.n,Int8Array),a=unpack(d.a,Uint8Array),N=a.length,P=new Float32Array(N*3),C=new Float32Array(N*3),Q=new Float32Array(N*3);for(let i=0;i<N;i++)for(let k=0;k<3;k++){P[i*3+k]=d.min[k]+p[i*3+k]/65535*d.size;Q[i*3+k]=n[i*3+k]/127;C[i*3+k]=a[i]/255}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(N*2),2));g.setIndex(new THREE.BufferAttribute(unpack(d.i,Uint16Array),1));return g}

/* people who are only ever shadows: a sculpted trunk with a cap, and limbs that walk; they face -x */
function people(D,ghost){const geo={};for(const k in D){const d=D[k],p=unpack(d.p,Uint16Array),P=new Float32Array(p.length);for(let i=0;i<p.length;i+=3){const v=[0,1,2].map(c=>d.min[c]+p[i+c]/65535*d.size);P[i]=-v[2];P[i+1]=v[1];P[i+2]=v[0]}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(unpack(d.i,Uint16Array),1));g.computeVertexNormals();geo[k]=g}
 return(kind,hat)=>{const G=new THREE.Group(),up=new THREE.Group();G.add(up);const m=(k,to)=>{const o=new THREE.Mesh(geo[k],ghost);o.castShadow=true;to.add(o);return o},J=(x,y,z,to)=>{const p=new THREE.Group();p.position.set(x,y,z);to.add(p);return p};m(kind,up);if(hat)m('cap',up);
  const legs=[-1,1].map(s=>{const p=J(0,.79,s*.075,G);m('thigh',p);const k=J(-.008,-.37,0,p);m('shin',k);p.knee=k;return p}),arms=[-1,1].map(s=>{const p=J(-.02,1.31,s*.175,up);m('arm',p);return p});
  G.visible=false;G.arms=arms;G.pace=(p,a=1)=>{const w=Math.sin(p)*a,c=Math.cos(p);[w,-w].forEach((v,i)=>{legs[i].rotation.z=v*.40-.03;const lift=Math.max(0,(i?c:-c))*a;legs[i].knee.rotation.z=.04+.62*lift+.18*Math.max(0,v)});arms[0].rotation.z=-w*.30-.04;arms[1].rotation.z=w*.30-.04;up.position.y=-.018*a*Math.abs(w);up.rotation.z=.028*a+.012*Math.sin(p*2)*a};G.pace(0,0);return G}}

/* ---- polished floor: the room again, seen from below, blurred by wear ---- */
const HF=THREE.HalfFloatType,mir=new THREE.WebGLRenderTarget(8,8,{type:HF}),U={tMir:{value:mir.texture},res:{value:new V2(1,1)}};
function polished(m){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tMir;uniform vec2 res;')
 .replace('#include <opaque_fragment>',`{vec2 q=gl_FragCoord.xy/res;q.y=1.-q.y;vec3 nw=inverseTransformDirection(normal,viewMatrix);q+=nw.xz*vec2(.05,.09);float rr=saturate(roughnessFactor),f=.045+.955*pow(1.-saturate(dot(normal,normalize(vViewPosition))),5.);
  float rot=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 c=vec3(0.);float W=0.;for(int i=0;i<8;i++){float t=(float(i)+rot)/8.-.5,w=1.-abs(t);c+=texture2D(tMir,clamp(q+vec2(sin(float(i)*2.4)*.012,t*.12)*(.1+rr*1.5),.002,.998)).rgb*w;W+=w;}
  outgoingLight+=min(c/W,vec3(6.))*f*(1.-rr*.75)*.85;}\n#include <opaque_fragment>`)};return m}
const floor=polished(mat({...maps.floor,normalScale:ns(.7)}));

/* ---- soft dark where things meet ---- */
const shade=(w,h,f)=>{const d=new Uint8Array(128*128*4);for(let y=0;y<128;y++)for(let x=0;x<128;x++){const i=((127-y)*128+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=255*Math.max(0,Math.min(1,f(x/127*2-1,y/127*2-1)))}const t=new THREE.DataTexture(d,128,128);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,color:'#05040a',transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=1;return m};
const pool=(w,d,x,z,k=.8)=>{const m=shade(w,d,(u,v)=>{const r=Math.max(0,1-Math.hypot(Math.max(0,Math.abs(u)-.45)/.55,Math.max(0,Math.abs(v)-.45)/.55));return k*r*r});m.rotation.x=-Math.PI/2;m.position.set(x,.004,z);return m};

/* ---- the picture as a camera would keep it ---- */
const hdr=new THREE.WebGLRenderTarget(8,8,{type:HF,samples:4}),mk=()=>new THREE.WebGLRenderTarget(8,8,{type:HF,depthBuffer:false}),b=[mk(),mk(),mk(),mk()];
const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);
const pass=(u,f)=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+f});
const down=pass({t:{value:null},p:{value:new V2}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++)c+=min(texture2D(t,v+(vec2(x,y)-.5)*p).rgb,vec3(12.));gl_FragColor=vec4(c/16.,1.);}');
const blur=pass({t:{value:null},p:{value:new V2}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);float W=0.;for(int i=-8;i<=8;i++){float w=exp(-float(i*i)/26.);c+=texture2D(t,v+p*float(i)).rgb*w;W+=w;}gl_FragColor=vec4(c/W,1.);}');
const end=pass({t:{value:hdr.texture},a:{value:b[0].texture},z:{value:b[2].texture},e:{value:1},s:{value:0},asp:{value:1}},`uniform sampler2D t,a,z;uniform float e,s,asp;
 vec3 fit(vec3 x){vec3 p=x*(x+.0245786)-.000090537,q=x*(.983729*x+.4329510)+.238081;return p/q;}
 vec3 film(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(O*fit(I*(c/.6)),0.,1.);}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+s)*43758.5453);}
 void main(){vec3 c=texture2D(t,v).rgb;c=mix(c,texture2D(a,v).rgb,.05)+texture2D(z,v).rgb*.055;vec2 d=(v-vec2(.5,.52))*vec2(min(asp,1.3),1.);c*=1.-.62*smoothstep(.22,.95,length(d)*1.25);
  c=film(c*e);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.06);c=mix(c*vec3(.93,.97,1.08),c*vec3(1.03,1.,.95),smoothstep(.05,.55,l));
  c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy)-.5)*.028;gl_FragColor=vec4(c,1.);}`);
const draw=(m,to)=>{quad.material=m;R.setRenderTarget(to);R.render(qs,qc)};
const mc=new THREE.PerspectiveCamera();let W=0,H=0,sz=new V2,frame=0;
R.shadowMap.autoUpdate=false;
function render(scene,cam){R.getDrawingBufferSize(sz);if(sz.x!==W||sz.y!==H){W=sz.x;H=sz.y;hdr.setSize(W,H);const k=Math.min(.5,620/Math.max(W,H));mir.setSize(Math.max(8,W*k|0),Math.max(8,H*k|0));b[0].setSize(W>>2,H>>2);b[1].setSize(W>>2,H>>2);b[2].setSize(W>>4,H>>4);b[3].setSize(W>>4,H>>4);U.res.value.set(W,H);end.uniforms.asp.value=W/H}
 const f=scene.userData.floor;R.shadowMap.needsUpdate=true;
 if(f&&!(lite.on&&frame%2)){f.visible=false;mc.copy(cam);mc.position.y=-cam.position.y;mc.updateMatrixWorld(true);R.setRenderTarget(mir);R.render(scene,mc);f.visible=true}
 R.setRenderTarget(hdr);R.render(scene,cam);
 down.uniforms.t.value=hdr.texture;down.uniforms.p.value.set(1/W,1/H);draw(down,b[0]);
 const bl=(i,j)=>{blur.uniforms.t.value=b[i].texture;blur.uniforms.p.value.set(1/b[i].width,0);draw(blur,b[j]);blur.uniforms.t.value=b[j].texture;blur.uniforms.p.value.set(0,1/b[i].height);draw(blur,b[i])};
 bl(0,1);down.uniforms.t.value=b[0].texture;down.uniforms.p.value.set(1/b[0].width,1/b[0].height);draw(down,b[2]);bl(2,3);
 end.uniforms.e.value=R.toneMappingExposure;frame=(frame+1)%96;end.uniforms.s.value=calm?0:frame;draw(end,null)}
/* what the room itself throws back onto things */
function surround(scene,y=1.7){const p=new THREE.PMREMGenerator(R),f=scene.userData.floor;if(f)f.material.color.multiplyScalar(1);R.shadowMap.needsUpdate=true;scene.position.y=-y;scene.updateMatrixWorld(true);const old=scene.environment,t=p.fromScene(scene,.03,.1,40).texture;scene.position.y=0;scene.updateMatrixWorld(true);scene.environment=t;p.dispose();return t}
return{people,onTex,polished,surf:set,plain:(o,n=1,color='#ffffff')=>mat({...o,normalScale:ns(n),color}),lite,box,cyl,lathe,brass,stone,wood,dark,trim,wall,floor,carved,carve,shade,pool,render,surround}}
