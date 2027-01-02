"""会議に出る人たち。だれが、どんな姿勢で、どんな顔をするか"""
from hito import *
A_ = lambda a: dict(african=.02, asian=a, caucasian=.98-a)
JP = dict(noseSize=-.25, noseDepth=-.3)
orig = lambda n: A+'textures/'+js(f'items/{n}.json')['texture']
P = {
 'tanaka': dict(x=-.74, body=dict(gender=1, age=.6, muscle=.45, weight=.45, race=A_(.9)), face=dict(JP, headLength=.2, chinWidth=-.2), tone=.06, hair=('short02', '#17130f'), brow='eyebrow001', gl='spamrakuen_tbm_glasses_frames_01', wear=[('male_elegantsuit01', suit('#2b3350'))], shoes='shoes03', pose='memo'),
 'suzuki': dict(x=-.25, body=dict(gender=0, age=.55, muscle=.45, weight=.45, race=A_(.86)), face=dict(JP, eyeSize=.3), tone=.03, hair=('toigo_blunt_bob_with_bangs', '#1d1511'), brow='eyebrow006', gl=None, wear=[('toigo_wool_pants', pants('#3a3a40')), ('toigo_fisherman_sweater', knit('#b9ad98'))], shoes='shoes03', pose='lap'),
 'sato': dict(x=.25, body=dict(gender=1, age=.74, muscle=.4, weight=.78, race=A_(.85)), face=dict(JP, headWidth=.4, chinWidth=.4, noseWidth=.3), tone=.05, hair=('short04', '#2b2622'), brow='eyebrow004', gl=None, wear=[('male_elegantsuit01', suit('#4a4a4c'))], shoes='shoes01', pose='knee'),
 'yamamoto': dict(x=.74, body=dict(gender=0, age=.73, muscle=.45, weight=.62, race=A_(.86)), face=dict(JP, cheekbones=.3), tone=.06, hair=('toigo_curled_under_bob', '#33251d'), brow='eyebrow001', gl='spamrakuen_sagerfrogs_glasses_02', wear=[('toigo_wool_pants', pants('#26282e')), ('toigo_fisherman_sweater', knit('#4c6672'))], shoes='shoes03', pose='paper'),
 'inoue': dict(x=-.25, body=dict(gender=1, age=.93, muscle=.35, weight=.4, race=A_(.86)), face=dict(JP, headLength=.3, earSize=.5), tone=.04, hair=('short04', '#b4b1ab'), brow='eyebrow004', gl=None, wear=[('male_elegantsuit01', suit('#55554a'))], shoes='shoes01', pose='lap'),
 'nakamura': dict(x=.0, body=dict(gender=0, age=.62, muscle=.5, weight=.5, race=A_(.88)), face=dict(JP, headLength=.2), tone=.04, hair=('long01', '#1c1512'), brow='eyebrow006', gl=None, wear=[('male_elegantsuit01', suit('#8a7c6a'))], shoes='shoes03', pose='memo'),
 'takahashi': dict(x=-.74, body=dict(gender=0, age=.8, muscle=.45, weight=.72, race=A_(.86)), face=dict(JP, headWidth=.3, cheekbones=.2), tone=.05, hair=('toigo_blunt_bob', '#3a2c25'), brow='eyebrow001', gl='spamrakuen_sagerfrogs_glasses_01', wear=[('toigo_wool_pants', pants('#33302e')), ('toigo_fisherman_sweater', knit('#8c4a4a'))], shoes='shoes03', pose='lap'),
 'ito': dict(x=-.5, body=dict(gender=1, age=.66, muscle=.75, weight=.6, race=A_(.86)), face=dict(JP, chinWidth=.5, headWidth=.1), tone=.14, hair=('short01', '#14100e'), brow='eyebrow004', gl=None, wear=[('male_elegantsuit01', suit('#23252b'))], shoes='shoes01', pose='kn'),
 'kobayashi': dict(x=-.25, body=dict(gender=1, age=.5, muscle=.35, weight=.35, race=A_(.9)), face=dict(JP, eyeSize=.3, chinWidth=-.3), tone=.03, hair=('short03', '#2b1d15'), brow='eyebrow001', gl=None, wear=[('male_elegantsuit01', suit('#6c7078'))], shoes='shoes03', pose='paper'),
 'watanabe': dict(x=.25, body=dict(gender=0, age=.5, muscle=.45, weight=.42, race=A_(.9)), face=dict(JP, eyeSize=.4), tone=.02, hair=('toigo_inverted_bob_with_bangs', '#3b2619'), brow='eyebrow006', gl=None, wear=[('toigo_wool_pants', pants('#4a4038')), ('toigo_fisherman_sweater', knit('#c9a14a'))], shoes='shoes03', pose='memo'),
 'yoshida': dict(x=.5, body=dict(gender=1, age=.7, muscle=.45, weight=.95, race=A_(.86)), face=dict(JP, headWidth=.6, chinWidth=.5, noseWidth=.4), tone=.08, hair=('short02', '#1a1614'), brow='eyebrow001', gl='spamrakuen_sagerfrogs_glasses_03', wear=[('male_worksuit01', orig('male_worksuit01'))], shoes='shoes01', pose='kn'),
 'kato': dict(x=.74, body=dict(gender=0, age=.88, muscle=.4, weight=.5, race=A_(.86)), face=dict(JP, headLength=.1), tone=.05, hair=('toigo_curled_under_bob', '#8e8a86'), brow='eyebrow001', gl=None, wear=[('toigo_wool_pants', pants('#2c2a33')), ('toigo_fisherman_sweater', knit('#6d5f86'))], shoes='shoes03', pose='paper'),
 # まれに、上の上の階から沈んでくる人
 'ue': dict(x=-.25, body=dict(gender=1, age=.77, muscle=.4, weight=.55, race=A_(.86)), face=dict(JP, headLength=.35, chinWidth=-.1, earSize=.4), tone=.07, hair=('short03', '#4a4541'), brow='eyebrow004', gl='spamrakuen_tbm_glasses_frames_01', wear=[('male_elegantsuit01', suit('#9a9688'))], shoes='shoes01', pose='lap'),
 'bucho': dict(x=0, body=dict(gender=1, age=.83, muscle=.45, weight=.85, race=A_(.86)), face=dict(JP, headWidth=.3, earSize=.3, noseWidth=.4), tone=.05, hair=('short01', '#7d7873'), brow='eyebrow004', gl='spamrakuen_sagerfrogs_glasses_04', wear=[('male_elegantsuit01', suit('#4c3a2c'))], shoes='shoes01', pose='boss'),
}
LR = lambda n, w: {n+'Left': w, n+'Right': w}
# 顔。n ふつう  i うっすら嫌  a b しゃべる口  u 天井を見る  k まばたき  z ごつん
KAO = {
 'n': ({**LR('mouthPress', .35), **LR('browDown', .1)}, 0),
 'i': ({**LR('mouthPress', .5), **LR('mouthFrown', .55), 'browInnerUp': .75, **LR('eyeSquint', .3)}, 0),
 'a': ({'aa_02': .75, 'browInnerUp': .3}, 0),
 'b': ({'ow_08': .7, 'browInnerUp': .3}, 0),
 'u': ({**LR('mouthFrown', .7), 'browInnerUp': 1, **LR('browOuterUp', .7), **LR('eyeWide', .5), **LR('mouthPress', .3)}, 24),
 'k': ({**LR('eyeBlink', 1), **LR('mouthPress', .35)}, 0),
 'z': ({**LR('eyeBlink', .9), **LR('cheekSquint', .8), **LR('eyeSquint', .6), **LR('browDown', .8), 'ey_eh_uh_04': .5}, 0),
}
X, Y, Z = np.eye(3)
def curl(h, k, deg, th=12):
    """指を手のひら側へ曲げる"""
    a, b, m = h.head('index_01_'+k), h.head('pinky_01_'+k), h.head('middle_01_'+k); w = h.head('hand_'+k); ax = a-b
    sg = 1 if k == 'l' else -1   # 手のひら側へ曲がる向き
    for f in ('index', 'middle', 'ring', 'pinky'):
        for j, q in zip('123', (.8, 1, .7)): h.spin(f'{f}_0{j}_{k}', rot(h.head('index_01_'+k)-h.head('pinky_01_'+k), sg*deg*q))
