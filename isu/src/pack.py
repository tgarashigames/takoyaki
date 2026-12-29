"""python pack.py 焼いた png のフォルダ … img/*.webp にする"""
import sys, os, glob
from PIL import Image
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img')
for p in sorted(glob.glob(sys.argv[1]+'/*.png')):
    n = os.path.basename(p)[:-4]; m = Image.open(p)
    if n[0] == 't': m = m.crop(m.getbbox()); m.thumbnail((190, 190)); m.save(f'{out}/{n}.webp', quality=74, method=6)
    else: m.convert('RGB').save(f'{out}/{n}.webp', quality=66 if n[0] == 'a' else 58, method=6)
