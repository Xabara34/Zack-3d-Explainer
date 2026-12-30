"""Shared Blender helpers: materials, geometry, imports, sky and anchor-still rendering."""
import bpy,math,random,sys,os,argparse
from mathutils import Vector
p=argparse.ArgumentParser()
p.add_argument('--a',help='assets folder');p.add_argument('--o',help='output folder');p.add_argument('--only',default='',help='comma list of shot names')
p.add_argument('--w',type=int,default=1920);p.add_argument('--s',type=int,default=64);p.add_argument('--depth',action='store_true',help='write clean depth by ray casting, no render');p.add_argument('--threads',type=int,default=0);A=p.parse_args()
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
def frame(x0,x1,y,z0,z1,w=.05):
    box(x0,x0+w,y-.04,y+.04,z0,z1,bronze,.004);box(x1-w,x1,y-.04,y+.04,z0,z1,bronze,.004);box(x0,x1,y-.04,y+.04,z0,z0+w,bronze,.004);box(x0,x1,y-.04,y+.04,z1-w,z1,bronze,.004);pane(x0+w,x1-w,y,z0+w,z1-w)
def bring(n,keep,loc,rz=0,s=1):
    with D.libraries.load(f'{T}/{n}/{n}.blend') as(a,b):b.objects=[k for k in a.objects if keep(k)]
    es=D.objects.new(n,None);link(es);es.location=loc;es.rotation_euler[2]=math.radians(rz);es.scale=(s,)*3
    for ob in b.objects:
        if ob.type!='MESH':continue
        link(ob)
        if ob.parent is None or ob.parent not in b.objects[:]:ob.parent=es;ob.matrix_parent_inverse.identity()
    return b.objects
def area(x,y,z,sx,sy,e,c=(1,.66,.38),spread=140):
    l=D.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=e;l.color=c;l.spread=math.radians(spread);o=link(D.objects.new('a',l));o.location=(x,y,z);o.visible_camera=False;o.visible_glossy=False
def meshes(n,keep):
    with D.libraries.load(f'{T}/{n}/{n}.blend') as(a,b):b.objects=[k for k in a.objects if keep(k)]
    return [o for o in b.objects if o.type=='MESH']
def put(ob,x,y,z,s,rz=None):
    n=link(D.objects.new('i',ob.data));n.location=(x,y,z);n.scale=(s,)*3;n.rotation_euler=(ob.rotation_euler[0],ob.rotation_euler[1],random.random()*6.28 if rz is None else rz)
linen=tm('linen',col=(.60,.55,.47),rough=.95);cush=tm('cush',col=(.20,.13,.085),rough=.95);cush2=tm('cush2',col=(.42,.36,.29),rough=.95)
def soft(x0,x1,y0,y1,z0,z1,m,b=.07,tilt=0):
    ob=box(0,x1-x0,0,y1-y0,0,z1-z0,m,b);ob.modifiers['b'].segments=5;ob.location=(x0,y0,z0);ob.rotation_euler[0]=math.radians(tilt)
    ob.modifiers['b'].width=b
    for q in ob.data.polygons:q.use_smooth=True

def planter(x,y,z,r=.36,h=.5):
    """Dark cast planter with the CC0 plant, in place of the asset's terracotta pot."""
    cyl(x,y,z,r*.86,h,dark,r);cyl(x,y,z+h-.03,r*.93,.035,soil)
    bring('potted_plant_01',lambda k:'stem' in k or 'leaves' in k,(x,y,z+h-.83),0,1.6)
soil=tm('soil',col=(.03,.022,.016),rough=1)
def sofa(x,SY,F,n=3):
    """Low linen sofa facing -Y. The seat rail sits behind the arm fronts: sharing their plane caused the black mark."""
    w=.44+n*1.005;box(x+.15,x+w-.15,SY+.12,SY+.92,F,F+.13,dark);soft(x+.12,x+w-.12,SY+.03,SY+.98,F+.12,F+.30,linen,.04)
    for i in range(n):
        a=x+.22+i*1.005;soft(a,a+.995,SY-.02,SY+.76,F+.29,F+.48,linen,.075);soft(a+.01,a+.985,SY+.70,SY+.92,F+.46,F+.86,linen,.09,-8)
    for a in(x,x+w-.22):soft(a,a+.22,SY,SY+1.0,F+.10,F+.64,linen,.06)
    soft(x+.3,x+.8,SY+.52,SY+.67,F+.49,F+.92,cush,.065,-16);soft(x+.73,x+1.17,SY+.48,SY+.62,F+.49,F+.86,cush2,.06,-18);soft(x+w-.82,x+w-.3,SY+.52,SY+.67,F+.49,F+.92,cush,.065,-16)
W=D.worlds.new('w');sc.world=W;W.use_nodes=True;_N=W.node_tree.nodes;_L=W.node_tree.links;_e=_N.new('ShaderNodeTexEnvironment');_c=_N.new('ShaderNodeTexCoord');_m=_N.new('ShaderNodeMapping');_L.new(_c.outputs['Generated'],_m.inputs[0]);_L.new(_m.outputs[0],_e.inputs[0]);_L.new(_e.outputs[0],_N['Background'].inputs[0])
def sky(h,strength,rot=0):
    _e.image=D.images.load(f'{T}/hdri/{h}.exr',check_existing=True);_m.inputs['Rotation'].default_value[2]=math.radians(rot);_N['Background'].inputs[1].default_value=strength
