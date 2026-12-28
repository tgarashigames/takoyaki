# スニーカー1足。形は ../../koishi/src/geo.py の靴の中の空洞をふくらませて作る（scene.py から読む）
import importlib.util, contextlib, io
from skimage.measure import marching_cubes
_a = sys.argv; sys.argv = ['geo', W+'/shoe']; _s = importlib.util.spec_from_file_location('geo', ROOT+'/koishi/src/geo.py'); geo = importlib.util.module_from_spec(_s)
with contextlib.redirect_stdout(io.StringIO()): _s.loader.exec_module(geo)
sys.argv = _a
def iso(f, lo, hi, s_):
    ax = [np.arange(a, b+s_/2, s_) for a, b in zip(lo, hi)]; g = np.stack(np.meshgrid(*ax, indexing='ij'), -1); v = f(g); V, F, _, _ = marching_cubes(v, 0, spacing=(s_,)*3); return V+np.array(lo), F[:, ::-1]
xc = lambda y: -.25-.055*(y-9)   # 甲のまん中
hw = lambda y: np.interp(y, [8.5, 10, 13, 17.2, 18.2], [2.7, 2.1, 1.65, 1.15, 0])   # ひもの間のすきまの半分
def upper(P):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; c_ = geo.cav(P); pad = .22*np.exp(-((z-geo.rim(y)+.6)/.9)**2)*(y < 12); d = np.maximum(c_-.42-pad, -(c_-.02))   # 厚みのある殻
    top = z-geo.rim(np.minimum(y, 12.4))-np.where(y > 12.4, 9, 0); d = geo.smax(d, top, .35); th = np.minimum(hw(y)-np.abs(x-xc(y)), z-2.); th = np.where((y > 8.5) & (y < 18.4), th, -9); d = geo.smax(d, th, .3); return np.maximum(d, -.4-z)
