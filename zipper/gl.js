/* 描画。長さは cm。x=右、y=上（ファスナーの進む向き）、z=手前。
   形は「ファスナーの端の線」(uE) を JS から受け取り、歯もテープも表地もそれに沿わせる。裏地は sim.js の布をなめらかにつないで描く */
window.ZipGL = (cv, D, im) => {
  const gl = cv.getContext('webgl2', {antialias: true, alpha: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const NP = D.NP, NQ = D.NQ, ME = 256, PT = .32, LT = D.light, f3 = a => `vec3(${a.map(v => v.toFixed(5)).join(',')})`;
  const COM = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;
#define PT ${PT}
uniform mat4 uVP,uLP; uniform vec3 uEye; uniform vec4 uEs,uFr; uniform float uTop,uTime; uniform vec2 uRes;
uniform sampler2D uE,uC,uEnv,uShell,uWeave,uKnit,uSh,uDp;
const vec3 L=${f3(LT.key)}, KC=${f3(LT.kc)};
float h1(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);} float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f)*2.-1.;}
float h2(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y)*2.-1.;}
vec4 E(int side,float s){float t=clamp((s-uEs.x)/uEs.y,0.,${ME - 1}.);int i=int(t);return mix(texelFetch(uE,ivec2(i,side),0),texelFetch(uE,ivec2(min(i+1,${ME - 1}),side),0),fract(t));}
`;
  const VEND = `gl_Position=uVP*vec4(P,1.);`;
  // ---- 表地とテープ
  const VPAN = COM + `layout(location=0) in vec2 a; flat out int sd; out vec3 P; out vec3 N; out vec3 T; out vec2 m;
float prof(float w){float z=-.02; z+=smoothstep(.985,1.075,w)*.20; float q=max(w-1.03,0.); z+=.42*(1.-exp(-q*.85))-.012*q*q; z+=.05*exp(-pow((w-.98-.55)/.22,2.))*step(1.,w); return z;}
vec3 pos(int side,float s,float w){vec4 e=E(side,s);float kk=smoothstep(.25,1.05,w)*(1.-step(uTop+.02,s));if(kk>0.){vec4 a=E(side,s-1.1),b=E(side,s-.5),c=E(side,s+.5),d=E(side,s+1.1);e.xz=mix(e.xz,(a.xz+b.xz*2.+e.xz*2.+c.xz*2.+d.xz)/8.,kk);}float g=side==0?-1.:1.;vec2 n=g*vec2(cos(e.z),-sin(e.z));float k=smoothstep(.15,1.5,w);vec2 d=normalize(mix(n,vec2(g,0.),k));
 float col=smoothstep(uTop-.02,uTop+.12,s); return vec3(e.xy+d*w,mix(e.w+prof(w),e.w*.5+.30*smoothstep(-.02,.16,w)-.02+.10*(1.-exp(-w*.6))-.010*w*w,col));}
void main(){sd=gl_InstanceID;float s=uEs.z+a.y*uEs.w,w=a.x;m=vec2(w,s);P=pos(sd,s,w);vec3 u=pos(sd,s+.04,w)-pos(sd,s-.04,w),v=pos(sd,s,w+.012)-pos(sd,s,max(w-.012,0.));N=normalize(cross(v,u))*(sd==0?-1.:1.);T=normalize(u);${VEND}}`;
  const VTTH = COM + `layout(location=0) in vec4 a; layout(location=1) in vec3 b; out vec3 P; out vec3 N; out float ao; out vec3 q;
void main(){int sd=gl_InstanceID&1;float s=(floor(uEs.z/PT)+float(gl_InstanceID>>1))*PT+(sd==0?PT*.5:0.);vec3 p=a.xyz/8000.;ao=a.w/8000.;q=vec3(p.xy,s);float g=sd==0?-1.:1.;vec4 e=E(sd,s);
 if(s>uTop-.05)p*=0.; p.x*=g; vec3 n=b; n.x*=g; float c=cos(e.z),t=sin(e.z); mat2 R=mat2(c,-t,t,c); P=vec3(e.xy+R*p.xy,p.z+e.w); N=normalize(vec3(R*n.xy,n.z));${VEND}}`;
  const VMET = COM + `layout(location=0) in vec4 a; layout(location=1) in vec3 b; uniform mat3 uM; uniform vec3 uO; out vec3 P; out vec3 N; out float ao; out vec3 q;
void main(){q=a.xyz/8000.;ao=a.w/8000.;P=uM*q+uO;N=normalize(uM*b);${VEND}}`;
  const VKNT = COM + `layout(location=0) in vec2 a; out vec3 P; out vec3 N; float z(vec2 p){return -1.12-.018*p.x*p.x+.05*sin(p.y*.7+p.x*.5)+.035*sin(p.y*1.7-p.x*1.1);}
