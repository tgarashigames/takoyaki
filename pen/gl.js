/* 描画。焼いた写真（箱と伝票、靴、ペン）の上に、書いた跡（インク、みぞ、やぶれ）をのせる。長さは cm */
window.PenGL = (cv, tex) => {
  const gl = cv.getContext('webgl2', {alpha: false, antialias: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const TW = 1200, TH = 2300, PPC = 100; // 跡のテクスチャ。1cm = 100
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, '#version 300 es\nprecision highp float;\n' + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
  const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = gl.getUniformLocation(p, a.name); } return {p, u}; };
  const NOISE = `float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;
  /* 1本ずつの線（カプセル形）。R=インク G=みぞ B=紙のけばだち A=穴 */
  const pS = prog(`layout(location=0) in vec2 q;layout(location=1) in vec4 s;layout(location=2) in vec4 k;out vec2 w;flat out vec4 S,K;
void main(){vec2 d=s.zw-s.xy;float l=length(d);d=l>1e-5?d/l:vec2(1,0);float r=k.w+.055;vec2 p=mix(s.xy-d*r,s.zw+d*r,q.x)+vec2(-d.y,d.x)*(q.y*2.-1.)*r;w=p;S=s;K=k;gl_Position=vec4((p.x+6.)/12.*2.-1.,p.y/${(TH/PPC).toFixed(1)}*2.-1.,0,1);}`,
  `in vec2 w;flat in vec4 S,K;out vec4 o;${NOISE}
void main(){vec2 d=S.zw-S.xy;float L=max(dot(d,d),1e-9),t=clamp(dot(w-S.xy,d)/L,0.,1.),e=length(w-S.xy-d*t);
 if(K.z>.5){float g=vn(w*9.)*.5+vn(w*23.)*.3;if(K.z>1.5){float r=K.w*(.72+.5*g);o=vec4(0,0,0,1.-smoothstep(r*.55,r,e));}else{float r=K.w*(.8+.35*g);o=vec4(1.-smoothstep(r-.02,r+.012,e),0,0,0);}return;}
 if(K.z>.0){o=vec4(0,0,(1.-smoothstep(.02,K.w+.05,e))*K.z*2.2,0);return;} // 紙のけばだち
 float r=K.w,a=1.-smoothstep(r-.014,r+.014,e),g=vn(w*vec2(24.,27.))*.7+vn(w*61.)*.3;
 float rail=smoothstep(.0,.026,e)*.75+.25;            // かすれると、まん中が白く抜ける
 float ink=a*clamp(mix(K.x*rail*1.5-(1.-K.x)*g*1.1,1.,smoothstep(.6,.95,K.x)),0.,1.);
 float n=1.-smoothstep(0.,.088,e);o=vec4(ink,n*K.y,0,0);}`);
  const pM = prog(`layout(location=0) in vec2 q;out vec2 v;void main(){v=q;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0,1);}`,
  `in vec2 v;out vec4 o;uniform sampler2D plate,feet,pen,tr,old;uniform vec2 size;uniform float edge,t,lift,away,bead,dpr;uniform vec4 fm;uniform vec3 tip,ring;uniform sampler2D seal;uniform vec2 sl;${NOISE}