C=link(D.objects.new('c',D.cameras.new('c')));C.data.lens=26;C.data.clip_end=9000;sc.camera=C
R=sc.render;R.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=A.s;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=7;cy.diffuse_bounces=3;cy.glossy_bounces=3;cy.transparent_max_bounces=16;cy.sample_clamp_indirect=4;cy.caustics_reflective=cy.caustics_refractive=False;cy.use_light_tree=True
R.use_persistent_data=True;R.resolution_x=A.w;R.resolution_y=A.w*9//16;bpy.context.view_layer.use_pass_z=True
if A.threads:R.threads_mode='FIXED';R.threads=A.threads
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';
import time,json
_cast={}
def _skip(ob):
    """Out of the depth map: clear glass (upstairs panes stay, as a flat face) and thin lamps, which ride on what is behind them."""
    m=ob.data.materials[0] if ob.data.materials else None
    return (m==g and max(v.co.z for v in ob.data.vertices)<4) or (m in(shade,bronze) and len(ob.data.vertices)==128)
def depth(name,a,b,lens,w=512,h=288):
    """Planar depth with glazing removed. Pool pixels get the depth of the mirrored scene, so reflections move like reflections."""
    import numpy as np
    from mathutils.bvhtree import BVHTree
    if not _cast:   # one tree for solid geometry, one per heavy shared mesh (trees); glass and small planting are skipped
        dg=bpy.context.evaluated_depsgraph_get();vs=[];fs=[];wet=[];big={};inst=[]
        for ob in sc.objects:
            if ob.type!='MESH' or ob.data.name.startswith(('grass_','shrub_')) or _skip(ob):continue
            me=ob.evaluated_get(dg).to_mesh();n=len(me.vertices)
            if len(me.polygons)>60000:
                if ob.data.name not in big:big[ob.data.name]=BVHTree.FromPolygons([v.co[:] for v in me.vertices],[p.vertices[:] for p in me.polygons])
                c=ob.matrix_world@(sum((Vector(k) for k in ob.bound_box),Vector())/8);inst.append((big[ob.data.name],ob.matrix_world.copy(),ob.matrix_world.inverted(),c,(ob.matrix_world@Vector(ob.bound_box[0])-c).length));continue
            k=len(vs);M=ob.matrix_world;vs+=[(M@v.co)[:] for v in me.vertices];w_=bool(ob.data.materials and ob.data.materials[0] and ob.data.materials[0].name=='pool')
            for p in me.polygons:fs.append([k+v for v in p.vertices]);wet.append(w_)
        _cast.update(t=BVHTree.FromPolygons(vs,fs),wet=wet,inst=inst)
    def hit(o,d):
        p,_,f,L_=_cast['t'].ray_cast(o,d);L_=L_ if p else 1e10;w_=bool(p) and _cast['wet'][f]
        for t_,M,I,c,r in _cast['inst']:
            v=c-o;u=v.dot(d)
            if u<-r or u-r>L_ or v.length_squared-u*u>r*r:continue
            q=t_.ray_cast(I@o,(I.to_3x3()@d).normalized())[0]
            if q:
                m_=((M@q)-o).length
                if m_<L_:L_,w_=m_,False
        return L_,w_
    q=(b-a).to_track_quat('-Z','Y');fw=q@Vector((0,0,-1));t=18/lens;out=np.zeros((h,w,2),'f')
    for j in range(h):
        for i in range(w):
            d=(q@Vector(((i/(w-1)*2-1)*t,(1-j/(h-1)*2)*t*9/16,-1))).normalized();L_,wt=hit(a,d)
            if wt:
                m=Vector((d.x,d.y,-d.z));L_+=hit(a+d*L_+m*.02,m)[0]
            out[j,i]=(L_*d.dot(fw),wt)
    np.save(f'{A.o}/{name}_z.npy',out);print('DEPTH',name,flush=True)
def shoot(name,pos,look,lens=22,ev=.35,matte=False):
    """Beauty PNG + multilayer EXR (depth) + camera JSON; optional antialiased sky matte."""
    if A.only and name not in A.only.split(','):return
    if A.depth:return depth(name,Vector(pos),Vector(look),lens)
    z=time.time();a,b=Vector(pos),Vector(look);C.location=a;C.rotation_euler=(b-a).to_track_quat('-Z','Y').to_euler();C.data.lens=lens;sc.view_settings.exposure=ev
    f=R.image_settings;f.media_type='MULTI_LAYER_IMAGE';f.file_format='OPEN_EXR_MULTILAYER';R.film_transparent=False;R.filepath=f'{A.o}/{name}.exr';cy.samples=A.s;bpy.ops.render.render(write_still=True)
    f.media_type='IMAGE';f.file_format='PNG';f.color_mode='RGB';D.images['Render Result'].save_render(f'{A.o}/{name}.png')
    bpy.context.view_layer.update();q=C.matrix_world.to_quaternion();json.dump({'pos':list(a),'quat':[q.x,q.y,q.z,q.w],'tan':18/lens},open(f'{A.o}/{name}.json','w'))
    if matte:
        R.film_transparent=True;f.color_mode='RGBA';cy.samples=24;cy.use_denoising=False;mb=cy.max_bounces;cy.max_bounces=1;R.filepath=f'{A.o}/{name}_matte.png';bpy.ops.render.render(write_still=True);cy.max_bounces=mb;cy.use_denoising=True;R.film_transparent=False
    print('DONE',name,round(time.time()-z,1),flush=True)