def roll(h, k, deg): h.spin('hand_'+k, rot(h.head('middle_01_'+k)-h.head('hand_'+k), deg))
def sit(h, kind):
    th, ca = {'boss': (84, 66)}.get(kind, (80, 58)); sp_ = {'knee': 11, 'kn': 4, 'boss': 7, 'lap': 1, 'paper': 2}.get(kind, 5)
    for k, s in (('l', 1), ('r', -1)):
        h.spin('thigh_'+k, rot(Y, s*sp_)@rot(X, -th)); h.spin('calf_'+k, rot(X, ca+(4 if s > 0 else -5))); h.spin('foot_'+k, rot(X, 24+s*4))
    if kind == 'boss':  # 足を組む
        h.spin('thigh_r', rot(Y, 15)@rot(X, -13)); h.spin('calf_r', rot(Z, 12)@rot(X, 8))
    h.spin('spine_01', rot(X, 4)); h.spin('neck_01', rot(X, -2))
    kn = lambda k: h.head('calf_'+k); hp = lambda k: h.head('thigh_'+k)
    lap = lambda k, t, up, out=0: hp(k)+(kn(k)-hp(k))*t+Y*up+X*out
    dn = np.array([0, -.35, 1.])
    if kind in ('knee', 'kn'):
        for k, s in (('l', 1), ('r', -1)): h.reach(k, lap(k, .66, 1.05, s*.15), X*s+Y*-.2-Z*.5); h.aim('hand_'+k, dn+X*-s*.2); curl(h, k, 14)
    if kind == 'lap':
        for k, s in (('l', 1), ('r', -1)): h.reach(k, lap('l', .5, .95)*[0, 1, 1]+X*s*.62+Y*(.0 if s > 0 else .22), X*s-Z*.6); h.aim('hand_'+k, np.array([-s*1., -.25, .55])); curl(h, k, 16)
    if kind == 'memo':
        h.reach('l', lap('l', .5, 1.15)*[0, 1, 1]+X*.95, X-Z*.5); h.aim('hand_l', np.array([-.7, .05, .7])); curl(h, 'l', 18)
        h.reach('r', lap('r', .52, 1.75)*[0, 1, 1]+X*-.75, -X-Z*.4); h.aim('hand_r', np.array([.6, -.35, .7])); curl(h, 'r', 34)
    if kind == 'paper':
        for k, s in (('l', 1), ('r', -1)): h.reach(k, lap(k, .55, 1.9)*[0, 1, 1]+X*s*1.15, X*s-Y*.5-Z*.3); h.aim('hand_'+k, np.array([-s*.25, .25, .9])); curl(h, k, 24)
    if kind == 'boss':
        h.reach('l', lap('r', .72, 1.5)*[0, 1, 1]+X*.45, X-Z*.4); h.aim('hand_l', np.array([-.6, -.3, .7])); curl(h, 'l', 16)
        h.reach('r', h.head('upperarm_r')+np.array([-.75, -1.1, 3.0]), -X-Y*.8); h.aim('hand_r', np.array([.1, .75, .7])); roll(h, 'r', -40); curl(h, 'r', 9)
