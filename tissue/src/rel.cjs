// 公開用の絵と動画を作る。リポジトリの一番上で `python3 -m http.server 8123` を動かしてから node tissue/src/rel.cjs <コマを置くフォルダ>
const{chromium}=require('playwright'),fs=require('fs'),{execSync}=require('child_process'),out=process.argv[2],root=require('path').join(__dirname,'../..');
const PLAY=()=>{const D=1/60;let n=0;window.go=(k,f)=>{for(let a=0;a<k;a++){G.step(D);G.draw();f&&f()}};window.grab1=(stop)=>{let c=0;while(!G.s.ready&&c++<600)go(1);G.press();for(let a=0;a<600&&(!G.s.S.nx||G.s.S.e<stop);a++){G.pull(Math.max(.012,Math.min(.05,-G.s.S.e*.1)));go(1)}}};
const DECK={none:1,odd:['daikon'],you:null,aud:true};
(async()=>{const b=await chromium.launch();
 const open=async(w,h,d)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:d,locale:'ja'});await p.route(u=>!u.href.includes('localhost'),r=>r.abort());await p.goto('http://localhost:8123/tissue/');
  await p.addStyleTag({content:'#box{max-width:none!important}'});await p.evaluate(D=>{dispatchEvent(new Event('resize'));let s=20;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};G.force(D);const i=G.nx.pp.findIndex(x=>x.id==='daikon');[G.nx.pp[i],G.nx.pp[3]]=[G.nx.pp[3],G.nx.pp[i]];const j=G.nx.pp.findIndex(x=>x.id==='obasan');[G.nx.pp[j],G.nx.pp[5]]=[G.nx.pp[5],G.nx.pp[j]]},DECK);await p.waitForTimeout(1500);await p.click('#go');await p.evaluate(()=>window.HOLD=1);await p.evaluate(PLAY);return p};
 // 絵: 人が引き出されて、次の人の顔が出ているところ
 const ja='"Inter","Noto Sans JP Thin","Noto Sans JP","Noto Sans CJK JP","Noto Sans JP","IPAGothic",sans-serif',shot=async(w,h,k,e,up)=>{const p=await open(w,h,2);const u=await p.evaluate(([k,e,up])=>{for(let n=0;n<k;n++){grab1(-.015);G.up();go(200)}window.CLEAN=up;grab1(e);return document.getElementById('c').toDataURL('image/png')},[k,e,up]);await p.close();return u};
 const page=async(w,h,html,f,q,type)=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(`<style>*{margin:0;box-sizing:border-box;font-synthesis:none}body{width:${w}px;height:${h}px;overflow:hidden;position:relative;background:#fff;color:#0c5a47;font:800 20px ${ja}}</style>`+html);await p.waitForTimeout(300);const t=out+'/x.png';await p.screenshot({path:t});execSync(`convert ${t} -quality ${q} ${root}/${f}`);await p.close()};
 const a=await shot(620,640,5,-.34,-.03);
 await page(400,400,`<div style="height:72px;text-align:center;font-size:36px;line-height:66px;white-space:nowrap">ティッシュは1人ずつ</div><div style="height:328px;border-top:5px solid #0c5a47;background:url(${a}) 50% 14%/100%"></div>`,'img/icon-tissue.webp',82);
 const c=await shot(620,640,5,-.34,.06);
 await page(1200,630,`<div style="position:absolute;left:44px;top:120px;font-size:72px;line-height:1.35;white-space:nowrap">ティッシュは<br>1人ずつ<br>お取りください</div><div style="position:absolute;left:46px;top:446px;font-size:29px;font-weight:700;color:#1d2b27;line-height:1.6">次の人の顔が出たら、はなします。</div><div style="position:absolute;left:46px;bottom:40px;font-size:21px;font-weight:700">とうがらしGAMES　tgarashigames.com</div><div style="position:absolute;left:580px;top:0;width:620px;height:630px;border-left:6px solid #0c5a47;background:url(${c}) 50% 0/100%"></div>`,'img/og/tissue.jpg',86);
 if(process.argv[3]==='絵'){await b.close();return}let p;
 // 動画: 20コマ/秒で9秒
 p=await open(480,542,1);await p.evaluate(()=>{grab1(-.01);G.up();go(70)});
 let plan={k:0};for(let f=0;f<180;f++){await p.evaluate(()=>{const P=window.P||(window.P={w:0});for(let a=0;a<3;a++){const s=G.s;if(s.mode==='play'){if(s.ph==='idle'){if(s.ready&&P.w++>16){G.press();P.w=0;P.h=0}}else if(s.ph==='pull'){const S=s.S;if(S.nx&&S.e>-.012){if(P.h++>7)G.up()}else G.pull(S.e<-.35?.034:Math.max(.006,-S.e*.06))}}G.step(1/60)}G.draw();document.getAnimations().forEach(a=>{if(a.playState==='finished'||a.__t===undefined){a.pause();a.__t=a.__t||0}a.currentTime=a.__t+=50})});
  await p.screenshot({path:`${out}/f${String(f).padStart(3,'0')}.png`})}
 await p.close();await b.close();
 execSync(`ffmpeg -y -v error -framerate 20 -i ${out}/f%03d.png -c:v libx264 -pix_fmt yuv420p -crf 29 -preset slow -movflags +faststart ${root}/img/play/tissue.mp4`);execSync(`convert ${out}/f${process.argv[3]||'035'}.png -quality 82 ${root}/img/play/tissue.webp`)})();
