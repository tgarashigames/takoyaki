"""写真を webp に、まわりの光を係数にまとめる。 python bake.py → img/bg.webp, img/light.json"""
import numpy as np, json; from PIL import Image
a = np.load('build/bg.npy'); m = 3.; e = np.sqrt(np.clip(a/m, 0, 1))*255+np.random.default_rng(0).random(a.shape)-.5; Image.fromarray(e.clip(0, 255).astype(np.uint8)).save('img/bg.webp', quality=80, method=6)
E = np.load('build/env.npy'); H, W = E.shape[:2]; th = (.5-(np.arange(H)+.5)/H)*np.pi; ph = ((np.arange(W)+.5)/W-.5)*2*np.pi; T, P = np.meshgrid(th, ph, indexing='ij'); d = np.stack([np.sin(P)*np.cos(T), np.sin(T), -np.cos(P)*np.cos(T)], -1); w = np.cos(T)*(np.pi/H)*(2*np.pi/W)
key = np.array([-120, 140, 190.]); key /= np.linalg.norm(key); br = (E.max(-1) > 4.) & ((d@key) > .75); kc = (E*(w*br)[..., None]).sum((0, 1)); print('key', br.sum(), kc); R = np.where(br[..., None], .4, E)
x, y, z = d[..., 0], d[..., 1], d[..., 2]; Yb = [.282095+0*x, .488603*y, .488603*z, .488603*x, 1.092548*x*y, 1.092548*y*z, .315392*(3*z*z-1), 1.092548*x*z, .546274*(x*x-y*y)]; Al = [np.pi]+[2*np.pi/3]*3+[np.pi/4]*5
sh = [((R*(b*w)[..., None]).sum((0, 1))*k/np.pi).round(5).tolist() for b, k in zip(Yb, Al)]; json.dump({'key': key.round(4).tolist(), 'kc': (kc/np.pi).round(4).tolist(), 'sh': sum(sh, []), 'bg': m}, open('img/light.json', 'w')); print(open('img/light.json').read())
