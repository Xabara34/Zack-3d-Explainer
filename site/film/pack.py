"""Turn renders into web assets: JPEG anchors, 16-bit inverse-depth maps (R=high, G=low byte), sky mattes, poster cut-out.
usage: pack.py <render folder> <site/assets folder> <preview anchors folder>"""
from scipy import ndimage
import sys,os,json,glob,numpy as np
from PIL import Image
src,out,anc=sys.argv[1:4];os.makedirs(out,exist_ok=True);os.makedirs(anc,exist_ok=True)
for f in sorted(glob.glob(src+'/0?_*.json')):
    n=os.path.basename(f)[:-5];im=Image.open(f'{src}/{n}.png').convert('RGB');w,h=im.size
    im.save(f'{anc}/{n}.jpg',quality=90,optimize=True,progressive=True,subsampling=0)
    im.save(f'{out}/{n}.jpg',quality=80,optimize=True,progressive=True)
    im.resize((960,960*h//w),Image.LANCZOS).save(f'{out}/{n}_m.jpg',quality=78,optimize=True,progressive=True)
    zf=f'{src}/{n}_z.npy';wet=0
    if not os.path.exists(zf):print(n,'has no ray-cast depth yet, skipped');continue
    raw=np.load(zf);d,wet=raw[...,0],raw[...,1];dw,dh=512,288
    #p.channels['ViewLayer.Depth.Z'].pixels for p in OpenEXR.File(f'{src}/{n}.exr',separate_channels=True).parts if 'Depth' in p.name())
    #((np.arange(dh)+.5)*h/dh).astype(int);xx=((np.arange(dw)+.5)*w/dw).astype(int);d=z[yy][:,xx]
    inv=np.where(d>1e6,0,1/np.maximum(d,.3))   # 1/metres
    dry=ndimage.grey_closing(inv,size=(5,5));inv=np.where(wet>0,inv,dry)   # leaves and grass become solid clumps
    q=np.clip(inv/2*65535,0,65535).astype(np.uint16)   # full scale = 0.5 m
    Image.fromarray(np.dstack([q>>8,q&255,wet*255]).astype(np.uint8)).save(f'{out}/{n}_d.png',optimize=True)
    m=f'{src}/{n}_matte.png'
    if os.path.exists(m):
        a=Image.open(m).getchannel('A');a.resize((1280,1280*h//w),Image.LANCZOS).save(f'{out}/{n}_s.jpg',quality=80,optimize=True)
        if n[:2]=='01':
            for tag,W in(('',1600),('_m',960)):
                c=im.copy();c.putalpha(a);c.resize((W,W*h//w),Image.LANCZOS).save(f'{out}/{n}_cut{tag}.webp',quality=76,method=6)
    print(n,*(f'{os.path.basename(p)}={os.path.getsize(p)//1024}K' for p in sorted(glob.glob(f'{out}/{n}*'))))
cams={os.path.basename(f)[:-5]:json.load(open(f)) for f in sorted(glob.glob(src+'/0?_*.json'))}
json.dump(cams,open(out+'/cameras.json','w'))
