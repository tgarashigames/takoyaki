"""服の山の写真。地球の絵は npm の three-globe に入っている NASA の写真（環境変数 EARTH でフォルダを渡す）。python yama.py 服.blend 出力フォルダ 倍率 サンプル数 場面(b0..e2)  服は落ちついた形をたくさん写して置く（インスタンス）"""
import bpy, sys, math, random, os, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fuku import *; from heya import *
src, out, sc, spp, which = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
IMG = os.environ.get('EARTH', 'earth')
from mathutils import noise
def fn(x, y, s): return noise.fractal(Vector((x*s, y*s, 3.7)), 1., 2., 4)

def load(sub):
    bpy.ops.wm.open_mainfile(filepath=src); S = bpy.context.scene; bpy.data.objects.remove(bpy.data.objects['floor'])
    G = sorted([o for o in bpy.data.objects if o.name[0] == 'g' and o.name[1:3].isdigit()], key=lambda o: o.name)
    for o in list(bpy.data.objects):
        for m in list(o.modifiers):
            if m.type == 'COLLISION': o.modifiers.remove(m)
    CH = [o for o in bpy.data.objects if o not in G]; LIB = []
    for i, g in enumerate(G):
        if i in (0, 6, 14): continue        # 背もたれの形のものと靴下は使わない
        me = g.data.copy(); o = bpy.data.objects.new('L%02d' % i, me); P = np.empty(len(me.vertices)*3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); P -= (P.max(0)+P.min(0))/2; me.vertices.foreach_set('co', P.ravel()); me.update()
        S.collection.objects.link(o)
        if sub: finish(o)
        else: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = .22
        LIB.append(o)
    # 色ちがい。落ちついた色を多めに、たまに強い色
    more = [('k%d' % i, c, c2, k) for i, (c, c2, k) in enumerate([((.80,.78,.74),None,'jersey'),((.70,.69,.66),None,'knit'),((.05,.055,.07),None,'fleece'),((.045,.08,.15),None,'denim'),((.10,.14,.20),None,'denim'),((.36,.35,.34),None,'fleece'),((.24,.045,.05),None,'knit'),((.10,.14,.085),None,'jersey'),((.52,.45,.36),(.18,.10,.06),'plaid'),((.60,.55,.60),None,'jersey'),((.72,.70,.66),(.10,.2,.35),'stripe'),((.44,.27,.33),None,'fleece')])]
    dg = bpy.context.evaluated_depsgraph_get(); EX = []
    base = list(LIB)
    for i, (n, c, c2, k) in enumerate(more):
        a = base[(i*5+2) % len(base)]; o = bpy.data.objects.new(n, a.data.copy()); o.data.materials.clear(); o.data.materials.append(cloth(n, c, c2, k, per=.05)); S.collection.objects.link(o)
        if sub: finish(o)
        else: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = .22
        EX.append(o)
    LIB += EX
    for o in LIB: o.hide_render = True; o.location = (0, 0, -500)
    return S, G, CH, LIB
def scatter(LIB, pts, rnd):
    """pts: (位置, 法線, 大きさ)。頂点ごとの置き場所を面にして、面インスタンスで置く（軽い）"""
    S = bpy.context.scene; by = {}
    for p in pts: by.setdefault(rnd.randrange(len(LIB)), []).append(p)
    for k, L in by.items():
        V, F = [], []
        for c, n, s in L:
            c, n = Vector(c), Vector(n).normalized(); t = n.orthogonal().normalized(); a = rnd.uniform(0, 6.283); t = t*math.cos(a)+n.cross(t)*math.sin(a); u = n.cross(t); h = s/2; i = len(V)
            V += [c-t*h-u*h, c+t*h-u*h, c+t*h+u*h, c-t*h+u*h]; F.append((i, i+1, i+2, i+3))
        me = bpy.data.meshes.new('sc'); me.from_pydata([tuple(v) for v in V], [], F); q = bpy.data.objects.new('sc', me); S.collection.objects.link(q); q.instance_type = 'FACES'; q.use_instance_faces_scale = True; q.show_instancer_for_render = False
        l = LIB[k]; c2 = bpy.data.objects.new(l.name+'i', l.data)
        for m in l.modifiers:
            m2 = c2.modifiers.new(m.name, m.type)
            for a in ('thickness','offset','levels','render_levels','ratio','use_limit_surface'):
                if hasattr(m, a): 
                    try: setattr(m2, a, getattr(m, a))
                    except Exception: pass
        S.collection.objects.link(c2); c2.parent = q
