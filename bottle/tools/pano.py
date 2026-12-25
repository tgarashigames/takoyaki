import sys;sys.path.insert(0,'/tmp/w')
from shade import *
import numpy as np
w=sys.argv[1];bpy.ops.wm.open_mainfile(filepath='/tmp/w/room0.blend');shade();lights(lamp=w=='lamp',candle=w=='candle');cyc(48);sc=bpy.context.scene;sc.render.threads_mode='FIXED';sc.render.threads=2
sc.render.resolution_x=512;sc.render.resolution_y=256;cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam;cam.data.type='PANO';cam.data.panorama_type='EQUIRECTANGULAR'
cam.location=P3(0,1.45,.1);cam.rotation_euler=(math.pi/2,0,0)  # looks to +Y blender = -z three
sc.render.image_settings.file_format='OPEN_EXR';sc.render.filepath=f'/tmp/w/pano_{w}.exr';bpy.ops.render.render(write_still=True)
i=bpy.data.images.load(f'/tmp/w/pano_{w}.exr');a=np.zeros(512*256*4,'f4');i.pixels.foreach_get(a);np.save(f'/tmp/w/pano_{w}.npy',a.reshape(256,512,4)[...,:3]);print('PANO',a.max(),a.mean())
