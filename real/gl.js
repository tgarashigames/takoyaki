/* リアル：家の中の光景を描く。
   光ごとに分けて撮った画像（img/）を、時刻に合わせた強さで足し合わせる。高さの画像で、スクロールしたときに物が立体にずれて見える。
   長さは cm。x=まん中から右、t=上から下。撮影は src/scene.py。新しいゲームを足すときは、撮影に物を足してから OKI に場所を書く
   
   絵は縦に長いので3枚に分けてある（a=玄関から、b=台所の途中から、c=洗面所の先の廊下）。SP で切りかえる。
   （OKI にないゲームは、光景の下に文字の一覧で出る） */
(function(){
'use strict';
const $=id=>document.getElementById(id),ie=$('ie'),cv=$('cv'),WX=150,WT=6640*150/2048,MW=76;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,IMG='real/img/';
const L=TGL.t,items=((window.TG_GAMES||[]).find(g=>g.id==='real')||{items:[]}).items.map(g=>({...g,title:L(g.title),aru:g.aru&&[L(g.aru.join(''))]}));   // ことばは lang.js
/* hit=さわれる所 [左,上,右,下]、fuda=貼り紙のまん中 [x,t,幅,傾き,床の高さ] */
const OKI={
 koishi:{hit:[-26,50,31,86],fuda:[17.6,68,26,-.045,-13]},
 osatsu:{hit:[-31,98,8,122],fuda:[-18.5,117.4,22,.03,0]},
 kotatsu:{hit:[-31,128,31,223],fuda:[-16.5,215.3,26,-.03,1]},
 wrap:{hit:[-20,238,27,295],fuda:[8,290.5,27,.035,8]},
 koori:{hit:[-28,296,31,324],fuda:[14.5,310,29,-.03,8]},
 sode:{hit:[-31,346,31,399],fuda:[-3,394.8,39,.02,8]},
 zipper:{hit:[-32,410,32,483],fuda:[1,478.6,40,-.02,0]}};
/* 絵の置き場所 [上のはしの cm, 高さの cm] */
const KUMI={a:[0,300],b:[3686*150/2048,1802*150/2048],c:[5488*150/2048,1152*150/2048]},SP={b:285,c:5488*150/2048};
const TOKEI={x:17.5,t:108.5,r:5.6,rot:-9*Math.PI/180};

/* ---------- 時刻と光 ---------- */
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const nowH=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60+(d.getSeconds()+d.getMilliseconds()/1e3)/3600};
let off=0;   // 時計を回したぶん（時間）
const hour=()=>((nowH()+off)%24+24)%24;
function light(h){
 const day=ss(5.2,8,h)*(1-ss(13.6,17.9,h)),dusk=ss(15,17.2,h)*(1-ss(17.4,18.8,h)),dawn=ss(4.6,6.2,h)*(1-ss(6.4,8.6,h)),am=ss(6.1,7.8,h)*(1-ss(10.2,13.2,h)),pm=ss(12.6,15.4,h)*(1-ss(16.9,18,h)),lamp=1-ss(5.4,6.8,h)*(1-ss(16.8,18.2,h));
 const low=ss(9.5,6.2,h),sky=[.018+1.35*day+.16*dusk+.25*dawn,.024+1.35*day+.12*dusk+.27*dawn,.05+1.35*day+.17*dusk+.42*dawn];
 return {sky,am:[am*.62,am*(.62-.10*low),am*(.62-.24*low)],pm:[pm*.95,pm*(1.02-.30*ss(15,17.4,h)),pm*(1.15-.65*ss(15,17.4,h))],lamp:[lamp,lamp*.98,lamp*1.02],heat:.75,ex:1.42+.33*lamp*(1-day)+.12*pm}}
const need=l=>['sky','am','pm','lamp'].filter(k=>k==='sky'?l.sky[1]>.06:l[k][1]>.01);

/* ---------- 大きさ ---------- */
let W=0,vis=64,px=6,H=0;   // vis=横に見えている cm、px=1cm の CSS px
function size(){W=document.documentElement.clientWidth;vis=Math.min(WX,Math.max(64,W/8.2));px=W/vis;H=Math.round(WT*px);ie.style.height=H+'px'}
const X=x=>(x+vis/2)*px,T=t=>t*px;
size();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const put=items.filter(g=>OKI[g.id]),rest=items.filter(g=>!OKI[g.id]);
put.sort((a,b)=>OKI[a.id].hit[1]-OKI[b.id].hit[1]).forEach(g=>{const a=document.createElement('a');a.className='mono';a.href=g.url;a.dataset.g=g.id;a.innerHTML=L`${(g.aru||[]).map(esc).join('')} ${esc(g.title)}で遊ぶ`;ie.appendChild(a)});
if(rest.length){$('sonota').hidden=false;$('sonota').innerHTML=rest.map(g=>`<li><a href="${esc(g.url)}" data-g="${esc(g.id)}">${esc(g.title)}</a>　${esc(L(g.lead||g.hook))}</li>`).join('')}
function place(){ie.querySelectorAll('.mono').forEach(a=>{const [l,t,r,b]=OKI[a.dataset.g].hit;a.style.cssText=`left:${X(l)}px;top:${T(t)}px;width:${(r-l)*px}px;height:${(b-t)*px}px`});const r=TOKEI.r+1.8;$('tokei').style.cssText=`left:${X(TOKEI.x-r)}px;top:${T(TOKEI.t-r)}px;width:${2*r*px}px;height:${2*r*px}px`}
place();

/* ゲームへ：さわった物に寄っていって、暗くなって、始まる */
document.addEventListener('click',e=>{const a=e.target.closest('a[data-g]');if(!a)return;window.tgEvent&&tgEvent('select_game',{game_id:a.dataset.g,from:'real'});
 if(still||a.target||!a.classList.contains('mono')||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 e.preventDefault();const [l,t,r]=OKI[a.dataset.g].hit;ie.style.setProperty('--ox',X((l+r)/2)+'px');ie.style.setProperty('--oy',a.offsetTop+a.offsetHeight*.42+'px');ie.classList.add('go');setTimeout(()=>{location.href=a.href},600)});
addEventListener('pageshow',()=>ie.classList.remove('go'));

/* ---------- 描けないときと、読み終わるまでの間は、撮った写真をそのまま敷く ---------- */
const base=small=>{const n=light(hour()).lamp[0]>.5?'night':'day';ie.style.backgroundImage=`url(${IMG+n+(small?'_s':'')}.webp)`;ie.style.backgroundSize=WX*px+'px '+H+'px'};
base(true);
const gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'low-power'});
if(!gl){base(false);addEventListener('resize',()=>{size();place();base(false)});return}