void main(){vec2 p=vec2(a.x*6.,uFr.y+a.y*13.);P=vec3(p,z(p));N=normalize(vec3(z(p-vec2(.05,0))-z(p+vec2(.05,0)),z(p-vec2(0,.05))-z(p+vec2(0,.05)),.1));${VEND}}`;
  // 布：B スプラインで、計算の点の間をなめらかにする
  const VCLO = COM + `layout(location=0) in vec2 a; out vec3 P; out vec3 N; out vec4 m; uniform vec4 uTf;
void main(){vec2 g=a*vec2(${NQ - 1}.,${NP - 1}.);vec2 i=min(floor(g),vec2(${NQ - 2}.,${NP - 2}.)),f=g-i;vec4 X=vec4(1.-f.x,3.*f.x*f.x*f.x-6.*f.x*f.x+4.,0.,f.x*f.x*f.x)/6.;X.x=pow(1.-f.x,3.)/6.;X.z=1.-X.x-X.y-X.w;vec4 Y;Y.x=pow(1.-f.y,3.)/6.;Y.y=(3.*f.y*f.y*f.y-6.*f.y*f.y+4.)/6.;Y.w=f.y*f.y*f.y/6.;Y.z=1.-Y.x-Y.y-Y.w;
 vec4 dX=vec4(-.5*(1.-f.x)*(1.-f.x),1.5*f.x*f.x-2.*f.x,0.,.5*f.x*f.x);dX.z=-dX.x-dX.y-dX.w;vec4 dY=vec4(-.5*(1.-f.y)*(1.-f.y),1.5*f.y*f.y-2.*f.y,0.,.5*f.y*f.y);dY.z=-dY.x-dY.y-dY.w;
 vec4 p=vec4(0),u=vec4(0),v=vec4(0);for(int j=0;j<4;j++)for(int k=0;k<4;k++){vec4 c=texelFetch(uC,clamp(ivec2(i)+ivec2(k-1,j-1),ivec2(0),ivec2(${NQ - 1},${NP - 1})),0);p+=c*X[k]*Y[j];u+=c*dX[k]*Y[j];v+=c*X[k]*dY[j];}
 P=p.xyz;vec3 n=cross(u.xyz,v.xyz);n/=max(length(n),1e-6);if(uTf.w>.5){float g=uTf.y,am=uTf.z;p.xyz*=vec3(.52,.56,.85);p.z+=.17*smoothstep(0.,.08,a.x)*smoothstep(.75,.5,a.x);vec4 e=E(g<0.?0:1,uTf.x+p.y);P=vec3(e.x-g*(p.x*am-.55*(1.-am)),e.y,mix(-.5,p.z,am)+e.w*am);if(g>0.)n.x=-n.x;}N=n;m=vec4(a,p.w,length(u.xyz));${VEND}}`;
  const VLIN = COM + `layout(location=0) in vec2 a; flat out int sd; out vec3 P,N,T; out vec2 m;
vec3 pos(int side,float s,float v){vec4 e=E(side,s);float g=side==0?-1.:1.,W=1.02+.12*n1(s*.55+float(side)*7.)+.05*n1(s*2.1+float(side)*3.),i=min(v*W,max(abs(e.x)-.05,0.)+.14);
 float z=-.12-.62*smoothstep(0.,1.,v)+.09*n1(s*.8+float(side)*4.)*sin(v*3.1)+.05*n1(s*2.3+v*2.)*v; return vec3(e.x+g*(.14-i),e.y,z+e.w*.6*(1.-v));}
void main(){sd=gl_InstanceID;float s=uEs.z+a.y*uEs.w;m=vec2(a.x*1.02,s);P=pos(sd,s,a.x);vec3 u=pos(sd,s+.06,a.x)-pos(sd,s-.06,a.x),v=pos(sd,s,min(a.x+.03,1.))-pos(sd,s,max(a.x-.03,0.));N=normalize(cross(v,u))*(sd==0?1.:-1.);T=normalize(u);if(s>uTop+.3)P.z=-3.;${VEND}}`;
  const VTAG = COM + `layout(location=0) in vec2 a; uniform vec2 uTg; out vec3 P,N; out vec3 m; vec3 pos(vec2 a){float g=uTg.y;vec4 e=E(g<0.?0:1,uTg.x);float x=e.x-g*(.70+a.x*1.42),y=e.y+(a.y-.5)*1.89-a.x*.10;return vec3(x,y,-.66+.10*sin(a.x*2.6)-.12*a.x*a.x+.03*sin(a.y*5.+a.x*3.));}