const vec2 L=normalize(vec2(-.62,-.60));
vec3 ground(vec2 p){vec3 c=texture(plate,vec2(p.x/12.+.5,(p.y+7.)/30.)).rgb;float m=1.-smoothstep(-.02,.22,p.y);if(m>0.){float y=clamp((p.y+7.)/7.48,.002,.996);vec3 a=texture(feet,vec2(p.x/12.+.5,(fm.x+y)/5.)).rgb,b=texture(feet,vec2(p.x/12.+.5,(fm.y+y)/5.)).rgb;c=mix(c,mix(a,b,fm.z),m);}return c;}
vec3 mark(vec3 c,vec2 p,sampler2D T){if(p.y<.02||abs(p.x)>5.99||p.y>22.9)return c;vec2 u=vec2(p.x/12.+.5,p.y/${(TH/PPC).toFixed(1)}),e=vec2(1.6/${TW}.,1.6/${TH}.);vec4 k=texture(T,u);
 float gx=texture(T,u+vec2(e.x,0)).g-texture(T,u-vec2(e.x,0)).g,gy=texture(T,u+vec2(0,e.y)).g-texture(T,u-vec2(0,e.y)).g;float s=dot(vec2(gx,gy),L); // みぞの縁：光の側が陰、向こう側が明るい
 bool slip=abs(p.x+.0087*(p.y-8.3))<5.2&&p.y>.6&&p.y<16.;float am=slip?1.:.55;
 c*=1.-am*(clamp(-s,0.,1.)*.10-0.);c*=1.-am*.62*clamp(s,0.,1.);c+=am*vec3(.13,.125,.11)*clamp(-s,0.,1.);c*=1.-am*.26*k.g;
 float f=.90+.10*vn(p*vec2(70.,64.));c=mix(c,vec3(.035,.036,.045)+c*.05,clamp(k.r*f*1.03,0.,.97));
 if(slip&&k.b>.02){float q=vn(p*vec2(34.,30.)),q2=vn(p*vec2(75.,80.)+7.),w=k.b*smoothstep(.35,.75,q*.6+q2*.4+k.b*.25);c=mix(c,mix(vec3(.70,.68,.63),vec3(.93,.92,.88),q2),w*.72);c*=1.-k.b*.16*q;} // けばだち：毛羽がインクをかくす
 if(slip&&k.a>.02){float n=(vn(p*7.)-.5)*.30+(vn(p*19.)-.5)*.16,h=smoothstep(.46,.52,k.a+n),e2=.05;vec2 q=u+L*vec2(e2/12.,e2/${(TH/PPC).toFixed(1)});float hs=smoothstep(.40,.60,texture(T,q).a+n);
  vec3 cb=vec3(.55,.40,.26)*(.82+.25*vn(p*vec2(9.,34.)));cb*=mix(.42,1.,hs);float lip=smoothstep(.22,.46,k.a+n)*(1.-h);c=mix(c*(1.-.10*lip)+lip*.10,cb,h);}
 return c;}
