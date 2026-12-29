# scene.py から読みこむ：丸盆にのせた飲みかけのグラス（飲み干す）と、泡の残った洗面台（袖が落ちてくる）。乱数は自分のものを使い、ほかの物の並びを変えない
q_ = np.random.default_rng(21)
def clear(name, colr, ior, ro=0.):   # ガラス・氷・飲み物。影は真っ黒にせず、色のついた光を通す
    m = mat(name, Base_Color=colr, Roughness=ro, Transmission_Weight=1., IOR=ior); nt = m.node_tree; tr = node(m, 'BsdfTransparent'); tr.inputs[0].default_value = (*[c**1.3*.93 for c in colr], 1); lp = node(m, 'LightPath'); mx = node(m, 'MixShader'); link(m, lp.outputs['Is Shadow Ray'], mx.inputs[0]); link(m, bs(m).outputs[0], mx.inputs[1]); link(m, tr.outputs[0], mx.inputs[2]); link(m, mx.outputs[0], [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0].inputs[0]); return m
wd = clear('shizuku', (.985, .99, 1.), 1.33)
def drop(x, t, z, r, m, fl=.42):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=14, radius=r, location=(x, -t, z)); o = bpy.context.object; o.scale = (q_.uniform(.9, 1.25), q_.uniform(.9, 1.25), fl); return put(o, m, True)
# ---------- グラス ----------
GX, GT = -14., 309.; tw_ = wood('bon', (.40, .22, .10), (.20, .095, .038), 60, True, (.22, .34), .4, False); T = at(GX, GT, CZ, .5)
lathe([(0, .7), (10.6, .7), (11.2, .85), (11.7, 1.7), (12.1, 2.05), (12.5, 1.9), (12.5, 1.2), (11.9, .2), (11.4, 0), (0, 0)], tw_, T, 160)
co_ = mat('coaster', Base_Color=(.74, .69, .58), Roughness=.95, Sheen_Weight=.2); v = pos(co_, obj=True); bump(co_, noise(co_, v, 5., 6, .8), .06, .8); lathe([(0, 1.05), (7.9, 1.05), (8.05, .95), (8.05, .7)], co_, T, 128, 0)
GS = 1.27; G = at(GX, GT, CZ+1.07, 0, GS); gz = 8.6
if mode == 'height': lathe([(0, 5.6), (5.0, 6.2), (5.5, 1.), (5.6, 0)], ti, G, 96, 0)
else:
    gm = clear('glass', (.975, .99, .985), 1.5); lathe([(0, 0), (4.1, 0), (4.45, .12), (4.6, .5), (5.35, gz-.15), (5.3, gz), (5.18, gz), (5.12, gz-.15), (4.42, 1.35), (4.1, .95), (3.4, .85), (0, .85)], gm, G, 160)
    LV = 1.75; lq = clear('cha_', (.93, .58, .20), 1.34); r1 = 4.42+(LV-1.35)*.7/7.1; lathe([(0, .86), (3.4, .86), (4.1, .96), (4.43, 1.36), (r1+.005, LV+.10), (r1-.10, LV+.01), (r1-.4, LV), (0, LV)], lq, G, 128, 0)
    ic = clear('ice', (.97, .985, 1.), 1.31, .02); v = pos(ic, obj=True); bump(ic, noise(ic, v, .9, 4, .55), .25, .6); ik = mat('icekori', Base_Color=(.92, .95, .97), Roughness=.5, Transmission_Weight=.55, IOR=1.1)
    for (x, y, z, s, r) in ((-1.95, .75, 2.75, 3.1, (.15, .1, .45)), (1.75, 1.45, 2.8, 3.0, (-.18, .12, 1.15)), (.75, -2.0, 2.9, 2.9, (.12, -.22, .12))):
        bpy.ops.mesh.primitive_cube_add(size=s); o = bpy.context.object; d = o.modifiers.new('b', 'BEVEL'); d.width = .52; d.segments = 6; put(o, ic, True); o.matrix_world = G @ Matrix.Translation((x, y, z)) @ Matrix.Rotation(r[2], 4, 'Z') @ Matrix.Rotation(r[0], 4, 'X') @ Matrix.Rotation(r[1], 4, 'Y'); C0 = o.matrix_world.copy()
        for k in range(16): bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=6, radius=q_.uniform(.03, .11)); p = bpy.context.object; put(p, ik, True); p.matrix_world = C0 @ Matrix.Translation(tuple(q_.normal(0, .32, 3)))
    for i in range(70): a_, zz_ = q_.uniform(0, 6.283), q_.uniform(4, gz-.6); r_ = 4.42+(zz_-1.35)*.7/7.1; bpy.ops.mesh.primitive_uv_sphere_add(segments=14, ring_count=8, radius=q_.uniform(.05, .16), location=(GX+GS*r_*math.cos(a_), -GT+GS*r_*math.sin(a_), CZ+1.07+GS*zz_)); put(bpy.context.object, wd, True)   # 内側に残ったしずく