void main(){m=vec3(uTg.y>0.?1.-a.x:a.x,a.y,a.x);P=pos(a);N=normalize(cross(pos(a+vec2(.02,0))-pos(a-vec2(.02,0)),pos(a+vec2(0,.02))-pos(a-vec2(0,.02))));if(N.z<0.)N=-N;${VEND}}`;
  const DEP = `void main(){}`;
  // ---- 光
  const LIT = `
vec3 env(vec3 d,float l){vec2 u=vec2(.5+atan(-d.x,d.z)/6.2831853,acos(clamp(d.y,-1.,1.))/3.1415927);vec3 c=textureLod(uEnv,u,l).rgb;return c*c*26.;}
vec3 amb(vec3 n){vec3 c[9]=vec3[9](${Array.from({length: 9}, (_, i) => f3(LT.sh.slice(i*3, i*3 + 3))).join(',')});
 return max(c[0]*.282095+(c[1]*n.y+c[2]*n.z+c[3]*n.x)*.488603+(c[4]*n.x*n.y+c[5]*n.y*n.z+c[7]*n.x*n.z)*1.092548+c[6]*.315392*(3.*n.z*n.z-1.)+c[8]*.546274*(n.x*n.x-n.y*n.y),0.);}
float ign(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
float zAt(vec2 p){vec2 u=(p-uFr.xy)/uFr.zw*.5+.5;return 2.-texture(uDp,u).r*5.;}
// まわりの出っぱりにふさがれて届かない光
float occ(vec3 P,vec3 N){float a=ign()*6.28318,o=0.;for(int i=0;i<10;i++){float r=.95*sqrt((float(i)+.6)/10.),t=a+float(i)*2.399963;r=r*r*1.02+.03;vec2 d=vec2(cos(t),sin(t))*r;float h=zAt(P.xy+d)-P.z-dot(-N.xy/max(N.z,.3),d)*.8;o+=clamp((h-.025)/sqrt(h*h+r*r),0.,1.)*(1.-r*.6);}return clamp(1.-o/10.*1.55,0.,1.);}
float shad(vec3 P,vec3 N){vec4 q=uLP*vec4(P+N*.03,1.);vec3 s=q.xyz*.5+.5;s.z-=.0012;if(any(lessThan(s.xy,vec2(0.)))||any(greaterThan(s.xy,vec2(1.))))return 1.;float a=ign()*6.28318,b=0.,n=0.;
 for(int i=0;i<6;i++){float r=sqrt((float(i)+.5)/6.)*.016,t=a+float(i)*2.4;float z=texture(uSh,s.xy+vec2(cos(t),sin(t)*.6)*r).r;if(z<s.z){b+=s.z-z;n++;}}if(n<.5)return 1.;
 float w=clamp(b/n*.62,.0014,.020),l=0.;for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*w,t=a+float(i)*2.399963;l+=step(s.z,texture(uSh,s.xy+vec2(cos(t),sin(t)*.6)*r).r+w*.10);}return l/12.;}
vec3 cloth(vec3 P,vec3 N,vec3 V,vec3 al,float ao,float sh,float spec,float lod,float sheen,float thru){float nl=dot(N,L),nv=max(dot(N,V),.03);
 vec3 c=al*(KC*3.14159*max(nl*.92+.08,0.)*sh/3.14159*3.1+amb(N)*ao); c+=al*KC*thru*max(-nl*.5+.5,0.)*(.35+.65*sh);
 vec3 r=reflect(-V,N);float F=spec*(1.+6.*pow(1.-nv,4.));float so=clamp(ao*1.3-.25,0.,1.);c+=env(r,lod)*F*so*mix(.35,1.,sh); c+=sheen*pow(1.-nv,3.)*(amb(N)+KC*sh)*ao*(al*.6+.12); return c;}
vec3 metal(vec3 P,vec3 N,vec3 V,vec3 f0,float ao,float sh,float lod){float nv=max(dot(N,V),.02);vec3 r=reflect(-V,N),F=f0+(1.-f0)*pow(1.-nv,5.);
 vec3 fx=fwidth(r);lod=max(lod,log2(max(length(fx)*100.,1.)));vec3 e=env(r,lod)*1.55;e=mix(e,vec3(dot(e,vec3(.3,.55,.15)))*vec3(.98,1.,1.03),.62);e*=mix(.62,1.25,smoothstep(.05,1.6,e.g));float k=smoothstep(.12,-.30,r.z);e=mix(e,vec3(.045,.05,.03)*(.5+1.5*sh),k);float so=clamp(pow(ao,1.5)*1.15-.05,0.,1.);
 vec3 c=e*F*so; c+=f0*.10*(KC*max(dot(N,L),0.)*sh*3.+amb(N)*ao); return c;}
