/* 描画。玄関は Blender で焼いた写真（src/room.py）。人と上着はここで、同じ光を当てて描く。x=右 y=上 z=手前、cm */
window.CoatGL = (cv, D, im, Z) => {
  const gl = cv.getContext('webgl2', {antialias: true, alpha: false, powerPreference: 'high-performance'}); if (!gl) return null;
  const LT = D.light, f3 = a => `vec3(${a.map(v => v.toFixed(5)).join(',')})`, CX = 3, CZ = 250, CY = -43, TH = 65/250;
  const K = LT.key, Lx = (() => { const l = Math.hypot(K[0], K[2]); return [K[2]/l, 0, -K[0]/l]; })(), Ly = [K[1]*Lx[2] - K[2]*Lx[1], K[2]*Lx[0] - K[0]*Lx[2], K[0]*Lx[1] - K[1]*Lx[0]];
  const COM = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform vec4 uView; uniform vec2 uRes; uniform float uTime,uPass; uniform sampler2D uSh,uDp,uBg,uKnit,uWeave,uHd;
const vec3 L=${f3(K)},LX=${f3(Lx)},LY=${f3(Ly)},KC=${f3(LT.kc)},EYE=vec3(${CX}.,${CY}.,${CZ}.);
vec4 lpos(vec3 p){p-=vec3(0,-50,0);return vec4(dot(p,LX)/62.,dot(p,LY)/78.,.5-dot(p,L)/160.,1.);}
vec4 cam(vec3 p){vec3 d=p-EYE;float w=-d.z;vec2 q=vec2(d.x,d.y)/w;return vec4((q.x-uView.x)/uView.z*w,(q.y-uView.y)/uView.w*w,(w-150.)/140.*w*2.-w,w);}
uniform vec4 uTwt;
void warp(inout vec3 p,inout vec3 n){float k=smoothstep(-74.,-14.,p.y),a=uTwt.x*k,c=cos(a),s=sin(a);p.xz=vec2(c*p.x+s*p.z,-s*p.x+c*p.z);n.xz=vec2(c*n.x+s*n.z,-s*n.x+c*n.z);a=uTwt.y*k;c=cos(a);s=sin(a);vec2 q=p.xy-vec2(0.,-48.);p.xy=vec2(c*q.x+s*q.y,-s*q.x+c*q.y)+vec2(0.,-48.);n.xy=vec2(c*n.x+s*n.y,-s*n.x+c*n.y);p.y+=uTwt.z*k;p.z+=uTwt.w*k*(p.y+60.)*.02;}
vec4 proj(vec3 p){if(uPass>.5&&uPass<1.5){vec4 q=lpos(p);q.z=q.z*2.-1.;return q;}return cam(p);}
float h2(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y)*2.-1.;}
`;
  const LIT = `out vec4 o;
vec3 amb(vec3 n){vec3 c[9]=vec3[9](${Array.from({length: 9}, (_, i) => f3(LT.sh.slice(i*3, i*3 + 3))).join(',')});
 return max(c[0]*.282095+(c[1]*n.y+c[2]*n.z+c[3]*n.x)*.488603+(c[4]*n.x*n.y+c[5]*n.y*n.z+c[7]*n.x*n.z)*1.092548+c[6]*.315392*(3.*n.z*n.z-1.)+c[8]*.546274*(n.x*n.x-n.y*n.y),0.);}
float ign(){return fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*floor(mod(uTime*60.,64.)),vec2(.06711056,.00583715))));}
float zAt(vec2 u){return 60.-texture(uDp,u).r*120.;}
// まわりの出っぱりにふさがれて届かない光
float occ(vec3 P,vec3 N,float R){float a=ign()*6.28318,o=0.;vec2 u0=gl_FragCoord.xy/uRes;vec2 k=1./(uView.zw*2.*(EYE.z-P.z));
 for(int i=0;i<12;i++){float r=(float(i)+.6)/12.;r=r*r*R+.25;float t=a+float(i)*2.399963;vec2 d=vec2(cos(t),sin(t))*r;float h=zAt(u0+d*k)-P.z,f=dot(vec3(d,h),N)-.12-.02*R;float l=sqrt(h*h+r*r);o+=clamp(f/l,0.,1.)*smoothstep(R*2.4,R*.7,abs(h));}return clamp(1.-o/12.*1.75,0.,1.);}
float shad(vec3 P,vec3 N){vec4 q=lpos(P+N*.7);vec3 s=vec3(q.xy*.5+.5,q.z-.0035);if(any(lessThan(s.xy,vec2(0.)))||any(greaterThan(s.xy,vec2(1.))))return 1.;float a=ign()*6.28318,b=0.,n=0.;
 for(int i=0;i<7;i++){float r=sqrt((float(i)+.5)/7.)*.050,t=a+float(i)*2.4;float z=texture(uSh,s.xy+vec2(cos(t),sin(t)*.8)*r).r;if(z<s.z){b+=s.z-z;n++;}}if(n<.5)return 1.;
 float w=clamp(b/n*.42,.007,.05),l=0.;for(int i=0;i<20;i++){float r=sqrt((float(i)+.5)/20.)*w,t=a+float(i)*2.399963;l+=step(s.z,texture(uSh,s.xy+vec2(cos(t),sin(t)*.8)*r).r+w*.045);}return l/20.;}
