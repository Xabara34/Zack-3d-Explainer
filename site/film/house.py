"""Halflight home one: a fictional coastal house."""
import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *

# site
from mathutils import noise
def ground(x,y):
    """Flat around the house, rolling dunes to the sides, falling away to the sea."""
    side=max(0,abs(x-1)-19)/22;d=min(1,side)**1.4*(2.6+2.2*noise.noise((x*.045,y*.05,3)))+.5*min(1,side*2)*noise.noise((x*.16,y*.16,7))
    return .1+max(-.3,d)-max(0,(y-(19+3*noise.noise((x*.08,0,1))))/7)**2*2
nx,ny=190,120;vs=[];fs=[]
for j in range(ny+1):
    for i in range(nx+1):
        x=-95+i;y=-62+j*.8;vs.append((x,y,-1.2 if -7.4<x<6.4 and -20.6<y<-3 else ground(x,y)))
for j in range(ny):
    for i in range(nx):
        k=j*(nx+1)+i;fs.append((k,k+1,k+nx+2,k+nx+1))
me=D.meshes.new('ground');me.from_pydata(vs,[],fs);me.materials.append(grs);link(D.objects.new('ground',me))
for q in me.polygons:q.use_smooth=True
box(-8.4,-7.4,-21.6,-3,-1,.115,grs,0);box(6.4,7.4,-21.6,-3,-1,.115,grs,0);box(-8.4,7.4,-21.6,-20.6,-1,.115,grs,0)
def ridge(y,x0,x1,h,seed,m):   # far headlands across the bay, paler with distance
    n=160;v=[];f=[]
    for i in range(n+1):
        u=i/n;x=x0+(x1-x0)*u;e=min(1,u*4,(1-u)*4)**.8;z=h*e*(.62+.55*noise.noise((u*3.1,seed,0))+.16*noise.noise((u*13,seed,2))+.05*noise.noise((u*40,seed,4)));v+=[(x,y,-13),(x,y,-12+max(0,z))]
    for i in range(n):f.append((2*i,2*i+2,2*i+3,2*i+1))
    me=D.meshes.new('r');me.from_pydata(v,[],f);me.materials.append(m);link(D.objects.new('r',me))
far1=tm('far1',col=(.20,.25,.30),rough=1);far2=tm('far2',col=(.30,.36,.42),rough=1)
ridge(2600,-2600,900,230,5,far2);ridge(1500,300,2100,120,9,far1);ridge(1300,-1900,-420,95,2,far1)
sea=box(-4000,4000,24.5,6000,-13,-12,water('sea',.25,.9,(.01,.03,.04)),0)
box(-7.4,6.4,-20.6,-3,-1,-.6,poolm,0);box(-7,6,-20.2,-3.4,-.6,.12,water('pool',1.1,.10,(.008,.014,.016)),0)
for a in((-7.4,-7,-20.2,-3.4),(6,6.4,-20.2,-3.4),(-7.4,6.4,-20.6,-20.2),(-7.4,6.4,-3.4,-3)):box(*a,-.6,.2,slab)
box(-13,14,-3,9.5,-.5,.3,pav);box(6.4,9.2,-22,-3,-.3,.17,pav)
# ground floor
box(-7,9,.05,8,.3,.33,oak,0);box(-7.62,-6.98,-6.5,9.2,0,3.5,conc);box(9,9.5,-1.2,8.3,.3,3.5,conc)
for i in range(20):
    a=-7+i*.45
    box(a,a+.44,8,8.12,.33,3.42,wal,.006)
box(-7,2,8.12,8.4,.3,3.5,conc)
box(-9,11.5,-3.4,9.6,3.5,3.95,slab,.02);box(-7,9,-3.2,0,3.42,3.5,cedar,0);box(-7,9,0,8.1,3.42,3.5,wall,0)
E=[-7,-4,-1,2.2,5.5,9]
frame(-7,-4,0,.33,3.42);frame(-4,-1,0,.33,3.42);frame(-3.9,-.95,.1,.33,3.42);frame(5.5,9,0,.33,3.42);frame(5.6,8.95,.1,.33,3.42)   # -1..5.5 stands open
frame(2,5.5,8.1,.33,3.42);frame(5.5,9,8.1,.33,3.42)
# upper volume, slid sideways
X0,X1,Y0,Y1=1.2,13.6,-2.6,7;box(X0,X1,Y0,Y1,3.95,4.2,cedar);box(X0,X1,Y0,Y1,6.9,7.2,cedar);box(X0,X0+.25,Y0,Y1,4.2,6.9,cedar);box(X1-.25,X1,Y0,Y1,4.2,6.9,cedar);box(X0+.25,X1-.25,Y1-.2,Y1,4.2,6.9,wal);box(X0+.25,X1-.25,Y0+1.2,Y1-.2,6.82,6.9,wall,0)
w=(X1-X0-.5)/4
for i in range(4):frame(X0+.25+i*w,X0+.25+(i+1)*w,Y0+1.2,4.2,6.9)
for i in range(12):box(X1-.45-i*.16,X1-.38-i*.16,Y0+.25,Y0+.4,4.2,6.9,cedar,.004)
box(X0+.3,X1-.3,Y1-.35,Y1-.3,6.72,6.76,warm,0);box(X0+1,X0+3.2,3,5,4.2,4.75,rug,.05)
al=lambda k:True;F=.33
box(-6,1.6,2.6,6.9,F,F+.025,rug,.01)