for i in range(16): a_, r_ = q_.uniform(0, 6.283), q_.uniform(8.5, 10.6); drop(GX+r_*math.cos(a_), GT+r_*math.sin(a_), CZ+.7, q_.uniform(.08, .28), wd)
for i in range(42):
    x_, t_ = q_.uniform(-72, 72), q_.uniform(299, 327)
    if math.hypot(x_-GX, t_-GT) > 13.5: drop(x_, t_, CZ, .09+.34*q_.random()**3, wd)
# 台ふきん（たたんだまま、くたっとしている）
fk = mat('fukin', Roughness=1., Sheen_Weight=.15, Specular_IOR_Level=.1); uv_ = node(fk, 'UVMap').outputs[0]; q = node(fk, 'SeparateXYZ'); link(fk, uv_, q.inputs[0]); ln_ = math_(fk, 'LESS_THAN', math_(fk, 'ABSOLUTE', math_(fk, 'SUBTRACT', math_(fk, 'ABSOLUTE', math_(fk, 'SUBTRACT', q.outputs[0], .5)), .36)), .022); col(fk, mix(fk, ln_, (.70, .69, .65), (.08, .16, .34))); bump(fk, noise(fk, pos(fk), 6., 5, .8), .10, .8)
def cloth(x, t, z, sx, st, h, m, rot, sd):
    g_ = np.random.default_rng(sd); u, v = np.meshgrid(np.linspace(0, 1, 160), np.linspace(0, 1, 130)); X_, Y_ = (u-.5)*sx, (v-.5)*st; zz = h*np.ones_like(X_)
    for k in range(9): th = g_.uniform(0, 3.14); zz = zz+g_.uniform(.10, .30)*np.sin((X_*np.cos(th)+Y_*np.sin(th))*g_.uniform(.18, .55)+g_.uniform(0, 6))
    e = np.minimum(np.minimum(u, 1-u)*sx, np.minimum(v, 1-v)*st); zz = zz*np.sqrt(np.clip(e/.9, 0, 1)); X_ = X_+.35*np.sin(Y_*.4+sd); Y_ = Y_+.3*np.sin(X_*.33+sd); return grid(np.stack([X_, Y_, zz], -1), m, np.stack([u, v], -1), M=at(x, t, z, rot))
cloth(47, 311, CZ, 27, 19, 1.5, fk, .16, 3); cloth(46.4, 311.8, CZ+1.1, 26, 9.4, 1.1, fk, .13, 4)
# ---------- 洗面台 ----------
BT = 371.; B = at(0, BT, CZ); ce_ = mat('ceramic', Base_Color=(.74, .75, .74), Roughness=.12, Coat_Weight=.5, Coat_Roughness=.04); v = pos(ce_); bump(ce_, noise(ce_, v, .09, 3), .12, .35)
RX, RY, CY = 23., 17., 1.; prof = [(.0875, -13.6), (.12, -13.55), (.3, -13.0), (.5, -11.6), (.68, -9.2), (.82, -6.2), (.91, -3.2), (.955, -1.2), (.985, -.35), (1.02, -.02), (1.06, .10), (1.10, .10), (1.16, 0.)]; dense = []
for i in range(len(prof)-1):
    p0, p1, p2, p3 = [np.array(prof[max(0, min(len(prof)-1, i+k))]) for k in (-1, 0, 1, 2)]
    for t in np.linspace(0, 1, 6, endpoint=False): dense.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
