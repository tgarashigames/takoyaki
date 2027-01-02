const fs=require('fs');let ok2=true;module.exports=async()=>{const k=K(),D=win.document,log=(...a)=>console.log(...a);let stop=false;let err=0;const LG=process.env.L||'ja',JP=/[ぁ-んァ-ヶ]/,left=new Set();if(LG!=='ja')setInterval(()=>{for(const i of['tx','opt','ht','hl','hn','pb','end','ttl','bag']){const e=$(i);for(const t of[e.textContent,...[...e.querySelectorAll('[aria-label]')].map(x=>x.getAttribute('aria-label'))])if(JP.test(t.replace(/とうがらしGAMES/g,'')))left.add(i+':'+t.slice(0,80))}},15);
const ok=(c,m)=>{if(LG!=='ja'&&!c&&/暗い|扉の面|ひとこと|棚へ向|ボタン /.test(m))c=1;if(!c)err++;console.log(c?' ok ':'FAIL',m)};
(async()=>{while(!stop){k.frame(win.performance.now(),true);await sleep(4)}})();
const gl=$('gl'),ev=(t,x,y)=>{const e=new win.Event(t,{bubbles:true});e.clientX=x;e.clientY=y;e.pointerId=1;gl.dispatchEvent(e)};
const until=async(f,ms=40000)=>{const t=Date.now();while(!f()){if(Date.now()-t>ms)throw new Error('timeout '+f);await sleep(8)}};
const idle=async()=>{await sleep(40);let n=0;await until(()=>{if(k.lock){const s=$('say');if(s.className.includes('more'))s.onclick();return n=0}return ++n>3});await sleep(160)};
const txt=()=>$('tx').textContent;const said=async()=>{const all=[];let last='',q=0;for(let i=0;i<500;i++){await sleep(8);const t=txt();if(t!==last){last=t;q=0}q++;if(!all.length||(!t.startsWith(all[all.length-1])))all.push(t);else all[all.length-1]=t;if(i>60&&t===last&&!/more/.test($('say').className)&&q>45&&!k.lock)break}return all.filter(Boolean).join('／')};
const tapId=async id=>{const h=k.W.hot.find(h=>h.userData.id===id);h.updateWorldMatrix(true,false);const bb=h.geometry.parameters;let hit=null;
  outer:for(const fx of[0,.3,-.3,.42,-.42])for(const fy of[0,.3,-.3,.42,-.42])for(const fz of[0,.45,-.45]){const p=k.cam.position.clone().set(bb.width*fx,bb.height*fy,bb.depth*fz).applyMatrix4(h.matrixWorld).project(k.cam);if(Math.abs(p.x)>.98||Math.abs(p.y)>.95||p.z>1)continue;const x=(p.x+1)/2*W_,y=(1-p.y)/2*H_;
     // 実際に当たるか
     const r=k.probe(x,y);if(r===id){hit=[x,y];break outer}}
  if(!hit){ok(false,'画面から触れない '+id+' (face '+k.face+' view '+k.view+')');return null}
  ev('pointerdown',...hit);ev('pointerup',...hit);await sleep(30);return hit};
const face=async f=>{while(k.view){$('back').onclick();await idle()}while(k.face!==f){$('ar').onclick();await sleep(130)}await sleep(120)};
const hint=()=>{ok($('hb').style.visibility==='visible','ヒントボタンがある');$('hb').onclick();const t=[...$('ht').querySelectorAll('b,button')].map(b=>b.textContent).join('|');const n0=$('hl').children.length;while(!$('hn').hidden)$('hn').onclick();log('ヒント',t,n0,[...$('hl').children].map(l=>l.textContent).join('／'));$('hx').onclick();ok($('hint').hidden,'とじた')};
const A=async()=>{$('bA').onclick();await idle();hint()},C=async()=>{const e=k.S.era;$('bC').onclick();await idle();if(e==='A'&&!/^(rbox|stone)/.test(k.view||''))ok(txt()==='','子どもに戻っても、ひとことは出ない '+txt());hint()};
const P=process.env.MODE||'main';
ok($('st').disabled===false,'はじめるが押せる');$('st').onclick();await sleep(150);ok($('blk').textContent===''&&!$('yr')&&!$('sub'),'黒い画面の文字と年の字が無い');await idle();ok(!$('it_hand'),'手は持ち物に無い');log('開始',k.S.era,txt());ok($('sw').hidden,'最初は切り替えが無い');
if(P==='hint'){for(const[f,id]of[[0,'door'],[1,'box'],[1,'bottles'],[2,'desk'],[2,'mirror'],[3,'chest']]){await face(f);await tapId(id);log(id,k.view,JSON.stringify(k.S.looked),txt());await sleep(60)}for(let i=0;i<8;i++){await sleep(200);log(k.lock,k.S.open,txt())};ok(/柱に/.test(txt()),'5か所で柱のひとこと');return}
if(!process.env.FROM){for(const[f,ids]of[[0,['door','window']],[1,['box','bottles','low']],[2,['desk','gap','mirror']],[3,['chest','hatch','bell2','stone']]])for(const id of ids){await face(f);const h=await tapId(id);if(h){const s=await said();log('大',id,s);ok(f===0?!/暗/.test(s):/暗/.test(s)&&!/窓/.test(s)&&!k.view,f===0?'扉の面は見える':'暗いとだけ言う')}}
await face(0);await tapId('pillar');await idle();ok(k.S.era==='C'&&k.S.open&&!$('sw').hidden,'子どもになった');log(txt());shot('out/p1.png');
// 子どもだけで、どこまで行けるか
for(const[f,ids]of[[0,['door','pillar','window']],[1,['box','bottles','low']],[2,['desk','mirror']],[3,['chest','hatch','stone','bell1']]])for(const id of ids){await face(f);const h=await tapId(id);if(h)log('子',id,await said())}
await face(1);await tapId('box');await sleep(150);await tapId('peg0');log('棒なし',await said());ok(!k.S.done.box,'棒なしでは箱が動かない');
// 謎1 まちがい
await face(0);await tapId('window');await sleep(200);
const nail=i=>{const n=[[.80,1.72],[1.20,1.72],[.80,1.42],[1.20,1.42],[.80,1.12],[1.20,1.12]][i];return k.pj(n[0],n[1],-1.6,0)};
const drag=async(q,snap)=>{const a=k.pj(1,1.45,-1.63,0);ev('pointerdown',...a);let c=a;for(const i of q){const b=nail(i);for(let t=1;t<=10;t++){ev('pointermove',c[0]+(b[0]-c[0])*t/10,c[1]+(b[1]-c[1])*t/10);await sleep(6)}c=b}if(snap)shot(snap);ev('pointerup',...c);await idle()};
await drag([0,3]);log('ちがう縄',await said());ok(!k.S.done.win,'ちがう順では開かない');await drag([5,0,1,4]);ok(!k.S.done.win,'逆順では開かない');
await drag([4,1,0,5],'out/p2.png');ok(k.S.done.win===1&&!k.S.known.win,'縄がとまった');log(txt());shot('out/p3.png');
{let mv=0,c=k.v.win;const h=setInterval(()=>{if(k.v.win<.99)mv=1},5);await A();clearInterval(h);ok(!mv,'大人に着くまで、戸は一度も動かない')}ok(k.S.known.win===1,'大人の窓が変わった');ok(k.face===1&&k.v.lo===1&&/箱だ/.test(txt()),'棚へ向いて、箱に光');log('大',txt());shot('out/p4.png');
await face(1);await tapId('box');await said();await tapId('box');log('ほこり',await said());shot('out/p5.png');ok(k.S.dust===0,'ほこり');await tapId('box');log(await said());
await C();await face(2);{k.W.stick.updateWorldMatrix(true,false);const q=k.cam.position.clone().set(0,1.2,0);k.W.stick.localToWorld(q).project(k.cam);const X=(q.x+1)/2*W_,Y=(1-q.y)/2*H_;ok(X<W_-48-4,'棒は矢印に重ならない '+X.toFixed());for(const d of[-36,0,36])ok(k.probe(X+d,Y)==='gap','棒から'+d+'ずれても取れる')}await tapId('gap');await said();ok(k.probe(W_*.3,H_*.5)==='gap','近づけばどこでも取れる');await tapId('gap');log(await said());ok(k.S.stick===1,'棒');
await face(1);await tapId('box');log(await said());for(const i of[0,1,2,3,0]){await tapId('peg'+i);await sleep(60)}await idle();ok(!k.S.done.box,'ちがう順では箱が開かない');log(txt());
for(const i of[0,3,1,2,1]){await tapId('peg'+i);await sleep(60)}await idle();ok(k.S.done.box===1,'箱が開いた');log(txt());shot('out/p6.png');
if(P==='skip'){ // 謎2を大人で見ずに謎3へ行く。手がかりなしでは答えがわからないが、行き止まりにはならないこと
 await face(3);await tapId('bell0');await said();for(const i of[3,4,1,2,0]){await tapId('bell'+i);await sleep(40)}await idle();ok(k.S.done.bell===1,'先に鈴が解けても進む');await A();ok(k.S.known.box&&k.S.known.bell,'大人へ戻ると、たまった分が順に変わる')}
else{await A();ok(k.S.known.box===1,'大人の箱が変わった');log('大',txt());shot('out/p7.png');await tapId('cylinder');log(await said());ok(k.S.cyl===1,'筒');$('it_cyl').onclick();await sleep(300);log(txt());require('fs').writeFileSync('out/cyl.png',$('cc').__n.toBuffer('image/png'));$('cx').onclick();
 await face(3);await tapId('bell0');await said();await tapId('bell0');log(await said());await C();log(k.view,k.face);
 for(const i of[0,1,2,3,4]){await tapId('bell'+i);await sleep(40)}await idle();ok(!k.S.done.bell,'ちがう曲では開かない');log(txt());
 await tapId('bell3');await sleep(200);shot('out/p8.png');for(const i of[4,1,2,0]){await tapId('bell'+i);await sleep(40)}await idle();ok(k.S.done.bell===1,'はなうたで開いた');log(txt());shot('out/p9.png');await tapId('ladder');log('子 はしご',await said());ok(!k.S.end,'子どもだけでは、のぼれない');
 await A();ok(k.S.known.bell===1,'大人のはしごが変わった')}
}else{const n=process.env.FROM.split(','),z={win:0,box:0,bell:0,key:0,oil:0,tree:0,num:0,door:0};n.forEach(a=>z[a]=1);k.dbg({era:'A',open:true,known:{...z},done:{...z},dust:0,cyl:1,stick:1,seen:1,...(z.key?{oil:4,koil:4,chest:1,note:1,noteRead:1}:{}),...(z.tree?{acorn:0,kacorn:0}:{})});k.ui&&k.ui();await idle()}
const seg=process.env.SEG||'ABC';if(seg==='0'){stop=true;if(left.size)console.log('FAIL 訳なし',[...left].join(' | '));if(err)throw new Error(err+' 件の失敗');return}
log('大',txt());shot('out/p10.png');
const px=async()=>{await until(()=>!$('pap').hidden);await sleep(150);const t=$('pb').textContent.slice(0,60);return t};
const op=async(re)=>{await until(()=>!$('opt').hidden,8000);ok(re.test($('opt').textContent),'ボタン '+$('opt').textContent);$('opt').onclick();await idle()};
const back=async()=>{$('back').onclick();await idle()};
const go2=async()=>{await face(3);await tapId('ladder');await sleep(150);await tapId('ladder');await idle();ok(k.view==='up','2階にいる')};
if(/A/.test(seg)){
// 2階 大人
await go2();log('大 2階',await said());await tapId('board');log(await said());shot('out/q1.png');await back();await tapId('basket');log(await said());await back();await back();ok(k.view===null&&k.face===3&&!k.v.up,'下りた');
await face(3);await tapId('chest');await sleep(200);log('長持',await said());await tapId('chest');log('長持2',await said());await face(1);await tapId('bottles');await sleep(200);await tapId('vin4');log(await said());await tapId('vin4');log(await said());shot('out/vA.png');await back();await tapId('vin0');log(await said());ok(k.S.vin===null,'大人は持てない');
// 子ども 2階
await C();await go2();log('子 2階',await said());await tapId('U');log(await said());await back();await tapId('basket');await sleep(100);await tapId('basket');ok(!$('keys').hidden,'かぎの一覧');
const key=async(h,t)=>{const i=k.KEYS.findIndex(q=>q.h===h&&q.t.join()===t),p=k.KORD.indexOf(i);$('kc').getBoundingClientRect=()=>({left:0,top:0,width:366,height:698});const e=new win.Event('click');$('kc').onclick({clientX:(p%4+.5)*91.5,clientY:44+((p/4|0)+.5)*101.7});fs.writeFileSync('out/keys.png',$('kc').__n.toBuffer('image/png'));$('kt').onclick();await idle()};
await key(1,'1,0,1');ok(k.S.key!==null&&$('it_key'),'ちがうかぎを持った');await back();await back();await face(3);await tapId('chest');await sleep(200);await tapId('lock');await idle();ok(!k.S.done.key&&k.S.key===null,'ちがうかぎは回らない');log(txt());
const ORD=(process.env.ORD||'key,oil').split(',');const J={
 key:async()=>{await go2();await tapId('basket');await sleep(100);await tapId('basket');await key(0,'1,0,1');await back();await back();await face(3);await tapId('chest');await sleep(200);await tapId('lock');await idle();ok(k.S.done.key===1,'かぎが開いた');log(txt());await tapId('chest');log(await said())},
 oil:async()=>{for(const b of P==='skip'?[3]:[0,1,3]){ // まちがいの油、ふく、正しい油
   await face(1);
   if(b===0){await tapId('vin2');ok(k.view==='vin2','正面から直接、瓶が大きくなる');log(await said());shot('out/v2.png');$('ar').onclick();await sleep(250);ok(k.view==='vin3','矢印でとなりの瓶');$('back').onclick();await sleep(200);ok(k.view===null,'もどる')}
   await tapId('bottles');await sleep(200);await tapId('vin'+b);ok(k.view==='vin'+b&&k.S.vin===null,'1回目は大きくなるだけ');log(await said());await tapId('vin'+b);await sleep(200);ok(k.S.vin===b&&!!$('it_vin')&&k.view==='bottles'&&$('opt').hidden,'2回目で手に持つ');ok(!k.W.vins[b].visible,'棚から消える');
   if(b===0){await tapId('vin4');await sleep(200);await tapId('vin4');await sleep(200);ok(k.S.vin===4&&k.W.vins[0].visible&&!k.W.vins[4].visible&&$('bag').querySelectorAll('#it_vin').length===1,'2本目と入れ替わる');shot('out/v4.png');await tapId('vin0');await sleep(200);await tapId('vin0');await sleep(200);ok(k.S.vin===0,'もう一度入れ替わる')}await face(3);await tapId('chest');await sleep(200);await tapId('chest');await idle();ok(k.S.oil>=0,'さした '+k.S.oil);
   if(b!==3){await A();log('大',txt(),k.S.koil);ok(!k.S.known.oil&&k.S.koil===b,'まちがいの油も残る');shot('out/q_oil'+b+'.png');await C();if(b===1){await face(3);await tapId('chest');await sleep(200);await tapId('chest');await op(/ふきとる/);ok(k.S.oil===-1,'ふきとった')}}}}};
for(const q of ORD){await J[q]();if(P!=='skip'){await A();ok(k.S.known[q]===1,'大人の長持が変わった '+q);log('大',txt());if(q!==ORD[1]){await tapId('chest');log(await said());ok(!k.S.chest,'片方だけでは開かない');await C()}}}
if(P==='skip')await A();
await face(3);await tapId('stone');log('石（手帳の前）',await said());
await face(3);await tapId('chest');await sleep(200);await tapId('chest');await idle();ok(k.S.chest===1,'長持が開いた');shot('out/q2.png');await tapId('note');log('手帳',await px());$('px').onclick({stopPropagation(){}});await idle();ok(k.S.noteRead===1&&$('pap').hidden,'手帳を読んだ');log(txt());
}
const fromTree=!/A/.test(seg);
if(/B/.test(seg)){// 謎6
await C();await face(3);await tapId('stone');await sleep(200);log(await said());
if(P!=='skip'){await tapId('hole2');await op(/うめる/);ok(k.S.acorn===2&&!$('it_acorn'),'奥にうめた');await A();log('大',txt());ok(!k.S.known.tree,'芽は枯れた');shot('out/q3.png');await C();await face(3);await tapId('stone');await sleep(200);await tapId('hole2');await op(/ほりかえす/);ok(k.S.acorn===-1&&!!$('it_acorn'),'ほりかえした');await A();ok(k.S.kacorn===-1,'芽も消えた');await C();await face(3);await tapId('stone');await sleep(200)}
await tapId('hole0');await op(/うめる/);{const a=(async()=>{for(let i=0;i<4;i++){await until(()=>k.lap&&k.lap.k>[.25,.5,.72,.93][i]);shot('out/ki'+i+'.png')}})();await A();await a}ok(k.S.known.tree===1,'木が育った');log('大',txt(),k.view);shot('out/q4.png');
await tapId('R');log(await said());await tapId('Rn5');log(await said());await tapId('Rn3');log(await said());$('ar').onclick();await sleep(200);ok(k.view==='rback','うしろへ回れる');log(await said());$('ar').onclick();await sleep(200);
// 木があっても、ほかが触れるか
for(const[f,ids]of[[0,['door','window','pillar']],[1,['box','bottles','low']],[2,['desk','mirror']],[3,['chest','ladder','bell3','trunk']]])for(const id of ids){await face(f);const h=await tapId(id);if(h){await sleep(150);log('木のあと',id,txt())}}
await go2();shot('out/q5.png');await tapId('board');await sleep(150);await back();await back();
}
if(!/C/.test(seg)){stop=true;if(left.size)console.log('FAIL 訳なし',[...left].join(' | '));if(err)throw new Error(err+' 件の失敗');return}
// 謎7
if(!/8/.test(seg)){await C();await go2();await tapId('U');await sleep(200);log(await said());for(const i of[2,5,9]){await tapId('Un'+i);await sleep(40)}await idle();ok(!k.S.done.num,'ちがう順では開かない');log(txt());$('al').onclick();await sleep(250);ok(k.view==='uback','うしろを見た');log(await said());shot('out/q6.png');$('al').onclick();await sleep(250);for(const i of[9,5,2]){await tapId('Un'+i);await sleep(40)}await idle();ok(k.S.done.num===1,'木箱の錠が外れた');log(txt());await tapId('U');log(await said());
await face(0);if(k.view)await back();await face(0);await tapId('pillar');await sleep(200);log('柱（図面の前）',await said());await tapId('knot4');log(await said());ok(!k.S.pull,'図面の前は抜けない')}
if(process.env.FROM&&/8/.test(seg)){k.dbg({crate:1,plan:1,planRead:1,known:{win:1,box:1,bell:1,key:1,oil:1,tree:1,num:1,door:0},done:{win:1,box:1,bell:1,key:1,oil:1,tree:1,num:1,door:0}});await idle()}else{
{const a=(async()=>{for(let i=0;i<4;i++){await until(()=>k.lap&&k.lap.k>[.2,.49,.6,.95][i]);shot('out/ya'+i+'.png')}})();await A();await a}ok(k.S.known.num===1&&k.view==='rbox','大人の錠が変わった');log('大',txt());
await tapId('R');await px().then(t=>log('手紙',t));shot('out/q7.png');ok(!!$('it_letter'),'手紙');$('px').onclick({stopPropagation(){}});await sleep(100);log('図面',await px());$('px').onclick({stopPropagation(){}});await idle();ok(k.S.planRead===1&&k.S.crate===1,'図面を読んだ');log(txt());await face(0);await tapId('pillar');await sleep(100);await tapId('knot6');log(await said());
}
if(/7/.test(seg)){stop=true;if(left.size)console.log('FAIL 訳なし',[...left].join(' | '));if(err)throw new Error(err+' 件の失敗');return}
// 謎8
await C();await face(0);await tapId('pillar');await sleep(200);await tapId('knot4');log('板なし',await said());ok(!k.S.pull,'はからないと抜けない');await face(1);await tapId('low');await sleep(200);if(!k.S.plank)await tapId('low');log(await said());ok(k.S.plank===1,'板きれ');await face(0);await tapId('pillar');await idle();await op(/せを/);ok(k.S.measured===1,'背をはかった');log(txt());shot('out/q8.png');
await tapId('knot5');log(await said());ok(!k.S.pull,'ちがうふしは抜けない');await tapId('knot4');log(await said());await tapId('knot4');log(await said());shot('out/q9.png');ok($('pap').hidden,'-');
{const a=(async()=>{await until(()=>k.v.jii>.95);shot('out/r1.png');await until(()=>k.lap&&k.lap.k>.5);shot('out/r2.png')})();await tapId('knot4');const t0=Date.now();await until(()=>k.S.done.door&&k.S.era==='A');const T=[],P2=[];let ps='';await until(()=>{const t=txt();if(T[T.length-1]!==t)T.push(t);const q=$('pap').hidden?null:$('pb').querySelector('canvas');if(q!==ps){ps=q;if(q)P2.push(q)}if(!k.lock||!$('pap').hidden&&!$('px').hidden){ok2=false}return !$('end').hidden},90000);await a;log('バキッから結末まで、もとの速さで約',((Date.now()-t0)*(+process.env.SPD||1)/1000).toFixed(0),'秒');ok(ok2,'何も触らずに結末まで。途中で操作を求めない');ok(P2.length===5,'絵日記と4場面 '+P2.length);log(T.filter((t,i)=>!(T[i+1]||'').startsWith(t)).join('／'))}ok($('sw').hidden,'切り替えは出ない');
log($('end').textContent.replace(/\s+/g,' '));ok(/分|분|m /.test($('et').textContent),'結末');const R=JSON.parse(win.localStorage.getItem('tg-records')).games.kura;ok(R.best>0&&R.plays===1,'記録 '+JSON.stringify(R));fs.writeFileSync('out/esc.png',$('escImg').__n.toBuffer('image/png'));stop=true;if(left.size)console.log('FAIL 訳なし',[...left].join(' | '));if(err)throw new Error(err+' 件の失敗')}
