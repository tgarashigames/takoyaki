import json,glob,sys,math;sys.path.insert(0,'/tmp/t')
import mh
from cast import *
EL=math.radians(14);ys=lambda p:p[1]*math.cos(EL)-p[2]*math.sin(EL)
for o in CAST:
    f=f'/tmp/t/sp/{o["id"]}.json'
    try:j=json.load(open(f))
    except OSError:continue
    mh.build(o,POSE['up'],FACE['naka']);c=ys(mh.LAST['chin']);print(o['id'],round(j['up']['chin'],3),round(c,3));j['up']['chin']=c;json.dump(j,open(f,'w'))
