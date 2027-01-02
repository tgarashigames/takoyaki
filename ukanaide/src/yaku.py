"""どの絵を、どの範囲で焼くかを並べる。 python yaku.py → /tmp/w/jobs/*.txt（4つに分ける）。範囲は 1400x2400 の中の点"""
import os, sys
SC = .975/540; px = lambda x, d=3.4: 700+x*3.4/d/SC; py = lambda z, d=3.4: 1221-(z-1.5)*3.4/d/SC
X = dict(tanaka=-.74, suzuki=-.25, inoue=-.25, nakamura=.0, sato=.25, yamamoto=.74, takahashi=-.74, ito=-.5, kobayashi=-.25, watanabe=.25, yoshida=.5, kato=.74, ue=-.25)
TOP = dict(tanaka=1.321, suzuki=1.235, inoue=1.312, nakamura=1.221, sato=1.294, yamamoto=1.222, takahashi=1.228, ito=1.299, kobayashi=1.304, watanabe=1.218, yoshida=1.302, kato=1.222, bucho=1.309, ue=1.32); ZL = dict(l=.2, h=.85); BZ = .93
def rect(n, z, face):
    d = 4.35 if n == 'bucho' else 3.4; x = X.get(n, 0); t = TOP[n]+z
    w, b = (.56, .27) if n in ('tanaka', 'suzuki', 'sato', 'yamamoto', 'bucho') else (.6, .34)
    a = (x-.165, x+.165, t+.035, t-.335) if face else (x-w, x+w, t+.035, z-b); return [round(v) for v in (px(a[0], d), py(a[2], d), px(a[1], d), py(a[3], d))]
def jobs(spp=40):
    J = []
    for n in X:
        for h, z in ZL.items():
            if n == 'ue' and h == 'h': continue
            J.append((n, 'n', z, f'{n}_{h}', rect(n, z, 0))); J += [(n, k, z, f'{n}_{h}_{k}', rect(n, z, 1)) for k in ('abk' if n == 'ue' else 'iabukz')]
    J.append(('bucho', 'n', BZ, 'bucho', rect('bucho', BZ, 0))); J += [('bucho', k, BZ, 'bucho_'+k, rect('bucho', BZ, 1)) for k in 'abki']; return [(o, f'hito:{n}:{k}:{z}|/tmp/w/s2/{o}.png|{spp}||'+','.join(map(str, r)), r) for n, k, z, o, r in J]
if __name__ == '__main__':
    for o, j, r in jobs(int(os.environ.get('SPP', 40))):
        if not sys.argv[1:] or o in sys.argv[1:]: print(j)