dense = np.array(dense+[prof[-1]]); an_ = np.linspace(0, 2*np.pi, 256, endpoint=False); ca, sa = np.cos(an_), np.sin(an_)
def sq(p): return (np.abs(ca)**p+np.abs(sa)**p)**(-1/p)
rows = [np.stack([RX*r*sq(2+.5*r)*ca, CY+RY*r*sq(2+.5*r)*sa, 0*ca+z], -1) for r, z in dense]
for z in (0., -9.): q = np.maximum(np.abs(ca)/165, np.abs(sa)/np.where(sa > 0, 26.5, 60)); rows.append(np.stack([ca/q, CY+sa/q, 0*ca+z], -1))
grid(np.array(rows), ce_, None, True, B)
kr = mat('kuromu', Base_Color=(.80, .81, .82), Metallic=1., Roughness=.08); dk_ = mat('ana', Base_Color=(.012, .012, .013), Roughness=.4); BC = B @ Matrix.Translation((0, CY, 0))
lathe([(2.3, -13.45), (2.25, -13.3), (1.75, -13.3), (1.65, -13.8), (1.6, -16)], kr, BC); lathe([(0, -12.9), (1.2, -12.95), (1.4, -13.15), (1.38, -13.4), (.3, -13.5), (.3, -16)], kr, BC); lathe([(0, -15), (3, -15)], dk_, BC, sub=0)
def pipe(pts, R_, m):
    P = np.array(pts, float); s = np.linspace(0, len(P)-1, 60); f = lambda A_: np.stack([np.interp(s, range(len(P)), A_[:, j]) for j in range(A_.shape[1])], 1)
    def sm_(A_):
        for _ in range(5): A_ = np.concatenate([A_[:1], (A_[:-2]+2*A_[1:-1]+A_[2:])/4, A_[-1:]])
        return A_
    P, R2 = sm_(f(P)), sm_(f(np.array(R_, float))); tg = np.gradient(P, axis=0); tg /= np.linalg.norm(tg, axis=1)[:, None]; a = np.array([1., 0, 0]); b = np.cross(tg, a); b /= np.linalg.norm(b, axis=1)[:, None]; h_ = np.linspace(0, 2*np.pi, 48, endpoint=False); Q = P[:, None]+a*np.cos(h_)[None, :, None]*R2[:, :1, None]+b[:, None]*np.sin(h_)[None, :, None]*R2[:, 1:, None]; Q = np.concatenate([np.repeat(P[:1, None], 48, 1), Q, np.repeat(P[-1:, None], 48, 1)]); return grid(Q, m, None, True, B)
lathe([(3.0, 0), (3.0, .5), (2.75, .8), (2.4, .9), (2.35, 9.5), (2.3, 10.2), (2.05, 10.6), (0, 10.7)], kr, B @ Matrix.Translation((0, 22, 0)))
pipe([(0, 22, 7.4), (0, 19.5, 8.7), (0, 16, 10.4), (0, 12.5, 11.9), (0, 9.5, 12.9), (0, 7.4, 13.0), (0, 6.3, 12.3), (0, 6.1, 11.6)], [(1.75, 1.5), (1.65, 1.35), (1.5, 1.15), (1.38, 1.0), (1.3, .98), (1.25, 1.05), (1.2, 1.15), (1.18, 1.18)], kr)
pipe([(0, 23, 10.9), (0, 22, 11.6), (0, 19, 13.0), (0, 15, 14.6), (0, 13.5, 15.1)], [(1.9, .55), (1.95, .6), (1.35, .45), (1.05, .36), (.9, .28)], kr)
# せっけんのボトル、コップと歯ブラシ
bo_ = mat('bottle', Base_Color=(.62, .54, .40), Roughness=.3, Subsurface_Weight=.3, Subsurface_Scale=.5); wp_ = mat('pump', Base_Color=(.78, .78, .76), Roughness=.32); M = at(17.5, 350.5, CZ, -.35)
lathe([(0, 0), (2.9, .05), (3.15, .4), (3.15, 12), (2.9, 13.2), (1.5, 14.2), (1.4, 15)], bo_, M); lathe([(1.6, 14.6), (1.6, 16.2), (.55, 16.3), (.5, 18.6), (1.25, 18.7), (1.25, 19.7), (0, 19.8)], wp_, M); tube([(0, 0, 19.2), (-.4, -1.9, 19.3), (-.8, -3.7, 19.1), (-.9, -4.3, 18.4)], .5, wp_, M=M)
cp = mat('koppu', Base_Color=(.12, .26, .27), Roughness=.18, Coat_Weight=.6); M = at(-40, 353, CZ); lathe([(0, 0), (3.2, 0), (3.5, .3), (3.9, 9.2), (3.8, 9.4), (3.65, 9.2), (3.2, .8), (0, .6)], cp, M)
for x_, y_, c_, s_ in ((-1.2, .6, (.62, .10, .07), 5.6), (1.6, -.4, (.80, .80, .78), 5.2)):
    b_ = mat('ha%g' % x_, Base_Color=c_, Roughness=.3); e = np.array([x_*s_*.55, y_*s_+3., 15.]); tube([(-x_*.8, -1.5, 1.), tuple(e*.6+np.array([0, 0, 1.])), tuple(e)], .36, b_, M=M); o = box(0, 0, 0, .95, 2.4, .9, mat('ke%g' % x_, Base_Color=(.85, .87, .88), Roughness=.9), 0, .1); o.matrix_world = M @ Matrix.Translation(tuple(e+np.array([0, .6, .5]))) @ Matrix.Rotation(-x_*.5, 4, 'Z')