void main(){float W=12.,H=12.*size.y/size.x;vec2 p=vec2((v.x-.5)*W,v.y*H-edge);vec3 c=mark(ground(p),p,tr);
 if(sl.y>0.){vec2 q=(p-vec2(.1,6.95))*mat2(.995,.10,-.10,.995)/(3.3*sl.x)+.5;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){float a=texture(seal,q).a*(.72+.28*smoothstep(.25,.6,vn(p*vec2(13.,15.))*.6+vn(p*41.)*.4))*sl.y;c=mix(c,c*vec3(.86,.13,.09)+vec3(.02,0,0),a);}} // はんこ（あきらめたとき）
 if(away>=0.){ // 書き損じた1枚が、すべっていく
  float a=away*.55;vec2 q=p-vec2(away*away*15.,-away*away*3.-away*.4),z=vec2(0,8.3);q-=z;q=vec2(cos(a)*q.x+sin(a)*q.y,-sin(a)*q.x+cos(a)*q.y)+z;float r=.0087;vec2 s=vec2(abs(q.x+r*(q.y-8.3))-5.17,abs(q.y-r*q.x-8.3)-7.68);float d=max(s.x,s.y);
  vec2 q2=q-vec2(.35,.45)*min(away*4.,1.);vec2 s2=vec2(abs(q2.x+r*(q2.y-8.3))-5.17,abs(q2.y-r*q2.x-8.3)-7.68);c*=1.-.38*(1.-smoothstep(-.5,.5,max(s2.x,s2.y)))*min(away*8.,1.);
  if(d<0.){vec3 k=mark(texture(plate,vec2(q.x/12.+.5,(q.y+7.)/30.)).rgb,q,old);c=mix(k,c,smoothstep(-.02,0.,d));}}
 if(ring.z>0.){float d=abs(length(p-ring.xy)-(.45+.25*sin(t*5.)));c=mix(c,vec3(.91,.30,.10),(1.-smoothstep(.03,.06,d))*ring.z);}
 // ペンの影
 float z0=lift*.75;vec2 s0=p-tip.xy-vec2(1.,.97)*z0,D=normalize(vec2(1.09,1.30));float s=dot(s0,D),w=abs(s0.x*D.y-s0.y*D.x),hz=max(s,0.)*.45+z0,r=mix(.03,.35,smoothstep(.1,2.0,s)),so=.03+.05*hz;
 float sd=(1.-smoothstep(r-so,r+so,w))*smoothstep(-.05-so,.05+so,s)*(1.-.45*smoothstep(0.,11.,s))*.55;if(p.y>0.)c*=1.-sd*vec3(.94,.97,1.);
 if(bead>.05){float d=length(p-tip.xy-vec2(.02,.03));c=mix(c,vec3(.02,.02,.03),(1.-smoothstep(.02+bead*.09,.045+bead*.10,d)));}
 vec2 g=p-tip.xy-vec2(-.10,-.34)*lift;float ca=cos(tip.z),sa=sin(tip.z);g=vec2(ca*g.x+sa*g.y,-sa*g.x+ca*g.y);vec2 pu=(g*107.5/.76+vec2(90.,45.))/vec2(900.,1500.);
 if(pu.x>0.&&pu.y>0.&&pu.x<1.&&pu.y<1.){vec4 k=texture(pen,pu);c=mix(c,k.rgb/max(k.a,.004),k.a);}
 float vg=length((v-vec2(.5,.46))*vec2(.85,.75));c*=1.-.42*smoothstep(.34,.86,vg);c+=(h2(gl_FragCoord.xy+fract(t)*61.)-.5)*.018;o=vec4(c,1);}`);
  const mk = (img, pre) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!pre); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
  const T = {plate: mk(tex.plate), feet: mk(tex.feet), pen: mk(tex.pen, true), seal: mk(tex.seal, true)};
  const target = () => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, TW, TH); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return {t, f}; };
  let cur = target(), old = target();
  const MAX = 4096, data = new Float32Array(MAX*8), vao = gl.createVertexArray(); gl.bindVertexArray(vao); const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW); for (let i = 1; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, (i - 1)*16); gl.vertexAttribDivisor(i, 1); }
  let n = 0;
  function flush() { if (!n) return; gl.bindFramebuffer(gl.FRAMEBUFFER, cur.f); gl.viewport(0, 0, TW, TH); gl.useProgram(pS.p); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n*8); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.disable(gl.BLEND); n = 0; }
  const add = (...a) => { if (n >= MAX) flush(); data.set(a, n*8); n++; };
  return {
    line(x0, y0, x1, y1, ink, dent, r = .045, fuzz = 0) { add(x0, y0, x1, y1, ink, dent, 0, r); if (fuzz > .05) add(x0, y0, x1, y1, 0, 0, .45*fuzz, .16); },
    blot(x, y, r) { add(x, y, x + .01, y, 1, 0, 1, r); add(x + r*.5, y + r*.55, x + r*.7, y + r*.8, 1, 0, 1, r*.55); },
    hole(x, y, r) { add(x - r*.35, y, x + r*.4, y + r*.2, 0, 0, 2, r); },
    clear() { n = 0; gl.bindFramebuffer(gl.FRAMEBUFFER, cur.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); },
    turn() { flush(); [cur, old] = [old, cur]; this.clear(); },
    resize(w, h, d) { const a = Math.round(w*d), b = Math.round(h*d); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; } this.edge = Math.min(6.6, Math.max(3.1, 12*h/w - 16.5)); this.k = 12/w; },
    draw(o) { flush(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(pM.p); const u = pM.u; [['plate', T.plate], ['feet', T.feet], ['pen', T.pen], ['tr', cur.t], ['old', old.t], ['seal', T.seal]].forEach(([k, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u[k], i); });
      gl.uniform2f(u.size, cv.width, cv.height); gl.uniform1f(u.edge, this.edge + (o.up || 0)); gl.uniform1f(u.t, o.t%100); gl.uniform1f(u.lift, o.lift); gl.uniform1f(u.away, o.away); gl.uniform1f(u.bead, o.bead); gl.uniform2f(u.sl, o.seal[0], o.seal[1]); gl.uniform4f(u.fm, o.fa, o.fb, o.fk, 0); gl.uniform3f(u.tip, o.x, o.y, o.rot); gl.uniform3f(u.ring, ...(o.ring || [0, 0, 0])); gl.bindVertexArray(vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  };
};
