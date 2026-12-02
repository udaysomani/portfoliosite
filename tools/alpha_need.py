import json, numpy as np
from PIL import Image
from scipy import ndimage
B='/tmp/claude-tool-results/7629f5e4-cfb7-518c-ba07-51f1c9da520e/'
R={}
for f in ['res_1.json','res_2.json','res_3.json']: R.update(json.load(open('atlas/'+f)))
strips=json.load(open('atlas/strips.json'))
wm=dict(l.split() for l in open('atlas/white_map.txt'))
# map atlas -> list of (stripid,y0,h); home/zo atlases unsplit
smap={a:s for a,_,s in strips}
for p in ['home','zo-astro']:
    for a in R[p]['atlases']: smap[a[0]]=[[a[0],0,a[2]]]
need={}; imgs={}
def img(sid):
    if sid not in imgs: imgs[sid]=np.asarray(Image.open(B+wm[sid]).convert('RGB')).astype(np.int16)
    return imgs[sid]
tot=0
for p,v in R.items():
    for o in v['out']:
        id_,ai,px,py,rw,rh=o[:6]
        aid=v['atlases'][ai][0]
        for sid,y0,h in smap[aid]:
            if py>=y0-3 and py<y0+h-3: break
        a=img(sid)
        x0,y1=int(round(px)),int(round(py-y0))
        crop=a[max(0,y1):y1+int(rh),max(0,x0):x0+int(rw)]
        if crop.size==0: continue
        white=(crop.min(axis=2)>=250)
        lab,n=ndimage.label(white)
        border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
        frac=np.isin(lab,list(border)).mean() if border else 0
        if frac>0.002:
            need.setdefault(sid,[]).append((id_,round(frac,3))); tot+=1
for s in smap.values():
    for sid,_,_ in s: print(sid, len(need.get(sid,[])), need.get(sid,[])[:6])
print('items needing alpha',tot)
