/* 描画。床と布団は Blender で焼いた写真（src/scene.py）。足、リモコン、影、布団のふくらみはここで計算する。
   カメラは src/scene.py と同じ値にすること */
window.KotatsuGL = (cv, meta, bin, im) => {
  const gl = cv.getContext('webgl2', {antialias: true, alpha: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const CP = [0, -38, 95], dl = Math.hypot(72.5, 95), F = [0, 72.5/dl, -95/dl], U = [0, 95/dl, 72.5/dl], TH = Math.tan(Math.PI/8), ASP = .62;
  const COM = `#version 300 es
precision highp float; precision highp sampler2D;
const vec3 CP=vec3(0.,-38.,95.),CF=vec3(0.,${F[1]},${F[2]}),CU=vec3(0.,${U[1]},${U[2]}); const float TH=${TH};
uniform vec2 uAsp,uRes; uniform float uTime,uCold,uTV; uniform vec3 uSH[9]; uniform vec4 uCa[6],uCb[6]; uniform vec4 uRem; uniform float uRz;
vec4 proj(vec3 p){vec3 d=p-CP;float w=dot(d,CF);return vec4(d.x/(TH*uAsp.x),dot(d,CU)/TH,(w-60.)/140.*w-w*.2,w);}
vec3 irr(vec3 n){return max(uSH[0]*.282095+uSH[1]*.488603*n.y+uSH[2]*.488603*n.z+uSH[3]*.488603*n.x+uSH[4]*1.092548*n.x*n.y+uSH[5]*1.092548*n.y*n.z+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[7]*1.092548*n.x*n.z+uSH[8]*.546274*(n.x*n.x-n.y*n.y),0.);}
`;
  const FR = `out vec4 o; uniform sampler2D uEnv;
vec3 env(vec3 d,float l){vec2 u=vec2(.5+atan(d.x,d.y)/6.2831853,acos(clamp(d.z,-1.,1.))/3.1415927);vec3 c=textureLod(uEnv,u,l).rgb;return c*c*16.;}
float hs(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 fin(vec3 c,vec3 wp){
 float tv=uTV*smoothstep(-40.,120.,wp.y); c+=c*vec3(.55,.9,1.7)*tv*(.75+.25*sin(uTime*7.)*sin(uTime*3.1+1.)+.2*sin(uTime*17.));
 c*=mix(vec3(1.),vec3(.62,.80,1.04),uCold);
 vec2 v=(gl_FragCoord.xy/uRes*2.-1.)*vec2(.75,.95); c*=1.22-.46*dot(v,v)*.62;
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2));
 return c+(hs(gl_FragCoord.xy+fract(uTime*7.)*91.)-.5)*.022;}
float capS(vec3 ro,vec3 rd,vec3 a,vec3 b,float r,float k){vec3 ba=b-a,oa=ro-a;float od=dot(oa,rd),db=dot(rd,ba),bb=dot(ba,ba),ob=dot(oa,ba);vec2 h=vec2(-od*bb+db*ob,ob-od*db)/max(bb-db*db,1e-3);h.x=max(h.x,.01);h.y=clamp(h.y,0.,1.);
 float d=length(a+ba*h.y-ro-rd*h.x)-r;float s=clamp(k*d/h.x+.5,0.,1.);return s*s*(3.-2.*s);}
// 床の点に落ちる影：天井灯、窓、まわりの光
vec3 shade(vec3 p){vec3 l1=normalize(vec3(70.,95.,217.)-p),l2=normalize(vec3(-186.,40.,96.)-p);float s1=1.,s2=1.,a=1.;
 for(int i=0;i<6;i++){vec3 A=uCa[i].xyz,B=uCb[i].xyz;float r=uCa[i].w; if(r<.01)continue; vec3 ba=B-A;float t=clamp(dot(p-A,ba)/dot(ba,ba),0.,1.);vec3 d=A+ba*t-p;float l=max(length(d),.4);
  a*=1.-min(max(d.z,0.)/l*r*r/(l*l)*1.05,.93); s1=min(s1,capS(p,l1,A,B,r,3.6)); s2=min(s2,capS(p,l2,A,B,r,1.25));}
 vec2 q=p.xy-uRem.xy;q=vec2(q.x*uRem.w+q.y*uRem.z,-q.x*uRem.z+q.y*uRem.w);
 vec2 sh=vec2(-.45,-.6);sh=vec2(sh.x*uRem.w+sh.y*uRem.z,-sh.x*uRem.z+sh.y*uRem.w);
 vec2 e=abs(q)-vec2(1.9,8.2);float d=length(max(e,0.))+min(max(e.x,e.y),0.)-.6; e=abs(q-sh)-vec2(1.9,8.2);float d1=length(max(e,0.))+min(max(e.x,e.y),0.)-.6;
 float z=uRz; a*=1.-.72*exp(-max(d,0.)/(.75+z))/(1.+z); s1*=1.-.8*smoothstep(.75+z*.5,-.5,d1); s2*=1.-.5*exp(-max(d,0.)/(1.8+z))/(1.+z);
 return vec3(.40,.41,.42)*a+vec3(.36,.32,.26)*s1*mix(a,1.,.5)+vec3(.24,.27,.32)*s2*mix(a,1.,.4);}
`;
  const SKIN = `layout(location=0)in vec3 aP;layout(location=1)in vec4 aN;layout(location=2)in vec4 aW;layout(location=3)in vec2 aU;
uniform mat4 uB[5]; out vec3 wp,wn; out vec2 uv; out float ao; out vec3 rp;
void main(){mat4 M=uB[int(aW.x)]*(aW.z/255.)+uB[int(aW.y)]*(1.-aW.z/255.);wp=(M*vec4(aP/200.,1.)).xyz;wn=mat3(M)*(aN.xyz/127.);uv=aU;ao=aN.w/127.;rp=aP/200.;gl_Position=proj(wp);}`;
  const PR = {
    floor: [`out vec3 wp; out vec2 q; void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vec3 d=CF+vec3(1,0,0)*p.x*TH*uAsp.x+CU*p.y*TH;wp=d;q=vec2(p.x*uAsp.x/uAsp.y,p.y);gl_Position=vec4(p,.9999,1.);}`,
      `in vec3 wp; in vec2 q; uniform sampler2D uT; void main(){vec3 c=texture(uT,vec2(q.x*.5+.5,.5-q.y*.5)).rgb;c=c*c*.6;vec3 p=CP+wp*(CP.z/-wp.z);if(p.y<105.)c*=mix(shade(p),vec3(1.),smoothstep(95.,105.,p.y)*0.);o=vec4(fin(c,p),1.);}`],
    foot: [SKIN, `in vec3 wp,wn,rp; in vec2 uv; in float ao; uniform sampler2D uT;
void main(){vec4 t=texture(uT,uv/65535.);vec3 c=pow(t.rgb,vec3(2.2)),n=normalize(wn),V=normalize(CP-wp);float nail=clamp((1.-t.a)/.75,0.,1.);
 vec3 l0=irr(n),ls=irr(normalize(n+vec3(0,0,.35))); vec3 E=vec3(mix(l0.r,ls.r,.6)*1.04,l0.g,l0.b); float fl=mix(.42,1.,smoothstep(-.4,4.5,wp.z+n.z*3.2));
 float A=ao*fl; vec3 am=vec3(pow(A,.72),A,pow(A,1.08)); c*=E*am*vec3(.84,.87,.89);
 vec3 r=reflect(-V,n);float f=.028+.5*pow(1.-max(dot(n,V),0.),5.);c+=env(r,mix(4.6,2.3,nail))*f*A*mix(.62,2.4,nail); o=vec4(fin(c,wp),1.);}`],
    pants: [SKIN, `in vec3 wp,wn,rp; in vec2 uv; in float ao;
void main(){vec3 n=normalize(wn),V=normalize(CP-wp);float u=uv.x/400.,s=uv.y/300.; vec2 w=vec2(dFdx(u),dFdy(u));float pw=length(w)+1e-4;
 vec3 T=normalize(cross(n,vec3(0.,1.,.2)));
 float cuff=smoothstep(27.4,27.6,s), dt=1.-smoothstep(.10,.34,pw);
 float kn=sin(u*(cuff>.5?17.:34.)); n=normalize(n+T*kn*(cuff>.5?.30:.05)*dt);
 vec3 c=vec3(.150,.012,.021)*(1.+.10*kn*dt); float a=abs(u); float st=smoothstep(pw,-pw,abs(a-.9)-.30)*(1.-cuff)*step(-90.,s); c=mix(c,vec3(.56,.54,.50),st);
 c*=mix(1.,.80,exp(-pow((s-27.4)/.22,2.)));
 float fl=mix(.45,1.,smoothstep(-.5,7.,wp.z+n.z*3.)); float A=ao*ao*fl; float nv=max(dot(n,V),0.); vec3 E=irr(n);
 c=c*E*A*.92+E*A*pow(1.-nv,3.)*.055*vec3(1.,.80,.82)+env(reflect(-V,n),4.5)*.012*A;
 o=vec4(fin(c,wp),1.);}`],
    rem: [`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN; uniform float uLift; out vec3 wp,wn,lp; vec3 R(vec3 v){return vec3(v.x*uRem.w-v.y*uRem.z,v.x*uRem.z+v.y*uRem.w,v.z);} void main(){lp=aP;wn=R(aN);wp=R(aP)+vec3(uRem.xy,uRz);gl_Position=proj(wp);}`,
      `in vec3 wp,wn,lp; uniform sampler2D uT; void main(){vec3 n=normalize(wn),V=normalize(CP-wp);vec2 u=vec2(lp.x/5.+.5,.5-lp.y/17.6);vec4 t=texture(uT,u);float top=smoothstep(.75,.95,normalize(wn).z);
 vec2 e=vec2(1./200.,1./704.);vec2 g=vec2(texture(uT,u+vec2(e.x,0.)).a-texture(uT,u-vec2(e.x,0.)).a,texture(uT,u-vec2(0.,e.y)).a-texture(uT,u+vec2(0.,e.y)).a)*top*1.5; g=vec2(g.x*uRem.w-g.y*uRem.z,g.x*uRem.z+g.y*uRem.w); n=normalize(n-vec3(g,0.));
 vec3 c=mix(vec3(.011,.011,.012),pow(t.rgb,vec3(2.2)),top); float A=mix(.35,1.,smoothstep(-.2,1.5,lp.z)); vec3 sh=wp.z<3.?shade(wp+vec3(0,0,.02)):vec3(1.); float s=0.; 
 for(int i=2;i<6;i++){vec3 B=uCb[i].xyz-uCa[i].xyz;float k=clamp(dot(wp-uCa[i].xyz,B)/dot(B,B),0.,1.);vec3 d=uCa[i].xyz+B*k-wp;float l=max(length(d),.3);s=max(s,min(max(d.z,0.)/l*pow(uCa[i].w/l,2.),.85));}
 A*=1.-s; vec3 r=reflect(-V,n);float f=.045+.6*pow(1.-max(dot(n,V),0.),5.);
 c=c*irr(n)*A+env(r,2.2)*f*A*.95; o=vec4(fin(c,wp),1.);}`],
    futon: [`layout(location=0)in vec3 aP;layout(location=1)in vec2 aU;layout(location=2)in vec3 aC; out vec2 uv; out vec3 cl,wp; void main(){uv=aU;cl=aC;wp=aP;gl_Position=proj(aP);}`,
      `in vec2 uv; in vec3 cl,wp; uniform sampler2D uT; void main(){vec4 c=texture(uT,uv);if(c.a<.02)discard;o=vec4(fin(c.rgb*c.rgb*.6*cl,wp),c.a);}`]
  };
  const P = {}; for (const k in PR) {
    const p = gl.createProgram(); [[gl.VERTEX_SHADER, COM + PR[k][0]], [gl.FRAGMENT_SHADER, COM + FR + PR[k][1]]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(k + gl.getShaderInfoLog(h)); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } P[k] = {p, u};
  }
  const B = k => { const [o, n, t] = meta.b[k]; return new ({i2: Int16Array, u2: Uint16Array, i1: Int8Array, u1: Uint8Array})[t](bin, o, n); };
  const buf = (d, t = gl.ARRAY_BUFFER, m = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, m); return b; };
  function vao(list, idx) { const v = gl.createVertexArray(); gl.bindVertexArray(v); const bs = list.map(([d, n, t, m], i) => { const b = buf(d, gl.ARRAY_BUFFER, m); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, false, 0, 0); return b; }); buf(idx, gl.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null); return {v, n: idx.length, bs}; }
  const skin = k => vao([[B(k + 'p'), 3, gl.SHORT], [B(k + 'n'), 4, gl.BYTE], [B(k + 'w'), 4, gl.UNSIGNED_BYTE], [B(k + 'u'), 2, k === 'foot' ? gl.UNSIGNED_SHORT : gl.SHORT]], B(k + 't'));
  const mFoot = skin('foot'), mPants = skin('pants');
  // お尻：ふたつの丸みを、なめらかにつないだ形（負けたときだけ出る）
  const mButt = (() => {
    const NU = 72, NV = 44, P = [], ix = [], f = (x, y, z) => { const e = c => Math.hypot((x - c)/9.2, y/11.5, z/12) - 1, a = e(-6.9), b = e(6.9), k = .34, h = Math.max(k - Math.abs(a - b), 0)/k; return Math.min(a, b) - h*h*k*.25; };
    const at = (i, j) => { const u = i/NU*6.28318, v = (j/(NV - 1) - .5)*3.1, d = [Math.cos(v)*Math.cos(u), Math.cos(v)*Math.sin(u), Math.sin(v)]; let lo = 0, hi = 26; for (let q = 0; q < 22; q++) { const m = (lo + hi)/2; f(d[0]*m, d[1]*m, d[2]*m) < 0 ? lo = m : hi = m; } return d.map(c => c*lo); };
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) P.push(at(i, j));
    const p = new Int16Array(P.length*3), n = new Int8Array(P.length*4), w = new Uint8Array(P.length*4), uv = new Int16Array(P.length*2);
    P.forEach((q, k) => { const i = k%NU, j = k/NU | 0, a = P[j*NU + (i + 1)%NU], b = P[j*NU + (i + NU - 1)%NU], c = P[Math.min(j + 1, NV - 1)*NU + i], d = P[Math.max(j - 1, 0)*NU + i], s = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], t = [c[0] - d[0], c[1] - d[1], c[2] - d[2]]; let m = [s[1]*t[2] - s[2]*t[1], s[2]*t[0] - s[0]*t[2], s[0]*t[1] - s[1]*t[0]]; const l = Math.hypot(...m) || 1;
      const ax = Math.abs(q[0]), cr = Math.exp(-ax/4.5), wr = cr*(Math.sin(q[1]*1.25 + ax*.9) + .6*Math.sin(q[1]*2.3 - ax*1.4 + 1))*.34 + .20*Math.sin(q[1]*.8 + q[0]*.45 + Math.sin(q[0]*.7))*Math.max(0, m[2]/l); m = [m[0]/l + wr*.35, m[1]/l + wr, m[2]/l]; const e = Math.hypot(...m);
      p.set(q.map(v => v*200), k*3); n.set([m[0]/e*126, m[1]/e*126, m[2]/e*126, 126*(1 - .62*Math.exp(-((q[0]/1.5)**2)))], k*4); w.set([0, 0, 255, 0], k*4); uv.set([(q[0] + 30)*400, 0], k*2); });
    for (let j = 0; j < NV - 1; j++) for (let i = 0; i < NU; i++) { const a = j*NU + i, b = j*NU + (i + 1)%NU; ix.push(a, b, b + NU, a, b + NU, a + NU); }
    return vao([[p, 3, gl.SHORT], [n, 4, gl.BYTE], [w, 4, gl.UNSIGNED_BYTE], [uv, 2, gl.SHORT]], new Uint16Array(ix));
  })();
  // リモコンの形：角の丸い板
  const mRem = (() => {
    const p = [], n = [], ix = [], N = 48, lay = [[.35, 0, -1], [.05, .25, -.4], [0, .7, 0], [0, 1.55, .1], [.10, 1.95, .5], [.35, 2.12, .9], [.8, 2.16, 1], [2.3, 2.16, 1]];
    for (const [ins, z, nz] of lay) for (let i = 0; i < N; i++) { const a = i/N*6.28318, c = Math.cos(a), s = Math.sin(a), r = Math.max(1 - ins, .12), hx = 2.5 - Math.max(ins, 1) , hy = 8.8 - Math.max(ins, 1); p.push(Math.sign(c)*hx + c*r, Math.sign(s)*hy + s*r, z); const k = Math.sqrt(Math.max(1 - nz*nz, 0)); n.push(c*k, s*k, nz); }
    for (let j = 0; j < lay.length - 1; j++) for (let i = 0; i < N; i++) { const a = j*N + i, b = j*N + (i + 1)%N; ix.push(a, b, b + N, a, b + N, a + N); }
    const c = p.length/3, L = (lay.length - 1)*N; p.push(0, 0, 2.16); n.push(0, 0, 1); for (let i = 0; i < N; i++) ix.push(L + i, L + (i + 1)%N, c);
    return vao([[new Float32Array(p), 3, gl.FLOAT], [new Float32Array(n), 3, gl.FLOAT]], new Uint16Array(ix));
  })();
  // 布団
  const [fh, fw] = meta.fg, fN = fh*fw, f0 = Float32Array.from(B('fp'), v => v/200), fp = f0.slice(), fz = new Float32Array(fN), fc = new Float32Array(fN*3).fill(1), n0 = new Float32Array(fN*3), nn = new Float32Array(fN*3), fu = new Float32Array(fN*2), fi = [];
  for (let i = 0; i < fN; i++) { const d = [f0[i*3] - CP[0], f0[i*3 + 1] - CP[1], f0[i*3 + 2] - CP[2]], w = d[1]*F[1] + d[2]*F[2]; fu[i*2] = d[0]/(w*TH*ASP)*.5 + .5; fu[i*2 + 1] = (.5 - (d[1]*U[1] + d[2]*U[2])/(w*TH)*.5 - meta.fy)/meta.fh; }
  for (let j = 0; j < fh - 1; j++) for (let i = 0; i < fw - 1; i++) { const a = j*fw + i; fi.push(a, a + 1, a + fw + 1, a, a + fw + 1, a + fw); }
  const mFu = vao([[fp, 3, gl.FLOAT, gl.DYNAMIC_DRAW], [fu, 2, gl.FLOAT], [fc, 3, gl.FLOAT, gl.DYNAMIC_DRAW]], new Uint16Array(fi));
  function normals(p, o) { for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) {
    const a = (j*fw + Math.max(i - 1, 0))*3, b = (j*fw + Math.min(i + 1, fw - 1))*3, c = (Math.max(j - 1, 0)*fw + i)*3, d = (Math.min(j + 1, fh - 3)*fw + i)*3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[d] - p[c], vy = p[d + 1] - p[c + 1], vz = p[d + 2] - p[c + 2];
    let x = uy*vz - uz*vy, y = uz*vx - ux*vz, z = ux*vy - uy*vx; const l = Math.hypot(x, y, z)*(z < 0 ? -1 : 1) || 1, k = (j*fw + i)*3; o[k] = x/l; o[k + 1] = y/l; o[k + 2] = z/l; } }
  const SH = meta.sh, ir = (x, y, z, c) => Math.max(SH[0][c]*.282 + SH[1][c]*.4886*y + SH[2][c]*.4886*z + SH[3][c]*.4886*x + SH[4][c]*1.0925*x*y + SH[5][c]*1.0925*y*z + SH[6][c]*.3154*(3*z*z - 1) + SH[7][c]*1.0925*x*z + SH[8][c]*.5463*(x*x - y*y), .004);
  normals(f0, n0); const i0 = new Float32Array(fN*3); for (let i = 0; i < fN*3; i += 3) for (let c = 0; c < 3; c++) i0[i + c] = ir(n0[i], n0[i + 1], n0[i + 2], c);
  // 足とお尻の形に布団をふくらませる。明るさは、面の向きが変わったぶんだけ変える
  function cloth(caps, dt, slide) {
    const S = []; caps.slice(0, 5).forEach(([a, b, r], q) => { const n = q ? 7 : 3; for (let i = 0; i <= n; i++) { const t = i/n, y = a[1] + (b[1] - a[1])*t; if (y < 9 && y > -60) S.push([a[0] + (b[0] - a[0])*t, y, Math.min(a[2] + (b[2] - a[2])*t + r, 27)*Math.min(1, Math.max(0, (9 - y)/7)), r]); } });
    const k = Math.min(1, dt*13);
    for (let i = 0; i < fN; i++) { const x = f0[i*3], y = f0[i*3 + 1]; let h = 0; if (Math.abs(x) < 46) for (const s of S) { const dx = x - s[0], dy = y - s[1], d = Math.max(Math.sqrt(dx*dx + dy*dy) - s[3]*.75, 0), w = 3.4 + s[2]*.30; if (d < w*3) { const v = s[2]*Math.exp(-d*d/(2*w*w)); if (v > h) h = v; } }
      const z0 = f0[i*3 + 2], t = h + (z0 < 3 ? z0*.95 : 2.2), m = Math.max(.5*(t + z0 + Math.sqrt((t - z0)*(t - z0) + 1.5)) - .61, z0) - z0; fz[i] += ((h > .3 ? m : 0) - fz[i])*k; fp[i*3 + 2] = z0 + fz[i]; fp[i*3 + 1] = y - fz[i]*.22 - slide; }
    normals(fp, nn); for (let i = 0; i < fN*3; i += 3) { const q = Math.min(1, fz[i/3]*.8 + slide); for (let c = 0; c < 3; c++) { const v = ir(nn[i], nn[i + 1], nn[i + 2], c)/i0[i + c]; fc[i + c] = 1 + (Math.min(Math.max(v, .45), 1.55) - 1)*q; } }
    gl.bindBuffer(gl.ARRAY_BUFFER, mFu.bs[0]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, fp); gl.bindBuffer(gl.ARRAY_BUFFER, mFu.bs[2]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, fc);
  }
  const an = gl.getExtension('EXT_texture_filter_anisotropic');
  function tex(img, rep) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (an) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }
  const T = {floor: tex(im.floor), futon: tex(im.futon), foot: tex(im.foot), rem: tex(im.remote), env: tex(im.env, true)}, sh = new Float32Array(SH.flat());
  let W = 1, H = 1, asp = .5;
  function use(k, st, t) {
    const {p, u} = P[k]; gl.useProgram(p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.env); if (u.uEnv) gl.uniform1i(u.uEnv, 0); if (t) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u.uT, 1); }
    const f = (n, v) => u[n] && gl.uniform1f(u[n], v); if (u.uAsp) gl.uniform2f(u.uAsp, asp, ASP); if (u.uRes) gl.uniform2f(u.uRes, W, H); f('uTime', st.time%100); f('uCold', st.cold); f('uTV', st.tv); f('uRz', st.rz);
    if (u['uSH[0]']) gl.uniform3fv(u['uSH[0]'], sh); if (u['uCa[0]']) { gl.uniform4fv(u['uCa[0]'], st.ca); gl.uniform4fv(u['uCb[0]'], st.cb); } if (u['uB[0]']) gl.uniformMatrix4fv(u['uB[0]'], false, st.m); if (u.uRem) gl.uniform4f(u.uRem, st.rx, st.ry, Math.sin(st.ra), Math.cos(st.ra));
  }
  const dr = m => { gl.bindVertexArray(m.v); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); };
  return {
    cloth,
    resize(w, h, d) { W = Math.round(w*d); H = Math.round(h*d); cv.width = W; cv.height = H; asp = w/h; },
    floorAt(nx, ny) { const x = nx*TH*asp, y = ny*TH, d = [x, F[1] + U[1]*y, F[2] + U[2]*y], t = -CP[2]/d[2]; return [CP[0] + d[0]*t, CP[1] + d[1]*t]; },
    toScreen(p) { const d = [p[0] - CP[0], p[1] - CP[1], p[2] - CP[2]], w = d[1]*F[1] + d[2]*F[2]; return [d[0]/(w*TH*asp), (d[1]*U[1] + d[2]*U[2])/(w*TH)]; },
    draw(st) {
      gl.viewport(0, 0, W, H); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
      gl.depthMask(false); use('floor', st, T.floor); gl.bindVertexArray(mFu.v); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true);
      use('rem', st, T.rem); dr(mRem); use('foot', st, T.foot); dr(mFoot); use('pants', st); dr(mPants); if (st.butt) { gl.clear(gl.DEPTH_BUFFER_BIT); const m = new Float32Array(80); m.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, st.butt[0], st.butt[1], 12, 1]); gl.uniformMatrix4fv(P.pants.u['uB[0]'], false, m); dr(mButt); }
      gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); use('futon', st, T.futon); dr(mFu);
    }
  };
};
