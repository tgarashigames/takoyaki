# 型紙から、ゲームで使う形まで。 bash src/build.sh（src の上のフォルダで。要 bpy）
set -e; P=python; $P src/garment.py | tail -1; $P src/pack.py | tail -1; rm -f img/keys.bin
DR=; node src/drape.js '{"rs":2.8,"rot":[30,25,10],"end":[9,-32,12],"frames":700,"sp":0.7}' build/hung.json
node -e "const fs=require('fs'),x=JSON.parse(fs.readFileSync('build/hung.json')),b=Buffer.alloc(4+x.length*2);b.writeInt16LE(1,0);x.forEach((v,i)=>b.writeInt16LE(Math.round(v*100),4+i*2));fs.writeFileSync('img/keys.bin',b)"
node src/arm.js | cut -c1-60; node src/drape.js '{"arm":1,"rs":2.8,"sp":0.7,"slow":3,"tail":1,"noes":1,"fr":0.02,"bd":-2,"g":0.9}' /tmp/dd.json; node src/drape.js '{"arm":1,"rev":1,"rs":2.8}' /tmp/dd.json; node src/keys.js 21 8
