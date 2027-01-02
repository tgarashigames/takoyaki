#!/bin/sh
# make.py と tani.py が作ったもの（/tmp/w/out, /tmp/w/g）を、遊ぶときの形にして ../a へ置く
set -e;cd "$(dirname "$0")";mkdir -p ../a;G=$B/node_modules/.bin/gltfpack
$G -i /tmp/w/out/a.glb -o /tmp/w/out/a1.glb -si 0.36 -cc -kn -km -ke -vtf -kv;$G -i /tmp/w/out/b.glb -o /tmp/w/out/b1.glb -cc -kn -km -ke -vtf -kv;$G -i /tmp/w/out/c.glb -o /tmp/w/out/c1.glb -si 0.36 -cc -kn -km -ke -vtf -kv
cp /tmp/w/out/*.webp /tmp/w/out/info.json ../a/
P=${1:-/tmp/w/g/big.png} python3 - <<'P'
import numpy as np,os,json,base64
from PIL import Image
z=np.load(os.environ['P']+'.npz');v=z['v'].astype('<f4');f=z['f'];t=np.concatenate([f[:,[0,1,2]],f[:,[0,2,3]]]).ravel().astype('<u2');b=lambda x:base64.b64encode(x).decode();json.dump({'a1':b(open('/tmp/w/out/a1.glb','rb').read()),'b1':b(open('/tmp/w/out/b1.glb','rb').read()),'c1':b(open('/tmp/w/out/c1.glb','rb').read()),'tani':b(np.array([len(v),len(t)],'<u4').tobytes()+v.tobytes()+t.tobytes())},open('../a/katachi.json','w'))
Image.open(os.environ['P']).convert('RGB').save('../a/tani.webp',quality=74,method=6)
P
du -sh ../a