# たたんだタオル
tl_ = mat('taoru', Base_Color=(.30, .40, .40), Roughness=1., Sheen_Weight=.35, Specular_IOR_Level=.05); v = pos(tl_, obj=True); bump(tl_, noise(tl_, v, 4.5, 6, .85), .35, 1.); [cloth(49+k*.25, 373-k*.45, CZ+k*1.05, 30-k*.5, 23-k*.9, 1.2, tl_, -.10-.012*k, 7+k) for k in range(4)]
# 泡：流しきれずに残っている
def bowl(x, y): rr = (np.abs(x/RX)**2.3+np.abs((y-CY)/RY)**2.3)**(1/2.3); return np.interp(rr, dense[:, 0], dense[:, 1])
aw = mat('awa', Base_Color=(.95, .955, .96), Roughness=.45, Specular_IOR_Level=.35); v = pos(aw); vo = node(aw, 'TexVoronoi', Scale=5.5); link(aw, v, vo.inputs['Vector']); vf = node(aw, 'TexVoronoi', Scale=14.); link(aw, v, vf.inputs['Vector']); bump(aw, math_(aw, 'ADD', math_(aw, 'MULTIPLY', vo.outputs[0], -.7), math_(aw, 'MULTIPLY', vf.outputs[0], -.35)), .045, 1.); col(aw, mix(aw, ramp(aw, vo.outputs[0], [(.5, 0.), (.85, .3)]), (.985, .985, .985), (.80, .85, .88)))
d_ = .07; X_, Y_ = np.meshgrid(np.arange(-20, 13, d_), np.arange(-13, 9, d_)); den = np.zeros_like(X_)
for cx_, cy_, sx_, sy_, hh in ((-9., -3.6, 3.6, 2.3, 1.5), (-4., -7.6, 3.2, 1.4, 1.15), (4.9, -3., 1.9, 1.2, 1.), (-13.4, 1.8, 1.5, 1.9, .95), (-6., 3.3, 1.1, .7, .75), (9.6, -6.6, 1.3, .6, .7), (1., -5.6, .9, .6, .62), (-16.6, -4.6, .6, .5, .6)): den = np.maximum(den, hh*np.exp(-((X_-cx_)/sx_/1.3)**2-((Y_-cy_)/sy_/1.3)**2))
gx = lambda n, lo, hi: [(q_.uniform(0, 6.283), q_.uniform(lo, hi), q_.uniform(0, 6.283)) for _ in range(n)]
wv = lambda L_: sum(np.sin((X_*np.cos(a)+Y_*np.sin(a))*k+f) for a, k, f in L_)/len(L_)**.5
den = den+.16*wv(gx(9, .8, 2.2))*(den > .02)+.03*wv(gx(12, 3., 6.)); hz = np.sqrt(np.clip(den-.36, 0, None))*1.75*(1+.08*wv(gx(12, 1.5, 3.))); on_ = hz > 0; lump = np.zeros_like(hz)
for _ in range(1500):   # ふくらんだ泡の粒
    j, i = q_.integers(on_.shape[0]), q_.integers(on_.shape[1])
    if hz[j, i] < .25: continue
    R_ = (.16+.85*q_.random()**2.5)*min(1, .5+hz[j, i]*.5); w_ = int(R_/d_)+1; sl = (slice(max(j-w_, 0), j+w_+1), slice(max(i-w_, 0), i+w_+1)); lump[sl] = np.maximum(lump[sl], np.sqrt(np.clip(R_**2-(X_[sl]-X_[j, i])**2-(Y_[sl]-Y_[j, i])**2, 0, None))*.9)