const VS='attribute vec2 a;varying vec2 p;uniform vec4 R;void main(){p=mix(R.xy,R.zw,a);gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}';
/* 光景。p=ページの上の cm。C=見ている位置（まん中の真上）。高い物ほど、まん中から外へずれて見える */
const FS=`precision highp float;varying vec2 p;uniform sampler2D sky,am,pm,lamp,heat,ht;uniform vec3 Ls,La,Lp,Ll;uniform float Lh,ex,K,tw;uniform vec2 tl;uniform vec2 C;uniform vec3 now;
float hgt(vec2 q){return texture2D(ht,vec2(q.x/150.+.5,q.y/${WT})).r*100.-20.;}
float seg(vec2 q,vec2 a,vec2 b,float r0,float r1){vec2 d=b-a;float t=clamp(dot(q-a,d)/dot(d,d),0.,1.);return length(q-a-d*t)-mix(r0,r1,t);}
float hari(vec2 q,float a,float l0,float l1,float r0,float r1){vec2 d=vec2(sin(a),-cos(a));return seg(q,-d*l0,d*l1,r0,r1);}
vec3 tm(vec3 x){x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
void main(){vec2 v=(p-C)*K;float h=43.,f=h-hgt(p-v*h),h0=h,f0=f;
 for(int i=0;i<20;i++){if(f<=0.)break;h0=h;f0=f;h-=3.;f=h-hgt(p-v*h);}
 h=mix(h,h0,clamp(-f/max(f0-f,1e-3),0.,1.));for(int i=0;i<2;i++){float g=h-hgt(p-v*h);h-=g*.6;}
 vec2 q=p-v*h,u=vec2(q.x/tw+.5,(q.y-tl.x)/tl.y);vec3 a=texture2D(sky,u).rgb,b=texture2D(am,u).rgb,c=texture2D(pm,u).rgb,d=texture2D(lamp,u).rgb,e=texture2D(heat,vec2(q.x/150.+.5,q.y/300.)).rgb;
 vec3 L=a*a*.6*Ls+b*b*5.*La+c*c*4.*Lp+d*d*1.2*Ll+e*e*.6*Lh;
 vec2 w=q-vec2(${TOKEI.x},${TOKEI.t});if(dot(w,w)<30.){float o=${TOKEI.rot.toFixed(5)},k=.5*tw/1024.;w=mat2(cos(o),sin(o),-sin(o),cos(o))*w;
  vec2 s=w-vec2(-.16,.20);float sh=min(hari(s,now.x,.8,2.7,.27,.15),hari(s,now.y,1.,4.2,.20,.11));L*=1.-.42*smoothstep(.22,-.1,sh);sh=hari(w-vec2(-.22,.27),now.z,1.2,4.3,.03,.02);L*=1.-.25*smoothstep(.16,-.05,sh);
  float m=min(min(hari(w,now.x,.8,2.7,.27,.15),hari(w,now.y,1.,4.2,.20,.11)),length(w)-.38);L=mix(L,L*vec3(.055,.05,.05),smoothstep(k,-k,m));m=min(hari(w,now.z,1.2,4.4,.07,.035),length(w)-.24);L=mix(L,L*vec3(.80,.07,.04),smoothstep(k,-k,m));}
 gl_FragColor=vec4(tm(L*ex),1.);}`;
