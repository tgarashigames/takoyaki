from PIL import Image,ImageDraw,ImageFont
F='/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf';DF='/mnt/project-files/shorts/tool/dela.ttf'
W,H=1750,620;S=1
im=Image.new('RGB',(W,H),'#eef0ea');d=ImageDraw.Draw(im)
# 箱の正面。ふつうのティッシュ箱のように、淡い色の帯と小さな模様
d.rectangle((0,0,W,H),fill='#c5dcd1')
import math,random;random.seed(3)
for i in range(220):
    x,y=random.uniform(0,W),random.uniform(0,H)**1.0;r=random.uniform(7,13);c=random.choice(['#a9c9ba','#b3d0c2','#9dc1b0'])
    # 小さな人の形の模様
    d.ellipse((x-r*.45,y-r*1.5,x+r*.45,y-r*.6),fill=c);d.rounded_rectangle((x-r*.6,y-r*.5,x+r*.6,y+r*1.3),r*.4,fill=c)
d.rounded_rectangle((430,120,1320,500),30,fill='#f7f8f4')
f=lambda s,p=DF:ImageFont.truetype(p,s)
d.text((W/2,235),'ひとりずつ',font=f(150),fill='#0c5a47',anchor='mm')
d.text((W/2,365),'1人ずつ、お取りください。',font=f(50,F),fill='#2c3a36',anchor='mm',stroke_width=1)
d.text((W/2,442),'10人（5組）',font=f(44,F),fill='#3f5650',anchor='mm')
im.save('/tmp/t/front.png')
s=Image.new('RGB',(850,620),'#c5dcd1');ImageDraw.Draw(s).text((425,310),'10人',font=f(120),fill='#0c5a47',anchor='mm');s.save('/tmp/t/side.png')
