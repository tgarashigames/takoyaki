"""足のポーズ。../leg.js の pose() と同じ計算（確認用の書き出しと、ズボンのしわの計算に使う）"""
import numpy as np
HIP, KNEE, ANK = np.array([-11.04, 4.86, 1.23]), np.array([-15.81, -36.95, 3.2]), np.array([-21.96, -74.48, -.09])
BALL = np.array([0, -80.0, 13.3]); L1, L2 = np.linalg.norm(KNEE-HIP), np.linalg.norm(ANK-KNEE); BALLC = np.array([-22., -80.3, 13.0])
nz = lambda v: v/np.linalg.norm(v)
def basis(a, f): a = nz(a); f = nz(f-a*np.dot(f, a)); return np.stack([np.cross(a, f), a, f], 1)
def rot(ax, t): x, y, z = nz(np.array(ax, float)); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
W0 = np.array([[-1., 0, 0], [0, 0, 1], [0, 1, 0]])
B1, B2 = basis(KNEE-HIP, np.array([0, 0, 1.])), basis(ANK-KNEE, np.array([0, 0, 1.]))
def pose(hip, ank, yaw=0., pitch=0., curl=0., tilt=.75, roll=-1.1):
    """hip, ank: 世界座標。pitch>0 でつま先が上がる。返り値は骨ごとの (R, 元の点, 先の点): 腰, もも, すね, 足, 指"""
    d = ank-hip; D = min(np.linalg.norm(d), (L1+L2)*.9995); u = nz(d); a = (L1**2-L2**2+D*D)/(2*D); h = np.sqrt(max(L1**2-a*a, 0))
    pole = np.array([np.sin(tilt), 0, np.cos(tilt)]); pole = nz(pole-u*np.dot(pole, u)); knee = hip+u*a+pole*h
    f = nz(pole*.55+np.array([0, .2, .8])) if h < 4 else pole
    R1 = basis(knee-hip, pole)@B1.T; R2 = basis(ank-knee, pole)@B2.T
    RF = rot([0, 0, 1], yaw)@rot([1, 0, 0], pitch)@W0; RT = RF@rot([1, 0, 0], curl)
    Rp = rot([0, 1, 0], -roll)@np.array([[-1., 0, 0], [0, -1, 0], [0, 0, 1]])
    return [(Rp, HIP, hip), (R1, HIP, hip), (R2, KNEE, knee), (RF, ANK, ank), (RT, BALLC, ank+RF@(BALLC-ANK))]
ss = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
def weights(P):
    y, z = P[:, 1], P[:, 2]; t = np.dot(P-HIP, nz(KNEE-HIP)); w = np.zeros((len(P), 5), np.float32)
    left = ss(-3, 3, P[:, 0]); th = ss(-7, 9, t)*(1-left); sh = ss(-7, 7, np.dot(P-KNEE, nz(ANK-KNEE)))*(1-left); ft = ss(-5, 3.5, np.dot(P-ANK, nz(ANK-KNEE)))*(1-left); ft = np.maximum(ft, ss(1.5, 7.5, z)*(y < -72)); to = ss(-1.1, 1.3, z-13.3)*(y < -74)
    w[:, 0] = 1-th; w[:, 1] = th*(1-sh); w[:, 2] = sh*(1-ft); w[:, 3] = ft*(1-to); w[:, 4] = ft*to; return w
def skin(P, w, B, normals=False):
    return sum(w[:, i:i+1]*((P if normals else P-o)@R.T+(0 if normals else p)) for i, (R, o, p) in enumerate(B))
def unskin(Q, w, B, n=1):
    A = sum(w[:, i, None, None]*R for i, (R, o, p) in enumerate(B)); t = sum(w[:, i:i+1]*(p-R@o) for i, (R, o, p) in enumerate(B)); return np.linalg.solve(A, (Q-t)[..., None])[..., 0]
