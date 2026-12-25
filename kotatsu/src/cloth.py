"""こたつ布団を天板にかけて、たれた形を計算する。 python cloth.py 出力.npz"""
import bpy, sys, math, random, numpy as np
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.gravity = (0, 0, -9.81)
u = .01  # cm→m
def box(c, s, bev=0.):
    bpy.ops.mesh.primitive_cube_add(size=1, location=[a*u for a in c]); o = bpy.context.object; o.scale = [a*u for a in s]; bpy.ops.object.transform_apply(location=False, scale=True)
    if bev: d = o.modifiers.new('b', 'BEVEL'); d.width = bev*u; d.segments = 4; bpy.ops.object.modifier_apply(modifier='b')
    m = o.modifiers.new('c', 'COLLISION'); o.collision.thickness_outer = .012; o.collision.cloth_friction = 14; return o
box((0, 0, -5), (400, 400, 10)); box((0, -76, 34.5), (76, 76, 3), 1)
nx, ny = 96, 82; x0, x1 = -64, 64
# はじめから、天板のふちで折れて床へ流れる形に置く。わずかに余らせて、自然なたるみを出す
path = [(-86, 37.8), (-37.5, 37.8), (-35.5, 36.5), (-27, 8), (-22, 3.2), (3, 2.6)]
seg = [math.dist(a, b) for a, b in zip(path, path[1:])]; L = sum(seg); random.seed(5)
def at(d):
    for (a, b, q) in zip(path, path[1:], seg):
        if d <= q+1e-6: return a[0]+(b[0]-a[0])*d/q, a[1]+(b[1]-a[1])*d/q
        d -= q
    return path[-1]
v = []
for j in range(ny):
    y, z = at(L*j/(ny-1)); k = max(0, min(1, (L*j/(ny-1)-48)/22))
    for i in range(nx):
        x = x0+(x1-x0)*i/(nx-1); w = k*(1.1*math.sin(x*.17+1.1)+.8*math.sin(x*.29+y*.05)+.5*math.sin(x*.07+y*.12+2))
        v.append((x*u, (y+w*1.1)*u, (z+.9*abs(w)+.1*random.random())*u))
f = [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)]
me = bpy.data.meshes.new('f'); me.from_pydata(v, [], f); o = bpy.data.objects.new('f', me); S.collection.objects.link(o)
g = o.vertex_groups.new(name='pin'); g.add([j*nx+i for j in range(8) for i in range(nx)], 1, 'ADD')
m = o.modifiers.new('cl', 'CLOTH'); s = m.settings; s.quality = 6; s.mass = .45; s.tension_stiffness = s.compression_stiffness = 14; s.shear_stiffness = 6; s.bending_stiffness = 1.6; s.bending_damping = 2; s.air_damping = 2; s.shrink_min = -.045; s.vertex_group_mass = 'pin'
m.collision_settings.distance_min = .010; m.collision_settings.use_self_collision = False; m.collision_settings.collision_quality = 3
N = 45; m.point_cache.frame_end = N; S.frame_end = N
for fr in range(1, N+1): S.frame_set(fr)
e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); a = np.empty(len(v)*3, np.float32); e.data.vertices.foreach_get('co', a); a = a.reshape(ny, nx, 3)/u
print('hem y', a[-1, ::10, 1].round(1), 'z', a[-1, ::10, 2].round(1), 'mid', a[::8, nx//2].round(1)); np.savez(sys.argv[1], p=a)
