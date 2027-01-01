# 洗面所の先の廊下に置いた上着。形は uwagi_nuno.py の出力（作業フォルダの uwagi.npz）。scene.py から読む
UT, UH = 5488*150/2048, 471.   # この場面が始まるところと、上着のすその下のはし
box(0, 403.6-14, -5, 330, 31.4, CZ+5-.02, mat('dai', Base_Color=(.74, .75, .74), Roughness=.12, Coat_Weight=.5, Coat_Roughness=.04), 0, .5); box(0, 408.4, -5, 330, 6.4, 5.3, kam, 0, .3); box(0, 460, -5, 330, 97, 5, hall)
_d = np.load(W+'/uwagi.npz'); uV, uF, uP, uL, uS = (_d[k] for k in ('V', 'F', 'P', 'lay', 'sg')); uY = float(_d['YZ'])
def upat():   # 型紙の上に描く、縫い目、リブ、ポケット。r=高さ g=リブ
    k = 24; X, Y = np.meshgrid((np.arange(108*k)+.5)/k-54, 70-(np.arange(76*k)+.5)/k); A = np.abs(X); H_ = np.full(X.shape, .5)
    def ln(a, b, w=.10, dep=.35):
        a, b = np.array(a), np.array(b); d = b-a; t = np.clip(((A-a[0])*d[0]+(Y-a[1])*d[1])/(d@d), 0, 1); r = np.hypot(A-a[0]-t*d[0], Y-a[1]-t*d[1]); return r, t, dep*np.exp(-(r/w)**2)
    for a, b in (((23.2, 55.2), (24.6, 47)), ((24.6, 47), (27.5, 35)), ((0, 6.7), (22, 6.7)), ((41., 4.4), (50.5, 7.6))): H_ -= ln(a, b)[2]
    for x in (1.7,): H_ -= .20*np.exp(-((A-x)/.07)**2)*(np.sin(Y*2*np.pi/.42) > -.3)
    r, t, g_ = ln((12.2, 11.5), (17.6, 24)); d_ = np.hypot(5.4, 12.5); s_ = ((A-12.2)*12.5-(Y-11.5)*5.4)/d_; H_ += .22*np.exp(-((s_+.75)/.7)**6)*(t > 0)*(t < 1); H_ -= .45*np.exp(-(s_/.11)**2)*(r < .3)
    rb = np.zeros(X.shape); rb[(A < 23) & (Y < 6.3)] = 1; cu = (Y-3.6)-(A-41.5)*.345; rb[(A > 36) & (cu < .2)] = 1; top = 66.9; rb[(A < 9.5) & (Y > 60.2)] = 1; rf = rb.copy(); rf[(A < 9.5) & (Y-(60+np.minimum(A/8.4, 1)**1.2*6.6) > -6.6)] = 1
    wv = np.sin((X*np.cos(.33*np.sign(X)*(A > 36))+Y*np.sin(.33*np.sign(X)*(A > 36)))*2*np.pi/.46); out = []
    for q in (rf, rb): h_ = np.where(q > 0, .45+.35*wv, H_); out.append(np.dstack([h_, q, q*0]).clip(0, 1))
    im_ = np.concatenate(out, 1); Image_.fromarray((im_*255).astype(np.uint8)).save(W+'/upat.png')