def heap(h, xs, ys, step, size, rnd, layers=2, tilt=.5):
    """高さの式 h(x,y) の面に服を敷きつめる"""
    pts = []; e = step*.5
    for l in range(layers):
        x = xs[0]
        while x < xs[1]:
            y = ys[0]
            while y < ys[1]:
                a, b = x+rnd.uniform(-.5, .5)*step, y+rnd.uniform(-.5, .5)*step; z = h(a, b)
                if z > .02*size:
                    n = Vector((-(h(a+e, b)-h(a-e, b))/(2*e), -(h(a, b+e)-h(a, b-e))/(2*e), 1)).normalized(); n = (n+Vector((rnd.gauss(0, tilt), rnd.gauss(0, tilt), rnd.gauss(0, tilt)))*.5).normalized()
                    pts.append(((a, b, z-l*.12*size), n, size*rnd.uniform(.8, 1.25)))
                y += step
            x += step
    return pts
def surf(h, xs, ys, n, m, drop=0.):
    """すきまから下が見えないように、下地の面を置く"""
    gx = np.linspace(*xs, n); gy = np.linspace(*ys, n); V = [(x, y, h(x, y)-drop) for y in gy for x in gx]; F = [(j*n+i, j*n+i+1, (j+1)*n+i+1, (j+1)*n+i) for j in range(n-1) for i in range(n-1)]
    me = bpy.data.meshes.new('sf'); me.from_pydata(V, [], F); o = bpy.data.objects.new('sf', me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); return o
def world(S, col, st, img=None):
    S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True; b = S.world.node_tree.nodes['Background']; b.inputs[0].default_value = (*col, 1); b.inputs[1].default_value = st
def emit(n, c, s): return mat(n, (0,0,0), 1., Emission_Color=tuple(c), Emission_Strength=s)
def sun(rot, e, col, ang=.02):
    l = bpy.data.lights.new('s', 'SUN'); l.energy = e; l.color = col; l.angle = ang; o = bpy.data.objects.new('s', l); bpy.context.scene.collection.objects.link(o); o.rotation_euler = rot; return o
def go(S, name):
    S.render.filepath = f'{out}/{name}.png'; bpy.ops.render.render(write_still=True); print('RR', name, flush=True)
W, H = int(900*sc), int(1000*sc); rnd = random.Random(7)

# ---- b：部屋が埋まる ----
def scene_b(k):
    S, G, CH, LIB = load(True); [setattr(g, 'hide_render', False) or finish(g) for g in G]; room()
    if k == 4: k = 3.6
    top = (0, .25, .62, 1.15, 0, 0)[int(k)] if k != 3.6 else 1.75
    def h(x, y):
        r = math.hypot(x*.9, (y-.15)*1.0); wall = max(0, 1-(WALL-y)/2.6)
        z = top*(.35+.75*wall)*(1-.18*min(r, 2)) + .30*top*math.exp(-r*r*2.2) + .14*fn(x, y, 1.7)*min(1, top*2)
        if k == 1: z = .40*math.exp(-((r/.62)**2)*1.1)+.10*fn(x, y, 2.6)-.05
        return z if y < WALL-.05 and x > -1.45 else -1
    dk = mat('sita', (.05,.045,.045)); surf(h, (-1.45, 2.4), (-2.0, WALL-.05), 60, dk, .10)
    P = heap(h, (-1.4, 2.2), (-1.9, WALL-.12), .19, .62, rnd, 2)
    scatter(LIB, P, rnd); setup(W, H, spp, **CAM, exp=.55); go(S, 'b%d' % which_n)
