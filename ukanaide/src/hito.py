"""人の形を作る部品。MakeHuman の CC0 の体・服・髪のデータ（ffunch/vrm-avatar-maker の web/assets、全部 CC0）を読み、
年や体格を決め、いすに座った姿勢と表情をつけて、Blender のメッシュにする。データだけを読む（あちらのプログラムは動かさない）。
長さはデータのまま 10cm=1、x=本人の左 y=上 z=前。Blender へ渡すときに (x,-z,y)/10 へ直す"""
import json, gzip, os, colorsys
import numpy as np
from PIL import Image
A = os.environ.get('MH', '/tmp/w/x/vrm-avatar-maker/web/assets/'); TX = '/tmp/w/tx/'
TY = {'f': '<f4', 'I': '<u4', 'h': '<i2', 'H': '<u2'}
def rd(path, layout):
    b = gzip.open(A+path+'.bin.gz').read(); R = {}
    for k, l in layout.items():
        o, n, t = l[:3]; f = l[3] if len(l) > 3 else None
        if f:
            u = np.frombuffer(b, np.uint8, n*2, o); v = (u[:n].astype(np.uint16) | u[n:].astype(np.uint16) << 8).astype(TY[t])if t == 'H' else (u[:n].astype(np.uint16) | u[n:].astype(np.uint16) << 8).view('<i2')
            if f == 'xyz': v = v.reshape(3, -1).T
            R[k] = v
        else: R[k] = np.frombuffer(b, TY[t], n, o)
    return R
js = lambda p: json.load(open(A+p))
BI, MI, RI, FI, MO, IX = js('base.json'), js('macros.json'), js('rig.json'), js('faces.json'), js('modifiers.json'), js('index.json')
B = rd('base', BI['layout']); N = BI['vertexCount']; REST = B['positions'].reshape(-1, 3)
MB = rd('macros', MI['layout']); MB.update(rd(MI['more']['file'].replace('.bin', ''), MI['more']['layout']))
FB, OB, SK = rd('faces', FI['layout']), rd('modifiers', MO['layout']), rd('skin', RI['layout'])
JO, WE = SK['joints'].reshape(-1, 4).astype(int), SK['weights'].reshape(-1, 4).astype(float)
if WE.max() > 2: WE = WE/WE.sum(1, keepdims=True)
def sp(D, name): return np.cumsum(D[name+':g'].astype(int))-1, D[name+':d'].reshape(-1, 3)
def macro(body):
    def comp(k):
        o = []
        for p in MI['macro']['macrotargets'][k]['parts']:
            if p['lowest'] < body[k] < p['highest']:
                t = (body[k]-p['lowest'])/(p['highest']-p['lowest'])
                if p.get('low'): o.append((p['low'], 1-t))
                if p.get('high'): o.append((p['high'], t))
        return o
    g, a, m, w = (comp(k) for k in ('gender', 'age', 'muscle', 'weight')); S = []
    for r, rw in body['race'].items(): S += [(f'{r}-{gn}-{an}', rw*gw*aw) for an, aw in a for gn, gw in g]
    S += [(f'universal-{gn}-{an}-{mn}-{wn}', gw*aw*mw*ww) for gn, gw in g for an, aw in a for mn, mw in m for wn, ww in w]
    return [(n, w) for n, w in S if w > .01 and n+':g' in MB]
def morph(body, face):
    V = REST.astype(float).copy()
    for n, w in macro(body): i, d = sp(MB, n); np.add.at(V, i, d*w*MI['quant'])
    for m in MO['modifiers']:
        v = face.get(m['id'], 0)
        for t in (m['decr'] if v < 0 else m['incr']) or []:
            if abs(v) > .001: i, d = sp(OB, t); np.add.at(V, i, d*abs(v)*MI['quant'])
    return V
def shapes(ex):
    D = np.zeros((N, 3))
    for n, w in ex.items(): i, d = sp(FB, n); np.add.at(D, i, d*w*FI['quant'])
    return D
def rot(ax, deg):
    x, y, z = np.asarray(ax, float)/np.linalg.norm(ax); t = np.radians(deg); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
def turn(a, b):
    a, b = a/np.linalg.norm(a), b/np.linalg.norm(b); c = np.cross(a, b); s = np.linalg.norm(c); return np.eye(3) if s < 1e-6 else rot(c, np.degrees(np.arctan2(s, a@b)))
