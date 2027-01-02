# 壁の札やポスターの絵を作る。 python tex.py <出力フォルダ>
import sys
from PIL import Image,ImageDraw,ImageFont
O=sys.argv[1];G='/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf'
def T(d,xy,s,z,c,w=0): d.text(xy,s,font=ImageFont.truetype(G,z),fill=c,anchor='mm',stroke_width=w,stroke_fill=c)
def new(w,h,bg,n,f):
    im=Image.new('RGB',(w,h),bg);f(ImageDraw.Draw(im),w,h);im.save(f'{O}/{n}.png')
def kya(d,w,h): d.rectangle((0,0,w,120),fill='#1d5fa8');T(d,(w/2,62),'脚 立',92,'#fff',4);T(d,(w/2,205),'ご自由に',78,'#111',3);T(d,(w/2,305),'お使いください',66,'#111',3)
new(520,370,'#fbfaf4','kya',kya)
def kou(d,w,h): d.rectangle((0,0,w,130),fill='#f2c400');T(d,(w/2,68),'高所作業中',92,'#111',4);T(d,(w/2,215),'上の人に',70,'#111',3);T(d,(w/2,310),'話しかけないで',62,'#111',3);T(d,(w/2,395),'ください',62,'#111',3)
new(520,460,'#fdfcf6','kou',kou)
new(300,120,'#f6f6f2','nikai',lambda d,w,h:T(d,(w/2,62),'2 階',80,'#222',3))
new(300,110,'#f6f6f2','sw',lambda d,w,h:T(d,(w/2,56),'電球',80,'#222',3))
def ato(d,w,h): 
    for i,s in enumerate('天井まで'): T(d,(w*.68,130+i*170),s,160,'#161616',5)
    for i,s in enumerate('あと少し'): T(d,(w*.28,210+i*170),s,160,'#161616',5)
new(460,900,'#f7f1e2','ato',ato)
def saki(d,w,h): d.rectangle((14,14,w-14,h-14),outline='#fff',width=8);T(d,(w/2,90),'この先',84,'#fff',3);T(d,(w/2,200),'天 井',104,'#fff',4);d.polygon([(w/2,270),(w/2-70,360),(w/2+70,360)],fill='#fff');d.rectangle((w/2-24,355,w/2+24,420),fill='#fff')
new(420,450,'#0b6b46','saki',saki)
new(520,120,'#fbfaf4','naga',lambda d,w,h:T(d,(w/2,62),'脚立（長いほう）',60,'#111',2))
for i,s in enumerate(['初代','二代目','三代目']): new(240,80,'#c9a655',f'dai{i}',lambda d,w,h:T(d,(w/2,42),s,50,'#2b1c05',1))
def cal(d,w,h):
    d.rectangle((0,0,w,90),fill='#b3261e');T(d,(w/2,48),'１月',62,'#fff',2)
    for i in range(31): T(d,(36+((i+5)%7)*55,135+(i+5)//7*58),str(i+1),34,'#b3261e' if (i+5)%7==0 else '#222')
new(400,480,'#fff','cal',cal)
def clk(d,w,h):
    import math
    for i in range(12):
        a=i*math.pi/6;T(d,(256+195*math.sin(a),256-195*math.cos(a)),str(i or 12),52,'#111',1)
    d.line((256,256,256+110*math.sin(5.0),256-110*math.cos(5.0)),fill='#111',width=14);d.line((256,256,256+165*math.sin(.9),256-165*math.cos(.9)),fill='#111',width=9);d.ellipse((242,242,270,270),fill='#111')
new(512,512,'#f8f8f4','clk',clk)
def vend(d,w,h):
    import random;random.seed(3)
    for r in range(3):
        y=40+r*250
        for c in range(5):
            x=26+c*96;k=random.choice(['#c8201c','#1a5ba8','#2f7d3a','#e3a21a','#5a2f17','#dcdce0']);d.rounded_rectangle((x,y,x+66,y+165),16,fill=k);d.rectangle((x+8,y+50,x+58,y+110),fill='#fff');d.rectangle((x,y+182,x+66,y+206),fill='#3a6fd8' if r<2 else '#d23b2f')
new(510,790,'#eef4ff','vend',vend)
