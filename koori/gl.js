/* 描画。画素ごとに光を追う。氷とグラスと飲みもので曲がった光が、店の明かりに届く。店の景色も、氷の濁りも、しずくも、ここで計算して作る（画像ファイルは使わない） */
window.KooriGL = cv => {
  const gl = cv.getContext('webgl2', {antialias: false, alpha: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const VS = `#version 300 es
in vec2 a;out vec2 uv;void main(){uv=a;gl_Position=vec4(a,0.,1.);}`;
  const FS = `#version 300 es
precision highp float;precision highp sampler3D;
in vec2 uv;out vec4 o;
uniform sampler2D uEnv,uDrop;uniform sampler3D uNz;uniform vec2 uAsp;uniform vec3 uCam,uShake,uP[6],uPl;uniform mat3 uM[6];uniform float uPhi,uLean,uK,uH,uTime,uFlow,uWet,uExp,uIn,uCold,uDark;
const float H=8.6,R0=3.9,KZ=.086,ICE=1.31;
mat3 W;
vec3 env(vec3 d,float l){d=W*d;float u=atan(d.x,d.z)/6.28318+.5,v=acos(clamp(d.y,-1.,1.))/3.14159;return textureLod(uEnv,vec2(u,v),l).rgb;}
float nz(vec3 p){return texture(uNz,p/32.).r;}
float cube(vec3 p,int i){vec3 q=transpose(uM[i])*(p-uP[i]);float s=float(i);
 q+=.05*sin(q.yzx*2.3+s*2.1)+.02*sin(q.zxy*5.1+s);vec3 a=abs(q)-.70;return (length(max(a,0.))+min(max(a.x,max(a.y,a.z)),0.)-.26)*.9;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ice(vec3 p){float d=1e3;for(int i=0;i<6;i++){vec3 e=p-uP[i];float l=dot(e,e);if(l<5.)d=smin(d,cube(p,i),uK);else d=min(d,sqrt(l)-1.65);}return d;}
vec3 nrm(vec3 p){vec2 e=vec2(.02,-.02);return normalize(e.xyy*ice(p+e.xyy)+e.yyx*ice(p+e.yyx)+e.yxy*ice(p+e.yxy)+e.xxx*ice(p+e.xxx));}
float hitIce(vec3 ro,vec3 rd,float mx){float a=1e3,b=-1.;for(int i=0;i<6;i++){vec3 c=ro-uP[i];float k=dot(c,rd),q=k*k-dot(c,c)+2.7;if(q>0.){q=sqrt(q);if(-k+q>0.){a=min(a,-k-q);b=max(b,-k+q);}}}
 if(b<0.)return 1e3;float t=max(a,.0);b=min(b,mx);for(int i=0;i<26;i++){float d=ice(ro+rd*t);if(d<.006)return t;t+=d;if(t>b)return 1e3;}return 1e3;}
float exitIce(vec3 ro,vec3 rd){float t=.05;for(int i=0;i<16;i++){float d=-ice(ro+rd*t);if(d<.006)break;t+=max(d,.02);}return t;}
float fres(float c,float f){return f+(1.-f)*pow(1.-clamp(c,0.,1.),5.);}
// 氷の中。まん中が白く濁り、細かい泡とひびがある
vec4 inside(vec3 a,vec3 b){vec3 m=(a+b)*.5;int id=0;float l=1e3;for(int i=0;i<6;i++){vec3 e=m-uP[i];float q=dot(e,e);if(q<l){l=q;id=i;}}
 mat3 T=transpose(uM[id]);vec3 A=T*(a-uP[id]),B=T*(b-uP[id]);float s=float(id)*7.3,L=length(B-A),d=0.;
 for(int i=0;i<5;i++){vec3 q=mix(A,B,(float(i)+.5)/5.);float r=length(q*vec3(1.,1.15,.8));float f=nz(q*vec3(7.,7.,2.6)+s)*.6+nz(q*vec3(17.,17.,5.)+s*2.)*.4;d+=smoothstep(.86,.1,r)*smoothstep(.40,.72,f);}
 d=1.-exp(-d*L*.34);
 for(int k=0;k<2;k++){vec3 c=normalize(sin(vec3(1.,2.3,4.1)*(s+float(k)*3.7+1.)));float o=.35*sin(s*3.+float(k)*2.);float fa=dot(A,c)-o,fb=dot(B,c)-o;if(fa*fb<0.){vec3 q=mix(A,B,fa/(fa-fb));float r=length(q-c*o),g=nz(q*6.+s);float e=smoothstep(.95,.25,r+g*.7);d=max(d,e*(.10+.55*smoothstep(.45,.85,nz(q*13.+s))));}}
 return vec4(vec3(.93,.97,1.),d);}
vec3 amb;
vec3 wall(vec3 p,vec3 rd,vec3 n,bool base,bool wet){ // n は内側を向く
 vec3 d;vec3 tint=vec3(.95,.98,.965);float r=length(p.xy),l=1.6;
 if(base){float k=r/3.;vec2 u=p.xy/max(r,.01);float b=sin(k*k*7.)*.16+k*k*k*.55;d=normalize(rd+vec3(-u*b,0.));tint*=mix(1.,.62,smoothstep(.72,.98,k));tint+=smoothstep(.05,.0,abs(k-.80))*.5;l=2.3;}
 else{float a=atan(p.x,-p.y);vec4 q=texture(uDrop,vec2(a*.7958,p.z*.21));vec3 tg=normalize(vec3(-p.y,p.x,0.));vec2 g=(q.rg*2.-1.)*q.b*uCold;d=normalize(rd-n*.12+tg*g.x*.75+vec3(0.,0.,g.y*.75));tint*=1.-.30*q.b*uCold*dot(q.rg-.5,vec2(.6,1.2));l=1.6+1.2*(1.-q.b);}
 vec3 c=env(d,l)*tint;
 
 float F=fres(dot(-rd,n),.045);if(wet)F*=.15;c=mix(c,env(reflect(rd,n),1.2)*.8,min(F,.55));
 // 飲み口へ流れる筋
 if(!base&&!wet){float x=p.x+.16*sin(p.z*1.3+uTime*1.7)+.09*sin(p.z*3.1-uTime*2.9),w=.35+1.25*sqrt(uFlow),s=smoothstep(w,w*.55,abs(x))*step(p.y,0.)*smoothstep(.02,.10,uFlow);if(s>0.){float m=nz(vec3(x*5.,p.z*2.2+uTime*16.,uTime*2.))-.5,m2=nz(vec3(x*9.+7.,p.z*4.+uTime*26.,uTime*3.))-.5;vec3 n2=normalize(n+vec3(m*.7+x*.3/w,0.,m2*.6));vec3 t=env(normalize(rd-n2*.25),3.)*exp(-vec3(.07,.30,1.0)*(.4+.8*uFlow)*(1.+m));t+=env(reflect(rd,n2),1.)*fres(dot(-rd,n2),.04)*.9;c=mix(c,t,s);}}
 return c;}
vec3 trace(vec3 ro,vec3 rd){
 vec3 col=vec3(0.),T=vec3(1.);bool in_=false;float r0=-1.;vec3 nP=uPl;
 for(int i=0;i<7;i++){
  // グラスの内側か
  float tw=1e3;bool base=false;vec3 wn=vec3(0.);bool ing=ro.z>-.001&&length(ro.xy)<R0-KZ*ro.z+.03&&ro.z<H+.01;float t0=0.;
  if(!ing&&ro.z<0.&&rd.z>0.){float t=-ro.z/rd.z;vec3 e=ro+rd*t;float r=length(e.xy);if(r<R0){t0=t;ing=true;}else if(i==0)r0=r;}
  vec3 so=ro+rd*t0;
  if(ing){float k=R0-KZ*so.z,A=dot(rd.xy,rd.xy)-KZ*KZ*rd.z*rd.z,B=dot(so.xy,rd.xy)+KZ*k*rd.z,C=dot(so.xy,so.xy)-k*k,D=max(B*B-A*C,0.);float t=A>1e-5?(-B+sqrt(D))/A:1e3;if(t<.0)t=1e3;t+=t0;
   vec3 p=ro+rd*t;wn=normalize(vec3(-p.xy,-KZ*3.6));tw=t;if(rd.z>0.){float b=(H-ro.z)/rd.z;if(b<tw){tw=b;base=true;wn=vec3(0.,0.,-1.);}}else{float b=-ro.z/rd.z;if(b<tw)tw=1e3;}}
  if(!in_){
   float ti=hitIce(ro,rd,min(tw,40.)+.3);float tp=1e3;float dn=dot(rd,nP);
   float s0=dot(so+rd*.004,nP)-uH;bool under=ing&&s0<0.;if(ing){float t=(uH-dot(ro,nP))/dn;if(t>t0+.004&&t<tw)tp=t;}
   float t=min(tw,min(ti,tp));
   if(t>900.){vec3 e=ing?amb*vec3(.55,.42,.36):env(rd,i==0?1.3:1.8);
    if(i==0&&r0>0.&&r0<R0+.30){float x=(r0-R0)/.30;vec2 u=(ro+rd*(-ro.z/rd.z)).xy/r0;vec3 n=normalize(vec3(u*(x*2.-1.),-sqrt(max(1.-(x*2.-1.)*(x*2.-1.),.02))));vec3 g=mix(env(refract(rd,n,.67),2.)*.8,env(reflect(rd,n),.6),fres(dot(-rd,n),.05)+.12);e=mix(e,g,smoothstep(0.,.12,x)*smoothstep(1.,.88,x));}
    return col+T*e;}
   if(under){float L=t-t0;vec3 a=exp(-vec3(.085,.30,.95)*L);col+=T*(1.-exp(-L*.10))*vec3(.62,.25,.05)*amb*.55;T*=a;}
   vec3 p=ro+rd*t;
   if(t==ti){vec3 n=nrm(p);n=normalize(n+(vec3(nz(p*4.),nz(p*4.+9.),nz(p*4.+17.))-.5)*.16);float c=dot(-rd,n);if(c<0.){n=-n;c=-c;}float F=fres(c,under?.004:.03);col+=T*F*env(reflect(rd,n),1.)*1.05;T*=1.-F;vec3 q=refract(rd,n,under?1.33/ICE:1./ICE);if(dot(q,q)>.1)rd=q;ro=p;in_=true;}
   else if(t==tp){vec3 n=nP;vec2 w=vec2(nz(p*2.4+vec3(uTime*1.2)),nz(p*2.4+vec3(7.+uTime)))-.5;n=normalize(n+vec3(w.x,0.,w.y)*.10);if(dot(rd,n)>0.)n=-n;float F=fres(dot(-rd,n),.022);col+=T*F*env(reflect(rd,n),.8);T*=1.-F;vec3 q=refract(rd,n,under?1.33:.75);rd=dot(q,q)>.1?q:reflect(rd,n);ro=p+rd*.006;}
   else return col+T*wall(p,rd,wn,base,under);
  }else{
   float t=exitIce(ro,rd);vec3 p=ro+rd*t;vec4 c=inside(ro,p);vec3 li=amb*.95+env(normalize(rd+vec3(0.,.4,0.)),4.5)*.55;col+=T*c.a*c.rgb*li;T*=(1.-c.a)*exp(-vec3(.05,.022,.014)*t);
   vec3 n=-nrm(p);vec3 q=refract(rd,n,ICE);if(dot(q,q)<.1){rd=reflect(rd,n);ro=p+n*.03;if(i>4)in_=false;}else{rd=q;ro=p-n*.03;in_=false;}
  }
  if(max(T.r,max(T.g,T.b))<.02)break;
 }
 return col+T*env(rd,3.5)*.8;}
void main(){
 float c=cos(uPhi),s=sin(uPhi),cl=cos(uLean),sl=sin(uLean);
 W=mat3(cl,sl,0., -sl,cl,0., 0.,0.,1.);W=mat3(1.,0.,0., 0.,c,-s, 0.,s,c)*W;
 vec2 q=uv*uAsp;vec4 w=texture(uDrop,q*.62+vec2(.1,.37)),w2=texture(uDrop,q*1.7+.3);float ww=uWet;vec2 b=((w.rg*2.-1.)*w.b*step(.62,w.a)+(w2.rg*2.-1.)*w2.b*.6*step(.8,w2.a))*ww;
 vec3 rd=normalize(vec3(q+b*.55+uShake.xy,1.));rd.yz=mat2(.995,.0998,-.0998,.995)*rd.yz;
 amb=env(vec3(0.,.75,.65),6.);
 vec3 col=trace(uCam,rd);col*=1.-.5*max(w.b*ww*dot(w.rg-.5,vec2(-.4,-1.)),0.);
 float e=length(uv*vec2(.8,.92));float fr=smoothstep(.62,1.35,e+.25*(nz(vec3(q*26.,1.))-.5)+.2*(nz(vec3(q*70.,5.))-.5))*uIn;col=mix(col,vec3(.80,.90,1.)*amb*1.1,fr*.55);
 col*=uExp*(1.-.42*dot(uv,uv)*.5)*(1.-uDark);
 col=clamp((col*(2.51*col+.03))/(col*(2.43*col+.59)+.14),0.,1.);col=pow(col,vec3(1./2.2));
 float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uTime)*43758.5);o=vec4(col+(g-.5)*.022,1.);}`;
  const sh = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); return h; }, pr = gl.createProgram(), hs = [sh(gl.VERTEX_SHADER, VS), sh(gl.FRAGMENT_SHADER, FS)];
  hs.forEach(h => gl.attachShader(pr, h)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error(hs.map(h => gl.getShaderInfoLog(h)).join() || gl.getProgramInfoLog(pr)); gl.useProgram(pr);
  const U = n => gl.getUniformLocation(pr, n), u = {}; 'uEnv uDrop uNz uAsp uCam uShake uP uPl uM uPhi uLean uK uH uTime uFlow uWet uExp uIn uCold uDark'.split(' ').forEach(n => u[n] = U(n));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v)*t), ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a)/(b - a))); return x*x*(3 - 2*x); };
  let seed = 7; const rn = () => (seed = seed*16807 % 2147483647)/2147483647;
  // 店の景色。昼すぎの喫茶店：左に窓、木の壁、天井の明かり、手前にテーブル
  { const W = 512, H = 256, noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, h = (a, b) => { const s = Math.sin(a*127.1 + b*311.7)*43758.5; return s - Math.floor(s); }, u = f*f*(3 - 2*f), v = g*g*(3 - 2*g); return (h(i, j)*(1 - u) + h(i + 1, j)*u)*(1 - v) + (h(i, j + 1)*(1 - u) + h(i + 1, j + 1)*u)*v; };
    const look = (x, y, z) => { const t = [[x > 0 ? 3.2/x : -2.2/x, 0], [y > 0 ? 1.55/y : -.5/y, 1], [z > 0 ? 4.4/z : -2.6/z, 2]].filter(a => a[0] > 0).sort((a, b) => a[0] - b[0])[0], p = [x*t[0], y*t[0], z*t[0]]; let c;
      if (t[1] === 1 && y > 0) { c = [.40, .35, .28]; const b = Math.abs(((p[2] + 20) % 1.5) - .75); c = mix(c, [.20, .11, .06], ss(.13, .10, b)); const fx = ((p[0] + 20.4) % 1.5) - .75, fz = ((p[2] + 20.2) % 1.5) - .75, d = Math.hypot(fx, fz + .1); c = mix(c, [30, 23, 14], ss(.13, .09, d)); c = c.map((v, i) => v + [.5, .36, .2][i]*.6*Math.exp(-d*4)); }
      else if (t[1] === 1) { const n = noise(p[0]*3, p[2]*40), d = Math.hypot(p[0], p[2]); c = mix([.24, .115, .05], [.36, .19, .09], n); c = c.map((v, i) => v*(.6 + .4*Math.exp(p[0]*-.4)) + [.5, .55, .6][i]*ss(.0, -1.2, p[0])*.8); if (d > 1.0 || p[0] > 1.1) c = mix([.10, .06, .045], [.17, .10, .07], noise(p[0]*6, p[2]*2)); if (Math.hypot(p[0] - .42, p[2] - .52) < .16) c = [.92, .88, .80]; if (Math.abs(p[0] + .35) < .13 && Math.abs(p[2] - .55) < .18) c = [.62, .10, .07]; }
      else { const h = p[1], s = t[1] === 0 ? p[2] : p[0]; c = h > .25 ? [.70, .60, .46] : mix([.20, .10, .05], [.30, .16, .08], noise(s*7, h)); if (h <= .25 && Math.abs((s*2.2 + 90) % 1 - .5) > .46) c = [.09, .045, .025];
        if (t[1] === 0 && x < 0 || t[1] === 2 && z > 0 && p[0] < -.55) { const u = t[1] === 0 ? p[2] : p[0]*1.1, m = Math.abs((u + 40.2) % 1.05 - .52); if (h > -.25 && h < 1.2) { const g = noise(u*5, h*5)*.6 + noise(u*13, h*13)*.4; c = h < .35 + .2*noise(u*2, 1) ? mix([1.2, 2.2, .8], [4.2, 5.4, 2.4], g) : [8.5, 9.6, 10.8]; if (m > .47 || Math.abs(h - .62) < .03) c = [.32, .18, .10]; } }
        if (t[1] === 2 && z > 0 && Math.abs(p[0] - .95) < .38 && Math.abs(h - .75) < .27) c = Math.abs(p[0] - .95) > .33 || Math.abs(h - .75) > .22 ? [.12, .06, .03] : mix([.75, .25, .12], [.25, .45, .5], noise(p[0]*4, h*4)); }
      const q = [.26, .50, .826], k = x*q[0] + y*q[1] + z*q[2]; if (k > .975) c = mix(c, mix([13, 6.2, 1.9], [20, 12, 5], ss(.985, 1, k)), ss(.975, .979, k)); else if (Math.abs(x/z - q[0]/q[2]) < .008 && y/z > q[1]/q[2] && z > 0) c = [.05, .04, .03]; c = c.map((v, i) => v + [.55, .30, .10][i]*Math.exp((k - .975)*22)); return c; };
    let d = new Float32Array(W*H*4), w = W, h = H; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const a = ((i + .5)/W - .5)*2*Math.PI, b = (j + .5)/H*Math.PI, c = look(Math.sin(a)*Math.sin(b), Math.cos(b), Math.cos(a)*Math.sin(b)); d.set([...c, 1], (j*W + i)*4); }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (let l = 0; ; l++) { gl.texImage2D(gl.TEXTURE_2D, l, gl.RGBA16F, w, h, 0, gl.RGBA, gl.FLOAT, blur(d, w, h)); if (w === 1 && h === 1) break; const W2 = Math.max(1, w >> 1), H2 = Math.max(1, h >> 1), e = new Float32Array(W2*H2*4); for (let j = 0; j < H2; j++) for (let i = 0; i < W2; i++) for (let k = 0; k < 4; k++) { const x = Math.min(i*2 + 1, w - 1), y = Math.min(j*2 + 1, h - 1); e[(j*W2 + i)*4 + k] = (d[(j*2*w + i*2)*4 + k] + d[(j*2*w + x)*4 + k] + d[(y*w + i*2)*4 + k] + d[(y*w + x)*4 + k])/4; } d = e; w = W2; h = H2; }
    function blur(s, w, h) { const o = new Float32Array(s.length); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) for (let k = 0; k < 4; k++) { let t = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) t += s[(Math.min(h - 1, Math.max(0, j + a))*w + (i + b + w) % w)*4 + k]*(a ? 1 : 2)*(b ? 1 : 2); o[(j*w + i)*4 + k] = t/16; } return o; }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
  // しずく。rg=傾き b=しずくの中か a=大きさごとの番号
  { const N = 512, d = new Uint8Array(N*N*4).fill(128); for (let i = 0; i < N*N; i++) { d[i*4 + 2] = 0; d[i*4 + 3] = 0; } for (let k = 0; k < 900; k++) { const r = 2.2 + 17*Math.pow(rn(), 5), x = rn()*N, y = rn()*N, id = 60 + rn()*195, e = .8 + rn()*.4; for (let j = -Math.ceil(r*1.3); j <= r*1.3; j++) for (let i = -Math.ceil(r*1.3); i <= r*1.3; i++) { const u = i/r/e, v = j/r*e, l = Math.hypot(u, v); if (l > 1) continue; const o = (((y + j | 0) + N) % N*N + ((x + i | 0) + N) % N)*4, m = ss(1, .82, l)*255; d[o] = 128 + u*l*120; d[o + 1] = 128 + v*l*120; d[o + 2] = m; d[o + 3] = id; } }
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
  { const N = 32, d = new Uint8Array(N**3); for (let i = 0; i < d.length; i++) d[i] = rn()*255; gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_3D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, N, N, N, 0, gl.RED, gl.UNSIGNED_BYTE, d); for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, p, gl.LINEAR); }
  gl.uniform1i(u.uEnv, 0); gl.uniform1i(u.uDrop, 1); gl.uniform1i(u.uNz, 2); let asp = [1, 1];
  return {
    resize(w, h, k) { cv.width = Math.round(w*k); cv.height = Math.round(h*k); gl.viewport(0, 0, cv.width, cv.height); const t = .74; asp = [t*w/h, t]; if (asp[0] < .40) asp = [.40, .40*h/w]; },
    draw(st, ic) { const s = ic.S; gl.uniform2fv(u.uAsp, asp); gl.uniform3fv(u.uCam, st.cam); gl.uniform3fv(u.uShake, st.shake); gl.uniform3fv(u.uP, ic.P); gl.uniformMatrix3fv(u.uM, false, ic.M); gl.uniform3fv(u.uPl, s.n);
      for (const [k, v] of Object.entries({uPhi: st.phi, uLean: st.lean, uK: s.k, uH: s.h, uTime: st.time, uFlow: st.flow, uWet: st.wet, uExp: st.exp, uIn: st.frost, uCold: st.cold, uDark: st.dark})) gl.uniform1f(u[k], v); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  };
};
