"""窓の外をぼかして明るくし、wall.webp にする。 python post.py"""
from PIL import Image, ImageFilter, ImageDraw
import numpy as np
a=Image.open('/tmp/wall.png').convert('RGB'); m=Image.new('L',a.size,0); d=ImageDraw.Draw(m)
for r in ((112,142,334,473),(344,142,575,473)): d.rectangle(r,fill=255)
A=np.asarray(a,np.float32)/255; M=np.asarray(m,np.float32)[...,None]/255
b=np.asarray(Image.fromarray((A*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(16)),np.float32)/255
w=np.ones(a.size[0]); x=np.arange(a.size[0]); w=1-((x<196)|(x>528))*.55; mm=M*w[None,:,None]
o=A*(1-mm)+(b*1.06+.03)*mm; Image.fromarray((o.clip(0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1)).save('../img/wall.webp',quality=84,method=6)
