"""焼いた EXR をページ用の画像にする。 python pack.py EXRのフォルダ 出力先
f_*.exr は全体（2048x6640）。名前が _b の絵は台所の途中から、_c は洗面所の先の廊下（../gl.js の KUMI）。いちばん下だけを焼いたときは tsugi_pack.py
値は sqrt(線形/最大値)。最大値は ../index.html の MX と同じにすること。m_ はスマホ用に、まん中の 76cm だけを切り出したもの"""
import bpy, sys, os, numpy as np
from PIL import Image
I, O = sys.argv[1:3]; os.makedirs(O, exist_ok=True); rng = np.random.default_rng(0); MX = dict(sky=.6, am=5., pm=4., lamp=1.2, heat=.6)
def ex(n):
    im = bpy.data.images.load(f'{I}/{n}.exr'); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; a = np.empty(w*h*4, np.float32); im.pixels.foreach_get(a); return a.reshape(h, w, 4)[::-1, :, :3]
USU = dict(sky=.66, am=.42, pm=.62, lamp=.66)   # 洗面台は白く、そのままだと飛んで泡が見えない。ここだけ窓に薄いカーテンがあることにして、光を弱める
L = {}
for k, m in MX.items():
    a = ex('f_'+k)
    if k in USU: t = np.clip((np.arange(len(a))*150/2048-331)/7, 0, 1)[:, None, None]*(np.arange(len(a))*150/2048 < 405.2)[:, None, None]; a = a*(1-t*(1-USU[k]))
    L[k] = a; q = lambda x: Image.fromarray((np.sqrt(np.clip(x/m, 0, 1))*255+rng.random(x.shape)*.999).clip(0, 255).astype(np.uint8)); im = q(a)
    if k == 'heat': im.resize((512, 1024), Image.LANCZOS).save(f'{O}/heat.webp', quality=80, method=6); continue
    w = im.width; c = round(w*38/150)
    for n, y0, y1 in (('', 0, 4096), ('_b', 3686, 5488), ('_c', 5488, 6640)): im.crop((0, y0, w, y1)).save(f'{O}/w_{k}{n}.webp', quality=88, method=6); im.crop((w//2-c, y0, w//2+c, y1)).save(f'{O}/m_{k}{n}.webp', quality=88, method=6)
    q(ex('w_'+k)).save(f'{O}/l_{k}.webp', quality=70, method=6)
Image.fromarray((ex('h')[..., 0]*255+.5).clip(0, 255).astype(np.uint8)).save(f'{O}/height.webp', quality=92, method=6)
def tm(x): x = x*(2.51*x+.03)/(x*(2.43*x+.59)+.14); return Image.fromarray((x.clip(0, 1)**(1/2.2)*255).astype(np.uint8))
for n, x in (('day', 1.5*(1.5*L['sky']+.55*L['am'])), ('night', 2.1*L['lamp'])): im = tm(x); im.resize((1024, 3320), Image.LANCZOS).save(f'{O}/{n}.webp', quality=72, method=6); im.resize((96, 311), Image.LANCZOS).save(f'{O}/{n}_s.webp', quality=50, method=6)
# シェアの絵と、トップのカードの絵：朝の玄関
k = 2048/150; d = tm(1.42*(1.35*L['sky']+.5*L['am'])); cut = lambda x0, t0, x1, t1: d.crop((round((x0+75)*k), round(t0*k), round((x1+75)*k), round(t1*k)))
cut(-50, 2, 50, 54.5).resize((1200, 630), Image.LANCZOS).save(O+'/../../img/og/real.jpg', quality=88); cut(-37, 2, 37, 126).resize((700, 1173), Image.LANCZOS).save(O+'/card.webp', quality=78, method=6)
