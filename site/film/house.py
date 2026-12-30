import bpy,math,random,sys,os,argparse
from mathutils import Vector
p=argparse.ArgumentParser();p.add_argument('--a');p.add_argument('--o');p.add_argument('--t',default='0');p.add_argument('--w',type=int,default=640);p.add_argument('--s',type=int,default=32);p.add_argument('--threads',type=int,default=0);p.add_argument('--hdri',default='qwantani_dusk_2_puresky');p.add_argument('--rot',type=float,default=0);p.add_argument('--sky',type=float,default=.8);p.add_argument('--ev',type=float,default=0);A=p.parse_args()
random.seed(4);bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;D=bpy.data;T=A.a
def link(o): sc.collection.objects.link(o);return o
def tm(name,tex=None,scale=.4,col=None,rough=None,tint=None,bump=.6,metal=0,rot=(0,0,0),sat=1,val=1):
    m=D.materials.new(name);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Metallic'].default_value=metal
    if col:b.inputs['Base Color'].default_value=(*col,1)
    if rough is not None:b.inputs['Roughness'].default_value=rough
    if tex:
        c=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(scale,)*3;mp.inputs['Rotation'].default_value=rot;L.new(c.outputs['Object'],mp.inputs[0])
        def im(s,cs):
            i=N.new('ShaderNodeTexImage');i.image=D.images.load(f'{T}/tex/{tex}_{s}.jpg',check_existing=True);i.image.colorspace_settings.name=cs;i.projection='BOX';i.projection_blend=.1;L.new(mp.outputs[0],i.inputs[0]);return i
        h=N.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=sat;h.inputs['Value'].default_value=val;d=im('d','sRGB');L.new(d.outputs[0],h.inputs['Color']);L.new(h.outputs[0],b.inputs['Base Color'])
        if rough is None:L.new(im('r','Non-Color').outputs[0],b.inputs['Roughness'])
        bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump*.4;bp.inputs['Distance'].default_value=.01;L.new(d.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
    return m
def emit(n,c,s):
    m=D.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=s;return m
conc=tm('conc','concrete_wall_006',.33,sat=.35,val=1.7);slab=tm('slab','smooth_concrete_floor',.3,sat=.15,val=2.1,bump=.3);cedar=tm('cedar','japanese_cedar_planks',.5,sat=.62,val=.8);wal=tm('wal','walnut_veneer',.5,rough=.4,sat=.72,val=1.15);oak=tm('oak','oak_veneer_01',.4,rough=.38,sat=.6,val=1.1);pav=tm('pav','concrete_pavers_02',.3,sat=.5);grs=tm('grs','leafy_grass',.3,val=.55)
bronze=tm('bronze',col=(.045,.032,.024),rough=.35,metal=.9);wall=tm('plaster',col=(.72,.66,.58),rough=.85);rug=tm('rug',col=(.62,.56,.48),rough=1);poolm=tm('poolm',col=(.02,.03,.035),rough=.4);dark=tm('dark',col=(.05,.04,.035),rough=.6)
warm=emit('warm',(1,.62,.3),9);shade=emit('shade',(1,.72,.45),5)
g=D.materials.new('glass');g.use_nodes=True;N=g.node_tree.nodes;L=g.node_tree.links;N.clear();o=N.new('ShaderNodeOutputMaterial');x=N.new('ShaderNodeMixShader');f=N.new('ShaderNodeFresnel');f.inputs[0].default_value=1.5;t=N.new('ShaderNodeBsdfTransparent');t.inputs[0].default_value=(.93,.96,.95,1);gl=N.new('ShaderNodeBsdfGlossy');gl.inputs['Roughness'].default_value=0;L.new(f.outputs[0],x.inputs[0]);L.new(t.outputs[0],x.inputs[1]);L.new(gl.outputs[0],x.inputs[2]);L.new(x.outputs[0],o.inputs[0])
def water(n,sc_,st,c):
    m=D.materials.new(n);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=.02;b.inputs['IOR'].default_value=1.33
    c=N.new('ShaderNodeTexCoord');q=N.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=sc_;q.inputs['Detail'].default_value=3;u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=st;u.inputs['Distance'].default_value=.02;L.new(c.outputs['Object'],q.inputs['Vector']);L.new(q.outputs[0],u.inputs['Height']);L.new(u.outputs[0],b.inputs['Normal']);return m
def box(x0,x1,y0,y1,z0,z1,m,bev=.012):
    v=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)];me=D.meshes.new('b');me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]);me.materials.append(m);ob=link(D.objects.new('b',me))
    if bev:b=ob.modifiers.new('b','BEVEL');b.width=min(bev,.3*min(x1-x0,y1-y0,z1-z0));b.segments=2
    return ob
