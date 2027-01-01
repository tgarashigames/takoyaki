"""上着の型紙と、着たときの形。 python garment.py → build/garment.npz
点は 3cm おき。背中、わき、前（右の前身ごろは合わせまで、左は見えないので一部だけ）、両袖、えり"""
import numpy as np
D = np.load('build/sweater.npz'); P, Wt = D['P'], D['W']; SR, ER, WR, SL, EL, WL = D['el']
_r = np.load('build/rest.npz')['pP']; tor = np.concatenate([P[(Wt[:, 0]+Wt[:, 1]+Wt[:, 3]) < .5], _r[_r[:, 1] < -49]])
X = np.arange(-24, 24.1, 1.); Y = np.arange(-70, 8.1, 1.)
def hm(sg):   # sg=1 背中、-1 前
    H = np.full((len(Y), len(X)), np.nan)
    for i, y in enumerate(Y):
        for j, x in enumerate(X):
            d = np.hypot(tor[:, 0]-x, tor[:, 1]-y); k = d < 1.7
            if k.any(): H[i, j] = (sg*tor[k, 2]).max()
    return H
Hb, Hf = hm(1), hm(-1)
def fill(H):
    for i in range(len(Y)):
        k = ~np.isnan(H[i]);
        if k.sum() > 1: H[i] = np.interp(X, X[k], H[i][k])
        else: H[i] = H[i-1]
    for i in range(len(Y)-2, -1, -1):   # 下へまっすぐ落ちる
        if Y[i] < -16: H[i] = np.maximum(H[i], H[i+1]-.03)
    return H
Hb, Hf = fill(Hb), fill(Hf)
def at(H, x, y):
    x = np.clip(x, -20, 20); i = np.clip(y-Y[0], 0, len(Y)-1.001); j = x-X[0]; a, b = int(i), int(j); f, g = i-a, j-b; return (H[a, b]*(1-g)+H[a, b+1]*g)*(1-f)+(H[a+1, b]*(1-g)+H[a+1, b+1]*g)*f
xs_ = np.arange(6, 20, 1.); top_ = []
for x in xs_: k = np.abs(np.abs(P[:, 0])-x) < .9; q = P[k]; q = q[q[:, 1] > q[:, 1].max()-.5]; top_.append(q[:, 1:].mean(0)+[.3, 0])
top_ = np.array(top_); print('top', np.c_[xs_, top_].round(1).tolist())
ytop = lambda x: float(np.interp(abs(x), np.r_[0, 4, xs_], np.r_[top_[0, 0]+.9, top_[0, 0]+.7, top_[:, 0]]))+1.7
ztop = lambda x: float(np.interp(abs(x), np.r_[0, 4, xs_], np.r_[top_[0, 1]+4.6, top_[0, 1]+3.2, top_[:, 1]]))
ARM, HEM, NU, ND = -17., -66., 8, 17
XB = np.arange(-18, 18.1, 3.); NB = len(XB); ex = 1.3
def back(x, sg=1):   # x の縦の線：肩の縫い目からすそまで
    yt, zt = ytop(x), ztop(x); ys = np.concatenate([np.linspace(yt, ARM, 60)]); H = Hb if sg > 0 else Hf; z = np.array([sg*(at(H, x, y)+ex) for y in ys])
    k = np.exp(-(yt-ys)/2.2); z = z*(1-k)+zt*k; L = np.concatenate([[0], np.cumsum(np.hypot(np.diff(ys), np.diff(z)))]); t = np.linspace(0, L[-1], NU+1)
    up = np.stack([np.full(NU+1, x), np.interp(t, L, ys), np.interp(t, L, z)], 1); yd = np.linspace(ARM, HEM, ND+1)[1:]
    fl = lambda y: 1+.10*(ARM-y)/(ARM-HEM); return up, np.stack([x*fl(yd), yd, [sg*(at(H, x, max(y, -69))+ex+.6*(ARM-y)/40) for y in yd]], 1)
