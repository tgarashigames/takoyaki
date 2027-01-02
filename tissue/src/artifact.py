# 試し版（1ページ）用に、絵を2つの js にまとめて別の場所へ出す。 python artifact.py <出力先>
import sys,os,base64,json,shutil
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');O=sys.argv[1];os.makedirs(O,exist_ok=True)
f=sorted(os.listdir(R+'/img'));h=len(f)//2
for i,a in enumerate((f[:h],f[h:])):open(f'{O}/pics{i}.js','w').write('window.PICS=Object.assign(window.PICS||{},'+json.dumps({n[:-5]:'data:image/webp;base64,'+base64.b64encode(open(f'{R}/img/{n}','rb').read()).decode() for n in a})+');')
for n in ['main.js','sim.js','people.js','odd.js','dims.js','voice.js','voice.mp3','voice2.mp3']:shutil.copy(f'{R}/{n}',O)
s=open(R+'/index.html').read().replace('<script src="people.js">','<script src="pics0.js"></script><script src="pics1.js"></script><script src="people.js">');open(O+'/index.html','w').write(s)
