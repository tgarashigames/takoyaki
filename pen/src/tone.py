"""EXR を見られる絵にする。 python tone.py 入力.exr 出力.png [露出]"""
import bpy, sys, numpy as np
from PIL import Image
def load(f): im = bpy.data.images.load(f); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; a = np.empty(w*h*4, np.float32); im.pixels.foreach_get(a); return a.reshape(h, w, 4)[::-1]
def tone(c, ev=1.): # 明るい所だけなだらかに寝かせる
    c = np.maximum(c*ev, 0); c = np.where(c < .6, c, .6+.4*(1-np.exp(-(c-.6)/.4))); return np.where(c < .0031308, c*12.92, 1.055*np.power(np.maximum(c, 1e-6), 1/2.4)-.055)
if __name__ == '__main__':
    a = load(sys.argv[1]); ev = float(sys.argv[3]) if len(sys.argv) > 3 else 1.; al = np.clip(a[..., 3:], 0, 1); rgb = tone(a[..., :3]/np.maximum(al, 1e-4), ev); o = np.concatenate([rgb, al], -1); Image.fromarray((o*255+.5).clip(0, 255).astype(np.uint8)).save(sys.argv[2]); print(a.shape, np.percentile(a[..., :3], [1, 50, 90, 99]))
