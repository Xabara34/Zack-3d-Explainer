"""Render the walk as a true animation from the 3D scene in house.py (no depth projection).
usage: animate.py --a <assets> --o <frames folder> --part i/n [--test 0,60,..]   Existing frames are skipped, so it can resume."""
import os,sys
def opt(k,d=None):
    if k not in sys.argv:return d
    i=sys.argv.index(k);v=sys.argv[i+1];del sys.argv[i:i+2];return v
part,test=opt('--part','0/1'),opt('--test');sys.argv+=['--only','none']   # build the scene, skip the stills
here=os.path.dirname(os.path.abspath(__file__));src=open(here+'/house.py').read();cut=src.index('# same room in daylight');ns={'__file__':here+'/house.py'}
exec(compile(src[:cut],'house.py','exec'),ns)
import bpy
from mathutils import Vector
from kit import C,R,cy,sc,A
N=120;LIGHT=98      # frames; from LIGHT on, dawn and midday are both rendered and blended
K=[((3.6,-29,1.25),(1.2,0,6.4),26),((2.9,-13,1.35),(1.0,0,3.3),24.5),((2.1,-3.8,1.55),(.1,6,1.95),24),((1.9,.5,1.6),(-1.3,7.5,1.62),24),((1.5,2.0,1.55),(-3.0,7.6,1.45),24.5)]
Q=[(Vector(b)-Vector(a)).to_track_quat('-Z','Y') for a,b,_ in K]
Y=[-k[0][1] for k in K]
def smooth(x):return x*x*(3-2*x)
def cam(f):
    """Even forward travel with a soft start and a long, slow arrival; position is a spline through the anchors."""
    u=f/(N-1);u=.45*(1-(1-u)**2.2)+.55*smooth(u);d=29-31*u       # distance along the approach
    i=next((j for j in range(4) if -K[j+1][0][1]<=d),3);t=min(1,max(0,(Y[i]-d)/(Y[i]-Y[i+1])))
    def g(j):return K[max(0,min(4,j))]
    def her(c):
        def slope(j):
            a,b=max(0,j-1),min(4,j+1);return (Vector(K[b][c])-Vector(K[a][c]))/(Y[a]-Y[b])
        h=Y[i]-Y[i+1];return (2*t**3-3*t*t+1)*Vector(K[i][c])+(t**3-2*t*t+t)*h*slope(i)+(3*t*t-2*t**3)*Vector(K[i+1][c])+(t**3-t*t)*h*slope(i+1)
    lens=K[i][2]+(K[i+1][2]-K[i][2])*smooth(t);return her(0),her(1),lens
fmt=R.image_settings;fmt.media_type='IMAGE';fmt.file_format='JPEG';fmt.quality=95;R.film_transparent=False;cy.samples=A.s
bpy.context.view_layer.use_pass_z=False;cy.max_bounces=5;cy.diffuse_bounces=2;cy.glossy_bounces=2;cy.adaptive_threshold=.06;cy.transparent_max_bounces=12
import time
def go(tag,frames,ev):
    sc.view_settings.exposure=ev
    for f in frames:
        p=f'{A.o}/{tag}_{f:04d}.jpg'
        if os.path.exists(p):continue
        z=time.time();a,b,l=cam(f);C.location=a;C.rotation_euler=(b-a).to_track_quat('-Z','Y').to_euler();C.data.lens=l
        R.filepath=p[:-4]+f'.tmp{os.getpid()}.jpg';bpy.ops.render.render(write_still=True);os.replace(R.filepath,p);print('FRAME',tag,f,round(time.time()-z,1),flush=True)
i,n=map(int,part.split('/'));F=[int(x) for x in test.split(',')] if test else range(i,N,n)
go('dawn',F,.35)
exec(compile(src[cut:],'house.py','exec'),ns)
go('noon',[f for f in F if f>=LIGHT],.6)