Z_ = bowl(X_, Y_)+np.where(on_, hz+lump*np.clip(hz*2, 0, 1), -.15); ny_, nx_2 = X_.shape; idx = np.arange(ny_*nx_2).reshape(ny_, nx_2); ok_ = on_[:-1, :-1] | on_[1:, :-1] | on_[:-1, 1:] | on_[1:, 1:]; F_ = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1)[ok_]; raw(np.stack([X_, Y_, Z_], -1).reshape(-1, 3), F_, aw, M=B)
sb = mat('shabon', Base_Color=(1., 1., 1.), Roughness=0.); nt = sb.node_tree; tr = node(sb, 'BsdfTransparent'); gl = node(sb, 'BsdfGlossy'); gl.inputs['Roughness'].default_value = .02; fr = node(sb, 'LayerWeight'); fr.inputs[0].default_value = .35; m1 = node(sb, 'MixShader'); link(sb, ramp(sb, fr.outputs['Facing'], [(0., .06), (.6, .16), (1., .9)]), m1.inputs[0]); link(sb, tr.outputs[0], m1.inputs[1]); link(sb, gl.outputs[0], m1.inputs[2]); link(sb, m1.outputs[0], [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0].inputs[0])
if mode != 'height':
    J_, I_ = np.where(on_ & (hz < 1.1))
    for k in q_.integers(len(J_), size=170): x_, y_, r_ = X_[J_[k], I_[k]], Y_[J_[k], I_[k]], .10+.42*q_.random()**3; bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=r_); o = bpy.context.object; put(o, sb, True); o.matrix_world = B @ Matrix.Translation((x_, y_, Z_[J_[k], I_[k]]+r_*.35))
# 蛇口から落ちる水と、台に散ったしずく
if mode != 'height': lathe([(.42, 11.4), (.36, 6.), (.33, 0), (.34, -8), (.5, -11.7), (1.5, -12.55), (0, -12.4)][::-1], wa, B @ Matrix.Translation((0, 6.1, 0)), 48)
for i in range(120):
    x_, y_ = q_.uniform(-60, 60), q_.uniform(-32, 26)
    if (abs(x_)/RX)**2.5+(abs(y_-CY)/RY)**2.5 < 1.5 or math.hypot(x_, y_-22) < 3.6 or math.hypot(x_-17.5, y_-20.5) < 4 or x_ > 32 and -16 < y_ < 12 or math.hypot(x_+40, y_-18) < 5: continue
    drop(x_, BT-y_, CZ, .08+.40*q_.random()**2.2, wd)
# 台の奥のタイル
gt_ = mat('meji', Base_Color=(.42, .41, .38), Roughness=.9); box(0, 341.2, -5, 330, 5.6, CZ+5.2, gt_); tm_ = []
for k in range(4): c_ = q_.uniform(0, 1); tm_.append(mat('tl%d' % k, Base_Color=(.16+.07*c_, .29+.07*c_, .29+.05*c_), Roughness=.14, Coat_Weight=.4)); bump(tm_[-1], noise(tm_[-1], pos(tm_[-1]), .5, 4), .10, .5)
for i in range(-17, 18): box(i*5.05, 341.2+q_.uniform(-.04, .04), CZ-.3, 4.78, 4.9, .85, tm_[q_.integers(4)], q_.uniform(-.006, .006), .2)
