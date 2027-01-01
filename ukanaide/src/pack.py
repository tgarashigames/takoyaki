"""焼いた絵（/tmp/w/s2, /tmp/w/rr）を、img/*.webp と spr.js にまとめる。位置は 1080x2400 の部屋の絵の中の点"""
import json, os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw
import yaku
S, R, OUT = '/tmp/w/s2/', '/tmp/w/rr/', os.path.join(os.path.dirname(os.path.abspath(__file__)), '../img/')
rc = {o: r for o, j, r in yaku.jobs()}; M = {}
LUT = [min(255, round(255*(1-(1-i/255)**1.22))) for i in range(256)]   # 全体をすこし明るく
def lit(a): return a.point(LUT*3+(list(range(256)) if a.mode == 'RGBA' else []))
def load(o): a = Image.open(S+o+'.png').convert('RGBA'); a = lit(a); return a, max(0, rc[o][0])-160, rc[o][1]
for n in list(yaku.X)+['bucho']:
    T = []; M[n] = {}
    for h in (['l', 'h'] if n != 'bucho' else ['']):
        b = n+('_'+h if h else ''); a, x, y = load(b); fs = [k for k in 'iabukz' if os.path.exists(S+f'{b}_{k}.png')]; r = rc[b+'_i']; bx = (r[0]-160-x, r[1]-y, r[2]-160-x, r[3]-y)
        A = np.asarray(a).copy(); face = Image.fromarray(A[max(0, bx[1]):bx[3], bx[0]:bx[2]]); A[:max(0, bx[3]-6), bx[0]+6:bx[2]-6] = 0; A[A[..., 3] < 6] = 0
        ys, xs = np.where(A[..., 3] > 0); q = (xs.min(), ys.min(), xs.max()+1, ys.max()+1); T.append((h+'n', Image.fromarray(A[q[1]:q[3], q[0]:q[2]]), x+q[0], y+q[1])); T.append((h+'_n', face, x+bx[0], y+max(0, bx[1])))
        for k in fs: f, fx, fy = load(f'{b}_{k}'); T.append((h+'_'+k, f, fx, fy))
    W = 1100; cx = cy = rh = 0; pos = []
    for k, im, x, y in T:
        if cx+im.width > W: cx = 0; cy += rh+2; rh = 0
        pos.append((cx, cy)); cx += im.width+2; rh = max(rh, im.height)
    at = Image.new('RGBA', (W, cy+rh))
    for (k, im, x, y), (u, v) in zip(T, pos): at.paste(im, (u, v)); M[n][k] = [int(t) for t in (u, v, im.width, im.height, x, y)]
    at.save(OUT+n+'.webp', quality=82, method=6, alpha_quality=85); print(n, at.size, os.path.getsize(OUT+n+'.webp'))
lit(Image.open(R+'plate.png').convert('RGB')).save(OUT+'heya.webp', quality=80, method=6)
t = lit(Image.open(R+'table.png').convert('RGBA')); t.save(OUT+'tsukue.webp', quality=82, method=6); M['tsukue'] = [0, 1500]
HB = [(20, 700, 380, 960), (260, 700, 560, 960), (520, 700, 820, 960), (700, 700, 1080, 960)]; p = lit(Image.open(R+'plate.png').convert('RGB')); M['ana'] = []; ims = []
for i, b in enumerate(HB):   # 板がずれた天井は、変わったところだけ切り出す
    h = lit(Image.open(R+f'h{i}.png').convert('RGB')); d = np.abs(np.asarray(h).astype(int)-np.asarray(p.crop((b[0], b[1], b[0]+h.width, b[1]+h.height))).astype(int)).max(-1) > 26
    if i == 0:   # 左はしの穴は、天井裏の側面が明るく写るので、暗くする
        k = Image.new('L', h.size, 0); ImageDraw.Draw(k).polygon([(0, 8), (157, 8), (204, 82), (0, 82)], fill=255); h = Image.composite(Image.new('RGB', h.size, (14, 14, 15)), h, k)
    d[95:] = 0; ys, xs = np.where(d); q = (max(0, int(np.percentile(xs, .5))-5), max(0, int(np.percentile(ys, .5))-5), min(h.width, int(np.percentile(xs, 99.5))+6), min(h.height, int(np.percentile(ys, 99.5))+6)); ims.append((h.crop(q), b[0]+q[0], b[1]+q[1]))
at = Image.new('RGB', (max(i.width for i, *_ in ims), sum(i.height for i, *_ in ims))); y = 0
for im, X, Y in ims: at.paste(im, (0, y)); M['ana'].append([0, y, im.width, im.height, X, Y]); y += im.height
at.save(OUT+'ana.webp', quality=82, method=6); print(M['ana'])
open(OUT+'../spr.js', 'w').write('/* src/pack.py が作る。[絵の中のx, y, 幅, 高さ, 部屋の中のx, y] */\nwindow.SPR='+json.dumps(M)+';\n'); print(sum(os.path.getsize(OUT+f) for f in os.listdir(OUT)))
