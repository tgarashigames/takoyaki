import {NodeIO} from '@gltf-transform/core';
import fs from 'fs';
const io=new NodeIO(),out={};
for(const n of ['m_walk_neutral_01','f_walk_neutral_01','m_walk_slow_01','m_walk_fast_01','m_idle_neutral_01']){
 const d=await io.read(`/tmp/j/raw/${n}.glb`);const a=d.getRoot().listAnimations()[0];const o={q:{}};
 for(const c of a.listChannels()){const nm=c.getTargetNode().getName(),p=c.getTargetPath(),s=c.getSampler(),v=s.getOutput().getArray(),t=s.getInput().getArray();
  if(nm==='Bip01'&&p==='rotation'){o.n=t.length;o.dur=t[t.length-1]-t[0]}
  if(p==='rotation'&&!/Finger|Lip|lip|Mouth|Eye|Brow|Jaw|Tongue|Cheek|Caninus|Masseter|Nose|Nub/.test(nm)){if(nm!=='Bip01')o.q[nm.replace(/ /g,'_')]=[...v].map(x=>Math.round(x*9999))}
  if(nm==='Bip01'&&p==='rotation')o.r=[...v].map(x=>Math.round(x*9999));if(nm==='Bip01'&&p==='translation')o.p=[...v].map(x=>+x.toFixed(4))}
 out[n]=o;console.log(n,o.n,o.dur,o.p.slice(0,3),o.p.slice(-3),Object.keys(o.q).length)}
fs.writeFileSync('/tmp/j/anim.json',JSON.stringify(out));console.log(fs.statSync('/tmp/j/anim.json').size)
