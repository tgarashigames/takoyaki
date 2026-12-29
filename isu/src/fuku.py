"""椅子の上の服：服の形と布の計算、椅子、材質。長さは m。z が上、手前が -y。
python fuku.py 出力.blend  … 服を1着ずつ椅子に落として（布の計算）、落ちついた形を保存する"""
import bpy, sys, math, random, numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.geometry import delaunay_2d_cdt

def mat(name, col=(.5,.5,.5), rough=.9, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = (*v, 1) if isinstance(v, tuple) else v
    return m

# ---------- 型紙。(点, 開いている辺の番号)。開いている辺＝裾、袖口、襟。前と後ろの布はそれ以外の辺でつながる ----------
def mir(h): return h + [(-x, y) for x, y in reversed(h) if abs(x) > 1e-6]
def pattern(kind):
    if kind == 'tee':   h = [(0,.60),(.09,.64),(.22,.60),(.40,.44),(.33,.36),(.23,.44),(.24,-.02),(0,-.02)]; op = [(0,.6,.09,.64),(.40,.44,.33,.36),(.24,-.02,0,-.02)]
    elif kind == 'long': h = [(0,.60),(.09,.64),(.22,.60),(.62,.16),(.54,.10),(.24,.42),(.25,-.04),(0,-.04)]; op = [(0,.6,.09,.64),(.62,.16,.54,.10),(.25,-.04,0,-.04)]
    elif kind == 'hood': h = [(0,.88),(.13,.86),(.15,.66),(.25,.61),(.66,.14),(.56,.07),(.28,.40),(.28,-.06),(0,-.06)]; op = [(0,.88,.13,.86),(.66,.14,.56,.07),(.28,-.06,0,-.06)]
    elif kind == 'pants': h = [(0,1.0),(.21,1.0),(.27,.68),(.21,0),(.07,0),(.015,.66),(0,.68)]; op = [(0,1.,.21,1.),(.21,0,.07,0)]
    elif kind == 'towel': h = [(0,.8),(.17,.8),(.17,0),(0,0)]; op = []
    elif kind == 'sock': return [(-.045,.36),(.045,.36),(.05,.10),(.17,.06),(.19,0),(.15,-.04),(0,-.04),(-.05,.02)], [(-.045,.36,.045,.36)]
    P = mir(h); op = op + [(-a, b, -c, d) for a, b, c, d in op]
    return P, op

def garment(kind, m, name, res=.0145, seed=0):
    rnd = random.Random(seed); P, op = pattern(kind); B = []
    for i, a in enumerate(P):
        b = P[(i+1) % len(P)]; n = max(1, round(math.dist(a, b)/res)); B += [(a[0]+(b[0]-a[0])*t/n, a[1]+(b[1]-a[1])*t/n) for t in range(n)]
    def inside(x, y):
        c = False
        for i in range(len(P)):
            (x1, y1), (x2, y2) = P[i], P[i-1]
            if (y1 > y) != (y2 > y) and x < (x2-x1)*(y-y1)/(y2-y1)+x1: c = not c
        return c
    BA = np.array(B); I = []; x0, y0 = BA.min(0); x1, y1 = BA.max(0); y = y0; r = 0
    while y < y1:
        x = x0 + (r % 2)*res/2
        while x < x1:
            q = (x+rnd.uniform(-.1, .1)*res, y+rnd.uniform(-.1, .1)*res)
            if inside(*q) and np.hypot(*(BA-q).T).min() > res*.6: I.append(q)
            x += res
        y += res*.866; r += 1
    pts = [Vector(p) for p in B+I]; nb = len(B)
    v, _, f, *_ = delaunay_2d_cdt(pts, [], [list(range(nb))], 1, 1e-6)
    v = [tuple(p) for p in v]; n = len(v)
    def sd(p, s): a, b, c, d = s; t = max(0, min(1, ((p[0]-a)*(c-a)+(p[1]-b)*(d-b))/max((c-a)**2+(d-b)**2, 1e-9))); return math.hypot(p[0]-a-t*(c-a), p[1]-b-t*(d-b))
    hem = [min([sd(p, s) for s in op] or [9]) for p in v]
    ends = [(s[0], s[1]) for s in op]+[(s[2], s[3]) for s in op]
    isB = [min(np.hypot(*(BA-p).T)) < 1e-5 for p in v]
    share = [isB[i] and (hem[i] > 1e-4) for i in range(n)]
    V = [(p[0], p[1], .0 if share[i] else .012) for i, p in enumerate(v)]; back = {}; UV = list(v); H = list(hem)
    if kind != 'towel':
        for i, p in enumerate(v):
            if share[i]: back[i] = i
            else: back[i] = len(V); V.append((p[0], p[1], -.012)); UV.append((p[0]+3, p[1])); H.append(hem[i])
    F = [tuple(t) for t in f]
    if kind != 'towel': F += [tuple(back[i] for i in reversed(t)) for t in f]
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); u = me.uv_layers.new()
    for l in me.loops: u.data[l.index].uv = UV[l.vertex_index]
    a = me.attributes.new('hem', 'FLOAT', 'POINT'); a.data.foreach_set('value', H)
    me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o

