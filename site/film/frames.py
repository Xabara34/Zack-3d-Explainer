"""Blend the dawn and midday passes, then write ordered web frames: 1920x1080 (all) and a 720x1080 portrait crop for phones (every second one plus the last), and the poster.
usage: frames.py <rendered frames> <site/sequence> [full-quality output for the video encode]"""
import sys,os
from PIL import Image
src,out=sys.argv[1:3];full=sys.argv[3] if len(sys.argv)>3 else None;N,LIGHT=120,98;Q=int(os.environ.get('Q',74))
for d in(out+'/d',out+'/m',full):
    if d:os.makedirs(d,exist_ok=True)
for f in range(N):
    a,b=(f'{src}/{t}_{f:04d}.jpg' for t in('dawn','noon'))
    if not os.path.exists(a) or(f>=LIGHT and not os.path.exists(b)):continue
    p=f'{out}/d/{f:03d}.webp'
    if os.path.exists(p) and not full:continue
    im=Image.open(a).convert('RGB')
    if f>=LIGHT:x=(f-LIGHT+1)/(N-LIGHT-3);x=min(1,x);im=Image.blend(im,Image.open(b).convert('RGB'),x*x*(3-2*x))
    im.save(p,quality=Q,method=6)
    if f%2==0 or f==N-1:im.crop((486,0,1206,1080)).save(f'{out}/m/{(f+1)//2:03d}.webp',quality=74,method=6)
    if f==0:im.save(f'{out}/poster.webp',quality=80,method=6)
    if full:im.save(f'{full}/{f:04d}.png')
