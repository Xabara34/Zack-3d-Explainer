"""AZGARD home three: a fictional penthouse at dusk, with a procedural city."""
import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
import colorsys
stone=tm('stone','smooth_concrete_floor',.25,sat=.1,val=.75,bump=.2)
F=0;H=3.3
box(-8,8,-1,9,-.2,0,stone,0);box(-8,8,-1,9,H,H+.3,wall,0);box(-8,-7.8,-1,9,0,H,wal)
for i in range(22):box(-7.8,-7.72,-1+i*.455,-.555+i*.455,0,H,wal,.006)
box(-7.7,8,8.55,8.6,H-.09,H-.05,warm,0);box(-8,8,8.6,9,H-.25,H,wall,0)
for x0,x1 in((-7.7,-3.8),(-3.8,.1),(.1,4),(4,8)):frame(x0,x1,8.8,0,H-.25)
box(-6.2,2.2,2.6,7.4,0,.025,rug,.01);sofa(-6.0,5.9,.025,4)
al=lambda k:True
bring('modern_coffee_table_01',al,(-3.6,4.5,.025),0,1.25);bring('mid_century_lounge_chair',al,(.9,5.2,.025),-48);bring('ceramic_vase_02',al,(-3.8,4.5,.5),0,.9)
planter(-7.0,8.0,0,.34,.5);planter(6.6,7.9,0,.4,.6)
cyl(-.75,7.3,0,.15,.03,bronze);cyl(-.75,7.3,0,.012,1.45,bronze);cyl(-.75,7.3,1.35,.24,.34,shade,.19)
box(4.2,7.2,4.4,5.5,.70,.76,wal);box(4.5,4.6,4.6,5.3,0,.7,bronze);box(6.8,6.9,4.6,5.3,0,.7,bronze)
for x in(4.9,5.7,6.5):cyl(x,4.95,1.9,.11,.2,shade,.05);cyl(x,4.95,2.05,.005,1.25,bronze)
area(-3,4.5,H-.05,7,3,60,(1,.72,.46));area(5.5,4.5,H-.05,3,3,30,(1,.72,.46))
# city: axis-aligned towers with a window grid lit at random
m=D.materials.new('city');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Base Color'].default_value=(.05,.055,.07,1);b.inputs['Roughness'].default_value=.35
def nd(t,op=None,*v):
    n=N.new(t)
    if op:n.operation=op
    for i,x in enumerate(v):
        if hasattr(x,'links'):L.new(x,n.inputs[i])
        else:n.inputs[i].default_value=x
    return n.outputs[0]
M='ShaderNodeMath';ge=N.new('ShaderNodeNewGeometry');sp=N.new('ShaderNodeSeparateXYZ');L.new(ge.outputs['Position'],sp.inputs[0]);u=nd(M,'DIVIDE',nd(M,'ADD',sp.outputs[0],sp.outputs[1]),1.9);v=nd(M,'DIVIDE',sp.outputs[2],3.3)
cv=N.new('ShaderNodeCombineXYZ');L.new(nd(M,'FLOOR',u),cv.inputs[0]);L.new(nd(M,'FLOOR',v),cv.inputs[1]);wn=N.new('ShaderNodeTexWhiteNoise');L.new(cv.outputs[0],wn.inputs[0])
on=nd(M,'GREATER_THAN',wn.outputs['Value'],.80);fu=nd(M,'FRACT',u);fv=nd(M,'FRACT',v);mask=nd(M,'MULTIPLY',nd(M,'MULTIPLY',nd(M,'GREATER_THAN',fu,.2),nd(M,'GREATER_THAN',fv,.42)),on)
ns=N.new('ShaderNodeSeparateXYZ');L.new(ge.outputs['Normal'],ns.inputs[0]);mask=nd(M,'MULTIPLY',mask,nd(M,'LESS_THAN',ns.outputs[2],.5))
rp=N.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].color=(1,.55,.24,1);rp.color_ramp.elements[1].color=(.8,.88,1,1);rp.color_ramp.elements[1].position=1;rp.color_ramp.elements[0].position=.45;L.new(wn.outputs['Color'],rp.inputs[0]);L.new(rp.outputs[0],b.inputs['Emission Color']);L.new(nd(M,'MULTIPLY',mask,1.1),b.inputs['Emission Strength'])
# aerial haze: distant towers fade toward the horizon colour
hz=N.new('ShaderNodeEmission');hz.inputs[0].default_value=(.42,.27,.27,1);hz.inputs[1].default_value=.42;cd=N.new('ShaderNodeCameraData');fac=nd(M,'SUBTRACT',1.0,nd(M,'EXPONENT',nd(M,'DIVIDE',cd.outputs['View Distance'],-1900.0)));mx=N.new('ShaderNodeMixShader');L.new(fac,mx.inputs[0]);L.new(b.outputs[0],mx.inputs[1]);L.new(hz.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],N['Material Output'].inputs[0])
G=-150
for i in range(900):
    y=random.uniform(110,2600);x=random.uniform(-1,1)*(180+y*.95);core=math.exp(-((x+140)/330)**2-((y-900)/520)**2);h=random.uniform(18,60)+core*random.uniform(20,235)
    if y<330:h=min(h,95)
    a,c=random.uniform(14,34),random.uniform(14,34);box(x-a/2,x+a/2,y-c/2,y+c/2,G,G+h,m,0)
    if h>120 and random.random()<.5:box(x-a/4,x+a/4,y-c/4,y+c/4,G+h,G+h+random.uniform(8,26),m,0)
box(-6000,6000,20,7000,G-1,G,tm('land',col=(.03,.035,.045),rough=.8),0)
sky('belfast_sunset_puresky',.16,180)
shoot('06_dusk_penthouse',(2.9,.9,1.45),(-3.0,8.6,1.62),22,ev=.5)
# further views: the corner glazing, a set dining table, and the reading corner
for x,y,r in((4.9,3.9,180),(6.3,3.9,180),(4.9,6.05,0),(6.3,6.05,0)):bring('modern_arm_chair_01',al,(x,y,0),r)
for y0,y1 in((-1,3.8),(3.8,8.8)):
    for a in((y0,y0+.05,0,H),(y1-.05,y1,0,H),(y0,y1,0,.05),(y0,y1,H-.05,H)):box(7.96,8.04,*a,bronze,.004)
bring('decorative_book_set_01',al,(-4.4,4.4,.5),25,1);bring('ceramic_vase_02',al,(5.75,4.95,.76),0,.8)
shoot('last_dining',(1.6,1.0,1.45),(6.6,8.8,1.5),22,ev=.5)
shoot('last_corner',(3.0,3.0,1.2),(-1.6,8.8,1.35),32,ev=.5)