vec3 fin(vec3 c){vec2 q=gl_FragCoord.xy/uRes*2.-1.;c*=1.-.20*dot(q*vec2(.75,.8),q*vec2(.75,.8));c*=.235;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float g=h2(gl_FragCoord.xy+fract(uTime*7.)*91.)+h2(gl_FragCoord.xy+17.+fract(uTime*7.)*53.)-1.;return c+g*.013;}
vec3 bump(vec3 N,vec3 T,vec2 s){T=normalize(T-N*dot(N,T));vec3 B=cross(N,T);return normalize(N+B*s.x+T*s.y);}
`;
  // bump の s.x は「N×T の向き」。表地は T=ファスナーの進む向き
  const FPAN = COM + LIT + `flat in int sd; in vec3 P,N,T; in vec2 m; out vec4 o;
vec2 sl(vec4 t,float k){return (t.xy-.5)*k;}
void main(){vec3 V=normalize(uEye-P),n=normalize(N);if(dot(n,V)<0.)n=-n;float g=sd==0?-1.:1.,w=m.x,s=m.y;float ao=occ(P,n),sh=shad(P,n);vec3 c;
 // B=N×T は、右の身ごろでは -x の向き。w の増える向きへの傾きに直す
 if(w<1.012&&s<uTop+.06){ // テープ
  float hb=abs(fract(w/.30)-.5)*2.;vec2 uv=vec2(w,s+(hb-.5)*.16);float th=sin(uv.y*6.2832/.062),tw=sin(w*6.2832/.045);float rd=exp(-pow((w-.44)/.055,2.));
  float dr=-(w-.44)/.055*rd*1.1;vec3 nn=bump(n,T,vec2(-g*(-dr-.12*tw),-.20*th));vec3 al=vec3(.034,.037,.026)*(.85+.25*th*.5+.2*n2(vec2(w,s)*9.));
  ao*=mix(.35,1.,smoothstep(1.02,.86,w)*.5+.5)*mix(.55,1.,smoothstep(.30,.42,w));c=cloth(P,nn,V,al,ao,sh,.022,5.,.35,0.);
 } else if(s<uTop+.06) {
  float x=w-1.05; vec2 u=vec2(clamp(x/9.,.004,.99),(sd==0?s:-s+7.3)/20.);vec4 t=texture(uShell,u*vec2(1.,-1.)),k=texture(uWeave,vec2(w*g,s)/2.6);vec2 a=(t.xy-.5)*2.4;if(sd==1)a.y=-a.y;
  float am=smoothstep(.06,.30,x); a*=mix(.35,.88,am); vec2 kn=(k.xy-.5)*.32;
  // 縫い目：2本のステッチ
  float st=0.,gr=0.;for(int i=0;i<2;i++){float x0=i==0?.30:.62,dx=x-x0+.006*n1(s*2.+float(i)*7.),l=abs(fract(s/.27+float(i)*.4)-.5)*.27,d=length(vec2(dx+ (l-.06)*.05,max(l-.082,0.)));float r=.026;if(d<r){st=1.;a=vec2(-dx/r*.9,0.);kn=vec2(.35*sin((s+dx*1.2)*6.2832/.052))*.5;}gr+=exp(-dx*dx*520.);if(st<.5)a.x+=dx*22.*exp(-dx*dx*700.);a.y+=(1.-st)*.24*n1(s*3.1+float(i)*9.)*exp(-dx*dx*16.)*(.6+.4*n1(s*.9+3.));}
  vec3 nn=bump(n,T,vec2(-g*(-a.x)-kn.x*0.+kn.x,-a.y+kn.y));
  float lum=(.82+.36*k.z)*(1.+.10*n2(vec2(w,s)*.6)+.05*n2(vec2(w,s)*2.3));vec3 al=vec3(.088,.092,.050)*lum;if(st>.5)al=vec3(.125,.128,.072);
  ao*=t.z*t.z*mix(1.,.62,gr*(1.-st));ao*=mix(.75,1.,smoothstep(.0,.07,x));c=cloth(P,nn,V,al,ao,sh*mix(.55,1.,smoothstep(.55,.95,t.z)),st>.5?.03:.042,st>.5?4.8:4.2,.30,0.);
 } else { // えりのリブ編み
  float y=s-uTop-.06,pr=.30,a=fract(w/pr)-.5,rib=cos(a*6.2832),sx=sin(a*6.2832)*1.05;vec4 k=texture(uKnit,vec2(w/pr*.25,s/1.05));vec2 kk=(k.xy-.5)*.9;float ed=smoothstep(.12,.0,y);
  float al_=.72+.28*(rib*.5+.5);vec3 nn=bump(n,T,vec2(-g*sx+kk.x*.5,kk.y*.5+ed*.8));vec3 al=vec3(.064,.067,.037)*al_*k.z;ao*=mix(.42,1.,rib*.5+.5)*(1.-.6*ed);c=cloth(P,nn,V,al,ao,sh,.016,5.5,.8,0.);}
 o=vec4(fin(c),1.);}`;
  const FMET = COM + LIT + `in vec3 P,N,q; in float ao; out vec4 o; uniform float uKind;