/* 貼り紙。白い紙に当たる光（l_*.webp）で照らすので、窓の影も落ちる */
const VL='attribute vec2 a;varying vec2 u,q;uniform vec4 R,F;uniform vec2 C,S;uniform float K;void main(){u=a;vec2 d=(a-.5)*S;q=F.xy+vec2(d.x*cos(F.z)-d.y*sin(F.z),d.x*sin(F.z)+d.y*cos(F.z));vec2 p=(q-C*K*F.w)/(1.-K*F.w);p=(p-R.xy)/(R.zw-R.xy);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}';
const FL=`precision highp float;varying vec2 u,q;uniform sampler2D sky,am,pm,lamp,tx;uniform vec3 Ls,La,Lp,Ll;uniform float ex;
vec3 tm(vec3 x){x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
void main(){vec4 t=texture2D(tx,u);vec2 v=vec2(q.x/150.+.5,q.y/${WT});vec3 a=texture2D(sky,v).rgb,b=texture2D(am,v).rgb,c=texture2D(pm,v).rgb,d=texture2D(lamp,v).rgb;
 vec3 L=a*a*.6*Ls+b*b*5.*La+c*c*4.*Lp+d*d*1.2*Ll;vec3 k=t.a>0.?t.rgb/t.a:vec3(0.);gl_FragColor=vec4(tm(pow(k,vec3(2.2))*L*ex*1.12)*t.a,t.a);}`;
function prog(v,f){const P=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(P,o)}gl.bindAttribLocation(P,0,'a');gl.linkProgram(P);const U={};return {P,u:n=>n in U?U[n]:U[n]=gl.getUniformLocation(P,n)}}
let A,B;try{A=prog(VS,FS);B=prog(VL,FL)}catch(e){console.warn(e);base(false);return}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
function tex(src){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,src instanceof HTMLCanvasElement);if(src)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t}
const kuro=tex(null),pic={},wait={};
const load=n=>wait[n]||(wait[n]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>{pic[n]=tex(i);dirty=true;ok()};i.onerror=()=>{delete wait[n];no(Error(n))};i.src=IMG+n+'.webp'}));
const PRE=()=>vis<=72&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096?'m_':'w_';let pre=PRE();
const want=()=>need(light(hour())).flatMap(k=>[load(pre+k),load(pre+k+'_b'),load(pre+k+'_c'),load('l_'+k)]);

/* ---------- 貼り紙（ラベルライターのテープ）を描く ---------- */
const fuda=[];
function tapes(){const Z=22,F='"Zen Kaku Gothic New",sans-serif';fuda.length=0;
 put.forEach((g,n)=>{const o=OKI[g.id],w=o.fuda[2],c=document.createElement('canvas'),x=c.getContext('2d'),big=2.35,ASO=L`遊ぶ`;let sm=1.75;c.width=(w+2)*Z;
  const text=(g.aru||[g.title]).join(''),m=(t,s)=>{x.font=`700 ${s*Z}px ${F}`;return x.measureText(t).width/Z};let s1=Math.min(big,(w-2)/m(text,1)),w1=m(text,s1)+1.8,w2=m(g.title,sm)+1.5,w3=m(ASO,sm)+1.7;if(w2+w3+.55>w){sm*=(w-3.75)/(w2+w3-3.2);w2=m(g.title,sm)+1.5;w3=m(ASO,sm)+1.7}const h1=s1*1.62,h2=sm*1.72,h=h1+h2+.35;c.height=Math.ceil((h+2)*Z);
  const tape=(l,t,W_,H_,r,bg,fg,str,s)=>{x.save();x.translate((l+W_/2)*Z,(t+H_/2)*Z);x.rotate(r);const a=-W_/2*Z,b=-H_/2*Z;
   x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=.30*Z;x.shadowOffsetY=.12*Z;x.shadowOffsetX=.05*Z;x.fillStyle=bg;x.beginPath();x.roundRect?x.roundRect(a,b,W_*Z,H_*Z,.22*Z):x.rect(a,b,W_*Z,H_*Z);x.fill();x.shadowColor='transparent';
   const gr=x.createLinearGradient(0,b,0,-b);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(.12,'rgba(255,255,255,0)');gr.addColorStop(.88,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.16)');x.fillStyle=gr;x.fill();
   x.fillStyle=fg;x.font=`700 ${s*Z}px ${F}`;x.textAlign='center';x.textBaseline='middle';x.fillText(str,0,s*.04*Z);x.restore()};
  const l0=1+Math.max(0,(w-Math.max(w1,w2+w3+.5))/2);
  tape(l0,1,w1,h1,.004,'#f4f3ee','#161616',text,s1);tape(l0+.15,1+h1+.35,w2,h2,-.008,'#f4f3ee','#161616',g.title,sm);tape(l0+w2+.55,1+h1+.30,w3,h2,.014,'#c81f10','#ffffff',ASO,sm);
  fuda.push({t:tex(c),f:o.fuda,s:[c.width/Z,c.height/Z]})})}