# ---------- 布の材質 ----------
def N(m, t, **k):
    n = m.node_tree.nodes.new(t)
    for a, v in k.items():
        if a[0] == '_': setattr(n, a[1:], v)
        else: n.inputs[a.replace('_', ' ')].default_value = v
    return n
def cloth(name, c1, c2=None, kind='jersey', hemcol=None, per=.05, rough=.92):
    """kind: jersey=Tシャツ knit=セーター denim=ジーンズ stripe=しま plaid=チェック fleece=パーカー"""
    m = mat(name, c1, rough); nt = m.node_tree; b = nt.nodes['Principled BSDF']; L = nt.links.new
    b.inputs['Specular IOR Level'].default_value = .2; b.inputs['Sheen Weight'].default_value = .35 if kind != 'denim' else .1; b.inputs['Sheen Roughness'].default_value = .5
    uv = N(m, 'ShaderNodeTexCoord').outputs['UV']; sep = N(m, 'ShaderNodeSeparateXYZ'); L(uv, sep.inputs[0])
    def M(op, a, bb=None, c=None):
        n = N(m, 'ShaderNodeMath', _operation=op)
        for i, v in enumerate((a, bb, c)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: L(v, n.inputs[i])
        return n.outputs[0]
    def mix(f, a, bb):
        n = N(m, 'ShaderNodeMix', _data_type='RGBA'); 
        L(f, n.inputs[0]) if not isinstance(f, (int, float)) else setattr(n.inputs[0], 'default_value', f)
        for i, v in ((6, a), (7, bb)):
            if isinstance(v, tuple): n.inputs[i].default_value = (*v, 1)
            else: L(v, n.inputs[i])
        return n.outputs[2]
    X, Y = sep.outputs[0], sep.outputs[1]
    band = lambda a, p, w: M('LESS_THAN', M('FRACT', M('DIVIDE', a, p)), w)
    col = c1; c2 = c2 or tuple(x*.7 for x in c1)
    if kind == 'stripe': col = mix(band(Y, per, .45), c1, c2)
    if kind == 'plaid':
        col = mix(M('MULTIPLY', M('ADD', band(X, per, .45), band(Y, per, .45)), .5), c1, c2); col = mix(M('MULTIPLY', M('MAXIMUM', band(X, per, .06), band(Y, per, .06)), .8), col, (.75,.68,.5))
    nz = N(m, 'ShaderNodeTexNoise', Scale=9., Detail=4.); L(uv, nz.inputs['Vector']); col = mix(M('MULTIPLY', M('SUBTRACT', nz.outputs[0], .35), .55 if kind == 'denim' else .25), col, tuple(min(1, x*1.9+.03) for x in c1) if kind == 'denim' else tuple(x*.6 for x in c1))
    hem = N(m, 'ShaderNodeAttribute', _attribute_name='hem').outputs['Fac']
    if hemcol: col = mix(M('LESS_THAN', hem, .022), col, hemcol)
    st = M('MULTIPLY', M('GREATER_THAN', hem, .020), M('LESS_THAN', hem, .025)); col = mix(M('MULTIPLY', st, .5), col, (.55,.33,.10) if kind == 'denim' else tuple(x*.35 for x in c1))
    L(col, b.inputs['Base Color']) if not isinstance(col, tuple) else None
    f, amp, d = dict(jersey=(1500, .25, .0006), knit=(520, .9, .003), denim=(1100, .5, .0008), stripe=(1500, .25, .0006), plaid=(1300, .3, .0006), fleece=(700, .5, .0012))[kind]
    if kind == 'knit': h = M('MULTIPLY', M('SINE', M('MULTIPLY', X, f)), M('ADD', .7, M('MULTIPLY', M('SINE', M('ADD', M('MULTIPLY', Y, f*1.3), M('MULTIPLY', M('SINE', M('MULTIPLY', X, f)), 1.2))), .3)))
    elif kind == 'denim': h = M('SINE', M('MULTIPLY', M('ADD', X, M('MULTIPLY', Y, .6)), f))
    else: n2 = N(m, 'ShaderNodeTexNoise', Scale=f*.5, Detail=2.); L(uv, n2.inputs['Vector']); h = n2.outputs[0]
    bp = N(m, 'ShaderNodeBump', Strength=amp, Distance=d); L(h, bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal'])
    return m

LIST = [  # 名前, 形, 材質, 落とす向き(度) z回転, 位置(x,y), 傾き
 ('パーカー','hood',dict(c1=(.16,.17,.19),kind='fleece'),       (0,   0.00,.21), 'back'),
 ('Tシャツ','tee',dict(c1=(.78,.76,.71),kind='jersey'),         (35,  .03,-.02), ''),
 ('ジーンズ','pants',dict(c1=(.030,.060,.13),kind='denim'),     (100, .10,.00), ''),
 ('しましま','long',dict(c1=(.74,.71,.64),c2=(.03,.05,.12),kind='stripe',per=.034), (-30, .0,-.02), ''),
 ('セーター','long',dict(c1=(.42,.10,.045),kind='knit'),        (160, .02,.02), ''),
 ('チェック','long',dict(c1=(.05,.13,.10),c2=(.015,.03,.05),kind='plaid',per=.075), (60, -.03,.02), ''),
 ('タオル','towel',dict(c1=(.55,.62,.66),kind='fleece'),        (20,  .06,.21), 'back'),
 ('Tシャツ黒','tee',dict(c1=(.022,.022,.026),kind='jersey'),    (200, -.02,-.03), ''),
 ('スウェット','pants',dict(c1=(.33,.33,.34),kind='fleece'),    (75, -.08,.0), ''),
 ('Tシャツ黄','tee',dict(c1=(.66,.38,.06),kind='jersey'),       (-60, .04,.0), ''),
 ('カーディガン','long',dict(c1=(.50,.44,.35),kind='knit'),     (15,  .0,.0), ''),
 ('チノ','pants',dict(c1=(.30,.22,.13),kind='jersey'),          (-80, .06,.03), ''),
 ('パーカー青','hood',dict(c1=(.05,.10,.20),kind='fleece'),     (140, .0,.0), ''),
 ('Tシャツ桃','tee',dict(c1=(.60,.24,.22),kind='jersey'),       (10, -.04,-.03), ''),
 ('靴下','sock',dict(c1=(.70,.68,.62),kind='knit',hemcol=(.4,.05,.05)), (40, .10,-.12), ''),
 ('しましま赤','long',dict(c1=(.70,.67,.60),c2=(.40,.05,.04),kind='stripe',per=.05), (220, .02,.0), ''),
]
SEAT, SW, SD, BACK = .45, .42, .42, .86

def chair(collide=True):
    w = mat('wood', (.30,.155,.065), .42, Specular_IOR_Level=.45); L = w.node_tree.links.new; b = w.node_tree.nodes['Principled BSDF']
    t = N(w, 'ShaderNodeTexCoord'); mp = N(w, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = (22, 2.2, 22); L(t.outputs['Object'], mp.inputs[0]); nz = N(w, 'ShaderNodeTexNoise', Scale=2.4, Detail=7., Distortion=1.1); L(mp.outputs[0], nz.inputs['Vector'])
    r = N(w, 'ShaderNodeValToRGB'); r.color_ramp.elements[0].color = (.17,.080,.030,1); r.color_ramp.elements[1].color = (.42,.235,.105,1); r.color_ramp.elements[0].position = .3; r.color_ramp.elements[1].position = .72; L(nz.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs['Base Color'])
    out = []
    def box(c, s, rot=(0,0,0), bev=.008):
        bpy.ops.mesh.primitive_cube_add(size=1, location=c, rotation=rot); o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 3; o.data.materials.append(w); out.append(o)
        for p in o.data.polygons: p.use_smooth = True
        return o
    box((0,0,SEAT-.014), (SW,SD,.028), bev=.012)
    for x in (-1,1):
        box((x*(SW/2-.035),-SD/2+.035,(SEAT-.028)/2), (.034,.034,SEAT-.028)); box((x*(SW/2-.02),SD/2-.018,BACK/2+.02), (.032,.036,BACK+.04), (math.radians(-3),0,0))
        box((x*(SW/2-.03),0,.17), (.018,SD-.07,.024))
        box((x*(SW/2-.035),0,SEAT-.055), (.02,SD-.07,.05))
    box((0,-SD/2+.035,SEAT-.055), (SW-.08,.02,.05)); box((0,0,.17), (SW-.07,.024,.018))
    for z, h in ((BACK+.0,.075),(BACK-.16,.05),(BACK-.28,.05)): box((0,SD/2-.018+(z-BACK/2)*.052,z), (SW-.05,.018,h))
    if collide:
        for o in out: bpy.context.view_layer.objects.active = o; col(o, .004)
    return out
def col(o, th=.004):
    o.modifiers.new('c', 'COLLISION'); c = o.collision; c.thickness_outer = th; c.thickness_inner = .02; c.cloth_friction = 40; c.damping = .6

if __name__ == '__main__':
    import time
    bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; chair()
    bpy.ops.mesh.primitive_plane_add(size=6); fl = bpy.context.object; fl.name = 'floor'; col(fl)
    top = .50; T = 75
    for i, (nm, kind, mk, (rz, x, y), how) in enumerate(LIST):
        t0 = time.time(); m = cloth('m%02d' % i, **mk); o = garment(kind, m, 'g%02d' % i, seed=i); rnd = random.Random(i+5)
        me = o.data; P = np.empty(len(me.vertices)*3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); P[:, 1] -= (P[:, 1].max()+P[:, 1].min())/2
        n = len(P)
        if how == 'back':   # 背もたれに、ふわっとかける
            P[:, 1] += .10; a = np.abs(P[:, 1]); s = np.sign(P[:, 1]); q = P.copy(); fold = .05
            ang = np.clip(P[:, 1]/fold, -math.pi/2, math.pi/2); rest = P[:, 1]-ang*fold
            q[:, 1] = np.sin(ang)*(fold+P[:, 2]) ; q[:, 2] = np.cos(ang)*(fold+P[:, 2]) - np.abs(rest); P = q; z0 = BACK+.07 + (.05 if i else 0)
            M = Matrix.Translation((x, SD/2-.0+.005, z0))
        else:   # くしゃっと寄せてから落とす
            k = .13 if kind in ('long','hood','tee') else .16
            ph = [rnd.uniform(0, 6) for _ in range(4)]; w = 1/.11 if kind != 'sock' else 1; am = .036 if kind != 'sock' else 0
            u, v = P[:, 0].copy(), P[:, 1].copy(); sq = .62 if kind != 'sock' else 1.
            P[:, 0] = u*sq; P[:, 1] = v*(sq if kind != 'pants' else .5); P[:, 2] += am*np.sin(u*w*3.14+ph[0]+np.sin(v*7+ph[1]))+am*np.sin(v*w*2.6+ph[2]+np.sin(u*8+ph[3]))
            M = Matrix.Translation((x, y, top+.16)) @ Euler((rnd.uniform(-.25, .25), rnd.uniform(-.25, .25), math.radians(rz))).to_matrix().to_4x4()
        o.shape_key_add(name='rest'); sk = o.shape_key_add(name='pose'); sk.data.foreach_set('co', P.ravel().astype(np.float32)); sk.value = 1; o.matrix_world = M
        c = o.modifiers.new('cl', 'CLOTH'); s = c.settings; s.quality = 6; s.mass = .4; s.tension_stiffness = 12; s.compression_stiffness = 5; s.shear_stiffness = 2; s.bending_stiffness = {'fleece':.12,'denim':.4,'knit':.1}.get(mk['kind'], .015); s.air_damping = 2; s.tension_damping = s.compression_damping = 8; s.bending_damping = .6
        s.rest_shape_key = o.data.shape_keys.key_blocks['rest']
        cs = c.collision_settings; cs.collision_quality = 3; cs.distance_min = .004; cs.use_self_collision = True; cs.self_distance_min = .004; cs.self_friction = 5; cs.friction = 40; cs.damping = 1
        c.point_cache.frame_start = 1; c.point_cache.frame_end = T; S.frame_start = 1; S.frame_end = T
        for f in range(1, T+1): S.frame_set(f)
        dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg); nm2 = bpy.data.meshes.new_from_object(e); nm2.transform(o.matrix_world)
        name = o.name; bpy.data.objects.remove(o); o = bpy.data.objects.new(name, nm2); S.collection.objects.link(o); col(o, .005); S.frame_set(1)
        co = np.empty(len(nm2.vertices)*3); nm2.vertices.foreach_get('co', co); co = co.reshape(-1, 3); near = co[(np.abs(co[:, 0]) < .2) & (np.abs(co[:, 1]) < .15)]
        if len(near): top = max(top, float(np.percentile(near[:, 2], 97)))
        print('GG', i, nm, n, 'z %.2f..%.2f' % (co[:, 2].min(), co[:, 2].max()), 'top %.2f' % top, '%.0fs' % (time.time()-t0), flush=True)
        bpy.ops.wm.save_as_mainfile(filepath=sys.argv[1])
