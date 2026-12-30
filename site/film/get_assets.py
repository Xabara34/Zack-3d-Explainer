import json,os,sys,urllib.request,concurrent.futures as cf
R=sys.argv[1]
def g(u): return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=90).read()
def save(u,p):
    p=os.path.normpath(p); assert p.startswith(R)
    if os.path.exists(p): return
    os.makedirs(os.path.dirname(p),exist_ok=True); d=g(u); open(p,'wb').write(d)
models={'sofa_02':'2k','sofa_03':'2k','modern_arm_chair_01':'2k','mid_century_lounge_chair':'2k','modern_coffee_table_01':'2k','modern_coffee_table_02':'2k','grass_medium_01':'1k','grass_medium_02':'1k','pine_tree_01':'1k','island_tree_02':'1k','shrub_03':'1k','ceramic_vase_02':'1k','decorative_book_set_01':'1k','potted_plant_01':'1k','coast_land_rocks_02':'1k','side_table_tall_01':'1k','boulder_01':'1k'}
tex=['concrete_wall_006','smooth_concrete_floor','walnut_veneer','oak_veneer_01','concrete_pavers_02','leafy_grass','travertine','japanese_cedar_planks','wood_floor_deck']
hd=['belfast_sunset_puresky','qwantani_dusk_2_puresky','kloppenheim_06_puresky','industrial_sunset_02_puresky']
jobs=[]
for m,r in models.items():
    try:
        f=json.loads(g('https://api.polyhaven.com/files/'+m))['blend']; r=r if r in f else sorted(f)[0]; b=f[r]['blend']
        jobs.append((b['url'],f'{R}/{m}/{m}.blend')); jobs+=[(v['url'],f'{R}/{m}/{k}') for k,v in b.get('include',{}).items()]
    except Exception as e: print('X',m,e)
for t in tex:
    try:
        f=json.loads(g('https://api.polyhaven.com/files/'+t))
        for k,n in (('Diffuse','d'),('Rough','r'),('nor_gl','n')): jobs.append((f[k]['2k']['jpg']['url'],f'{R}/tex/{t}_{n}.jpg'))
    except Exception as e: print('X',t,e)
for h in hd: jobs.append((json.loads(g('https://api.polyhaven.com/files/'+h))['hdri']['4k']['exr']['url'],f'{R}/hdri/{h}.exr'))
def run(j):
    for i in range(3):
        try: save(*j); return
        except Exception as e: err=e
    print('FAIL',j[0],err)
list(cf.ThreadPoolExecutor(8).map(run,jobs)); print(len(jobs))