/* ---------- 描く ---------- */
let dirty=true,on=false,t0=0,mx=0,my=0,tx=0,ty=0,sec=-1,drag=false;
function fit(){const d=Math.min(devicePixelRatio||1,2),k=Math.min(d,vis*(2048/WX)*1.15/W,Math.min(6144,gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),gl.getParameter(gl.MAX_TEXTURE_SIZE))/H);cv.width=Math.round(W*k);cv.height=Math.round(H*k);dirty=true}
fit();
function bind(P,n,i,t){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t||kuro);gl.uniform1i(P.u(n),i)}
function draw(){
 const top=ie.getBoundingClientRect().top,vh=innerHeight,h=hour(),l=light(h);let a=Math.max(0,-top-vh*.5),b=Math.min(H,-top+vh*1.5);if(b<=0||a>=H)return;
 /* 夜は電灯がまたたいて点く。昼はふわっと明るくなる */
 const e=still?9:(performance.now()-t0)/1e3,fl=e<.10?.0:e<.16?.75:e<.36?.06:e<.42?.9:e<.55?.25:Math.min(1,.7+(e-.55)*.8),fd=ss(0,1.1,e);
 for(const k of ['sky','am','pm'])l[k]=l[k].map(v=>v*fd);l.lamp=l.lamp.map(v=>v*fl);
 const s=cv.width/W,y0=Math.floor(a*s),y1=Math.ceil(b*s),R=[-vis/2,y0/s/px,vis/2,y1/s/px],C=[mx*26,(-top+vh*.46)/px+my*20],K=still?0:.0013;
 const view=(u,v)=>{gl.viewport(0,cv.height-v,cv.width,v-u);R[1]=u/s/px;R[3]=v/s/px};
 const common=P=>{gl.useProgram(P.P);gl.uniform4fv(P.u('R'),R);gl.uniform2fv(P.u('C'),C);gl.uniform1f(P.u('K'),K);gl.uniform1f(P.u('ex'),l.ex);gl.uniform3fv(P.u('Ls'),l.sky);gl.uniform3fv(P.u('La'),l.am);gl.uniform3fv(P.u('Lp'),l.pm);gl.uniform3fv(P.u('Ll'),l.lamp)};
 gl.disable(gl.BLEND);common(A);bind(A,'heat',4,pic.heat);bind(A,'ht',5,pic.height);gl.uniform1f(A.u('Lh'),l.heat*fd);gl.uniform1f(A.u('tw'),pre==='m_'?MW:WX);
 const S=Math.floor(h*3600%60);gl.uniform3f(A.u('now'),h/12*2*Math.PI,h%1*2*Math.PI,S/60*2*Math.PI);
 const [yb,yc]=['b','c'].map(n=>Math.min(y1,Math.max(y0,Math.round(SP[n]*px*s))));
 for(const [n,u,v] of [['a',y0,yb],['b',yb,yc],['c',yc,y1]]){if(v<=u)continue;view(u,v);gl.uniform4fv(A.u('R'),R);gl.uniform2fv(A.u('tl'),KUMI[n]);['sky','am','pm','lamp'].forEach((k,i)=>bind(A,k,i,pic[pre+k+(n==='a'?'':'_'+n)]));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 view(y0,y1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);common(B);['sky','am','pm','lamp'].forEach((k,i)=>bind(B,k,i,pic['l_'+k]));
 for(const f of fuda){gl.uniform4f(B.u('F'),f.f[0],f.f[1],f.f[3],f.f[4]);gl.uniform2fv(B.u('S'),f.s);bind(B,'tx',4,f.t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
}
function frame(){requestAnimationFrame(frame);if(!on||document.hidden)return;
 if(back&&!drag){const k=Math.min(1,(performance.now()-back)/1500);if(k>=0){off=off0*(1-ss(0,1,k));dirty=true;if(k>=1){off=0;back=0}}}
 if(Math.abs(tx-mx)+Math.abs(ty-my)>.002){mx+=(tx-mx)*.09;my+=(ty-my)*.09;dirty=true}
 const s=Math.floor(Date.now()/1e3);if(s!==sec){sec=s;dirty=true;aria()}
 if(performance.now()-t0<1300)dirty=true;
 if(dirty){dirty=false;draw()}}
addEventListener('scroll',()=>{dirty=true},{passive:true});
let rw=W;addEventListener('resize',()=>{dirty=true;if(document.documentElement.clientWidth===rw)return;size();rw=W;place();fit();const p=PRE();if(p!==pre){pre=p;want()}});
if(!still){addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}},{passive:true});
 let g0=null;addEventListener('deviceorientation',e=>{if(e.gamma==null)return;if(!g0)g0=[e.gamma,e.beta];g0[0]+=(e.gamma-g0[0])*.01;g0[1]+=(e.beta-g0[1])*.01;tx=Math.max(-.5,Math.min(.5,(e.gamma-g0[0])/40));ty=Math.max(-.5,Math.min(.5,(e.beta-g0[1])/40))})}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=false;ie.classList.remove('on');base(false)});

