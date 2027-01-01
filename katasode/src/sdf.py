"""右腕をのぞいた体までの距離の地図。 python sdf.py → build/sdf.json"""
import bpy, numpy as np, json; from mathutils import Vector; from mathutils.bvhtree import BVHTree
s = np.load('build/sweater.npz'); r = np.load('build/rest.npz'); W = s['W']; t = s['T'][(W[s['T']][:, :, :3].sum(2).mean(1) < .5)]
P = np.concatenate([s['P'], r['pP'], r['hP']]); T = np.concatenate([t, r['pT']+len(s['P']), r['hT']+len(s['P'])+len(r['pP'])]); bv = BVHTree.FromPolygons(P.tolist(), T.tolist()); tor = BVHTree.FromPolygons(P.tolist(), T.tolist())
o = (-30, -112, -30); n = (31, 68, 31); D = np.zeros(n)
def inside(p):
    c = 0
    for d in ((0, 0, 1), (0, 0, -1), (-1, .02, .01)):
        k = 0; q = Vector(p); d = Vector(d).normalized()
        while k < 12:
            h = bv.ray_cast(q, d)
            if h[0] is None: break
            k += 1; q = h[0]+d*.01
        c += k % 2
    return c >= 2
for i in range(n[0]):
    for j in range(n[1]):
        for k in range(n[2]):
            p = (o[0]+2*i, o[1]+2*j, o[2]+2*k); h = bv.find_nearest(Vector(p)); d = h[3]; D[i, j, k] = -d if d < 14 and inside(p) else d
json.dump({'o': o, 'n': n, 'd': np.round(D, 1).ravel().tolist()}, open('build/sdf.json', 'w')); print((D < 0).sum())