void main(){vec3 V=normalize(uEye-P),n=normalize(N);if(dot(n,V)<0.)n=-n;float oc=occ(P,n),sh=shad(P,n);
 if(uKind<.5){ // 務歯
  float w=n1(q.z*3.7)*.5+.5;vec3 nn=normalize(n+.05*vec3(n2(q.xy*30.+q.z),n2(q.xy*30.-q.z),0.));float a=ao*mix(.62,1.,oc);vec3 c=metal(P,nn,V,vec3(.62,.59,.53)*(.80+.2*w),a,sh,2.2);o=vec4(fin(c),1.);return;}
 // 細かいすり傷と、角のこすれ
 vec2 u=uKind>1.5?q.xy:q.xy+q.zz*.3;float s1=n1(u.x*61.+u.y*7.+3.*n1(u.y*2.)),s2=n1(u.y*73.-u.x*11.),bl=n2(u*3.)*.5+.25*n2(u*9.);vec3 nn=normalize(n+vec3(s1,s2,0.)*.020+.030*vec3(n2(u*5.),n2(u*5.+9.),0.));
 float a=ao*mix(.45,1.,oc);vec3 f0=vec3(.70,.675,.63)*(1.+.10*bl);vec3 c=metal(P,nn,V,f0,a,sh,1.7+.9*bl);o=vec4(fin(c),1.);}`;
  const FKNT = COM + LIT + `in vec3 P,N; out vec4 o; void main(){vec3 V=normalize(uEye-P),n=normalize(N);vec2 u=P.xy+vec2(.12*sin(P.y*.9),.10*sin(P.x*1.3));vec4 k=texture(uKnit,vec2(u.x,-u.y)/vec2(4.5,3.7));vec2 a=(k.xy-.5)*2.0;vec3 nn=normalize(vec3(n.xy+a*.75,n.z));float oc=occ(P,n),sh=shad(P,n);
 // 前身ごろのすき間から入る光は、端ほど少ない
 float l=E(0,P.y).x,r=E(1,P.y).x;float op=smoothstep(-.35,1.6,P.x-l)*smoothstep(-.35,1.6,r-P.x);oc*=mix(.16,1.,op);
 vec3 al=vec3(.50,.45,.38)*(.86+.14*n2(u*1.1))*mix(.45,1.,k.z*k.z);o=vec4(fin(cloth(P,nn,V,al,oc*k.z,sh*mix(.5,1.,k.z),.010,6.,.5,.0)),1.);}`;
  const QUI = `// 裏地の縫い目。ななめのキルト。r=みぞの深さ gb=傾き
vec3 quilt(vec2 u){vec3 o=vec3(0.);for(int i=0;i<2;i++){vec2 d=i==0?vec2(.7071,.7071):vec2(-.7071,.7071);float c=dot(u,d),x=(fract(c/1.55)-.5)*1.55,al=dot(u,vec2(-d.y,d.x));float e=exp(-x*x*70.),st=step(abs(x),.022)*step(.3,fract(al/.2));o.x+=e;o.yz+=d*x*9.*exp(-x*x*30.);o.x+=st*.0;}return o;}
`;
  const FCLO = COM + LIT + QUI + `in vec3 P,N; in vec4 m; out vec4 o; uniform vec4 uBite;