# ---- c：アパートの窓からあふれる、夜 ----
def scene_c(k):
    S, G, CH, LIB = load(False); [bpy.data.objects.remove(o) for o in G+CH]
    wl = mat('gaiheki', (.50,.47,.42), .9); L = wl.node_tree.links.new; t = N(wl, 'ShaderNodeTexCoord'); br = N(wl, 'ShaderNodeTexBrick', Color1=(.50,.46,.40,1), Color2=(.46,.42,.37,1), Mortar=(.30,.28,.25,1), Scale=1., Mortar_Size=.006, Brick_Width=.45, Row_Height=.15); mp = N(wl, 'ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (math.pi/2, 0, 0); L(t.outputs['Object'], mp.inputs[0]); L(mp.outputs[0], br.inputs['Vector']); nz = N(wl, 'ShaderNodeTexNoise', Scale=.7, Detail=6.); L(t.outputs['Object'], nz.inputs['Vector']); mx = N(wl, 'ShaderNodeMix', _data_type='RGBA', _blend_type='MULTIPLY'); mx.inputs[0].default_value = .5; L(br.outputs[0], mx.inputs[6]); L(nz.outputs[0], mx.inputs[7]); L(mx.outputs[2], wl.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
    con = mat('con', (.33,.32,.30), .9); fr = mat('sash', (.12,.12,.12), .4, Metallic=.7); rail = mat('rail', (.42,.42,.41), .5); off = mat('mado', (.015,.02,.03), .06, Specular_IOR_Level=.8); warm = emit('on', (1.,.60,.27), 2.6); cool = emit('on2', (.80,.90,1.), 1.7); door = mat('door', (.10,.16,.17), .5)
    bx((0, 3, 4.35), (13, 6, 8.7), wl, 0); bx((0, 3, 8.8), (13.4, 6.4, .25), con, .02)
    lit = {(1, 2): warm, (0, 0): warm, (3, 1): cool, (2, 0): cool, (3, 2): warm, (0, 2): off}
    for f in range(3):
        for c in range(4):
            x = -4.8+c*3.2; z = .3+f*2.9
            bx((x, -.02, z+1.15), (1.9, .06, 2.0), fr, .01); m = lit.get((c, f), off)
            for s in (-1, 1): bx((x+s*.46, -.055, z+1.15), (.86, .02, 1.88), m, 0)
            bx((x, -.06, z+1.15), (.05, .05, 1.95), fr, 0)
            bx((x, -.62, z-.02), (3.0, 1.25, .14), con, .01)
            for i in range(24): bx((x-1.44+i*.125, -1.2, z+.55), (.022, .022, 1.0), rail, 0)
            bx((x, -1.2, z+1.07), (3.0, .05, .05), rail, .01); bx((x+1.56, -.62, z+1.2), (.06, 1.2, 2.4), con, .01)
            bx((x+1.1, -.45, z+.36), (.62, .28, .58), mat('ac', (.55,.55,.52), .5), .02)
    rd = mat('road', (.045,.047,.05), .75); bx((0, -15, -.05), (80, 45, .1), rd, 0); bx((0, -3.4, .06), (80, .18, .14), con, .02); wl2 = mat('siro', (.6,.6,.58), .8); bx((0, -7.6, .003), (80, .12, .006), wl2, 0)
    for s in (-1, 1): bx((s*14.5, 4, 3.5+s), (9, 8, 7+2*s), mat('tonari%d' % s, (.20,.20,.22), .9), 0)
    # 電柱と街灯
    pl = mat('pole', (.30,.29,.27), .85); bpy.ops.mesh.primitive_cylinder_add(radius=.16, depth=11, location=(5.4, -4.0, 5.5)); bpy.context.object.data.materials.append(pl); bx((4.9, -4., 6.4), (1.0, .06, .06), pl); bx((4.35, -4., 6.34), (.5, .2, .1), emit('lamp', (1.,.86,.62), 40), .02)
    area((4.35, -4.0, 6.2), (3.2, -2.5, 0), .4, 420, (1.,.82,.55)); area((-4, -13, 8), (0, 0, 3), 7, 420, (.50,.62,1.)); area((-1.6, -1.6, 6.9), (-1.6, -3, 3), 1.4, 150, (1.,.65,.32))
    bx((5.4, -4., 9.8), (2.2, .1, .1), pl)
    for i, (dx, z) in enumerate([(-.9, 9.95), (0, 9.95), (.9, 9.95), (0, 8.6)]):
        cu = bpy.data.curves.new('w', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .014
        for x0, x1 in ((-30, 5.4), (5.4, 34)):
            sp = cu.splines.new('POLY'); sp.points.add(24)
            for j, p in enumerate(sp.points): t_ = j/24; p.co = (x0+(x1-x0)*t_, -4+dx, z-1.1*4*t_*(1-t_), 1)
        o = bpy.data.objects.new('w', cu); S.collection.objects.link(o); cu.materials.append(off)
    P = []
    # 2階の左から2番目（自分の部屋）から、ベランダ、壁、道へ
    X0 = -1.6
    for i in range((90, 420, 900, 900)[k]):
        a = abs(rnd.gauss(0, 1)); x = X0+rnd.gauss(0, .6+.25*min(k, 2)); z = 6.1+rnd.uniform(-.1, 1.6 if k else 1.0)+(.4 if k > 1 else 0); y = -.25-rnd.uniform(0, 1.0); P.append(((x, y, z), (rnd.gauss(0, 1), -1, rnd.gauss(0, 1)), 1.1))
    for i in range((22, 420, 1100, 1100)[k]):
        u = rnd.random(); P.append(((X0+rnd.gauss(0, .55+u*(.5+.5*k)), -1.3-u*.5-rnd.uniform(0, .25), 7.0-u*(1.9, 6.8, 6.8, 6.8)[k]), (rnd.gauss(0, .5), -1, rnd.gauss(0, .5)), 1.15))
    amp, sg = ((0, 1), (1.3, 1.7), (3.9, 3.3), (8.2, 6.5))[k]
    if amp:
        h = lambda x, y: amp*math.exp(-(((x-X0)/sg)**2+((y+1.2)/(sg*.95))**2)*.8)+.35*fn(x, y, .5)*min(1, amp/3)-.12
        P += heap(h, (-9 if k > 1 else -5, 9 if k > 1 else 3), ((-10, -10, -10, -17)[k] if k > 1 else -6, -.1), .36, 1.15, rnd, 2); surf(h, (-12, 12), (-17, 0), 70, mat('sita', (.04,.035,.035)), .25)
    if k == 3: P += [((rnd.uniform(-6.6, 6.6), rnd.uniform(0, 5), 8.95+rnd.uniform(0, .5)), (rnd.gauss(0, .4), rnd.gauss(0, .4), 1), 1.2) for _ in range(500)]
    scatter(LIB, P, rnd); world(S, (.055,.085,.19), .55); setup(W, H, spp, (1.6, -17.5, 2.3), (-.3, 0, 4.3), 24, exp=.55); go(S, 'c%d' % which_n)
# ---- d：町と、服の山 ----
def scene_d(k):
    S, G, CH, LIB = load(False); [bpy.data.objects.remove(o) for o in G+CH]
    amp, sg = ((34, 26), (92, 62), (300, 190))[k]
    h = lambda x, y: amp*math.exp(-(((x+4)/sg)**2+((y-150)/sg)**2)**.72)*(1+.34*fn(x, y, 2.2/sg))-amp*.035
    walls = [mat('w%d' % i, c, .9) for i, c in enumerate([(.42,.40,.36),(.32,.31,.30),(.48,.42,.34),(.25,.25,.27),(.38,.33,.30)])]; roofs = [mat('r%d' % i, c, .6) for i, c in enumerate([(.045,.055,.075),(.10,.045,.035),(.05,.05,.05),(.07,.075,.07)])]; on = [emit('o', (1.,.60,.26), 9), emit('o2', (1.,.80,.52), 7), emit('o3', (.8,.9,1.), 5)]
    # 家は、面をまとめて1つの物にする
    D = {}
    def quad(m, vs): D.setdefault(m.name, (m, [], [])); _, V, F = D[m.name]; i = len(V); V.extend(vs); F.append(tuple(range(i, i+len(vs))))
    def house(x, y, w, d, z, rf, ang, tall):
        ca, sa = math.cos(ang), math.sin(ang); T = lambda a, b, c: (x+a*ca-b*sa, y+a*sa+b*ca, c); wm = rnd.choice(walls); rm = rnd.choice(roofs); a, b = w/2, d/2; o = .5
        for p, q in (((-a,-b),(a,-b)),((a,-b),(a,b)),((a,b),(-a,b)),((-a,b),(-a,-b))):
            quad(wm, [T(*p, -1), T(*q, -1), T(*q, z), T(*p, z)])
            for f in range(int(z//2.7)):
                n = max(1, int(math.dist(p, q)//2.6))
                for i in range(n):
                    if rnd.random() < (.30 if tall else .42):
                        t0, t1 = (i+.3)/n, (i+.68)/n; nx, ny = (q[1]-p[1]), -(q[0]-p[0]); l = math.hypot(nx, ny); nx, ny = nx/l*.04, ny/l*.04
                        P1 = (p[0]+(q[0]-p[0])*t0+nx, p[1]+(q[1]-p[1])*t0+ny); P2 = (p[0]+(q[0]-p[0])*t1+nx, p[1]+(q[1]-p[1])*t1+ny); quad(rnd.choice(on), [T(*P1, f*2.7+.9), T(*P2, f*2.7+.9), T(*P2, f*2.7+2.1), T(*P1, f*2.7+2.1)])
        if tall: quad(rm, [T(-a,-b,z), T(a,-b,z), T(a,b,z), T(-a,b,z)])
        else:
            A, B = a+o, b+o; quad(rm, [T(-A,-B,z-.2), T(A,-B,z-.2), T(A,0,z+rf), T(-A,0,z+rf)]); quad(rm, [T(A,B,z-.2), T(-A,B,z-.2), T(-A,0,z+rf), T(A,0,z+rf)])
            for s in (-a, a): quad(wm, [T(s,-b,z), T(s,b,z), T(s,0,z+rf*.93)])
    far = (430, 620, 1500)[k]; stp = (13, 13, 19)[k]
    y = (-40, -60, -470)[k]
    while y < far:
        x = -(70+(y+(0, 40, 500)[k])*.62)
        while x < 70+(y+(0, 40, 500)[k])*.62:
            if rnd.random() < .93 and int(x//52) != int((x+stp)//52)*1 or rnd.random() < .82:
                X, Y = x+rnd.uniform(-1.5, 1.5), y+rnd.uniform(-1.5, 1.5)
                if h(X, Y) < 7: tall = rnd.random() < .07+.05*k; house(X, Y, rnd.uniform(7, 10.5), rnd.uniform(6.5, 9), rnd.uniform(14, 34) if tall else rnd.choice((5.6, 6., 3.2)), rnd.uniform(1.4, 2.4), rnd.choice((0, 1.5708))+rnd.gauss(0, .04), tall)
            x += stp
        y += stp*(1.05 if y < 300 else 1.3)
    for m, V, F in D.values(): me = bpy.data.meshes.new('h'); me.from_pydata(V, [], F); me.materials.append(m); S.collection.objects.link(bpy.data.objects.new('h', me))
    gd = mat('jimen', (.055,.058,.06), .9); bpy.ops.mesh.primitive_plane_add(size=9000, location=(0, 0, -.05)); bpy.context.object.data.materials.append(gd)
    gl = emit('g', (1.,.78,.45), 90)
    for i in range((120, 200, 260)[k]):
        x, y = rnd.uniform(-160, 160), rnd.uniform(-20, 330)
        if h(x, y) < 3: bpy.ops.mesh.primitive_uv_sphere_add(radius=.28, segments=8, ring_count=4, location=(x, y, 5.6)); bpy.context.object.data.materials.append(gl)
    stw = (1.15, 2.6, 7.2)[k]; R = sg*(1.75, 1.75, 2.15)[k]; size = stw*2.9
    P = heap(h, (-R-4, R-4), (150-R, 150+R*.25), stw, size, rnd, 1+(k > 0), .45); surf(h, (-R*1.3, R*1.3), (150-R*1.2, 150+R*1.2), 160, mat('sita', (.05,.045,.045)), size*.10)
    # ふもとへ散った服
    P += [((x, y, .4+max(0, h(x, y))), (rnd.gauss(0, .3), rnd.gauss(0, .3), 1), size*rnd.uniform(.5, .9)) for x, y in ((rnd.gauss(-4, sg*1.1), rnd.uniform(150-sg*2.3, 150-sg)) for _ in range(500))]
    scatter(LIB, P, rnd)
    # 夕やけの空
    S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True; nt = S.world.node_tree; L = nt.links.new; bg = nt.nodes['Background']; tc = nt.nodes.new('ShaderNodeTexCoord'); se = nt.nodes.new('ShaderNodeSeparateXYZ'); L(tc.outputs['Generated'], se.inputs[0]); r = nt.nodes.new('ShaderNodeValToRGB'); L(se.outputs[2], r.inputs[0]); E = r.color_ramp.elements; E[0].position = 0.; E[0].color = (.95,.36,.13,1); E[1].position = .5; E[1].color = (.035,.075,.21,1)
    for p, c in ((.06,(.85,.36,.20,1)),(.15,(.42,.27,.33,1)),(.28,(.12,.15,.31,1))): e = E.new(p); e.color = c
    L(r.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .75
    sun((math.radians(76), 0, math.radians(-62)), 3.2, (1.,.50,.24)); 
    cz, ly, lz = ((26, 150, 14), (44, 150, 36), (150, 190, 104))[k]
    setup(W, H, spp, (12, (-20, -75, -520)[k], cz), (0, ly, lz), (24, 24, 25)[k], exp=.55); go(S, 'd%d' % which_n)
# ---- e：地球、f：銀河 ----
def scene_e(k):
    S, G, CH, LIB = load(False); [bpy.data.objects.remove(o) for o in G+CH]
    R = 10.; m = mat('chikyu', (1,1,1), .6); L = m.node_tree.links.new; b = m.node_tree.nodes['Principled BSDF']; im = N(m, 'ShaderNodeTexImage'); im.image = bpy.data.images.load(IMG+'/earth-blue-marble.jpg'); L(im.outputs[0], b.inputs['Base Color'])
    wa = N(m, 'ShaderNodeTexImage'); wa.image = bpy.data.images.load(IMG+'/earth-water.png'); wa.image.colorspace_settings.name = 'Non-Color'; r = N(m, 'ShaderNodeMapRange'); r.inputs[3].default_value = .85; r.inputs[4].default_value = .55; b.inputs['Specular IOR Level'].default_value = .12; L(wa.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs['Roughness'])
    ni = N(m, 'ShaderNodeTexImage'); ni.image = bpy.data.images.load(IMG+'/earth-night.jpg'); L(ni.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .5
    bpy.ops.mesh.primitive_uv_sphere_add(radius=R, segments=192, ring_count=96); E = bpy.context.object; E.data.materials.append(m); [setattr(p, 'use_smooth', True) for p in E.data.polygons]
    # 大気
    at = bpy.data.materials.new('taiki'); at.use_nodes = True; nt = at.node_tree; nt.nodes.clear(); o_ = nt.nodes.new('ShaderNodeOutputMaterial'); tr = nt.nodes.new('ShaderNodeBsdfTransparent'); em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = (.16,.42,1.,1); lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; pw = nt.nodes.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 5.; mx = nt.nodes.new('ShaderNodeMixShader'); nt.links.new(lw.outputs[1], pw.inputs[0]); nt.links.new(pw.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(em.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o_.inputs[0]); em.inputs[1].default_value = .55
    bpy.ops.mesh.primitive_uv_sphere_add(radius=R*1.018, segments=128, ring_count=64); bpy.context.object.data.materials.append(at); [setattr(p, 'use_smooth', True) for p in bpy.context.object.data.polygons]
    lon = math.radians(137.5); lat = math.radians(36); J = Vector((math.cos(lat)*math.cos(lon), math.cos(lat)*math.sin(lon), math.sin(lat)))   # 日本。UV球は u=0 が -180度 → 回転で合わせる
    E.rotation_euler = (0, 0, math.pi if E.data.uv_layers[0].data[0].uv.x < -1 else 0)
    ref = Vector((math.cos(lat*.62)*math.cos(lon+.10), math.cos(lat*.62)*math.sin(lon+.10), math.sin(lat*.62)))
    P = []; cap = (.10, .62, 9)[min(k, 2)]; n = (9000, 14000, 17000)[min(k, 2)]; ga = math.pi*(3-5**.5); size = (.36, .86, .80)[min(k, 2)]
    if k == 0: size = .30; n = 60000
    for i in range(n):
        z = 1-2*(i+.5)/n; r_ = math.sqrt(1-z*z); d = (Vector((r_*math.cos(ga*i), r_*math.sin(ga*i), z))+Vector([rnd.gauss(0, .9/math.sqrt(n)) for _ in range(3)])*1.6).normalized(); an = d.angle(J); w = cap*(1+.35*noise.fractal(d*3.2, 1., 2., 4))
        if an < w and d.dot(ref) > -.35:
            up = (.55 if k == 0 else .35)*math.exp(-(an/(cap*.45))**2) if k < 2 else .10*noise.fractal(d*4, 1., 2., 3)
            P.append((d*(R*1.004+up+rnd.uniform(0, .06)), d+Vector([rnd.gauss(0, .16) for _ in range(3)]), size*rnd.uniform(.8, 1.2)))
    if k >= 2:   # はみ出した服が、輪になる
        ax = (ref*.42+Vector((0,0,.8))+ref.cross(Vector((0,0,1)))*.32).normalized(); a1 = ax.orthogonal().normalized(); a2 = ax.cross(a1)
        for i in range(5200):
            t = rnd.uniform(0, 6.283); r_ = R*(1.45+.62*rnd.random()**.8); P.append((a1*math.cos(t)*r_+a2*math.sin(t)*r_+ax*rnd.gauss(0, .10), [rnd.gauss(0, 1) for _ in range(3)], rnd.uniform(.25, .55)))
    scatter(LIB, P, rnd); world(S, (0,0,0), 0.); stars(S, 420)
    cd = ref*(37 if k < 2 else 52); side = Vector((0,0,1)).cross(ref).normalized(); sn = (ref*.55+side*.85+Vector((0,0,.45))).normalized(); s = sun((0,0,0), 4.2, (1.,.96,.90), .005); s.rotation_euler = sn.to_track_quat('Z', 'Y').to_euler()
    setup(W, H, spp, cd, (0,0,0), 33, exp=.25); go(S, 'e%d' % which_n)
def stars(S, dist):
    m1 = emit('hosi', (.9,.94,1.), 4); V, F = [], []; r2 = random.Random(3)
    for i in range(2600):
        d = Vector([r2.gauss(0, 1) for _ in range(3)]).normalized(); s = dist*.0007*(1+3*r2.random()**9); t = d.orthogonal().normalized(); u = d.cross(t); c = d*dist; j = len(V); V += [tuple(c-t*s), tuple(c+u*s), tuple(c+t*s), tuple(c-u*s)]; F.append((j, j+1, j+2, j+3))
    me = bpy.data.meshes.new('st'); me.from_pydata(V, [], F); me.materials.append(m1); S.collection.objects.link(bpy.data.objects.new('st', me))
def scene_f(k):
    S, G, CH, LIB = load(False); [bpy.data.objects.remove(o) for o in G+CH]; P = []
    for i in range((15000, 24000)[k]):     # 服の銀河。腕は4本
        arm = rnd.randrange(4); r_ = 1.2+11*rnd.random()**.72; t = arm*1.5708+2.35*math.log(r_+.6)+rnd.gauss(0, .20+.10*rnd.random()); 
        if rnd.random() < .24: r_ = abs(rnd.gauss(0, 1.5)); t = rnd.uniform(0, 6.283)
        z = rnd.gauss(0, .13+.85*math.exp(-r_*r_/2.6)); P.append(((r_*math.cos(t), r_*math.sin(t), z), [rnd.gauss(0, 1) for _ in range(3)], rnd.uniform(.16, .40)*(1.25 if k else 1)))
    scatter(LIB, P, rnd); world(S, (.02,.03,.08), .35); stars(S, 300)
    for p, e, c, r in (((0,0,0), 5200, (1.,.72,.42), .9), ((5,3,4), 2400, (.55,.68,1.), 2.), ((-6,-4,3.5), 2600, (.9,.55,.75), 2.), ((3,-7,5), 2200, (1.,.8,.6), 2.)):
        l = bpy.data.lights.new('p', 'POINT'); l.energy = e; l.color = c; l.shadow_soft_size = r; o = bpy.data.objects.new('p', l); S.collection.objects.link(o); o.location = p
    setup(W, H, spp, (3, -19, 14.5), (0, -.3, 0), 27, exp=.3); go(S, 'f%d' % which_n)
# ---- t：投げる服（背景なし） ----
def scene_t(k):
    S, G, CH, LIB = load(True); [bpy.data.objects.remove(o) for o in G+CH]; S.render.film_transparent = True
    for i, l in enumerate([LIB[j] for j in (0, 1, 3, 4, 6, 9, 11, 14)]):
        l.hide_render = False; l.location = (0, 0, 0)
        if i == 0: world(S, (.5,.52,.6), .5); area((1.6, -1.5, 1.6), (0,0,0), .9, 42, (1.,.76,.52)); setup(256, 256, spp, (0, -2.2, .9), (0,0,0), 52, exp=.35)
        S.render.filepath = f'{out}/t{i}.png'; bpy.ops.render.render(write_still=True); l.hide_render = True
    print('RR t')
for w_ in which.split(','):
    which_n = int(w_[1]); globals()['scene_'+w_[0]](which_n)
