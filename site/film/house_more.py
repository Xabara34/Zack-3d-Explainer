"""Extra stills of home one: three new views and the light study (one camera, five hours). Runs house.py's scene without its anchors."""
import os,sys;here=os.path.dirname(os.path.abspath(__file__));src=open(here+'/house.py').read();i=src.index('# five anchors');exec(compile(src[:i],'house.py','exec'),globals())
sky('industrial_sunset_02_puresky',.8)
cy.diffuse_bounces=2;cy.glossy_bounces=2;cy.adaptive_threshold=.05
bring('decorative_book_set_01',al,(6.5,5.5,F+.77),20,1)
shoot('long_terrace',(-5.6,-14.5,1.35),(5.2,1.5,2.5),24)
shoot('long_kitchen',(4.0,1.2,1.5),(8.2,8.6,1.45),22)
shoot('long_chair',(-1.0,2.6,1.15),(1.1,6.4,.95),32)
shoot('mat_leather',(-.55,3.9,1.25),(.85,5.05,.88),62);shoot('mat_water',(1.6,-11.5,1.15),(-.6,-3.6,-.35),42)
shoot('mat_concrete',(-4.9,-5.6,1.5),(-6.95,-4.1,1.6),50);shoot('mat_walnut',(-.2,5.2,1.6),(1.0,8,1.7),50)
LS=((2.7,.5,1.6),(-.75,8,1.62),20)
def level(k,w,s):
    for l in lamps:l.energy=base[l.name]*k
    warm.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=w;shade.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=s
lamps=list(D.lights);base={l.name:l.energy for l in lamps}
shoot('light_06',*LS)
sun=D.lights.new('sun','SUN');sun.angle=.012;so=link(D.objects.new('sun',sun));area(-1,.3,2.2,12,2.6,1,(.93,.96,1));fill=sc.collection.objects[-1];fill.rotation_euler=(math.radians(90),0,0)
def day(d,e,c,f):so.rotation_euler=Vector(d).to_track_quat('-Z','Y').to_euler();sun.energy=e;sun.color=c;fill.data.energy=f
sky('kloofendal_48d_partly_cloudy_puresky',.75,150);level(.12,1.6,.6)
day((-.95,-1,-.42),5,(1,.80,.56),200);shoot('light_09',*LS,ev=.55)
day((-1.15,-1,-1.0),7.5,(1,.95,.87),430);level(.05,1.0,.4);shoot('light_12',*LS,ev=.55)
sky('belfast_sunset_puresky',.36,150);day((-.42,1,-.24),13,(1,.46,.16),45);fill.data.color=(1,.66,.42);level(.22,3,1.4);shoot('light_17',*LS,ev=.45)
sky('industrial_sunset_02_puresky',.05);day((0,0,-1),0,(1,1,1),0);level(.42,6,4);shoot('light_21',*LS,ev=.2)