from PIL import Image as Image_
upat(); uv_ = np.stack([(uP[:, 0]+54)/216+.5*uL, (uP[:, 1]+6)/76], 1)
nm = mat('nylon', Roughness=.50, Specular_IOR_Level=.42, Sheen_Weight=.10, Sheen_Roughness=.4); q = img(nm, 'upat.png', node(nm, 'UVMap').outputs[0], True, 'EXTEND'); sp_ = node(nm, 'SeparateColor'); link(nm, q.outputs[0], sp_.inputs[0]); bf = node(nm, 'NewGeometry').outputs['Backfacing']
v = pos(nm); c = mix(nm, ramp(nm, noise(nm, v, .35, 5, .6), [(.3, 0.), (.7, 1.)]), (.082, .087, .040), (.115, .120, .058)); c = mix(nm, bf, c, (.78, .185, .010)); c = mix(nm, sp_.outputs[1], c, mix(nm, sp_.outputs[0], (.012, .017, .009), (.050, .064, .034))); col(nm, c); rough(nm, mix(nm, sp_.outputs[1], mix(nm, bf, .50, .38), .92))
h = math_(nm, 'ADD', math_(nm, 'MULTIPLY', sp_.outputs[0], 1.), math_(nm, 'MULTIPLY', noise(nm, v, .8, 3, .5, .3), .8)); bump(nm, h, .16, .9)
UM = at(0, UH, .12, math.radians(-2.5)); uo = raw(uV, uF, nm, uv_, True, UM); d = uo.modifiers.new('s', 'SUBSURF'); d.levels = d.render_levels = 1
# ファスナー：前の端にそって、布テープと務歯
gm = mat('gunmetal', Metallic=1., Base_Color=(.42, .41, .39), Roughness=.30); tp = mat('zt', Base_Color=(.020, .024, .016), Roughness=.85); up_ = np.array([0, 0, 1.])
def uside(s_):
    i = np.where((uL == 0) & (np.abs(uP[:, 0]) < 1e-6) & ((uS == s_) | (uP[:, 1] < uY)))[0]; i = i[np.argsort(uP[i, 1])]; y_ = uP[i, 1]; g_ = np.linspace(.3, 57.5, 1000); Q = np.stack([np.interp(g_, y_, uV[i, k]) for k in range(3)], 1); k_ = np.exp(-(np.arange(-14, 15)/6)**2); k_ /= k_.sum(); Q = np.stack([np.convolve(np.pad(Q[:, k], 14, 'edge'), k_, 'valid') for k in range(3)], 1); return g_, Q
TB, TF = [], []
def tooth(p, t_, n_, w_, l_, th):   # p=まん中 t_=ならぶ向き n_=出っぱる向き
    b_ = np.cross(t_, n_); b_ = b_/np.linalg.norm(b_); b_ = b_ if b_[2] > 0 else -b_; k = len(TB)*8; TB.append([p+t_*l_*a+n_*w_*b+b_*th*c for c, f_ in ((-1, 1.), (1, .72)) for a, b in ((-f_, -1), (f_, -1), (f_, 1), (-f_, 1))]); TF.extend([tuple(k+j for j in f_) for f_ in ((3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))])
for s_ in (1, -1):
    g_, Q = uside(s_); T_ = np.gradient(Q, axis=0); T_ /= np.linalg.norm(T_, axis=1, keepdims=True); N_ = np.cross(T_, up_)*-s_; N_ /= np.linalg.norm(N_, axis=1, keepdims=True); op_ = ss(uY, uY+4, g_)[:, None]; lift_ = np.array([0, 0, 1.])*(.34-.10*op_)
    a_ = Q-N_*.95+lift_*.8; b_ = Q+N_*(.05+.50*op_)+lift_; grid(np.stack([a_, b_], 1), tp, M=UM); ds = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Q, axis=0), axis=1))]
    for j, x_ in enumerate(np.arange(.2, ds[-1], .56)):
        p = np.array([np.interp(x_+(.28 if s_ > 0 else 0), ds, (Q+N_*(-.10+.62*op_)+lift_*1.25)[:, k]) for k in range(3)]); i_ = min(int(np.searchsorted(ds, x_)), len(Q)-1); tooth(p, T_[i_], N_[i_], .36, .135, .13)