vec3 cloth(vec3 N,vec3 V,vec3 al,float ao,float sh,float sheen,float wrap){float nl=dot(N,L),nv=max(dot(N,V),.02);vec3 k=KC*max((nl+wrap)/(1.+wrap),0.)*sh;
 vec3 am=amb(N)*ao; vec3 c=al*(k+am); c+=al*al*am*(1.-ao)*1.2; c+=sheen*pow(1.-nv,3.)*(am*1.2+k*.6)*(al*.7+.05); return c;}
vec3 fin(vec3 c){vec2 q=gl_FragCoord.xy/uRes*2.-1.;c*=1.-.24*dot(q*vec2(.7,.85),q*vec2(.7,.85));c*=1.08;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float g=h2(gl_FragCoord.xy+fract(uTime*7.)*91.)+h2(gl_FragCoord.xy+17.+fract(uTime*7.)*53.)-1.;return c+g*.012;}
void dep(vec3 P){o=vec4(uPass<1.5?gl_FragCoord.z:clamp((60.-P.z)/120.,0.,1.),0.,0.,1.);}
vec3 bump(vec3 N,vec3 T,vec2 s){T=normalize(T-N*dot(N,T));vec3 B=cross(N,T);return normalize(N+T*s.x+B*s.y);}
`;
  // 骨：上腕、前腕、手。もとの姿勢から、いまの姿勢へ
  const SKIN = `layout(location=0) in vec3 aP;layout(location=1) in vec4 aN;layout(location=2) in vec4 aW;layout(location=3) in vec2 aU;
uniform mat4 uB[3]; uniform vec4 uBody; uniform vec2 uHead; uniform float uIn; uniform vec2 uPu; out vec3 P,N; out vec2 uv; out float ao,kd,aw; out vec3 R;
void main(){vec3 p=aP/200.,n=aN.xyz/127.;R=p;kd=aN.w;ao=aW.w/255.;uv=aU/300.;vec3 w=aW.xyz/255.;aw=w.x+w.y+w.z;float r=max(1.-aw,0.);
 if(kd<.5)p-=n*mix(uIn,1.,smoothstep(-5.,-9.,p.x))*(.4+1.2*smoothstep(-6.,2.,p.y))*mix(1.,p.x>0.?smoothstep(6.5,10.5,p.x):smoothstep(1.5,5.,-p.x),smoothstep(-4.,1.,p.y));
 vec4 q=vec4(p,1.);vec3 a=p*r+(uB[0]*q).xyz*w.x+(uB[1]*q).xyz*w.y+(uB[2]*q).xyz*w.z;vec3 m=n*r+mat3(uB[0])*n*w.x+mat3(uB[1])*n*w.y+mat3(uB[2])*n*w.z;
 if(kd>1.5&&p.y>3.){float t=uBody.w*smoothstep(4.,16.,p.y),c=cos(t),s=sin(t);a.xz=mat2(c,-s,s,c)*a.xz;m.xz=mat2(c,-s,s,c)*m.xz;float h=smoothstep(3.,15.,p.y);t=uHead.x*h;c=cos(t);s=sin(t);vec2 q2=a.xy-vec2(0.,6.);a.xy=vec2(c*q2.x+s*q2.y,-s*q2.x+c*q2.y)+vec2(0.,6.);m.xy=vec2(c*m.x+s*m.y,-s*m.x+c*m.y);t=uHead.y*h;c=cos(t);s=sin(t);q2=a.yz-vec2(6.,0.);a.yz=vec2(c*q2.x-s*q2.y,s*q2.x+c*q2.y)+vec2(6.,0.);m.yz=vec2(c*m.y-s*m.z,s*m.y+c*m.z);} a+=uBody.xyz*smoothstep(-130.,0.,p.y);
 P=a;N=m;warp(P,N);gl_Position=proj(kd<2.5?P-normalize(EYE-P)*max(uPu.x,uPu.y*(1.-aw)*smoothstep(-12.,-24.,p.y))-normalize(EYE-P)*(kd>1.5?2.*smoothstep(5.,2.,p.y):0.):P);}`;
  const FSKIN = LIT + `in vec3 P,N,R; in vec2 uv; in float ao,kd,aw;
