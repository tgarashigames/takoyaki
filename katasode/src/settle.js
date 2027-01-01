// 片袖だけの形に落ち着かせる → build/pose.json（確認用）と img/start.json
const D=require('./d')();delete D.start;const fs=require('fs');const Z=CoatSim(D),S=Z.S;console.log('cons',Z.cons,'N',Z.N);
// 手を通さず、右肩から外して落とす
S.H=[60,-20];S.want=[60,-20];let t0=Date.now();const n=+process.argv[2]||240;
const drop=()=>{S.e=[60,0,0];S.w=[70,0,0];S.s=[60,20,0];S.tip=[80,0,0];Z.A.p=[[80,0,0],[75,0,0],[70,0,0],[60,0,0]];Z.A.cum=[0,5,10,20];Z.A.len=20};
// 左肩から斜めに下がった、折れていない形から始める。袖は付け根からまっすぐ垂らす
{const c0=[0,0,0];for(let k=0;k<Z.NK;k++)for(let m=0;m<3;m++)c0[m]+=Z.HT[Z.ring(0,k)*3+m]/Z.NK;
for(let j=0;j<Z.N;j++)if(Z.im[j]){const o=j*3,r=Z.rid[j];for(let m=0;m<3;m++)Z.X[o+m]=Z.HT[o+m];
 if(r>0){const c=[0,0,0];for(let k=0;k<Z.NK;k++)for(let m=0;m<3;m++)c[m]+=Z.R0[Z.ring(r,k)*3+m]/Z.NK;const q=Math.min(1,r/5);Z.X[o]=c0[0]+Math.min(r,5)*.7+(Z.R0[o]-c[0])*(.5+.4*q);Z.X[o+1]=c0[1]-r*3+(Z.R0[o+1]-c[1])*(1-q*.8);Z.X[o+2]=c0[2]+2*q+(Z.R0[o+2]-c[2])*.7}}}
Z.PX.set(Z.X);for(let i=0;i<n;i++){drop();Z.cloth(1/60,1)}
console.log('ms/frame',(Date.now()-t0)/n);const m=Z.cen(0),c=Z.cen(16);console.log('mouth',m.map(v=>v.toFixed(1)),'cuff',c.map(v=>v.toFixed(1)));let mx=0;for(let i=0;i<Z.N*3;i++)if(!isFinite(Z.X[i]))mx=1;console.log('nan',mx);
fs.writeFileSync('build/pose.json',JSON.stringify(Array.from(Z.X,v=>+v.toFixed(2))));if(!mx)fs.writeFileSync(process.argv[4]||'img/start.json',JSON.stringify(Array.from(Z.X,v=>Math.round(v*50))));
