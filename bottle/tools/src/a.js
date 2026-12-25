/* 「瓶の中の、この部屋」
   Above, a ship's cabin with one side open and you in it. Below, your two hands with a bottle; inside the bottle is the same cabin.
   Everything is drawn once, straight to the screen: no picture passes, no added grain, and nothing is drawn while nothing moves.
   One state (S) and one skeleton drive every copy, so they can never disagree.
   All lighting is worked out in "room space" (metres, floor centre at 0,0,0), which is why a copy 1/26 the size
   needs nothing of its own except the matrix that says where it is.
   The models, light maps and body are made by the scripts in tools/ (see tools/README.md). */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const $=i=>document.getElementById(i),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const W=1.8,H=2.7,HOLE=.33,K26=26,SC=1/K26,MOUTH=3.92,RAD=Math.PI/180;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,manual=location.hash==='#manual';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,ease=k=>k*k*(3-2*k),sstep=(a,b,x)=>ease(clamp((x-a)/(b-a),0,1));
const cv=$('view'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.autoClear=false;R.toneMapping=THREE.NoToneMapping;R.info.autoReset=false;

/* ---------- state ---------- */
const fresh=()=>({lit:0,wall:0,vw:0,x:.05,z:.55,yaw:2.7,look:-.05,have:1,hold:1,lidO:0,
 roll:0,pitch:0,vr:0,vp:0,tr:0,tp:0,trunk:{z:1.38,v:0},shelf:{x:0,v:0},chair:{x:.72,v:0},ball:{x:1.35,v:0},lampR:0,lampP:0,lvr:0,lvp:0,
 found:0,key:null,ins:0,door:0,jug:'room',cork:1,lid:0,level:0,goal:0,flow:0,wr:0,wp:0,wvr:0,wvp:0,
 dl:{trunk:[0,0,0],desk:[0,0,0],bed:[0,0,0,0]},ul:{trunk:0,desk:0,bed:0},dr:{desk:0,bed:0},wax:1,melt:0,cab:0,lever:0,shut:0,sq:'',btn:'hand',bt:0,paper:'room',pp:null,lamp1:0,peer:0,
 drop:null,dropIn:6,sunk:0,rise:0,top:0,full:0,flip:0,over:0,fin:0,shake:0,flash:0,done:false,end:null,secs:0,seen:{}});
let S=fresh(),playing=false,T=0;

