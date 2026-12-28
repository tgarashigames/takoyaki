"""背景なしの EXR を、すける画像にする: python encode_cloth.py in.exr out.webp 最大値"""
import bpy, sys, numpy as np
from PIL import Image
im = bpy.data.images.load(sys.argv[1]); im.colorspace_settings.name = 'Non-Color'; im.alpha_mode = 'CHANNEL_PACKED'
w, h = im.size; a = np.empty(w*h*4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)[::-1]; al = a[..., 3:]
c = np.sqrt(np.clip(a[..., :3]/np.maximum(al, 1e-3)/float(sys.argv[3]), 0, 1)); print(w, h)
Image.fromarray((np.concatenate([c, al], 2)*255 + .5).clip(0, 255).astype(np.uint8)).save(sys.argv[2], quality=92, method=6, exact=True)