/* ---------- 目覚まし時計：回すと時間が動く。はなしてしばらくすると、いまの時刻へ戻る ---------- */
const tk=$('tokei');let pa=0,back=0,off0=0,ac=null,lastTick=0;
function aria(){const h=hour();tk.setAttribute('aria-valuenow',h.toFixed(1));tk.setAttribute('aria-valuetext',L`${Math.floor(h)}時${Math.floor(h%1*60)}分`)}
function kachi(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const n=ac.createBufferSource(),b=ac.createBuffer(1,600,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<600;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/45);n.buffer=b;const f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=3400;f.Q.value=2.5;g.gain.value=.22;n.connect(f).connect(g).connect(ac.destination);n.start()}catch(e){}}
function turn(d){off+=d;dirty=true;want();['sky','am','pm','lamp'].forEach(k=>{[pre+k,pre+k+'_b',pre+k+'_c','l_'+k].forEach(n=>load(n).catch(()=>{}))});const n=Math.floor(hour()*4);if(n!==lastTick){lastTick=n;kachi()}aria()}
const hold=()=>{off=((off+12)%24+24)%24-12;off0=off;back=performance.now()+7000};
const ang=e=>{const r=tk.getBoundingClientRect();return Math.atan2(e.clientX-r.left-r.width/2,r.top+r.height/2-e.clientY)};
tk.addEventListener('pointerdown',e=>{if(e.button)return;drag=true;back=0;pa=ang(e);tk.setPointerCapture(e.pointerId)});
tk.addEventListener('pointermove',e=>{if(!drag)return;const a=ang(e);let d=a-pa;d-=Math.round(d/2/Math.PI)*2*Math.PI;pa=a;turn(d/2/Math.PI*12)});
const up=()=>{if(drag){drag=false;hold()}};tk.addEventListener('pointerup',up);tk.addEventListener('pointercancel',up);
tk.addEventListener('keydown',e=>{const d={ArrowRight:.5,ArrowUp:.5,ArrowLeft:-.5,ArrowDown:-.5}[e.key];if(!d)return;e.preventDefault();turn(d);hold()});

/* ---------- 始める ---------- */
const font=document.fonts&&document.fonts.load?Promise.race([document.fonts.load('700 40px "Zen Kaku Gothic New"',L`遊ぶ`+put.map(g=>g.title+(g.aru||[]).join('')).join('')),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve();
Promise.all([load('height'),load('heat'),font,...want()]).then(()=>{tapes();on=true;t0=performance.now();ie.classList.add('on');requestAnimationFrame(frame)}).catch(e=>{console.warn(e);base(false)});
if(/^(localhost|127\.)/.test(location.hostname))window.__r={at:h=>{off=h-nowH();back=0;t0=-1e4;return Promise.all(want()).then(()=>{dirty=true})},light};
})();
