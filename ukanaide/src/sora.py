"""まれに出る夕方の空を作る。 python sora.py 出力.webp 街.png   1080x2400。上が高い空、下に街"""
import sys, numpy as np
from PIL import Image, ImageFilter
W, H = 1080, 2400; r = np.random.default_rng(7)
def fbm(w, h, sx, sy, o=7, seed=1):
    g = np.random.default_rng(seed); a = np.zeros((h, w), np.float32); k = 1.; t = 0
    for i in range(o):
        n = g.random((int(h/sy*2**i)+3, int(w/sx*2**i)+3)).astype(np.float32); a += k*np.asarray(Image.fromarray(n).resize((w, h), Image.BICUBIC)); t += k; k *= .52
    return a/t
y = np.linspace(0, 1, H)[:, None]; x = np.linspace(0, 1, W)[None]
st = [(0, (34, 62, 118)), (.3, (74, 112, 166)), (.52, (150, 160, 184)), (.68, (232, 184, 150)), (.8, (250, 168, 96)), (.9, (238, 122, 70)), (1, (205, 92, 70))]
sky = np.stack([np.interp(y[:, 0], [s[0] for s in st], [s[1][c] for s in st]) for c in range(3)], -1)[:, None].repeat(W, 1)
sun = np.exp(-(((x-.68)*W/420)**2+((y-.845)*H/300)**2)); sky += sun[..., None]*[60, 62, 40]
# 雲。下ほど平たく、細かく
out = sky
for seed, sx, sy, lo, top, bot in ((3, 900, 300, .53, .0, .5), (11, 700, 170, .52, .3, .72), (5, 620, 80, .5, .55, .9)):
    n = fbm(W, H, sx, sy, 8, seed); d = np.clip((n-lo)/.13, 0, 1); d = d*d*(3-2*d); m = np.clip((y-top)/.12, 0, 1)*np.clip((bot-y)/.12, 0, 1); d = d*m*.92
    up = np.roll(n, -26, 0); li = np.clip((n-up)*5+.5, 0, 1)   # 下（夕日のほう）から照らす
    k = np.clip((y-.1)/.7, 0, 1); hi = np.stack([255-0*k, 226-44*k, 208-80*k], -1); lw = np.stack([118+30*k, 122-20*k, 158-52*k], -1); c = lw+(hi-lw)*li[..., None]
    out = out*(1-d[..., None])+c*d[..., None]
# 街（machi.py）
im = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)); c = Image.open(sys.argv[2]).convert('RGBA'); im.paste(c, (0, H-c.height), c); a = np.asarray(im).astype(float)
im = Image.fromarray(np.clip(a+r.normal(0, 1.2, a.shape), 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.4)); im.save(sys.argv[1], quality=76, method=6)
