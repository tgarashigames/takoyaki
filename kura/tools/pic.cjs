// アイコン、シェア用の画像、表紙
const n=require('@napi-rs/canvas'),fs=require('fs'),R='/home/claude/takoyaki/img/';n.GlobalFonts.registerFromPath('font/Dela.ttf','Dela Gothic One');n.GlobalFonts.registerFromPath('font/ShipporiMincho-SemiBold.ttf','Shippori Mincho');
(async()=>{const A=await n.loadImage('out/im_3A.png'),C=await n.loadImage('out/im_3C.png'),W=960,H=1084,c=n.createCanvas(W,H),x=c.getContext('2d');
const cut=[W*.56,W*.44];const z=1.04,draw=(x,im,b)=>{x.save();x.filter=b;x.drawImage(im,-W*(z-1)/2,-H*(z-1)*.55,W*z,H*z);x.restore()};
draw(x,A,'brightness(1.08) contrast(1.05)');x.save();x.beginPath();x.moveTo(cut[0],0);x.lineTo(W,0);x.lineTo(W,H);x.lineTo(cut[1],H);x.clip();draw(x,C,'none');x.restore();
for(const[w,a]of[[46,.10],[26,.16],[12,.3],[5,.95]]){x.strokeStyle=`rgba(255,236,190,${a})`;x.lineWidth=w;x.beginPath();x.moveTo(cut[0],-10);x.lineTo(cut[1],H+10);x.stroke()}
const v=x.createRadialGradient(W/2,H*.5,H*.3,W/2,H*.5,H*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=v;x.fillRect(0,0,W,H);
const half=(s,w,h,sx=0,sy=0,sw=W,sh=H)=>{const o=n.createCanvas(w,h),g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s,sx,sy,sw,sh,0,0,w,h);return o};
fs.writeFileSync(R+'play/kura.webp',half(c,480,542).toBuffer('image/webp',86));
// アイコン
const ic=n.createCanvas(800,800),g=ic.getContext('2d');g.drawImage(c,0,124,960,960,0,0,800,800);
const word=(t,cx,y,s,col,rot)=>{g.save();g.translate(cx,y);g.rotate(rot);g.font=s+'px "Dela Gothic One"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=s*.34;g.strokeText(t,0,0);g.strokeStyle='#1c0d08';g.lineWidth=s*.2;g.strokeText(t,0,0);g.fillStyle=col;g.fillText(t,0,0);g.restore()};
word('脱出',400,262,172,'#e8192c',-.03);word('蔵からの',400,112,140,'#ffcf1a',-.05);
fs.writeFileSync(R+'icon-kura.webp',half(ic,400,400,0,0,800,800).toBuffer('image/webp',88));
// シェア用
const o=n.createCanvas(1200,630),q=o.getContext('2d');q.save();q.filter='blur(34px) brightness(.42)';q.drawImage(c,-80,-380,1360,1536);q.restore();q.fillStyle='rgba(8,4,2,.28)';q.fillRect(0,0,1200,630);
q.save();q.shadowColor='rgba(0,0,0,.6)';q.shadowBlur=26;q.shadowOffsetY=10;q.fillStyle='#fff';q.beginPath();q.roundRect(62,62,432,432,34);q.fill();q.restore();q.save();q.beginPath();q.roundRect(70,70,416,416,28);q.clip();q.drawImage(ic,70,70,416,416);q.restore();
q.fillStyle='#fff';q.textBaseline='alphabetic';q.font='66px "Dela Gothic One"';q.fillText('蔵からの脱出',544,256);q.font='34px "Shippori Mincho"';q.fillStyle='#f2e8d8';q.fillText('大人の自分と、七つの自分。二つの時間を',546,324,600);q.fillText('行き来して、古い蔵から外へ出る。',546,376);
q.fillStyle='#cf2f1e';q.fillRect(0,560,1200,70);q.fillStyle='#fff';q.textBaseline='middle';q.font='32px "Dela Gothic One"';q.fillText('とうがらしGAMES',46,595);q.font='32px "Shippori Mincho"';q.textAlign='right';q.fillText('tgarashigames.com/kura/',1160,595);
fs.writeFileSync(R+'og/kura.jpg',o.toBuffer('image/jpeg',86));
const s=n.createCanvas(1560,630),t=s.getContext('2d');t.drawImage(o,0,0,900,472);t.drawImage(ic,910,0,300,300);t.drawImage(c,1220,0,340,384);fs.writeFileSync('out/pic.png',s.toBuffer('image/png'))})()
