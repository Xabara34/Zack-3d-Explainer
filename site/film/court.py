"""AZGARD home two: a fictional walled house around one open court, at noon."""
import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
lime=tm('lime','concrete_wall_006',.22,sat=.5,val=2.7,bump=.35);pale=tm('pale','smooth_concrete_floor',.28,sat=.55,val=2.5,bump=.3);grav=tm('grav',col=(.30,.24,.17),rough=1)
al=lambda k:True;F=.12
def frx(x,y0,y1,z0,z1,w=.05):   # glazing in the other direction
    for a in((y0,y0+w,z0,z1),(y1-w,y1,z0,z1),(y0,y1,z0,z0+w),(y0,y1,z1-w,z1)):box(x-.04,x+.04,*a,bronze,.004)
    me=D.meshes.new('p');me.from_pydata([(x,y0+w,z0+w),(x,y1-w,z0+w),(x,y1-w,z1-w),(x,y0+w,z1-w)],[],[(0,1,2,3)]);me.materials.append(g);link(D.objects.new('p',me))
box(-90,90,-80,100,-.4,0,grav,0)
for a in((-14,-4.7,-7,21),(-1.3,14,-7,21),(-4.7,-1.3,-7,1.3),(-4.7,-1.3,10.7,21)):box(*a,-.3,F,pale,0)
for a in((-4.7,-4.5,1.3,10.7),(-1.5,-1.3,1.3,10.7),(-4.5,-1.5,1.3,1.5),(-4.5,-1.5,10.5,10.7)):box(*a,-.5,F+.05,lime,.01)
# court floor: large stone flags with open joints; a long basin and a round tree well
for i in range(8):
    for j in range(8):
        x,y=-6+i*1.5,j*1.5
        if i in(1,2) and 1<=j<=6:continue
        box(x+.006,x+1.494,y+.006,y+1.494,F-.1,F+.03,pale,.008)
box(-4.5,-1.5,1.5,10.5,-.5,-.1,poolm,0);box(-4.5,-1.5,1.5,10.5,-.4,F-.02,water('pool',1.3,.12,(.02,.05,.055)),0)
cyl(2.9,7.2,F,1.15,.42,pale);cyl(2.9,7.2,F+.4,1.05,.04,soil)
for o in meshes('island_tree_02',lambda k:k=='island_tree_02_LOD1'):put(o,2.9,7.2,F+.3,.95,2.1)
gm=meshes('grass_medium_02',lambda k:k in['grass_medium_02_'+c for c in'abcde'])
for i in range(46):
    r=random.uniform(.2,.95);t=random.random()*6.28;put(random.choice(gm),2.9+r*math.cos(t),7.2+r*math.sin(t),F+.42,random.uniform(.5,1))
# roof ring: deep, thin-edged slab over a gallery on slim columns
H=3.15
for a in((-14.15,14.15,-7.15,0),(-14.15,14.15,12,21.15),(-14.15,-6,0,12),(6,14.15,0,12)):box(*a,H,H+.42,lime,.02)
for a in((-14,14,-7,-.02),(-14,14,12.02,21),(-14,-6.02,-.02,12.02),(6.02,14,-.02,12.02)):box(*a,H-.05,H-.005,cedar,0)
for i in range(5):
    p=-5.8+i*2.9
    for x,y in((p,-.35),(p,12.35)):cyl(x,y,F,.075,H-.05-F,lime)
for i in range(1,4):
    p=-.35+i*3.175
    for x in(-6.35,6.35):cyl(x,p,F,.075,H-.05-F,lime)
# rooms: glass set back 2.4 m from the court; blind outer walls
for a in((-14,-13.6,-7,21),(13.6,14,-7,21),(-14,14,20.6,21),(-14,-2,-7,-6.6),(2,14,-7,-6.6)):box(*a,0,H-.001,lime,.02)
for i in range(4):
    x=-8.4+i*4.2
    if i!=2:frame(x,x+4.2,14.4,F,H-.05)
frame(4.3,8.4,14.5,F,H-.05)
for i in range(3):
    y=-2.4+i*5.6;frx(8.4,y,y+5.6,F,H-.05);frx(-8.4,y,y+5.6,F,H-.05)