def pane(x0,x1,y,z0,z1):  # single-sheet glazing
    me=D.meshes.new('p');me.from_pydata([(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)],[],[(0,1,2,3)]);me.materials.append(g);return link(D.objects.new('p',me))
def cyl(x,y,z,r,h,m,r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=64,radius1=r,radius2=r if r2 is None else r2,depth=h,location=(x,y,z+h/2));ob=bpy.context.object;ob.data.materials.append(m)
    for q in ob.data.polygons:q.use_smooth=len(q.vertices)==4
    return ob
# site
box(-90,90,-60,-20.6,-1,.1,grs,0);box(-90,-7.4,-20.6,24,-1,.1,grs,0);box(6.4,90,-20.6,24,-1,.1,grs,0);box(-7.4,6.4,8,24,-1,.1,grs,0)
sea=box(-3000,3000,24.5,5000,-13,-12,water('sea',.25,.9,(.01,.03,.04)),0)
box(-7.4,6.4,-20.6,-3,-1,-.6,poolm,0);box(-7,6,-20.2,-3.4,-.6,.12,water('pool',1.1,.10,(.008,.014,.016)),0)
for a in((-7.4,-7,-20.6,-3),(6,6.4,-20.6,-3),(-7.4,6.4,-20.6,-20.2),(-7.4,6.4,-3.4,-3)):box(*a,-.6,.2,slab)
box(-13,14,-3,9.5,-.5,.3,pav);box(6.4,9.2,-22,-3,-.3,.17,pav)
# ground floor
box(-7,9,.05,8,.3,.33,oak,0);box(-7.6,-7,-6.5,9.2,0,3.5,conc);box(9,9.5,-1.2,8.3,.3,3.5,conc)
for i in range(20):
    a=-7+i*.45
    box(a,a+.44,8,8.12,.33,3.42,wal,.006)
box(-7,2,8.12,8.4,.3,3.5,conc)
box(-9,11.5,-3.4,9.6,3.5,3.95,slab,.02);box(-7,9,-3.2,0,3.42,3.5,cedar,0);box(-7,9,0,8.1,3.42,3.5,wall,0)
def frame(x0,x1,y,z0,z1,w=.05):
    box(x0,x0+w,y-.04,y+.04,z0,z1,bronze,.004);box(x1-w,x1,y-.04,y+.04,z0,z1,bronze,.004);box(x0,x1,y-.04,y+.04,z0,z0+w,bronze,.004);box(x0,x1,y-.04,y+.04,z1-w,z1,bronze,.004);pane(x0+w,x1-w,y,z0+w,z1-w)
E=[-7,-4,-1,2.2,5.5,9]
frame(-7,-4,0,.33,3.42);frame(-4,-1,0,.33,3.42);frame(-3.9,-.95,.1,.33,3.42);frame(5.5,9,0,.33,3.42);frame(5.6,8.95,.1,.33,3.42)   # -1..5.5 stands open
frame(2,5.5,8.1,.33,3.42);frame(5.5,9,8.1,.33,3.42)
# upper volume, slid sideways
X0,X1,Y0,Y1=1.2,13.6,-2.6,7;box(X0,X1,Y0,Y1,3.95,4.2,cedar);box(X0,X1,Y0,Y1,6.9,7.2,cedar);box(X0,X0+.25,Y0,Y1,4.2,6.9,cedar);box(X1-.25,X1,Y0,Y1,4.2,6.9,cedar);box(X0+.25,X1-.25,Y1-.2,Y1,4.2,6.9,wal);box(X0+.25,X1-.25,Y0+1.2,Y1-.2,6.82,6.9,wall,0)
w=(X1-X0-.5)/4
for i in range(4):frame(X0+.25+i*w,X0+.25+(i+1)*w,Y0+1.2,4.2,6.9)
for i in range(12):box(X1-.45-i*.16,X1-.38-i*.16,Y0+.25,Y0+.4,4.2,6.9,cedar,.004)
box(X0+.3,X1-.3,Y1-.35,Y1-.3,6.72,6.76,warm,0);box(X0+1,X0+3.2,3,5,4.2,4.75,rug,.05)
# living room
def bring(n,keep,loc,rz=0,s=1):
    with D.libraries.load(f'{T}/{n}/{n}.blend') as(a,b):b.objects=[k for k in a.objects if keep(k)]
    es=D.objects.new(n,None);link(es);es.location=loc;es.rotation_euler[2]=math.radians(rz);es.scale=(s,)*3
    for ob in b.objects:
        if ob.type!='MESH':continue
        link(ob)
        if ob.parent is None or ob.parent not in b.objects[:]:ob.parent=es;ob.matrix_parent_inverse.identity()
    return b.objects
