from PIL import Image,ImageDraw,ImageFont
import random
G='/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf';De='/mnt/project-files/shorts/tool/dela.ttf'
def T(d,xy,s,z,c,f=G,w=0,a='mm'): d.text(xy,s,font=ImageFont.truetype(f,z),fill=c,anchor=a,stroke_width=w,stroke_fill=c)
# 店内のはり紙
im=Image.new('RGB',(700,980),'#f4f1e8');d=ImageDraw.Draw(im);d.rectangle((0,0,700,210),fill='#0f6b4a');T(d,(350,108),'おしらせ',104,'#fff',w=4)
for i,s in enumerate(['当店の','自動ドアは','自動です']): T(d,(350,330+i*165),s,138,'#1b1b1b',w=5)
T(d,(350,850),'お手を ふれないで ください',46,'#b3261e',w=2);T(d,(350,920),'店主',40,'#333',w=1);im.save('tex/poster.png')
im=Image.new('RGB',(550,770),'#fbfaf5');d=ImageDraw.Draw(im);T(d,(275,90),'営業時間',76,'#1d2b4f',w=3);T(d,(275,230),'9:00 – 21:00',78,'#111',w=2);d.line((60,320,490,320),fill='#999',width=3);T(d,(275,420),'ドアの 昼休み',62,'#111',w=2);T(d,(275,520),'12:00 – 13:00',66,'#111',w=2);T(d,(275,660),'その間は 手動です',50,'#b3261e',w=2);im.save('tex/hours.png')
im=Image.new('RGB',(320,400),'#ffcf7a');d=ImageDraw.Draw(im);T(d,(160,110),'酒',150,'#7a1410',De);T(d,(160,280),'食堂',120,'#7a1410',De);im.save('tex/sign1.png')
random.seed(3);im=Image.new('RGB',(670,1030),'#e9f2ff');d=ImageDraw.Draw(im)
for r in range(3):
    y=60+r*320;d.rectangle((20,y,650,y+270),fill='#fbfdff')
    for c in range(7):
        x=36+c*88;k=random.choice(['#c8201c','#1a5ba8','#2f7d3a','#e3a21a','#5a2f17','#e8e8ea','#222']);d.rounded_rectangle((x,y+45,x+64,y+225),18,fill=k);d.rectangle((x+10,y+90,x+54,y+150),fill='#fff');d.rectangle((x+18,y+28,x+46,y+48),fill='#ddd')
        d.rectangle((x,y+240,x+64,y+262),fill='#3a6fd8' if r<2 else '#d23b2f')
im.save('tex/vend.png')