U = iso(upper, (-6.6, -2, -.6), (6.6, 29.4, 9.6), .15)
def sole(P): d = geo.d2(P[..., 0], P[..., 1])-.95-.10*np.cos(P[..., 2]*1.2); return geo.smax(geo.smax(d, P[..., 2]-1.15-.5*ss(20, 26, P[..., 1]), .3), -2.3-P[..., 2]+.045*np.maximum(P[..., 1]-19, 0)**1.6*.25, .3)
def hollow(P): return np.maximum(sole(P), -np.maximum(geo.d2(P[..., 0], P[..., 1])-.28, .0-P[..., 2]))
SO = iso(hollow, (-6.6, -2, -2.8), (6.6, 29.4, 2.4), .16)
def tongue(P): x, y, z = P[..., 0], P[..., 1], P[..., 2]; c_ = geo.cav(P); d = np.abs(c_+.20)-.16; e = np.maximum(np.abs(x-xc(y))-np.interp(y, [6, 9, 18], [2.9, 2.7, 1.8]), np.maximum(7.2-y, y-19)); return geo.smax(np.maximum(d, 2.4-z), e, .35)
TO = iso(tongue, (-5, 5, 1.5), (5, 20, 11.6), .13)
cv = mat('canvas', Roughness=.92, Sheen_Weight=.04, Specular_IOR_Level=.15); p = pos(cv, obj=True); q = node(cv, 'SeparateXYZ'); link(cv, p, q.inputs[0]); wv = math_(cv, 'MULTIPLY', math_(cv, 'SINE', math_(cv, 'MULTIPLY', q.outputs[0], 62.)), math_(cv, 'SINE', math_(cv, 'MULTIPLY', q.outputs[1], 62.))); fad = noise(cv, p, .35, 7, .65); c = ramp(cv, fad, [(.3, (.022, .042, .085)), (.55, (.045, .078, .135)), (.75, (.13, .17, .22))])
c = mix(cv, math_(cv, 'MULTIPLY', math_(cv, 'ADD', wv, 1.), .16), c, (.30, .34, .40)); yv = math_(cv, 'ADD', q.outputs[1], math_(cv, 'MULTIPLY', math_(cv, 'POWER', math_(cv, 'ABSOLUTE', math_(cv, 'ADD', q.outputs[0], 1.2)), 2.), .16)); toe = math_(cv, 'GREATER_THAN', yv, 23.); dirt = noise(cv, p, .9, 8, .75); c = mix(cv, toe, c, mix(cv, ramp(cv, dirt, [(.4, 0.), (.75, .8)]), (.70, .67, .60), (.40, .34, .26)))
stt = lambda y0: math_(cv, 'MULTIPLY', math_(cv, 'LESS_THAN', math_(cv, 'ABSOLUTE', math_(cv, 'SUBTRACT', yv, y0)), .075), math_(cv, 'GREATER_THAN', math_(cv, 'SINE', math_(cv, 'MULTIPLY', q.outputs[0], 22.)), -.55)); c = mix(cv, stt(22.5), c, (.72, .69, .62)); c = mix(cv, stt(21.9), c, (.72, .69, .62)); col(cv, c); bump(cv, math_(cv, 'ADD', math_(cv, 'MULTIPLY', math_(cv, 'MULTIPLY', wv, .35), math_(cv, 'SUBTRACT', 1., toe)), math_(cv, 'ADD', math_(cv, 'MULTIPLY', fad, .9), math_(cv, 'MULTIPLY', toe, 1.2))), .10, .7)
ru = mat('rubber', Roughness=.55); p = pos(ru, obj=True); col(ru, ramp(ru, noise(ru, p, .8, 8, .75), [(.35, (.72, .69, .62)), (.6, (.62, .57, .48)), (.75, (.33, .28, .21))])); bump(ru, noise(ru, p, 5., 4), .04, .5)
ins = mat('insole', Roughness=.95, Sheen_Weight=.3); p = pos(ins, obj=True); vv = node(ins, 'TexVoronoi', Scale=3.4); link(ins, p, vv.inputs['Vector']); col(ins, mix(ins, ramp(ins, noise(ins, p, .4, 6), [(.35, 0.), (.7, 1.)]), (.30, .345, .39), (.40, .41, .41))); bump(ins, vv.outputs['Distance'], .05, .7)
la = mat('lace', Roughness=.9, Sheen_Weight=.3); p = pos(la, obj=True); wa_ = node(la, 'TexWave', Scale=5.5, Distortion=1.); link(la, p, wa_.inputs['Vector']); col(la, ramp(la, noise(la, p, 1.4, 6), [(.3, (.80, .77, .70)), (.75, (.60, .55, .46))])); bump(la, wa_.outputs[0], .06, .8)
ey = mat('eyelet', Metallic=1., Base_Color=(.70, .69, .66), Roughness=.22); hole = mat('hole', Base_Color=(.004, .004, .004)); zi = np.load(W+'/shoe/insole.npz')
bvh = BVHTree.FromPolygons(np.r_[U[0], TO[0]].tolist(), np.r_[U[1], TO[1]+len(U[0])].tolist())
def top_(x, y): h_ = bvh.ray_cast(Vector((x, y, 20)), Vector((0, 0, -1))); return (h_[0].z, h_[1]) if h_[0] else (3., Vector((0, 0, 1)))
def shoe(M, sd):
    raw(*U, cv, M=M); raw(*TO, cv, M=M); raw(*SO, ru, M=M); raw(zi['V'], zi['F'], ins, M=M); q = np.random.default_rng(sd); ys = np.linspace(10.2, 17.3, 6); E2 = {}
    for j, y in enumerate(ys):
        for s_ in (-1, 1):
            x = xc(y)+s_*(hw(y)+.62); z, n = top_(x, y); R_ = n.to_track_quat('Z', 'Y').to_matrix().to_4x4(); B = M @ Matrix.Translation((x, y, z)) @ R_; lathe([(.17, -.06), (.17, .05), (.23, .09), (.33, .06), (.36, -.04)], ey, B, 28); lathe([(0, .012), (.18, .012)], hole, B, 20, 0); E2[j, s_] = (x, y, z)
    def strap(a, b, up, r_=.17):   # 甲にそって渡るひも。平たい
        a, b = np.array(a), np.array(b); pts = []
        for k in np.linspace(0, 1, 11): p_ = a+(b-a)*k; z = max(top_(p_[0], p_[1])[0], a[2]+(b[2]-a[2])*k)+up*math.sin(math.pi*k)**.6+.07-.2*(k in (0, 1)); pts.append(np.array([p_[0], p_[1], z]))
        d = (b-a)/np.linalg.norm(b-a); sd_ = np.array([-d[1], d[0], 0]); sd_ /= np.linalg.norm(sd_); c_ = np.array(pts); t = np.linspace(0, 1, 40); C_ = np.stack([np.interp(t, np.linspace(0, 1, 11), c_[:, i]) for i in range(3)], 1); ker = np.ones(5)/5; C_[2:-2] = np.stack([np.convolve(C_[:, i], ker, 'valid') for i in range(3)], 1); an = np.linspace(0, 2*np.pi, 16, endpoint=False); P = C_[:, None]+sd_*(np.sign(np.cos(an))*np.abs(np.cos(an))**.6*.40)[None, :, None]+np.array([0, 0, 1])*(np.sin(an)*.10)[None, :, None]; grid(P, la, None, True, M)
    for j in range(5): strap(E2[j, -1], E2[j+1, 1], .10); strap(E2[j, 1], E2[j+1, -1], .26)
    strap(E2[0, -1], E2[0, 1], .16)
    # ちょう結び
    kx, ky = xc(9.6), 9.9; kz = top_(kx, ky)[0]+.35; lathe([(0, .42), (.4, .34), (.58, 0), (.4, -.34), (0, -.42)], la, M @ Matrix.Translation((kx, ky, kz)), 24)
    def lace(pts): o = tube([(p_[0], p_[1], max(p_[2], top_(p_[0], p_[1])[0]+.18)) for p_ in pts], .19, la, M=M)
    for s_ in (-1, 1):
        lace([(kx, ky, kz), (kx+s_*1.3, ky+.9, kz+.8), (kx+s_*3.2, ky+1.5+q.uniform(-.4, .6), kz+.5), (kx+s_*4.3, ky+.6, kz-1.3), (kx+s_*3.6, ky-.7, kz-1.1), (kx+s_*1.5, ky-.5, kz+.3), (kx, ky, kz)])
        lace([(kx, ky, kz), (kx+s_*.9, ky+1.2, kz+.4), (kx+s_*2., ky+3., kz-.3), (kx+s_*(3.6+q.uniform(-.3, .5)), ky+4.6, kz-2.), (kx+s_*4.6, ky+5.8+q.uniform(-.5, .7), kz-3.5)])
SC = 1.13; zs = GZ+2.35*SC; F_ = Matrix.Diagonal((-1, 1, 1, 1))
MR_ = Matrix.Translation((-3.6, -82., zs)) @ Matrix.Rotation(math.radians(-5), 4, 'Z') @ Matrix.Scale(SC, 4); ML_ = Matrix.Translation((-18.4, -80.6, zs)) @ Matrix.Rotation(math.radians(7), 4, 'Z') @ Matrix.Scale(SC, 4) @ F_
shoe(MR_, 1); shoe(ML_, 2)
p = MR_ @ Vector((.35, 5.2, .2)); pebble(p.x, -p.y, p.z, 1.12, 77)