BN = [b['name'] for b in RI['bones']]; BX = {n: i for i, n in enumerate(BN)}
pt = lambda V, e: V[RI['cubes'][e['cube']] if 'cube' in e else e['mean']].mean(0)
class Hone:
    """骨。turn した順に、親から子へ効く"""
    def __init__(s, V): s.H = np.array([pt(V, b['head']) for b in RI['bones']]); s.T = np.array([pt(V, b['tail']) for b in RI['bones']]); s.M = [(np.eye(3), np.zeros(3)) for _ in BN]
    def head(s, n): R, t = s.M[BX[n]]; return R@s.H[BX[n]]+t
    def tail(s, n): R, t = s.M[BX[n]]; return R@s.T[BX[n]]+t
    def spin(s, n, R):
        """その場の関節を中心に、世界の向きで R だけ回す"""
        i = BX[n]; c = s.head(n); mv = {i}
        for j in range(len(BN)):   # 親が子より先とはかぎらないので、さかのぼって調べる
            k = j
            while k >= 0 and k != i: k = RI['bones'][k]['parent']
            if k == i: mv.add(j)
        for j in mv: Q, t = s.M[j]; s.M[j] = (R@Q, R@t+c-R@c)
    def aim(s, n, d): s.spin(n, turn(s.tail(n)-s.head(n), np.asarray(d, float)))
    def reach(s, k, W, pole):
        """手首を W へ。pole はひじを逃がす向き"""
        S0, E, H = s.head('upperarm_'+k), s.head('lowerarm_'+k), s.head('hand_'+k); a, b = np.linalg.norm(E-S0), np.linalg.norm(H-E); d = W-S0; L = min(np.linalg.norm(d), (a+b)*.995); u = d/np.linalg.norm(d)
        c = (a*a+L*L-b*b)/(2*a*L); p = np.asarray(pole, float); p = p-(p@u)*u; p /= np.linalg.norm(p); el = S0+u*a*c+p*a*np.sqrt(max(0, 1-c*c))
        s.aim('upperarm_'+k, el-S0); s.spin('lowerarm_'+k, turn(s.head('hand_'+k)-s.head('lowerarm_'+k), S0+u*L-el))
    def skin(s, V, jo, we):
        o = np.zeros_like(V)
        for k in range(4):
            R = np.array([s.M[j][0] for j in range(len(BN))])[jo[:, k]]; t = np.array([s.M[j][1] for j in range(len(BN))])[jo[:, k]]; o += we[:, k:k+1]*(np.einsum('nij,nj->ni', R, V)+t)
        return o
IC = {}
def item(n):
    if n in IC: return IC[n]
    I = js(f'items/{n}.json'); D = rd('items/'+n, I['layout']); r, w = D['refs'].reshape(-1, 3).astype(int), D['weights'].reshape(-1, 3).astype(float)
    W = np.zeros((len(r), len(BN)))
    for a in range(3):
        for k in range(4): np.add.at(W, (np.arange(len(r)), JO[r[:, a], k]), WE[r[:, a], k]*w[:, a])
    W = np.maximum(W, 0); jo = np.argsort(-W, 1)[:, :4]; we = np.take_along_axis(W, jo, 1); we /= np.maximum(we.sum(1, keepdims=True), 1e-9)
    IC[n] = dict(I=I, r=r, w=w, o=D['offsets'].reshape(-1, 3), src=D['source'].astype(int), uv=D['uv'].reshape(-1, 2), f=D['indices'].reshape(-1, 3).astype(int), hide=D['delete'].astype(int), jo=jo, we=we); return IC[n]
def fit(it, V):
    s = [abs(V[it['I']['scale'][a][0], k]-V[it['I']['scale'][a][1], k])/it['I']['scale'][a][2] if it['I']['scale'].get(a) else 1 for k, a in enumerate('xyz')]
    return np.einsum('na,nak->nk', it['w'], V[it['r']])+it['o']*s
# ---- 絵（色を変える）
def tint(src, out, f):
    p = TX+out
    if not os.path.exists(p): a = Image.open(A+'textures/'+src); al = a.getchannel('A') if a.mode == 'RGBA' else None; x = np.clip(f(np.asarray(a.convert('RGB')).astype(float)/255), 0, 1); im = Image.fromarray((x*255).astype(np.uint8)); im.putalpha(al) if al else None; im.save(p)
    return p
hx = lambda c: np.array([int(c[i:i+2], 16)/255 for i in (1, 3, 5)])
def hair(src, c):
    a = np.asarray(Image.open(A+'textures/'+src).convert('RGBA')).astype(float)/255; m = (a[..., :3]@[.3, .6, .1])[a[..., 3] > min(.5, a[..., 3].max()*.5)].mean()
    return tint(src, f'h_{c[1:]}_{src[:-5]}.png', lambda x: np.clip((x@[.3, .6, .1])/m, .35, 2.2)[..., None]*hx(c))
def suit(c): return tint('male_elegantsuit01.jpg', f's_{c[1:]}.png', lambda x: (lambda l, k: x*(1-k)+k*(l/.165)[..., None]*hx(c))(x@[.3, .6, .1], (np.clip((.30-x.max(-1))/.06, 0, 1)*np.clip((.05-(x.max(-1)-x.min(-1)))/.02, 0, 1))[..., None]))
def knit(c): return tint('toigo_fisherman_sweater.jpg', f'k_{c[1:]}.png', lambda x: (x.max(-1)/.66)[..., None]*hx(c))
def pants(c): return tint('toigo_wool_pants.jpg', f'p_{c[1:]}.png', lambda x: (x.mean(-1)/.25)[..., None]*hx(c))
def skin(b, tone):
    y = 25+(b['age']-.5)/.5*65; k = 'young' if y < 38 else 'middleage' if y < 60 else 'old'; g = 'male' if b['gender'] >= .5 else 'female'; d = np.asarray(Image.open(A+f'textures/skin_{k}_african_{g}.jpg').convert('RGB').resize((2048, 2048))).astype(float)/255
    return tint(f'skin_{k}_asian_{g}.jpg', f'skin_{k}_{g}_{tone}.png', (lambda x: x*(1-tone)+d*tone) if k != 'old' else (lambda x: (lambda q: q.mean(-1, keepdims=True)*[1.06, 1., .95]*.3+q*.7)(np.clip(x, 0, 1)**.72*[1, 1.02, 1.06])))
