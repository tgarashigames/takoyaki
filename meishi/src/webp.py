# 描いた景色の絵を、ゲーム用の webp にする。裏側だけ180度回す。 python webp.py <絵のフォルダ>
import sys,os
from PIL import Image
D=sys.argv[1];A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../a')
for f in sorted(os.listdir(D)):
    n=f[:-4];im=Image.open(f'{D}/{f}').convert('RGB')
    if n=='ura':im=im.rotate(180)
    im.save(f'{A}/bg_{n}.webp',quality=80,method=6);print(n,im.size,os.path.getsize(f'{A}/bg_{n}.webp'))