V, U, part = [], [], []; add = lambda p, u, q: (V.append(np.array(p, float)), U.append(u), part.append(q), len(V)-1)[-1]
Q = []; quad = lambda a, b, c, d: Q.append((a, b, c, d))
B = np.zeros((NB, NU+ND+1), int)
for i, x in enumerate(XB):
    a, b = back(x)
    for j, p in enumerate(np.concatenate([a, b])): B[i, j] = add(p, (x, -j*3.), 0)
for i in range(NB-1):
    for j in range(NU+ND): quad(B[i, j], B[i, j+1], B[i+1, j+1], B[i+1, j])
UA = 3; loops, side = {}, {}
for sg in (-1, 1):
    NF = 7 if sg > 0 else 4; e = B[0] if sg < 0 else B[-1]; bi = lambda k: (NB-1-k) if sg > 0 else k; FR = np.zeros((NF+1, NU+ND+1), int)
    for c in range(NF+1):
        a, b = back(sg*(18-3*c), -1)
        if c > 4:   # えりぐりから合わせまで
            x = 18-3*c; yt = ytop(6)-[2.2, 4.6, 6.4][c-5]; ys = np.linspace(yt, ARM, NU+1); a = np.stack([np.full(NU+1, x), ys, np.interp(ys, c4[::-1, 1], c4[::-1, 2])-1.1*(c-4)], 1)
        if c == 4: c4 = a
        for j, p in enumerate(np.concatenate([a, b])): FR[c, j] = B[bi(c), 0] if j == 0 and c < 5 else add(p, (sg*(18+UA*3+3*c), -j*3.), 0)
    S = np.zeros((UA+1, NU+ND+1), int); S[0], S[UA] = e, FR[0]
    for j in range(NU, NU+ND+1):
        p, q = V[e[j]], V[FR[0, j]]
        for u in range(1, UA): t = u/UA; m = p*(1-t)+q*t; m = m+np.array([sg*2.6*np.sin(np.pi*t), 0, 0]); S[u, j] = add(m, (sg*(18+3*u), -j*3.), 0)
    f = (lambda a, b, c, d: quad(a, b, c, d)) if sg > 0 else (lambda a, b, c, d: quad(d, c, b, a))
    for u in range(UA):
        for j in range(NU, NU+ND): f(S[u, j], S[u, j+1], S[u+1, j+1], S[u+1, j])
    for c in range(NF):
        for j in range(NU+ND): f(FR[c, j], FR[c, j+1], FR[c+1, j+1], FR[c+1, j])
    loops[sg] = [e[j] for j in range(NU, 0, -1)]+[e[0]]+[FR[0, j] for j in range(1, NU+1)]+[S[u, NU] for u in range(UA-1, 0, -1)]; side[sg] = FR
# 袖。肩先から手首の少し先まで
NR = 16; rings = {}
for sg in (1, -1):
    s, el, w = (SR, ER, WR) if sg > 0 else (SL, EL, WL); lp = loops[sg]; n = len(lp); L0 = np.array([V[i] for i in lp]); ax = (w-el)/np.linalg.norm(w-el); cc = w+ax*1.5; u = np.array([1., 0, 0]); u = u-ax*(u@ax); u /= np.linalg.norm(u); v = np.cross(ax, u)
    c0 = L0.mean(0); an = np.array([np.arctan2((p-c0)[1], (p-c0)[2]) for p in L0]); an = np.unwrap(an); t0 = np.linspace(0, 1, n, endpoint=False); an2 = an[0]+(an[-1]-an[0]+(2*np.pi/n)*np.sign(an[-1]-an[0]))*t0; an = .5*an+.5*an2
    R_ = [lp]; mid = lambda t: None
    for j in range(1, NR+1):
        t = j/NR; ids = []
        for k in range(n):
            a = an[k]; tc = max(t*50-4, 0); d1, d2 = np.linalg.norm(el-s), np.linalg.norm(cc-el); q = s+(el-s)*min(tc/d1, 1)+(cc-el)*np.clip((tc-d1)/d2, 0, 1); rr = 8.2-2.7*t
            q = q+[sg*(1.2-1.2*t), 0, 0]; tub = q+u*np.sin(a)*sg*rr+v*np.cos(a)*rr*.96; cuff = cc+u*np.sin(a)*sg*5.6+v*np.cos(a)*5.3
            o = max(np.sin(a), 0); C = L0[k]*.62+cuff*.38+np.array([sg*8.5, 11, 0])*o**.8; lp_ = L0[k]*(1-t)**2+C*2*t*(1-t)+cuff*t*t; k_ = np.clip(t/.45, 0, 1); k_ = k_*k_*(3-2*k_); p = lp_*(1-k_)+tub*k_
            ids.append(add(p, (k*36./n, -j*3.), 1 if sg > 0 else 2))
        R_.append(ids)
        for k in range(n):
            q = (R_[j-1][k], R_[j][k], R_[j][(k+1) % n], R_[j-1][(k+1) % n]); quad(*(q if sg > 0 else q[::-1]))
    rings[sg] = np.array(R_)
