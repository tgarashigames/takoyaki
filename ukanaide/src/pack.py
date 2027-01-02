"""焼いた絵（/tmp/w/s2 の人、/tmp/w/rr の部屋）を、img/*.webp と spr.js にまとめる。
人の位置は「いすの真ん中、足の裏」を 0 とした、1080x2400 の絵の中の点"""
import json, os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
import yaku
S, R, OUT = '/tmp/w/s2/', '/tmp/w/rr/', os.path.join(os.path.dirname(os.path.abspath(__file__)), '../img/')
rc = {o: r for o, j, r in yaku.jobs()}; M = {}
LUT = [min(255, round(255*(1-(1-i/255)**1.22))) for i in range(256)]   # 全体をすこし明るく
def lit(a): return a.point(LUT*3+(list(range(256)) if a.mode == 'RGBA' else []))
def load(o): a = Image.open(S+o+'.png').convert('RGBA'); return lit(a), max(0, rc[o][0])-160, rc[o][1]
only = sys.argv[1:]
for n in list(yaku.X)+['bucho']:
    T = []; M[n] = {}; b_ = n == 'bucho'; k = 1883/(4.35 if b_ else 3.4); Q = (1730/5.95 if b_ else 346)/k; cx = 540+yaku.X.get(n, 0)*k
    for h in ([''] if b_ else ['l'] if n == 'ue' else ['l', 'h']):
        b = n+('_'+h if h else ''); a, x, y = load(b); z = yaku.BZ if b_ else yaku.ZL[h]; fy = 1221-(z-1.5)*k; full = np.asarray(a).copy()
        fs = [k_ for k_ in 'iabukz' if os.path.exists(S+f'{b}_{k_}.png')]; r = rc[b+('_a' if n == 'ue' else '_i')]; bx = (r[0]-160-x, max(0, r[1]-y), r[2]-160-x, r[3]-y)
        def small(A):   # 重ねてから縮めるので、顔と体の境目がずれない
            p = A.astype(float); p[..., :3] *= p[..., 3:]/255; w, h_ = round(A.shape[1]*Q), round(A.shape[0]*Q); q = np.stack([np.asarray(Image.fromarray(p[..., i].astype(np.float32)).resize((w, h_), Image.LANCZOS)) for i in range(4)], -1)
            q[..., :3] *= 255/np.maximum(q[..., 3:], 1); return np.clip(q, 0, 255).astype(np.uint8)
        fb = [round(v*Q) for v in bx]; A = small(full); cut = lambda q: Image.fromarray(q[fb[1]:fb[3], fb[0]:fb[2]])
        dx, dy = (x-cx)*Q, (y-fy)*Q; faces = [('_n', cut(A))]
        for f in fs:
            i, fx, fy_ = load(f'{b}_{f}'); G = full.copy(); u, v = fx-x, fy_-y; i = np.asarray(i); u0, v0 = max(0, u), max(0, v); i = i[v0-v:, u0-u:]; hh, ww = min(i.shape[0], G.shape[0]-v0), min(i.shape[1], G.shape[1]-u0); G[v0:v0+hh, u0:u0+ww] = i[:hh, :ww]; faces.append(('_'+f, cut(small(G))))
        B = A.copy(); B[:max(0, fb[3]-7), fb[0]+5:fb[2]-5] = 0; B[B[..., 3] < 6] = 0; ys, xs = np.where(B[..., 3] > 0); q = (xs.min(), ys.min(), xs.max()+1, ys.max()+1)
        T.append((h+'n', Image.fromarray(B[q[1]:q[3], q[0]:q[2]]), dx+q[0], dy+q[1])); T += [(h+f, i, dx+fb[0], dy+fb[1]) for f, i in faces]
    W = 760; X_ = Y_ = rh = 0; pos = []
    for k_, im, x, y in T:
        if X_+im.width > W: X_ = 0; Y_ += rh+2; rh = 0
        pos.append((X_, Y_)); X_ += im.width+2; rh = max(rh, im.height)
    at = Image.new('RGBA', (W, Y_+rh))
    for (k_, im, x, y), (u, v) in zip(T, pos): at.paste(im, (u, v)); M[n][k_] = [u, v, im.width, im.height, round(float(x), 1), round(float(y), 1)]
    at.save(OUT+n+'.webp', quality=84, method=6, alpha_quality=85); print(n, at.size, os.path.getsize(OUT+n+'.webp'))
def rgb(f): a = Image.open(R+f+'.png'); return lit(a.convert('RGBA' if f[-1] == 't' else 'RGB'))
W = Image.new('RGB', (1080, 2400)); W.paste(rgb('u'), (0, 0)); W.paste(rgb('d'), (0, 1385)); W.paste(W.crop((530, 1085, 535, 1338)), (537, 1085)); W.save(OUT+'heya.webp', quality=80, method=6)
t, d = rgb('ut'), rgb('dt'); bb = [i.getbbox() for i in (t, d)]; h = [b[3]-b[1] for b in bb]; at = Image.new('RGBA', (1080, sum(h)+2)); at.paste(t.crop((0, bb[0][1], 1080, bb[0][3])), (0, 0)); at.paste(d.crop((0, bb[1][1], 1080, bb[1][3])), (0, h[0]+2)); at.save(OUT+'tsukue.webp', quality=82, method=6)
# まれに起きる演出で使う、佐藤のいすと、いすのない部屋（その所だけ）
i = lit(Image.open(R+'isu.png').convert('RGBA')); a = np.asarray(i).copy(); a[a[..., 3] < 6] = 0; b = Image.fromarray(a).getbbox(); Image.fromarray(a).crop(b).save(OUT+'isu.webp', quality=86, method=6); M['isu'] = [b[0], b[1]]
n = rgb('nuki'); q = (max(0, b[0]-40), b[1]-30, min(1080, b[2]+40), 1338); n.crop(q).save(OUT+'nuki.webp', quality=84, method=6); M['nuki'] = [q[0], q[1]]
M['tsukue'] = [[0, h[0], bb[0][1]], [h[0]+2, h[1], 1385+bb[1][1]]]
open(OUT+'../spr.js', 'w').write('/* src/pack.py が作る。人: [絵の中のx, y, 幅, 高さ, 足もとからのx, y] 机: [絵の中のy, 高さ, 部屋の中のy] */\nwindow.SPR='+json.dumps(M)+';\n'); print(sum(os.path.getsize(OUT+f) for f in os.listdir(OUT)))
