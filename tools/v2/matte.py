import json, os, glob, numpy as np
from PIL import Image
RAW='atlas/raw/'
def rawf(code): return glob.glob(RAW+f'*-{code}-*.png')[0]
R={p:json.load(open(f'atlas/res_{p}.json')) for p in ['home','zo-astro','maidan','tohands','instijunta']}
wm=dict(l.split() for l in open('atlas/white_map.txt'))
bm=dict(l.split() for l in open('atlas/black_full.txt'))
cB={}
def B(sid):
    if sid not in cB: cB.clear(); cB[sid]=np.asarray(Image.open(rawf(bm[sid])).convert('RGB')).astype(np.float32)
    return cB[sid]
cW={}
def W(sid):
    if sid not in cW: cW.clear(); cW[sid]=np.asarray(Image.open(rawf(wm[sid])).convert('RGB')).astype(np.float32)
    return cW[sid]
items=[]
for p,v in R.items():
    for o in v['out']:
        id_,ai,px,py,rw,rh,bdx,bdy,bw,bh=o
        items.append((v['atlases'][ai][0],v['atlases'][ai][0],p,o))
items.sort()
meta={}; stats={'alpha':0,'opaque':0,'empty':0}
for gid,sid,p,o in items:
    id_,ai,px,py,rw,rh,bdx,bdy,bw,bh=o
    x0=int(round(px)); y0=int(round(py)); w=int(rw); h=int(rh)
    Wi=W(sid); Bi=B(sid)
    w_=Wi[y0:y0+h,x0:x0+w]; b_=Bi[y0:y0+h,x0:x0+w]
    hh=min(w_.shape[0],b_.shape[0]); ww=min(w_.shape[1],b_.shape[1])
    w_=w_[:hh,:ww]; b_=b_[:hh,:ww]
    rec={'w':ww,'h':hh,'bdx':bdx,'bdy':bdy,'bw':bw,'bh':bh}
    if hh<1 or ww<1: rec['empty']=1; stats['empty']+=1; meta[id_]=rec; continue
    a=1-np.clip((w_-b_).mean(axis=2)/255,0,1)
    # multiply-blended artwork: coloured on white, but black on black
    chroma=w_.max(axis=2)-w_.min(axis=2)
    col=chroma>45
    if col.sum()>200 and (b_.sum(axis=2)[col]<30).mean()>0.8 and a.mean()<0.9:
        safe=id_.replace(':','-').replace(';','_'); os.makedirs(f'out/img/{p}',exist_ok=True)
        Image.fromarray(np.clip(w_,0,255).astype(np.uint8),'RGB').save(f'out/img/{p}/{safe}.webp','WEBP',quality=84,method=4)
        rec['file']=f'img/{p}/{safe}.webp'; rec['blend']='multiply'; meta[id_]=rec; stats['multiply']=stats.get('multiply',0)+1; continue
    if min(hh,ww)<=8:
        g=w_.mean(axis=2); gm=g.min()
        if gm<250:
            a=np.clip((255-g)/(255-gm),0,1)
            iy,ix=np.unravel_index(np.argmin(g),g.shape); c0=w_[iy,ix]
            w_=np.ones_like(w_)*c0; w_=w_*a[...,None]+255*(1-a[...,None])
    a[a<0.02]=0; a[a>0.98]=1
    safe=id_.replace(':','-').replace(';','_')
    os.makedirs(f'out/img/{p}',exist_ok=True)
    if a.max()==0: stats['empty']+=1; rec['empty']=1; meta[id_]=rec; continue
    if a.min()>=1:
        im=Image.fromarray(np.clip(w_,0,255).astype(np.uint8),'RGB'); stats['opaque']+=1
    else:
        aa=np.maximum(a,1e-3)[...,None]
        c=(w_-255*(1-aa))/aa
        c=np.where(aa<0.25, b_/aa, c)
        c=np.clip(c,0,255)
        im=Image.fromarray(np.dstack([c,a*255]).astype(np.uint8),'RGBA'); stats['alpha']+=1; rec['alpha']=1
    im.save(f'out/img/{p}/{safe}.webp','WEBP',quality=84,method=4)
    rec['file']=f'img/{p}/{safe}.webp'; meta[id_]=rec
json.dump(meta,open('out/img_meta.json','w'))
print(stats, len(items))