void main(){vec3 V=normalize(uEye-P),n=normalize(N);if(dot(n,V)<0.)n=-n;vec3 T=normalize(dFdy(P)+vec3(0,1e-5,0));vec2 mt=vec2(m.x*5.5,m.y*5.58);
 vec4 k=texture(uWeave,mt/1.5),t=texture(uShell,vec2(.24+m.x*.42,-m.y*.36-.1-uTf.x*.07)),t2=texture(uShell,vec2(.95-m.y*.42,-m.x*.5-.3+uTf.x*.05));t.xyz=vec3(.5)+(t.xyz-.5)+vec3(t2.y-.5,t2.x-.5,0.)*.8;t.z*=mix(1.,t2.z,.5);vec2 d=mt-uBite.xy;float r=length(d),an=atan(d.y,d.x);
 // 噛んだ所へ集まる細いひだ。引くほど、まっすぐ深くなる
 float tn=uBite.z,am=(.55+.55*tn)*exp(-max(r-uBite.w,0.)*(1.1-.55*tn))*smoothstep(0.,.3,r),pl=cos(an*15.+2.2*n1(r*1.1+an*2.))+.5*cos(an*27.+1.5*n1(r*1.7));
 vec2 dir=normalize(P.xy-uBite.xy*0.-vec2(uEye.x,0.)*0.+1e-5);vec3 rd=normalize(vec3(P.xy-vec2(uMx,uM0),0.)+1e-5);vec3 ac=normalize(cross(n,rd));
 vec3 qu=quilt(mt)*(1.-.6*tn);vec3 nn=normalize(n+ac*pl*am*.55+vec3(qu.yz,0.)*.55+vec3((t.xy-.5)*mix(2.3,.9,tn),0.)+vec3((k.xy-.5)*.34,0.));
 float oc=occ(P,n),sh=shad(P,n);float cav=mix(1.,.55+.45*smoothstep(-1.2,.6,pl),clamp(am*1.5,0.,1.));vec3 al=vec3(.80,.118,.006)*(.90+.2*k.z)*(.95+.08*n2(mt*1.7));
 vec3 c=cloth(P,nn,V,al,oc*cav*(1.-.45*min(qu.x,1.))*mix(.55,1.,t.z),sh*cav*mix(.6,1.,smoothstep(.5,.95,t.z)),.034,4.9,.40,.12);o=vec4(fin(c),1.);}`.replace('uniform vec4 uBite;', 'uniform vec4 uBite,uTf; uniform float uM0,uMx;');

  const FLIN = COM + LIT + QUI + `flat in int sd; in vec3 P,N,T; in vec2 m; out vec4 o;
