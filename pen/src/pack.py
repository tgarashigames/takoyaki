"""焼いた EXR を、ページで読む画像にまとめる"""
import numpy as np, sys
sys.path.insert(0, 'src')
from tone import load, tone
from PIL import Image
W, O = 'w/', 'img/'; EV = .80; rng = np.random.default_rng(0)
def g(a): return ((tone(a, EV)*255+rng.random(a.shape)).clip(0, 255)).astype(np.uint8)
p = load(W+'plate.exr')[..., :3]; print(p.shape); im = Image.fromarray(g(p)); im.save(O+'plate.webp', quality=86, method=6)
h = 402; fr = [Image.fromarray(g(p)).resize((645, round(p.shape[0]/2)), Image.LANCZOS).crop((0, 0, 645, h))]
for n in ('tap1', 'tap2', 'lean', 'gone'): a = Image.fromarray(g(load(W+n+'.exr')[..., :3])); print(n, a.size); fr.append(a.crop((0, 0, 645, h)))
s = Image.new('RGB', (645, h*5)); [s.paste(f, (0, h*i)) for i, f in enumerate(fr)]; s.save(O+'feet.webp', quality=78, method=6)
a = load(W+'pen.exr'); al = np.clip(a[..., 3:], 0, 1); c = tone(a[..., :3]/np.maximum(al, 1e-3), 1.05); Image.fromarray((np.concatenate([c, al], -1)*255+.5).clip(0, 255).astype(np.uint8)).save(O+'pen.webp', quality=88, method=6, alpha_quality=95)
