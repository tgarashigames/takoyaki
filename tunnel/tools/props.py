# bag (origin: where its strap hangs), phone (origin: its middle, screen towards +y... see game), key (origin: its bow)
import bpy,bmesh,math,sys
from mathutils import Vector
src=open('/tmp/w/train.py').read();exec(src[:src.index('# floor, with a hatch')])
mt('leather',(.2,.09,.04));mt('brassp',(.8,.6,.3),.3,1);mt('phone',(.02,.02,.025),.25);mt('screen',(1,1,1));mt('tag',(.7,.1,.1))
# bag body: soft box, wider below
def soft(a,b,bev,taper,g,m='leather'):
    o=box(a,b,m,bev,g,seg=5);bpy.context.view_layer.objects.active=o;s=o.modifiers.new('s','SUBSURF');s.levels=1;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.modifier_apply(modifier='s')
    for v in o.data.vertices:
        k=(v.co.z-a[2])/(b[2]-a[2]);v.co.x*=1+taper*(1-k);bul=max(0,1-(v.co.x/.19)**2)*math.sin(math.pi*min(1,max(0,k)));v.co.y+=math.copysign(.016*bul,v.co.y)
    for p in o.data.polygons:p.use_smooth=True
    uvbox(o,2.2);return o
soft((-.165,-.050,-.66),(.165,.050,-.40),.035,.10,'bag');f=soft((-.170,-.066,-.55),(.170,-.052,-.385),.007,.02,'bag');box((-.168,-.062,-.402),(.168,.052,-.386),'leather',.007,'bag',3)
box((-.016,-.090,-.60),(.016,-.080,-.47),'leather',.003,'bag');box((-.026,-.096,-.565),(.026,-.086,-.525),'brassp',.004,'bag');box((-.014,-.099,-.555),(.014,-.090,-.535),'leather',.002,'bag')
L=[(-.150,0,-.42),(-.135,0,-.30),(-.075,0,-.10),(-.022,0,-.010),(0,0,.006),(.022,0,-.010),(.075,0,-.10),(.135,0,-.30),(.150,0,-.42)]
P=[]
for i in range(len(L)-1):
    a,b=Vector(L[i]),Vector(L[i+1]);p0=Vector(L[max(0,i-1)]);p3=Vector(L[min(len(L)-1,i+2)])
    for k in range(5):t=k/5;P.append(.5*((2*a)+(b-p0)*t+(2*p0-5*a+4*b-p3)*t*t+(3*a-p0-3*b+p3)*t**3))
P.append(Vector(L[-1]));o=tube(P,.011,'leather','bag',10)
for v in o.data.vertices:v.co.y*=1.0
for x in(-.15,.15):box((x-.016,-.012,-.44),(x+.016,.012,-.405),'brassp',.004,'bag')
# phone, screen facing -y
box((-.036,-.004,-.074),(.036,.004,.074),'phone',.0035,'phone',3);quad((-.0335,-.0044,-.0715),(.0335,-.0044,-.0715),(.0335,-.0044,.0715),(-.0335,-.0044,.0715),'screen',[(0,0),(1,0),(1,1),(0,1)],'phone')
# key with a tag
tube([(math.cos(a)*.017,0,math.sin(a)*.017) for a in[i*2*math.pi/20 for i in range(20)]],.0036,'brassp','key',8,True);tube([(0,0,-.017),(0,0,-.082)],.0038,'brassp','key',10);box((.002,-.0018,-.080),(.019,.0018,-.066),'brassp',.001,'key');box((.002,-.0018,-.062),(.014,.0018,-.054),'brassp',.001,'key');tube([(0,0,-.034),(0,0,-.030)],.0062,'brassp','key',10)
tube([(math.cos(a)*.012-.022,math.sin(a)*.004,math.sin(a)*.012+.018) for a in[i*2*math.pi/16 for i in range(16)]],.0012,'steel','key',6,True)
box((-.066,-.002,.008),(-.034,.002,.092),'tag',.0018,'key');quad((-.064,-.0024,.010),(-.036,-.0024,.010),(-.036,-.0024,.090),(-.064,-.0024,.090),'taglabel' if mt('taglabel') else '',[(0,0),(1,0),(1,1),(0,1)],'key')
for g,l in G.items():
    bpy.ops.object.select_all(action='DESELECT');[o.select_set(True) for o in l];bpy.context.view_layer.objects.active=l[0];bpy.ops.object.join();bpy.context.object.name=g
print({o.name:len(o.data.polygons) for o in bpy.data.objects});bpy.ops.wm.save_as_mainfile(filepath='/tmp/w/props.blend')