to = raw(np.array(TB).reshape(-1, 3), TF, gm, None, False, UM); d = to.modifiers.new('b', 'BEVEL'); d.width = .03; d.segments = 2
g_, Q = uside(1); i_ = int(np.searchsorted(g_, uY)); p = Q[i_]; SM = UM @ Matrix.Translation((p[0], p[1]-.3, p[2]+.55)) @ Matrix.Rotation(.10, 4, 'X') @ Matrix.Scale(1.45, 4)
sm_ = mat('suraida', Metallic=1., Base_Color=(.55, .54, .52), Roughness=.24)
def slab(P_, z0, z1, m, M, bev): n_ = len(P_); o = raw([(x, y, z0) for x, y in P_]+[(x, y, z1) for x, y in P_], [tuple(range(n_))[::-1], tuple(range(n_, 2*n_))]+[(i, (i+1) % n_, n_+(i+1) % n_, n_+i) for i in range(n_)], m, None, False, M); d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 3; return o
slab([(-.62, -1.05), (.62, -1.05), (.72, -.2), (1.02, .85), (.45, 1.1), (-.45, 1.1), (-1.02, .85), (-.72, -.2)], -.25, .28, sm_, SM, .12); slab([(-.22, -.5), (.22, -.5), (.22, .65), (-.22, .65)], .2, .62, sm_, SM, .12)
PM = SM @ Matrix.Translation((0, -.2, .55)) @ Matrix.Rotation(-.24, 4, 'Z') @ Matrix.Rotation(-.05, 4, 'X'); slab([(-.42, .1), (.42, .1), (.55, -1.2), (.80, -2.2), (.80, -4.1), (.55, -4.5), (-.55, -4.5), (-.80, -4.1), (-.80, -2.2), (-.55, -1.2)], -.10, .12, sm_, PM, .07)
for k in range(5): slab([(-.45, -2.5-k*.34), (.45, -2.5-k*.34), (.45, -2.64-k*.34), (-.45, -2.64-k*.34)], .1, .17, gm, PM, .02)
# 噛まれた裏地：左の端からはみ出して、スライダーに吸いこまれている
lm = mat('uraji', Base_Color=(.80, .195, .011), Roughness=.36, Specular_IOR_Level=.45, Sheen_Weight=.15); bump(lm, noise(lm, pos(lm), 1.4, 3, .5, .2), .06, .6); so = raw(_d['S'], _d['SF'], lm, None, True, UM); d = so.modifiers.new('s', 'SUBSURF'); d.levels = d.render_levels = 1; d = so.modifiers.new('t', 'SOLIDIFY'); d.thickness = .06
# 裏地のタグ
tg = mat('tagu', Roughness=.8); tw_, th_ = 480, 330; im = Image_.new('RGB', (tw_, th_), (238, 233, 220)); from PIL import ImageDraw as ID_, ImageFont as IF_
d_ = ID_.Draw(im); F_ = lambda z: IF_.truetype(W+'/gothic.ttf', z); d_.text((tw_/2, 120), '裏地', (38, 36, 32), F_(120), anchor='mm'); d_.text((tw_/2, 240), 'ポリエステル 100%', (38, 36, 32), F_(46), anchor='mm'); im.save(W+'/tagu.png'); col(tg, img(tg, 'tagu.png', node(tg, 'UVMap').outputs[0]).outputs[0])
bk_ = uL == 1; r = [np.argmin(np.hypot(uP[bk_, 0]-x, uP[bk_, 1]-y)) for x, y in ((-2.7, 53.5), (2.7, 53.5), (2.7, 57.2), (-2.7, 57.2))]; TQ = uV[bk_][r]; u, v_ = np.meshgrid(np.linspace(0, 1, 12), np.linspace(0, 1, 8)); G_ = (1-u)[..., None]*(1-v_)[..., None]*TQ[0]+u[..., None]*(1-v_)[..., None]*TQ[1]+u[..., None]*v_[..., None]*TQ[2]+(1-u)[..., None]*v_[..., None]*TQ[3]; G_[..., 2] = G_[..., 2].max()+.12+.25*(1-v_)*np.sin(u*3.1); grid(G_, tg, np.stack([u, v_], -1), M=UM)