void main(){if(uPass>.5){dep(P);return;}vec3 V=normalize(EYE-P),n=normalize(N);if(dot(n,V)<0.)n=-n;float oc=occ(P,n,9.)*mix(ao,1.,.25+.5*aw),sh=shad(P,n);vec3 c;
 if(kd<.5){ // セーター
  vec4 k=texture(uKnit,vec2(uv.x,uv.y)/vec2(7.2,6.4));float sq=smoothstep(2.6,1.5,length(fwidth(uv))/max(length(fwidth(P)),1e-4));vec2 g=(k.xy-.5)*1.7*sq;k.z=mix(.7,k.z,sq);vec3 T=normalize(cross(vec3(0,1,0),n));vec3 m=bump(n,T,vec2(g.x,g.y));
  float hem=smoothstep(-43.2,-43.8,R.y)*step(aw,.5)+smoothstep(-39.5,-40.,-uv.y*-1.)*step(.5,aw);
  if(hem>.01){float x=uv.x*6.2832/.85;m=normalize(mix(m,bump(n,T,vec2(-sin(x)*.9,0.)),hem));k.z=mix(k.z,.75+.25*cos(x),hem);}
  vec3 al=vec3(.74,.67,.55)*(.93+.07*n2(uv*.7))*mix(.52,1.,k.z*k.z);c=cloth(m,V,al,oc*mix(.7,1.,k.z),sh,.9,.25);}
 else if(kd<1.5){vec3 al=vec3(.034,.037,.050)*(1.+.18*n2(P.xy*vec2(9.,2.))+.12*n2(P.xy*21.));vec3 m=normalize(n+.10*vec3(n2(P.xy*vec2(.30,.10)+3.),n2(P.xy*vec2(.16,.22)),0.));c=cloth(m,V,al,oc,sh,.8,.15);}
 else if(kd<2.5){vec3 al=vec3(.50,.285,.195)*(1.+.06*n2(R.xy*.9));c=al*(KC*vec3(max((dot(n,L)+.38)/1.38,0.),max((dot(n,L)+.18)/1.18,0.),max((dot(n,L)+.12)/1.12,0.))*sh+amb(n)*vec3(pow(oc,.75),oc,oc));vec3 h=normalize(L+V);c+=.035*KC*pow(max(dot(n,h),0.),18.)*sh*3.+.05*amb(n)*pow(1.-max(dot(n,V),0.),4.)*oc;}
 else{ // 短いかみ
  float s=uv.x*9.+n2(vec2(uv.x*2.2,uv.y*.35))*2.2,st=n2(vec2(s,uv.y*.45))*.6+n2(vec2(s*2.7,uv.y*.6))*.4;vec3 T=normalize(vec3(.25*n2(uv*.5)+.25*st,-1.,.15));T=normalize(T-n*dot(T,n)*.8);vec3 m=normalize(n+vec3(st*.45,0.,0.));float th=dot(T,normalize(L+V)),sp=pow(max(1.-th*th,0.),30.);
  vec3 al=vec3(.022,.016,.013)*(1.+.5*st);c=al*(KC*max(dot(m,L)*.8+.2,0.)*sh*1.4+amb(m)*oc)+vec3(.10,.085,.07)*sp*(.55+.6*st)*(KC*sh*.5+amb(m)*.5*oc);
  float e=uv.y-.35-.55*st*.8;if(e<0.&&h2(floor(vec2(s*3.,uv.y*7.)))>.35+e*.8+.4)discard;}
 o=vec4(fin(c),1.);}`;
  const VHAND = `layout(location=0) in vec3 aP;layout(location=1) in vec4 aN;layout(location=2) in vec3 bP;layout(location=3) in vec4 bN; uniform mat4 uH; uniform vec4 uFg; out vec3 P,N,R; out float ao;
void main(){float t=uFg.x;vec3 p=mix(aP,bP,t)/1000.,n=mix(aN.xyz,bN.xyz,t)/127.;ao=mix(aN.w,bN.w,t)/127.;R=p;float k=smoothstep(6.5,17.,p.x)*step(-9.,p.y),a=uFg.y*k,c=cos(a),s=sin(a);vec2 q=vec2(p.x-7.5,p.z);if(p.x>7.5){p.x=7.5+q.x*c+q.y*s;p.z=-q.x*s+q.y*c;n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);}
 P=(uH*vec4(p,1.)).xyz;N=mat3(uH)*n;warp(P,N);gl_Position=proj(P-normalize(EYE-P)*uFg.z);}`;
  const FHAND = LIT + `in vec3 P,N,R; in float ao; uniform vec2 uHid; void main(){float dT=17.3-R.x;if(dT<uHid.x&&dT>uHid.y)discard;if(uPass>.5){dep(P);return;}vec3 V=normalize(EYE-P),n=normalize(N);if(dot(n,V)<0.)n=-n;float oc=occ(P,n,5.)*ao,sh=shad(P,n);
 float tip=smoothstep(12.5,17.,R.x),kn=exp(-pow((R.x-8.3)/.9,2.))+.6*exp(-pow((R.x-12.3)/.6,2.));vec3 al=mix(vec3(.52,.30,.205),vec3(.56,.235,.17),clamp(tip*.75+kn*.35,0.,1.))*(1.+.05*n2(R.xy*3.));
 n=normalize(n+vec3(0.,.10*sin(R.x*17.)*kn,0.));
 c_:; vec3 c=al*(KC*vec3(max((dot(n,L)+.38)/1.38,0.),max((dot(n,L)+.18)/1.18,0.),max((dot(n,L)+.12)/1.12,0.))*sh+amb(n)*vec3(pow(oc,.72),oc,pow(oc,1.05)));vec3 h=normalize(L+V);c+=.03*KC*pow(max(dot(n,h),0.),22.)*sh*3.+.05*amb(n)*pow(1.-max(dot(n,V),0.),4.)*oc;o=vec4(fin(c),1.);}`.replace('c_:; ', '');
  const VCOAT = `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aU; uniform float uOff; out vec3 P,N,P0; out vec4 u; void main(){P=aP+aN*(uOff<5.?uOff:aU.w-20.);P0=P;N=aN;u=aU;warp(P,N);gl_Position=proj(uOff<0.&&aU.z<.01&&aU.w<.3&&aU.x<26.?P-normalize(EYE-P)*4.:P);}`;
  const FCOAT = LIT + `in vec3 P,N,P0; in vec4 u; uniform mat4 uH; uniform vec4 uHv;
