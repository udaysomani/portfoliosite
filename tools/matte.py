import json, os, numpy as np
from PIL import Image
RAW='atlas/raw/'
R={}
for f in ['res_1.json','res_2.json','res_3.json']: R.update(json.load(open('atlas/'+f)))
strips=json.load(open('atlas/strips.json'))
wm=dict(l.split() for l in open('atlas/white_map.txt'))
bm=dict(l.split() for l in open('atlas/black_map.txt'))
groups=json.load(open('atlas/black_groups.json'))
gids=['13:7888','13:7889','13:7890','13:7891','13:7892','13:7893','13:7894']
spos={}  # strip id -> (group id, gx, gy)
for gid,g in zip(gids,groups):
    for sid,x,y in g['pos']: spos[sid]=(gid,x,y)
smap={a:s for a,_,s in strips}
for p in ['home','zo-astro']:
    for a in R[p]['atlases']: smap[a[0]]=[[a[0],0,a[2]]]
cacheW={}; cacheB={}
def W(sid):
    if sid not in cacheW:
        cacheW.clear(); cacheW[sid]=np.asarray(Image.open(RAW+wm[sid]).convert('RGB')).astype(np.float32)
    return cacheW[sid]
def Bimg(gid):
    if gid not in cacheB:
        cacheB.clear()
        im=Image.open(RAW+bm[gid]).convert('RGB')
        im=im.resize((im.width*2,im.height*2),Image.BILINEAR)
        cacheB[gid]=np.asarray(im).astype(np.float32)
    return cacheB[gid]
meta={}
items=[]
for p,v in R.items():
    for o in v['out']:
        id_,ai,px,py,rw,rh,bdx,bdy,bw,bh=o
        aid=v['atlases'][ai][0]
        for sid,y0,h in smap[aid]:
            if py>=y0-3 and py<y0+h-3: break
        items.append((p,id_,sid,y0,px,py,rw,rh,bdx,bdy,bw,bh))
# sort by strip to use cache
items.sort(key=lambda t:(spos[t[2]][0],t[2]))
stats={'alpha':0,'opaque':0,'empty':0}
import sys
ONLY_THIN='thin' in sys.argv
if ONLY_THIN: meta=json.load(open('out/img_meta.json'))
for p,id_,sid,y0,px,py,rw,rh,bdx,bdy,bw,bh in items:
    if ONLY_THIN and min(rw,rh)>8: continue
    if ONLY_THIN and meta.get(id_,{}).get('fromRender'): continue
    gid,gx,gy=spos[sid]
    x0=int(round(px)); y1=int(round(py-y0)); w=int(rw); h=int(rh)
    w_=W(sid)[y1:y1+h, x0:x0+w]
    b_=Bimg(gid)[gy+y1:gy+y1+h, gx+x0:gx+x0+w]
    hh=min(w_.shape[0],b_.shape[0]); ww=min(w_.shape[1],b_.shape[1])
    w_=w_[:hh,:ww]; b_=b_[:hh,:ww]
    a=1-np.clip((w_-b_).mean(axis=2)/255,0,1)
    if min(w_.shape[0],w_.shape[1])<=8:
        g=w_.mean(axis=2); gm=g.min()
        if gm<250:
            a=np.clip((255-g)/(255-gm),0,1)
            iy,ix=np.unravel_index(np.argmin(g),g.shape); c0=w_[iy,ix]
            w_=np.ones_like(w_)*c0; w_=w_*a[...,None]+255*(1-a[...,None])
    a[a<0.02]=0; a[a>0.98]=1
    safe=id_.replace(':','-').replace(';','_')
    os.makedirs(f'out/img/{p}',exist_ok=True)
    rec={'w':ww,'h':hh,'bdx':bdx,'bdy':bdy,'bw':bw,'bh':bh}
    if a.max()==0:
        stats['empty']+=1; rec['empty']=1; meta[id_]=rec; continue
    if a.min()>=1:
        im=Image.fromarray(np.clip(w_,0,255).astype(np.uint8),'RGB'); stats['opaque']+=1
    else:
        aa=np.maximum(a,1e-3)[...,None]
        c=(w_-255*(1-aa))/aa
        # where alpha small, use black-pass color estimate to reduce noise
        c=np.where(aa<0.25, b_/aa, c)
        c=np.clip(c,0,255)
        rgba=np.dstack([c,a*255]).astype(np.uint8)
        im=Image.fromarray(rgba,'RGBA'); stats['alpha']+=1; rec['alpha']=1
    im.save(f'out/img/{p}/{safe}.webp','WEBP',quality=84,method=6)
    rec['file']=f'img/{p}/{safe}.webp'
    meta[id_]=rec
json.dump(meta,open('out/img_meta.json','w'))
print(stats)
