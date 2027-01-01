"""ファスナーの金物（スライダー、引き手、務歯）を作る。 python parts.py 出力.json
長さは cm。x=右、y=上（ファスナーの進む向き）、z=手前。原点はスライダーのまん中"""
import bpy, bmesh, sys, json, base64, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; rng = np.random.default_rng(1)
def obj(bm, name='o'):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); S.collection.objects.link(o); return o
def prism(pts, z0, z1):   # 輪郭を z 方向に押し出す
    bm = bmesh.new(); a = [bm.verts.new((x, y, z0)) for x, y in pts]; b = [bm.verts.new((x, y, z1)) for x, y in pts]; n = len(pts)
    bm.faces.new(a[::-1]); bm.faces.new(b)
    for i in range(n): bm.faces.new((a[i], a[(i+1) % n], b[(i+1) % n], b[i]))
    return obj(bm)
def prismx(pts, x0, x1):  # 輪郭(y,z)を x 方向に
    bm = bmesh.new(); a = [bm.verts.new((x0, y, z)) for y, z in pts]; b = [bm.verts.new((x1, y, z)) for y, z in pts]; n = len(pts)
    bm.faces.new(a[::-1]); bm.faces.new(b)
    for i in range(n): bm.faces.new((a[i], a[(i+1) % n], b[(i+1) % n], b[i]))
    return obj(bm)
def ap(o):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me; return o
def join(L):
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in L: o.select_set(True)
    bpy.context.view_layer.objects.active = L[0]; bpy.ops.object.join(); return L[0]
