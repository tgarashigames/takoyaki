/* 「この橋は人でできています」の決まり（絵も音も持たない）
   橋は終わらない。次の人の上に片足を下ろす。点は、乗られた人の感想でつく。
   ・おなかの真上、ぎりぎりで足を止めているほど、感想がよくなる（s.g が 0→1）。近いほど早くたまる
   ・でも、もう片方の足で乗っている人のがまんには限りがある。欲ばると、その人が橋から抜けて落ちる
   ・どすんと乗ると苦情。ただし「強めで」と頼む人には、どすんと乗る
   ・くしゃみの出る人は「は、は」のあと、おなかが跳ね上がる。先に乗れば止まる。足を上げてよけてもいい
   80点からの感想が4人つづくと、苦情が1件、取り下げになる。苦情が3件で終わり。進むほど、おなかの動きが大きくなり、がまんが短くなり、くしゃみが増える */
(function(root){
'use strict';
const H0=.34,SHIFT=.72,NEAR=.075,HARD=.7,SOFT=.42,TUYO=.85,PRE=.95;
function make(rnd){
 rnd=rnd||Math.random;
 const s={i:0,h:H0,v:0,st:'aim',t:0,hold:0,lim:99,lv:0,g:0,gap:9,total:0,kujo:0,fallen:0,ren:0,zes:0,ev:[],want:H0,over:false};
 s.drag=h=>{s.want=Math.max(-.3,Math.min(H0,h))};          // 指で決めた足の高さ
 /* i人目がどんな人か。amp=おなかの動きの大きさ rate=呼吸の速さ */
 const W=[];let lastT=0,lastS=0;
 s.who=i=>{while(W.length<=i){const j=W.length,k=j>=30?.34:.14,sn=j===6||(j>6&&j-lastS>2&&rnd()<k),ty=!sn&&(j===3||(j>4&&j-lastT>3&&rnd()<.2));if(sn)lastS=j;if(ty)lastT=j;
   W.push({sn,ty,amp:1+(j>=10?.45:0)+Math.min(.6,j/80),rate:1+Math.min(1,j/55)})}return W[i]};
 s.patience=i=>(.6+4*Math.exp(-i/23))*(i>=20?.85:1)*(.92+.16*rnd())+(s.who(i).sn?1.1:0);
 let s0=99;s.bump=0;s.bv=0;s.pre=false;
 const comp=()=>{s.kujo++};
 const land=(v,forced)=>{const w=s.who(s.i);let r; // r: 感想の種類
  if(forced)r='fall';else if(w.ty)r=v>=TUYO?'tuyo':v>=.5?'n':'yowa';else if(v>HARD)r='h';else if(s.pre)r='tome';else if(v>SOFT)r='n';else r=s.g>=1?'q':s.g>=.45?'s2':'s';
  const pt={fall:0,h:0,tuyo:100,q:100,tome:80,s2:40,s:20,n:10,yowa:10}[r];
  if(r==='h')comp();let tori=false;if(pt>=80){if(++s.ren>=4){s.ren=0;if(s.kujo>0){s.kujo--;tori=true}}}else s.ren=0;if(r==='q')s.zes++;s.total+=pt+(r==='h'||forced?0:10);s.ev.push(['land',s.i,pt,v,r]);if(tori)s.ev.push(['tori',s.i]);
  s.pre=false;s.i++;s.st='shift';s.t=0;s.hold=0;s.lv=0;s.g=0;s.gap=9;s.lim=s.patience(s.i);s0=s.who(s.i).sn?.12+.5*rnd():99;s.bump=s.bv=0;
  if(s.kujo>=3){s.over=true;s.st='end';s.ev.push(['end'])}};
 s.step=(dt,ground,gv)=>{ // ground: 次の人のおなかの動き(m) gv: その速さ
  if(s.over)return;s.t+=dt;
  if(s.i>0&&s.st==='aim'){s.hold+=dt;const k=s.hold/s.lim,lv=k>=.72?2:k>=.45?1:0;if(lv>s.lv){s.lv=lv;s.ev.push(['lv',s.i-1,lv])}
   if(k>=1){s.fallen++;comp();s.ev.push(['fall',s.i-1]);s.h=ground;land(1.1,true);return}}
  if(s.st==='shift'){if(s.t>=SHIFT){s.st='aim';s.t=0;s.h=H0;s.want=H0;s.v=0;s.ev.push(['aim',s.i])}return}
  const u=s.t-s0,b0=s.bump;s.bump=u<0?0:u<PRE?.055*Math.pow(u/PRE,1.5):u<PRE+.07?.055+.075*(u-PRE)/.07:.13*Math.exp(-(u-PRE-.07)*7);s.bv=(s.bump-b0)/Math.max(dt,1e-4);
  if(u>=0&&b0===0&&!s.pre&&u<.1){s.pre=true;s.ev.push(['mae',s.i])}if(u>=PRE&&s.pre){s.pre=false;s.ev.push(['kushami',s.i])}
  ground+=s.bump;gv+=s.bv;
  const o=s.h;s.h+=(s.want-s.h)*Math.min(1,dt*16);const v=(o-s.h)/Math.max(dt,1e-4);s.v+=(v-s.v)*Math.min(1,dt*22);
  s.gap=s.h-ground;
  if(s.gap<=0){s.h=ground;land(Math.max(0,s.v+gv));return}
  if(s.gap<NEAR&&!s.who(s.i).ty){const g0=s.g;s.g=Math.min(1,g0+dt*1.15*Math.pow(1-s.gap/NEAR,1.3));if(g0<.3&&s.g>=.3)s.ev.push(['near',s.i]);if(g0<1&&s.g>=1)s.ev.push(['full',s.i])}};
 return s}
root.HITO={make,H0,SHIFT,NEAR};if(typeof module!=='undefined')module.exports=root.HITO;
})(typeof window!=='undefined'?window:globalThis);