box(-8.4,8.4,14.4,20.6,F,F+.03,oak,0);box(-13.6,-8.4,-2.4,14.4,F,F+.03,oak,0);box(8.4,13.6,-2.4,14.4,F,F+.03,oak,0)
for i in range(37):a=-8.4+i*.455;box(a,a+.445,20.45,20.58,F,H-.05,wal,.006)
box(-8.4,-8.1,14.4,20.6,F,H,lime);box(8.1,8.4,14.4,20.6,F,H,lime)
for i in range(37):a=-2.4+i*.455;box(13.45,13.58,a,a+.445,F,H-.05,wal,.006)
box(-4.6,2.4,15.4,19.6,F+.03,F+.055,rug,.01);sofa(-3.1,18.2,F+.05,4);bring('modern_coffee_table_01',al,(-.9,16.8,F+.055),0,1.2);bring('mid_century_lounge_chair',al,(3.4,17.2,F+.055),-70);bring('modern_arm_chair_01',al,(-4.4,16.4,F+.055),75)
bring('ceramic_vase_02',al,(-1.1,16.8,F+.5),0,1);planter(6.9,19.6,F);planter(-7.2,15.3,F)
cyl(2.2,19.3,F,.15,.03,bronze);cyl(2.2,19.3,F,.012,1.45,bronze);cyl(2.2,19.3,F+1.35,.24,.34,shade,.19)
box(10.1,12.4,3.6,7.8,F+.72,F+.78,wal);box(10.9,11.6,4.2,4.3,F,F+.72,bronze);box(10.9,11.6,7.1,7.2,F,F+.72,bronze)
for y in(4.3,5.7,7.1):cyl(11.25,y,2.0,.11,.2,shade,.05);cyl(11.25,y,2.15,.005,.95,bronze)
for y in(4.5,5.8,7.0):bring('modern_arm_chair_01',al,(9.5,y,F+.03),90)
box(-8.1,8.1,20.38,20.42,H-.14,H-.10,warm,0)
area(0,17.5,H-.1,14,4,160,(1,.80,.60));area(11,6,H-.1,4,12,110,(1,.80,.60));area(-11,6,H-.1,4,12,110,(1,.80,.60));area(0,13.2,H-.1,14,1.6,30);area(0,-3,H-.1,14,4,40)
# outside the walls: dry garden
it=meshes('island_tree_02',lambda k:k=='island_tree_02_LOD1');sh=meshes('shrub_03',lambda k:k.endswith('LOD1'))
for x,y,s,r in((-22,2,1.9,1),(-19,25,2.2,3),(22,14,2,4.6),(20,-12,1.7,2),(3,33,2.1,.4),(-30,16,2.2,2.6),(31,30,2.3,5),(-9,36,1.8,1.2),(38,2,2,2),(16,40,2.2,3)):
    for o in it:put(o,x,y,0,s,r)
n=0
while n<5200:
    x,y=random.uniform(-42,42),random.uniform(-26,55)
    if not(-15<x<15 and -8<y<22):put(random.choice(sh if n%4==0 else gm),x,y,-.02,random.uniform(1.6,3.6));n+=1
sky('kloofendal_48d_partly_cloudy_puresky',.8,40)
s_=D.lights.new('sun','SUN');s_.energy=6.5;s_.angle=.009;s_.color=(1,.95,.86);so=link(D.objects.new('sun',s_));so.rotation_euler=Vector((.42,.52,-1)).to_track_quat('-Z','Y').to_euler()
shoot('court_noon',(1.45,-1.7,1.6),(-.9,12,2.0),20,ev=.05)
shoot('court_above',(-21,-27,10.5),(.4,6.5,1.2),30,ev=-.35)
shoot('court_living',(6.2,19.3,1.55),(-2.2,8.2,1.35),20,ev=.35)
shoot('court_shade',(-5.2,.9,1.35),(2.2,9.2,1.6),30,ev=-.2)
shoot('mat_cedar',(-1.6,2.2,1.5),(-3.4,-.35,2.6),60,ev=1.0);shoot('mat_stone',(.6,3.6,1.7),(2.0,6.2,.15),42,ev=-.2)
