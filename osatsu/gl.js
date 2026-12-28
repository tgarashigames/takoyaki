/* 描画。背景は Blender で焼いた写真、お札はここで立体として描く。
   長さは cm。x=右、y=奥、z=上。お札の上の位置は a=左右（-W/2〜W/2）、b=先端からの長さ（0〜L）。
   カメラと差し込み口の寸法は src/scene.py と同じ値にすること */
window.OsatsuGL = (cv) => {
  const gl = cv.getContext('webgl2', {antialias: true, alpha: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const W = 6.6, L = 12.4, NX = 84, NY = 160, HW = 512, HH = 1024, SW = 24, SH = 48;
  const COMMON = `#version 300 es
precision highp float; precision highp sampler2D;
const vec3 CP=vec3(0.,-32.,29.), CF=vec3(0.,.668183,-.744), CU=vec3(0.,.744,.668183);
const float TH=.2, ASP=2.173913, W=6.6, L=12.4;
uniform vec4 uView,uBill,uFin,uCl,uCr; uniform float uTime,uLit,uTail,uLamp; uniform vec4 uCloth,uPr[5];
uniform sampler2D uP0,uP1,uFront,uBack,uH,uS,uC;
vec2 proj(vec3 p){vec3 d=p-CP;float w=dot(d,CF);return vec2(d.x/(w*TH),dot(d,CU)/(w*TH*ASP));}
float path(float y){float t=clamp((y+4.6)/2.9,0.,1.);return 1.28*t*t*(3.-2.*t);}   // 台から差し込み口へ上がる坂
float near(vec2 m,float sg,vec4 c){float d=(c.x-(W*.5-sg*m.x)-m.y)*.70711;return smoothstep(-c.x*1.0-.3,-c.x*.55,d)*smoothstep(1.2,2.4,c.y)*smoothstep(.1,.6,c.x);}   // 折れた角のまわりは、押さえられて平ら
float calm(vec2 m){return 1.-.80*max(near(m,1.,uCr),near(m,-1.,uCl));}
float cloth(vec2 p){vec2 e=p-uCloth.xy;e=vec2(e.x*.995+e.y*.09,e.y*.995-e.x*.09);vec2 k=abs(e)-1.62;return length(max(k,0.))+min(max(k.x,k.y),0.);}   // ハンカチまでの距離
float shade(vec2 p){return (1.-.55*smoothstep(.30,-.15,cloth(p)))*(1.-.40*smoothstep(.5,-.35,cloth(p+vec2(.55+uCloth.z,.12))));}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 h=fract(sin(vec2(i,i+1.)*127.1)*43758.5453);return mix(h.x,h.y,f)*2.-1.;}
vec3 fin(vec3 c,vec2 q){c*=1.-.30*dot(q*vec2(.7,.85),q*vec2(.7,.85));c*=1.12;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 vec2 g=gl_FragCoord_()+fract(uTime*7.)*91.;vec3 a=fract(vec3(g.xyx)*.1031);a+=dot(a,a.yzx+33.33);return c+(fract((a.x+a.y)*a.z)-.5)*.022;}
`;
  const PV = `out vec2 q; void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);q=p;gl_Position=vec4(p,.9999,1.);}`;
  const PF = `in vec2 q; out vec4 o; uniform vec3 uDig; uniform float uOn;
float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a,e=p-a;return length(e-d*clamp(dot(e,d)/dot(d,d),0.,1.));}
float digit(vec2 p,float n){ // 7つの線で数字を出す。10=横線
 if(n<-.5)return 9.; int k=int(n+.5); int m[11]=int[11](119,36,93,109,46,107,123,37,127,111,8); int b=m[k]; p.x-=p.y*.12; float d=9.,x=.36,y=.64,g=.07;
 if((b&1)>0)d=min(d,seg(p,vec2(-x+g,y),vec2(x-g,y))); if((b&2)>0)d=min(d,seg(p,vec2(-x,g),vec2(-x,y-g))); if((b&4)>0)d=min(d,seg(p,vec2(x,g),vec2(x,y-g)));
 if((b&8)>0)d=min(d,seg(p,vec2(-x+g,0.),vec2(x-g,0.))); if((b&16)>0)d=min(d,seg(p,vec2(-x,-y+g),vec2(-x,-g))); if((b&32)>0)d=min(d,seg(p,vec2(x,-y+g),vec2(x,-g))); if((b&64)>0)d=min(d,seg(p,vec2(-x+g,-y),vec2(x-g,-y)));
 return d;}
float bill(vec2 p){ // お札までの距離
 vec2 h=vec2(sin(uBill.z),cos(uBill.z)),r=vec2(h.y,-h.x),e=p-uBill.xy; float a=dot(e,r),b=-dot(e,h); vec2 k=abs(vec2(a,b-L*.5))-vec2(W,L)*.5; float d=length(max(k,0.))+min(max(k.x,k.y),0.);
 if(uCr.y>.6)d=max(d,(uCr.x-(W*.5-a)-b)*.707); if(uCl.y>.6)d=max(d,(uCl.x-(W*.5+a)-b)*.707); return d;}
void main(){vec2 p=q*uView.xy+uView.zw,uv=p*.5+.5; vec3 c=mix(texture(uP0,uv).rgb,texture(uP1,uv).rgb,uLit); c=c*c*4.;
 vec3 rd=CF+vec3(1,0,0)*p.x*TH+CU*p.y*TH*ASP; float t=-CP.z/rd.z; vec3 g=CP+rd*t; if(g.y>-4.6){for(int i=0;i<4;i++){t=(path(g.y)-CP.z)/rd.z;g=CP+rd*t;}}
 if(g.y<-1.9){float d=bill(g.xy),s=bill(g.xy+vec2(.30,.14)),f=bill(g.xy+vec2(0.,.35+uTail)); c*=1.-.50*smoothstep(.35,-.12,d); c*=1.-.42*smoothstep(.30,-.30,s); c*=1.-.35*uTail*smoothstep(1.2,-.6,f);}
 if(g.y<-1.9)c*=shade(g.xy);
 // 金額の窓
 t=(-.42-CP.y)/rd.y; vec3 w=CP+rd*t; vec2 z=(w.xz-vec2(-2.9,8.9)); if(abs(z.x)<2.9&&abs(z.y)<1.3){float d=9.; for(int i=0;i<3;i++)d=min(d,digit((z-vec2(-1.55+float(i)*1.5,0.))/1.25,uDig[i])*1.25); c+=uOn*vec3(1.6,.22,.05)*(smoothstep(.115,.06,d)*1.6+.16*exp(-d*3.2));
  float gh=9.; for(int i=0;i<3;i++)gh=min(gh,digit((z-vec2(-1.55+float(i)*1.5,0.))/1.25,8.)*1.25); c+=vec3(.012,.004,.003)*smoothstep(.115,.06,gh);}
 // 入れ口のランプ
 for(int i=0;i<2;i++){vec2 l=(p-proj(vec3(i==0?-4.3:4.3,-2.75,2.05)))*vec2(1.,ASP); float d=length(l*vec2(1.,1.25)); vec3 k=uLamp>0.?vec3(.12,1.,.38):vec3(1.,.10,.05); float a=abs(uLamp); c=mix(c,vec3(.01),smoothstep(.030,.026,d)*.7); c+=k*a*(smoothstep(.024,.016,d)*1.7+.09*exp(-d*d*260.)+.05*exp(-d*9.));}
 o=vec4(fin(c,q),1.);}`;
  // お札の形。しわは高さの地図 uH に、のこり具合 uS をかけたもの
  const BV = `out vec2 m; out vec3 wp,ta,tb; out float hh;
vec3 corner(vec3 p,float sg,vec4 c){ // 角の折れ。p=(a,b,z)
 float d=(c.x-(W*.5-sg*p.x)-p.y)*.70711; if(d<=0.||c.y<.002)return p; float R=.10,f=min(d/R,c.y),t=d-R*f; vec2 n=vec2(sg,-1.)*.70711;
 float al=R*sin(f)+t*cos(f),up=R*(1.-cos(f))+t*sin(f); return vec3(p.xy+n*(al-d),p.z+up);}
vec3 sheet(vec2 k){vec3 p=vec3(k,0.); p=corner(p,1.,uCr); p=corner(p,-1.,uCl);
 float tl=smoothstep(L*.72,L,k.y); p.z+=uTail*tl*tl*(1.-.10*k.x*k.x*.3);
 float an=uBill.z; vec2 h=vec2(sin(an),cos(an)),r=vec2(h.y,-h.x);
 vec2 w=uBill.xy+r*p.x-h*p.y; return vec3(w,path(w.y)+p.z);}
void main(){vec2 k=vec2((float(gl_VertexID%2+gl_InstanceID)/${NX}.-.5)*W,float(gl_VertexID/2)/${NY}.*L); m=k; vec2 uv=vec2(k.x/W+.5,k.y/L);
 float e=.05; vec3 p=sheet(k); ta=(sheet(k+vec2(e,0.))-sheet(k-vec2(e,0.)))/(2.*e); tb=(sheet(k+vec2(0.,e))-sheet(k-vec2(0.,e)))/(2.*e);
 vec3 n=normalize(cross(tb,ta)); vec4 s=textureLod(uS,uv,0.); vec2 fd=k-uFin.xy; float pr=uFin.z*exp(-dot(fd,fd)*.9);
 float h=textureLod(uH,uv,0.).x*s.r*(1.-.85*pr)*calm(k); hh=h; p+=n*(h+.035); if(p.y>-1.9)p.z=min(p.z,1.75); wp=p; vec2 c=(proj(p)-uView.zw)/uView.xy; gl_Position=vec4(c,(dot(p-CP,CF)-20.)/40.,1.);}`;
  const BF = `in vec2 m; in vec3 wp,ta,tb; in float hh; out vec4 o;
void main(){
 if(wp.y>-1.8){vec3 r=wp-CP;float t=(-1.8-CP.y)/r.y;if(CP.z+r.z*t>1.97)discard;} if(wp.y>.4)discard;
 vec2 uv=vec2(m.x/W+.5,m.y/L);
 bool ff=gl_FrontFacing==false; vec2 at=vec2(1.-uv.y,uv.x); vec3 al=ff?texture(uFront,at).rgb:texture(uBack,vec2(uv.y,uv.x)).rgb; al=al*al*vec3(.95,.91,.84);
 vec4 h=texture(uH,uv),s=texture(uS,uv); vec2 e=1./vec2(${SW}.,${SH}.); vec2 fd=m-uFin.xy; float pr=uFin.z*exp(-dot(fd,fd)*.9),k=s.r*(1.-.85*pr)*calm(m);
 vec2 dw=vec2(texture(uS,uv+vec2(e.x,0.)).r-texture(uS,uv-vec2(e.x,0.)).r,texture(uS,uv+vec2(0.,e.y)).r-texture(uS,uv-vec2(0.,e.y)).r)/(2.*e*vec2(W,L));
 vec2 g=h.yz*k+h.x*dw*.6; g+=h.yz*.05;                                   // のばしても、折れ目はうっすら残る
 vec3 A=normalize(ta),B=normalize(tb),N=normalize(cross(B,A)); vec3 V=normalize(CP-wp); vec3 n=normalize(N-(A*g.x+B*g.y)*1.45); if(dot(N,V)<0.)n=-n;
 float cr=h.w; al*=1.-.16*cr*s.g; al=mix(al,vec3(.80,.74,.63),cr*cr*.42*s.g);                     // 折れ目の白い筋と汚れ
 float under=smoothstep(-6.2,-2.,wp.y); vec3 K=normalize(vec3(-.12,.80,.59)),R=normalize(vec3(.88,-.22,.42));
 float kd=max(dot(n,K)*.92+.08,0.),rd=max(dot(n,R),0.); float occ=clamp(1.+(h.x-.45)*k*.8,.55,1.12);
 vec3 c=al*(vec3(.78,.90,1.)*kd*.52*(1.-.45*under)+vec3(1.,.55,.24)*rd*.66+vec3(.055,.065,.09))*occ;
 c+=al*vec3(1.,.55,.25)*max(dot(-n,R),0.)*.05; vec3 H=normalize(K+V); c+=pow(max(dot(n,H),0.),22.)*.05*vec3(.85,.95,1.);

 // 指の脂：紙が少しすけて黄ばみ、光を返す。もとからの跡には指紋のすじが見える
 float oil=0.; for(int i=0;i<5;i++){vec2 e2=m-uPr[i].xy;float ca=cos(uPr[i].z),sa=sin(uPr[i].z);e2=vec2(ca*e2.x+sa*e2.y,ca*e2.y-sa*e2.x)/vec2(.80,1.12);float r=length(e2);float rg=length(e2*vec2(1.,.8)+vec2(0.,.18)+.05*vec2(n1(e2.y*4.),n1(e2.x*4.+9.)));oil+=smoothstep(1.05,.70,r)*(.38+.62*smoothstep(-.35,.45,sin(rg*34.)));}
 oil=min(oil,1.)*s.b+s.a*.55; c*=mix(vec3(1.),vec3(.42,.35,.22),min(oil,1.)*(.52+.34*uPr[0].w)); c+=oil*pow(max(dot(n,normalize(R+V)),0.),9.)*vec3(1.,.62,.32)*.06+oil*pow(max(dot(n,H),0.),7.)*vec3(.75,.88,1.)*.05;
 c*=shade(wp.xy); c+=al*uLit*vec3(.05,.35,.16); c*=1.-.10*pr; float ed=min(min(W*.5-abs(m.x),m.y),L-m.y); c*=1.-.25*smoothstep(.06,0.,ed);
 // 折れた角が落とす影
 float dr=(uCr.x-(W*.5-m.x)-m.y)*.70711,dl=(uCl.x-(W*.5+m.x)-m.y)*.70711; if(ff){ if(uCr.y>.5&&dr<0.)c*=1.-.42*smoothstep(-uCr.x*.78,-uCr.x*.60,dr)*smoothstep(uCr.x*.95+.2,uCr.x*.7,abs((W*.5-m.x)-m.y))*step(1.4,uCr.y); if(uCl.y>.5&&dl<0.)c*=1.-.42*smoothstep(-uCl.x*.78,-uCl.x*.60,dl)*smoothstep(uCl.x*.95+.2,uCl.x*.7,abs((W*.5+m.x)-m.y))*step(1.4,uCl.y); }
 vec2 q=proj(wp); o=vec4(fin(c,(q-uView.zw)/uView.xy),1.);}`;
  // ハンカチ：写真を、奥行きに合わせて大きさを変えて置く
  const CLOTH = [.32, .68, .36, .56], CV = `out vec2 u; void main(){vec2 k=vec2(gl_VertexID%2,gl_VertexID/2); u=k; vec2 p=mix(vec2(${CLOTH[0]},${CLOTH[2]}),vec2(${CLOTH[1]},${CLOTH[3]}),k)*2.-1.;
 vec3 a=vec3(0.,-8.6,0.),b=vec3(uCloth.xy,uCloth.z); p=proj(b)+(p-proj(a))*dot(a-CP,CF)/dot(b-CP,CF); gl_Position=vec4((p-uView.zw)/uView.xy,0.,1.);}`,
  CFR = `in vec2 u; out vec4 o; void main(){vec4 t=texture(uC,u); vec3 c=t.rgb*t.rgb*4.; o=vec4(fin(c,vec2(0.,.3)),t.a);}`;
  function prog(vs, fs) {
    const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const h = gl.createShader(t); gl.shaderSource(h, COMMON.replace('gl_FragCoord_()', t === gl.VERTEX_SHADER ? 'vec2(0.)' : 'gl_FragCoord.xy') + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return {p, u};
  }
  const P = {plate: prog(PV, PF), bill: prog(BV, BF), cloth: prog(CV, CFR)}; gl.bindVertexArray(gl.createVertexArray());
  const idx = []; for (let j = 0; j < NY; j++) idx.push(j*2, j*2 + 1, j*2 + 2, j*2 + 2, j*2 + 1, j*2 + 3);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  const tex = mip => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const mips = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');   // 細かい高さの地図を縮めるのに要る。ない端末では縮めずに使う
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const image = (img, flip, mip) => { const t = tex(mip); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flip); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); if (mip) { gl.generateMipmap(gl.TEXTURE_2D); if (aniso) gl.texParameteri(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); } return t; };
  const tS = tex(false), tH = tex(!!mips); let T = [];
  // しわの地図：ばらばらの高さの点を三角形でつなぐと、くしゃくしゃの紙の面になる
  function crumple(rnd) {
    const H = new Float32Array(HW*HH), layer = (nx, ny, amp, sharp) => {
      const gx = nx + 3, gy = ny + 3, pt = []; for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) pt.push([(i - 1 + (rnd() - .5)*.85)/nx*HW, (j - 1 + (rnd() - .5)*.85)/ny*HH, rnd()**sharp*amp]);
      const tri = (A, B, C) => { const x0 = Math.max(0, Math.ceil(Math.min(A[0], B[0], C[0]))), x1 = Math.min(HW - 1, Math.floor(Math.max(A[0], B[0], C[0]))), y0 = Math.max(0, Math.ceil(Math.min(A[1], B[1], C[1]))), y1 = Math.min(HH - 1, Math.floor(Math.max(A[1], B[1], C[1]))), D = (B[1] - C[1])*(A[0] - C[0]) + (C[0] - B[0])*(A[1] - C[1]); if (Math.abs(D) < 1e-6) return;
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = ((B[1] - C[1])*(x - C[0]) + (C[0] - B[0])*(y - C[1]))/D, v = ((C[1] - A[1])*(x - C[0]) + (A[0] - C[0])*(y - C[1]))/D, w = 1 - u - v; if (u >= 0 && v >= 0 && w >= 0) M[y*HW + x] = u*A[2] + v*B[2] + w*C[2]; } };
      const M = new Float32Array(HW*HH); for (let j = 0; j < gy - 1; j++) for (let i = 0; i < gx - 1; i++) { const a = pt[j*gx + i], b = pt[j*gx + i + 1], c = pt[(j + 1)*gx + i], d = pt[(j + 1)*gx + i + 1]; if (rnd() < .5) { tri(a, b, c); tri(b, d, c); } else { tri(a, b, d); tri(a, d, c); } }
      for (let i = 0; i < H.length; i++) H[i] += M[i]; };
    layer(3, 6, .50, 1); layer(6, 11, .34, 1.2); layer(14, 26, .13, 1.3); layer(38, 71, .022, 1);
    // 財布で折った線。まん中と、その半分
    for (let y = 0; y < HH; y++) { const v = y/HH, f = .42*Math.max(0, 1 - Math.abs(v - .5)/.09) - .22*Math.max(0, 1 - Math.abs(v - .25)/.06) + .26*Math.max(0, 1 - Math.abs(v - .76)/.06); for (let x = 0; x < HW; x++) H[y*HW + x] += f; }
    for (let r = 0; r < 2; r++) { const s = H.slice(); for (let y = 1; y < HH - 1; y++) for (let x = 1; x < HW - 1; x++) { const i = y*HW + x; H[i] = (s[i]*2 + s[i - 1] + s[i + 1] + s[i - HW] + s[i + HW])/6; } }
    const D = new Float32Array(HW*HH*4), dx = W/HW, dy = L/HH; for (let y = 0; y < HH; y++) for (let x = 0; x < HW; x++) { const i = y*HW + x, l = H[y*HW + Math.max(0, x - 1)], r = H[y*HW + Math.min(HW - 1, x + 1)], u = H[Math.max(0, y - 1)*HW + x], d = H[Math.min(HH - 1, y + 1)*HW + x], gx = (r - l)/(2*dx), gy = (d - u)/(2*dy), lap = (l + r + u + d - 4*H[i])/(dx*dx);
      D[i*4] = H[i]; D[i*4 + 1] = Math.max(-1.6, Math.min(1.6, gx)); D[i*4 + 2] = Math.max(-1.6, Math.min(1.6, gy)); D[i*4 + 3] = Math.min(1, Math.max(0, Math.abs(lap) - 2)/16); }
    gl.bindTexture(gl.TEXTURE_2D, tH); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, HW, HH, 0, gl.RGBA, gl.FLOAT, D); if (mips) gl.generateMipmap(gl.TEXTURE_2D); if (aniso) gl.texParameteri(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  }
  const view = {sx: 1, sy: 1, ox: 0, oy: 0}, NAMES = ['uP0', 'uP1', 'uFront', 'uBack', 'uH', 'uS', 'uC'];
  function use(p, st) { gl.useProgram(p.p); const u = p.u; [...T.slice(0, 4), tH, tS, T[4]].forEach((t, i) => { if (u[NAMES[i]]) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u[NAMES[i]], i); } });
    const v4 = (n, v) => u[n] && gl.uniform4fv(u[n], v), f = (n, v) => u[n] && gl.uniform1f(u[n], v);
    v4('uView', [view.sx, view.sy, view.ox, view.oy]); v4('uBill', [st.x, st.y, st.ang, 0]); v4('uFin', [...st.fin, 0]); v4('uCloth', st.cloth); if (u['uPr[0]']) gl.uniform4fv(u['uPr[0]'], st.pr); v4('uCr', [st.cr.c, st.cr.th, 0, 0]); v4('uCl', [st.cl.c, st.cl.th, 0, 0]); f('uTime', st.time); f('uLit', st.lit); f('uTail', st.tail); f('uLamp', st.lamp); f('uOn', st.on); if (u.uDig) gl.uniform3fv(u.uDig, st.dig); }
  return {W, L, SW, SH, view, crumple,
    images(a) { T = [image(a[0], true, true), image(a[1], true, true), image(a[2], false, true), image(a[3], false, true), image(a[4], true, true)]; },
    resize(cw, ch, dpr) { cv.width = Math.round(cw*dpr); cv.height = Math.round(ch*dpr); const A = 2.173913, a = ch/cw; if (a <= A) { view.sx = 1; view.sy = a/A; view.ox = 0; view.oy = -(1 - view.sy)*.30; } else { view.sy = 1; view.sx = A/a; view.ox = view.oy = 0; } },   // 縦が足りない画面では、上を多めに切る
    ground(nx, ny) { const x = (nx*view.sx + view.ox)*.2, y = (ny*view.sy + view.oy)*.2*2.173913, d = [x, .668183 + .744*y, -.744 + .668183*y], t = -29/d[2]; return [d[0]*t, -32 + d[1]*t]; },
    screen(x, y, z) { const w = (y + 32)*.668183 - (z - 29)*.744; return [(x/(w*.2) - view.ox)/view.sx, (((y + 32)*.744 + (z - 29)*.668183)/(w*.2*2.173913) - view.oy)/view.sy]; },
    draw(st) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, tS); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, SW, SH, 0, gl.RGBA, gl.FLOAT, st.w);
      gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); use(P.plate, st); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!st.hide) { gl.enable(gl.DEPTH_TEST); use(P.bill, st); gl.drawElementsInstanced(gl.TRIANGLES, NY*6, gl.UNSIGNED_SHORT, 0, NX); gl.disable(gl.DEPTH_TEST); }
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); use(P.cloth, st); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disable(gl.BLEND); }
  };
};
