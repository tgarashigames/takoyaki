/* つぎたしコースターの景色。走った距離で場所が変わる（遊園地の外へ出て、最後は一周して戻る）。
   絵はすべて図形。止まっている部分は小さなキャンバスに一度だけ描いて使い回し、
   動く部分（観覧車、煙、波など）だけ毎回描く。横からの画面と3Dの乗車動画で同じ絵を使う。
   絵の座標：足もとのまん中が (0,0)、上がマイナス。 */
(()=>{
const INK='#2a1630',RED='#ef3b2d',YEL='#ffd23f',BLU='#2e7de0',GRN='#3fb35a',PNK='#ff6fa8',PAP='#fff8ec',PI2=Math.PI*2;
let X=null;                       // いま描いている先
const lw=v=>{X.lineWidth=v};
const st=()=>{X.strokeStyle=INK;X.lineJoin='round';X.lineCap='round'};
const fs=(col,w)=>{if(col){X.fillStyle=col;X.fill()}if(w!==0){X.strokeStyle=INK;lw(w||2.4);X.stroke()}};
const P=(a,col,w)=>{X.beginPath();for(let i=0;i<a.length;i+=2)i?X.lineTo(a[i],a[i+1]):X.moveTo(a[0],a[1]);X.closePath();fs(col,w)};
const C=(x,y,r,col,w)=>{X.beginPath();X.arc(x,y,r,0,7);fs(col,w)};
const E=(x,y,a,b,col,w,ro)=>{X.beginPath();X.ellipse(x,y,a,b,ro||0,0,7);fs(col,w)};
const R=(x,y,w,h,col,s,r)=>{X.beginPath();if(r&&X.roundRect)X.roundRect(x,y,w,h,r);else X.rect(x,y,w,h);fs(col,s)};
const L=(a,col,w)=>{X.beginPath();for(let i=0;i<a.length;i+=2)i?X.lineTo(a[i],a[i+1]):X.moveTo(a[0],a[1]);X.strokeStyle=col||INK;lw(w||2.4);X.stroke();X.strokeStyle=INK};
const Q=(d,col,w)=>{const p=new Path2D(d);if(col){X.fillStyle=col;X.fill(p)}if(w!==0){X.strokeStyle=INK;lw(w||2.4);X.stroke(p)}};
const T=(s,x,y,z,col)=>{X.font=`${z}px "Dela Gothic One","Hiragino Kaku Gothic StdN",sans-serif`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=col;X.fillText(s,x,y)};
/* まるを重ねたかたまり（木、雲、煙）。ふちは外側だけ */
const B=(a,col,hi,w)=>{X.beginPath();for(const b of a){X.moveTo(b[0]+b[2],b[1]);X.arc(b[0],b[1],b[2],0,7)}X.strokeStyle=INK;lw((w==null?2.4:w)*2);if(w!==0)X.stroke();X.fillStyle=col;X.fill();
 if(hi){X.fillStyle=hi;for(const b of a.slice(0,3)){X.beginPath();X.ellipse(b[0]-b[2]*.3,b[1]-b[2]*.45,b[2]*.42,b[2]*.2,-.4,0,7);X.fill()}}};
/* 人：服、髪、手をふる */
const man=(x,col,hair,arm,skin)=>{L([x-2.5,0,x-2.5,-8],'#3a3446',3);L([x+2.5,0,x+2.5,-8],'#3a3446',3);
 L(arm?[x+4,-18,x+10,-29]:[x+4,-18,x+7,-10],INK,5);L(arm?[x+4,-18,x+10,-29]:[x+4,-18,x+7,-10],col,2.6);L([x-4,-18,x-7,-10],INK,5);L([x-4,-18,x-7,-10],col,2.6);
 Q(`M${x-5.5} -7L${x-4.5} -20Q${x} -23 ${x+4.5} -20L${x+5.5} -7Z`,col,1.8);C(x,-27,6,skin||'#f7c9a0',1.8);Q(`M${x-6.4} -27Q${x-6} -35 ${x} -34.5Q${x+6} -35 ${x+6.4} -27Q${x+2} -31 ${x-6.4} -27Z`,hair,0);
 C(x-2,-26,.9,INK,0);C(x+2,-26,.9,INK,0);X.beginPath();X.arc(x,-24.4,1.8,0,Math.PI);X.fillStyle='#b8322a';X.fill()};
const win=(x,y,w,h,on)=>R(x,y,w,h,on?'#ffe58a':'#7a86a8',1.4);

/* w=横幅、h=高さ、draw=止まった絵、live=動く絵（絵の上に重ねる）、back=動く絵（絵の後ろ） */
const SP={
/* ---- 遊園地 ---- */
wheel:{w:190,h:214,draw(){L([-48,0,0,-108],'#fff',9);L([48,0,0,-108],'#fff',9);L([-48,0,0,-108],'#e8d6e8',5);L([48,0,0,-108],'#e8d6e8',5);R(-58,-8,116,8,'#7a4a7e',2.4)},
 live(t){const r=86,a0=t*.25;X.save();X.translate(0,-112);X.beginPath();X.arc(0,0,r,0,7);X.strokeStyle=INK;lw(8);X.stroke();X.strokeStyle=PNK;lw(4);X.stroke();X.beginPath();X.arc(0,0,r-14,0,7);X.strokeStyle='#ffd9e8';lw(2);X.stroke();
  for(let i=0;i<10;i++){const a=a0+i/10*PI2,x=Math.cos(a)*r,y=Math.sin(a)*r;L([0,0,x,y],'rgba(255,255,255,.75)',1.6);R(x-9,y-3,18,15,[RED,YEL,BLU,GRN,'#8a5ad8'][i%5],2,4);R(x-6,y,12,5,'#fff6d0',0)}
  C(0,0,9,YEL,2.4);X.restore()}},
tent:{w:140,h:126,draw(){R(-54,-52,108,52,'#fff',2.4);for(let i=0;i<8;i+=2)R(-54+i*13.5,-52,13.5,52,RED,0);R(-54,-52,108,52,null,2.4);
  for(let i=0;i<8;i++)P([-62+i*15.5,-50,-62+(i+1)*15.5,-50,0,-104],i%2?'#fff':RED,0);P([-62,-50,62,-50,0,-104],null,2.6);
  for(let i=0;i<8;i++){X.beginPath();X.arc(-54.2+i*15.5,-50,7.7,0,Math.PI);fs(i%2?RED:'#fff',1.8)}P([-15,0,15,0,0,-40],'#4a2348',2);L([0,-104,0,-120],INK,2.4);P([0,-121,16,-116,0,-111],YEL,1.8)}},
drop:{w:60,h:220,draw(){R(-8,-204,16,204,'#efe6f6',2.4);for(let y=-190;y<0;y+=20)L([-8,y,8,y+20],'rgba(42,22,48,.35)',1.4);R(-16,-214,32,12,RED,2.4,3)},
 live(t){const u=(t*.32)%1,y=u<.7?-24-u/.7*160:-184+Math.pow((u-.7)/.3,2)*160;R(-26,y-6,52,14,YEL,2.4,4);for(let i=-2;i<=2;i++)C(i*10,y-11,4.4,'#f7c9a0',1.6)}},
mgr:{w:130,h:104,draw(){R(-50,-8,100,8,'#ffd9e8',2.2);R(-5,-60,10,52,YEL,2)},
 live(t){for(let i=0;i<5;i++){const a=t*.9+i/5*PI2;if(Math.cos(a)<-.1)continue;const x=Math.sin(a)*42,y=-26+Math.sin(t*3+i)*4;L([x,-60,x,-8],'#e0b23a',2);E(x,y,11,7,'#fff',2);C(x+11,y-8,5,'#fff',2);P([x-3,y-7,x+4,y-7,x+3,y-11,x-3,y-11],[RED,BLU,GRN][i%3],1.4)}
  for(let i=0;i<8;i++)P([-60+i*15,-58,-45+i*15,-58,0,-92],i%2?'#fff':PNK,0);P([-60,-58,60,-58,0,-92],null,2.4);for(let i=0;i<8;i++){X.beginPath();X.arc(-52.5+i*15,-58,7.5,0,Math.PI);fs(i%2?PNK:'#fff',1.6)}C(0,-95,5,YEL,2)}},
tree:{w:80,h:112,draw(){P([-7,0,7,0,4,-44,-4,-44],'#8a5a32',2.4);B([[0,-82,24],[-20,-58,19],[20,-58,19],[0,-56,18]],'#4f9a48','#9bd67c')}},
stall:{w:92,h:80,draw(){R(-34,-26,68,26,'#fff3d6',2.4);R(-34,-26,68,8,'#e0b23a',2);L([-32,-26,-32,-56],INK,3);L([32,-26,32,-56],INK,3);R(-32,-54,64,28,'#6a3a5a',0);X.save();X.translate(0,-16);man(2,'#fff','#8a4b2a');X.restore();R(-34,-26,68,26,'#fff3d6',2.4);T($L`あげポテト`,0,-12,11,RED);
  for(let i=0;i<6;i++){P([-42+i*14,-54,-28+i*14,-54,-26+i*13-2,-70,-39+i*13,-70],i%2?'#fff':BLU,1.4)}P([-42,-54,42,-54,38,-70,-39,-70],null,2.4)}},
fans:{w:78,h:44,draw(){man(-24,BLU,'#3a2a2a',1);man(2,YEL,'#8a4b2a');man(26,PNK,'#222',1)}},
balloon:{w:50,h:92,draw(){man(-8,'#fff','#c9762e',1);for(const [x,y,c] of [[-4,-66,RED],[10,-72,YEL],[16,-58,BLU],[4,-54,GRN]]){L([2,-29,x,y+10],'rgba(42,22,48,.7)',1);E(x,y,9,11,c,2);E(x-3,y-4,2,3.4,'rgba(255,255,255,.75)',0,.4)}}},
mgrhorse:{w:80,h:84,draw(){L([0,-80,0,-20],INK,6);L([0,-80,0,-20],YEL,3);Q('M-24 -34Q-28 -48 -10 -46L10 -46Q14 -62 26 -66Q38 -62 38 -54L30 -50Q24 -46 22 -34Q18 -24 0 -26Q-18 -24 -24 -34Z','#fff',2.4);Q('M10 -46Q12 -64 26 -68Q18 -58 16 -44Z',PNK,1.8);Q('M-24 -36Q-38 -40 -36 -22Q-30 -32 -23 -30Z',PNK,1.8);C(29,-58,1.7,INK,0);for(const [x,a] of [[-18,-6],[-10,6],[10,-4],[18,8]])L([x,-28,x+a,-16,x+a*2,-6],INK,6),L([x,-28,x+a,-16,x+a*2,-6],'#fff',3);R(-10,-50,18,8,RED,1.8,3)}},
/* ---- となり町 ---- */
danchi:{w:150,h:150,draw(){R(-66,-134,132,134,'#f3e3cc',2.6);R(-70,-140,140,9,'#c98f6c',2.4);T('４',52,-118,18,'#c98f6c');for(let f=0;f<5;f++)for(let i=0;i<4;i++){const x=-60+i*28,y=-120+f*25;win(x,y,18,11,(f*3+i*5)%4>0);R(x-2,y+10,24,7,'#fffaf0',1.4);
  if((f+i)%3===0){for(let k=0;k<3;k++)R(x+k*7,y+4,5,9,[PNK,'#fff',BLU][k],1)}}}},
house:{w:104,h:92,draw(){R(-38,-46,76,46,'#fff3dc',2.4);P([-48,-44,48,-44,30,-78,-30,-78],'#4a78b8',2.6);for(let i=-3;i<=3;i++)L([i*12,-44,i*8,-78],'rgba(20,20,60,.25)',1.4);R(-10,-30,18,30,'#a8653a',2,2);C(4,-15,1.6,YEL,0);win(-32,-32,16,14,1);win(16,-32,16,14,1);R(16,-88,10,14,'#c98f6c',2)}},
pole:{w:80,h:150,draw(){R(-3.5,-146,7,146,'#a8a0a8',2.4);R(-24,-136,48,5,'#8a8290',2);R(-18,-120,36,5,'#8a8290',2);R(5,-116,12,18,'#d8d0d8',2,3);for(const x of [-22,-8,8,22])R(x-2,-142,4,6,'#fff',1.4);R(-12,-62,10,30,YEL,1.6);T($L`止`,-7,-54,8,INK);T($L`ま`,-7,-46,8,INK);T($L`れ`,-7,-38,8,INK)}},
conbini:{w:132,h:76,draw(){R(-58,-52,116,52,'#fff',2.4);R(-60,-66,120,18,'#fff',2.4);R(-60,-62,120,5,RED,0);R(-60,-56,120,5,GRN,0);R(-60,-66,120,18,null,2.4);R(-34,-68,68,16,RED,2.2,4);T($L`トウガラマート`,0,-59.5,9,'#fff');R(-50,-42,44,34,'#cdeefc',2);R(6,-42,20,42,'#cdeefc',2);R(28,-42,20,42,'#cdeefc',2);man(-28,GRN,'#222');R(-50,-14,44,14,'#fff',2)}},
wallcat:{w:80,h:52,draw(){R(-36,-24,72,24,'#c8bcb4',2.4);L([-36,-12,36,-12],'rgba(42,22,48,.4)',1.6);for(const x of [-18,0,18])L([x,-24,x,-12],'rgba(42,22,48,.4)',1.6);E(2,-31,14,8,'#ffb24a',2.2);C(16,-38,7.5,'#ffb24a',2.2);P([11,-42,12,-50,17,-45],'#ffb24a',1.8);P([17,-45,22,-49,22,-41],'#ffb24a',1.8);C(14,-38,1.1,INK,0);C(19,-38,1.1,INK,0);L([-11,-32,-18,-42],INK,6);L([-11,-32,-18,-42],'#ffb24a',3)}},
obasan:{w:60,h:48,draw(){man(-12,'#b06ad0','#5a3b6b');man(12,'#f08a5a','#3a2a2a');R(16,-14,9,12,'#fff',1.6);L([18,-14,17,-22],GRN,2.6)}},
post:{w:30,h:44,draw(){R(-4,-14,8,14,'#8a2a22',2);R(-10,-40,20,28,RED,2.4,5);R(-6,-33,12,3.5,INK,0);T('〒',0,-22,9,'#fff')}},
/* ---- 海 ---- */
island:{w:150,h:78,draw(){Q('M-66 0Q-40 -30 -8 -28Q34 -34 66 0Z','#5da85a',2.4);Q('M-66 0Q-50 -12 -30 -8Q0 -2 30 -10Q50 -12 66 0Z','#ffe0a0',2);L([6,-28,12,-60],INK,8);L([6,-28,12,-60],'#a8703a',4);for(const a of [-2.7,-2.1,-1,-.4,.2])Q(`M12 -60Q${12+Math.cos(a)*18} ${-68+Math.sin(a)*14} ${12+Math.cos(a)*30} ${-56+Math.sin(a)*12}Q${12+Math.cos(a)*14} ${-58+Math.sin(a)*6} 12 -60Z`,'#3f9a55',1.8)}},
ship:{w:170,h:84,draw(){R(-34,-52,70,22,'#fff',2.4);R(-20,-66,44,15,'#fff',2.4);R(0,-82,14,17,RED,2.4);for(let i=0;i<5;i++)C(-24+i*13,-41,3.4,'#7ad0f0',1.6);P([-76,-32,78,-32,58,0,-58,0],'#2e4a8a',2.6);L([-70,-22,71,-22],'#fff',3)}},
yacht:{w:80,h:96,draw(){Q('M3 -20L3 -88Q34 -56 34 -20Z','#fff',2.4);Q('M-3 -20L-3 -76Q-26 -48 -26 -20Z',RED,2.4);L([0,-14,0,-92],INK,3);Q('M-34 -16L36 -16Q30 0 18 0L-18 0Q-30 -2 -34 -16Z','#c98a4a',2.4)}},
light:{w:70,h:146,draw(){Q('M-32 0Q-24 -16 -8 -14Q14 -20 32 0Z','#8a7a90',2.4);P([-15,-12,15,-12,10,-104,-10,-104],'#fff',2.4);P([-13.6,-34,13.6,-34,12.4,-56,-12.4,-56],RED,0);P([-11.4,-76,11.4,-76,10.4,-94,-10.4,-94],RED,0);P([-15,-12,15,-12,10,-104,-10,-104],null,2.4);R(-13,-108,26,5,INK,0);R(-8,-124,16,16,'#ffe58a',2.2);P([-12,-124,12,-124,0,-138],RED,2.4)},
 live(t){X.save();X.globalAlpha*=.3+.2*Math.sin(t*2.4);P([0,-116,-90,-146,-90,-96],'#fff3b0',0);X.restore()}},
bigwave:{w:190,h:112,draw(){Q('M-92 0Q-60 -14 -40 -56Q-14 -106 40 -96Q70 -88 72 -64Q58 -80 38 -74Q8 -66 22 -30Q36 -6 92 0Z','#2f6fc0',2.8);Q('M-60 -10Q-30 -50 -8 -72Q-20 -36 -6 -4Z','#5aa0e0',0);Q('M-30 -18Q-10 -50 12 -66Q-2 -36 8 -8Z','#8cc6f2',0);
  B([[40,-94,8],[54,-90,9],[66,-80,8],[74,-68,7],[62,-68,6],[48,-78,7]],'#fff',null,2)}},
dolphin:{w:90,h:80,draw(){},live(t){const u=(t*.45)%1.5;if(u>1)return;const x=-36+u*72,y=-Math.sin(u*Math.PI)*58,a=Math.atan2(-Math.cos(u*Math.PI)*58*Math.PI,72)*.75;X.save();X.translate(x,y);X.rotate(a);Q('M-24 2Q-10 -14 12 -9Q20 -7 27 -1Q18 3 10 6Q-6 10 -24 2Z','#5a8ad0',2.2);Q('M8 5Q-4 8 -16 4Q0 2 18 1Q14 4 8 5Z','#e8f4ff',0);P([-4,-11,-10,-20,4,-12],'#5a8ad0',2);P([-23,2,-34,-6,-30,2,-34,10],'#5a8ad0',2);C(15,-3,1.4,INK,0);X.restore()}},
ukiwa:{w:60,h:40,draw(){C(0,-20,8,'#f7c9a0',2);Q('M-8.4 -20Q-8 -30 0 -29.6Q8 -30 8.4 -20Q0 -26 -8.4 -20Z','#3a2a2a',0);C(-3,-19,1.1,INK,0);C(3,-19,1.1,INK,0);L([-14,-10,-20,-26],INK,6);L([-14,-10,-20,-26],'#f7c9a0',3.4);E(0,-6,22,8,'#fff',2.4);for(let i=-2;i<=2;i+=2)E(i*8,-3.5,4,3.6,RED,0);E(0,-8.5,11,3,'#f7c9a0',1.6)}},
fin:{w:44,h:30,draw(){Q('M-14 0Q-4 -14 10 -25Q8 -10 16 0Z','#5a6478',2.4);E(0,0,22,3,'rgba(255,255,255,.7)',0)}},
kujira:{w:210,h:150,draw(){Q('M-96 -30Q-96 -92 -30 -96Q36 -98 66 -52Q78 -40 88 -66Q74 -88 84 -96Q96 -92 99 -78Q106 -92 118 -90Q122 -76 100 -62Q98 -22 62 -6Q20 8 -50 4Q-94 0 -96 -30Z','#3a6ab8',3);Q('M-94 -36Q-60 -30 -20 -30Q10 -30 34 -6Q-10 6 -50 3Q-92 -1 -94 -36Z','#e8f4ff',0);for(let i=0;i<5;i++)L([-84+i*20,-27+i*.6,-74+i*20,-1+i*.4],'rgba(42,60,120,.35)',2);L([-95,-35,-60,-30,-20,-30],INK,2.6);E(-52,-46,5,6,INK,0);C(-54,-48,1.8,'#fff',0);E(-36,-40,7,4,'#ff9aa8',0);Q('M-16 -22Q-6 6 14 12Q18 -8 6 -26Z','#2e5698',2.4);E(-40,-84,22,5,'rgba(255,255,255,.35)',0,-.12)},
 live(t){for(let i=0;i<9;i++){const u=(t*.9+i/9)%1,s=(i%2?1:-1)*(5+i*2.6);X.save();X.globalAlpha*=1-u*.7;C(-40+s*u*2,-98-Math.sin(u*2.4)*44,5+u*4,'#d8f4ff',1.4);X.restore()}}},
/* ---- 雪山 ---- */
peak:{w:220,h:170,draw(){P([-104,0,-26,-120,-8,-104,18,-158,104,0],'#8fa8d8',2.8);P([18,-158,42,-114,30,-104,20,-114,8,-98,-6,-106],'#fff',0);P([-26,-120,-12,-107,-20,-90,-30,-98,-42,-94],'#fff',0);P([18,-158,104,0,50,0],'rgba(50,60,130,.18)',0);P([-104,0,-26,-120,-8,-104,18,-158,104,0],null,2.8)}},
spine:{w:76,h:118,draw(){R(-5,-16,10,16,'#7a4a2a',2.2);P([-32,-14,32,-14,0,-60],'#2f7d5a',2.4);P([-25,-42,25,-42,0,-86],'#2f7d5a',2.4);P([-18,-70,18,-70,0,-110],'#2f7d5a',2.4);for(const [y,w] of [[-60,15],[-86,13],[-110,11]])Q(`M0 ${y}L${w} ${y+w*1.5}Q${w*.5} ${y+w*1.1} 0 ${y+w*1.6}Q${-w*.5} ${y+w*1.1} ${-w} ${y+w*1.5}Z`,'#fff',1.8)}},
snowman:{w:64,h:78,draw(){C(0,-20,20,'#fff',2.4);C(0,-50,14.5,'#fff',2.4);L([-18,-26,-30,-40],'#7a4a2a',3);L([18,-26,30,-38],'#7a4a2a',3);R(-10,-76,20,14,RED,2.2,3);P([0,-50,13,-47,0,-45],'#ff8a2a',1.6);C(-5,-54,1.9,INK,0);C(5,-54,1.9,INK,0);R(-13,-39,26,6,GRN,1.8,3);for(const y of [-26,-16])C(0,y,1.8,INK,0)}},
lodge:{w:120,h:92,draw(){R(-42,-42,84,42,'#a8703a',2.4);for(let y=-34;y<0;y+=9)L([-42,y,42,y],'rgba(42,22,48,.35)',1.4);R(-9,-28,18,28,'#5a3420',2);win(-34,-32,17,14,1);win(17,-32,17,14,1);R(20,-86,12,24,'#8a7a80',2.2);P([-56,-38,56,-38,0,-82],'#fff',2.6);P([-42,-38,42,-38,0,-70],'#8a4a2a',2)},
 live(t){for(let i=0;i<3;i++){const u=(t*.35+i/3)%1;X.save();X.globalAlpha*=(1-u)*.8;C(26+Math.sin(u*5)*6,-90-u*34,4+u*7,'#fff',0);X.restore()}}},
skier:{w:60,h:46,draw(){X.save();X.rotate(.12);L([-22,0,24,0],INK,5);L([-22,0,24,0],YEL,2.4);man(0,RED,BLU);L([8,-14,18,0],INK,1.8);R(-5.5,-29,11,4,'#7ad0f0',1.4,2);X.restore()}},
penguin:{w:66,h:44,draw(){for(const [x,s] of [[-18,1],[2,.8],[20,1]]){X.save();X.translate(x,0);X.scale(s,s);E(-4,-1,4,2,'#ff9a2a',1.4);E(4,-1,4,2,'#ff9a2a',1.4);E(0,-17,11,16,'#2b2a48',2.2);E(1,-14,7,11,'#fff',0);C(-2,-25,1.4,INK,0);C(4,-25,1.4,INK,0);P([-1,-23,5,-23,2,-19],'#ff9a2a',1.2);X.restore()}}},
/* ---- 激辛火山 ---- */
volcano:{w:230,h:186,draw(){Q('M-108 0Q-46 -40 -28 -122L30 -122Q48 -40 108 0Z','#6a3048',2.8);Q('M-28 -122L30 -122Q26 -96 18 -102Q12 -70 4 -92Q-4 -58 -12 -98Q-20 -84 -28 -122Z','#ff7a2a',2);Q('M-20 -120L22 -120Q12 -104 4 -110Q-6 -98 -20 -120Z','#ffd23f',0);Q('M-108 0Q-70 -20 -52 -54Q-52 -20 -30 0Z','rgba(30,10,40,.25)',0)},
 live(t){for(let i=0;i<5;i++){const u=(t*.4+i*.2)%1,s=(i%2?1:-1)*(14+i*11);X.save();X.translate(s*u*1.4,-124-Math.sin(u*Math.PI)*(44+i*5)+u*10);X.rotate(t*3+i);Q('M-7 -2Q-2 -8 5 -4Q9 2 13 9Q2 8 -7 -2Z',RED,1.8);L([-6,-3,-11,-7],GRN,3);X.restore()}}},
bigchili:{w:70,h:112,draw(){L([0,0,0,-60],INK,7);L([0,0,0,-60],'#3f8a3a',4);for(const [x,y,s] of [[-14,-52,-1],[15,-66,1],[-8,-82,-1],[8,-38,1]]){X.save();X.translate(x,y);X.scale(s,1);Q('M-5 -8Q4 -12 9 -5Q13 12 3 27Q-1 12 -5 -8Z',RED,2.2);Q('M-7 -8Q2 -15 11 -6Q4 -4 -1 -2Z',GRN,1.8);E(3,2,1.6,5,'rgba(255,255,255,.6)',0,.1);X.restore()}B([[0,-92,13],[-13,-84,9],[13,-86,9]],'#4f9a48','#9bd67c')}},
rock:{w:84,h:56,draw(){P([-38,0,-30,-26,-12,-46,10,-40,26,-22,38,0],'#54304c',2.6);P([-12,-46,10,-40,4,-22,-10,-18,-30,-26],'#744a66',0);L([-20,-4,-8,-16,2,-10,12,-24],'#ff8a2a',3);P([-38,0,-30,-26,-12,-46,10,-40,26,-22,38,0],null,2.6)}},
onsen:{w:96,h:62,draw(){E(0,-6,40,11,'#8a7a8a',2.4);E(0,-9,32,7,'#8fe0e0',2);for(const [x,c] of [[-13,'#c98a5a'],[11,'#b8784a']]){C(x,-19,10,c,2.2);E(x,-17,7,6.5,'#ff9a8a',1.6);C(x-2.6,-18.5,1.1,INK,0);C(x+2.6,-18.5,1.1,INK,0);L([x-2,-14.5,x+2,-14.5],INK,1.4);R(x-7,-33,14,5,'#fff',1.6,2)}for(const x of [-36,36])E(x,-6,8,6,'#6a5a70',2)},
 live(t){for(let i=0;i<3;i++){const y=-34-((t*14+i*9)%24);X.save();X.globalAlpha*=.6;X.beginPath();X.moveTo(-18+i*18,y);X.quadraticCurveTo(-12+i*18,y-6,-18+i*18,y-12);X.strokeStyle='#fff';lw(3);X.stroke();X.restore()}}},
karakan:{w:70,h:66,draw(){R(-3,-30,6,30,'#7a4a2a',2.2);R(-30,-60,60,32,YEL,2.6,4);T($L`激辛注意`,0,-49,12,RED);T($L`水はありません`,0,-36,7.5,INK)}},
/* ---- 雲の上 ---- */
castle:{w:190,h:178,draw(){for(const [x,w,h,c] of [[-52,28,86,BLU],[52,28,86,BLU],[-24,24,112,PNK],[24,24,112,PNK]]){R(x-w/2,-h,w,h,'#fff',2.4);P([x-w/2-4,-h,x+w/2+4,-h,x,-h-32],c,2.4);win(x-4,-h+14,8,12,1)}R(-22,-78,44,78,'#fff6fa',2.4);R(-11,-32,22,32,'#c98a5a',2,8);B([[-66,-6,20],[-32,-2,18],[8,2,20],[44,-2,18],[72,-6,18]],'#fff','#fff',2.2)}},
kaminari:{w:96,h:92,draw(){B([[-26,-8,14],[0,-6,16],[26,-8,14]],'#fff',null,2.4);man(0,YEL,'#ff8a2a',1,'#ff7a6a');P([-4,-33,-2,-41,1,-34],YEL,1.4);P([1,-34,5,-41,6,-32],YEL,1.4);X.beginPath();X.arc(0,-26,34,Math.PI*1.08,Math.PI*1.92);X.strokeStyle=INK;lw(4);X.stroke();for(let i=0;i<6;i++){const a=Math.PI*(1.08+i*.168);const x=Math.cos(a)*34,y=-26+Math.sin(a)*34;C(x,y,7.5,RED,2);C(x,y,4,'#fff6dc',1)}}},
hotair:{w:90,h:140,draw(){L([-14,-52,-9,-28],INK,1.8);L([14,-52,9,-28],INK,1.8);R(-11,-30,22,16,'#c98a4a',2.2,3);C(-4,-34,4.5,'#f7c9a0',1.6);C(5,-34,4.5,'#f7c9a0',1.6);Q('M-14 -52Q-40 -78 -38 -100Q-34 -134 0 -134Q34 -134 38 -100Q40 -78 14 -52Z',RED,2.6);Q('M-6 -52Q-16 -90 -10 -132Q0 -136 10 -132Q16 -90 6 -52Z',YEL,2);E(-24,-108,4,11,'rgba(255,255,255,.5)',0,.3)}},
sheep:{w:70,h:48,draw(){for(const x of [-12,-5,8,14])L([x,0,x,-12],INK,3.4);B([[-12,-20,10],[0,-24,11],[12,-20,10],[0,-15,11]],'#fff','#fff',2.2);E(20,-26,7,8,'#4a3a4a',2);C(22,-28,1.4,'#fff',0);E(15,-31,5,2.6,'#4a3a4a',1.6,-.6)}},
rainbow:{w:200,h:110,draw(){[RED,'#ff9a3c',YEL,GRN,BLU,'#8a5ad8'].forEach((c,i)=>{X.beginPath();X.arc(0,0,94-i*8,Math.PI,0);X.strokeStyle=c;X.lineCap='butt';lw(8.6);X.stroke()});X.lineCap='round';for(const s of [-1,1])B([[s*74,-4,17],[s*56,0,12],[s*90,0,11]],'#fff','#fff',2.2)}},
/* ---- 宇宙 ---- */
saturn:{w:180,h:210,draw(){C(0,-130,42,'#ffb86a',2.8);X.save();X.beginPath();X.arc(0,-130,40.6,0,7);X.clip();R(-50,-150,100,9,'#ffd9a0',0);R(-50,-128,100,13,'#e88a4a',0);R(-50,-104,100,7,'#ffd9a0',0);X.restore();X.beginPath();X.ellipse(0,-130,78,17,-.25,-.25,Math.PI+.25);X.strokeStyle=INK;lw(12);X.stroke();X.strokeStyle='#ffe9b8';lw(7);X.stroke()}},
earth:{w:120,h:200,draw(){C(0,-136,46,'#4a9af0',2.8);X.save();X.beginPath();X.arc(0,-136,44.6,0,7);X.clip();Q('M-40 -160Q-18 -176 -6 -158Q-2 -142 -20 -132Q-34 -120 -44 -138Z','#5fc06a',0);Q('M6 -128Q26 -142 40 -126Q36 -104 18 -98Q6 -108 6 -128Z','#5fc06a',0);E(6,-168,24,5,'rgba(255,255,255,.8)',0);E(-14,-106,20,4,'rgba(255,255,255,.8)',0);X.restore();C(0,-136,46,null,2.8)}},
rocket:{w:60,h:118,draw(){P([-12,-26,-24,-4,-12,-8],RED,2.4);P([12,-26,24,-4,12,-8],RED,2.4);Q('M-14 -10Q-18 -66 0 -108Q18 -66 14 -10Z','#fff',2.6);Q('M-9.6 -82Q-6 -96 0 -108Q6 -96 9.6 -82Z',RED,2.2);C(0,-58,7.5,'#7ad0f0',2.4);T($L`唐`,0,-32,13,RED)}},
flag:{w:60,h:66,draw(){L([-14,0,-14,-62],INK,5);L([-14,0,-14,-62],'#fff',2);R(-13,-62,38,24,'#fff',2.4);C(6,-50,7,RED,0);E(-14,0,10,3,'rgba(42,22,48,.35)',0)}},
alien:{w:84,h:52,draw(){for(const [x,c,s] of [[-24,'#8af0b0',1],[2,'#d8a0ff',.8],[24,'#8af0b0',.95]]){X.save();X.translate(x,0);X.scale(s,s);Q('M-6 0L-4 -16L4 -16L6 0Z',c,2);L([4,-14,12,-26],INK,5);L([4,-14,12,-26],c,2.6);E(0,-26,11,10,c,2.2);E(-4,-26,3,4.4,INK,0,.3);E(4,-26,3,4.4,INK,0,-.3);L([0,-36,0,-43],INK,2);C(0,-45,2.6,YEL,1.6);X.restore()}}},
crater:{w:90,h:18,draw(){E(0,-6,38,7,'#a8a4c8',2.2);E(2,-5,28,4,'#7a769a',0)}},
moonbase:{w:130,h:74,draw(){X.beginPath();X.arc(-18,0,40,Math.PI,0);X.closePath();fs('#cfeaf8',2.6);L([-18,0,-18,-40],'rgba(42,22,48,.4)',1.6);L([-56,-14,20,-14],'rgba(42,22,48,.4)',1.6);man(-30,'#fff','#8a4b2a',1);R(20,-24,38,24,'#fff',2.4,4);R(30,-18,12,18,'#7a86a8',2);L([50,-24,50,-44],INK,2.6);X.beginPath();X.arc(50,-50,11,.2,Math.PI*.95);X.closePath();fs(RED,2)}},
/* ---- あの世 ---- */
torii:{w:150,h:134,draw(){R(-46,-104,11,104,RED,2.6);R(35,-104,11,104,RED,2.6);R(-54,-84,108,9,RED,2.4);Q('M-68 -122Q0 -108 68 -122L64 -104Q0 -96 -64 -104Z',RED,2.6);Q('M-70 -126Q0 -112 70 -126L68 -119Q0 -106 -68 -119Z',INK,0);R(-13,-102,26,22,'#fff3d6',2);T($L`終点`,0,-91,10,INK)}},
enma:{w:130,h:128,draw(){R(-52,-30,104,30,'#7a3a2a',2.6);Q('M-34 -28Q-36 -66 0 -68Q36 -66 34 -28Z','#5a3a9a',2.6);B([[0,-54,18],[-12,-48,10],[12,-48,10]],'#2b2433',null,2.2);C(0,-74,22,'#f0705a',2.6);R(-24,-108,48,15,'#2b2433',2.4,3);T($L`王`,0,-100,12,YEL);L([-14,-83,-4,-79],INK,3.6);L([14,-83,4,-79],INK,3.6);C(-8,-75,3.2,'#fff',1.6);C(8,-75,3.2,'#fff',1.6);C(-7,-75,1.4,INK,0);C(7,-75,1.4,INK,0);Q('M-10 -65Q0 -70 10 -65Q0 -56 -10 -65Z','#fff',1.8);R(-52,-30,104,30,'#7a3a2a',2.6);T($L`反省してない`,0,-15,12,'#ffe9b8')}},
ghost:{w:86,h:58,draw(){},live(t){for(const [x,s,p] of [[-24,1,0],[4,.8,1.6],[26,.95,3]]){X.save();X.translate(x,-10+Math.sin(t*2+p)*5);X.scale(s,s);Q('M-10 -6Q-14 -36 0 -37Q14 -36 10 -6Q14 4 20 4Q6 10 -2 2Q-8 0 -10 -6Z','#fff',2.2);P([-6,-33,6,-33,0,-43],'#fff',1.6);C(-3,-25,1.6,INK,0);C(4,-25,1.6,INK,0);E(.5,-19,2,2.6,INK,0);E(-9,-16,4,2.6,'#fff',1.6,.5);E(11,-16,4,2.6,'#fff',1.6,.5);X.restore()}}},
higan:{w:70,h:52,draw(){for(const [x,h] of [[-20,30],[0,40],[20,28]]){L([x,0,x,-h],'#3f8a5a',3);for(let i=0;i<7;i++){const a=-Math.PI+i/6*Math.PI;X.beginPath();X.moveTo(x,-h);X.quadraticCurveTo(x+Math.cos(a)*12,-h+Math.sin(a)*4,x+Math.cos(a)*11,-h+Math.sin(a)*11-2);X.strokeStyle='#ff3a4a';lw(2.6);X.stroke()}}}},
lantern:{w:44,h:104,draw(){L([-12,0,-12,-96],INK,5);L([-12,0,-12,-96],'#7a4a2a',2.2);L([-12,-94,10,-94],INK,3);R(0,-88,20,30,'#ffe9b8',2.4,8);for(const y of [-80,-73,-66])L([1,y,19,y],'rgba(42,22,48,.35)',1.4);T($L`霊`,10,-73,11,RED);R(4,-91,12,4,INK,0);R(4,-59,12,4,INK,0)},live(t){X.save();X.globalAlpha*=.2+.08*Math.sin(t*5);C(10,-73,24,'#ffb84a',0);X.restore()}},
sendai:{w:120,h:96,draw(){man(-10,'#8a94b8','#c8c8d8',1,'#dfe6f2');Q('M-20 -33L0 -33L-2 -48L-18 -48Z','#5a5a78',2);L([-24,-33,4,-33],INK,3);X.beginPath();X.ellipse(-10,-54,9,2.6,0,0,7);X.strokeStyle='#ffe58a';lw(2.6);X.stroke();R(6,-46,46,18,'#fff',2,6);T($L`先代の園長`,29,-37,8,INK)}},
hill:{w:200,h:80,draw(){Q('M-96 0Q-70 -44 -36 -40Q-8 -76 28 -52Q62 -60 96 0Z','#5a4a8a',2.6)}}
};
/* 大きな書き割りは遠く、人や小物は手前 */
const SKY=(a,b,d)=>[a,b,d];
/* from：この距離から。far／near：並べる絵。gap：間隔。sky：上・中・下。gr：地面の上と下。ri：山なみの高さと色 */
const Z=[
{id:'yuen',name:$L`ゆうやけ遊園地`,from:0,sky:SKY('#6b4fb0','#ff8a78','#ffdf9a'),ri:[34,58,'#b06a9a','#8a5088'],gr:['#c9a24a','#5b6a2c'],haze:'rgba(255,150,120,.42)',sun:['#fff6d0','#ffbe6a'],cl:['#ffe3d3','#e88a9a'],
 far:['wheel','tent','drop','mgr','tent'],near:['tree','fans','stall','tree','balloon'],say:''},
{id:'machi',name:$L`となり町`,from:250,sky:SKY('#4a5cc0','#ff9a6e','#ffe9a8'),ri:[20,46,'#c08a9a','#9a6a90'],gr:['#b8a898','#6a6070'],haze:'rgba(255,170,120,.36)',sun:['#fff6d0','#ff9a5a'],cl:['#fff0dc','#f0a090'],
 far:['danchi','house','danchi','conbini','house'],near:['pole','obasan','wallcat','post','house','fans'],say:$L`敷地の外に出ました。ここから先は、当園と無関係です。`},
{id:'umi',name:$L`海`,from:600,sky:SKY('#2a8ad8','#7ad8ea','#fff3c0'),ri:[10,26,'#7ab8e0','#5a9ad0'],gr:['#2f8fd8','#15508f'],haze:'rgba(150,220,245,.36)',sun:['#fffbe0','#ffe27a'],cl:['#ffffff','#a8d8f0'],
 far:['island','ship','bigwave','island','yacht'],near:['dolphin','ukiwa','fin','yacht','light','bigwave'],say:$L`本日の波の高さは、測っていません。`},
{id:'yuki',name:$L`雪山`,from:1000,sky:SKY('#4a62b8','#a8bcf0','#f4eefc'),ri:[52,60,'#a8b8e4','#8a9cd4'],gr:['#ffffff','#a8bce4'],haze:'rgba(205,218,250,.5)',sun:['#ffffff','#e8ecff'],cl:['#ffffff','#b8c4ec'],fall:'snow',
 far:['peak','spine','peak','lodge','spine'],near:['spine','snowman','penguin','spine','skier','lodge'],say:$L`暖房はございません。くっついてお乗りください。`},
{id:'kazan',name:$L`激辛火山`,from:1500,sky:SKY('#3a1238','#b8283a','#ff9a3a'),ri:[40,54,'#8a2a40','#5f2038'],gr:['#5a2c44','#ff6a2a'],haze:'rgba(200,50,40,.38)',sun:['#fff0a0','#ff6a2a'],cl:['#8a4a5a','#5a2440'],fall:'ash',
 far:['volcano','rock','volcano','bigchili'],near:['bigchili','onsen','rock','karakan','bigchili'],say:$L`お水の販売は、ふもとで終了しました。`},
{id:'kumo',name:$L`雲の上`,from:2100,sky:SKY('#3a78e8','#8ad4ff','#ffffff'),ri:[26,40,'#ffffff','#e4f0ff'],gr:['#ffffff','#b8d4f8'],haze:'rgba(220,240,255,.45)',sun:['#ffffff','#fff0a0'],cl:['#ffffff','#c4dcf8'],puff:1,
 far:['castle','rainbow','hotair','castle'],near:['kaminari','sheep','hotair','sheep','rainbow'],say:$L`高さの届け出は、出していません。`},
{id:'uchu',name:$L`宇宙`,from:3000,sky:SKY('#0a0a2c','#2a1a5e','#6a3a9a'),ri:[24,34,'#5a4a92','#413476'],gr:['#c8c4e4','#5a5488'],haze:'rgba(60,40,120,.35)',sun:null,cl:null,star:1,
 far:['saturn','rocket','earth','moonbase'],near:['alien','crater','flag','rocket','alien','moonbase'],say:$L`空気は別料金です。`},
{id:'anoyo',name:$L`あの世`,from:4500,sky:SKY('#1a1440','#6a3a8a','#e88ab0'),ri:[30,48,'#7a4a98','#553478'],gr:['#6a5a9a','#241a48'],haze:'rgba(140,80,170,.4)',sun:['#fff0f8','#f0a0c8'],cl:['#d8b8ec','#8a62b0'],star:.4,
 far:['torii','hill','enma','hill'],near:['ghost','higan','lantern','sendai','higan','ghost'],say:$L`お帰りの便は、ございません。`}
];
const LAP=6500;
/* 距離 → 場所。一周したら、また遊園地から */
function at(d){d=Math.max(0,d);const lap=Math.floor(d/LAP),m=d-lap*LAP;let i=Z.length-1;while(i>0&&m<Z[i].from)i--;return{z:Z[i],i,lap,from:lap*LAP+Z[i].from,next:lap*LAP+(i+1<Z.length?Z[i+1].from:LAP)}}
const nextName=d=>{const p=at(d);return p.i+1<Z.length?Z[p.i+1].name:$L`地球一周`};
const nameAt=d=>{const p=at(d);return p.lap?$L`${p.z.name}（${p.lap+1}周目）`:p.z.name};

/* 絵の使い回し。haze があれば遠くの色をかぶせる */
const CA=new Map();
function sheet(k,res,haze){const id=k+'|'+res.toFixed(2)+'|'+(haze||'');let s=CA.get(id);if(s)return s;
 const S=SP[k],pad=6;s=document.createElement('canvas');s.width=Math.ceil((S.w+pad*2)*res);s.height=Math.ceil((S.h+pad*2)*res);
 const old=X;X=s.getContext('2d');X.setTransform(res,0,0,res,s.width/2,(S.h+pad)*res);st();S.draw();
 if(haze){X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-atop';X.fillStyle=haze;X.fillRect(0,0,s.width,s.height)}
 X=old;CA.set(id,s);if(CA.size>150)CA.delete(CA.keys().next().value);return s}
/* (x,y)=足もと、u=大きさ、res=使い回す絵の細かさ */
function put(c,k,x,y,u,t,res,haze){const S=SP[k];if(!S)return;const s=sheet(k,res,haze),f=u/res;
 c.drawImage(s,x-s.width*f/2,y-(S.h+6)*u,s.width*f,s.height*f);
 if(S.live&&u>.12){const old=X;X=c;c.save();c.translate(x,y);c.scale(u,u);if(haze)c.globalAlpha*=.72;st();S.live(t);c.restore();X=old}}
const clearCache=()=>CA.clear();
window.TGPlaces={Z,LAP,SP,at,nextName,nameAt,put,clearCache};
})();
