"""玄関マットの題字、時計の文字盤、ラップの箱の絵を描く。 python prep.py 作業フォルダ dela.ttf ゴシック.ttf"""
import sys, math, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, D, G = sys.argv[1:4]
m = Image.new('L', (1800, 1110), 255); d = ImageDraw.Draw(m); f = ImageFont.truetype(D, 560); b = d.textbbox((0, 0), 'リアル', f); k = 1500/(b[2]-b[0]); f = ImageFont.truetype(D, int(560*k)); d.text((900, 540), 'リアル', 0, f, anchor='mm')
for o, w in ((44, 16), (76, 7)): d.rectangle((o, o, 1800-o, 1110-o), outline=0, width=w)
m.save(W+'/mat.png')
N = 1600; im = Image.new('RGB', (N, N), (238, 232, 216)); d = ImageDraw.Draw(im); c = N/2; R = N/2/(5.68/5.6)
for i in range(60):
    a = i*math.pi/30; r0 = R*(.86 if i % 5 == 0 else .90); d.line([(c+r0*math.sin(a), c-r0*math.cos(a)), (c+R*.945*math.sin(a), c-R*.945*math.cos(a))], fill=(26, 24, 22), width=20 if i % 5 == 0 else 7)
f = ImageFont.truetype(D, 190)
for i in range(1, 13): a = i*math.pi/6; d.text((c+R*.69*math.sin(a), c-R*.69*math.cos(a)), str(i), (26, 24, 22), f, anchor='mm')
d.text((c, c+R*.30), 'とうがらし時計', (150, 34, 22), ImageFont.truetype(D, 56), anchor='mm')
g = np.asarray(im).astype(float); y, x = np.mgrid[0:N, 0:N]; r = np.hypot(x-c, y-c)/R; g *= (1-.16*np.clip((r-.6)/.4, 0, 1)**2)[..., None]*np.array([1, .985, .95])**(np.clip(r, 0, 1)[..., None]*2); Image.fromarray(g.clip(0, 255).astype(np.uint8)).save(W+'/face.png')
im = Image.new('RGB', (3000, 508), (236, 233, 224)); d = ImageDraw.Draw(im); d.rectangle((0, 0, 860, 508), fill=(196, 34, 20)); d.polygon([(860, 0), (1010, 0), (860, 508)], fill=(196, 34, 20)); d.text((440, 250), 'ラップ', (255, 255, 255), ImageFont.truetype(D, 240), anchor='mm'); d.text((1120, 180), '端は、ここ。', (30, 30, 34), ImageFont.truetype(D, 130), anchor='lm'); d.text((1124, 345), '見失ったら、指でこすって探してください', (60, 60, 64), ImageFont.truetype(G, 66), anchor='lm'); d.text((2900, 190), '30cm×20m', (196, 34, 20), ImageFont.truetype(D, 120), anchor='rm'); d.text((2900, 340), '家庭用ラップ', (60, 60, 64), ImageFont.truetype(G, 62), anchor='rm'); d.rectangle((0, 470, 3000, 508), fill=(30, 30, 34)); im.save(W+'/hako.png')