float cap(vec2 p,vec2 a,vec2 b,float r){vec2 d=b-a;float t=clamp(dot(p-a,d)/dot(d,d),0.,1.);float q=length(p-a-d*t)/r;return exp(-q*q*1.1)*r;}
float hnd(vec2 p){float h=2.1*exp(-pow(max(length((p-vec2(4.3,0.))/vec2(5.2,3.9)),0.),4.));h=max(h,cap(p,vec2(7.,2.9),vec2(14.3,3.5),1.0));h=max(h,cap(p,vec2(7.4,1.),vec2(16.,1.25),1.05));h=max(h,cap(p,vec2(7.2,-.9),vec2(15.2,-1.05),1.0));h=max(h,cap(p,vec2(6.6,-2.7),vec2(12.6,-3.3),.9));return h;}

float line(float d,float w){return smoothstep(w+fwidth(d),w-fwidth(d),abs(d));}
uniform float uSide; void main(){bool back=uSide<0.;bool plain=back&&(u.z>.5||u.w>.3||u.x>34.||u.x>10.&&u.y>-26.||u.x>13.&&u.y>-50.);if(uPass>.5){dep(P);return;}vec3 V=normalize(EYE-P),n=normalize(N);if(uSide>5.){vec3 e=normalize(cross(dFdx(P),dFdy(P)));if(dot(e,V)<0.)e=-e;vec3 al=vec3(.088,.165,.104)*(.9+.2*n2(u.xy*7.));o=vec4(fin(cloth(e,V,al,occ(P,e,5.),shad(P,e),1.2,.2)),1.);return;}if(back)n=-n;if(dot(n,V)<0.)n=normalize(n-V*dot(n,V)*1.02);
 vec3 T=normalize(dFdx(P)*dFdy(u.y)-dFdy(P)*dFdx(u.y)+vec3(1e-5,0,0));float oc=occ(P,n,11.)*mix(occ(P,n,3.),1.,.35),sh=shad(P,n);vec3 c;
 if(back&&!plain){ // 裏地：つやのある、えんじ色
  vec2 q=u.xy;vec3 m=bump(n,T,vec2(n2(q*vec2(1.1,.35)),n2(q*vec2(.5,.9)))*.16);vec3 al=vec3(.215,.030,.036)*(1.+.08*n2(q*vec2(14.,3.)));c=cloth(m,V,al,oc,sh,.4,.05);vec3 h=normalize(L+V);c+=vec3(.55,.32,.32)*(.13*pow(max(dot(m,h),0.),14.)*KC*sh+.10*amb(reflect(-V,m))*oc*(.35+pow(1.-max(dot(m,V),0.),3.)));}
 else{ // 毛織り。綾のうねと、毛羽
  float pt=u.z;vec2 q=u.xy;vec4 w=texture(uWeave,q/3.1);vec2 g=(w.xy-.5)*.55+vec2(n2(q*5.1),n2(q*5.1+7.))*.10;
  if(uHv.x>0.){vec3 hx=uH[0].xyz,hy=uH[1].xyz,hz=uH[2].xyz,q3=P0-uH[3].xyz;vec2 hp=vec2(dot(q3,hx),dot(q3,hy));float hh=dot(q3,hz),m0=uHv.x*smoothstep(15.,9.,abs(hh-1.5))*smoothstep(-6.,1.,hp.x)*smoothstep(21.,17.,hp.x)*smoothstep(8.,5.,abs(hp.y));if(m0>.01){float e=.35,h0=hnd(hp),gx=(hnd(hp+vec2(e,0.))-hnd(hp-vec2(e,0.)))/(2.*e),gy=(hnd(hp+vec2(0.,e))-hnd(hp-vec2(0.,e)))/(2.*e);n=normalize(n-(hx*gx+hy*gy)*m0*.95);oc*=1.-m0*.30*smoothstep(1.,.35,h0)*smoothstep(6.,3.,abs(hp.y));}}
  float st=0.,gr=0.;if(pt<.5){gr+=exp(-q.x*q.x*30.);st+=line(abs(q.x)-.55,.035)*step(.35,fract(q.y*2.2));g.x+=q.x*5.*exp(-q.x*q.x*14.);float hy=q.y+73.;st+=line(hy,.035)*step(.35,fract(q.x*2.2));gr+=.5*exp(-hy*hy*30.);}
  else if(pt<2.5){float cy=q.y+45.;gr+=.8*exp(-cy*cy*40.);st+=line(q.y+44.5,.035)*step(.35,fract(q.x*2.2));g.y+=cy*4.*exp(-cy*cy*20.);}
  gr+=smoothstep(.80,1.,u.w)*.9*step(u.w,2.);
  // 前身ごろ：わきの縫い目、ななめのポケット、合わせの縫い目、ボタン
  vec2 bq=vec2(0.);float bt=0.,bh=0.;if(pt<.5&&q.x>19.){float s=q.x-22.5;gr+=exp(-s*s*30.);g.x+=s*5.*exp(-s*s*14.);st+=line(q.x-47.1,.035)*step(.35,fract(q.y*2.2));
   vec2 k=mat2(.956,-.292,.292,.956)*(q-vec2(36.,-44.));float bx=max(abs(k.x)-1.6,abs(k.y)-8.),e1=exp(-bx*bx*16.);gr+=.75*e1;g+=vec2(sign(k.x)*step(abs(k.y)-8.,abs(k.x)-1.6),0.)*e1*.5;st+=line(bx+.5,.035)*step(.35,fract((abs(k.y)<7.4?k.y:k.x)*2.2));
   if(!back&&q.y<-7.&&q.y>-56.){bq=vec2(q.x-44.8,mod(q.y+7.,12.)-6.)/1.3;float d=length(bq);gr+=.9*smoothstep(1.55,1.,d);bt=smoothstep(1.+fwidth(d),1.-fwidth(d),d);bh=min(min(length(bq-vec2(.2,.2)),length(bq-vec2(-.2,.2))),min(length(bq-vec2(.2,-.2)),length(bq+vec2(.2,.2))));}}
  vec3 m=bump(n,T,g);float mo=.92+.10*n2(q*.45)+.09*n2(q*2.1)+.10*n2(q*9.);vec3 al=vec3(.098,.190,.118)*mo*(.8+.35*w.z);al=mix(al,al*.45,clamp(gr,0.,1.)*.75);al=mix(al,vec3(.10,.17,.11),st*.6);
  c=cloth(m,V,al,oc*(1.-.4*clamp(gr,0.,1.)),sh,1.5,.18);
  if(bt>.01){float d=length(bq);vec3 b=bump(n,T,bq/max(d,.01)*(smoothstep(.72,1.,d)*1.1-.7*exp(-pow((d-.62)/.1,2.))));vec3 ba=mix(vec3(.085,.048,.028),vec3(.13,.08,.045),.5+.5*n2(bq*vec2(1.6,4.)))*mix(.15,1.,smoothstep(.07,.13,bh));vec3 hv=normalize(L+V);c=mix(c,ba*(KC*max(dot(b,L)*.85+.15,0.)*sh+amb(b)*oc)+.05*KC*pow(max(dot(b,hv),0.),40.)*sh*5.+.06*amb(reflect(-V,b))*oc,bt);}}
 o=vec4(fin(c),1.);}`;
  const VBG = `out vec2 q; void main(){q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(q,.99999,1.);}`;
  const FBG = LIT + `in vec2 q; void main(){vec2 s=uView.xy+q*uView.zw;vec2 t=vec2(s.x/(${(TH*.62).toFixed(6)})*.5+.5,.5-s.y/${TH.toFixed(6)}*.5);vec3 c=texture(uBg,t).rgb;c=c*c*${LT.bg.toFixed(2)};float lm=dot(c,vec3(.3,.5,.2));c/=1.+max(lm-.10,0.)*2.6;
 // 人の影が、戸にぼんやり落ちる
 float a=0.;for(int i=0;i<10;i++){float r=sqrt((float(i)+.5)/10.)*.11,k=float(i)*2.4+ign()*6.28;vec2 u=(q*.5+.5)-vec2(.05,-.05)+vec2(cos(k),sin(k)*uRes.x/uRes.y)*r;a+=step(texture(uDp,u).r,.99);}c*=1.-.38*a/10.;o=vec4(fin(c*.78),1.);}`;
  const sh = (t, s, k) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(k + gl.getShaderInfoLog(h)); return h; }, P = {};
  for (const [k, v, f] of [['body', SKIN, FSKIN], ['hand', VHAND, FHAND], ['coat', VCOAT, FCOAT], ['bg', VBG, FBG]]) { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, COM + v, k)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, COM + f, k)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(k + gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } P[k] = {p, u}; }
  const buf = (d, t = gl.ARRAY_BUFFER, m = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, m); return b; };
  function vao(l, ix) { const v = gl.createVertexArray(); gl.bindVertexArray(v); const b = l.map(([d, n, t, m], i) => { const b = buf(d, gl.ARRAY_BUFFER, m); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, false, 0, 0); return b; }); buf(ix, gl.ELEMENT_ARRAY_BUFFER); gl.bindVertexArray(null); return {v, n: ix.length, b, t: ix instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT}; }
  const mBody = vao([[D.bp, 3, gl.SHORT], [D.bn, 4, gl.BYTE], [D.bw, 4, gl.UNSIGNED_BYTE], [D.bu, 2, gl.SHORT]], D.bt), mHand = vao([[D.ha, 3, gl.SHORT], [D.hna, 4, gl.BYTE], [D.hb, 3, gl.SHORT], [D.hnb, 4, gl.BYTE]], D.ht);
  // ---- 上着：計算の点のあいだを、2回なめらかに割る（Catmull-Clark）
  const sub = CoatSub(D, Z), mCoat = vao([[sub.P, 3, gl.FLOAT, gl.DYNAMIC_DRAW], [sub.N, 3, gl.FLOAT, gl.DYNAMIC_DRAW], [sub.U, 4, gl.FLOAT]], sub.ix), mRim = vao([[sub.rP, 3, gl.FLOAT, gl.DYNAMIC_DRAW], [sub.rN, 3, gl.FLOAT, gl.DYNAMIC_DRAW], [sub.rU, 4, gl.FLOAT]], sub.rix), v0 = gl.createVertexArray();
  const an = gl.getExtension('EXT_texture_filter_anisotropic'); function tex(i, rep) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const w = rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); if (an) gl.texParameteri(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }
  const T = {bg: tex(im.bg), knit: tex(im.knit, 1), weave: tex(im.weave, 1)};
  const fl = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float');
  function target(w, h) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); fl ? gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, w, h, 0, gl.RED, gl.HALF_FLOAT, null) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); const f = gl.createFramebuffer(), r = gl.createRenderbuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return {t, f, w, h, r}; }
  const shT = target(768, 960); let dpT = null, W = 1, H = 1, view = [0, 0, 1, 1];
  const RB = D.meta.arm, sub3 = (a, b) => a.map((v, i) => v - b[i]), nz = a => { const l = Math.hypot(...a) || 1; return a.map(v => v/l); }, dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2], cr = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
  const basis = (a, r) => { a = nz(a); r = nz(sub3(r, a.map(v => v*dot(r, a)))); return [a, r, cr(a, r)]; }, m4 = (A, B, o, p) => { const R = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R[i*3 + j] = B[0][i]*A[0][j] + B[1][i]*A[1][j] + B[2][i]*A[2][j]; const t = p.map((v, i) => v - R[i*3]*o[0] - R[i*3 + 1]*o[1] - R[i*3 + 2]*o[2]); return [R[0], R[3], R[6], 0, R[1], R[4], R[7], 0, R[2], R[5], R[8], 0, t[0], t[1], t[2], 1]; };
  const bones = new Float32Array(48), hm = new Float32Array(16);
  function skel() {
    const S = Z.S, back = [0, 0, 1], b0 = basis(sub3(RB[1], RB[0]), back), b1 = basis(sub3(RB[2], RB[1]), back), ua = sub3(S.e, S.s), fa = sub3(S.w, S.e), hn = nz(cr(ua, fa)), bend = Math.hypot(...cr(nz(ua), nz(fa)));
    // 腕のねじれ：ひじが曲がる面にそろえる
    const r = S.hz || back; bones.set(m4(b0, basis(ua, [r[0]*.3 + .1, r[1]*.3, 1]), RB[0], S.s), 0); bones.set(m4(b1, basis(fa, r), RB[1], S.e), 16); bones.set(m4(b1, basis(fa, r), RB[1], S.e), 32);
    const u = S.u, z = nz(sub3(r, u.map(v => v*dot(r, u)))), y = cr(z, u); hm.set([...u, 0, ...y, 0, ...z, 0, ...S.w, 1]);
  }
  function use(k, pass, st) { const {p, u} = P[k]; gl.useProgram(p); const t = (n, i, x) => { if (u[n]) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(u[n], i); } }; { t('uSh', 0, pass ? T.knit : shT.t); t('uDp', 1, pass ? T.knit : dpT.t); t('uBg', 2, T.bg); t('uKnit', 3, T.knit); t('uWeave', 4, T.weave); } gl.uniform1f(u.uPass, pass); u.uView && gl.uniform4fv(u.uView, view); u.uTwt && gl.uniform4fv(u.uTwt, st.twist || [0, 0, 0, 0]); u.uRes && gl.uniform2f(u.uRes, W, H); u.uTime && gl.uniform1f(u.uTime, st.time%100);
    if (k === 'body') { gl.uniformMatrix4fv(u['uB[0]'], false, bones); gl.uniform4fv(u.uBody, st.body || [0, 0, 0, 0]); gl.uniform2fv(u.uHead, st.head || [0, 0]); gl.uniform1f(u.uIn, st.tuck || 0); gl.uniform2f(u.uPu, st.push || 0, st.pushB || 0); } if (k === 'coat' && u.uH) { gl.uniformMatrix4fv(u.uH, false, hm); gl.uniform4f(u.uHv, st.relief || 0, 0, 0, 0); } if (k === 'hand') { gl.uniformMatrix4fv(u.uH, false, hm); gl.uniform4f(u.uFg, st.spread || 0, st.curl || 0, Z.S.L < 40 ? 3 : 0, 0); const L = Z.S.L; gl.uniform2f(u.uHid, L > 0 ? L - 2.5 + 5.5*Math.min(1, L/2)*Math.max(0, Math.min(1, (34 - L)/10)) : -99, L > 0 ? L - 48.5 : 99); } }
  const go = m => { gl.bindVertexArray(m.v); gl.drawElements(gl.TRIANGLES, m.n, m.t, 0); };
  function scene(pass, st) { use('body', pass, st); go(mBody); use('hand', pass, st); go(mHand); use('coat', pass, st); const u = P.coat.u, TK = .32; gl.enable(gl.CULL_FACE); gl.uniform1f(u.uOff, TK); gl.uniform1f(u.uSide, 1); gl.cullFace(gl.BACK); go(mCoat); gl.uniform1f(u.uOff, -TK); gl.uniform1f(u.uSide, -1); gl.cullFace(gl.FRONT); go(mCoat); gl.disable(gl.CULL_FACE); gl.uniform1f(u.uOff, 9); gl.uniform1f(u.uSide, 9); go(mRim); }
  return {
    resize(w, h, d) { W = Math.max(2, Math.round(w*d)); H = Math.max(2, Math.round(h*d)); cv.width = W; cv.height = H; const a = w/h, vh = Math.max(112, 60/a)/2, top = a < .5 ? 22 : 19.5, cy = top - vh; view = [0, (cy - CY)/CZ, vh*a/CZ, vh/CZ]; if (dpT) { gl.deleteTexture(dpT.t); gl.deleteFramebuffer(dpT.f); gl.deleteRenderbuffer(dpT.r); } dpT = target(Math.max(2, W >> 1), Math.max(2, H >> 1)); },
    // 画面の点(-1..1)を、z の面の上の場所に
    at(p, z = 12) { const w = CZ - z; return [CX + (view[0] + p[0]*view[2])*w, CY + (view[1] + p[1]*view[3])*w]; }, get cm() { return view[2]*2*CZ; }, get view() { return view; },
    draw(st) {
      sub.run(); skel(); gl.bindBuffer(gl.ARRAY_BUFFER, mCoat.b[0]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sub.P); gl.bindBuffer(gl.ARRAY_BUFFER, mCoat.b[1]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sub.N); gl.bindBuffer(gl.ARRAY_BUFFER, mRim.b[0]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sub.rP); gl.bindBuffer(gl.ARRAY_BUFFER, mRim.b[1]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sub.rN);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE); gl.clearColor(1, 1, 1, 1); for (const [t, p] of [[shT, 1], [dpT, 2]]) { gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.viewport(0, 0, t.w, t.h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); scene(p, st); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.depthMask(false); use('bg', 0, st); gl.bindVertexArray(v0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true); scene(0, st);
    }
  };
};
/* 四角の網を2回割る。どの点がどの点の重みつき平均かを先に作っておき、毎コマは足し算だけにする */
window.CoatSub = (D, Z) => {
  const n0 = D.cv.length/3, nq0 = D.cq.length/4; let Q = Array.from({length: nq0}, (_, i) => [0, 1, 2, 3].map(k => D.cq[i*4 + k])), n = n0, sten = [];
  const [NR, NK] = D.meta.nring, loop = new Uint8Array(n0); for (const r of [D.rr, D.rl]) for (let k = 0; k < NK; k++) loop[r[k]] = 1;
  // 四角のかどごとの、布の上の場所（袖の輪の継ぎ目と、袖ぐりで切れる）
  const rid = new Map(); [D.rr, D.rl].forEach((r, s) => { for (let j = 0; j < NR; j++) for (let k = 0; k < NK; k++) { const v = r[j*NK + k]; if (!rid.has(v)) rid.set(v, []); rid.get(v).push([s, j, k]); } });
  let C = Q.map(q => { const pt = q.map(v => Math.round(D.cu[v*3 + 2]/100)), sl = pt.some(p => p === 1) ? 0 : pt.some(p => p === 2) ? 1 : -1, co = pt.some(p => p === 3); let c;
    if (sl >= 0) { const e = q.map(v => rid.get(v).find(x => x[0] === sl)), wrap = e.some(x => x[2] === 0) && e.some(x => x[2] === NK - 1); c = e.map(x => [(x[2] === 0 && wrap ? NK : x[2])*36/NK, -x[1]*3, 1, 0]); }
    else if (co) { const r = q.map(v => { const i = Array.prototype.indexOf.call(D.co, v), w = D.meta.nco[1]; return [i%w, i/w | 0]; }); c = r.map(x => [(x[0] - 5)*3, x[1]*3, 3, 0]); }
    else c = q.map(v => [D.cu[v*3]/200, D.cu[v*3 + 1]/200, 0, 0]); q.forEach((v, i) => c[i][3] = loop[v]); return c; });
  for (let lv = 0; lv < 2; lv++) {
    const E = new Map(), ek = (a, b) => a < b ? a*1e6 + b : b*1e6 + a, nq = Q.length; Q.forEach((q, f) => { for (let k = 0; k < 4; k++) { const a = q[k], b = q[(k + 1)%4], e = ek(a, b); if (!E.has(e)) E.set(e, {a, b, f: [], i: 0}); E.get(e).f.push(f); } });
    let m = n + nq; for (const e of E.values()) e.i = m++; const rows = Array.from({length: m}, () => new Map()), ad = (r, i, w) => rows[r].set(i, (rows[r].get(i) || 0) + w); Q.forEach((q, f) => q.forEach(v => ad(n + f, v, .25)));
    const vf = Array.from({length: n}, () => []), ve = Array.from({length: n}, () => []); Q.forEach((q, f) => q.forEach(v => vf[v].push(f))); for (const e of E.values()) { ve[e.a].push(e); ve[e.b].push(e); if (e.f.length === 2) { ad(e.i, e.a, .25); ad(e.i, e.b, .25); e.f.forEach(f => Q[f].forEach(v => ad(e.i, v, .0625))); } else { ad(e.i, e.a, .5); ad(e.i, e.b, .5); } }
    for (let v = 0; v < n; v++) { const bd = ve[v].filter(e => e.f.length === 1); if (bd.length) { if (bd.length === 2 && vf[v].length > 1) { ad(v, v, .75); bd.forEach(e => ad(v, e.a === v ? e.b : e.a, .125)); } else ad(v, v, 1); } else { const k = vf[v].length; if (!k) { ad(v, v, 1); continue; } ad(v, v, (k - 3)/k); vf[v].forEach(f => Q[f].forEach(w => ad(v, w, .25/(k*k)))); ve[v].forEach(e => { ad(v, e.a, 1/(k*k)); ad(v, e.b, 1/(k*k)); }); } }
    const nq2 = [], nc = [], md = (a, b) => a.map((x, i) => i === 2 ? x : (x + b[i])/2); Q.forEach((q, f) => { const c = C[f], fc = c[0].map((x, i) => i === 2 ? x : (c[0][i] + c[1][i] + c[2][i] + c[3][i])/4), ei = [0, 1, 2, 3].map(k => E.get(ek(q[k], q[(k + 1)%4])).i), ec = [0, 1, 2, 3].map(k => md(c[k], c[(k + 1)%4])); for (let k = 0; k < 4; k++) { nq2.push([q[k], ei[k], n + f, ei[(k + 3)%4]]); nc.push([c[k], ec[k], fc, ec[(k + 3)%4]]); } });
    const st = new Uint32Array(m + 1); let t = 0; rows.forEach((r, i) => { t += r.size; st[i + 1] = t; }); const id = new Uint16Array(t), w = new Float32Array(t); t = 0; rows.forEach(r => { for (const [i, x] of r) { id[t] = i*3 > 65535 ? 0 : i; w[t++] = x; } }); sten.push({m, st, id, w, out: new Float32Array(m*3)}); Q = nq2; C = nc; n = m;
  }
  // 描く点：布の上の場所がちがうところは、同じ点でも分ける
  const key = new Map(), src = [], U = [], ix = new Uint32Array(Q.length*6); Q.forEach((q, f) => { const v = q.map((p, k) => { const c = C[f][k], s = p + '|' + c[0].toFixed(2) + '|' + c[1].toFixed(2) + '|' + c[2]; if (!key.has(s)) { key.set(s, src.length); src.push(p); U.push(...c); } return key.get(s); }); ix.set([v[0], v[1], v[2], v[0], v[2], v[3]], f*6); });
  // ふち：となりの四角がない辺に、表と裏をつなぐ帯をつける
  const ed = new Map(); Q.forEach((q, f) => { for (let k = 0; k < 4; k++) { const a = q[k], b = q[(k + 1)%4], e = a < b ? a*1e6 + b : b*1e6 + a; ed.has(e) ? ed.set(e, null) : ed.set(e, [a, b, C[f][k], C[f][(k + 1)%4]]); } }); const rs = [], rU = [], rx = []; for (const e of ed.values()) if (e) { const o = rs.length; for (const [v, c] of [[e[0], e[2]], [e[1], e[3]]]) for (const s of [.33, -.33]) { rs.push(v); rU.push(c[0], c[1], c[2], 20 + s); } rx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  const rP = new Float32Array(rs.length*3), rN = new Float32Array(rs.length*3);
  const nn = src.length, P = new Float32Array(nn*3), N = new Float32Array(nn*3), nm = new Float32Array(n*3), fq = Uint16Array.from(Q.flat());
  return {P, N, U: new Float32Array(U), ix, n: nn, rP, rN, rU: new Float32Array(rU), rix: new Uint16Array(rx), run() {
    let I = Z.X; for (const s of sten) { const {m, st, id, w, out} = s; for (let i = 0; i < m; i++) { let x = 0, y = 0, z = 0; for (let t = st[i]; t < st[i + 1]; t++) { const j = id[t]*3, k = w[t]; x += I[j]*k; y += I[j + 1]*k; z += I[j + 2]*k; } out[i*3] = x; out[i*3 + 1] = y; out[i*3 + 2] = z; } I = out; }
    nm.fill(0); for (let q = 0; q < fq.length; q += 4) { const a = fq[q]*3, b = fq[q + 1]*3, c = fq[q + 2]*3, d = fq[q + 3]*3, ux = I[c] - I[a], uy = I[c + 1] - I[a + 1], uz = I[c + 2] - I[a + 2], vx = I[d] - I[b], vy = I[d + 1] - I[b + 1], vz = I[d + 2] - I[b + 2], x = uy*vz - uz*vy, y = uz*vx - ux*vz, z = ux*vy - uy*vx; nm[a] += x; nm[a + 1] += y; nm[a + 2] += z; nm[b] += x; nm[b + 1] += y; nm[b + 2] += z; nm[c] += x; nm[c + 1] += y; nm[c + 2] += z; nm[d] += x; nm[d + 1] += y; nm[d + 2] += z; }
    for (let i = 0; i < nn; i++) { const j = src[i]*3, x = nm[j], y = nm[j + 1], z = nm[j + 2], l = 1/(Math.sqrt(x*x + y*y + z*z) || 1); P[i*3] = I[j]; P[i*3 + 1] = I[j + 1]; P[i*3 + 2] = I[j + 2]; N[i*3] = x*l; N[i*3 + 1] = y*l; N[i*3 + 2] = z*l; }
    for (let i = 0; i < rs.length; i++) { const j = rs[i]*3, x = nm[j], y = nm[j + 1], z = nm[j + 2], l = 1/(Math.sqrt(x*x + y*y + z*z) || 1); rP[i*3] = I[j]; rP[i*3 + 1] = I[j + 1]; rP[i*3 + 2] = I[j + 2]; rN[i*3] = x*l; rN[i*3 + 1] = y*l; rN[i*3 + 2] = z*l; }
  }};
};
