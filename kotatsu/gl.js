/* 描画。こたつの中は Blender で焼いた写真（src/scene.py）。足、リモコン、座布団、影はここで計算する。
   カメラとヒーターは src/scene.py と同じ値にすること */
window.KotatsuGL = (cv, meta, bin, im) => {
  const gl = cv.getContext('webgl2', {antialias: true, alpha: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const CP = [0, -40, 84], dl = Math.hypot(86, 84), F = [0, 86/dl, -84/dl], U = [0, 84/dl, 86/dl], TH = Math.tan(Math.PI/8), ASP = .62;
  const COM = `#version 300 es
precision highp float; precision highp sampler2D;
const vec3 CP=vec3(0.,-40.,84.),CF=vec3(0.,${F[1]},${F[2]}),CU=vec3(0.,${U[1]},${U[2]}); const float TH=${TH};
uniform vec2 uAsp,uRes; uniform float uTime,uTV; uniform vec3 uSH[9]; uniform vec4 uCa[6],uCb[6]; uniform vec4 uRem; uniform float uRz; uniform mat3 uRM; uniform vec4 uZab;
vec4 proj(vec3 p){vec3 d=p-CP;float w=dot(d,CF);return vec4(d.x/(TH*uAsp.x),dot(d,CU)/TH,(w-40.)/160.*w-w*.1,w);}
vec3 irr(vec3 n){return max(uSH[0]*.282095+uSH[1]*.488603*n.y+uSH[2]*.488603*n.z+uSH[3]*.488603*n.x+uSH[4]*1.092548*n.x*n.y+uSH[5]*1.092548*n.y*n.z+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[7]*1.092548*n.x*n.z+uSH[8]*.546274*(n.x*n.x-n.y*n.y),0.);}
// まわりの光と、真上のヒーターの光
const vec3 HP=vec3(0.,48.,31.5); vec3 lit(vec3 n,vec3 p){vec3 d=HP-p;float q=dot(d,d);d/=sqrt(q);return irr(n)+vec3(14.,2.1,.49)*249.6*max((dot(n,d)+.40)/1.40,0.)*max(d.z,.05)/(q+249.6);}
`;
  const FR = `out vec4 o; uniform sampler2D uEnv;
vec3 env(vec3 d,float l){vec2 u=vec2(.5+atan(d.x,d.y)/6.2831853,acos(clamp(d.z,-1.,1.))/3.1415927);vec3 c=textureLod(uEnv,u,l).rgb;return c*c*16.;}
float hs(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 fin(vec3 c,vec3 wp){
 float tv=uTV*smoothstep(75.,-20.,wp.y); c+=(c+vec3(dot(c,vec3(.18,.1,.1))))*vec3(.10,.55,1.5)*tv*(.75+.25*sin(uTime*7.)*sin(uTime*3.1+1.)+.2*sin(uTime*17.));   // 手前のすきまから、テレビの光
 vec2 v=(gl_FragCoord.xy/uRes*2.-1.)*vec2(.75,.95); c*=1.22-.46*dot(v,v)*.62;
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2));
 return c+(hs(gl_FragCoord.xy+fract(uTime*7.)*91.)-.5)*.022;}
float capS(vec3 ro,vec3 rd,vec3 a,vec3 b,float r,float k){vec3 ba=b-a,oa=ro-a;float od=dot(oa,rd),db=dot(rd,ba),bb=dot(ba,ba),ob=dot(oa,ba);vec2 h=vec2(-od*bb+db*ob,ob-od*db)/max(bb-db*db,1e-3);h.x=max(h.x,.01);h.y=clamp(h.y,0.,1.);
 float d=length(a+ba*h.y-ro-rd*h.x)-r;float s=clamp(k*d/h.x+.5,0.,1.);return s*s*(3.-2.*s);}
// 床の点に落ちる影：真上の大きなヒーターなので、近くは濃く、離れるとぼける
vec3 shade(vec3 p){vec3 l1=normalize(HP-p);float s1=1.,a=1.;
 for(int i=0;i<6;i++){vec3 A=uCa[i].xyz,B=uCb[i].xyz;float r=uCa[i].w; if(r<.01)continue; vec3 ba=B-A;float t=clamp(dot(p-A,ba)/dot(ba,ba),0.,1.);vec3 d=A+ba*t-p;float l=max(length(d),.4);
  a*=1.-min(max(d.z,0.)/l*r*r/(l*l)*1.05,.93); s1*=1.-(1.-capS(p,l1,A,B,r,1.35))*.78;}
 vec2 q=p.xy-uRem.xy;q=vec2(q.x*uRem.w+q.y*uRem.z,-q.x*uRem.z+q.y*uRem.w);
 vec2 sh=(uRem.xy-HP.xy)*.035;sh=vec2(sh.x*uRem.w+sh.y*uRem.z,-sh.x*uRem.z+sh.y*uRem.w);
 vec2 e=abs(q)-vec2(1.9,8.2);float d=length(max(e,0.))+min(max(e.x,e.y),0.)-.6; e=abs(q-sh)-vec2(1.9,8.2);float d1=length(max(e,0.))+min(max(e.x,e.y),0.)-.6;
 if(p.z>uRz+1.){d=99.;d1=99.;} float z=max(uRz-p.z,0.); a*=1.-.72*exp(-max(d,0.)/(.75+z))/(1.+z); s1*=1.-.85*smoothstep(1.1+z*.5,-.6,d1);
#ifdef FLOOR
 vec2 zq=p.xy-uZab.xy,zs=(uZab.xy-HP.xy)*.07;vec2 z1=vec2(zq.x*uZab.w+zq.y*uZab.z,-zq.x*uZab.z+zq.y*uZab.w);zq-=zs;vec2 z2=vec2(zq.x*uZab.w+zq.y*uZab.z,-zq.x*uZab.z+zq.y*uZab.w);
 vec2 ze=abs(z1)-17.5;float zd=length(max(ze,0.))-2.8;ze=abs(z2)-17.5;float zf=length(max(ze,0.))-2.8; a*=1.-.72*exp(-max(zd,0.)/2.6); s1*=1.-.55*smoothstep(4.,-1.5,zf);
#endif
 return vec3(.17,.24,.40)*a+vec3(.83,.76,.60)*s1*mix(a,1.,.5);}
`;
  const SKIN = `layout(location=0)in vec3 aP;layout(location=1)in vec4 aN;layout(location=2)in vec4 aW;layout(location=3)in vec2 aU;
uniform mat4 uB[5]; uniform vec3 uToe; out vec3 wp,wn; out vec2 uv; out float ao; out vec3 rp;
void main(){vec3 P=aP/200.,N=aN.xyz/127.;
 // 足の指：親指とほかの指を別々に曲げる。uToe=(親指, ほかの指, ひらき)
 float tw=(aW.x>3.5?aW.z/255.:0.)+(aW.y>3.5?1.-aW.z/255.:0.); if(tw>0.&&P.x<-10.){float g=smoothstep(-20.75,-20.05,P.x),a=mix(uToe.y,uToe.x,g)*tw,c=cos(a),s=sin(a);vec3 q=P-vec3(0.,-80.3,13.);P.yz=vec2(-80.3,13.)+vec2(c*q.y-s*q.z,s*q.y+c*q.z);N.yz=vec2(c*N.y-s*N.z,s*N.y+c*N.z);P.x+=(P.x+21.6)*uToe.z*tw*max(q.z,0.)*.22;}
 mat4 M=uB[int(aW.x)]*(aW.z/255.)+uB[int(aW.y)]*(1.-aW.z/255.);wp=(M*vec4(P,1.)).xyz;wn=mat3(M)*N;uv=aU;ao=aN.w/127.;rp=aP/200.;gl_Position=proj(wp);}`;
  const PR = {
    floor: [`out vec3 wp; out vec2 q; void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vec3 d=CF+vec3(1,0,0)*p.x*TH*uAsp.x+CU*p.y*TH;wp=d;q=vec2(p.x*uAsp.x/uAsp.y,p.y);gl_Position=vec4(p,.9999,1.);}`,
      `in vec3 wp; in vec2 q; uniform sampler2D uT; void main(){vec3 c=texture(uT,vec2(q.x*.5+.5,.5-q.y*.5)).rgb;c=c*c*1.4;vec3 p=CP+wp*(CP.z/-wp.z);if(p.y<104.&&p.y>-60.)c*=mix(shade(p),vec3(1.),smoothstep(97.,104.,p.y));o=vec4(fin(c,p),1.);}`],
    foot: [SKIN, `in vec3 wp,wn,rp; in vec2 uv; in float ao; uniform sampler2D uT;
void main(){vec4 t=texture(uT,uv/65535.);vec3 c=pow(t.rgb,vec3(2.2)),n=normalize(wn),V=normalize(CP-wp);float nail=clamp((1.-t.a)/.75,0.,1.);
 vec3 l0=lit(n,wp),ls=lit(normalize(n+vec3(0,0,.35)),wp); vec3 E=vec3(mix(l0.r,ls.r,.6)*1.04,l0.g,l0.b); float fl=mix(.42,1.,smoothstep(-.4,4.5,wp.z+n.z*3.2));
 float A=ao*fl; vec3 am=vec3(pow(A,.72),A,pow(A,1.08)); c*=E*am*vec3(.84,.87,.89);
 vec3 r=reflect(-V,n);float f=.028+.5*pow(1.-max(dot(n,V),0.),5.);c+=env(r,mix(4.6,2.3,nail))*f*A*mix(.62,2.4,nail); o=vec4(fin(c,wp),1.);}`],
    pants: [SKIN, `in vec3 wp,wn,rp; in vec2 uv; in float ao;
void main(){vec3 n=normalize(wn),V=normalize(CP-wp);float u=uv.x/400.,s=uv.y/300.; vec2 w=vec2(dFdx(u),dFdy(u));float pw=length(w)+1e-4;
 vec3 T=normalize(cross(n,vec3(0.,1.,.2)));
 float cuff=smoothstep(27.4,27.6,s), dt=1.-smoothstep(.10,.34,pw);
 float kn=sin(u*(cuff>.5?17.:34.)); n=normalize(n+T*kn*(cuff>.5?.30:.05)*dt);
 vec3 c=vec3(.150,.012,.021)*(1.+.10*kn*dt); float a=abs(u); float st=smoothstep(pw,-pw,abs(a-.9)-.30)*(1.-cuff)*step(-90.,s); c=mix(c,vec3(.56,.54,.50),st);
 c*=mix(1.,.80,exp(-pow((s-27.4)/.22,2.)));
 float fl=mix(.45,1.,smoothstep(-.5,7.,wp.z+n.z*3.)); float A=ao*ao*fl; float nv=max(dot(n,V),0.); vec3 E=lit(n,wp);
 c=c*E*A*.92+E*A*pow(1.-nv,3.)*.055*vec3(1.,.80,.82)+env(reflect(-V,n),5.5)*.006*A;
 o=vec4(fin(c,wp),1.);}`],
    rem: [`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN; out vec3 wp,wn,lp; void main(){lp=aP;wn=uRM*aN;wp=uRM*aP+vec3(uRem.xy,uRz);gl_Position=proj(wp);}`,
      `in vec3 wp,wn,lp; uniform sampler2D uT;  void main(){vec3 n=normalize(wn),V=normalize(CP-wp);vec2 u=vec2(lp.x/5.+.5,.5-lp.y/17.6);vec4 t=texture(uT,u);float top=smoothstep(1.9,2.1,lp.z);
 vec2 e=vec2(1./200.,1./704.);vec2 g=vec2(texture(uT,u+vec2(e.x,0.)).a-texture(uT,u-vec2(e.x,0.)).a,texture(uT,u-vec2(0.,e.y)).a-texture(uT,u+vec2(0.,e.y)).a)*top*1.5; n=normalize(n-uRM*vec3(g,0.));
 vec3 c=mix(vec3(.011,.011,.012),pow(t.rgb,vec3(2.2)),top); float A=mix(.35,1.,smoothstep(-.2,1.5,lp.z)); vec3 sh=wp.z<3.?shade(wp+vec3(0,0,.02)):vec3(1.); float s=0.; 
 for(int i=2;i<6;i++){vec3 B=uCb[i].xyz-uCa[i].xyz;float k=clamp(dot(wp-uCa[i].xyz,B)/dot(B,B),0.,1.);vec3 d=uCa[i].xyz+B*k-wp;float l=max(length(d),.3);s=max(s,min(max(d.z,0.)/l*pow(uCa[i].w/l,2.),.85));}
 A*=1.-s; vec3 r=reflect(-V,n);float f=.045+.6*pow(1.-max(dot(n,V),0.),5.);
 c=c*lit(n,wp)*A+env(r,2.2)*f*A*.95; o=vec4(fin(c,wp),1.);}`],
    // 座布団。中央がとじてあり、踏んだりのせたりしたところがへこむ
    zab: [`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aU; uniform vec4 uDent[3]; out vec3 wp,wn; out vec2 q; void main(){q=aU;vec3 P=aP,N=aN;
 for(int i=0;i<3;i++){vec2 d=P.xy-uDent[i].xy;float w=uDent[i].w,k=uDent[i].z*exp(-dot(d,d)/(w*w))*smoothstep(0.,2.5,aP.z);P.z-=k;N.xy-=N.z*k*d*2./(w*w);}
 wn=vec3(N.x*uZab.w-N.y*uZab.z,N.x*uZab.z+N.y*uZab.w,N.z);wp=vec3(P.x*uZab.w-P.y*uZab.z+uZab.x,P.x*uZab.z+P.y*uZab.w+uZab.y,P.z);gl_Position=proj(wp);}`,
      `in vec3 wp,wn; in vec2 q; float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float ln(float x,float per,float w,float fw){float d=abs(fract(x/per+.5)-.5)*per;return smoothstep(w+fw,w-fw,d);}
void main(){vec3 n=normalize(wn),V=normalize(CP-wp);float fw=max(length(fwidth(q))*.6,.02);
 // 生地：生成りに、藍と茶の縞。毛羽と織り目
 float a=ln(q.x,8.4,1.45,fw),b=ln(q.y,8.4,1.45,fw),a2=ln(q.x+2.6,8.4,.16,fw),b2=ln(q.y+2.6,8.4,.16,fw); vec3 c=vec3(.60,.50,.36); c=mix(c,vec3(.17,.135,.115),(a+b)*.42); c=mix(c,vec3(.36,.10,.05),max(a2,b2)*.85);
 float wv=.5+.5*sin(q.x*31.4)*sin(q.y*31.4); c*=mix(1.,.80+.4*wv,smoothstep(.25,.06,fw))*(.84+.32*vn(q*1.7))*(.90+.2*vn(q*6.));
 float l=length(q); c=mix(c,vec3(.10,.03,.02),smoothstep(.24+fw,.24-fw,min(abs(q.x),abs(q.y)))*step(l,1.5)*.9);   // とじ糸
 float ed=max(abs(q.x),abs(q.y)); c*=mix(1.,.62,smoothstep(.45,.0,abs(ed-20.3)));
 float A=mix(.30,1.,smoothstep(-.2,3.6,wp.z))*(1.-.55*exp(-l*l/2.6)); n=normalize(n+vec3(vn(q*2.3)-.5,vn(q*2.3+9.)-.5,0.)*.16);
 vec3 E=lit(n,wp); c=c*E*A*shade(wp+vec3(0,0,.05))+E*A*pow(1.-max(dot(n,V),0.),3.)*vec3(.05,.045,.04); o=vec4(fin(c,wp),1.);}`]
  };
  const P = {}; for (const k in PR) {
    const p = gl.createProgram(); [[gl.VERTEX_SHADER, COM + PR[k][0]], [gl.FRAGMENT_SHADER, COM + (k === 'floor' ? '#define FLOOR\n' : '') + FR + PR[k][1]]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(k + gl.getShaderInfoLog(h)); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } P[k] = {p, u};
  }
  const B = k => { const [o, n, t] = meta.b[k]; return new ({i2: Int16Array, u2: Uint16Array, i1: Int8Array, u1: Uint8Array})[t](bin, o, n); };
  const buf = (d, t = gl.ARRAY_BUFFER, m = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, m); return b; };
  function vao(list, idx) { const v = gl.createVertexArray(); gl.bindVertexArray(v); const bs = list.map(([d, n, t, m], i) => { const b = buf(d, gl.ARRAY_BUFFER, m); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, false, 0, 0); return b; }); buf(idx, gl.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null); return {v, n: idx.length, bs}; }
  const skin = k => vao([[B(k + 'p'), 3, gl.SHORT], [B(k + 'n'), 4, gl.BYTE], [B(k + 'w'), 4, gl.UNSIGNED_BYTE], [B(k + 'u'), 2, k === 'foot' ? gl.UNSIGNED_SHORT : gl.SHORT]], B(k + 't'));
  const mFoot = skin('foot'), mPants = skin('pants');
  // リモコンの形：角の丸い板
  const mRem = (() => {
    const p = [], n = [], ix = [], N = 48, lay = [[.35, 0, -1], [.05, .25, -.4], [0, .7, 0], [0, 1.55, .1], [.10, 1.95, .5], [.35, 2.12, .9], [.8, 2.16, 1], [2.3, 2.16, 1]];
    for (const [ins, z, nz] of lay) for (let i = 0; i < N; i++) { const a = i/N*6.28318, c = Math.cos(a), s = Math.sin(a), r = Math.max(1 - ins, .12), hx = 2.5 - Math.max(ins, 1) , hy = 8.8 - Math.max(ins, 1); p.push(Math.sign(c)*hx + c*r, Math.sign(s)*hy + s*r, z); const k = Math.sqrt(Math.max(1 - nz*nz, 0)); n.push(c*k, s*k, nz); }
    for (let j = 0; j < lay.length - 1; j++) for (let i = 0; i < N; i++) { const a = j*N + i, b = j*N + (i + 1)%N; ix.push(a, b, b + N, a, b + N, a + N); }
    const c = p.length/3, L = (lay.length - 1)*N; p.push(0, 0, 2.16); n.push(0, 0, 1); for (let i = 0; i < N; i++) ix.push(L + i, L + (i + 1)%N, c);
    return vao([[new Float32Array(p), 3, gl.FLOAT], [new Float32Array(n), 3, gl.FLOAT]], new Uint16Array(ix));
  })();
  // 座布団の形。高さは index.html の puff と同じ式。ふちの近くと、とじ目のまわりにしわが寄る
  const mZab = (() => {
    const N = 84, H = 21, P = [], ix = [], q = [], at = (i, j) => { const f = k => { const t = k/N*2 - 1; return Math.sign(t)*(1 - (1 - Math.abs(t))**1.6); }, u = f(i), v = f(j), pu = Math.sqrt(Math.max((1 - u**4)*(1 - v**4), 0)), l = Math.hypot(u, v), th = Math.atan2(v, u);
      const cr = Math.exp(-(((1 - Math.abs(u))**2 + (1 - Math.abs(v))**2)*9)), wr = .26*Math.sin(th*13 + 2*Math.sin(th*3))*Math.exp(-(((l - .16)/.13)**2)) + .42*Math.sin((Math.abs(u) - Math.abs(v))*17 + u*2)*cr*pu + .15*Math.sin(u*9 + 3*Math.sin(v*4))*Math.sin(v*8 + u*3)*pu + .22*Math.sin((Math.abs(u) > Math.abs(v) ? v : u)*21 + l*3)*Math.exp(-(((1 - Math.max(Math.abs(u), Math.abs(v)))/.12)**2))*pu;
      return [u*H*(1 - .055*(1 - v*v)), v*H*(1 - .055*(1 - u*u)), .35 + 4.9*pu*(1 - .30*Math.exp(-l*l*14)) + wr, u*H, v*H]; };
    const n = []; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const p = at(i, j), a = at(Math.min(i + 1, N), j), b = at(Math.max(i - 1, 0), j), c = at(i, Math.min(j + 1, N)), d = at(i, Math.max(j - 1, 0)), s = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], t = [c[0] - d[0], c[1] - d[1], c[2] - d[2]], m = [s[1]*t[2] - s[2]*t[1], s[2]*t[0] - s[0]*t[2], s[0]*t[1] - s[1]*t[0]], l = Math.hypot(...m) || 1; P.push(p[0], p[1], p[2]); q.push(p[3], p[4]); n.push(m[0]/l, m[1]/l, m[2]/l); if (i < N && j < N) { const k = j*(N + 1) + i; ix.push(k, k + 1, k + N + 2, k, k + N + 2, k + N + 1); } }
    // 四すみの房
    let sd = 3; const rn = () => (sd = sd*16807%2147483647)/2147483647; for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) for (let k = 0; k < 13; k++) { const o = P.length/3, a0 = Math.atan2(sy, sx) + (k/12 - .5)*1.05, len = 3 + rn()*1.1, w = .13; for (let j = 0; j < 4; j++) { const t = j/3, a = a0 + (rn() - .5)*.12*t, x = sx*20.6 + Math.cos(a)*len*t, y = sy*20.6 + Math.sin(a)*len*t, z = .55 - .3*t + .25*Math.sin(t*3); for (const e of [-1, 1]) { P.push(x - Math.sin(a)*w*e, y + Math.cos(a)*w*e, z); n.push(-Math.sin(a)*e*.5, Math.cos(a)*e*.5, .75); q.push(4.2 + rn()*.5, 4.2); } if (j < 3) ix.push(o + j*2, o + j*2 + 1, o + j*2 + 3, o + j*2, o + j*2 + 3, o + j*2 + 2); } }
    return vao([[new Float32Array(P), 3, gl.FLOAT], [new Float32Array(n), 3, gl.FLOAT], [new Float32Array(q), 2, gl.FLOAT]], new Uint16Array(ix));
  })();
  const vEmpty = gl.createVertexArray();
  const an = gl.getExtension('EXT_texture_filter_anisotropic');
  function tex(img, rep) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (an) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }
  const T = {floor: tex(im.floor), foot: tex(im.foot), rem: tex(im.remote), env: tex(im.env, true)}, sh = new Float32Array(meta.sh.flat());
  let W = 1, H = 1, asp = .5;
  function use(k, st, t) {
    const {p, u} = P[k]; gl.useProgram(p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.env); if (u.uEnv) gl.uniform1i(u.uEnv, 0); if (t) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u.uT, 1); }
    const f = (n, v) => u[n] && gl.uniform1f(u[n], v); if (u.uAsp) gl.uniform2f(u.uAsp, asp, ASP); if (u.uRes) gl.uniform2f(u.uRes, W, H); f('uTime', st.time%100); f('uTV', st.tv); f('uRz', st.rz);
    if (u['uSH[0]']) gl.uniform3fv(u['uSH[0]'], sh); if (u['uCa[0]']) { gl.uniform4fv(u['uCa[0]'], st.ca); gl.uniform4fv(u['uCb[0]'], st.cb); } if (u.uToe) gl.uniform3fv(u.uToe, k === 'foot' ? st.toe : [0, 0, 0]); if (u['uB[0]']) gl.uniformMatrix4fv(u['uB[0]'], false, st.m); if (u.uRM) gl.uniformMatrix3fv(u.uRM, false, st.rm); if (u.uZab) gl.uniform4f(u.uZab, st.zx, st.zy, Math.sin(st.za), Math.cos(st.za)); if (u['uDent[0]']) gl.uniform4fv(u['uDent[0]'], st.dent); if (u.uRem) gl.uniform4f(u.uRem, st.rx, st.ry, Math.sin(st.ra), Math.cos(st.ra));
  }
  const dr = m => { gl.bindVertexArray(m.v); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); };
  return {
    resize(w, h, d) { W = Math.round(w*d); H = Math.round(h*d); cv.width = W; cv.height = H; asp = w/h; },
    floorAt(nx, ny) { const x = nx*TH*asp, y = ny*TH, d = [x, F[1] + U[1]*y, F[2] + U[2]*y], t = -CP[2]/d[2]; return [CP[0] + d[0]*t, CP[1] + d[1]*t]; },
    toScreen(p) { const d = [p[0] - CP[0], p[1] - CP[1], p[2] - CP[2]], w = d[1]*F[1] + d[2]*F[2]; return [d[0]/(w*TH*asp), (d[1]*U[1] + d[2]*U[2])/(w*TH)]; },
    draw(st) {
      gl.viewport(0, 0, W, H); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
      gl.depthMask(false); use('floor', st, T.floor); gl.bindVertexArray(vEmpty); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true);
      use('rem', st, T.rem); dr(mRem);
      use('zab', st); dr(mZab);
      use('foot', st, T.foot); dr(mFoot); use('pants', st); dr(mPants);
    }
  };
};
