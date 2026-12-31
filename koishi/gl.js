/* 描画。靴の中に回りこむ光は Blender で頂点ごとに焼き（src/bake.py）、差しこむ日ざし、影、小石、ピントのぼけをここで計算する。
   足の回転（LIFT, PIV）と太陽の向き（SUN）は src/bake.py と同じ値にすること */
window.KoishiGL = (cv, meta, bin, im, peb) => {
  const gl = cv.getContext('webgl2', {antialias: false, alpha: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const HF = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); if (!HF) return null;
  const SUN = (() => { const v = [.22, -.62, 1], l = Math.hypot(...v); return v.map(a => a/l); })(), LIFT = 14*Math.PI/180;
  const COM = `#version 300 es
precision highp float; precision highp sampler2D; precision highp sampler2DShadow;
uniform mat4 uVP,uSM; uniform vec3 uCam,uFwd,uSun; uniform float uLift,uUp,uDent,uTime; uniform vec4 uPeb; uniform mat3 uPR; uniform vec3 uPE;
const vec3 PIV=vec3(0.,22.5,.3);
`;
  const FR = `layout(location=0) out vec4 o; uniform sampler2DShadow uSh; uniform sampler2D uT; uniform float uNoSh;
float hs(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}
const vec3 SC=vec3(3.5,2.75,1.9);
float sunv(vec3 p,vec3 n){vec4 q=uSM*vec4(p+n*.05,1.);vec3 s=q.xyz*.5+.5;if(any(lessThan(s.xy,vec2(0.)))||any(greaterThan(s.xy,vec2(1.))))return 0.;float a=hs(gl_FragCoord.xy)*6.283,r=0.;
 for(int i=0;i<10;i++){float k=sqrt((float(i)+.5)/10.)*.0032,t=a+float(i)*2.39996;r+=texture(uSh,vec3(s.xy+vec2(cos(t),sin(t))*k,s.z-.0012));}return r*.1;}
// 小石が床や足の裏に落とす、近くの影
float occ(vec3 p,vec3 n){vec3 d=uPeb.xyz-p;float l=length(d),r=uPeb.w;return 1.-clamp(max(dot(n,d/l)*.75+.25,0.)*r*r/(l*l)*1.7,0.,.93);}
vec4 fin(vec3 c,vec3 p){return vec4(min(c,vec3(30.)),dot(p-uCam,uFwd));}
// 布の凹凸に、焼いた光を当てる。光は、はき口のほうから来る
vec3 bump(vec3 e,vec3 n,vec3 m,vec3 p){vec3 D=normalize(vec3(-p.x*.15,-1.5,7.5)-vec3(0.,p.y,p.z));float a=.62+.38*dot(n,D),b=.62+.38*dot(m,D);return e*clamp(b/max(a,.12),.25,2.2)+(1.-uLift)*vec3(.075,.068,.055)*max(dot(m,normalize(vec3(-1.,-.35,.45)))+.25,0.)*exp(-(p.x+3.5)*.28);}   // 踏んだあとは、横のメッシュから入る光だけ
`;
  const VS = `layout(location=0)in vec3 aP;layout(location=1)in vec4 aN;layout(location=2)in vec4 aL0;layout(location=3)in vec4 aL1;layout(location=4)in vec4 aL2; out vec3 wp,wn,E,rp; out float vc;
vec3 dl(vec4 a){return a.rgb*a.rgb*2.;}
void main(){vec3 P=aP/1000.,N=aN.xyz/127.;rp=P;vc=aN.w/127.;
 E=uLift<.5?mix(dl(aL0),dl(aL1),uLift*2.):mix(dl(aL1),dl(aL2),uLift*2.-1.);E*=1.+uUp*.09;
#ifdef FOOT
 float a=uLift*${LIFT},c=cos(a),s=sin(a);vec3 q=P-PIV;P=PIV+vec3(q.x,c*q.y+s*q.z,-s*q.y+c*q.z);N=vec3(N.x,c*N.y+s*N.z,-s*N.y+c*N.z);
 vec2 e=P.xy-uPeb.xy;float g=exp(-dot(e,e)/.42)*uDent*step(P.z,3.2);P.z+=g;N.xy+=N.z*g*e*3.6*vec2(1.);N=normalize(N); P+=vec3(0.,-.35,1.)*uUp;
#endif
 wp=P;wn=N;gl_Position=uVP*vec4(P,1.);}`;
  const PR = {
    insole: ['', VS, `in vec3 wp,wn,E,rp; in float vc; void main(){vec3 n=normalize(wn);vec2 u=wp.xy;vec3 t=texture(uT,u/1.5).rgb;vec3 b=vec3(t.xy*2.-1.,0.);
 // 通気の穴。踏まれるところは布がつぶれて黒ずむ
 vec2 q=u/vec2(.62,.54);q.x+=.5*mod(floor(q.y),2.);vec2 id=floor(q),f=(fract(q)-.5)*vec2(.62,.54);
 float hd=length(f),ha=smoothstep(4.9,5.0,u.y),hole=smoothstep(.088,.070,hd)*ha,lip=smoothstep(.15,.085,hd)*ha;
 float wear=exp(-pow(length((u-vec2(0.,4.1))/vec2(2.3,3.)),4.))*.75+exp(-pow(length((u-vec2(-.1,18.))/vec2(3.6,2.5)),4.))*.8;
 float dirt=vn(u*1.3)*.5+vn(u*3.7)*.3+vn(u*11.)*.2;
 vec3 m=normalize(n+b*mix(.85,.45,wear)+vec3(f/max(hd,.01)*lip*(1.-hole)*-.55,0.));
 vec3 c=mix(vec3(.118,.168,.215),vec3(.165,.215,.26),t.b); c=mix(c,vec3(.135,.13,.12),wear*(.35+.5*dirt)); c*=.78+.44*dirt; c=mix(c,vec3(.40,.36,.30),smoothstep(.80,.92,vn(u*61.+7.))*smoothstep(.35,.8,vn(u*1.7+3.))*.55);   // 砂ぼこり
 c*=1.-hole*.93; float A=occ(wp,n)*(1.-.45*lip*(1.-hole));
 float sv=uNoSh>.5?0.:sunv(wp,n);vec3 V=normalize(uCam-wp); vec3 L=bump(E,n,m,wp)*A+SC*sv*max(dot(m,uSun),0.); vec3 k=c*L; k+=L*pow(1.-max(dot(m,V),0.),4.)*.05*(1.-hole); o=fin(k,wp);}`],
    upper: ['', VS, `in vec3 wp,wn,E,rp; in float vc; void main(){if(vc<0.)discard;vec3 n=normalize(wn);float side=smoothstep(.45,.75,abs(n.x));vec2 u=mix(vec2(wp.x,wp.y),vec2(wp.y,wp.z),step(.62,abs(n.x)));vec3 t=texture(uT,u/2.6).rgb;
 vec3 T=normalize(abs(n.x)>.62?vec3(0.,1.,0.):vec3(1.,0.,0.)),B=normalize(cross(n,T)); vec3 b=T*(t.x*2.-1.)+B*(t.y*2.-1.);
 float heel=smoothstep(9.15,9.05,wp.y+.12*sin(wp.z*2.)); // かかと側はなめらかな裏地
 float hb=vn(vec2(wp.y*38.,wp.z*38.)+wp.x*9.)-.5; b=mix(b,(T+B)*hb*.5,heel); float hole=(1.-smoothstep(.15,.6,t.b))*(1.-heel);
 // 縫い目
 float sx=abs(wp.y+.12*sin(wp.z*2.)-9.45),st=smoothstep(.055,.03,sx)*smoothstep(.30,.42,abs(fract(wp.z*2.8)-.5)),sg=smoothstep(.5,.0,sx);
 vec3 m=normalize(n+b*.9); vec3 c=mix(vec3(.40,.385,.36),vec3(.52,.49,.44),t.b);c=mix(c,vec3(.30,.30,.31),heel);c*=.82+.3*vn(u*2.3); c*=1.-.35*sg*(1.-st);c=mix(c,vec3(.62,.58,.5),st);
 c*=mix(.55,1.,smoothstep(0.,.16,vc)); c*=1.-.72*hole;
 float A=occ(wp,n)*mix(.45,1.,smoothstep(.0,1.1,wp.z)); float sv=uNoSh>.5?0.:sunv(wp,n);vec3 L=bump(E,n,m,wp)*A+SC*sv*max(dot(m,uSun),0.);
 // 布の穴から透ける外の明るさ
 float out_=max(dot(-n,normalize(vec3(uSun.x,uSun.y*.3,1.))),0.); vec3 g=vec3(1.,.93,.80)*hole*(.10+.55*out_)*smoothstep(1.2,2.6,wp.z);
 o=fin(c*L+g+vec3(.020,.017,.013)*(1.-heel)*(.3+out_),wp);}`],
    foot: ['#define FOOT\n', VS, `in vec3 wp,wn,E,rp; in float vc; void main(){vec3 n=normalize(wn);
 // 靴下の編み目：足の裏からかかと、足首へ続けて巻く
 vec3 p=rp;vec2 ax=vec2(4.6,4.4);float rad,v,ph;vec2 q=p.yz-ax; if(q.x>0.&&q.y<q.x*1.1){rad=-q.y+.6;v=q.x;}else if(q.y<0.){rad=length(q)+.6*smoothstep(-2.,0.,q.x);ph=atan(-q.x,-q.y);v=-ph*4.;}else{rad=-q.x+.4;v=-6.283-q.y;}
 float ua=atan(p.x,max(rad,.35)),u=ua*3.3; vec2 uv=vec2(u,v)/2.5;vec2 dx=dFdx(uv),dy=dFdy(uv); if(max(length(dx),length(dy))>.2){dx=vec2(.02,0.);dy=vec2(0.,.02);} vec3 t=textureGrad(uT,uv,dx,dy).rgb;
 vec3 T=normalize(cross(n,abs(n.x)>.8?vec3(0,1,0):vec3(0.,n.z,-n.y)+vec3(0,1e-3,0))),B=cross(n,T); T=normalize(vec3(1,0,0)-n*n.x);B=cross(n,T); vec3 m=normalize(n+(T*(t.x*2.-1.)+B*(t.y*2.-1.))*1.15);
 float fz=vn(uv*260.)-.5; m=normalize(m+T*fz*.25);
 float patch_=smoothstep(3.42,3.38,v+.0)*step(-9.5,v)*smoothstep(2.9,2.86,abs(u)); float marl=vn(vec2(u*9.,v*30.))*.6+vn(uv*vec2(20.,130.))*.4;
 vec3 c=mix(vec3(.30,.295,.285),vec3(.58,.565,.53),marl); c=mix(c,vec3(.085,.105,.15)*(.7+.6*marl),patch_); c*=.40+.72*t.b;
 float grime=exp(-pow(length((p.xy-vec2(0.,4.))/vec2(2.2,2.8)),4.))+exp(-pow(length((p.xy-vec2(0.,17.5))/vec2(3.6,2.4)),4.)); c=mix(c,c*vec3(.70,.66,.60),grime*step(p.z,2.)*(.4+.6*vn(p.xy*2.)));
 float A=occ(wp,n)*mix(1.,.55+.55*t.b,.8); vec3 V=normalize(uCam-wp); if(dot(n,V)<0.&&!gl_FrontFacing){o=fin(vec3(0.),wp);return;}
 float sv=uNoSh>.5?0.:sunv(wp,n);float nl=dot(m,uSun); vec3 L=bump(E,n,m,wp)*A+SC*sv*max((nl+.12)/1.12,0.); float f=pow(1.-max(dot(n,V),0.),3.);
 o=fin(c*L+L*f*.10*(.5+fz),wp);}`],
    peb: ['', `layout(location=0)in vec3 aP;layout(location=1)in vec3 aN; out vec3 wp,wn,lp; void main(){lp=aP;wp=uPR*aP+uPeb.xyz;wn=uPR*aN;gl_Position=uVP*vec4(wp,1.);}`,
      `in vec3 wp,wn,lp; float hh(vec3 p){return v3(p*7.)*.45+v3(p.yzx*19.+3.)*.3+v3(p.zxy*47.+7.)*.25;} void main(){vec3 n=normalize(wn);float e=.012,h=hh(lp);vec3 g=vec3(hh(lp+vec3(e,0,0)),hh(lp+vec3(0,e,0)),hh(lp+vec3(0,0,e)))-h;vec3 m=normalize(n-uPR*(g-dot(g,transpose(uPR)*n)*(transpose(uPR)*n))/e*.075);
 vec3 c=mix(vec3(.26,.245,.225),vec3(.47,.44,.40),smoothstep(.3,.7,h)); vec3 ld=lp+.03*vec3(v3(lp*40.),v3(lp*40.+5.),v3(lp*40.+11.));float s1=v3(ld.yzx*34.)*.7+v3(ld*83.)*.3,s2=v3(ld.zxy*31.+9.)*.7+v3(ld*77.+4.)*.3;c=mix(c,vec3(.07,.068,.066),smoothstep(.60,.72,s1)*.62);c=mix(c,vec3(.72,.69,.64),smoothstep(.60,.76,s2)*.6);c=mix(c,vec3(.42,.27,.17),smoothstep(.55,.8,v3(lp*4.+3.))*.45);
 vec3 V=normalize(uCam-wp),D=normalize(vec3(-wp.x*.1,-.85,.62)); float low=smoothstep(-.42,.25,(wp.z-uPeb.z));
 vec3 L=uPE*(.26+.95*pow(max(.5+.5*dot(m,D),0.),1.6))*mix(.30,1.,low)*mix(1.,.6,max(n.z,0.)*(1.-uLift)); L+=(1.-uLift)*vec3(.085,.077,.064)*pow(max(dot(normalize(mix(n,m,.45)),normalize(vec3(-1.,-.45,.45)))*.5+.5,0.),2.);float sv=uNoSh>.5?0.:sunv(wp,n); L+=SC*sv*max(dot(m,uSun),0.);
 vec3 k=c*L; vec3 H=normalize(V+uSun),H2=normalize(V+D);k+=SC*sv*pow(max(dot(m,H),0.),40.)*.10+uPE*pow(max(dot(m,H2),0.),14.)*.10+uPE*pow(1.-max(dot(m,V),0.),4.)*.10*low; o=fin(k,wp);}`],
    dust: ['', `out float al; uniform sampler2DShadow uSh; uniform float uPx; float h1(float n){return fract(sin(n*91.7)*43758.5);} void main(){float i=float(gl_VertexID);vec3 s=vec3(h1(i),h1(i+70.),h1(i+170.));vec3 p=vec3((s.x-.5)*7.,fract(s.y+uTime*.004*(s.x-.3))*13.-2.,fract(s.z-uTime*.006*(.4+s.y))*7.);p+=.25*sin(uTime*vec3(.31,.23,.27)*(1.+s)+s.zxy*6.);
 vec4 q=uSM*vec4(p,1.);al=texture(uSh,q.xyz*.5+.5)*(.3+.7*h1(i+33.));gl_Position=uVP*vec4(p,1.);float w=gl_Position.w;gl_PointSize=uPx*(.02+.03*s.x)/w+uPx*.0016*abs(w-uPE.x);al*=min(1.,3./gl_PointSize*uPx*.001);}`,
      `in float al; void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;o=vec4(vec3(1.5,1.35,1.1)*al*(1.-d*d)*.55,0.);}`],
    post: ['', `out vec2 uv; void main(){uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(uv*2.-1.,0.,1.);}`,
      `in vec2 uv; uniform vec2 uRes; uniform vec4 uP; uniform vec2 uQ; // uP=(ピントの距離, ぼけ, 明るさ, 暗転) uQ=(痛み, 時間)
float coc(float d){return clamp(uP.y*abs(d-uP.x)/max(d,.5),0.,1.)*uRes.y*.017;}
void main(){vec4 s=textureLod(uT,uv,0.);float r0=coc(s.a),mx=uRes.y*.017,a=hs(gl_FragCoord.xy)*6.283;vec3 c=s.rgb;float w=1.;
 for(int i=1;i<30;i++){float r=sqrt(float(i)/30.)*mx,t=a+float(i)*2.39996;vec4 q=textureLod(uT,uv+vec2(cos(t),sin(t))*r/uRes,0.);float k=coc(q.a);if(q.a>s.a)k=min(k,r0*1.5);float g=smoothstep(r-1.5,r+.5,k)/(1.+k*k*.04);c+=q.rgb*g;w+=g;} c/=w;
 vec3 b=(textureLod(uT,uv,4.).rgb+textureLod(uT,uv,5.).rgb+textureLod(uT,uv,6.).rgb+textureLod(uT,uv,7.).rgb*.7);c=c*.93+b*.030; c*=uP.z;
 vec2 v=(uv*2.-1.)*vec2(.7,.92);float vg=dot(v,v);c*=1.-.42*vg*vg-.25*vg*step(uv.y,.5)*(1.-uv.y*2.);c*=1.-uP.w;c=mix(c,c*vec3(1.05,.42,.34),uQ.x*(.25+vg));
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(hs(gl_FragCoord.xy+fract(uQ.y*7.)*91.)-.5)*.026;o=vec4(c,1.);}`]
  };
  const P = {}; function prog(k, d, vs, fs) { const p = gl.createProgram(); [[gl.VERTEX_SHADER, COM + d + vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(k + gl.getShaderInfoLog(h)); gl.attachShader(p, h); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(k + gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } P[k] = {p, u}; }
  for (const k in PR) { const [d, v, f] = PR[k]; prog(k, d, v, COM + FR + f); if ('upper foot peb'.includes(k)) prog('s_' + k, d, v, COM + (k === 'upper' ? 'in float vc; void main(){if(vc<0.)discard;}' : 'void main(){}')); }
  const Bf = k => { const [o, n, t] = meta.b[k]; return new ({i2: Int16Array, u2: Uint16Array, i1: Int8Array, u1: Uint8Array})[t](bin, o, n); };
  const buf = (d, t = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; };
  function vao(l, ix) { const v = gl.createVertexArray(); gl.bindVertexArray(v); l.forEach(([d, n, t, z], i) => { buf(d); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, !!z, 0, 0); }); buf(ix, gl.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null); return {v, n: ix.length}; }
  const M = {}; for (const k of ['upper', 'insole', 'foot']) M[k] = vao([[Bf(k + 'p'), 3, gl.SHORT], [Bf(k + 'n'), 4, gl.BYTE], ...[0, 1, 2].map(i => [Bf(k + 'l' + i), 4, gl.UNSIGNED_BYTE, 1])], Bf(k + 't'));
  M.peb = vao([[peb.p, 3, gl.FLOAT], [peb.n, 3, gl.FLOAT]], peb.t); const none = gl.createVertexArray();
  const an = gl.getExtension('EXT_texture_filter_anisotropic'), tex = img => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (an) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t; };
  const T = {insole: tex(im.sole), upper: tex(im.mesh), foot: tex(im.knit)};
  // 日ざしの影
  const SZ = 1024, sh = gl.createTexture(), sf = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, sh); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SZ, SZ); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); gl.bindFramebuffer(gl.FRAMEBUFFER, sf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, sh, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  let W = 1, H = 1, fbM, fbR, rt, rc, rd, SM, VP;
  const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2], cross = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]], nz = a => { const l = Math.hypot(...a); return a.map(v => v/l); };
  const mul = (A, B) => { const r = new Float32Array(16); for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) r[c*4 + i] = A[i]*B[c*4] + A[4 + i]*B[c*4 + 1] + A[8 + i]*B[c*4 + 2] + A[12 + i]*B[c*4 + 3]; return r; };
  const view = (p, X, Y, F) => [X[0], Y[0], -F[0], 0, X[1], Y[1], -F[1], 0, X[2], Y[2], -F[2], 0, -dot(X, p), -dot(Y, p), dot(F, p), 1];
  function use(k, st, sun, F) { const {p, u} = P[k]; gl.useProgram(p); const f = (n, v) => u[n] && gl.uniform1f(u[n], v), v3 = (n, v) => u[n] && gl.uniform3fv(u[n], v);
    if (u.uVP) gl.uniformMatrix4fv(u.uVP, false, k[1] === '_' ? SM : VP); if (u.uSM) gl.uniformMatrix4fv(u.uSM, false, SM); v3('uCam', st.cam); v3('uFwd', F); v3('uSun', sun); f('uLift', st.lift); f('uUp', st.up); f('uDent', st.dent); f('uTime', st.time%500); f('uNoSh', 0); f('uPx', H); if (u.uPeb) gl.uniform4f(u.uPeb, ...st.pp, .35); if (u.uPR) gl.uniformMatrix3fv(u.uPR, false, st.pr); v3('uPE', k === 'dust' ? [st.focus, 0, 0] : st.pe);
    if (u.uSh) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, sh); gl.uniform1i(u.uSh, 1); } if (T[k] && u.uT) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T[k]); gl.uniform1i(u.uT, 0); } }
  const dr = m => { gl.bindVertexArray(m.v); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); };
  return {
    // 靴の中の点が、画面のどこに見えるか（左上が 0,0、右下が 1,1）
    at(p) { if (!VP) return null; const q = i => VP[i]*p[0] + VP[4 + i]*p[1] + VP[8 + i]*p[2] + VP[12 + i], w = q(3); return w > 0 ? [.5 + q(0)/w/2, .5 - q(1)/w/2] : null; },
    resize(w, h, d) {
      W = Math.max(2, Math.round(w*d)); H = Math.max(2, Math.round(h*d)); cv.width = W; cv.height = H; [fbM, fbR].forEach(f => f && gl.deleteFramebuffer(f)); [rc, rd].forEach(r => r && gl.deleteRenderbuffer(r)); rt && gl.deleteTexture(rt);
      const n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)); fbM = gl.createFramebuffer(); fbR = gl.createFramebuffer(); rc = gl.createRenderbuffer(); rd = gl.createRenderbuffer(); rt = gl.createTexture();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbM); gl.bindRenderbuffer(gl.RENDERBUFFER, rc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA16F, W, H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rc); gl.bindRenderbuffer(gl.RENDERBUFFER, rd); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, W, H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rd);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, rt); gl.texStorage2D(gl.TEXTURE_2D, 1 + Math.floor(Math.log2(Math.max(W, H))), gl.RGBA16F, W, H); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); gl.bindFramebuffer(gl.FRAMEBUFFER, fbR); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, rt, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    },
    draw(st) {
      // 靴の中の座標で描く。sun は靴の傾きで向きが変わる（st.toShoe）
      const sun = nz(st.toShoe(SUN)), c0 = [0, 8, 2], X = nz(cross([0, 0, 1], sun)), Y = cross(sun, X), F0 = sun.map(v => -v), e = c0.map((v, i) => v + sun[i]*20); SM = mul([1/13, 0, 0, 0, 0, 1/13, 0, 0, 0, 0, -2/42, 0, 0, 0, -1, 1], view(e, X, Y, F0)); 
      const F = nz(sub(st.look, st.cam)), R0 = nz(cross(F, [0, 0, 1])), U0 = cross(R0, F), cr = Math.cos(st.roll), sr = Math.sin(st.roll), R = R0.map((v, i) => v*cr + U0[i]*sr), U = U0.map((v, i) => v*cr - R0[i]*sr), t = Math.tan(st.fov/2), n = st.near, f = 90; VP = mul([H/W/t, 0, 0, 0, 0, 1/t, 0, 0, 0, 0, -(f + n)/(f - n), -1, 0, 0, -2*f*n/(f - n), 0], view(st.cam, R, U, F));
      gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.depthMask(true);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sf); gl.viewport(0, 0, SZ, SZ); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); for (const k of ['upper', 'foot', 'peb']) { use('s_' + k, st, sun, F); dr(M[k]); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbM); gl.viewport(0, 0, W, H); gl.clearBufferfv(gl.COLOR, 0, [1.5, 1.72, 2.0, 60]); gl.clear(gl.DEPTH_BUFFER_BIT);
      use('foot', st, sun, F); dr(M.foot); use('peb', st, sun, F); dr(M.peb); gl.enable(gl.CULL_FACE); use('insole', st, sun, F); dr(M.insole); use('upper', st, sun, F); dr(M.upper); gl.disable(gl.CULL_FACE);
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE); gl.depthMask(false); use('dust', st, sun, F); gl.bindVertexArray(none); gl.drawArrays(gl.POINTS, 0, 70); gl.disable(gl.BLEND); gl.depthMask(true);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fbM); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fbR); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, rt); gl.generateMipmap(gl.TEXTURE_2D); gl.disable(gl.DEPTH_TEST); const {p, u} = P.post; gl.useProgram(p); gl.uniform1i(u.uT, 0); gl.uniform2f(u.uRes, W, H); gl.uniform4f(u.uP, st.focus, st.blur, st.exp, st.dark); gl.uniform2f(u.uQ, st.hurt, st.time%100); gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
};
