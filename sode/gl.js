/* 描画。洗面台は Blender で焼いた写真（src/scene.py）。腕、袖、泡、水、影はここで計算する。カメラは src/scene.py と同じ値にすること。
   腕の座標：原点=手首、+z=ひじの向き(s)、+y=手の甲。左腕の形を、右は鏡にして使う */
window.SodeGL = (cv, meta, bin, im) => {
  const gl = cv.getContext('webgl2', {antialias: true, alpha: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const PI = 12*Math.PI/180, CP = [0, -26, 70], F = [0, Math.sin(PI), -Math.cos(PI)], U = [0, Math.cos(PI), Math.sin(PI)], TX = .27, TY = TX/.44;
  const COM = `#version 300 es
precision highp float; precision highp sampler2D;
const vec3 CP=vec3(0.,-26.,70.),CF=vec3(0.,${F[1]},${F[2]}),CU=vec3(0.,${U[1]},${U[2]}),KD=vec3(${meta.key}),KC=vec3(${meta.kc.map(v => v.toFixed(4))});
uniform vec3 uV; uniform vec2 uRes; uniform float uTime; uniform vec3 uSH[9]; uniform vec4 uCa[6],uCb[6];
vec4 proj(vec3 p){vec3 d=p-CP;float w=dot(d,CF);return vec4(d.x/uV.x,(dot(d,CU)-uV.z*w)/uV.y,(w-10.)/110.*w-w*.06,w);}
vec3 irr(vec3 n){return max(uSH[0]*.282095+uSH[1]*.488603*n.y+uSH[2]*.488603*n.z+uSH[3]*.488603*n.x+uSH[4]*1.092548*n.x*n.y+uSH[5]*1.092548*n.y*n.z+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[7]*1.092548*n.x*n.z+uSH[8]*.546274*(n.x*n.x-n.y*n.y),0.);}
`;
  const FR = `out vec4 o; uniform sampler2D uEnv;
vec3 env(vec3 d,float l){vec2 u=vec2(.5+atan(d.x,d.y)/6.2831853,acos(clamp(d.z,-1.,1.))/3.1415927);vec3 c=textureLod(uEnv,u,l).rgb;return c*c*16.;}
float hs(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec3 fin(vec3 c){vec2 v=(gl_FragCoord.xy/uRes*2.-1.)*vec2(.7,.9); c*=.98-.30*dot(v,v)*.62; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); return pow(clamp(c,0.,1.),vec3(1./2.2))+(hs(gl_FragCoord.xy+fract(uTime*7.)*91.)-.5)*.014;}
float capS(vec3 ro,vec3 rd,vec3 a,vec3 b,float r,float k){vec3 ba=b-a,oa=ro-a;float od=dot(oa,rd),db=dot(rd,ba),bb=dot(ba,ba),ob=dot(oa,ba);vec2 h=vec2(-od*bb+db*ob,ob-od*db)/max(bb-db*db,1e-3);h.x=max(h.x,.01);h.y=clamp(h.y,0.,1.);
 float d=length(a+ba*h.y-ro-rd*h.x)-r;float s=clamp(k*d/h.x+.5,0.,1.);return s*s*(3.-2.*s);}
// x=まわりの光のさえぎられ方 y=窓の光の影。k0 から3つは自分の腕なので、とばせる
vec2 shade(vec3 p,vec3 n,int skip){float a=1.,s=1.;for(int i=0;i<6;i++){if(i/3==skip)continue;vec3 A=uCa[i].xyz,B=uCb[i].xyz;float r=uCa[i].w;if(r<.01)continue;vec3 ba=B-A;float t=clamp(dot(p-A,ba)/dot(ba,ba),0.,1.);vec3 d=A+ba*t-p;float l=max(length(d),r*.9);
  a*=1.-min(max(dot(d,n)/l,0.)*r*r/(l*l)*.95,.85);s*=1.-(1.-capS(p,KD,A,B,r,1.6))*.85;}return vec2(a,s);}
`;
  const AV = `uniform mat3 uM; uniform vec3 uO;`;
  const ARM = `layout(location=0)in vec4 aP;layout(location=1)in vec4 aN;layout(location=2)in vec4 aQ;layout(location=3)in vec4 aR;layout(location=4)in vec2 aC;${AV} uniform float uMix; uniform float uFoam;
out vec3 wp,wn,lp; out vec2 cc; out float ao; void main(){vec3 P=mix(aP.xyz,aQ.xyz,uMix)/1000.,N=normalize(mix(aN.xyz,aR.xyz,uMix));ao=mix(aP.w,aQ.w,uMix)/1000.;lp=aP.xyz/1000.;cc=aC;
#ifdef FOAM
 float b=.5+.5*sin(lp.x*1.9+lp.z*1.3+uTime*.15)*sin(lp.z*1.7-lp.y*2.1+1.);P+=N*(.10+.62*b*b)*uFoam*smoothstep(3.8,1.,lp.z);
#endif
 wp=uM*P+uO;wn=uM*N;gl_Position=proj(wp);}`;
  const PR = {
    bg: [`out vec2 q; out vec3 rd; void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);q=vec2(p.x*uV.x/${TX},(p.y*uV.y+uV.z)/${TY});rd=CF+vec3(1,0,0)*p.x*uV.x+CU*(p.y*uV.y+uV.z);gl_Position=vec4(p,.9999,1.);}`,
      `in vec2 q; in vec3 rd; uniform sampler2D uT,uPos; uniform float uFlow; uniform vec4 uHit;
void main(){vec2 u=vec2(q.x*.5+.5,.5-q.y*.5);vec3 p=texture(uPos,u).rgb*vec3(64,90,32)+vec3(-32,-52,-16);
 // 底を流れる水。落ちた所から輪が広がり、排水口へ集まる
 vec2 e=p.xy-uHit.xy;float r=length(e),fl=uFlow*smoothstep(-8.5,-12.,p.z)*smoothstep(13.,3.,r);vec2 g=vec2(0.);
 if(fl>.001){float w=.4*vn(p.xy*1.1+uTime*2.)+.3*vn(p.xy*2.3-uTime*3.1);float f=sin(r*3.4-uTime*21.+w*7.)*exp(-r*.24);g=(e/(r+.3)*f+vec2(vn(p.xy*1.6+vec2(0.,uTime*4.))-.5,vn(p.xy*1.6+vec2(7.,uTime*4.4))-.5)*1.3)*fl;u+=g*vec2(.007,.0035);}
 vec3 c=texture(uT,u).rgb;c=c*c*2.; vec2 s=p.y>-30.?shade(p,vec3(0,0,1),-1):vec2(1.); c*=(.50*s.x+.50*s.y*mix(s.x,1.,.55))*vec3(1.)+(1.-s.x)*vec3(.035,.012,.0);
 if(fl>.001){vec3 n=normalize(vec3(-g*.75,1.));vec3 k=env(reflect(normalize(rd),n),1.5);c+=k*.05*fl+vec3(.9,.95,1.)*smoothstep(.55,1.3,length(g))*.22*fl;}
 // 流れていく泡
 float fo=uHit.w*fl*smoothstep(.60,.78,vn(p.xy*.9+e/(r+.4)*uTime*2.2)*.6+vn(p.xy*2.6+e/(r+.4)*uTime*2.2)*.5);c=mix(c,vec3(.80,.84,.86)*s.x,fo*.8);
 o=vec4(fin(c),1.);}`],
    arm: [ARM, `in vec3 wp,wn,lp; in vec2 cc; in float ao; uniform sampler2D uW; uniform float uWet,uCuf; uniform int uId;
float H(vec2 u){return texture(uW,u).r;}
void main(){if(lp.z>uCuf+2.6)discard; vec3 n=normalize(wn),V=normalize(CP-wp);float nail=smoothstep(1.04,.92,cc.x*2.01),rim=exp(-pow((cc.x*2.01-1.06)/.10,2.));
 float th=atan(lp.y,lp.x)/6.2831853+.5; vec2 u=vec2(th,(lp.z+3.)/22.);
 // 肌の色：大きなむら、関節の赤み、細かいきめ
 float m=vn(lp.xz*.8+lp.y*.5),m2=vn(lp.zx*vec2(3.1,2.6)+lp.y),m3=vn(lp.xz*17.+lp.y*9.);vec3 c=vec3(.585,.395,.300)*(.90+.14*m+.08*m2+.05*m3);
 c*=mix(vec3(1.),vec3(1.05,.76,.74),cc.y*.75); c*=mix(vec3(1.),vec3(1.04,.84,.82),smoothstep(-11.,-15.5,lp.z)*.8); float palm=smoothstep(.3,-.6,-0.)*0.;
 float vein=exp(-pow((lp.x+.5+.5*sin(lp.z*.55)+.2*sin(lp.z*1.7))/.20,2.))*step(0.,lp.y)*smoothstep(-7.,-2.,-lp.z)*0.+exp(-pow((lp.x-.7+.45*sin(lp.z*.42+1.))/.22,2.))*step(0.,lp.y)*.5; c*=1.-vein*vec3(.16,.07,.05);
 c*=1.-rim*vec3(.22,.33,.33)*(1.-nail); c=mix(c,vec3(.70,.45,.385),nail*.8);
 // きめと水。しずくは画像に描いた高さから
 vec3 T=normalize(cross(n,vec3(0,1,.2))),B=cross(n,T); vec2 g=vec2(vn(lp.xz*21.)-.5,vn(lp.zx*21.+5.)-.5)*.11*(1.-nail); float hand=smoothstep(2.6,-.6,lp.z)*uWet;
 g+=(vec2(vn(vec2(lp.x*2.2,lp.z*1.1+uTime*9.))-.5,vn(vec2(lp.x*2.2+9.,lp.z*1.1+uTime*8.))-.5)*.75+vec2(vn(lp.xz*5.+uTime*6.)-.5,vn(lp.zx*5.+uTime*6.)-.5)*.35)*hand;
 vec2 e=vec2(1./128.,1./256.);float h=H(u);if(th<.02||th>.98)h=0.;vec2 dg=vec2(H(u+vec2(e.x,0.))-H(u-vec2(e.x,0.)),H(u+vec2(0.,e.y))-H(u-vec2(0.,e.y)));
 vec3 ww=uM*vec3(-sin(th*6.2831853-3.14159),cos(th*6.2831853-3.14159),0.),ws=uM*vec3(0,0,1); vec3 n2=normalize(n+(T*g.x+B*g.y)*mix(1.,.16,hand)),nw=normalize(n+T*g.x+B*g.y-ww*dg.x*1.7-ws*dg.y*1.7);
 float drop=smoothstep(.10,.32,h),wet=max(hand,drop); c*=1.-.10*wet;
 vec2 s=shade(wp+n*.2,n,uId); float A=ao*s.x; vec3 kd=vec3(max((dot(n2,KD)+vec3(.30,.17,.13))/vec3(1.30,1.17,1.13),0.)); vec3 E=irr(n2)*vec3(pow(A,.75),A,pow(A,1.05))+KC*kd*s.y*mix(1.,ao,.6);
 float cu=1.-.75*exp(-max(uCuf-lp.z,0.)*1.1)*step(lp.z,uCuf+.3); c*=E*cu;
 vec3 r=reflect(-V,nw);float nv=max(dot(nw,V),0.),f=.022+.5*pow(1.-nv,5.);c+=env(r,mix(mix(4.6,2.2,nail),.9,wet))*f*A*cu*mix(mix(.55,1.6,nail),1.7,wet);
 vec3 hv=normalize(KD+V);c+=KC*pow(max(dot(nw,hv),0.),mix(22.,420.,wet))*mix(.028,1.9,wet)*s.y*cu;
 o=vec4(fin(c),1.);}`],
    foam: ['#define FOAM\n' + ARM, `in vec3 wp,wn,lp; in vec2 cc; in float ao; uniform sampler2D uT; uniform float uFoam,uCuf; uniform int uId;
void main(){if(lp.z>min(uCuf-.1,4.))discard; vec3 w=abs(transpose(uM)*normalize(wn));w*=w;vec3 q=lp*.24;q.z+=uTime*.004;vec3 a=texture(uT,q.zy).rgb,b=texture(uT,q.zx).rgb,d=texture(uT,q.xy).rgb;w/=w.x+w.y+w.z;
 float low=a.b*w.x+b.b*w.y+d.b*w.z; float k=low*.55+.45*vn(lp.xz*.62+lp.y*.4)+.12*(vn(lp.zx*3.)-.5)-smoothstep(1.2,4.,lp.z)*.55; float th=mix(1.02,.10,pow(uFoam,.75)); float al=smoothstep(th-.015,th+.05,k); if(al<.35)discard;
 vec3 n=normalize(wn),V=normalize(CP-wp),T=normalize(cross(n,vec3(0,1,.2))),B=cross(n,T);vec2 g=((a.rg-.5)*w.x+(b.rg-.5)*w.y+(d.rg-.5)*w.z)*2.;float ed=smoothstep(th+.16,th,k); n=normalize(n+T*g.x*1.0+B*g.y*1.0);
 vec2 s=shade(wp+n*.4,n,uId);vec3 E=irr(n)*mix(ao,1.,.35)*s.x+KC*max((dot(n,KD)+.35)/1.35,0.)*s.y; vec3 c=vec3(.60,.615,.625)*E*mix(1.,.78,ed)*(1.-.50*smoothstep(.05,.9,dot(g,g)))+vec3(.012,.006,.004);
 c+=env(reflect(-V,n),2.)*(.02+.3*pow(1.-max(dot(n,V),0.),5.))*.8; o=vec4(fin(c),1.);}`],
    slv: [`layout(location=0)in vec4 aP;layout(location=1)in vec4 aN;layout(location=2)in vec4 aQ;layout(location=3)in vec4 aR;layout(location=4)in vec2 aU;${AV} uniform float uMix,uSq;
out vec3 wp,wn; out vec2 q; out float ao; void main(){vec3 P=mix(aP.xyz,aQ.xyz,uMix)/400.;ao=mix(aP.w,aQ.w,uMix)/400.;q=aU;vec3 N=normalize(mix(aN.xyz,aR.xyz,uMix));P.y-=uSq*exp(-pow((aU.y-1.4)/2.4,2.))*max(P.y,0.)*.10;wp=uM*P+uO;wn=uM*N;gl_Position=proj(wp);}`,
      `in vec3 wp,wn; in vec2 q; in float ao; uniform sampler2D uT,uW; uniform int uId; uniform float uSide;
void main(){vec3 n=normalize(wn),V=normalize(CP-wp);if(!gl_FrontFacing==(uSide<0.))n=n; if(dot(n,V)<0.)n=mix(n,-n,step(q.y,.1)); float m=q.y;
 vec3 T=normalize(uM*vec3(cos(q.x*6.2831853+1.5708),sin(q.x*6.2831853+1.5708),0.)),B=normalize(uM*vec3(0,0,1)); vec2 uv=vec2(q.x*6.,m/4.6);vec3 t=texture(uT,uv).rgb;
 float cuff=1.-smoothstep(5.35,5.55,m),fw=fwidth(q.x*56.),dt=1.-smoothstep(.35,.9,fw); float rb=cos(q.x*56.*6.2831853); vec2 g=(t.rg-.5)*vec2(1.25,1.25);
 g.x+=sin(q.x*56.*6.2831853)*cuff*.62*dt; float seam=exp(-pow((m-5.45)/.11,2.)); g.y+=(m-5.45)*seam*7.;
 vec3 n2=normalize(n+T*g.x+B*g.y*.8); vec3 c=vec3(.235,.238,.250)*mix(.62,1.5,t.b); c*=1.-cuff*dt*.30*(.5-.5*rb); c*=1.-seam*.35;
 // ぬれた所は濃い灰色になる
 float wt=texture(uW,vec2(q.x,clamp(m/14.,0.,1.))).r+(vn(vec2(q.x*70.,m*3.))-.5)*.13+(vn(vec2(q.x*24.,m*1.1))-.5)*.10; float w=smoothstep(.40,.53,wt); c*=mix(1.,.30,w);
 vec2 s=shade(wp+n*.4,n,uId); float A=ao*ao*mix(ao,1.,.4)*s.x; float nv=max(dot(n2,V),0.); vec3 E=irr(n2)*A+KC*max((dot(n2,KD)+.22)/1.22,0.)*s.y*mix(1.,ao*ao,.85);
 c=c*E+E*pow(1.-nv,3.)*.055*(1.-w)+env(reflect(-V,n2),4.)*(.02+.10*pow(1.-nv,4.))*w*A; if(m<-.3)c*=.35; o=vec4(fin(c),1.);}`],
    // 水の柱。後ろの景色がゆがんで見える
    jet: [`uniform vec4 uJ[3]; uniform vec4 uK; out vec3 wp,wn; out vec2 q; void main(){float a=float(gl_VertexID%26/2)/12.*6.2831853,v=float(gl_InstanceID+gl_VertexID%2)/24.;int i=int(uK.x);vec3 A=uJ[0].xyz,B=uJ[1].xyz;
 float t=uTime*uK.y; float w=sin(v*uK.z-t*13.)*.5+sin(v*uK.z*2.3-t*21.+a*2.)*.5; float r=mix(uJ[0].w,uJ[1].w,sqrt(v))*(1.+.13*w*v)+.12*smoothstep(.93,1.,v);vec3 c=mix(A,B,vec3(v,v,v));c.x+=sin(v*4.-t*3.)*uK.w*v;wn=vec3(cos(a),sin(a),.12*cos(v*uK.z-t*13.+a*2.));wp=c+vec3(cos(a),sin(a),0.)*r;q=vec2(a,v);gl_Position=proj(wp);}`,
      `in vec3 wp,wn; in vec2 q; uniform sampler2D uT; void main(){vec3 V=normalize(CP-wp),n=normalize(wn+vec3(vn(vec2(q.x*2.,q.y*9.-uTime*16.))-.5,vn(vec2(q.x*2.+4.,q.y*9.-uTime*16.))-.5,0.)*.7);float nv=abs(dot(n,V));
 vec2 u=gl_FragCoord.xy/uRes*2.-1.;u=vec2(u.x*uV.x/${TX},(u.y*uV.y+uV.z)/${TY});u+=n.xy*vec2(.10,.05);vec3 c=texture(uT,vec2(u.x*.5+.5,.5-u.y*.5)).rgb;c=c*c*2.*vec3(.86,.92,.94)*mix(.62,1.05,smoothstep(0.,.75,nv)); vec3 r=reflect(-V,n);c+=env(r,.8)*(.03+.55*pow(1.-nv,3.));vec3 h=normalize(KD+V);c+=KC*pow(max(dot(n,h),0.),160.)*1.2;
 o=vec4(fin(c),smoothstep(.02,.25,nv)*.94);}`],
    spl: [`layout(location=0)in vec4 aP; uniform float uPx; out float a; void main(){gl_Position=proj(aP.xyz);float w=gl_Position.w;gl_PointSize=max(abs(aP.w)*uPx/w,1.5);a=min(1.,abs(aP.w)*uPx/w/1.5);if(aP.w==0.)gl_Position=vec4(9.);}`,
      `in float a; void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;vec3 n=vec3(p.x,-p.y,sqrt(1.-r));float s=pow(max(dot(n,normalize(vec3(-.5,.55,.65))),0.),14.),e=smoothstep(.35,1.,r);vec3 c=vec3(.36,.42,.45)*(1.-e*.55)+vec3(1.5,1.7,1.8)*s;o=vec4(fin(c),(.28+.5*e+s)*a*smoothstep(1.,.8,r));}`],
    // あご。近すぎて、ぼやけて見える
    chin: [`out vec2 q; void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);q=p;gl_Position=vec4(p,-.99,1.);}`,
      `in vec2 q; uniform float uChin; void main(){float y=(q.y*uV.y)/uV.x,b=-uV.y/uV.x; vec2 p=vec2(q.x,y-(b-1.02+uChin));float r=length(p*vec2(.80,1.));float d=1.-r;float al=smoothstep(-.10,.13,d);if(al<.004)discard;float l=smoothstep(-.05,.75,d);vec3 c=mix(vec3(.23,.125,.085),vec3(.40,.235,.165),l)*(1.-.28*q.x)*(.9+.1*sin(p.x*3.));c*=mix(.62,1.,smoothstep(.0,.35,d));o=vec4(fin(c),al*.985);}`]
  };
  const P = {}; for (const k in PR) {
    const p = gl.createProgram(); [[gl.VERTEX_SHADER, COM + PR[k][0]], [gl.FRAGMENT_SHADER, COM + FR + (/arm|slv|foam/.test(k) ? 'uniform mat3 uM;' : '') + PR[k][1]]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(k + gl.getShaderInfoLog(h)); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(k + gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } P[k] = {p, u};
  }
  const B = k => { const [o, n, t] = meta.b[k]; return new ({i2: Int16Array, u2: Uint16Array, i1: Int8Array, u1: Uint8Array})[t](bin, o, n); };
  const buf = (d, t = gl.ARRAY_BUFFER, m = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, m); return b; }, at = (i, n, t, norm, off = 0, b) => { if (b) gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, norm, 0, off); };
  const mArm = (() => { const v = gl.createVertexArray(); gl.bindVertexArray(v); [['pa', gl.SHORT], ['na', gl.BYTE], ['pb', gl.SHORT], ['nb', gl.BYTE]].forEach(([k, t], i) => { buf(B(k)); at(i, 4, t, false); }); buf(B('c')); at(4, 2, gl.UNSIGNED_BYTE, true); const t = B('t'); buf(t, gl.ELEMENT_ARRAY_BUFFER); return {v, n: t.length}; })();
  /* 袖：となり合う2枚の形をつなぐ。法線はここで求める */
  const NA = meta.na, NM = meta.ms.length, NF = meta.cs.length, NV = NA*NM, mSlv = (() => {
    const s = B('s'), W = NA + 1, n = W*NM, p = new Int16Array(NF*n*4), nn = new Int8Array(NF*n*4), u = new Float32Array(n*2), ix = [];
    for (let f = 0; f < NF; f++) { const g = (j, i, c) => s[(f*NV + j*NA + (i + NA)%NA)*4 + c];
      for (let j = 0; j < NM; j++) for (let i = 0; i < W; i++) { const o = (f*n + j*W + i)*4, a = Math.min(j + 1, NM - 1), b = Math.max(j - 1, 0); for (let c = 0; c < 4; c++) p[o + c] = g(j, i, c);
        const x = [0, 1, 2].map(c => g(j, i + 1, c) - g(j, i - 1, c)), y = [0, 1, 2].map(c => g(a, i, c) - g(b, i, c)), m = [x[1]*y[2] - x[2]*y[1], x[2]*y[0] - x[0]*y[2], x[0]*y[1] - x[1]*y[0]], l = Math.hypot(...m) || 1; for (let c = 0; c < 3; c++) nn[o + c] = m[c]/l*127; } }
    for (let j = 0; j < NM; j++) for (let i = 0; i < W; i++) { u[(j*W + i)*2] = i/NA; u[(j*W + i)*2 + 1] = meta.ms[j]; if (j < NM - 1 && i < NA) { const a = j*W + i; ix.push(a, a + 1, a + W + 1, a, a + W + 1, a + W); } }
    const v = gl.createVertexArray(); gl.bindVertexArray(v); const P = buf(p), N = buf(nn); buf(u); at(4, 2, gl.FLOAT, false); buf(new Uint16Array(ix), gl.ELEMENT_ARRAY_BUFFER); return {v, n: ix.length, P, N, st: n*4};
  })();
  const NS = 90, spl = new Float32Array(NS*4), vS = gl.createVertexArray(); gl.bindVertexArray(vS); const bS = buf(spl, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); at(0, 4, gl.FLOAT, false); const vE = gl.createVertexArray(); gl.bindVertexArray(null);
  const an = gl.getExtension('EXT_texture_filter_anisotropic');
  function tex(img, rep, mip = true) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, rep > 1 ? gl.REPEAT : gl.CLAMP_TO_EDGE); if (an && mip) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  const T = {bg: tex(im.bg), pos: tex(im.pos, 0, false), env: tex(im.env, 1), knit: tex(im.knit, 2), foam: tex(im.foam, 2)}, sh = new Float32Array(meta.sh), dyn = {}; let W = 1, H = 1, V = [TX, TY, 0];
  const up = (k, c) => { if (!dyn[k]) dyn[k] = tex(c, 1, false); else { gl.bindTexture(gl.TEXTURE_2D, dyn[k]); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, c); } };
  function use(k, st, tx = {}) {
    const {p, u} = P[k]; gl.useProgram(p); let i = 0; for (const [n, t] of Object.entries({uEnv: T.env, ...tx})) if (u[n]) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u[n], i++); } gl.activeTexture(gl.TEXTURE0);
    if (u.uV) gl.uniform3fv(u.uV, V); if (u.uRes) gl.uniform2f(u.uRes, W, H); if (u.uTime) gl.uniform1f(u.uTime, st.time%100); if (u['uSH[0]']) gl.uniform3fv(u['uSH[0]'], sh); if (u['uCa[0]']) { gl.uniform4fv(u['uCa[0]'], st.ca); gl.uniform4fv(u['uCb[0]'], st.cb); } return u;
  }
  const f1 = (u, n, v) => u[n] && gl.uniform1f(u[n], v);
  return {
    resize(w, h, d) { W = cv.width = Math.round(w*d); H = cv.height = Math.round(h*d); const a = w/h; let tx = TX, ty = TX/a; if (ty > TY) { ty = TY; tx = TY*a; } V = [tx, ty, (TY - ty)*.12]; },
    // 画面の場所(-1〜1)と、目からの奥行きから、場所を求める
    ray(x, y, w) { const a = x*V[0]*w, b = (y*V[1] + V[2])*w; return [CP[0] + a, CP[1] + F[1]*w + U[1]*b, CP[2] + F[2]*w + U[2]*b]; },
    at(p) { const d = [p[0] - CP[0], p[1] - CP[1], p[2] - CP[2]], w = d[1]*F[1] + d[2]*F[2]; return [d[0]/(w*V[0]), ((d[1]*U[1] + d[2]*U[2])/w - V[2])/V[1], w]; },
    get ty() { return V[1]; },
    draw(st) {
      gl.viewport(0, 0, W, H); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT); st.arms.forEach((a, i) => { up('w' + i, a.wetC); up('s' + i, a.stainC); });
      gl.depthMask(false); let u = use('bg', st, {uT: T.bg, uPos: T.pos}); f1(u, 'uFlow', st.flow); gl.uniform4f(u.uHit, st.hit[0], st.hit[1], 0, st.fo); gl.bindVertexArray(vE); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true);
      const jet = () => { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); u = use('jet', st, {uT: T.bg}); gl.bindVertexArray(vE); st.jets.forEach((j, i) => { gl.uniform4fv(u['uJ[0]'], j.p); gl.uniform4f(u.uK, i, j.sp, j.f, j.w); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 26, 24); }); gl.disable(gl.BLEND); };
      const setA = (u, a, i) => { gl.uniformMatrix3fv(u.uM, false, a.m); gl.uniform3fv(u.uO, a.o); if (u.uId) gl.uniform1i(u.uId, i); f1(u, 'uCuf', a.c); };
      st.arms.forEach((a, i) => {
        u = use('arm', st, {uW: dyn['w' + i]}); setA(u, a, i); f1(u, 'uMix', a.curl); f1(u, 'uWet', a.wet); gl.bindVertexArray(mArm.v); gl.drawElements(gl.TRIANGLES, mArm.n, gl.UNSIGNED_SHORT, 0);
        if (st.foam > .002) { u = use('foam', st, {uT: T.foam}); setA(u, a, i); f1(u, 'uMix', a.curl); f1(u, 'uFoam', st.foam); gl.drawElements(gl.TRIANGLES, mArm.n, gl.UNSIGNED_SHORT, 0); }
        u = use('slv', st, {uT: T.knit, uW: dyn['s' + i]}); setA(u, a, i); const q = Math.max(0, Math.min(NF - 1.001, (a.c - meta.cs[0])/(meta.cs[NF - 1] - meta.cs[0])*(NF - 1))), k = q | 0; f1(u, 'uMix', q - k); f1(u, 'uSq', a.sq); f1(u, 'uSide', i ? 1 : -1); gl.bindVertexArray(mSlv.v);
        at(0, 4, gl.SHORT, false, k*mSlv.st*2, mSlv.P); at(2, 4, gl.SHORT, false, (k + 1)*mSlv.st*2, mSlv.P); at(1, 4, gl.BYTE, false, k*mSlv.st, mSlv.N); at(3, 4, gl.BYTE, false, (k + 1)*mSlv.st, mSlv.N); gl.drawElements(gl.TRIANGLES, mSlv.n, gl.UNSIGNED_SHORT, 0);
      });
      jet();
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); spl.fill(0); st.sp.slice(0, NS).forEach((s, i) => spl.set([s.p[0], s.p[1], s.p[2], s.r], i*4)); gl.bindBuffer(gl.ARRAY_BUFFER, bS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, spl); u = use('spl', st); f1(u, 'uPx', H/V[1]); gl.bindVertexArray(vS); gl.drawArrays(gl.POINTS, 0, NS);
      if (st.chin > .02) { gl.disable(gl.DEPTH_TEST); u = use('chin', st); f1(u, 'uChin', st.chin); gl.bindVertexArray(vE); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      gl.depthMask(true); gl.disable(gl.BLEND); gl.bindVertexArray(null);
    }
  };
};