al=lambda k:True;F=.33
box(-6,1.6,2.6,6.9,F,F+.025,rug,.01)

linen=tm('linen',col=(.60,.55,.47),rough=.95);cush=tm('cush',col=(.20,.13,.085),rough=.95);cush2=tm('cush2',col=(.42,.36,.29),rough=.95)
def soft(x0,x1,y0,y1,z0,z1,m,b=.07,tilt=0):
    ob=box(0,x1-x0,0,y1-y0,0,z1-z0,m,b);ob.modifiers['b'].segments=5;ob.location=(x0,y0,z0);ob.rotation_euler[0]=math.radians(tilt)
    ob.modifiers['b'].width=b
    for q in ob.data.polygons:q.use_smooth=True
SY=6.0
box(-4.2,-1.05,SY+.1,SY+.92,F+.02,F+.15,dark);soft(-4.35,-.9,SY,SY+1.02,F+.12,F+.30,linen,.05)
for i in range(3):
    a=-4.13+i*1.005;soft(a,a+.995,SY-.02,SY+.76,F+.29,F+.48,linen,.075);soft(a+.01,a+.985,SY+.70,SY+.92,F+.46,F+.86,linen,.09,-8)
for a in(-4.35,-1.12):soft(a,a+.22,SY,SY+1.0,F+.14,F+.64,linen,.06)
soft(-4.05,-3.55,SY+.52,SY+.67,F+.49,F+.92,cush,.065,-16);soft(-3.62,-3.18,SY+.48,SY+.62,F+.49,F+.86,cush2,.06,-18);soft(-1.72,-1.2,SY+.52,SY+.67,F+.49,F+.92,cush,.065,-16)
bring('modern_coffee_table_02',al,(-2.4,4.6,F+.02));bring('mid_century_lounge_chair',al,(.75,5.0,F+.02),-62);bring('modern_arm_chair_01',al,(-5.3,4.5,F+.02),70)
bring('ceramic_vase_02',al,(-2.6,4.7,F+.4),0,1);bring('potted_plant_01',al,(-6.4,7.3,F),0,1.7);bring('potted_plant_01',al,(8.3,1,F),40,1.6)
box(-3.6,-1.6,7.94,8,1.75,2.95,dark,.01);box(-3.52,-1.68,7.92,7.95,1.83,2.87,wall,.004);box(-2.9,-2.35,7.9,7.93,1.83,2.6,wal,.004);box(-2.3,-1.95,7.9,7.93,2.1,2.87,bronze,.004)
cyl(-.55,7.1,F,.15,.03,bronze);cyl(-.55,7.1,F,.012,1.45,bronze);cyl(-.55,7.1,F+1.35,.24,.34,shade,.19)
box(-7,2,7.86,7.9,3.36,3.4,warm,0)                             # wall-wash strip
box(6,8.6,5,6,F,F+.72,wal);box(5.9,8.7,4.9,6.1,F+.72,F+.77,slab)  # island
for x in(6.5,7.3,8.1):cyl(x,5.5,2.05,.09,.2,shade,.05);cyl(x,5.5,2.2,.005,1.22,bronze)
def area(x,y,z,sx,sy,e,c=(1,.66,.38),spread=140):
    l=D.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=e;l.color=c;l.spread=math.radians(spread);o=link(D.objects.new('a',l));o.location=(x,y,z);o.visible_camera=False;o.visible_glossy=False
area(-2.6,4.6,3.38,7,3,210,(1,.76,.54));area(6.5,4,3.38,3.5,4,130,(1,.76,.54));area(-1,7.7,3.35,8,.1,60);area(7,2.5,6.75,10,5,150);area(1,-1.8,3.4,14,.3,35)
# planting
def meshes(n,keep):
    with D.libraries.load(f'{T}/{n}/{n}.blend') as(a,b):b.objects=[k for k in a.objects if keep(k)]
    return [o for o in b.objects if o.type=='MESH']
