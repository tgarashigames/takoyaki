/* レシートの中身。block = {h: 高さ(cm), draw(g) …左上が(0,0)、1cm=S px の絵}。
   紙は上へ上へと出てくるので、あとから出るものほど上に来る。1つの block の中だけは、上から下へ読む */
(function(){
'use strict';
const S=35.2,W=440,F='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif',INK='#060608',M=26;
const fit=(g,s,w,px,wt)=>{do g.font=wt+' '+px+'px '+F;while(g.measureText(s).width>w&&--px>14);return px};
const txt=(g,s,x,y,px,a='left',wt=700,w=W-M*2)=>{g.fillStyle=INK;g.textAlign=a;g.textBaseline='middle';fit(g,s,w,px,wt);g.fillText(s,x,y)};
const dash=(g,y)=>{g.fillStyle=INK;for(let x=M;x<W-M;x+=14)g.fillRect(x,y-1.5,8,3)};
const bars=(g,y,h,n)=>{g.fillStyle=INK;let x=M+30,r=n*7919+5;while(x<W-M-34){r=(r*16807)%2147483647;const w=2+r%3*2;g.fillRect(x,y,w,h);x+=w+2+(r>>5)%3*2}};
/* 2行までに分ける */
function wrap(g,s,px){g.font='800 '+px+'px '+F;const w=W-M*2;if(g.measureText(s).width<=w)return[s];let b=-1;const a=s.split(' ');if(a.length===2)return a;for(let i=1;i<s.length;i++)if(g.measureText(s.slice(0,i)).width<=w&&!/[」）。、ーっょゃゅ]/.test(s[i])&&!/[「（]/.test(s[i-1]))b=i;return[s.slice(0,b),s.slice(b)]}
const B=(h,draw)=>({h,draw});
const line=(s,px=32,h=1.5,a='center')=>B(h,g=>txt(g,s,a==='center'?W/2:M,h*S/2,px,a));
const pair=(a,b,h=1.5)=>B(h,g=>{txt(g,a,M,h*S/2,31,'left',600,250);txt(g,b,W-M,h*S/2,31,'right',600,150)});
const PAPER=window.PAPER={S,
 head:t=>B(3.4,g=>{g.fillStyle=INK;g.fillRect(M-8,.35*S,W-M*2+16,2.6*S);g.fillStyle='#f6f4ee';g.textAlign='center';g.textBaseline='middle';fit(g,t,W-M*2-10,50,800);g.fillText(t,W/2,1.68*S)}),
 item:(n,v)=>B(6,g=>{const l=wrap(g,n,46),y=l.length>1?[1.15,2.65]:[1.9];l.forEach((s,i)=>txt(g,s,M,y[i]*S,46,'left',800));txt(g,v,W-M,4.35*S,50,'right',800);dash(g,5.5*S)}),
 dots:()=>B(2,g=>txt(g,'・・・・・・',W/2,S,40,'center',800)),
 /* すきまを埋めるもの */
 fill:[
  n=>B(5,g=>{bars(g,.5*S,3*S,n);txt(g,String(49e5+n*7777).padStart(7,'0')+'  '+(n*37%900+100),W/2,4.1*S,26,'center')}),
  ()=>line('まだ つづきます',40,2.4),
  n=>B(4.6,g=>{dash(g,.3*S);txt(g,'小計',M,1.3*S,34);txt(g,n*3%97+'点',W-M,1.3*S,34,'right');txt(g,'お返し',M,2.9*S,34);txt(g,'このレシート',W-M,2.9*S,34,'right',600,230);dash(g,4.2*S)}),
  ()=>B(6.2,g=>{g.strokeStyle=INK;g.lineWidth=4;g.setLineDash([14,9]);g.strokeRect(M,.4*S,W-M*2,5.4*S);g.setLineDash([]);txt(g,'クーポン',W/2,1.4*S,34,'center',800,300);txt(g,'30%引き',W/2,3*S,62,'center',800,320);txt(g,'きのうまで',W/2,4.8*S,34,'center',600,300)}),
  ()=>B(3,g=>{txt(g,'この線で 切らないでください',W/2,.9*S,28,'center');g.fillStyle=INK;for(let x=0;x<W;x+=26)g.fillRect(x,2.1*S,15,3)}),
  ()=>pair('担当','読み上げ中',1.9),
  ()=>B(7,g=>{txt(g,'スタンプカード',W/2,.9*S,36,'center',800);g.strokeStyle=INK;g.lineWidth=3;for(let i=0;i<10;i++){const x=M+39+i%5*78,y=(2.7+(i/5|0)*2.3)*S;g.beginPath();g.arc(x,y,31,0,7);g.stroke();if(i<9)txt(g,'済',x,y+1,34,'center',800,50)}}),
  ()=>line('＊ ＊ ＊ ＊ ＊ ＊ ＊',34,1.8),
  ()=>B(4.4,g=>{txt(g,'ご意見を お聞かせください',W/2,.9*S,30,'center');['はい','はい','はい'].forEach((s,i)=>{g.strokeStyle=INK;g.lineWidth=3;g.strokeRect(M+18+i*130,2.2*S,30,30);txt(g,s,M+58+i*130,2.2*S+16,32,'left',600,80)})}),
  ()=>B(2.6,g=>{dash(g,.3*S);txt(g,'余白も、商品です',W/2,1.35*S,32,'center');dash(g,2.35*S)}),
  ()=>line('↑ しっかり 引いてください ↑',30,2),
  n=>pair('レジ2','No.'+(1000+n),1.7)],
 /* はじめから出ている分。[下（手もと）から順] */
 top:[line('いらっしゃいませ',44,2.6),0,6,line('レジ袋 ご利用なし',32,2),8,3,line('＊ 大切に 保管してください ＊',28,2),B(5,g=>{bars(g,.5*S,3*S,77);txt(g,'0001601  001',W/2,4.1*S,26,'center')}),line('またの お越しを',34,1.8),line('ただいまの おつりで',30,1.8),B(7,g=>{g.lineWidth=5;g.strokeStyle=INK;g.strokeRect(M,.5*S,W-M*2,6*S);txt(g,'おにぎり',W/2,1.9*S,52,'center',800,320);txt(g,'1点で この長さ',W/2,3.7*S,38,'center',800,330);txt(g,'当店だけ',W/2,5.3*S,38,'center',700,320)}),
  line('とうがらしマート',54,3.2),line('毎度 ありがとうございます',30,1.7),line('領 収 証',46,2.8),pair('1月2日（土）','レジ2'),B(1,g=>dash(g,.5*S)),pair('おにぎり','¥160',2),B(1,g=>dash(g,.5*S)),pair('合計','¥160',2.2),pair('お預かり','¥200'),pair('お返し','¥40'),pair('レシート','あり〼'),B(1,g=>dash(g,.5*S)),line('ここから 本日の明細です',30,2)]};
PAPER.top=PAPER.top.map(b=>typeof b==='number'?PAPER.fill[b](b+21):b);
/* 紙の地。感熱紙のうすいむらと、かすれ */
PAPER.base=(g,k)=>{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#f6f4ee';g.fillRect(0,0,W,352)};
PAPER.worn=(g,k)=>{g.setTransform(1,0,0,1,0,0);let r=Math.abs(k*7919+77)%2147483647||1;const n=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<7;i++){g.fillStyle=`rgba(246,244,238,${.1+n()*.3})`;const x=n()*W;g.fillRect(x,0,1+n()*2,352)}for(let i=0;i<5;i++){g.fillStyle=`rgba(246,244,238,${n()*.35})`;g.fillRect(0,n()*352,W,1+n()*2)}
 const l=g.createLinearGradient(0,0,W,0);l.addColorStop(0,'rgba(70,64,50,.10)');l.addColorStop(.06,'rgba(70,64,50,0)');l.addColorStop(.94,'rgba(70,64,50,0)');l.addColorStop(1,'rgba(70,64,50,.10)');g.fillStyle=l;g.fillRect(0,0,W,352)};
})();
