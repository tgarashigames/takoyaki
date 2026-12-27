"""EXR を実行時用の画像にする: python encode.py in.exr out.webp 最大値 [確認用.png]
値は sqrt(線形/最大値) で入れる。index.html の PMAX / EMAX と合わせる。"""
import bpy, sys, numpy as np
from PIL import Image
im = bpy.data.images.load(sys.argv[1]); im.colorspace_settings.name = 'Non-Color'
w, h = im.size; a = np.empty(w*h*4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)[::-1, :, :3]
print(w, h, 'pct', np.percentile(a, [1, 25, 50, 75, 95, 99, 99.9, 100]))
q = np.sqrt(np.clip(a/float(sys.argv[3]), 0, 1))*255
Image.fromarray((q+np.random.rand(*q.shape)).clip(0, 255).astype(np.uint8)).save(sys.argv[2], quality=93, method=6)
if len(sys.argv) > 4:
    x = a*1.0; x = x*(2.51*x+.03)/(x*(2.43*x+.59)+.14); Image.fromarray((x.clip(0, 1)**(1/2.2)*255).astype(np.uint8)).save(sys.argv[4])
