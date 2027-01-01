"""光景のいちばん下（上着のところ）だけを焼く。引数は scene.py と同じ。ほかの場面の材料がなくても動く。 python tsugi.py モード 出力.exr 倍率 サンプル数 作業フォルダ [x0 t0 x1 t1]"""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); __file__ = D+'/scene.py'; P = re.split(r'(?m)^(?=# ---------- )', open(__file__).read()); sys.argv += ['-75', str(5488*150/2048), '75', str(6640*150/2048)] if len(sys.argv) < 7 else []
exec(P[0]); exec(next(p for p in P if p.startswith('# ---------- 上がりかまち'))); exec(open(D+'/uwagi.py').read()); exec(''.join(P[[p.startswith('# ---------- 光') for p in P].index(True):]))
