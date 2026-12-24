/* 描画。背景は Blender で焼いた写真（plate）、ロールのつやと、はがしたフィルムはここで計算する。
   長さは cm。x=ロールの軸、f=手前、z=上。s=フィルムに沿った長さ（端が0、奥ほど大きい）。
   カメラとロールの寸法は src/scene.py と同じ値にすること */
window.WrapGL = (cv) => {
  const gl = cv.getContext('webgl2', {antialias: false, alpha: false, powerPreference: 'high-performance'});
  if (!gl) return null;
  const COMMON = `#version 300 es
precision highp float; precision highp sampler2D;
const vec3 CP=vec3(.8,-22.5,24.), CF=vec3(0.,.65968,-.75154), CU=vec3(0.,.75154,.65968);
const float TH=.180827, ASP=2.173913, R=2.4, XL=-11., XR=3.7, CIRC=15.07964;
const vec3 A=vec3(.965926,-.258819,0.), F=vec3(-.258819,-.965926,0.), Z=vec3(0.,0.,1.), O=vec3(0.,0.,2.4);
uniform vec4 uView; uniform float uTheta,uBase,uS,uPull,uTime,uSpeed,uTens,uVis;
uniform sampler2D uEdge,uPlate,uEnv,uTex,uScene;
float h1(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f)*2.-1.;}
vec4 edge(float t){t=clamp(t,0.,1.)*63.;int i=int(t);return mix(texelFetch(uEdge,ivec2(i,0),0),texelFetch(uEdge,ivec2(min(i+1,63),0),0),fract(t));}
vec2 xEdge(float x){return edge((x-XL)/(XR-XL)).xy;}
vec2 bound(float s){return edge((s+4.5)/CIRC).zw;}
vec3 env(vec3 d,float lod){vec2 u=vec2(.5+atan(d.x,d.y)/6.2831853,.5+asin(clamp(d.z,-1.,1.))/3.1415927);vec3 c=textureLod(uEnv,u,lod).rgb;return c*c*24.;}
vec3 enc(vec3 c){return sqrt(clamp(c/5.,0.,1.));} vec3 dec(vec3 c){return c*c*5.;}
vec3 plate(vec2 p){vec3 c=texture(uPlate,p*.5+.5).rgb;return c*c*2.;}
vec2 proj(vec3 p){vec3 d=p-CP;float w=dot(d,CF);return vec2(d.x/(w*TH),dot(d,CU)/(w*TH*ASP));}
`;
  const FRAG = `float lodOf(vec3 r){return log2(max(length(dFdx(r)),length(dFdy(r)))*326.+1e-4);}`;
  const FSQ = `out vec2 q; void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);q=p;gl_Position=vec4(p,0.,1.);}`;

  // しわの地図：起動時に1回だけ描く。rg=傾き b=貼りつきむら a=細かいくもり
  const TEXF = `in vec2 q; out vec4 o;
float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float nz(vec2 p,vec2 per){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 #define H(a) hh(mod(i+a,per)+per*.37)
 return mix(mix(H(vec2(0,0)),H(vec2(1,0)),f.x),mix(H(vec2(0,1)),H(vec2(1,1)),f.x),f.y)*2.-1.;}
const vec2 PER=vec2(16.,20.);
float N(vec2 p,vec2 fr){return nz(p*fr,PER*fr);}
float fb(vec2 p,vec2 fr){return N(p,fr)*.55+N(p+3.1,fr*2.)*.28+N(p+7.7,fr*4.)*.15;}
float rid(vec2 p,vec2 fr,float k){return pow(1.-abs(N(p,fr)),k);}
float H0(vec2 p){
 float h=N(p,vec2(1.,.05))*.030+N(p,vec2(4.,.1))*.0050+N(p,vec2(14.,.25))*.0007;          // 巻き締まりの筋
 h+=N(p,vec2(.25,.35))*.030+N(p,vec2(.75,.5))*.012;                                         // ゆるいうねり
 vec2 w=p+vec2(N(p,vec2(.5,.5)),N(p+5.,vec2(.5,.5)))*.55;
 float m=smoothstep(.02,.5,N(p+9.,vec2(.25,.25))+.25*N(p,vec2(1.,1.)));
 h+=m*rid(w,vec2(.5,.75),14.)*.020;                                                         // 折れじわ
 h+=smoothstep(.1,.6,N(p+4.,vec2(.5,.25)))*rid(w+2.,vec2(1.25,.75),20.)*.0085;
 h+=rid(w+6.,vec2(.25,.75),60.)*.010*smoothstep(-.1,.4,N(p,vec2(.5,.25)));
 float a=smoothstep(.06,.20,fb(p,vec2(.75,.15)));h+=a*.0012;                                 // 空気が入った所のふち
 return h;}
void main(){vec2 p=(q*.5+.5)*PER;float e=.006;
 vec2 g=vec2(H0(p+vec2(e,0))-H0(p-vec2(e,0)),H0(p+vec2(0,e))-H0(p-vec2(0,e)))/(2.*e);
 const float dq[4]=float[4](3.1,8.4,12.9,17.3);
 for(int i=0;i<4;i++){float d=p.y-dq[i]-.10*N(p,vec2(.5,.05))-.03*N(p,vec2(2.,.05));
  g.y+=.11*exp(-d*d*900.)*smoothstep(-.25,.35,N(p+float(i),vec2(.5,.05)));}
 vec2 pw=p+vec2(N(p,vec2(1.,1.)),N(p+3.,vec2(1.,1.)))*.35; float air=smoothstep(-.02,.30,fb(pw,vec2(.75,.15)))*(.72+.28*N(p,vec2(5.,.6)));
 float hz=.5+.5*(N(p,vec2(9.,.1))*.5+N(p,vec2(2.,.1))*.5);
 o=vec4(g/.8+.5,air,hz);}`;

  const PLATEF = `in vec2 q; out vec4 o; void main(){o=vec4(enc(plate(q*uView.xy+uView.zw)),1.);}`;

  const ROLLF = `in vec2 q; out vec4 o; uniform vec4 uTouch; uniform float uRub;
float jag(float x){return n1(x*7.)*.03+n1(x*23.)*.012;}
// d>0 なら一番上の層が残っている
float topD(float x,float s){float e=xEdge(x).x+jag(x)*.35;float d=s-e;
 if(uPull>.5){vec2 b=bound(s);b+=n1(s*9.)*.05;d=min(d,-min(min(x-b.x,b.y-x),uS-s));}return d;}
void main(){
 vec2 p=q*uView.xy+uView.zw; vec3 rd=normalize(CF+vec3(1,0,0)*p.x*TH+CU*p.y*TH*ASP), ro=CP-O;
 vec2 d2=vec2(dot(rd,F),rd.z), o2=vec2(dot(ro,F),ro.z);
 float a=dot(d2,d2),b=dot(o2,d2),c=dot(o2,o2)-R*R,D=b*b-a*c; if(D<0.)discard;
 float t=(-b-sqrt(D))/a; vec3 hp=ro+rd*t; float x=dot(hp,A); if(x>XR||x<XL)discard;
 vec3 n=(hp-A*x)/R; float phi=atan(dot(n,F),n.z);
 vec3 T=F*n.z-Z*dot(n,F);                       // φ が増える向き
 float s=mod(R*(uTheta-phi)+4.5,CIRC)-4.5;
 float px=length(vec2(dFdx(hp.x),dFdy(hp.x)))+1e-4;
 float d=topD(x,s), g=d>0.?0.:CIRC;
 vec2 tc=vec2(x+11.,s+uBase+g)/vec2(16.,20.);
 vec2 gx=vec2(px*1.2/16.,0.),gy=vec2(0.,px*1.2/20.);
 vec4 w=textureGrad(uTex,tc,gx,gy), w2=textureGrad(uTex,tc*vec2(1.,1.)+vec2(.37,.41)+vec2(phi*.006),gx*2.,gy*2.);
 vec2 sl=(w.xy-.5)*.8, sl2=(w2.xy-.5)*.8;
 // 端の段差。所々で消える
 float vis=mix(.25,1.,smoothstep(-.35,.5,n1(x*1.3+uBase*3.1)+.4*n1(x*5.)))*uVis;
 float e1=exp(-d*d*1100.), e2=exp(-pow(d+.045,2.)*700.);
 float lift=xEdge(x).y;
 sl.y+=e1*.20*vis*(1.+lift);
 // めくれた端
 float fw=.3+1.0*lift, fl=lift*smoothstep(fw,0.,d)*step(0.,d);
 float cr=n1(x*3.1+s*2.)+.6*n1(x*7.7-s*5.);
 sl.y-=fl*(.55+.35*cr); sl.x+=fl*.42*n1(x*4.3+3.);
 // こすったときに指の前へ寄るしわ
 vec2 td=vec2(x-uTouch.x,s-uTouch.y); float tl=dot(td,td);
 float pk=uRub*exp(-tl*1.1); vec2 dir=uTouch.zw; float al=dot(td,dir);
 sl+=dir*pk*.22*sin(al*15.+n1(dot(td,vec2(-dir.y,dir.x))*3.)*2.4);
 vec3 N=normalize(n-A*sl.x+T*sl.y), N2=normalize(n-A*sl2.x*.7+T*sl2.y*.7);
 float ndv=max(dot(n,-rd),0.), c1=max(dot(N,-rd),0.);
 vec3 r1=reflect(rd,N), r2=reflect(rd,N2);
 float fr=min(.045+.955*pow(1.-c1,5.),.55);
 // 下を向いた反射は、ロール自身の影で暗い
 float oc1=mix(.22,1.,smoothstep(-.55,.15,r1.z)), oc2=mix(.22,1.,smoothstep(-.6,.2,r2.z));
 vec3 col=plate(p+sl.yx*vec2(.02,.03)*ndv);
 float air=w.z;
 col*=mix(.93,1.07,air)*mix(.91,1.09,w.w)*mix(.95,1.05,w2.z);
 col+=vec3(.012,.018,.022)*air;
 vec3 sp=env(r1,max(lodOf(r1),.6))*fr*oc1*1.25;
 sp+=env(r2,3.1)*(.050+.35*pow(1.-ndv,4.))*oc2*mix(.75,1.15,air);
 sp+=env(normalize(mix(r2,n,.22)),5.2)*.10*oc2;
 col=col*(1.-fr)+sp;
 // 端の影と光の線
 col*=1.-e2*.20*vis; col+=e1*vis*(.025+.05*env(n,5.).g);
 col*=1.-.62*lift*smoothstep(-.42*lift-.02,0.,d)*step(d,0.);
 col+=fl*(.03+.04*max(cr,0.)); col+=exp(-pow(d/.022,2.))*lift*.42;
 if(uPull>.5){ // はがれる線
  float k=s-uS-n1(x*5.+uS*2.)*.025; vec2 b=bound(s); float in_=step(b.x,x)*step(x,b.y);
  col+=in_*exp(-k*k*900.)*(.10+.30*min(uSpeed*.12,1.))*(.6+.4*n1(x*11.+uS*9.));
  col+=in_*smoothstep(.55,0.,k)*step(0.,k)*.05*min(uSpeed*.25,1.)*(1.+n1(x*17.+s*13.)); }
 float cov=smoothstep(.10,.32,ndv)*smoothstep(XR,XR-px*2.5,x);
 o=vec4(enc(mix(plate(p),col,cov)),1.);}`;

  // はがしたフィルムの形
  const SHEET = `uniform vec4 uHand; uniform float uDist,uSag,uXg,uEg,uDrop;
const float PT=.15;
vec3 sheetP(vec2 m){ // m=(x,s)
 float L=max(uS-uEg,.2), v=clamp((uS-m.y)/L,0.,1.6), r=m.x-uXg, g=v*v/(v+.35)*1.35;
 float ar=abs(r), sg=sign(r);
 float x=m.x+(-r*.17*g)+(uHand.x-uXg)*min(v,1.2);
 float l=uDist*v-g*min(r*r*.030,uDist*.30);
 float f=R*sin(PT)+l*.995;
 float z=R+R*cos(PT)+(uHand.z-(R+R*cos(PT)))*min(v,1.2);
 float slack=uSag+.10;
 z-=slack*3.2*v*max(1.15-v,0.);
 z-=g*(ar*ar*.050/(1.+ar*.10))*(.7+slack);
 float psi=atan(r,max(L*(1.02-v),0.)+.55);
 float rr=length(vec2(r,L*(1.-v)));
 float am=smoothstep(0.,.35,v)*smoothstep(.05,1.6,rr);
 float k=n1(psi*7.+uXg*3.)+.45*n1(psi*17.+4.);
 z+=am*k*(.20+.35*slack); x+=am*n1(psi*9.+8.)*.10;
 z+=am*(n1(m.x*1.1+m.y*.5+20.)*n1(m.y*.8-m.x*.4+uBase))*.24*(.5+slack);
 z+=(1.-uTens)*am*.03*sin(uTime*2.1+m.x*.8+v*2.);
 z=.10+(z-.10+sqrt((z-.10)*(z-.10)+.12))*.5;     // 天板より下へ行かない
 return A*x+F*(f+uDrop*.6)+Z*z;}
`;
  const SHV = SHEET + `uniform float uFlat; out vec2 m; out vec3 wp; out float vv;
void main(){float u=float(gl_VertexID%2+gl_InstanceID)/110.; float v=float(gl_VertexID/2)/70.;
 float x=mix(XL,XR,u), e=xEdge(x).x; float s=mix(uS,min(e,uS),v); m=vec2(x,s); vv=v; vec3 p=sheetP(m);
 if(uFlat>.5){vec3 L=vec3(2.,-3.,58.);p=L+(p-L)*(58./(58.-p.z));}
 wp=p; gl_Position=vec4((proj(p)-uView.zw)/uView.xy,0.,1.);}`;
  const CUT = `float keep(vec2 m,float pxs,out float ed){vec2 b=bound(m.y);float j=n1(m.y*9.)*.05+n1(m.y*31.)*.02;b+=j;
 float e=xEdge(m.x).x+n1(m.x*7.)*.0105; float d=min(min(m.x-b.x,b.y-m.x),min(XR-m.x,m.y-e)); ed=d; return smoothstep(0.,pxs*1.5,d);}
`;
  const SHF = SHEET + CUT + `in vec2 m; in vec3 wp; in float vv; out vec4 o; uniform float uFade;
void main(){ float ed; float pxs=length(vec2(dFdx(m.x),dFdy(m.x)))+length(vec2(dFdx(m.y),dFdy(m.y)));
 float cov=keep(m,pxs*.7,ed); if(cov<=0.)discard;
 float h=.03; vec3 px=sheetP(m+vec2(h,0.))-sheetP(m-vec2(h,0.)), ps=sheetP(m+vec2(0.,h))-sheetP(m-vec2(0.,h));
 vec3 n=normalize(cross(px,ps)); vec3 V=normalize(CP-wp); if(dot(n,V)<0.)n=-n;
 vec3 tx=normalize(px), ts=normalize(ps); vec2 tc=vec2(m.x+11.,m.y+uBase)/vec2(16.,20.);
 vec2 sl=(textureGrad(uTex,tc,vec2(pxs*.8/16.,0.),vec2(0.,pxs*.8/20.)).xy-.5)*.8;
 vec2 sl2=(textureGrad(uTex,tc*vec2(2.,2.)+.3,vec2(pxs/8.,0.),vec2(0.,pxs/10.)).yx-.5)*.8;
 float am=smoothstep(0.,.25,vv);
 sl=sl*1.25+sl2*.75*am;
 vec3 N=normalize(n-tx*sl.x-ts*sl.y);
 float c=max(dot(N,V),0.02), cg=max(dot(n,V),.02);
 vec2 q=gl_FragCoord.xy/vec2(textureSize(uScene,0));
 vec2 ro=vec2(dot(N-n,vec3(1,0,0)),dot(N-n,CU))*.030+vec2(n.x,dot(n,CU))*.004;
 vec3 bg=dec(texture(uScene,q-ro).rgb), b0=dec(texture(uScene,q).rgb);
 float fr=min(.082+.90*pow(1.-c,4.6),.92);
 vec3 r=reflect(-V,N), rb=reflect(-V,normalize(n-tx*sl.x*.35-ts*sl.y*.35));
 float oc=mix(.45,1.,smoothstep(-.5,.1,r.z));
 vec3 col=bg*(.95-.30*pow(1.-cg,2.5))*(1.-fr*.9);
 col+=env(r,max(lodOf(r),.5))*fr*oc*1.1+env(rb,2.6)*.030*oc;
 float am2=env(vec3(0,0,1),6.).g; col+=vec3(.95,1.,1.03)*am2*(.006+.010*am*abs(sl.x+sl.y)*4.);
 // 引っぱられて白くなる所
 float dh=length(vec2((m.x-uXg)*.8,m.y-uEg)); float st=uTens*uTens;
 col+=st*.10*exp(-dh*.35)*(.6+.4*n1(atan(m.x-uXg,m.y-uEg+.3)*24.));
 col+=exp(-ed*ed*1500.)*(.16+.22*env(n,4.).g);           // 切り口の光
 col*=1.-.15*exp(-pow(ed-.07,2.)*900.);
 col+=smoothstep(.35,0.,ed-0.)*.03;
 o=vec4(enc(mix(b0,col,cov*uFade)),1.);}`;
  const SDF_ = SHEET + CUT + `in vec2 m; in vec3 wp; in float vv; out vec4 o; uniform float uFade;
void main(){ float ed; float k=keep(m,.5,ed); float h=.42;
 float z0=sheetP(m).z, lap=(sheetP(m+vec2(h,0.)).z+sheetP(m-vec2(h,0.)).z-2.*z0)/(h*h);
 float ca=clamp(-lap*.055*smoothstep(0.,2.,z0),-.05,.09);
 float a=1.+k*uFade*(-.11+ca)*smoothstep(0.,.15,vv); o=vec4(vec3(sqrt(a)*.5),1.);}`;
  const POSTF = `in vec2 q; out vec4 o; uniform vec2 uRes; uniform float uDark;
float hs(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
void main(){vec2 u=q*.5+.5; vec3 c=dec(texture(uScene,u).rgb);
 vec3 bl=vec3(0.); for(int i=0;i<12;i++){float a=float(i)*2.39996,r=sqrt(float(i)+.5)*.0085;vec3 k=dec(texture(uScene,u+vec2(cos(a),sin(a)*uRes.x/uRes.y)*r).rgb);bl+=max(k-1.1,0.);}
 c+=bl*.018; vec2 v=q*vec2(.8,.9); c*=1.-.26*dot(v,v)*.6; c*=1.28*uDark;
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2));
 float g=hs(gl_FragCoord.xy+fract(uTime*7.)*91.)+hs(gl_FragCoord.xy+17.+fract(uTime*7.)*53.)-1.;
 o=vec4(c+g*.018*(1.-.5*c.g),1.);}`;

  function prog(vs, fs) {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const h = gl.createShader(t); gl.shaderSource(h, COMMON + (t === gl.FRAGMENT_SHADER ? FRAG : '') + s); gl.compileShader(h);
      if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h));
      gl.attachShader(p, h);
    }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
    return {p, u};
  }
  const P = {tex: prog(FSQ, TEXF), plate: prog(FSQ, PLATEF), roll: prog(FSQ, ROLLF), shadow: prog(SHV, SDF_), sheet: prog(SHV, SHF), post: prog(FSQ, POSTF)};
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  gl.bindVertexArray(gl.createVertexArray());
  // 板：横110、縦70の帯を、横方向にくり返して描く
  const ib = gl.createBuffer(), idx = []; for (let j = 0; j < 70; j++) idx.push(j*2, j*2+1, j*2+2, j*2+2, j*2+1, j*2+3);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  function tex(min, wrapS, wrapT) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, min === gl.NEAREST ? gl.NEAREST : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrapT); return t;
  }
  const C = gl.CLAMP_TO_EDGE, RP = gl.REPEAT, MM = gl.LINEAR_MIPMAP_LINEAR;
  const tEdge = tex(gl.NEAREST, C, C); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, 64, 1);
  const fb = gl.createFramebuffer(), tWr = tex(MM, RP, RP);
  gl.texStorage2D(gl.TEXTURE_2D, 12, gl.RGBA8, 2048, 2048); if (aniso) gl.texParameteri(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tWr, 0);
  gl.viewport(0, 0, 2048, 2048); gl.useProgram(P.tex.p); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.generateMipmap(gl.TEXTURE_2D);
  let tPlate, tEnv, sc = [], W = 0, H = 0;
  const view = {sx: 1, sy: 1, ox: 0, oy: 0};
  function image(img, wrapS, mip) {
    const t = tex(mip ? MM : gl.LINEAR, wrapS, C); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D); return t;
  }
  function resize(cw, ch, dpr, at = .33) {
    W = Math.round(cw*dpr); H = Math.round(ch*dpr); cv.width = W; cv.height = H;
    const A = 2.173913, a = ch/cw;                       // 横幅に合わせ、上下を切る。細長すぎる画面だけ横を切る
    if (a <= A) { view.sx = 1; view.sy = a/A; const top = Math.min(Math.max(.385*A - at*a, 0), A - a); view.oy = 1 - 2*(top + a/2)/A; view.ox = 0; }
    else { view.sy = 1; view.sx = A/a; view.oy = 0; view.ox = 0; }
    sc.forEach(s => { gl.deleteTexture(s.t); gl.deleteFramebuffer(s.f); });
    sc = [0, 1].map(() => { const t = tex(gl.LINEAR, C, C); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGB10_A2, W, H); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return {t, f}; });
  }
  const NAMES = ['uPlate', 'uEnv', 'uTex', 'uEdge', 'uScene'];
  function use(p, st, scene) {
    gl.useProgram(p.p); const u = p.u, ts = [tPlate, tEnv, tWr, tEdge, scene];
    NAMES.forEach((n, i) => { if (u[n] !== undefined && ts[i]) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, ts[i]); gl.uniform1i(u[n], i); } });
    const f = (n, v) => u[n] !== undefined && gl.uniform1f(u[n], v), v4 = (n, v) => u[n] !== undefined && gl.uniform4fv(u[n], v);
    v4('uView', [view.sx, view.sy, view.ox, view.oy]); v4('uHand', [st.hand.x, 0, st.hand.z, 0]); v4('uTouch', st.touch);
    f('uTheta', st.theta); f('uBase', st.base); f('uS', st.S); f('uPull', st.sheet ? 1 : 0); f('uTime', st.time); f('uSpeed', st.speed); f('uTens', st.tens); f('uRub', st.rub); f('uVis', st.vis);
    f('uDist', st.dist); f('uSag', st.sag); f('uXg', st.xg); f('uEg', st.eg); f('uDrop', st.drop); f('uFade', st.fade); f('uDark', st.dark);
    if (u.uRes !== undefined) gl.uniform2f(u.uRes, W, H); return u;
  }
  const mesh = () => gl.drawElementsInstanced(gl.TRIANGLES, 420, gl.UNSIGNED_SHORT, 0, 110);
  return {
    view, resize,
    images(p, e) { tPlate = image(p, C, true); tEnv = image(e, RP, true); },
    draw(st) {
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tEdge); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 64, 1, gl.RGBA, gl.FLOAT, st.edge);
      gl.viewport(0, 0, W, H); gl.bindFramebuffer(gl.FRAMEBUFFER, sc[0].f); gl.disable(gl.BLEND);
      use(P.plate, st); gl.drawArrays(gl.TRIANGLES, 0, 3);
      const film = st.sheet && st.S - st.eg > .15;
      if (film) { const u = use(P.shadow, st); gl.uniform1f(u.uFlat, 1); gl.enable(gl.BLEND); gl.blendFunc(gl.DST_COLOR, gl.SRC_COLOR); mesh(); gl.disable(gl.BLEND); }
      use(P.roll, st); gl.drawArrays(gl.TRIANGLES, 0, 3);
      let last = sc[0].t;
      if (film) {
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, sc[0].f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, sc[1].f); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);
        gl.bindFramebuffer(gl.FRAMEBUFFER, sc[1].f); const u = use(P.sheet, st, sc[0].t); gl.uniform1f(u.uFlat, 0); mesh(); last = sc[1].t;
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); use(P.post, st, last); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
};