# えり：立って、外へ折り返す
nk = [i for i, x in enumerate(XB) if abs(x) <= 6.1]; pr = [B[i, 0] for i in nk]; ext = lambda sg: [side[sg][4, j] for j in (1, 2)]; pr = ext(-1)[::-1]+pr+ext(1)+[side[1][c, 0] for c in (5, 6, 7)]; CO = [pr]
for r, (up, out) in enumerate([(2.7, .1), (3.7, .9), (2.0, 2.1), (-.8, 3.0), (-3.0, 3.6)]):
    row = []
    for i, k in enumerate(pr):
        p = V[k]; o = np.array([p[0]*1.05, 0, p[2]+1.5]); o /= np.linalg.norm(o); row.append(add(p+np.array([0, up, 0])+o*out, ((i-len(pr)/2)*3, 3.*(r+1)), 3))
    CO.append(row)
    for i in range(len(pr)-1): quad(CO[r+1][i], CO[r][i], CO[r][i+1], CO[r+1][i+1])
V = np.array(V); Q = np.array(Q); part = np.array(part); print('verts', len(V), 'quads', len(Q), 'loop', len(loops[1]), 'rings', rings[1].shape)
# 右半分（前身ごろ、わき、袖ぐり、袖の上の方）のでこぼこを、ならす
_fr = [i for i in side[1][:, 1:].ravel()]+[i for i in loops[1]]+[i for i in rings[1][1:3].ravel()]+[i for i in np.where((np.array(U)[:, 0] > 18.5) & (part == 0))[0]]
_fr = np.unique([i for i in _fr if i not in set(B[:, 0])]); nb_ = [set() for _ in V]
for q in Q:
    for k in range(4): nb_[q[k]].add(q[(k+1) % 4]); nb_[q[(k+1) % 4]].add(q[k])
bd_ = {}
for q in Q:
    for k in range(4): e = tuple(sorted((q[k], q[(k+1) % 4]))); bd_[e] = bd_.get(e, 0)+1
bn_ = [set() for _ in V]
for (a_, b_), c_ in bd_.items():
    if c_ == 1: bn_[a_].add(b_); bn_[b_].add(a_)
for it in range(60):
    W_ = V.copy()
    for i in _fr:
        s_ = bn_[i] or nb_[i]
        if bn_[i] and len(bn_[i]) != 2: continue
        V[i] = W_[i]*.5+np.mean([W_[j] for j in s_], 0)*.5
# 向き：背中の面が手前を向くように
n = np.cross(V[Q[:, 1]]-V[Q[:, 0]], V[Q[:, 2]]-V[Q[:, 0]]); bq = np.isin(Q, B[3:-3, 8:20]).all(1); print('back normal z', n[bq][:, 2].mean()); 
el = np.linalg.norm(V[Q[:, 0]]-V[Q[:, 1]], axis=1), np.linalg.norm(V[Q[:, 1]]-V[Q[:, 2]], axis=1); print('edge', el[0].min(), el[0].mean(), el[0].max(), el[1].min(), el[1].mean(), el[1].max())
np.savez('build/garment.npz', V=V, Q=Q, U=np.array(U), part=part, B=B, ringR=rings[1], ringL=rings[-1], FR=side[1], FL=side[-1], CO=np.array(CO))
