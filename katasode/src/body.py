"""体の形を読む部品。形は MakeHuman（CC0）。x=右(見る人から) y=上 z=手前(背中がわ)。原点は両肩のあいだ、長さは cm"""
import json, numpy as np
MH = '/home/user/mh/'
V, T, F, G, g = [], [], [], [], None
for l in open(MH+'base.obj'):
    p = l.split()
    if not p: continue
    if p[0] == 'v': V.append([float(a)*10 for a in p[1:4]])
    elif p[0] == 'g': g = p[1]
    elif p[0] == 'f' and g == 'body': F.append([int(q.split('/')[0])-1 for q in p[1:]])
V = np.array(V); sk = json.load(open(MH+'default.mhskel')); wt = json.load(open(MH+'default_weights.mhw'))['weights']
V = V*[-1, 1, -1]
J0 = lambda n: V[sk['joints'][n]].mean(0); HD = lambda b: J0(sk['bones'][b]['head']); TL = lambda b: J0(sk['bones'][b]['tail'])
nz = lambda v: v/np.linalg.norm(v)
def rot(ax, t):
    x, y, z = nz(np.asarray(ax, float)); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
W = {b: np.zeros(len(V)) for b in wt}
for b, l in wt.items():
    if len(l): a = np.array(l); W[b][a[:, 0].astype(int)] = a[:, 1]
def pose(R):
    """R={骨: 回転行列}（世界の軸で、親の回転のあとに掛ける前の姿勢で）"""
    M = {}
    def m(b):
        if b in M: return M[b]
        par = sk['bones'][b]['parent']; P = m(par) if par else (np.eye(3), np.zeros(3)); r = R.get(b, np.eye(3)); h = HD(b)
        M[b] = (P[0]@r, P[0]@(h-r@h)+P[1]); return M[b]
    Q = np.zeros_like(V); s = np.zeros(len(V))
    for b, w in W.items():
        if w.max() == 0: continue
        A, t = m(b); Q += w[:, None]*(V@A.T+t); s += w
    return np.where(s[:, None] > 0, Q/np.maximum(s, 1e-6)[:, None], V), M
if __name__ == '__main__':
    print(len(V), len(F), V[:13380].min(0), V[:13380].max(0)); print([b for b in sk['bones'] if 'finger' not in b and 'toe' not in b and not any(k in b for k in ('oris','levator','orb','eye','risor','tongue','temporal','ocul','special','metacarp'))])
    for b in ('clavicle.R', 'shoulder01.R', 'upperarm01.R', 'upperarm02.R', 'lowerarm01.R', 'lowerarm02.R', 'wrist.R', 'finger3-3.R', 'neck01', 'head', 'spine01','spine05', 'upperleg01.R', 'lowerleg01.R'): print(b, sk['bones'][b]['parent'], HD(b).round(1), TL(b).round(1))