void main(){vec3 V=normalize(uEye-P),n=normalize(N);if(dot(n,V)<0.)n=-n;float g=sd==0?-1.:1.;vec4 k=texture(uWeave,m/1.5),t=texture(uShell,vec2(.2+m.x*.12,m.y*.11+float(sd)*.4));vec3 qu=quilt(vec2(m.x*g,m.y));
 float hem=exp(-pow((m.x-.86)/.05,2.));vec3 nn=normalize(n+vec3((t.xy-.5)*vec2(1.6,-2.0),0.)+vec3((k.xy-.5)*.34,0.)+vec3(qu.yz,0.)*.55+vec3(g*(m.x-.86)*9.*hem,0.,0.));
 float oc=occ(P,n),sh=shad(P,n);vec3 al=vec3(.80,.118,.006)*(.90+.2*k.z);oc*=(1.-.5*min(qu.x,1.))*(1.-.35*hem)*mix(.5,1.,t.z)*mix(.45,1.,smoothstep(.0,.55,m.x));
 o=vec4(fin(cloth(P,nn,V,al,oc,sh*mix(.6,1.,t.z),.030,5.,.35,.08)),1.);}`;
  const FTAG = COM + LIT + `in vec3 P,N,m; out vec4 o; uniform sampler2D uTag; void main(){vec3 V=normalize(uEye-P),n=normalize(N);vec4 k=texture(uWeave,m.xy*vec2(1.4,1.9)*1.1);vec3 c=texture(uTag,vec2(m.x,1.-m.y)).rgb;float st=exp(-pow((m.z-.06)/.018,2.))*step(.35,fract(m.y*14.));
 vec3 al=mix(c*c*.80,vec3(.55,.5,.42),st*.6);o=vec4(fin(cloth(P,normalize(n+vec3((k.xy-.5)*.35,0.)),V,al,occ(P,n),shad(P,n),.03,5.,.2,.0)),1.);}`;
  function prog(vs, fs) {
    const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h) + s.split('\n').slice(0, 3)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return {p, u};
  }
  const FD = `#version 300 es\nprecision mediump float; ${DEP}`, duo = (v, f) => ({m: prog(v, f), d: prog(v, FD)});
  const P = {pan: duo(VPAN, FPAN), tth: duo(VTTH, FMET), met: duo(VMET, FMET), knt: duo(VKNT, FKNT), clo: duo(VCLO, FCLO), lin: duo(VLIN, FLIN), tag: duo(VTAG, FTAG)};
  // ---- 形
  const buf = (t, d) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; }, AB = gl.ARRAY_BUFFER, EB = gl.ELEMENT_ARRAY_BUFFER;
  function grid(xs, ys) { const v = gl.createVertexArray(), a = [], ix = [], n = xs.length; gl.bindVertexArray(v); for (const y of ys) for (const x of xs) a.push(x, y); for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < n - 1; i++) { const k = j*n + i; ix.push(k, k + 1, k + n, k + n, k + 1, k + n + 1); } buf(AB, new Float32Array(a)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); buf(EB, new Uint16Array(ix)); return {v, n: ix.length}; }
  const lin = (a, b, n) => Array.from({length: n}, (_, i) => a + (b - a)*i/(n - 1));
  const raw = Uint8Array.from(atob(D.parts.bin), c => c.charCodeAt(0)).buffer;
  function part(k) { const v = gl.createVertexArray(); gl.bindVertexArray(v); const [po, pn] = D.parts[k + 'p'], [no, nn] = D.parts[k + 'n'], [io, n] = D.parts[k + 'i']; buf(AB, new Int16Array(raw, po, pn)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.SHORT, false, 0, 0); buf(AB, new Int8Array(raw, no, nn)); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 4, 0); buf(EB, new Uint16Array(raw, io, n)); return {v, n}; }
  const G = {pan: grid([0, .3, .6, .85, .96, .99, 1.005, 1.02, 1.04, 1.06, 1.08, 1.12, 1.2, 1.32, 1.5, 1.75, 2.05, 2.4, 2.9, 3.5, 4.3, 5.4, 7, 9], lin(0, 1, 170)), knt: grid(lin(-1, 1, 24), lin(-1, 1, 60)), lin: grid(lin(0, 1, 14), lin(0, 1, 170)), tag: grid(lin(0, 1, 9), lin(0, 1, 9)), clo: grid(lin(0, 1, (NQ - 1)*3 + 1), lin(0, 1, (NP - 1)*3 + 1)), s: part('s'), t: part('t'), k: part('k')};
  // ---- 絵
  const tex = (min, mag, w) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, mag); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w === gl.REPEAT ? w : gl.CLAMP_TO_EDGE); return t; };
  const an = gl.getExtension('EXT_texture_filter_anisotropic'), img = (i, clampT) => { const t = tex(gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, gl.REPEAT); if (clampT) gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); if (an) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; };
  const tEnv = img(im.env, 1), tShell = img(im.shell), tWeave = img(im.weave), tKnit = img(im.knit);
  const tE = tex(gl.NEAREST, gl.NEAREST, gl.CLAMP_TO_EDGE); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, ME, 2); const tC = tex(gl.NEAREST, gl.NEAREST, gl.CLAMP_TO_EDGE); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, NQ, NP); const tU = tex(gl.NEAREST, gl.NEAREST, gl.CLAMP_TO_EDGE); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, NQ, NP); let tufted = 0;
  const tTag = img(D.tag, 1);
  const depth = (w, h) => { const t = tex(gl.NEAREST, gl.NEAREST, gl.CLAMP_TO_EDGE); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, w, h); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); return {t, f, w, h}; };
  const SH = depth(1024, 1536), DP = depth(448, 896);
  let W = 1, H = 1; const view = {hw: 3.45, hh: 7, cy: 0, pitch: .24, D: 36};
  const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k*4 + j]*b[i*4 + k]; o[i*4 + j] = s; } return o; };
  const look = (e, r, u, f) => new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -(r[0]*e[0] + r[1]*e[1] + r[2]*e[2]), -(u[0]*e[0] + u[1]*e[1] + u[2]*e[2]), f[0]*e[0] + f[1]*e[1] + f[2]*e[2], 1]);
  const ortho = (l, r, b, t, n, f) => new Float32Array([2/(r - l), 0, 0, 0, 0, 2/(t - b), 0, 0, 0, 0, -2/(f - n), 0, -(r + l)/(r - l), -(t + b)/(t - b), -(f + n)/(f - n), 1]);
  const nz = a => { const l = Math.hypot(...a); return a.map(v => v/l); }, cr = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
  function cam(sh = [0, 0]) { const s = Math.sin(view.pitch), c = Math.cos(view.pitch), d = view.D, e = [sh[0], view.cy + sh[1] + d*s, d*c], f = [0, -s, -c], n = 20, fa = 60; const pr = new Float32Array([d/view.hw, 0, 0, 0, 0, d/view.hh, 0, 0, 0, 0, -(fa + n)/(fa - n), -1, 0, 0, -2*fa*n/(fa - n), 0]); return {e, vp: mul(pr, look(e, [1, 0, 0], [0, c, -s], f))}; }
  function scene(k, st, c, vp, z) {
    const T = [tE, tC, tEnv, tShell, tWeave, tKnit, k === 'm' ? SH.t : null, k === 'm' ? DP.t : null], NM = ['uE', 'uC', 'uEnv', 'uShell', 'uWeave', 'uKnit', 'uSh', 'uDp'];
    const use = p => { const q = P[p][k], u = q.u; gl.useProgram(q.p); NM.forEach((n, i) => { if (u[n] !== undefined && T[i]) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, T[i]); gl.uniform1i(u[n], i); } }); gl.uniformMatrix4fv(u.uVP, false, vp); if (u.uLP) gl.uniformMatrix4fv(u.uLP, false, z.lp); if (u.uEye) gl.uniform3fv(u.uEye, c.e); if (u.uEs) gl.uniform4f(u.uEs, st.es0, st.ds, z.s0, z.sl); if (u.uFr) gl.uniform4fv(u.uFr, z.fr); if (u.uTop) gl.uniform1f(u.uTop, st.top); if (u.uTime) gl.uniform1f(u.uTime, st.time); if (u.uRes) gl.uniform2f(u.uRes, W, H); return u; };
    const el = (g, n) => { gl.bindVertexArray(g.v); n ? gl.drawElementsInstanced(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0, n) : gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0); };
    let u = use('met'); if (u.uKind) gl.uniform1f(u.uKind, 1); gl.uniformMatrix3fv(u.uM, false, st.sm); gl.uniform3fv(u.uO, st.so); el(G.s); if (u.uKind) gl.uniform1f(u.uKind, 2); gl.uniformMatrix3fv(u.uM, false, st.tm); gl.uniform3fv(u.uO, st.to); el(G.t);
    u = use('clo'); if (u.uBite) gl.uniform4fv(u.uBite, st.bite); if (u.uM0) { gl.uniform1f(u.uM0, st.my); gl.uniform1f(u.uMx, st.mx); } gl.uniform4f(u.uTf, 0, 0, 0, 0); if (st.mode !== 'done') el(G.clo);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tU); if (u.uBite) gl.uniform4f(u.uBite, 0, 0, 0, -9); for (const t of st.tufts) if (t.a > .03 && t.s > z.s0 - 3 && t.s < z.s0 + z.sl + 3) { gl.uniform4f(u.uTf, t.s - 1.95*.56, t.side, t.a, 1); el(G.clo); }
    use('lin'); el(G.lin, 2); u = use('tag'); if (u.uTag) { gl.activeTexture(gl.TEXTURE9); gl.bindTexture(gl.TEXTURE_2D, tTag); gl.uniform1i(u.uTag, 9); } gl.uniform2f(u.uTg, 5.0, st.tagSide); el(G.tag);
    u = use('tth'); if (u.uKind) gl.uniform1f(u.uKind, 0); el(G.k, 2*Math.ceil(z.sl/PT)); use('pan'); el(G.pan, 2); use('knt'); el(G.knt);
  }
  return {
    view, gl, resize(cw, ch, dpr) { W = Math.max(2, Math.round(cw*dpr)); H = Math.max(2, Math.round(ch*dpr)); cv.width = W; cv.height = H; view.hh = view.hw*ch/cw; },
    // 画面の点(-1..1)を、z の高さの面へ落とす。y はカメラからの位置
    at(p, z) { const s = Math.sin(view.pitch), c = Math.cos(view.pitch), d = view.D, a = p[0]*view.hw/d, b = p[1]*view.hh/d, r = [a, -s + b*c, -c - b*s], e = [0, d*s, d*c], t = (z - e[2])/r[2]; return [a*t, e[1] + r[1]*t]; },
    draw(st) {
      view.cy = st.cy; const c = cam(st.shake), hh = view.hh + 1.2, fr = [0, st.cy, Math.max(4.6, view.hw + 1), hh + .6], z = {s0: st.cy - hh - 1.2, sl: 2*hh + 5, fr};
      const l = LT.key, lr = nz(cr([0, 1, 0], l)), lu = cr(l, lr), le = [l[0]*20, st.cy + l[1]*20, l[2]*20], lv = look(le, lr, lu, l.map(v => -v)); z.lp = mul(ortho(-5.6, 5.6, -hh - 1.4, hh + 1.4, 8, 32), lv);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tE); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, ME, 2, gl.RGBA, gl.FLOAT, st.edge); gl.bindTexture(gl.TEXTURE_2D, tC); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NQ, NP, gl.RGBA, gl.FLOAT, st.cloth); if (!tufted) { tufted = 1; gl.bindTexture(gl.TEXTURE_2D, tU); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NQ, NP, gl.RGBA, gl.FLOAT, st.tuft); }
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.colorMask(false, false, false, false);
      gl.bindFramebuffer(gl.FRAMEBUFFER, SH.f); gl.viewport(0, 0, SH.w, SH.h); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2); scene('d', st, c, z.lp, z); gl.disable(gl.POLYGON_OFFSET_FILL);
      const fv = new Float32Array([1/fr[2], 0, 0, 0, 0, 1/fr[3], 0, 0, 0, 0, -.4, 0, 0, -fr[1]/fr[3], -.2, 1]); gl.bindFramebuffer(gl.FRAMEBUFFER, DP.f); gl.viewport(0, 0, DP.w, DP.h); gl.clear(gl.DEPTH_BUFFER_BIT); scene('d', st, c, fv, z);
      gl.colorMask(true, true, true, true); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(.05, .05, .04, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); scene('m', st, c, c.vp, z);
    }
  };
};
