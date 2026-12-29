/* つぎたしコースターの乗りもの：車両、3人の乗客（とうがらし・部長・おばあちゃん）、
   レールの先で働く職人、乗客が落とす「落とし物」の絵。すべて図形。
   車両の絵の座標：レールの上のまん中が (0,0)、上がマイナス、右が前。車体の幅は34。 */
(()=>{
const INK='#2a1630',RED='#ef3b2d',YEL='#ffd23f',BLU='#2e7de0',GRN='#3fb35a',PNK='#ff6fa8',SK='#f7c9a0';
let X=null;
const fs=(col,w)=>{if(col){X.fillStyle=col;X.fill()}if(w!==0){X.strokeStyle=INK;X.lineWidth=w||2;X.stroke()}};
const P=(a,col,w)=>{X.beginPath();for(let i=0;i<a.length;i+=2)i?X.lineTo(a[i],a[i+1]):X.moveTo(a[0],a[1]);X.closePath();fs(col,w)};
const C=(x,y,r,col,w)=>{X.beginPath();X.arc(x,y,r,0,7);fs(col,w)};
const E=(x,y,a,b,col,w,ro)=>{X.beginPath();X.ellipse(x,y,a,b,ro||0,0,7);fs(col,w)};
const R=(x,y,w,h,col,s,r)=>{X.beginPath();if(r&&X.roundRect)X.roundRect(x,y,w,h,r);else X.rect(x,y,w,h);fs(col,s)};
const L=(a,col,w)=>{X.beginPath();for(let i=0;i<a.length;i+=2)i?X.lineTo(a[i],a[i+1]):X.moveTo(a[0],a[1]);X.strokeStyle=col||INK;X.lineWidth=w||2;X.stroke()};
const Q=(d,col,w)=>{const p=new Path2D(d);if(col){X.fillStyle=col;X.fill(p)}if(w!==0){X.strokeStyle=INK;X.lineWidth=w||2;X.stroke(p)}};
const T=(s,x,y,z,col)=>{X.font=`${z}px "Dela Gothic One","Hiragino Kaku Gothic StdN",sans-serif`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=col;X.fillText(s,x,y)};
const on=(c,f)=>{const o=X;X=c;c.save();c.lineJoin='round';c.lineCap='round';try{f()}finally{c.restore();X=o}};
const limb=(a,col,w)=>{L(a,INK,w+2.6);L(a,col,w)};

/* 顔の部品。m：0ふつう 1よろこぶ 2こわい 3黒こげ 4気絶 5退屈 */
function eyes(m,x1,x2,y,r,t){
 if(m===4){for(const x of [x1,x2]){L([x-r*.7,y-r*.7,x+r*.7,y+r*.7],INK,1.5);L([x+r*.7,y-r*.7,x-r*.7,y+r*.7],INK,1.5)}return}
 if(m===5){for(const x of [x1,x2]){E(x,y,r,r*.9,'#fff',1.2);E(x,y+r*.2,r*.45,r*.4,INK,0);X.beginPath();X.arc(x,y,r*1.05,Math.PI,0);X.fillStyle=INK;X.fill()}return}
 const k=m===2?1.3:1,sh=m===2?Math.sin(t*47)*.5:0;for(const x of [x1,x2]){C(x,y,r*k,'#fff',1.3);C(x+(m===2?sh:r*.28),y+(m===2?0:r*.1),r*(m===2?.3:.52),INK,0)}}
function mouth(m,x,y,s,t){
 if(m===1){X.beginPath();X.arc(x,y-s*.3,s*1.1,0,Math.PI);X.closePath();fs('#8a1f2a',1.3);X.beginPath();X.arc(x,y+s*.35,s*.5,Math.PI,0);X.fillStyle='#ff8a8a';X.fill()}
 else if(m===2){E(x,y+s*.2,s*(.8+.1*Math.sin(t*31)),s*1.25,'#8a1f2a',1.3);E(x,y+s*.9,s*.45,s*.4,'#ff8a8a',0);R(x-s*.5,y-s*.95,s,s*.4,'#fff',0)}
 else if(m===4){E(x,y,s*.7,s*.6,'#8a1f2a',1.3);E(x+s*.5,y+s*.8,s*.5,s*.75,'#ff8a8a',1.1)}
 else if(m===5)L([x-s*.8,y,x+s*.8,y],INK,1.4);
 else{X.beginPath();X.arc(x,y-s*.5,s,.25,Math.PI-.25);X.strokeStyle=INK;X.lineWidth=1.4;X.stroke()}}
/* 腕：よろこぶとバンザイ、こわいとじたばた */
function arms(m,x,y,col,hand,t,i){
 const f=Math.sin(t*(m===2?24:7)+i*2)*(m===2?5:1.5);
 if(m===1){limb([x-6,y,x-11,y-9,x-10+f*.4,y-19],col,3);limb([x+6,y,x+11,y-9,x+11+f*.4,y-19],col,3);C(x-10+f*.4,y-20,2.6,hand,1.4);C(x+11+f*.4,y-20,2.6,hand,1.4)}
 else if(m===2){limb([x-6,y,x-13,y-6+f],col,3);limb([x+6,y,x+13,y-6-f],col,3);C(x-14.5,y-7.5+f,2.6,hand,1.4);C(x+14.5,y-7.5-f,2.6,hand,1.4)}
 else if(m===4){limb([x+7,y+1,x+14,y+7],col,3);C(x+14.5,y+9,2.6,hand,1.4)}
 else{limb([x+4,y+2,x+10,y+3],col,3);C(x+11.5,y+2.5,2.6,hand,1.4)}}

/* 先頭：とうがらし */
function chili(m,t,w){const blk=m===3,b=blk?'#3a2c2c':'#ee2a24',d=blk?'#241a1c':'#b3142a',lean=w*2.5;
 X.save();X.translate(0,-16);arms(m,0,-5,b,'#fff',t,0);
 Q(`M-9 3Q-13 -14 -8 -22Q0 -28 8 -22Q13 -13 9 3Z`,b,2);Q('M5 3Q9.5 -12 5 -23Q8 -22 9 -19Q11.5 -10 8.2 3Z',d,0);if(!blk)E(-6.2,-13,1.4,5,'rgba(255,255,255,.75)',0,.08);
 X.save();X.translate(0,-22);X.rotate(-w*.35);limb([0,-2,-1-lean*.4,-7,1.5-lean*1.5,-11],blk?'#444':'#2f9a4c',2.6);Q('M-9.8 2Q-9 -6 0 -6Q9 -6 9.8 2L6 -.5L3.2 3L0 0L-3.2 3L-6 -.5Z',blk?'#4a4444':'#3fb35a',1.8);X.restore();
 eyes(m,-1.4,5,-13,2.9,t);mouth(m,2,-6,2.7,t);if(m===2)Q(`M-9 ${-19}Q-12 -14 -9 -13.4Q-6.4 -14 -9 -19Z`,'#9fdcff',1);X.restore()}
/* まん中：部長。速いとかつらが浮き、やがて飛んでいく */
function bucho(m,t,w,wig){const blk=m===3,s=blk?'#4a3a36':SK;
 X.save();X.translate(0,-16);Q('M-9 3Q-10 -8 -5 -9L5 -9Q10 -8 9 3Z',blk?'#2c2830':'#3f4f86',1.8);P([-3.4,-9,3.4,-9,0,-2],'#fff',1.1);
 {const fx=-w*13,fy=-w*5+Math.sin(t*20)*w*1.6;Q(`M-1.6 -8L1.6 -8L${1.4+fx*.5} ${-2+fy*.5}L${.4+fx} ${3+fy}L${-2+fx*.6} ${-1+fy*.5}Z`,YEL,1.2)}
 arms(m,0,-5,blk?'#2c2830':'#3f4f86',s,t,1);C(0,-17,8.6,s,1.8);
 if(wig<2){Q('M-8.4 -19Q-7.6 -14 -8.8 -13L-6.4 -14.5L-6 -19Z','#4a4048',0);
  X.save();X.translate(-1-wig*5,-23-wig*7+(wig>0?Math.sin(t*26)*1.2:0));X.rotate(-wig*.55);Q('M-9 5Q-10.5 -5 0 -5.4Q10.5 -5 9.4 3.4Q6 -1.6 2 .8Q-3 -2 -9 5Z',blk?'#1c1618':'#2b2230',1.6);X.restore()}
 else{E(-2,-22.4,2.6,1.5,'rgba(255,255,255,.9)',0,-.4);L([-8,-20,-10,-24],INK,1.1);L([-8.4,-18,-12,-20],INK,1.1)}
 const g=m!==4&&m!==3;eyes(m,-.6,5,-17.4,2.4,t);if(g){X.strokeStyle=INK;X.lineWidth=1.2;X.strokeRect(-3.8,-20.4,5.6,5.4);X.strokeRect(2.8,-20.4,5.4,5.4)}mouth(m,2.2,-11.4,2.2,t);X.restore()}
/* うしろ：おばあちゃん。何が起きても湯のみをはなさない */
function baba(m,t,w){const blk=m===3,s=blk?'#4a3a36':'#f3cfae',h=blk?'#2a2428':'#e8e6ee';
 X.save();X.translate(0,-16);Q('M-9 3Q-10 -7 -5 -8.6L5 -8.6Q10 -7 9 3Z',blk?'#2c2830':'#9a6ad0',1.8);P([-4,-8.6,4,-8.6,0,-3],'#fff',1.1);
 C(-7,-25,4.6,h,1.8);C(0,-16.6,8.6,s,1.8);Q('M-8.8 -14Q-10 -26 0 -25.6Q9 -26 8.8 -17.4Q4 -22.6 -1 -21.4Q-6 -20 -8.8 -14Z',h,1.5);
 if(m===4)eyes(4,-.8,5,-16.4,2.2,t);else{X.strokeStyle=INK;X.lineWidth=1.5;for(const x of [-1,5]){X.beginPath();X.arc(x,-15.6,2.1,Math.PI*1.1,Math.PI*1.9);X.stroke()}}
 E(-3.6,-12.6,1.7,1,'#ff9a9a',0);E(7,-12.6,1.5,1,'#ff9a9a',0);X.beginPath();X.arc(2,-12.6,2,.2,Math.PI-.2);X.strokeStyle=INK;X.lineWidth=1.3;X.stroke();
 limb([5,-4,11,-6],blk?'#2c2830':'#9a6ad0',2.8);R(8.6,-13,6,7.6,'#7ab87a',1.5,1.4);C(10.6,-5.6,2.1,s,1.2);
 if(!blk){X.save();X.globalAlpha*=.75;X.beginPath();X.moveTo(11.4,-15);X.quadraticCurveTo(13.4-w*6,-18,11.2-w*9,-21+Math.sin(t*3));X.strokeStyle='#fff';X.lineWidth=1.6;X.stroke();X.restore()}X.restore()}

/* 正面の顔と、うしろ姿（3Dの乗車映像用）。座席の上のまん中が (0,0)、頭のてっぺんは -34 くらい */
const both=f=>{for(const s of [-1,1])f(s)};
function handsUp(m,col,hand,t,i){both(s=>{const f=Math.sin(t*(m===2?23:8)+i*2+s)*(m===2?3:1.4);if(m===1||m===2){limb([s*8,-7,s*15,-13,s*(14.5+f*.4),-25+f*.5],col,3.6);C(s*(14.5+f*.4),-27+f*.5,3.3,hand,1.6);for(const k of [-1,0,1])L([s*(14.5+f*.4)+k*2.1,-28.5+f*.5,s*(14.5+f*.4)+k*2.8,-32+f*.5],INK,2.6),L([s*(14.5+f*.4)+k*2.1,-28.5+f*.5,s*(14.5+f*.4)+k*2.8,-32+f*.5],hand,1.4)}else if(m!==4){limb([s*8,-7,s*12,-2,s*8,1],col,3.4);C(s*7.5,1,2.9,hand,1.5)}})}
function face(m,y,gap,r,t,w){eyes(m,-gap,gap,y,r,t);const s=r*(m===2?1.35:1);mouth(m,0,y+r*2.7,s,t);if(m===2){X.fillStyle='#bfe8ff';both(q=>{const u=(t*2.2+(q>0?.5:0))%1;X.globalAlpha=1-u;E(q*(gap+r+1+u*7),y+u*-9-w*3,1.3,2.4,'#9fdcff',.8,q*.6);X.globalAlpha=1})}}
function front(c,i,o){on(c,()=>{const m=o.mood,t=o.t+i*1.3,w=o.wind||0,g=o.wig||0,blk=m===3,B2='#3a2c2c',jy=m===2?Math.sin(t*41)*.7:m===1?-Math.abs(Math.sin(t*8))*1.6:m===4?2:0;X.translate(0,jy);if(m===4)X.rotate(.22);
 if(i===0){const b=blk?B2:'#ee2a24';handsUp(m,b,'#fff',t,0);Q('M-11 3Q-15 -13 -11 -21Q0 -29 11 -21Q15 -13 11 3Z',b,2);if(!blk){Q('M6 3Q11 -10 8 -22Q10 -21.6 11 -20Q14 -12 10.4 3Z','#c01c2a',0);E(-9.6,-14,1.5,5,'rgba(255,255,255,.8)',0,.1)}
  X.save();X.translate(0,-22);limb([0,-2,Math.sin(t*9)*w*2,-8,2+Math.sin(t*9)*w*5,-12],blk?'#444':'#2f9a4c',3);Q('M-12.4 3Q-11 -6 0 -6.6Q11 -6 12.4 3L8 .4L4 4L0 1L-4 4L-8 .4Z',blk?'#4a4444':GRN,1.9);X.restore();face(m,-13,4.6,3.6,t,w);if(!blk&&m!==4)both(s=>E(s*8.6,-8,1.8,1.1,'#ff9a8a',0))}
 else if(i===1){const s=blk?'#4a3a36':SK,cl=blk?'#2c2830':'#3f4f86';handsUp(m,cl,s,t,1);Q('M-12 3Q-13 -8 -6 -9.4L6 -9.4Q13 -8 12 3Z',cl,1.9);P([-4,-9.4,4,-9.4,0,0],'#fff',1.1);{const f=Math.sin(t*22)*w*4;Q(`M-1.8 -8.6L1.8 -8.6L${3+f} ${-3-w*4}L${f*1.6} ${2-w*12}L${-3+f} ${-3-w*4}Z`,YEL,1.3)}
  both(q=>E(q*9.6,-17,2,2.8,s,1.5));C(0,-18,9.6,s,1.9);Q('M-9.6 -20Q-9.4 -15 -9.8 -13.6L-7.4 -16L-7 -21Z','#4a4048',0);Q('M9.6 -20Q9.4 -15 9.8 -13.6L7.4 -16L7 -21Z','#4a4048',0);
  if(g<2){X.save();X.translate(g*3,-24-g*9+(g>0?Math.sin(t*26)*1.4:0));X.rotate(g*.35+(g>0?Math.sin(t*19)*.08:0));Q('M-10.6 5Q-12 -6 0 -6.6Q12 -6 10.6 5Q8 -1 3 .6Q-3 1.6 -6 -.6Q-9 1 -10.6 5Z',blk?'#1c1618':'#2b2230',1.7);X.restore()}else{E(-3,-25,3.4,1.6,'rgba(255,255,255,.95)',0,-.3);const u=(t*1.4)%1;if(u<.4){L([4,-27.5,4,-31.5],'#fff',1.3);L([2,-29.5,6,-29.5],'#fff',1.3)}}
  face(m,-18,3.8,2.7,t,w);if(m!==4&&m!==3){X.strokeStyle=INK;X.lineWidth=1.4;both(q=>X.strokeRect(q*3.9-3.2,-21.2,6.4,6));L([-.8,-18.6,.8,-18.6],INK,1.3)}}
 else{const s=blk?'#4a3a36':'#f3cfae',hr=blk?'#2a2428':'#e8e6ee',cl=blk?'#2c2830':'#9a6ad0';for(const [x,y,r] of [[-8.4,-21,5],[8.4,-21,5],[-5,-27,5.4],[5,-27,5.4],[0,-29,5.4]])C(x,y-w*1.5*Math.abs(Math.sin(t*11+x)),r,hr,1.9);Q('M-12 3Q-13 -7 -6 -9L6 -9Q13 -7 12 3Z',cl,1.9);P([-4.4,-9,4.4,-9,0,-2],'#fff',1.1);C(0,-17,9.4,s,1.9);Q('M-9.4 -17Q-10 -27 0 -27Q10 -27 9.4 -17Q6 -23.4 0 -22.6Q-6 -23.4 -9.4 -17Z',hr,1.5);
  if(m===4)eyes(4,-3.8,3.8,-16.6,2.4,t);else{X.strokeStyle=INK;X.lineWidth=1.7;both(q=>{X.beginPath();X.arc(q*3.9,-15.6,2.5,PI_*1.1,PI_*1.9);X.stroke()})}both(q=>E(q*6.6,-12.8,2,1.2,'#ff9a9a',0));X.beginPath();X.arc(0,-13.2,2.8,.25,PI_-.25);X.strokeStyle=INK;X.lineWidth=1.5;X.stroke();both(q=>L([q*5,-11,q*6.4,-10],INK,.7));
  both(q=>limb([q*9,-5,q*8,-1,q*4,-2],cl,3.2));R(-4.4,-8,8.8,8.6,'#7ab87a',1.7,1.6);T($L`茶`,0,-3.4,5,'#fff');both(q=>C(q*4.8,-2,2.3,s,1.3));if(!blk)for(const q of [-1.6,1.6]){X.save();X.globalAlpha*=.75;X.beginPath();X.moveTo(q,-9.4);X.quadraticCurveTo(q+2,-12,q+Math.sin(t*3+q)*1.6,-15);X.strokeStyle='#fff';X.lineWidth=1.5;X.stroke();X.restore()}}
})}
function back(c,i,o){on(c,()=>{const m=o.mood,t=o.t+i*1.3,w=o.wind||0,g=o.wig||0,blk=m===3,jy=m===2?Math.sin(t*41)*.7:m===1?-Math.abs(Math.sin(t*8))*1.6:0;X.translate(0,jy);
 if(i===0){const b=blk?'#3a2c2c':'#ee2a24';handsUp(m,b,'#fff',t,0);Q('M-11 3Q-15 -13 -11 -21Q0 -29 11 -21Q15 -13 11 3Z',b,2);if(!blk)Q('M6 3Q11 -10 8 -22Q10 -21.6 11 -20Q14 -12 10.4 3Z','#c01c2a',0);X.save();X.translate(0,-22);limb([0,-2,Math.sin(t*9)*w*2,-8,2+Math.sin(t*9)*w*5,-12],'#2f9a4c',3);Q('M-12.4 3Q-11 -6 0 -6.6Q11 -6 12.4 3L8 .4L4 4L0 1L-4 4L-8 .4Z',blk?'#4a4444':GRN,1.9);X.restore()}
 else if(i===1){const s=SK,cl='#3f4f86';handsUp(m,cl,s,t,1);Q('M-12 3Q-13 -8 -6 -9.4L6 -9.4Q13 -8 12 3Z',cl,1.9);both(q=>E(q*9.6,-17,2,2.8,s,1.5));C(0,-18,9.6,s,1.9);Q('M-9.4 -17Q-9 -9.6 0 -9Q9 -9.6 9.4 -17Q0 -14 -9.4 -17Z','#4a4048',0);if(g<2){X.save();X.translate(0,-23-g*9);Q('M-10.4 7Q-12 -6 0 -6.6Q12 -6 10.4 7Q0 3 -10.4 7Z','#2b2230',1.7);X.restore()}else E(-3,-24,3.4,1.7,'rgba(255,255,255,.95)',0,-.3);const f=Math.sin(t*22)*w*3;if(w>.3)Q(`M-1.6 -9L1.6 -9L${4+f} ${-13}L${8+f} -19L${3+f} -16Z`,YEL,1.2)}
 else{const hr='#e8e6ee',cl='#9a6ad0';Q('M-12 3Q-13 -7 -6 -9L6 -9Q13 -7 12 3Z',cl,1.9);C(0,-17,9.4,'#f3cfae',1.9);for(const [x,y,r] of [[-7,-17,5],[7,-17,5],[-7,-23,5.4],[7,-23,5.4],[0,-15,5.4],[0,-27,6]])C(x,y,r,hr,1.7);C(0,-21,6.6,hr,0);const q=m===2||m===1?1:0;if(q){limb([9,-6,14,-14,13,-22],cl,3.2);R(9.4,-31,7.4,8,'#7ab87a',1.6,1.5)}}
})}

const PI_=Math.PI;
const COL=[[RED,'#a81c26',$L`とう`],[YEL,'#d08a1a',$L`がら`],[BLU,'#1c4a9c',$L`し号`]];
/* c：描く先。idx：0が先頭。o：{mood,t,wind 0〜1,wig 0〜1／2ならもう無い,ghost} */
function car(c,idx,o){on(c,()=>{const [col,dk,tx]=COL[idx],m=o.mood,blk=m===3,w=o.wind||0;
 /* 座席の背 */
 Q('M-15 -10L-17 -25Q-16 -29 -12 -28L-9 -11Z',blk?'#2a2428':'#7a2f52',1.8);
 const jy=m===2?Math.sin(o.t*41+idx)*.7:m===1?-Math.abs(Math.sin(o.t*8+idx))*1.6:0;
 X.save();X.translate(0,jy);[chili,bucho,baba][idx](m,o.t+idx*1.3,w,o.wig||0);X.restore();
 /* 車体：前がまるい、つやのあるおけ */
 const b=blk?'#3a3030':col,k=blk?'#241c20':dk;
 if(idx===0)Q('M-17 -17Q-17 -19 -14 -18L9 -16Q22 -15 23 -6Q23 -2 18 -2L-14 -2Q-17 -2 -17 -6Z',b,2.4);else Q('M-17 -17Q-17 -19 -14 -18L13 -18Q17 -18 17 -14L17 -6Q17 -2 13 -2L-13 -2Q-17 -2 -17 -6Z',b,2.4);
 Q(idx===0?'M-15.8 -8L22 -8Q22 -3.2 18 -3.2L-14 -3.2Q-15.8 -3.2 -15.8 -6Z':'M-15.8 -8L15.8 -8L15.8 -6Q15.8 -3.2 13 -3.2L-13 -3.2Q-15.8 -3.2 -15.8 -6Z',k,0);
 L([-13,-15.4,8,-14.4],'rgba(255,255,255,.75)',2);
 if(!blk)T(tx,-2,-9.4,7,idx===1?INK:'#fff');
 if(idx===0){C(18.5,-8.6,3.1,'#fff6c0',1.6);if(!blk){X.save();X.globalAlpha*=.22;P([21,-9,62,-20,62,6],'#fff3b0',0);X.restore()}}
 else L([17,-5,23,-5],INK,2.6);
 for(const x of [-9.5,9.5]){C(x,-1,4.1,INK,0);C(x,-1,2,'#c8c0d0',0);const a=o.t*o.spin||0;L([x,-1,x+Math.cos(a)*2.4,-1+Math.sin(a)*2.4],INK,1)}
})}

/* レールの先の職人。m：0待つ 1トントン 2あわてる 3万歳 */
function worker(c,m,t){on(c,()=>{const hit=m===1?Math.max(0,Math.sin(t*26)):0,j=m===2?Math.sin(t*30)*1.2:0;X.translate(j,0);
 limb([-3,0,-3,-6],'#4a5a8a',3);limb([3,0,3,-6],'#4a5a8a',3);Q('M-6 -5L-5 -15L5 -15L6 -5Z','#ff9a3c',1.8);L([-3,-15,-3,-5],'#fff3a0',1.6);L([3,-15,3,-5],'#fff3a0',1.6);
 if(m===2){limb([-5,-13,-11,-21+j],'#ff9a3c',2.8);limb([5,-13,11,-21-j],'#ff9a3c',2.8)}
 else if(m===3){limb([-5,-13,-9,-23],'#ff9a3c',2.8);limb([5,-13,9,-23],'#ff9a3c',2.8)}
 else{limb([-5,-13,-8,-7],'#ff9a3c',2.8);X.save();X.translate(5,-13);X.rotate(-1.1+hit*1.5);limb([0,0,8,0],'#ff9a3c',2.8);L([8,3,8,-9],'#8a5a32',2.4);R(4.6,-13,7,5,'#8a94a8',1.4,1);X.restore()}
 C(0,-20,6,SK,1.8);eyes(m===2?2:0,-1,3.6,-20,1.7,t);Q('M-2 -17Q1.4 -19 4.8 -17Q1.4 -15.6 -2 -17Z',INK,0);if(m===2)E(1.4,-15.6,1.6,1.8,'#8a1f2a',1);
 Q('M-7 -22Q-7 -29.4 0 -29.4Q7 -29.4 7 -22L10 -21.4L-7 -21.4Z',YEL,1.8);L([-.4,-29,-.4,-24],'#d08a1a',1.6)})}

/* 落とし物。get：落とす条件のヒント、say：園長のことば、r：珍しさ（なし＝ノーマル、1＝レア、2＝激レア、3＝幻）、
   any：条件はなく、技を決めたときにたまに落ちる（出やすさは index.html の tryDrop） */
const A0=$L`技を決めると、たまに落ちる`,A1=$L`めったに落ちない`,A2=$L`まず落ちない`,A3=$L`あるかどうかも、分からない`;
const IT=[
{id:'zura',name:$L`部長のかつら`,get:$L`時速300km以上を出す`,say:$L`当園では、初めから見なかったことにします。`,d(){Q('M-10 6Q-13 -7 0 -8Q13 -7 10.6 5Q7 -2 2 1Q-4 -3 -10 6Z','#2b2230',1.8);Q('M-6 -2Q-3 -5.4 2 -5','',1.4);L([-6,-2,-2,-5,3,-5],'#7a6a88',1.5)}},
{id:'ireba',name:$L`入れ歯`,get:$L`宙返りをする`,say:$L`落とした方だけ、本日のおせんべいが無料です。`,d(){Q('M-10 -2Q-9 -9 0 -9Q9 -9 10 -2Q6 -5 0 -5Q-6 -5 -10 -2Z',PNK,1.7);Q('M-10 3Q-8 10 0 10Q8 10 10 3Q5 6 0 6Q-5 6 -10 3Z',PNK,1.7);for(let i=-2;i<=2;i++){R(i*3.4-1.6,-4.6,3.2,4,'#fff',1,1);R(i*3.4-1.6,1.4,3.2,4,'#fff',1,1)}}},
{id:'yunomi',name:$L`おばあちゃんの湯のみ`,get:$L`宙返りを2回つづける`,say:$L`中身は、一滴もこぼれていませんでした。`,d(){R(-7,-8,14,17,'#7ab87a',2,3);E(0,-8,7,2.4,'#c8e08a',1.6);T($L`寿`,0,2,8,'#fff')}},
{id:'sumaho',name:$L`撮影中のスマホ`,get:$L`40m以上のドロップをする`,say:$L`動画は最後まで撮れていました。地面でした。`,d(){X.rotate(.2);R(-6.5,-11,13,22,INK,2,3);R(-4.6,-8,9.2,15,'#8ad4ff',0);C(0,-1,3,RED,0);C(0,9,1.2,'#fff',0)}},
{id:'meishi',name:$L`名刺の束`,get:$L`ふわっと浮く`,say:$L`落ちた先で、3件の取引が始まりました。`,d(){for(const [a,c] of [[-.35,'#e8e0d0'],[0,'#fff8ec'],[.3,'#fff']]){X.save();X.rotate(a);R(-10,-6,20,12,c,1.6,1);X.restore()}X.rotate(.3);T($L`部長`,0,-1.6,5,INK);L([-6,3,6,3],'#a898a8',1.2)}},
{id:'kutsu',name:$L`片方のくつ`,get:$L`地面スレスレを走る`,say:$L`もう片方をお持ちの方は、事務所まで。`,d(){Q('M-11 -7L-3 -7Q-1 0 6 1Q11 2 11 7L-11 7Z','#4a3428',2);R(-11.6,6,23,3,INK,0,1);L([-2,-3,2,-5],'#fff',1.3);L([0,0,4,-2],'#fff',1.3)}},
{id:'boushi',name:$L`とうがらしのヘタ`,get:$L`空のいちばん上、スレスレを走る`,say:$L`生えてきます。`,d(){limb([0,0,2,-9],'#2f9a4c',3);Q('M-11 5Q-10 -5 0 -5Q10 -5 11 5L6.6 2L3.4 7L0 3L-3.4 7L-6.6 2Z',GRN,1.9)}},
{id:'taishoku',name:$L`部長の退職届`,get:$L`技を5回つなげる`,say:$L`届け先がちがいます。`,d(){X.rotate(-.12);R(-8,-11,16,22,'#fff',2,1);T($L`退`,0,-6,6,INK);T($L`職`,0,0,6,INK);T($L`届`,0,6,6,INK)}},
{id:'risei',name:$L`乗客の理性`,get:$L`悲鳴メーターを振り切ったまま5秒走る`,say:$L`お預かり期限は、とっくに過ぎています。`,d(){Q('M-8 2Q-12 -9 0 -10Q12 -9 8 2Q6 9 0 6Q-6 9 -8 2Z','#c8a8ff',1.9);X.globalAlpha*=.9;C(-3,-2,1.5,INK,0);C(3,-2,1.5,INK,0);E(0,2,1.4,1.8,INK,0);P([-13,-7,-8,-5,-12,0],'#fff',1.4);P([13,-7,8,-5,12,0],'#fff',1.4)}},
{id:'sentaku',name:$L`よその家の洗濯物`,get:$L`となり町まで行く`,say:$L`当園とは無関係です。乾いていました。`,d(){L([-12,-8,12,-8],INK,1.5);Q('M-8 -8L-11 -2L-7 0L-7 9L7 9L7 0L11 -2L8 -8Q0 -4 -8 -8Z',PNK,1.8);T($L`孫`,0,2,7,'#fff');R(-7,-11,2.4,5,YEL,1);R(5,-11,2.4,5,YEL,1)}},
{id:'tako',name:$L`タコ`,get:$L`海まで行く`,say:$L`乗車料金は、いただいております。`,d(){for(let i=-2;i<=2;i++)limb([i*3.4,2,i*5,8+Math.abs(i)*-1],'#ff5a4a',2.6);E(0,-3,8,8.4,'#ff5a4a',1.9);C(-2.8,-3,2,'#fff',1.1);C(3.2,-3,2,'#fff',1.1);C(-2.4,-3,.9,INK,0);C(3.6,-3,.9,INK,0);E(.2,1.8,1.6,1.3,INK,0)}},
{id:'yuki',name:$L`雪だるまの頭`,get:$L`雪山まで行く`,say:$L`体のほうは、まだ探しています。`,d(){C(0,1,9,'#fff',2);R(-7,-11,14,7,RED,1.7,1.5);P([0,2,9,4,0,5],'#ff8a2a',1.2);C(-3.4,-.6,1.3,INK,0);C(3,-.6,1.3,INK,0)}},
{id:'imo',name:$L`火山の焼きいも`,get:$L`激辛火山まで行く`,say:$L`からいです。`,d(){X.rotate(-.5);E(0,0,12,6,'#8a3a6a',1.9);E(5.5,0,5.4,4.6,'#ffd86a',1.6);L([-7,-2,-4,-2],'#5a2048',1.3);L([-5,2,-2,2],'#5a2048',1.3)}},
{id:'taiko',name:$L`雷さまの太鼓`,get:$L`雲の上まで行く`,say:$L`返却の際は、おへそを隠してください。`,d(){C(0,0,11,RED,2);C(0,0,7,'#fff6dc',1.6);Q('M-3.6 0Q-3.6 -3.6 0 -3.6Q3.6 -3.6 3.6 0Q1.8 3 0 0Q-1.8 -3 -3.6 0Z',INK,0);for(let i=0;i<8;i++)C(Math.cos(i*.785)*9,Math.sin(i*.785)*9,.8,YEL,0)}},
{id:'uchu',name:$L`宇宙人の名刺`,get:$L`宇宙まで行く`,say:$L`部長の名刺と交換したそうです。`,d(){X.rotate(-.15);R(-11,-7.5,22,15,'#c8ffe0',2,2);E(-5.4,0,3.6,3.8,'#6adf9a',1.3);E(-6.8,0,1,1.6,INK,0);E(-4,0,1,1.6,INK,0);L([1,-3,8,-3],INK,1.4);L([1,0,6,0],INK,1.4);C(2,3.4,1,RED,0);C(5,3.4,1,BLU,0)}},
{id:'ano',r:1,name:$L`あの世の片道きっぷ`,get:$L`あの世まで行く`,say:$L`先代の園長が、よろしくと言っていました。`,d(){X.rotate(.1);R(-11,-7,22,14,'#e8d0ff',2,1.5);T($L`あの世行`,0,-2,5,INK);T($L`片道`,0,3.4,4.6,RED)}},
{id:'chikyu',r:1,name:$L`地球一周の賞状`,get:$L`地球を一周して、遊園地へ帰る`,say:$L`まさか、帰ってくるとは。`,d(){R(-12,-9,24,18,'#fff6d8',2,1);X.strokeStyle='#d8a020';X.lineWidth=1.4;X.strokeRect(-9.6,-6.6,19.2,13.2);T($L`賞`,0,-1,8,INK);C(7.4,5,2.8,RED,1)}},
{id:'ryoshu',name:$L`レール代の領収書`,get:$L`レール材を使いきって終わる`,say:$L`お代は、お客様もちです。`,d(){Q('M-8 -11L8 -11L8 10L5.4 8L2.7 10L0 8L-2.7 10L-5.4 8L-8 10Z','#fff',1.8);T($L`領収書`,0,-6.6,4.6,INK);L([-5,-2,5,-2],'#a898a8',1.1);L([-5,1,5,1],'#a898a8',1.1);T('¥∞',1,5,5,RED)}},
/* ---- 条件なしで、たまに落ちるもの ---- */
{id:'poteto',any:1,name:$L`食べかけのあげポテト`,get:A0,say:$L`3秒ルールは、地面に着いてからの話です。`,d(){for(const [x,h,a] of [[-5,-11,-.2],[-1.6,-13,0],[2,-12,.08],[5.4,-9,.25]]){X.save();X.translate(x,0);X.rotate(a);R(-1.7,h,3.4,13,YEL,1.4,.6);X.restore()}P([-8.5,-3,8.5,-3,6.4,11,-6.4,11],RED,2);T($L`あげ`,0,4,5.4,'#fff')}},
{id:'juen',any:1,name:$L`10円玉`,get:A0,say:$L`お届けが出ました。全額です。`,d(){C(0,0,10,'#c9814a',2);C(0,0,7.6,'#dd9a62',1.2);T('10',0,.4,8,'#7a3f1c')}},
{id:'waribiki',any:1,name:$L`当園の割引券`,get:A0,say:$L`有効期限は、きのうまでです。`,d(){X.rotate(-.18);R(-12,-7,24,14,'#ffe08a',2,1.5);L([5,-7,5,7],INK,1);T($L`半額`,-3.6,-.4,7,RED);T($L`券`,8.6,0,4.6,INK)}},
{id:'ame',any:1,name:$L`おばあちゃんのあめ`,get:A0,say:$L`ポケットには、あと40個あるそうです。`,d(){X.rotate(-.4);P([-6,0,-13,-5,-13,5],PNK,1.6);P([6,0,13,-5,13,5],PNK,1.6);C(0,0,7,PNK,2);L([-3,-5,1,5],'#fff',1.8);L([1.6,-5.6,4.6,2.6],'#fff',1.8)}},
{id:'kagi',any:1,name:$L`部長の家のかぎ`,get:A0,say:$L`今夜は、帰れません。`,d(){X.rotate(.7);C(-6,0,5.4,'#e0b23a',2);C(-6,0,2.2,'#fff8ec',1.4);R(-1,-1.7,14,3.4,'#e0b23a',1.7);R(7,1,2.4,4,'#e0b23a',1.4);R(10.6,1,2.4,3,'#e0b23a',1.4)}},
{id:'kutsushita',any:1,name:$L`片方のくつ下`,get:A0,say:$L`もう片方は、はいていました。`,d(){Q('M-5 -11L4 -11L4 1Q10 4 10 8Q9 11 4 10.6L-3 7Q-6 5 -5 1Z','#7ac0ff',2);Q('M-5 -11L4 -11L4 -7L-5 -7Z','#fff',1.6);L([-5,-3,4,-3],'#fff',1.8);C(-3.4,5,1.7,'#f7c9a0',1.2)}},
{id:'mikan',any:1,name:$L`みかん`,get:A0,say:$L`落ちた先で、芽が出ました。`,d(){C(0,1,9.4,'#ff9a2a',2);E(-3.4,-2.6,2.4,1.5,'rgba(255,255,255,.7)',0,-.5);Q('M0 -8Q5 -13 9 -10Q6 -6 0 -8Z',GRN,1.5);for(const [x,y] of [[3,3],[-2,5],[5,-1]])C(x,y,.6,'#c96a10',0)}},
{id:'tissue',any:1,name:$L`ポケットティッシュ`,get:A0,say:$L`となり町で、配り直されていました。`,d(){X.rotate(.14);R(-11,-6.5,22,14,'#bfe6ff',2,2);Q('M-5 0Q-6 -9 0 -8Q5 -12 6 0Z','#fff',1.5);L([-7,.4,7,.4],INK,1.3);T($L`求人中`,0,4.4,4,BLU)}},
{id:'neji',any:1,name:$L`ネジ`,get:A0,say:$L`どこのネジかは、調べないことにしました。`,d(){X.rotate(.5);R(-2.4,-4,4.8,15,'#a8b0c0',1.8);for(let y=-1;y<10;y+=3)L([-2.6,y,2.6,y+1.8],INK,1.1);R(-7,-10,14,6,'#c8d0dc',2,1.6);L([-3.6,-7,3.6,-7],INK,1.6)}},
{id:'onigiri',any:1,name:$L`おにぎり`,get:A0,say:$L`具は、ひろった人だけが知っています。`,d(){Q('M0 -11Q4 -11 10.4 4Q12 9 7 9.6L-7 9.6Q-12 9 -10.4 4Q-4 -11 0 -11Z','#fff',2);R(-4.4,1.4,8.8,8.4,INK,0,.8)}},
{id:'kasa',any:1,name:$L`折れたかさ`,get:A0,say:$L`さして乗る方が、あとを絶ちません。`,d(){X.rotate(.35);L([0,-9,0,8],INK,2.2);X.beginPath();X.arc(-2.4,8,2.4,0,Math.PI);X.strokeStyle=INK;X.lineWidth=2;X.stroke();Q('M-12 -1Q-10 -11 0 -11Q8 -11 9 -5L13 -9Q11 -1 8 0Q4 -4 0 -1Q-5 -4 -12 -1Z',BLU,1.9)}},
{id:'botan',any:1,name:$L`とれたボタン`,get:A0,say:$L`部長のおなかが、少し出ました。`,d(){C(0,0,9,'#5a78c8',2);C(0,0,6,'#7a98e0',1.1);for(const [x,y] of [[-2,-2],[2,-2],[-2,2],[2,2]])C(x,y,1.1,INK,0);L([2,2,9,10,12,8],'#fff',1.4)}},
/* ---- レア ---- */
{id:'kinneji',any:1,r:1,name:$L`金のネジ`,get:A1,say:$L`こちらは、なくなると本当に困ります。`,d(){X.rotate(.5);R(-2.4,-4,4.8,15,'#ffcf3a',1.8);for(let y=-1;y<10;y+=3)L([-2.6,y,2.6,y+1.8],'#a8700a',1.1);R(-7,-10,14,6,'#ffe58a',2,1.6);L([-3.6,-7,3.6,-7],INK,1.6);L([-9,2,-9,7],'#fff',1.4);L([-11.4,4.5,-6.6,4.5],'#fff',1.4)}},
{id:'tokei',any:1,r:1,name:$L`園長の懐中時計`,get:A1,say:$L`止まっています。閉園時間も、止まっています。`,d(){X.beginPath();X.arc(0,-11,3,0,7);X.strokeStyle=INK;X.lineWidth=2;X.stroke();C(0,1,9.4,'#ffcf3a',2);C(0,1,6.8,'#fff',1.3);L([0,1,0,-3.6],INK,1.5);L([0,1,3.4,2.4],INK,1.5);for(let i=0;i<4;i++)C(Math.cos(i*1.571)*5.4,1+Math.sin(i*1.571)*5.4,.6,RED,0)}},
{id:'kuji',any:1,r:1,name:$L`当たりの宝くじ`,get:A1,say:$L`引きかえ期限は、さきほど過ぎました。`,d(){X.rotate(-.1);R(-12.5,-8,25,16,'#ffd8ea',2,1);R(-10.4,-6,20.8,5,RED,0,1);T($L`1等`,0,-3.4,4.6,'#fff');T('7777',0,3.2,6,INK)}},
{id:'tamago',any:1,r:1,name:$L`恐竜のたまご`,get:A1,say:$L`あたためないでください。`,d(){Q('M0 -12Q9 -7 9.4 3Q8 11 0 11Q-8 11 -9.4 3Q-9 -7 0 -12Z','#d8f0b8',2);for(const [x,y,r] of [[-4,-2,2.4],[4,2,2.8],[-2,6,1.9],[2,-6,1.6]])C(x,y,r,'#6ab05a',0);L([-3,-10,0,-7,-2,-5,2,-3],INK,1.3)}},
{id:'maneki',any:1,r:1,name:$L`まねき猫`,get:A1,say:$L`お客様が、落ちてくるようになりました。`,d(){Q('M-8 11Q-10 0 -5 -1L5 -1Q10 0 8 11Z','#fff',1.9);C(0,-5,7,'#fff',1.9);P([-6.6,-7,-6,-13,-1.6,-11],'#fff',1.6);P([6.6,-7,6,-13,1.6,-11],'#fff',1.6);L([8,1,11,-5,10.4,-9],INK,5);L([8,1,11,-5,10.4,-9],'#fff',2.6);L([-3.6,-5,-1.4,-5],INK,1.3);L([1.4,-5,3.6,-5],INK,1.3);C(0,-3.2,.8,RED,0);R(-5,-.6,10,2.2,RED,1);E(0,6,3.4,4.4,'#ffcf3a',1.4)}},
/* ---- 激レア ---- */
{id:'kinchili',any:1,r:2,name:$L`金のとうがらし`,get:A2,say:$L`当園でいちばん高い商品です。からさは、ふつうです。`,d(){X.rotate(.2);limb([0,-9,2.4,-14],'#b8780a',2.4);Q('M-8 -6Q0 -11 8 -6Q11 5 0 14Q-11 5 -8 -6Z','#ffcf3a',2);E(-5.2,0,1.2,3.6,'#fffbe0',0,-.1);Q('M-9 -4.6Q-8 -11 0 -11Q8 -11 9 -4.6L5 -7L2.4 -4.4L0 -7L-2.4 -4.4L-5 -7Z','#d8960f',1.6);C(-2,0,1.3,INK,0);C(3,0,1.3,INK,0);X.beginPath();X.arc(.5,2.6,2,.2,2.9);X.strokeStyle=INK;X.lineWidth=1.3;X.stroke();for(const [x,y] of [[-11,-9],[11,3]]){L([x,y-2.6,x,y+2.6],'#ffb800',1.5);L([x-2.6,y,x+2.6,y],'#ffb800',1.5)}}},
{id:'hige',any:1,r:2,name:$L`園長のひげ`,get:A2,say:$L`見なかったことに、してください。`,d(){Q('M0 -2Q-3 -7 -8 -4Q-11 -1 -14 -5Q-13 5 -6 5Q-1 5 0 1Q1 5 6 5Q13 5 14 -5Q11 -1 8 -4Q3 -7 0 -2Z','#3a2a34',1.8);L([-9,-.4,-5,-2],'#8a7484',1.3);L([5,-2,9,-.4],'#8a7484',1.3)}},
{id:'enban',any:1,r:2,name:$L`小さな円盤`,get:A2,say:$L`持ち主が、上で待っています。`,d(){X.beginPath();X.arc(0,-2,6,Math.PI,0);X.closePath();fs('#9ef0d0',1.8);C(0,-4,1.8,'#3fb35a',0);E(0,1,13,4.4,'#c8c8dc',2);for(const x of [-8,-3,3,8])C(x,1.4,1.2,[RED,YEL,BLU,PNK][(x+8)%4],0);P([-4,6,4,6,8,13,-8,13],'rgba(255,240,140,.7)',0)}},
/* ---- 幻 ---- */
{id:'brake',any:1,r:3,name:$L`ブレーキ`,get:A3,say:$L`当園にも、ありました。`,d(){R(-10,6,20,5.4,'#7a8298',2,1.4);L([-1,7,5,-7],INK,5.6);L([-1,7,5,-7],'#d8dce8',2.8);C(5.6,-9,4.4,RED,2);E(4.4,-10.4,1.3,.9,'#fff',0,-.5);T($L`止`,0,8.8,4,'#fff')}},
{id:'anzen',any:1,r:3,name:$L`安全点検の合格証`,get:A3,say:$L`園長も、初めて見たそうです。`,d(){R(-12,-9,24,18,'#fff',2,1);X.strokeStyle=GRN;X.lineWidth=1.6;X.strokeRect(-9.8,-6.8,19.6,13.6);T($L`安全`,-1.4,-1.6,6.4,GRN);T($L`合格`,-1.4,4.2,3.8,INK);C(7.6,4.6,3.8,RED,1.3);T($L`済`,7.6,4.8,4,'#fff')}}
];
const RAR=[{n:$L`ノーマル`,c:'#8a7a90'},{n:$L`レア`,c:'#2e7de0'},{n:$L`激レア`,c:'#e0920a'},{n:$L`幻`,c:'#c0309a'}];
const item=(c,id,u)=>{const i=IT.find(q=>q.id===id);if(i)on(c,()=>{if(u)c.scale(u,u);i.d()})};
window.TGRiders={car,front,back,worker,item,IT,RAR};
})();
