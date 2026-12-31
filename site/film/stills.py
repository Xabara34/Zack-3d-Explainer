"""Pack finished stills for the site: 1920px webp plus a 864x1080 portrait crop for phones.
usage: stills.py <renders> <anchors> <site/assets>"""
import sys,os
from PIL import Image,ImageEnhance
src,anc,out=sys.argv[1:4]
FROM={'long_hero':'02_pool_approach','long_living':'04_living_entry','long_noon':'05_interior_midday','last_hero':'06_dusk_penthouse'}
FOCUS=dict(long_hero=.55,court_shade=.62,last_hero=.42,court_living=.40,light=.73,mat=.5,last_dining=.62)   # where a phone crop is centred
names=list(FROM)+['long_terrace','long_kitchen','long_chair','court_noon','court_living','court_shade','last_dining','last_corner']+['light_'+h for h in('06','09','12','17','21')]+['mat_'+m for m in('concrete','water','cedar','walnut','stone','leather')]
total=0
for n in names:
    p=f'{anc}/{FROM[n]}.jpg' if n in FROM else f'{src}/{n}.png'
    if not os.path.exists(p):print('missing',n);continue
    im=Image.open(p).convert('RGB');w,h=im.size
    if n=='mat_cedar':im=ImageEnhance.Brightness(im).enhance(1.45)
    if n[:4]=='mat_':im=im.crop(((w-h*.8)/2,0,(w+h*.8)/2,h));im.save(f'{out}/{n}.webp',quality=80,method=6);im.resize((576,720),Image.LANCZOS).save(f'{out}/{n}_m.webp',quality=76,method=6)
    else:
        im.save(f'{out}/{n}.webp',quality=80,method=6);cw=h*.8;c=min(max(FOCUS.get(n,FOCUS.get(n[:5],.5))*w-cw/2,0),w-cw);im.crop((round(c),0,round(c+cw),h)).resize((864,1080),Image.LANCZOS).save(f'{out}/{n}_m.webp',quality=76,method=6)
    a=os.path.getsize(f'{out}/{n}.webp');total+=a;print(n,a//1024,'KB',os.path.getsize(f'{out}/{n}_m.webp')//1024,'KB phone')
print('total',total//1024,'KB')
