/* 絵。1枚の板に、海・砂・空・人をまとめて描く（WebGL2 のシェーダ1つ）。決まりは index.html が持ち、ここは見た目だけ。
   人は people.webp（全身）と faces.webp（顔6通り）の絵を、海の中に立てた板として置く。水面の下・水面への映りこみ・影も、同じ板から計算する。
   向き: x=右 y=上 z=沖。水面は y=0、波打ちぎわは z=0、砂は沖へ SLOPE で深くなる */
window.SLOPE=.3;window.bedAt=z=>z>0?z*.3:z*.07;   // ここの水の深さ（負なら陸の高さ）
/* 波の高さ（m）。シェーダの wave() と同じ式。採点もこれを使うので、見えている水面と食いちがわない */
window.waveAt=(x,z,t,A)=>{const d=Math.min(1,Math.max(0,(z*SLOPE+.05)/.5));return A*d*(.62*Math.sin(z*.95+x*.22+t*1.45)+.3*Math.sin(z*1.55-x*.5+t*2.05+1.3)+.16*Math.sin(z*2.4+x*1.1+t*2.9+.4))};
window.GL={make(cv,man){
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
const VS=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a,0,1);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DArray;
in vec2 v;out vec4 o;
uniform sampler2DArray B,F;uniform sampler2D T;
uniform float tm,A,lod,flash,seed;uniform vec3 cam;uniform vec4 lens;uniform int N; // lens: 横の傾き, 縦の傾き, 縦のずれ, 1画素の大きさ
uniform vec4 P[10],Q[10],R[10];
const float S=.3,S2=.07;const vec3 L=normalize(vec3(-1.25,1.55,-1.15));
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float fb(vec2 p){return texture(T,p).b;}
float wave(vec2 p){float d=clamp((p.y*S+.05)/.5,0.,1.);return A*d*(.62*sin(p.y*.95+p.x*.22+tm*1.45)+.3*sin(p.y*1.55-p.x*.5+tm*2.05+1.3)+.16*sin(p.y*2.4+p.x*1.1+tm*2.9+.4));}
vec2 waveG(vec2 p){float d=clamp((p.y*S+.05)/.5,0.,1.);float a=.62*cos(p.y*.95+p.x*.22+tm*1.45),b=.3*cos(p.y*1.55-p.x*.5+tm*2.05+1.3),c=.16*cos(p.y*2.4+p.x*1.1+tm*2.9+.4);return A*d*vec2(a*.22-b*.5+c*1.1,a*.95+b*1.55+c*2.4);}
vec3 sky(vec3 r){float e=max(r.y,0.);vec3 c=mix(vec3(.62,.76,.87),vec3(.13,.33,.68),pow(clamp(e*2.1,0.,1.),.6));
 vec2 q=r.xz/(e+.13);float k=fb(q*.045+vec2(tm*.0006,.1))*.65+fb(q*vec2(.11,.17)+.3)*.35;c=mix(c,vec3(.93,.945,.96),smoothstep(.50,.78,k)*.8*smoothstep(0.,.09,e));
 return c;}
/* 人の板。q は板の上の位置（x は中心から、y は足もとから） */
vec4 man(int i,vec2 q,float l){
 q.x-=P[i].w*q.y;if(abs(q.x)>.42||q.y<-.03||q.y>1.97)return vec4(0);
 float lf=Q[i].w;if(q.y<.85&&lf!=0.){float s=step(0.,q.x*lf);q.y-=abs(lf)*s*smoothstep(.85,.2,q.y);if(q.y<-.03)return vec4(0);}
 vec2 f=vec2(q.x/.4+.5,(q.y-R[i].x)/.48);vec4 c;float in_=step(0.,f.x)*step(f.x,1.)*step(0.,f.y)*step(f.y,1.);
 c=textureLod(B,vec3(q.x/.84+.5,1.-(q.y+.03)/2.,Q[i].x),l);
 if(in_>0.){vec4 k=textureLod(F,vec3(f.x,1.-f.y,Q[i].x*6.+Q[i].y),l+.32);float w=smoothstep(0.,.06,f.y)*smoothstep(0.,.03,f.x)*smoothstep(1.,.97,f.x);c=mix(c,k,w);}
 if(c.a<.03)return vec4(0);vec3 z=pow(c.rgb/c.a,vec3(2.2));
 float we=Q[i].z+.03*(fb(vec2(q.x*1.3+Q[i].x*.37,q.y*.5))-.5)*2.;float wt=smoothstep(we+.012,we-.02,q.y);float fc=smoothstep(R[i].w-.05,R[i].w+.01,q.y);
 z*=mix(1.,mix(.42,.82,fc),wt);z+=wt*(1.-fc*.5)*.035*smoothstep(.5,.8,fb(vec2(q.x*4.,q.y*1.1)+Q[i].x*.1));
 return vec4(z*c.a,c.a);}
float shade(vec3 p){float s=1.;for(int i=0;i<N;i++){float dz=p.z-P[i].y;if(dz<-.02||dz>4.)continue;vec3 q=p+L*(dz/-L.z);float y=q.y-P[i].z;s*=1.-.5*smoothstep(.27,.13,abs(q.x-P[i].x))*smoothstep(R[i].y+.05,R[i].y-.1,y)*step(-.1,y);}return s;}
vec3 sand(vec3 p,float d){ // d: 水面からの深さ（負なら陸）
 float n=fb(p.xz*.21),g=fb(p.xz*3.1),r=texture(T,p.xz*1.9).a;vec3 c=mix(vec3(.50,.41,.29),vec3(.60,.50,.37),n)*(.86+.2*g)*(.9+.2*r);
 float sw=.022+.008*sin(tm*.55)+.02*(fb(vec2(p.x*.16,tm*.004))-.5);float wet=smoothstep(sw+.012,sw-.006,-d);c*=mix(1.,.5,wet);
 return c;}
vec3 render(vec2 u){
 vec3 rd=normalize(vec3(u.x*lens.x,u.y*lens.y+lens.z,1.)),ro=cam;
 float tB=1e5;{float k=rd.y+S*rd.z,t=-(ro.y+S*ro.z)/k;if(t>0.&&ro.z+t*rd.z>=0.)tB=t;k=rd.y+S2*rd.z;t=-(ro.y+S2*ro.z)/k;if(t>0.&&ro.z+t*rd.z<0.)tB=min(tB,t);}   // 浜は、水の中よりなだらか
 float tW=1e5;if(rd.y<-1e-4){float t=-ro.y/rd.y;for(int k=0;k<5;k++){vec2 p=ro.xz+rd.xz*t;float fa=1./(1.+t*t*.0006);t=mix(t,(wave(p)*fa-ro.y)/rd.y,.9);}tW=t;}
 bool wa=tW<tB;float tS=min(tW,tB);vec3 c;
 if(tS>9e4){c=sky(rd);
  float x=rd.x/rd.z,is=.016*smoothstep(.0,.5,fb(vec2(x*.9+.21,.37)))*smoothstep(-.52,-.16,x)*smoothstep(.16,.02,x)+.006*smoothstep(.1,.16,x)*smoothstep(.5,.3,x);is*=.75+.5*fb(vec2(x*5.,.7));
  float e=rd.y/rd.z;c=mix(c,mix(vec3(.36,.47,.53),vec3(.25,.36,.40),clamp(e*60.,0.,1.)),smoothstep(is+.0008,is-.0008,e)*.9);}
 else{vec3 p=ro+rd*tS;float far=1./(1.+tS*tS*.0011);
  if(!wa){float d=-p.y;c=sand(p,d)*(.35+.75*shade(p));
   // 波が引いたあとの、ぬれた砂の照り
   float w=smoothstep(.05,.0,p.y);vec3 r=reflect(rd,normalize(vec3(.02*(fb(p.xz*.7)-.5),1.,S2)));c=mix(c,sky(r),w*.16);
   for(int i=0;i<N;i++){vec2 e=(p.xz-vec2(P[i].x,P[i].y+.03))/vec2(.24,.17);c*=1.-.55*exp(-dot(e,e)*1.2);}}
  else{
   vec2 g=waveG(p.xz)*far;float dp=p.y+S*p.z; // dp: ここの水の深さ
   float sh=clamp(dp*3.,.25,1.);
   vec2 n1=texture(T,p.xz*.23+vec2(.006,.021)*tm).rg-.5,n2=texture(T,p.xz*vec2(.71,.62)+vec2(-.02,.05)*tm).rg-.5,n3=texture(T,p.xz*.061+vec2(.002,.007)*tm).rg-.5;
   vec2 dn=(n1*.44+n2*.26+n3*.52)*sh;
   float foam=0.;
   for(int i=0;i<N;i++){vec2 d=p.xz-vec2(P[i].x,P[i].y);float l=length(d)+1e-3;if(l<2.2&&dp>.03){float m=.25+R[i].z;float a=exp(-l*2.1)*m;g+=d/l*cos(l*24.-tm*7.5+float(i))*a*.34;
     foam+=m*smoothstep(.40,.16,l+.16*(fb(p.xz*1.7+tm*.03)-.5))*smoothstep(.45,.62,fb(p.xz*2.3+vec2(.02,.05)*tm));}}
   vec3 n=normalize(vec3(-(g+dn*mix(.5,1.,far)),1.).xzy);
   if(dot(n,-rd)<.02)n=normalize(n-rd*(.02-dot(n,-rd)));
   float co=clamp(dot(n,-rd)*.86+.1,0.,1.),fr=.02+.98*pow(1.-co,5.);fr*=mix(.82,.6,smoothstep(8.,60.,tS));
   vec3 r=reflect(rd,n);r.y=abs(r.y)+.01;r=normalize(r);vec3 rc=sky(normalize(r+vec3(0.,.16,0.)))*vec3(.84,.93,1.);
   vec3 tr=refract(rd,n,.75);if(tr.y>-.05)tr.y=-.05;tr=normalize(tr);
   float sd=shade(p);
   // 水の中。すぐ下は砂、深くなると緑がかった青
   const vec3 K=vec3(1.9,.72,.62);vec3 deep=mix(vec3(.022,.135,.158),vec3(.012,.085,.145),smoothstep(6.,40.,tS))*(.55+.45*sd);
   float tb=max(0.,dp/max(.05,-(tr.y+S*tr.z)));if(tr.y+S*tr.z>=0.)tb=20.;vec3 bp=p+tr*tb;float ca=pow(1.-abs(2.*fb(bp.xz*.55+vec2(.01,.03)*tm)-1.),5.);
   vec3 tc=mix(deep,sand(bp,.3)*(.62+.5*ca)*sd,exp(-K*(tb+dp*1.2)));
   vec4 ra=vec4(0),ta=vec4(0);
   for(int i=0;i<N;i++){float dz=P[i].y-p.z;if(dz<=0.||dz>3.5)continue;
    if(tr.z>0.&&ta.a<.98){float s=dz/tr.z;if(s<1.7&&s<tb+.1){vec3 q=p+tr*s;vec4 m=man(i,vec2(q.x-P[i].x,q.y-P[i].z),lod+1.);m.rgb=mix(deep*m.a,m.rgb*.85,exp(-K*(s*1.9+max(0.,-q.y)*1.6)));ta+=m*(1.-ta.a);}}
    if(r.z>0.&&ra.a<.98){vec3 q=p+r*(dz/r.z);ra+=man(i,vec2(q.x-P[i].x,q.y-P[i].z),lod+2.3)*(1.-ra.a)*.85;}}
   tc=tc*(1.-ta.a)+ta.rgb;rc=rc*(1.-ra.a)+ra.rgb;
   c=mix(tc,rc,fr);
   c+=vec3(1.,.95,.85)*pow(max(0.,dot(r,normalize(vec3(-.9,1.2,-.2)))),260.)*1.6*sd;
   // 波打ちぎわと、沖の白い泡
   float fn=fb(p.xz*vec2(1.1,1.5)+vec2(.01,.06)*tm),ed=smoothstep(.075,.0,dp)+.8*smoothstep(.05,.0,abs(dp-.16-.05*sin(tm*.7+p.x*.8)));foam+=ed*smoothstep(.36,.56,fn+.12*ed);
   foam+=smoothstep(.70,.80,fb(p.xz*vec2(.05,.16)+vec2(.0,.008)*tm))*smoothstep(.45,.65,fb(p.xz*.9))*.5*step(6.,tS-3.);
   c=mix(c,vec3(.80,.85,.86)*(.5+.5*sd),clamp(foam,0.,.85));
   c=mix(c,vec3(.60,.72,.79),1.-exp(-tS*.0032));
  }}
 // 水の上に出ている人。手前から重ねる
 vec4 m=vec4(0);for(int i=0;i<N;i++){float t=(P[i].y-ro.z)/rd.z;if(t>=tS||m.a>.995)continue;vec3 q=ro+rd*t;vec4 k=man(i,vec2(q.x-P[i].x,q.y-P[i].z),lod);
  if(k.a>0.&&wa){float e=(tS-t);k.rgb*=mix(.72,1.,smoothstep(0.,.05,e));}   // 水ぎわの、細い影
  m+=k*(1.-m.a);}
 return c*(1.-m.a)+m.rgb;}
void main(){vec3 c=render(v);float q=dot(v,v);c*=1.-.16*q;c=c*1.06;c=mix(c,1.-exp(-c*1.6),smoothstep(.55,1.2,c));
 c=pow(max(c,0.),vec3(1./2.2));c+=(h1(gl_FragCoord.xy+seed)-.5)*.022;o=vec4(mix(c,vec3(1.),flash),1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};
const pr=gl.createProgram();const a=sh(gl.VERTEX_SHADER,VS),b=sh(gl.FRAGMENT_SHADER,FS);gl.attachShader(pr,a);gl.attachShader(pr,b);gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.error(gl.getShaderInfoLog(b)||gl.getProgramInfoLog(pr));return null}
gl.useProgram(pr);const U={};for(const n of['tm','A','lod','flash','seed','cam','lens','N','P','Q','R','B','F','T'])U[n]=gl.getUniformLocation(pr,n);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const la=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
/* さざ波の傾き(RG)、もやもやした模様(B)、砂つぶ(A)。つなぎ目なしでくり返せる */
{const n=256,W=n*n,X=new Float32Array(W),Y=new Float32Array(W),Z=new Float32Array(W),D=new Uint8Array(W*4);let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
 const C=new Float32Array(n);for(let i=0;i<n;i++)C[i]=Math.sin(i/n*Math.PI*2);
 for(let k=0;k<46;k++){const m=2+Math.floor(r()**1.6*26),th=Math.PI/2+(r()-.5)*2.3,kx=Math.round(Math.cos(th)*m),ky=Math.round(Math.sin(th)*m)||1,ph=r()*n|0,am=1/Math.hypot(kx,ky)**1.05;const gx=kx*am,gy=ky*am;
  for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++,i++){const c=C[(kx*x+ky*y+ph)&255];X[i]+=gx*c;Y[i]+=gy*c}}
 for(let o=0;o<6;o++){const m=4<<o,g=new Float32Array(m*m).map(r),am=.5**o;for(let y=0,i=0;y<n;y++){const v=y/n*m,y0=v|0,fy=v-y0,sy=fy*fy*(3-2*fy),y1=(y0+1)%m;for(let x=0;x<n;x++,i++){const u=x/n*m,x0=u|0,fx=u-x0,sx=fx*fx*(3-2*fx),x1=(x0+1)%m;Z[i]+=am*((g[y0*m+x0]*(1-sx)+g[y0*m+x1]*sx)*(1-sy)+(g[y1*m+x0]*(1-sx)+g[y1*m+x1]*sx)*sy)}}}
 let q=0;for(let i=0;i<W;i++)q+=X[i]*X[i]+Y[i]*Y[i];q=Math.sqrt(q/W)*3.6;for(let i=0;i<W;i++){D[i*4]=Math.max(0,Math.min(255,127.5+X[i]/q*127));D[i*4+1]=Math.max(0,Math.min(255,127.5+Y[i]/q*127));D[i*4+2]=Math.max(0,Math.min(255,(Z[i]/1.97-.5)*1.5*255+127));D[i*4+3]=r()*255}
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,D);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8)}
gl.uniform1i(U.B,0);gl.uniform1i(U.F,1);gl.uniform1i(U.T,2);
const arr=(unit,img,cols,rows,order)=>{const w=img.width/cols|0,h=img.height/rows|0,c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=w;c.height=h;
 gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D_ARRAY,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1+Math.floor(Math.log2(Math.max(w,h))),gl.RGBA8,w,h,cols*rows);
 for(let i=0;i<cols*rows;i++){const[a,b]=order(i);x.clearRect(0,0,w,h);x.drawImage(img,a*w,b*h,w,h,0,0,w,h);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,w,h,1,gl.RGBA,gl.UNSIGNED_BYTE,c)}
 gl.generateMipmap(gl.TEXTURE_2D_ARRAY);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,v)};
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
let scale=.85,W=1,H=1,dpr=1,slow=0,fast=0;const fit=()=>{const w=Math.max(2,Math.round(W*dpr*scale)),h=Math.max(2,Math.round(H*dpr*scale));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h)};
return{async load(){const[b,f]=await Promise.all([load('people.webp'),load('faces.webp')]);arr(0,b,10,1,i=>[i,0]);arr(1,f,10,6,i=>[i/6|0,i%6])},
 size(w,h,d){W=w;H=h;dpr=d;fit()},
 pace(ms){if(ms>200)return;if(ms>27){if(++slow>20&&scale>.45){scale*=.84;slow=0;fit()}}else slow=Math.max(0,slow-1)},
 /* c: {x,y,z, fw:写る幅m(距離Dで), D, cy:画面の中心の高さ} */
 draw(o){const{c,men,t,A,flash}=o,as=H/W,tx=c.fw/2/c.D,ty=tx*as;gl.uniform1f(U.tm,t);gl.uniform1f(U.A,A);gl.uniform1f(U.flash,flash||0);gl.uniform1f(U.seed,t%9);gl.uniform3f(U.cam,c.x,c.y,c.z);gl.uniform4f(U.lens,tx,ty,(c.cy-c.y)/c.D,0);
  gl.uniform1f(U.lod,Math.max(0,Math.log2(c.fw/cv.width*520)));const s=men.slice().sort((a,b)=>a.z-b.z),P=[],Q=[],R=[];for(const m of s){P.push(m.x,m.z,m.y,m.roll);Q.push(m.i,m.f,m.wet,m.lift);R.push(m.z0,m.H,m.mo,m.chin)}
  gl.uniform1i(U.N,s.length);gl.uniform4fv(U.P,P);gl.uniform4fv(U.Q,Q);gl.uniform4fv(U.R,R);gl.drawArrays(gl.TRIANGLES,0,3)},
 /* 世界の点 → 画面の割合(0〜1) */
 at(c,x,y,z){const d=(z-c.z),tx=c.fw/2/c.D,ty=tx*H/W;return[((x-c.x)/d/tx+1)/2,1-(((y-c.y)/d-(c.cy-c.y)/c.D)/ty+1)/2]},get scale(){return scale},set scale(s){scale=s;fit()}}
}};