def cut(o, c):
    m = o.modifiers.new('b', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = c; m.solver = 'EXACT'; ap(o); bpy.data.objects.remove(c); return o
def cast(o, vox, it, ratio):   # 鋳物のように角を丸める
    m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = vox; ap(o)
    m = o.modifiers.new('s', 'CORRECTIVE_SMOOTH'); m.iterations = 1; o.modifiers.clear()
    m = o.modifiers.new('s', 'SMOOTH'); m.iterations = it; m.factor = .5; ap(o)
    hi = o.data.copy(); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = ratio; ap(o); return o, hi
def rr(w, h, r, cx=0, cy=0, n=8):
    P = []
    for sx, sy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        for i in range(n+1): a = math.radians(a0+90*i/n); P.append((cx+sx*(w/2-r)+r*math.cos(a), cy+sy*(h/2-r)+r*math.sin(a)))
    return P
def export(o, hi=None, extra=None, rays=96, far=1.2):
    me = o.data; me.calc_loop_triangles(); P = np.array([v.co for v in me.vertices]); F = np.array([t.vertices for t in me.loop_triangles])
    src = hi or me; hv = [v.co.copy() for v in src.vertices]; hf = [tuple(p.vertices) for p in src.polygons]; T = BVHTree.FromPolygons(hv, hf); hn = [v.normal.copy() for v in src.vertices]
    from mathutils.kdtree import KDTree
    kd = KDTree(len(hv)); [kd.insert(c, i) for i, c in enumerate(hv)]; kd.balance()
    N = np.array([hn[kd.find(Vector(p))[1]] for p in P]); 
    W = [T]+([extra] if extra else []); ao = []
    for p, n in zip(P, N):
        n = Vector(n); q = Vector(p)+n*.012; t = n.orthogonal().normalized(); b = n.cross(t); h = 0
        for k in range(rays):
            u = (k+.5)/rays; ph = k*2.399963; r = math.sqrt(u); d = t*(r*math.cos(ph))+b*(r*math.sin(ph))+n*math.sqrt(1-u)
            h += any(w.ray_cast(q, d, far)[0] is not None for w in W)
        ao.append(1-h/rays)
    print(o.name, len(P), len(F), 'ao', min(ao), max(ao)); return P, N, np.array(ao), F
# ---- スライダー
def outline(k=1., g=0.):  # 上が広い盾の形
    R = [(.40, -.88), (.50, -.80), (.53, -.60), (.55, -.30), (.62, .05), (.74, .38), (.80, .62), (.78, .80), (.66, .92), (.40, .97), (.12, .93)]
    R = R+[(-x, y) for x, y in R[::-1]]
    for _ in range(2): R = [q for (a, b) in zip(R, R[1:]+R[:1]) for q in ((a[0]*.75+b[0]*.25, a[1]*.75+b[1]*.25), (a[0]*.25+b[0]*.75, a[1]*.25+b[1]*.75))]
    return R
top = prism(outline(), .20, .36); bot = prism(outline(), -.36, -.20)
parts = [top, bot]
for s in (1, -1):   # 横のふち。まん中にテープの通るすき間
    e = [(.40, -.86), (.52, -.80), (.54, -.60), (.56, -.30), (.63, .05), (.75, .38), (.81, .62), (.72, .66), (.64, .42), (.52, .08), (.45, -.28), (.43, -.60)]
    e = [(x*s, y) for x, y in e]; e = e if s > 0 else e[::-1]; parts += [prism(e, .075, .22), prism(e, -.22, -.075)]
parts.append(prism([(0, .30), (.10, .50), (.17, .80), (.12, .94), (-.12, .94), (-.17, .80), (-.10, .50)], -.25, .25))   # まん中の柱
br = [(.74, .30), (.74, .52), (.62, .70), (.40, .78), (-.20, .78), (-.44, .70), (-.58, .52), (-.58, .30), (-.36, .30), (-.36, .46), (-.24, .56), (.36, .56), (.50, .46), (.50, .30)]
parts.append(prismx(br[::-1], -.17, .17))
sl = join(parts); sl.name = 'slider'; sl, hi = cast(sl, .016, 5, .11); A = export(sl, hi)
# ---- 引き手。つけ根(ちょうつがい)が原点、-y へのびる
def tab():
    L = 3.55
    o = prism([(.30, .20), (.36, .10), (.37, -.55), (.47, -1.0), (.56, -1.35), (.60, -1.7), (.60, -L+.35), (.52, -L+.12), (.36, -L), (-.36, -L), (-.52, -L+.12), (-.60, -L+.35), (-.60, -1.7), (-.56, -1.35), (-.47, -1.0), (-.37, -.55), (-.36, .10), (-.30, .20)][::-1], -.085, .085)
    cut(o, prism(rr(.42, .56, .10, 0, -.20)[::1], -.3, .3))
    for z in (1, -1):
        c = prism(rr(.86, 1.62, .13, 0, -2.40), .045 if z > 0 else -.3, .3 if z > 0 else -.045); cut(o, c)
    P = [o]
    for i in range(6): # すべり止め
        y = -1.86-i*.215; P.append(prism(rr(.66, .10, .049, 0, y), -.082, .082))
    o = join(P); o.name = 'tab'; return o
tb, hi = cast(tab(), .015, 4, .11); B = export(tb, hi)
# ---- 務歯。右側のテープ用（頭が -x へ出る）
def tooth():
    pr = [(-.13, -.050), (-.13, .050), (-.09, .068), (.02, .072), (.05, .060), (.09, .062), (.12, .082), (.30, .082), (.34, .060), (.34, -.060), (.30, -.082), (.12, -.082), (.09, -.062), (.05, -.060), (.02, -.072), (-.09, -.068)]
    o = prism(pr[::-1], -.155, .155); m = o.modifiers.new('b', 'BEVEL'); m.width = .022; m.segments = 2; m.limit_method = 'ANGLE'; m.angle_limit = .6; ap(o); o.name = 'tooth'; return o
t = tooth()
for p in t.data.polygons: p.use_smooth = True
PT = .32; bm = bmesh.new()   # 隣の歯とテープが作る影
for k in (-2, -1, 1, 2):
    q = bmesh.new(); q.from_mesh(t.data); bmesh.ops.translate(q, verts=q.verts, vec=(0, k*PT, 0)); m_ = bpy.data.meshes.new('x'); q.to_mesh(m_); bm.from_mesh(m_); q.free()
v = [bm.verts.new(c) for c in ((.16, -2, 0), (2, -2, 0), (2, 2, 0), (.16, 2, 0))]; bm.faces.new(v)
ex = BVHTree.FromBMesh(bm); C = export(t, None, ex, 96, 1.)
blob = bytearray(); meta = {}
def add(k, a, ty):
    while len(blob) % 4: blob.append(0)
    a = np.ascontiguousarray(a.astype(ty)); meta[k] = [len(blob), int(a.size)]; blob.extend(a.tobytes())
for n, (P, N, ao, F) in dict(s=A, t=B, k=C).items():
    add(n+'p', np.concatenate([P*8000, ao[:, None]*8000], 1).round(), '<i2'); add(n+'n', np.concatenate([N*127, 0*ao[:, None]], 1).round(), 'i1'); add(n+'i', F, '<u2')
meta['bin'] = base64.b64encode(bytes(blob)).decode(); open(sys.argv[1], 'w').write(json.dumps(meta, separators=(',', ':'))); print(len(blob)//1024, 'KB')
# 確認用の絵
if len(sys.argv) > 2:
    tb.location = (0, .1, .67); tb.rotation_euler = (.12, 0, 0); 
    for i in range(-14, 1):
        for s in (1, -1):
            o = t.copy(); S.collection.objects.link(o); o.scale = (s, 1, 1); o.location = (0, i*PT*1+(0 if s > 0 else PT/2)-.8, 0)
    t.location = (3, 0, 0)
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Metallic'].default_value = 1; b.inputs['Roughness'].default_value = .28; b.inputs['Base Color'].default_value = (.7, .68, .64, 1)
    for o in S.objects:
        if o.type == 'MESH':
            o.data.materials.clear(); o.data.materials.append(m)
            for p in o.data.polygons: p.use_smooth = True
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.12, .13, .15, 1)
    for loc, e, sz in (((-6, 5, 9), 500, 4), ((7, -2, 6), 90, 2)):
        l = bpy.data.lights.new('l', 'AREA'); l.energy = e; l.size = sz; lo = bpy.data.objects.new('l', l); S.collection.objects.link(lo); lo.location = loc; lo.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    c = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', c); S.collection.objects.link(co); S.camera = co; co.location = (0, 6, 24); co.rotation_euler = (Vector((0, -1.3, 0))-co.location).to_track_quat('-Z', 'Y').to_euler(); c.lens = 110
    S.render.engine = 'CYCLES'; S.cycles.samples = 24; S.render.resolution_x = 500; S.render.resolution_y = 760; S.render.filepath = sys.argv[2]; bpy.ops.render.render(write_still=True)
