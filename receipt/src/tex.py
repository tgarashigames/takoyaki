from PIL import Image,ImageDraw,ImageFont
import random
G='/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf';De='/mnt/project-files/shorts/tool/dela.ttf'
def T(d,xy,s,z,c,f=De,w=0,a='mm'): d.text(xy,s,font=ImageFont.truetype(f,z),fill=c,anchor=a,stroke_width=w,stroke_fill=c)
random.seed(5)
N=['せんべい','緑茶','食パン','のり塩','カレー','みそ汁','ラーメン','クッキー','チョコ','あめ','つまみ','うどん','ふりかけ','紅茶','ココア','もち','干しいも','ナッツ','わかめ','だし']
P=[('#c8201c','#ffe9b0'),('#1f6b3a','#f5f1d6'),('#e0a21c','#5a1d10'),('#164a8c','#fff'),('#6a2c16','#ffd88a'),('#f2ede0','#b3261e'),('#e86a1c','#fff7e0'),('#f6c9d2','#8c1f3c'),('#2b2b33','#f0c23c'),('#8fc1a5','#123c26')]
for i,n in enumerate(N):
    b,f=P[i%len(P)];im=Image.new('RGB',(256,340),b);d=ImageDraw.Draw(im)
    k=i%4
    if k==0: d.ellipse((28,150,228,350),fill=f);d.ellipse((60,182,196,318),fill=b)
    if k==1: d.rectangle((0,200,256,300),fill=f)
    if k==2: d.polygon([(0,340),(256,180),(256,340)],fill=f)
    if k==3: d.rounded_rectangle((36,170,220,310),30,fill=f)
    z=min(84,int(236/len(n)));T(d,(128,86),n,z,f);T(d,(128,30),'とくせい',24,f,G,1);im.save(f'tex/g{i}.png')
# はり紙
im=Image.new('RGB',(900,640),'#fffdf4');d=ImageDraw.Draw(im);d.rectangle((0,0,900,150),fill='#0b6b3f');T(d,(450,76),'レシートについて',82,'#fff')
T(d,(450,275),'必ず 最後まで',92,'#1a1a1a');T(d,(450,405),'お受け取り ください',82,'#1a1a1a');T(d,(450,545),'途中で お帰りに なれません',52,'#c02418',G,2);im.save('tex/poster.png')
im=Image.new('RGB',(1000,200),'#0b6b3f');d=ImageDraw.Draw(im);T(d,(500,100),'お会計',130,'#fff');im.save('tex/sign.png')
im=Image.new('RGB',(512,300),'#0a1420');d=ImageDraw.Draw(im);T(d,(30,60),'お買上げ 1点',44,'#cfe6ff',G,1,'lm');T(d,(482,150),'¥160',100,'#ffe27a',De,0,'rm');T(d,(30,250),'レシート 印刷中',40,'#7dffb0',G,1,'lm');im.save('tex/pos.png')
im=Image.new('RGB',(400,400),'#fff');d=ImageDraw.Draw(im);d.ellipse((6,6,394,394),fill='#fbfbf8',outline='#222',width=14)
import math
for h in range(12):
    a=h*math.pi/6;T(d,(200+150*math.sin(a),200-150*math.cos(a)),str(h or 12),40,'#222',G,1)
d.line((200,200,200+88*math.sin(4.05),200-88*math.cos(4.05)),fill='#111',width=14);d.line((200,200,200+130*math.sin(4.6),200-130*math.cos(4.6)),fill='#111',width=9);im.save('tex/clock.png')
im=Image.new('RGB',(600,160),'#ffd23f');d=ImageDraw.Draw(im);T(d,(300,80),'あたたかい からあげ',56,'#8a1a10');im.save('tex/hot.png')
