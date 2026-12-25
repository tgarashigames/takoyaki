"""畳の模様（色と高さ）を作る。1枚で 60×62cm、くり返しできる。 python tatami.py 出力先フォルダ"""
import numpy as np, sys
from PIL import Image
rng = np.random.default_rng(3); W, H = 4096, 4096; CX, CY = 60.0, 62.0
n = 500; rib = 1.55; nr = int(CY/rib)                       # い草 500本、うね 40本
x = (np.arange(W)+.5)/W*n; y = (np.arange(H)+.5)/H*nr
def smooth(a, k, ax): 
    f = np.fft.rfft(a, axis=ax); q = np.arange(f.shape[ax]); g = np.exp(-(q*k)**2/2); s = [1]*a.ndim; s[ax] = -1
    return np.fft.irfft(f*g.reshape(s), a.shape[ax], axis=ax)
def noise(kx, ky): a = smooth(smooth(rng.standard_normal((H//4, W//4)).astype(np.float32), kx, 1), ky, 0); a /= a.std(); return np.asarray(Image.fromarray(a.astype(np.float32)).resize((W, H), Image.BILINEAR))
wob = noise(.02, .02)*.10
X = x[None, :]+wob; i = np.floor(X).astype(int) % n; fx = X-np.floor(X)
Y = y[:, None]+noise(.012, .02)*.035
ph = Y+.5*(i % 2)+rng.normal(0, .03, n)[i]
arch = np.abs(np.sin(np.pi*ph)); prof = np.sqrt(np.clip(1-(2*fx-1)**2, 0, 1))
h = arch**.55*(.55+.45*prof)+.10*prof
tone = rng.normal(0, 1, n)[i]; seg = rng.normal(0, 1, (nr*2+2, n))[(np.floor(ph*1).astype(int) % (nr*2)), i]
base = np.array([.53, .445, .235]); green = np.array([.41, .42, .215]); dark = np.array([.34, .235, .11])
k = np.clip(.22+.16*tone+.05*seg+.10*noise(.05, .003), 0, 1)[..., None]
c = base*(1-k)+green*k
bad = ((tone > 2.0)*.55)[..., None]; c = c*(1-bad)+dark*bad
c = c*(1+.075*seg+.05*noise(.2, .004)+.035*noise(.05, .05))[..., None]
c = c*(.40+.60*np.clip(h*1.12, 0, 1)[..., None])
Image.fromarray((np.clip(c, 0, 1)**(1/2.2)*255).astype(np.uint8)).save(sys.argv[1]+'/tatami_c.png')
Image.fromarray((np.clip(h/1.1, 0, 1)*65535).astype(np.uint16)).save(sys.argv[1]+'/tatami_h.png')
