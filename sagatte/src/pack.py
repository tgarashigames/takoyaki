"""people.py の絵を people.webp（10人を横に）と faces.webp（横10人×縦6通り）にまとめ、men.js に寸法を書く。 python pack.py <絵のフォルダ> <出力先>"""
import sys,json
from PIL import Image
N='otto tsuma shunin furo tshirt oneesan bucho shinjin keiri tencho'.split();I,O=sys.argv[1:3];b=[Image.open(f'{I}/{n}_body.png').convert('RGBA') for n in N];w,h=b[0].size
S=Image.new('RGBA',(w*10,h))
for i,x in enumerate(b):S.paste(x,(w*i,0))
S.save(O+'/people.webp',quality=80,method=6,alpha_quality=90)
f=[[Image.open(f'{I}/{n}_f{k}.png').convert('RGBA') for k in range(6)] for n in N];w,h=f[0][0].size;S=Image.new('RGBA',(w*10,h*6))
for i,r in enumerate(f):
    for k,x in enumerate(r):S.paste(x,(w*i,h*k))
S.save(O+'/faces.webp',quality=82,method=6,alpha_quality=90)
m={n:json.load(open(f'{I}/{n}.json')) for n in N}
open(O+'/men.js','w').write('/* src/pack.py が作る。i=絵の番号 H=身長 chin=あごの高さ chin2=あごを上げたとき z0=顔の絵の下端（m） */\nwindow.MEN='+json.dumps({n:dict(i=i,**{k:m[n][k] for k in('H','chin','chin2','z0')}) for i,n in enumerate(N)})+';\n')