sofa(-4.35,6.0,F+.02)
bring('modern_coffee_table_02',al,(-2.4,4.6,F+.02));bring('mid_century_lounge_chair',al,(.75,5.0,F+.02),-62);bring('modern_arm_chair_01',al,(-5.3,4.5,F+.02),70)
bring('ceramic_vase_02',al,(-2.6,4.7,F+.4),0,1);planter(-6.35,7.3,F);planter(8.3,1,F)
box(-3.6,-1.6,7.94,8,1.75,2.95,dark,.01);box(-3.52,-1.68,7.92,7.95,1.83,2.87,wall,.004);box(-2.9,-2.35,7.9,7.93,1.83,2.6,wal,.004);box(-2.3,-1.95,7.9,7.93,2.1,2.87,bronze,.004)
cyl(-.55,7.1,F,.15,.03,bronze);cyl(-.55,7.1,F,.012,1.45,bronze);cyl(-.55,7.1,F+1.35,.24,.34,shade,.19)
box(-7,2,7.86,7.9,3.36,3.4,warm,0)                             # wall-wash strip
box(6,8.6,5,6,F,F+.72,wal);box(5.9,8.7,4.9,6.1,F+.72,F+.77,slab)  # island
for x in(6.5,7.3,8.1):cyl(x,5.5,2.05,.09,.2,shade,.05);cyl(x,5.5,2.2,.005,1.22,bronze)
area(-2.6,4.6,3.38,7,3,210,(1,.76,.54));area(6.5,4,3.38,3.5,4,130,(1,.76,.54));area(-1,7.7,3.35,8,.1,60);area(7,2.5,6.75,10,5,150);area(1,-1.8,3.4,14,.3,35)
# planting
gm=meshes('grass_medium_02',lambda k:k in['grass_medium_02_'+c for c in'abcde'])
def free(x,y):return not(-7.7<x<9.5 and -20.8<y<-2.9) and not(6.2<x<9.5 and -22.2<y<-3) and not(-13.1<x<14.1 and -3.1<y<9.6)
n=0
while n<11000:
    x=random.uniform(-42,44);y=random.uniform(-34,24)
    if n%2:x=random.uniform(-15,18);y=random.uniform(-32,-20.7)
    if free(x,y):put(random.choice(gm),x,y,ground(x,y)-.02,random.uniform(.9,1.9));n+=1
it=meshes('island_tree_02',lambda k:k=='island_tree_02_LOD1')
for x,y,s,r in((-11,-6.5,1.5,1),(-16,4,2,3),(17.5,2,1.9,4.6),(-22,-9,2.2,2),(21,-10,1.7,.6)):
    for o in it:put(o,x,y,0,s,r)
bl=meshes('boulder_01',lambda k:k.endswith('LOD2'))
for x,y,s in((-9,-9,.9),(-9.6,-10.6,.5),(10.6,-7,.8),(11.5,-5.6,.45),(-8.8,-16,.7),(10.4,-15,1)):put(bl[0],x,y,-.05,s)
sh=meshes('shrub_03',lambda k:k.endswith('LOD1'))
for i in range(420):
    x=random.uniform(-40,42);y=random.uniform(-20,23)
    if free(x,y) and not -12<x<13:put(random.choice(sh),x,y,ground(x,y)-.03,random.uniform(2.2,4.5))
for x,y,s,r in((-31,9,2.2,2.6),(-38,-3,2.4,.4),(30,8,2,5.2),(37,-2,2.5,1.7),(25,16,1.6,3.3)):
    for o in it:put(o,x,y,ground(x,y)-.1,s,r)
rk=meshes('coast_land_rocks_02',lambda k:k.endswith('LOD3'))
for x,y,s,r in((-19,15,1,.4),(20,18,1.1,2.8),(-30,18,1.3,1.2)):put(rk[0],x,y,ground(x,y)-.25,s,r)

# five anchors on one camera path
sky('industrial_sunset_02_puresky',.8)
shoot('01_pool_dawn',(3.6,-29,1.25),(1.2,0,6.4),26,matte=True)
shoot('02_pool_approach',(2.9,-13,1.35),(1.0,0,3.3),matte=True)
shoot('03_threshold_glass',(2.1,-3.8,1.55),(.1,6,1.95))
shoot('04_living_entry',(1.9,.5,1.6),(-1.3,7.5,1.62))
# same room in daylight: lamps down, sun raking in through the sea-side glass
sky('kloofendal_48d_partly_cloudy_puresky',.9,150)
for l in D.lights:l.energy*=.10
warm.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=1.2;shade.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.5
sun=D.lights.new('sun','SUN');sun.energy=7;sun.angle=.01;sun.color=(1,.93,.82);so=link(D.objects.new('sun',sun));so.rotation_euler=(Vector((-1.15,-1,-.6))).to_track_quat('-Z','Y').to_euler()
area(-1,.3,2.2,12,2.6,420,(.93,.96,1));bpy.context.object;sc.collection.objects[-1].rotation_euler=(math.radians(90),0,0)   # soft skylight from the open front
shoot('05_interior_midday',(1.5,2.0,1.55),(-3.0,7.6,1.45),ev=.6)
