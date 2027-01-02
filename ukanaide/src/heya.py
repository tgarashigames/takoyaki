"""2階建ての会議室を焼く（切り口の見える、たて長の絵）。  K=1 python heya.py 階|種類|出力.png|サンプル数 ...   階 u=上 d=下 ／ 種類 plate=部屋 table=手前の机だけ（透明） isu=佐藤のいすだけ nuki=佐藤のいすのない部屋
部品（材質・箱・ろくろ・管・文字・いす）は scene.py のものを使う。カメラは原点の真上 1.5m、人は D=5m、手前 4.1m で切ってある。1m=346点（人のいる所）"""
import os, sys, math
# 文字は、すこし太くする
J = [a.split('|') for a in sys.argv[1:]]; sys.argv = sys.argv[:1]
HERE = os.path.dirname(os.path.abspath(__file__)); __file__ = os.path.join(HERE, 'scene.py')
exec(open(__file__).read().split('# ---------- 部屋')[0].replace('D, BY, CZ = 3.4, 5.0, 2.35; HALF = .975; RX = 1.34', 'D, BY, CZ = 5.0, 6.6, 2.2; HALF = 540/346; RX = 1.85'))
exec('def chair('+open(__file__).read().split('\ndef chair(')[1].split('\ndef table(')[0])
c.clip_start = 4.08; HX = [(i-2.5)*.52 for i in range(6)]; CUT = 4.1; ONLY = {'u': [], 'd': []}; CH = []
text0 = text
def text(*a, **k): o = text0(*a, **k); o.data.offset = a[4]*.022; return o
import mathutils; wallrot = lambda x, y, z: mathutils.Matrix.Translation((x, y, z))@mathutils.Matrix.Rotation(math.pi/2, 4, 'X')
blk = mat('blk', (.025, .025, .028), .45); alu = mat('alu', (.62, .63, .64), .32, Metallic=1.); ink = mat('ink', (.02, .025, .05), .5); red = mat('red', (.5, .02, .02), .5); wh = mat('wh', (.85, .85, .83), .4)
def both():
    wall = mat('wall', (.74, .73, .69), .75); bump(wall, 260, .25, .001); con = mat('con', (.33, .325, .31), .9); bump(con, 60, .7, .004, 9); con2 = mat('con2', (.2, .2, .195), .95); bump(con2, 30, .8, .01, 8)
    box(0, BY+.05, 1.1, 2*RX+.2, .1, 2.2, wall, 0); [box(s*(RX+.05), 4.2, 1.1, .1, 5, 2.2, wall, 0) for s in (-1, 1)]; box(0, BY-.006, .04, 2*RX, .012, .08, mat('sk', (.16, .15, .14), .5))
    car = mat('car', (.13, .145, .17), .95); bump(car, 700, .8, .003); tl = [mat(f'car{i}', (.12+.02*i, .135+.02*i, .16+.02*i), .95) for i in range(3)]; [bump(m, 700, .8, .003) for m in tl]
    for i in range(-4, 4):
        for j in range(-6, 6): box(.52*i+.26, D+.52*j+.1, -.008, .516, .516, .016, tl[(i*i+j*j*3+i*j) % 3], .003)
    ceil = mat('ceil', (.84, .84, .81), .95); n = bump(ceil, 130, .9, .004, 9); r = nd(ceil, 'ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .36; r.color_ramp.elements[0].color = (.5, .5, .48, 1); r.color_ramp.elements[1].position = .46; r.color_ramp.elements[1].color = (.84, .84, .81, 1); ln(ceil, n.outputs[0], r.inputs[0]); ln(ceil, r.outputs[0], bs(ceil).inputs['Base Color'])
    bar = mat('bar', (.86, .86, .85), .4); lamp = mat('lamp', (0, 0, 0), 1, Emission_Color=(1, .985, .94), Emission_Strength=5)
    for i in range(-4, 4):
        for j in range(-6, 4):
            x, y = .52*i+.26, D+.52*j
            if (j == 2 and i in (-3, -1, 0, 2)) or (j in (-3, -5) and i in (-3, -1, 0, 2)): box(x, y, CZ+.02, .47, .47, .01, lamp, 0); continue
            box(x, y, CZ+.012, .5, .5, .018, ceil, .002)
    for i in range(-4, 5): box(.52*i, 4.2, CZ+.004, .024, 5, .008, bar, .001)
    for j in range(-6, 5): box(0, D+.52*(j-.5), CZ+.0035, 4, .024, .008, bar, .001)
    # 切り口。床の厚み
    box(0, CUT+.05, -.215, 4.4, .1, .4, con, 0)
    for x in HX: CH.append(len(ROOM)); chair(x, D+.12, blk, alu)
    CH.append(len(ROOM))
def upper():
    # 天井裏。ダクト、つりボルト、電線
    dk = mat('dk', (.17, .165, .155), .95); bump(dk, 25, .8, .01, 8); zn = mat('zn', (.5, .52, .53), .38, Metallic=.9); bump(zn, 40, .1, .002); Z0 = 3.17
    box(0, BY+.05, 2.75, 4.4, .1, 1.1, dk, 0); [box(s*(RX+.05), 4.2, 2.75, .1, 5, 1.1, dk, 0) for s in (-1, 1)]; box(0, 4.2, Z0+.1, 4.4, 5, .2, dk, 0); box(0, CUT+.05, Z0+.06, 4.4, .1, .18, dk, 0)
    box(0, 5.9, 2.92, 4.2, .4, .3, zn, .01); [box(x, 5.9, 2.92, .03, .43, .33, zn, .004) for x in (-1.5, -.7, .1, .9, 1.7)]
    tube([(-2, 5.45, 2.66), (-.6, 5.45, 2.67), (.9, 5.45, 2.65), (2, 5.45, 2.66)], .045, mat('pi', (.45, .07, .05), .4)); tube([(-2, 5.6, 2.55), (2, 5.6, 2.55)], .03, zn)
    for q, cc in enumerate(((.06, .1, .3), (.4, .36, .3), (.05, .05, .05), (.35, .2, .03), (.06, .1, .3))): m = mat(f'cb{q}', cc, .5); tube([(-2, 5.3+q*.018, 2.5+.01*q), (-1, 5.3+q*.02, 2.44-.01*q), (.1, 5.3, 2.5+.012*q), (1.1, 5.32+q*.02, 2.43+.012*q), (2, 5.3, 2.5)], .009, m)
    for i in range(-3, 4):
        for y in (4.5, 5.3, 6.2): tube([(i*.52, y, CZ), (i*.52, y, Z0)], .005, zn)
    for x in (-1.04, 1.04): L = bpy.data.lights.new('l', 'AREA'); L.energy = 9; L.size = .7; L.color = (1, .9, .75); o = bpy.data.objects.new('l', L); S.collection.objects.link(o); o.location = (x, 4.3, 3.05); o.rotation_euler = (.9, 0, 0); ONLY['u'].append(o)
    board('本日の議題', ('1. 来期の方向性（ふわっと）', '2. 空気感について', '3. その他'), '※ 足元に注意'); poster(('床から', '頭が出ます', 'ご注意ください')); clock(-1.35)
def lower():
    board('下の階は', ('・上の階に 合わせる', '・なるべく 浮かない', '・出たら あいさつ'), '※ 天井に注意'); poster(('会議中は', '浮かないで', 'ください')); clock(-1.35); box(-.02, BY-.03, 2.13, .5, .03, .09, blk)
def board(t, l, w):
    wb = mat('wb', (.88, .89, .89), .12, Coat_Weight=.5); box(.02, BY-.025, 1.52, 1.9, .02, .98, wb, .002)
    for z in (1.03, 2.01): box(.02, BY-.028, z, 1.94, .035, .028, alu)
    for x in (-.93, .97): box(x, BY-.028, 1.52, .028, .035, 1., alu)
    box(.02, BY-.06, 1.02, 1.6, .07, .014, alu); text(t, -.86, BY-.0365, 1.83, .15, ink, TE, al='LEFT'); [text(s, -.82, BY-.0365, 1.64-.155*i, .1, ink, TE, al='LEFT') for i, s in enumerate(l)]; text(w, .28, BY-.0365, 1.1, .1, red, TE)
def poster(l):
    y = BY-.0075; box(1.36, BY-.004, 1.55, .42, .003, .56, wh, 0)
    for s, z, h, m in zip(l, (1.73, 1.64, 1.56), (.054, .066, .05), (ink, red, ink)): text(s, 1.36, y, z, h*(.8 if len(s) > 6 else 1), m, GO)
    lathe([(0, 0), (.026, .0), (.026, .002)], 0, 0, 0, ink, n=24).matrix_world = wallrot(1.36, y, 1.45)
    for a, b, q in (((1.36, 1.42), (1.358, 1.36), .012), ((1.358, 1.36), (1.395, 1.35), .007), ((1.395, 1.35), (1.40, 1.31), .006)): tube([(a[0], y, a[1]), (b[0], y, b[1])], q*.8, ink)
    tube([(1.2, y, 1.505), (1.52, y, 1.505)], .004, red)
def clock(x):
    lathe([(0, .0), (.125, .0), (.13, .01), (.13, .035), (.118, .037), (.117, .028), (0, .028)], 0, 0, 0, blk).matrix_world = wallrot(x, BY, 1.85); lathe([(0, .029), (.116, .029)], 0, 0, 0, wh).matrix_world = wallrot(x, BY, 1.85)
    for a, l, r in ((-60, .06, .005), (48, .09, .0035)): t = math.radians(a); tube([(x, BY-.033, 1.85), (x+math.sin(t)*l, BY-.033, 1.85+math.cos(t)*l)], r, blk)
def table(fl):
    G = TABLE; top = mat('top', (.72, .71, .68), .33); bump(top, 400, .06, .0005); edge = mat('edge', (.2, .2, .21), .5); lid = mat('lid', (.33, .34, .36), .35, Metallic=.9); pp = mat('paper', (.87, .87, .85), .7)
    box(0, 4.52, .705, 4.0, .6, .028, top, .004, G); box(0, 4.215, .705, 4.0, .012, .03, edge, .003, G); Z = .7195
    if fl == 'd': pan = mat('pan', (.23, .23, .225), .5); box(0, 4.27, .38, 4.0, .018, .58, pan, .002, G); [box(x, 4.26, .38, .004, .004, .58, edge, 0, G) for x in (-1.04, 0, 1.04)]; box(0, 4.255, .08, 4, .03, .03, alu, .002, G)
    else: [box(x, y, .35, .04, .04, .69, alu, .004, G) for x in (-1.53, 1.53) for y in (4.3, 4.75)]; box(0, 4.52, .67, 3.1, .03, .05, alu, .004, G)
    for x, a in (((-1.0, .07), (.1, -.05), (1.12, .04)) if fl == 'u' else ((-.5, -.06), (.55, .07))):
        box(x, 4.62, Z+.008, .32, .22, .014, lid, .005, G, (0, 0, a)); box(x, 4.5, Z+.105, .32, .006, .19, lid, .004, G, (-.25, 0, a)); lathe([(0, 0), (.011, 0)], x, 4.47, Z+.11, alu, G, 20).rotation_euler = (math.pi/2-.25, 0, a)
    for x, y, r in ((-.55, 4.4, .06), (.62, 4.42, -.08), (1.4, 4.4, .1)) if fl == 'u' else ((-1.2, 4.4, .08), (.02, 4.42, -.05), (1.2, 4.42, .1)): [box(x+k*.004, y, Z+.0006+k*.0009, .21, .25, .0007, pp, 0, G, (0, 0, r+k*.04)) for k in range(4)]
    tea = mat('tea', (.5, .33, .05), .05, Transmission_Weight=.9, IOR=1.33); lab = mat('lab', (.03, .22, .07), .4); cap = mat('cap', (.78, .78, .76), .4); lw = mat('lw', (.8, .8, .74), .5)
    for x, y in ((-.28, 4.55), (.42, 4.6), (-1.3, 4.5)) if fl == 'u' else ((-.95, 4.5), (.25, 4.6), (1.0, 4.52)):
        lathe([(0, .002), (.027, .002), (.031, .01), (.031, .06), (.0295, .065), (.031, .07), (.031, .145), (.026, .168), (.013, .19), (.0125, .2), (0, .2)], x, y, Z, tea, G); lathe([(0, .222), (.0145, .222), (.015, .219), (.015, .203), (.0125, .201)], x, y, Z, cap, G); lathe([(.0316, .075), (.0316, .14)], x, y, Z, lab, G); lathe([(.0318, .095), (.0318, .118)], x, y, Z, lw, G)
    lathe([(0, .042), (.03, .042), (.052, .036), (.062, .018), (.062, 0)], -.02 if fl == 'u' else .0, 4.33, Z, blk, G)
both(); base = len(ROOM); upper(); U = ROOM[base:]; n1 = len(ROOM); lower(); L_ = ROOM[n1:]
table('u'); TU = TABLE[:]; table('d'); TD = TABLE[len(TU):]
for fl, (hide, td) in {'u': (L_, TD), 'd': (U+ONLY['u'], TU)}.items():
    for o in ROOM+TABLE+ONLY['u']: o.hide_render = False
    for o in hide+td: o.hide_render = True
    hz, y0, y1 = (705, 0, 1385) if fl == 'u' else (1680, 1385, 2400); c.shift_y = -(H/2-hz)/W; S.render.use_border = S.render.use_crop_to_border = True; S.render.border_min_x, S.render.border_max_x, S.render.border_min_y, S.render.border_max_y = 0, 1, 1-y1/H, 1-y0/H
    for j in J:
        if j[0] != fl: continue
        isu = ROOM[CH[4]:CH[5]]   # まれに浮く、佐藤のいす。isu=そのいすだけ（透明） nuki=そのいすのない部屋
        for o in ROOM: o.visible_camera = j[1] in ('plate', 'nuki')
        if j[1] in ('isu', 'nuki'):
            for o in isu: o.visible_camera = j[1] == 'isu'; o.hide_render = j[1] == 'nuki'
        for o in TABLE: o.visible_camera = j[1] == 'table'
        S.render.film_transparent = j[1] in ('table', 'isu'); S.cycles.samples = int(j[3]); S.render.filepath = j[2]; bpy.ops.render.render(write_still=True); print('OK', j)