def put(ob,x,y,z,s,rz=None):
    n=link(D.objects.new('i',ob.data));n.location=(x,y,z);n.scale=(s,)*3;n.rotation_euler=(ob.rotation_euler[0],ob.rotation_euler[1],random.random()*6.28 if rz is None else rz)
gm=meshes('grass_medium_02',lambda k:k in['grass_medium_02_'+c for c in'abcde'])
def free(x,y):return not(-7.7<x<9.5 and -20.8<y<-2.9) and not(6.2<x<9.5 and -22.2<y<-3) and not(-13.1<x<14.1 and -3.1<y<9.6)
n=0
while n<9000:
    x=random.uniform(-26,26);y=random.uniform(-34,22)
    if n%2:x=random.uniform(-15,18);y=random.uniform(-27,-20.7)
    if free(x,y):put(random.choice(gm),x,y,.08,random.uniform(.9,1.9));n+=1
it=meshes('island_tree_02',lambda k:k=='island_tree_02_LOD1')
for x,y,s,r in((-11,-6.5,1.5,1),(-16,4,2,3),(17.5,2,1.9,4.6),(-22,-9,2.2,2),(21,-10,1.7,.6)):
    for o in it:put(o,x,y,0,s,r)
bl=meshes('boulder_01',lambda k:k.endswith('LOD2'))
for x,y,s in((-9,-9,.9),(-9.6,-10.6,.5),(10.6,-7,.8),(11.5,-5.6,.45),(-8.8,-16,.7),(10.4,-15,1)):put(bl[0],x,y,-.05,s)
# sky
W=D.worlds.new('w');sc.world=W;W.use_nodes=True;N=W.node_tree.nodes;L=W.node_tree.links;e=N.new('ShaderNodeTexEnvironment');e.image=D.images.load(f'{T}/hdri/{A.hdri}.exr');c=N.new('ShaderNodeTexCoord');m=N.new('ShaderNodeMapping');m.inputs['Rotation'].default_value[2]=math.radians(A.rot);L.new(c.outputs['Generated'],m.inputs[0]);L.new(m.outputs[0],e.inputs[0]);L.new(e.outputs[0],N['Background'].inputs[0]);N['Background'].inputs[1].default_value=A.sky
# one continuous camera move, t in 0..1
K=[(0,(3.6,-25,1.25),(1.2,0,2.9)),(.35,(2.6,-14,1.3),(1.0,2,2.5)),(.62,(2.1,-4.5,1.55),(.2,6,1.9)),(.8,(1.9,.2,1.6),(-1.2,7.5,1.6)),(1,(1.5,2.0,1.55),(-3.0,7.6,1.42))]
def cam(t):
    ks=[k[0] for k in K];i=max(0,min(len(K)-2,sum(t>=k for k in ks)-1));P=[K[max(0,min(len(K)-1,j))] for j in(i-1,i,i+1,i+2)];u=(t-ks[i])/(ks[i+1]-ks[i]);h=ks[i+1]-ks[i];out=[]
    for c in(1,2):
        a,b,c_,d=[Vector(q[c]) for q in P];m0=(c_-a)/max(P[2][0]-P[0][0],1e-6)*h;m1=(d-b)/max(P[3][0]-P[1][0],1e-6)*h
        out.append((2*u**3-3*u*u+1)*b+(u**3-2*u*u+u)*m0+(-2*u**3+3*u*u)*c_+(u**3-u*u)*m1)
    return out
C=link(D.objects.new('c',D.cameras.new('c')));C.data.lens=26;C.data.clip_end=9000;sc.camera=C
R=sc.render;R.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=A.s;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=7;cy.diffuse_bounces=3;cy.glossy_bounces=3;cy.transparent_max_bounces=16;cy.sample_clamp_indirect=4;cy.caustics_reflective=cy.caustics_refractive=False;cy.use_light_tree=True
R.use_persistent_data=True;R.resolution_x=A.w;R.resolution_y=A.w*9//16
if A.threads:R.threads_mode='FIXED';R.threads=A.threads
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=A.ev;R.image_settings.file_format='PNG'
import time
for t in A.t.split(','):
    a,b=cam(float(t));C.location=a;C.rotation_euler=(b-a).to_track_quat('-Z','Y').to_euler();R.filepath=f'{A.o}_{float(t):.4f}.png';z=time.time();bpy.ops.render.render(write_still=True);print('DONE',t,round(time.time()-z,1),flush=True)