def make(name, kao='n'):
    """[(名前, 頂点, 面, uv, 絵, 種類)] と、骨"""
    p = P[name]; V = morph(p['body'], p['face']); h = Hone(V); ex, up = KAO[kao]; D = shapes(ex); sit(h, p['pose'])
    tilt = {'u': -13, 'i': -3, 'z': 9}.get(kao, 0); h.spin('head', rot(X, tilt))
    if name == 'bucho': h.spin('head', rot(X, 7))
    for e in 'lr': h.spin('eye_'+e, rot(X, -up+(6 if name == 'bucho' else 2)))
    out = []; hide = np.zeros(N, bool)
    parts = [('low-poly', TX and A+'textures/eye_brown.jpg', 'eye'), ('eyelashes01', A+'textures/eyelashes01.webp', 'lash'), ('teeth_front', A+'textures/teeth_front.jpg', 'teeth'), ('tongue01', A+'textures/tongue01.jpg', 'tongue'),
             (p['brow'], hair(js(f"items/{p['brow']}.json")['texture'], p['hair'][1]), 'brow'), (p['hair'][0], hair(js(f"items/{p['hair'][0]}.json")['texture'], p['hair'][1]), 'hair')]
    parts += [(n, t, 'cloth') for n, t in p['wear']]+[(p['shoes'], A+'textures/'+js(f"items/{p['shoes']}.json")['texture'], 'shoe')]
    if p['gl']: parts.append((p['gl'], A+'textures/'+js(f"items/{p['gl']}.json")['texture'], 'glass'))
    for n, tex, kind in parts:
        it = item(n); v = fit(it, V)+np.einsum('na,nak->nk', it['w'], D[it['r']]); hide[it['hide'][it['hide'] < N]] = True
        if kind == 'brow': v += [0, .06, .03]
        out.append((n, h.skin(v, it['jo'], it['we']), it['src'][it['f']], it['uv'][it['f']], tex, kind))
    f = B['indices'].reshape(-1, 3).astype(int); s = B['source'].astype(int); uv = B['uv'].reshape(-1, 2); fs = s[f]; bn = [BX[b] for b in BN if b in ('head', 'neck_01') or b.split('_')[0] in ('hand', 'index', 'middle', 'ring', 'pinky', 'thumb', 'eye')+(('upperarm', 'lowerarm') if name == 'yoshida' else ())]; hd = (WE*np.isin(JO, bn)).sum(1); ok = ~hide[fs].any(1) & (hd[fs].min(1) > .12)
    out.insert(0, ('body', h.skin(V+D, JO, WE), fs[ok], uv[f][ok], skin(p['body'], p['tone']), 'skin')); return out, h
def topz(n):
    o, h = make(n); a = [v[np.unique(f)][:, 1] for _, v, f, *_ in o]; return round(float(max(x.max() for x in a)-min(x.min() for x in a))/10, 3)
if __name__ == '__main__': print({n: topz(n) for n in P})
