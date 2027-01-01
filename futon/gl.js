/* 描画。長さは cm。sim.js の布 P を B スプラインでなめらかにつなぐ。中の布団の厚みぶん下に、もう1枚（裏）を描く。
   光は奥の窓からの日ざしと、部屋の明るさ。うすい所は日ざしがすける */
window.FutonGL = (cv, S, im) => {
  const gl = cv.getContext('webgl2', {antialias: true, alpha: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const {NU, NV, DU, DV, GX, GY, G, X0, Y0, W, L} = S, SMN = 1024, cl = (v, a, b) => v < a ? a : v > b ? b : v;
  const COM = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;
uniform mat4 uVP,uLP; uniform vec3 uEye; uniform vec2 uRes; uniform float uTime,uAir;
uniform sampler2D uC,uH,uWr,uTat,uWall; uniform sampler2DShadow uSh;
const vec3 L=normalize(vec3(-.30,.80,.47)), KC=vec3(4.3,3.66,2.86);
float h2(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec2 guv(vec2 p){return (p-vec2(${X0.toFixed(1)},${Y0.toFixed(1)}))/${G.toFixed(1)}/vec2(${GX}.,${GY}.)+.5/vec2(${GX}.,${GY}.);}
vec4 hx(vec2 p){vec2 s=vec2(${GX}.,${GY}.),u=guv(p)*s-.5,i=floor(u),f=u-i;vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,b=(3.*f*f*f-6.*f*f+4.)/6.,d=f*f*f/6.,c=1.-a-b-d;vec2 g0=a+b,g1=c+d,h0=(i-.5+b/g0)/s,h1=(i+1.5+d/g1)/s;return (texture(uH,vec2(h0.x,h0.y))*g0.x+texture(uH,vec2(h1.x,h0.y))*g1.x)*g0.y+(texture(uH,vec2(h0.x,h1.y))*g0.x+texture(uH,vec2(h1.x,h1.y))*g1.x)*g1.y;}
`;
  const CLO = `vec3 clo(vec2 a,out vec3 du,out vec3 dv){vec2 g=a*vec2(${NU - 1}.,${NV - 1}.);vec2 i=min(floor(g),vec2(${NU - 2}.,${NV - 2}.)),f=g-i;vec4 X,Y,dX,dY;
 X.x=pow(1.-f.x,3.)/6.;X.y=(3.*f.x*f.x*f.x-6.*f.x*f.x+4.)/6.;X.w=f.x*f.x*f.x/6.;X.z=1.-X.x-X.y-X.w;Y.x=pow(1.-f.y,3.)/6.;Y.y=(3.*f.y*f.y*f.y-6.*f.y*f.y+4.)/6.;Y.w=f.y*f.y*f.y/6.;Y.z=1.-Y.x-Y.y-Y.w;
 dX=vec4(-.5*(1.-f.x)*(1.-f.x),1.5*f.x*f.x-2.*f.x,0.,.5*f.x*f.x);dX.z=-dX.x-dX.y-dX.w;dY=vec4(-.5*(1.-f.y)*(1.-f.y),1.5*f.y*f.y-2.*f.y,0.,.5*f.y*f.y);dY.z=-dY.x-dY.y-dY.w;
 vec3 p=vec3(0);du=vec3(0);dv=vec3(0);for(int j=0;j<4;j++)for(int k=0;k<4;k++){vec3 c=texelFetch(uC,clamp(ivec2(i)+ivec2(k-1,j-1),ivec2(0),ivec2(${NU - 1},${NV - 1})),0).xyz;p+=c*X[k]*Y[j];du+=c*dX[k]*Y[j];dv+=c*X[k]*dY[j];}return p;}
`;
  const VCL = COM + CLO + `layout(location=0) in vec2 a; uniform float uBack; out vec3 P,N,U,Vv; out vec2 m; out float th;
void main(){vec3 u,v;vec3 p=clo(a,u,v);N=normalize(cross(u,v));U=u*${((NU - 1)/W).toFixed(5)};Vv=v*${((NV - 1)/L).toFixed(5)};m=a*vec2(${W}.,${L}.);th=texture(uH,guv(m-vec2(${W/2}.,0.))).y;
 if(uBack>.5){float e=min(min(a.x,1.-a.x)*${W}.,min(a.y,1.-a.y)*${L}.);p-=N*(th*smoothstep(0.,14.,e)*.96+.25);p.z=max(p.z,.12);}P=p;gl_Position=uVP*vec4(p,1.);}`;
  const VSH = COM + CLO + `layout(location=0) in vec2 a; uniform float uBack; void main(){vec3 u,v;vec3 p=clo(a,u,v);gl_Position=uLP*vec4(p,1.);}`;
  const FR = `out vec4 o;
float win(vec3 p){vec3 q=p+L*((300.-p.y)/L.y);float s=1.6,x=q.x,z=q.z;float a=smoothstep(-128.,-104.,x)*smoothstep(104.,80.,x)*smoothstep(187.+s,184.-s,z)*smoothstep(4.,9.,z);a*=1.-.72*smoothstep(3.4+s,3.4-s,abs(x+20.))*1.;
 a*=.90+.10*smoothstep(.35,.6,n2(vec2(x,z)*.045+vec2(3.,uTime*.05)));return a;}
float shd(vec3 p,vec3 n){vec4 q=uLP*vec4(p+n*1.1,1.);vec3 c=q.xyz*.5+.5;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.)return 1.;float s=0.,r=h2(gl_FragCoord.xy)*6.28;mat2 R=mat2(cos(r),-sin(r),sin(r),cos(r));for(int i=0;i<6;i++){float a=float(i)*2.4,d=sqrt((float(i)+.5)/6.);s+=texture(uSh,vec3(c.xy+R*vec2(cos(a),sin(a))*d*2.6/${SMN}.,c.z-.0022));}return s/6.;}
vec3 amb(vec3 n){vec3 c=mix(vec3(.30,.26,.21),vec3(.50,.50,.49),n.z*.5+.5);c+=vec3(.62,.72,.84)*pow(max(dot(n,normalize(vec3(-.05,.85,.52)))*.5+.5,0.),2.)*.95;return c;}
vec3 fin(vec3 c){vec2 v=(gl_FragCoord.xy/uRes*2.-1.)*vec2(.6,.85);c*=1.-.26*dot(v,v);c*=.70;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2))+(h2(gl_FragCoord.xy+fract(uTime*7.)*91.)-.5)*.012;}
`;
  const FCL = COM + FR + `in vec3 P,N,U,Vv; in vec2 m; in float th; uniform float uBack;
vec3 dye(vec2 p){ // 先染めのチェック。地は生成り、太い帯が重なるところが濃い
 vec2 q=abs(fract(p/vec2(18.75,17.5)+.0)-.5)*vec2(18.75,17.5);vec2 aa=max(fwidth(p),vec2(.12));vec2 b=smoothstep(4.7+aa,4.7-aa,q);vec2 s=smoothstep(.42+aa,.42-aa,abs(q-7.0))*min(vec2(1.),.42/aa+.3);
 vec3 g=vec3(.74,.725,.68),d=vec3(.155,.265,.40),c=g;float t=(b.x+b.y)*.5;c=mix(c,mix(g,d,.62),t);c=mix(c,d*.92,b.x*b.y*.75);c=mix(c,vec3(.62,.30,.22),max(s.x,s.y)*.55);return c;}
void main(){float side=gl_FrontFacing?1.:-1.;vec3 n=normalize(N);if(uBack>.5)n=-n;vec3 V=normalize(uEye-P);
 float su=length(U),sv=length(Vv);vec3 tu=U/su,tv=Vv/sv;float flat_=1.-smoothstep(1.5,8.,th);
 vec4 w1=texture(uWr,m/130.),w2=texture(uWr,m.yx/61.+.37);vec2 g=(w1.xy*2.-1.)*.55,g2=(w2.xy*2.-1.)*.55;float sq=clamp((1.03-min(su,sv))*5.,0.,1.);float k=mix(.34,1.05,flat_)+sq*.5;
 n=normalize(n-(tu*(g.x*k+g2.y*.42*k)+tv*(g.y*k+g2.x*.42*k))*(uBack>.5?-1.:1.));
 float dn=max(dot(n,L),0.),sd=win(P);float vis=shd(P,normalize(N)*(dot(N,L)>0.?1.:-1.));vec3 a=dye(m);
 a*=mix(vec3(.66,.65,.62),vec3(1.),mix(smoothstep(.3,6.5,th),1.,uAir*.8));
 float ec=min(m.x,${W}.-m.x),en=min(ec,${L}.-m.y);float hem=smoothstep(.55,.3,abs(en-1.1))*.35+smoothstep(.4,.15,abs(m.y-2.6))*.35;a*=1.-hem*.35;
 a*=.96+.08*n2(m*vec2(3.1,.7))*n2(m*vec2(.7,3.3))*2.;
 float ao=1.;if(uAir<.5&&uBack<.5){float t0=texture(uH,guv(P.xy)).x;vec2 e=vec2(9.,0.);float av=0.;av+=texture(uH,guv(P.xy+e.xy)).x+texture(uH,guv(P.xy-e.xy)).x+texture(uH,guv(P.xy+e.yx)).x+texture(uH,guv(P.xy-e.yx)).x;ao=1.-clamp((av*.25-P.z)*.055,0.,.45);}
 vec3 c=a*(amb(n)*ao*.50+KC*dn*sd*vis);
 // すけ：日ざしが反対がわに当たっていて、中がうすいところ
 float op=exp(-th*.38);float back=max(-dot(n,L),0.);vec3 tr=pow(a,vec3(1.25))*KC*sd*op*.62*(back+.10);if(uBack>.5)c+=tr*mix(1.,vis,.15);else c+=tr*uAir;
 c+=pow(a,vec3(1.1))*vec3(.9,1.02,1.12)*op*uAir*(uBack>.5?2.3:.35);
 float fz=pow(1.-max(dot(n,V),0.),4.);c+=vec3(.10,.105,.11)*fz*(.4+sd*vis);
 o=vec4(fin(c),1.);}`;
  // 中の布団（口から見えるところだけ）
  const VDU = COM + `layout(location=0) in vec2 a; out vec3 P; void main(){vec2 p=vec2(mix(-79.,79.,a.x),mix(-70.,8.,a.y));P=vec3(p,(hx(p).y*1.05-1.1)*(1.-smoothstep(66.,mix(80.,72.,smoothstep(-22.,-10.,p.y)),abs(p.x))));gl_Position=uVP*vec4(P,1.);}`;
  const FDU = COM + FR + `in vec3 P; void main(){if(P.z<.05||P.y>5.)discard;vec2 e=vec2(1.6,0.);vec3 N=normalize(vec3(hx(P.xy-e.xy).y-hx(P.xy+e.xy).y,hx(P.xy-e.yx).y-hx(P.xy+e.yx).y,3.2));vec2 q=P.xy/120.;vec4 w=texture(uWr,q*1.4);vec3 n=normalize(N-vec3((w.xy*2.-1.)*.5,0.));float d=max(dot(n,L),0.);vec3 a=vec3(.87,.86,.83);a*=mix(.62,1.,smoothstep(0.,4.5,P.z));float in_=smoothstep(-3.,6.,P.y);o=vec4(fin(a*(amb(n)*.62*(1.-.6*in_)+KC*d*win(P)*shd(P,n))),1.);}`;
  const VFL = COM + `layout(location=0) in vec2 a; out vec3 P; void main(){P=vec3(a.x*330.,a.y*330.+0.,0.);gl_Position=uVP*vec4(P,1.);}`;
  const FFL = COM + FR + `in vec3 P; void main(){vec2 p=P.xy;vec2 q=p-vec2(-45.,-70.);float cx=floor(q.x/90.);q.y+=mod(cx,2.)*90.;vec2 t=vec2(q.x/90.,q.y/180.);vec3 a=texture(uTat,t).rgb;float cd=h2(vec2(cx,floor(t.y)));a*=.93+.14*cd;a=pow(a,vec3(1.35))*1.05;
 vec3 n=vec3(0,0,1),V=normalize(uEye-P);float sd=win(P),vis=shd(P,n);
 float ao=1.;{vec2 e=vec2(7.,0.);vec2 u=clamp(p,vec2(${-W/2 - 40}.,-70.),vec2(${W/2 + 40}.,${L + 40}.));float dx=max(abs(p.x)-${W/2}.,0.),dy=max(max(p.y-${L}.,-p.y),0.);float d=length(vec2(dx,dy));ao=1.-.52*exp(-d*.16)*(1.-uAir*.8);float hh=max(hx(p+vec2(0.,3.)).y,hx(p+vec2(0.,-3.)).y);ao*=1.-.5*smoothstep(0.,7.,hh)*smoothstep(5.,-3.,p.y);}
 vec3 c=a*(amb(n)*.62*ao+KC*max(L.z,0.)*sd*vis);vec3 hv=normalize(L+V);c+=(vec3(.8,.76,.66)*pow(max(hv.z,0.),26.)*sd*vis*.30+vec3(.55,.62,.7)*pow(1.-max(V.z,0.),3.)*.35)*(.6+.4*n2(p*vec2(.3,9.)));o=vec4(fin(c),1.);}`;
  const VWA = COM + `layout(location=0) in vec2 a; out vec3 P; void main(){P=vec3(a.x*190.,300.,a.y>0.?420.:0.);gl_Position=uVP*vec4(P,1.);}`;
  const FWA = COM + FR + `in vec3 P; void main(){vec2 u=vec2(P.x/380.+.5,1.-P.z/250.);u.y=max(u.y,.06);vec3 c=vec3(0);for(int i=0;i<8;i++){float a=float(i)*2.4;c+=pow(texture(uWall,u+vec2(cos(a),sin(a)*1.52)*.0045*sqrt(float(i)+.5)).rgb,vec3(2.2));}c/=8.;c*=1.05+1.7*smoothstep(.35,.85,c.g);o=vec4(fin(c*1.35),1.);}`;
  const FNO = COM + `out vec4 o; void main(){o=vec4(1.);}`;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, prog = (v, f) => { const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, v), b = sh(gl.FRAGMENT_SHADER, f); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error((gl.getShaderInfoLog(a) || '') + (gl.getShaderInfoLog(b) || '') + gl.getProgramInfoLog(p)); const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return {p, u}; };
  const pCl = prog(VCL, FCL), pSh = prog(VSH, FNO), pDu = prog(VDU, FDU), pFl = prog(VFL, FFL), pWa = prog(VWA, FWA);
  const vao = (bufs, idx) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); const b = bufs.map(([loc, n, data, dyn]) => { const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, data, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 0, 0); return q; }); if (idx) { const q = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, q); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); } gl.bindVertexArray(null); return {v, b, n: idx ? idx.length : 0}; };
  const grid = (a, b) => { const v = new Float32Array((a + 1)*(b + 1)*2), x = new Uint32Array(a*b*6); let k = 0; for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) { v[k++] = i/a; v[k++] = j/b; } k = 0; for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const q = j*(a + 1) + i; x.set([q, q + 1, q + a + 2, q, q + a + 2, q + a + 1], k); k += 6; } return [v, x]; };
  const [cv_, ci] = grid(90, 126), cloth = vao([[0, 2, cv_]], ci), [lv, li] = grid(36, 50), low = vao([[0, 2, lv]], li), quad = vao([[0, 2, new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1])]], new Uint32Array([0, 1, 2, 0, 2, 3]));
  const duv = vao([[0, 2, grid(64, 34)[0]]], grid(64, 34)[1]);
  const tex = (u, w, h, ifm, fm, ty, data, fl, wr) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifm, w, h, 0, fm, ty, data); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, fl); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, fl); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wr); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wr); return t; };
  const ctex = new Float32Array(NU*NV*4), tC = tex(0, NU, NV, gl.RGBA32F, gl.RGBA, gl.FLOAT, null, gl.NEAREST, gl.CLAMP_TO_EDGE), htex = new Uint8Array(GX*GY*4), h8 = new Float32Array(GX*GY*2); // 厚みは半精度でなめらかに引く
  const tH = tex(1, GX, GY, gl.RG16F, gl.RG, gl.FLOAT, null, gl.LINEAR, gl.CLAMP_TO_EDGE);
  const itex = (u, i, wr, srgb) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wr); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wr); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; };
  itex(2, im.wrinkle, gl.REPEAT); itex(3, im.tatami, gl.REPEAT); itex(4, im.wall, gl.CLAMP_TO_EDGE);
  const sT = tex(5, SMN, SMN, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null, gl.LINEAR, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, sT, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  // ---- 行列
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2], crs = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]], nrm = a => { const l = Math.hypot(...a); return a.map(v => v/l); };
  const look = (e, t, up) => { const f = nrm(sub(t, e)), r = nrm(crs(f, up)), u = crs(r, f); return {f, r, u, m: [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, e), -dot(u, e), dot(f, e), 1]}; }, mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) o[i*4 + j] = a[j]*b[i*4] + a[4 + j]*b[i*4 + 1] + a[8 + j]*b[i*4 + 2] + a[12 + j]*b[i*4 + 3]; return o; };
  const LD = nrm([-.30, .80, .47]), lk = look([LD[0]*400, 100 + LD[1]*400, 40 + LD[2]*400], [0, 100, 40], [0, 0, 1]), LP = mul([1/150, 0, 0, 0, 0, 1/190, 0, 0, 0, 0, -1/420, 0, 0, 0, -400/420, 1], lk.m);
  let vw = 1, vh = 1, cam = null; const view = {};
  // カメラ：上から見下ろす(k=0) と、足もとに立って見る(k=1)。カバーの横はばが、いつも画面に入る
  function camera(k, dip = 0) {
    const asp = vw/vh, wide = Math.max(0, asp - .52), fA = .50, a = {e: [0, -95, 430], t: [0, 84, 0]}, dA = Math.hypot(a.e[1], 430), need = 75/asp/dA, tA = Math.max(need*1.075, 175/dA), b = {e: [0, -165, 176], t: [0, 135, 62]}, tB = Math.max(.36, .235/asp), s = k*k*(3 - 2*k);
    const e = a.e.map((v, i) => v + (b.e[i] - v)*s), t = a.t.map((v, i) => v + (b.t[i] - v)*s), tn = tA + (tB - tA)*s; e[2] += 0; const lkA = look(e, t, [0, 0, 1]), n = 12, f = 900; cam = {e, ...lkA, tn, asp}; view.VP = mul([1/(tn*asp), 0, 0, 0, 0, 1/tn, 0, 0, 0, 0, -(f + n)/(f - n), -1, 0, 0, -2*f*n/(f - n), 0], lkA.m); view.eye = e;
  }
  // 画面の点（-1..1）から、高さ z の床の点
  const at = (p, z) => { const d = [0, 1, 2].map(i => cam.f[i] + cam.r[i]*p[0]*cam.tn*cam.asp + cam.u[i]*p[1]*cam.tn), t = (z - cam.e[2])/d[2]; return [cam.e[0] + d[0]*t, cam.e[1] + d[1]*t]; };
  const project = p => { const m = view.VP, w = m[3]*p[0] + m[7]*p[1] + m[11]*p[2] + m[15]; return [(m[0]*p[0] + m[4]*p[1] + m[8]*p[2] + m[12])/w, (m[1]*p[0] + m[5]*p[1] + m[9]*p[2] + m[13])/w]; };
  const bind = (p, back) => { gl.useProgram(p.p); const u = p.u; for (const [n, i] of [['uC', 0], ['uH', 1], ['uWr', 2], ['uTat', 3], ['uWall', 4], ['uSh', 5]]) if (u[n]) gl.uniform1i(u[n], i); if (u.uVP) gl.uniformMatrix4fv(u.uVP, false, view.VP); if (u.uLP) gl.uniformMatrix4fv(u.uLP, false, LP); if (u.uEye) gl.uniform3fv(u.uEye, view.eye); if (u.uRes) gl.uniform2f(u.uRes, vw, vh); if (u.uTime) gl.uniform1f(u.uTime, S.t); if (u.uAir) gl.uniform1f(u.uAir, S.airK || 0); if (u.uBack) gl.uniform1f(u.uBack, back || 0); };
  const el = (v, n) => { gl.bindVertexArray(v.v); gl.drawElements(gl.TRIANGLES, n || v.n, gl.UNSIGNED_INT, 0); };
  function draw() {
    for (let i = 0; i < NU*NV; i++) { ctex[i*4] = S.P[i*3]; ctex[i*4 + 1] = S.P[i*3 + 1]; ctex[i*4 + 2] = S.P[i*3 + 2]; } gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tC); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NU, NV, gl.RGBA, gl.FLOAT, ctex);
    for (let i = 0; i < GX*GY; i++) { h8[i*2] = S.H[i]; h8[i*2 + 1] = S.T[i]; } gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tH); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, GX, GY, gl.RG, gl.FLOAT, h8);
    let out = false; if (!(S.airK > .3)) for (let i = 0; i < DU*DV && !out; i++) out = S.D[i*2 + 1] < 7;
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
    gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, SMN, SMN); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 3); bind(pSh); el(low);gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, sT); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, vw, vh); gl.clearColor(.08, .07, .06, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    bind(pCl, 0); if (gl.getUniformLocation) el(cloth); if ((S.airK || 0) > .02) { gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT); bind(pCl, 1); el(cloth); gl.disable(gl.CULL_FACE); }
    if (out) { bind(pDu); el(duv); } bind(pFl); el(quad); bind(pWa); el(quad); gl.bindVertexArray(null);
  }
  return {draw, camera, at, project, view, resize(w, h, d) { cv.width = vw = Math.max(1, Math.round(w*d)); cv.height = vh = Math.max(1, Math.round(h*d)); }, get size() { return [vw, vh]; }};
};
