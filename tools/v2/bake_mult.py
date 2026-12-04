# Bake multiply-blended leaves against the colour they sit on in the Figma render.
import json, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
M=json.load(open('meta_nodes.json')); meta=json.load(open('out/img_meta.json'))
L=json.load(open('out/leaves.json'))
roots={'home':'21:5529','maidan':'21:5954','tohands':'21:10647','zo-astro':'21:14814','instijunta':'21:19599'}
page_of={l['id']:p for p,v in L.items() for l in v['leaves']}
def absxy(i,root):
    x=y=0
    while i and i!=root:
        n=M.get(i)
        if not n: return None
        x+=n['x']; y+=n['y']; i=n['p']
    return (x,y) if i==root else None
for k,v in meta.items():
    if v.get('blend')!='multiply': continue
    p=page_of[k]; x,y=absxy(k,roots[p]); n=M[k]
    r=np.asarray(Image.open(f'renders/{p}.png').convert('RGB')).astype(np.float32)
    box=r[int(y):int(y+n['h']),int(x):int(x+n['w'])]
    im=np.asarray(Image.open('out/'+v['file']).convert('RGB')).astype(np.float32)
    small=np.asarray(Image.fromarray(im.astype(np.uint8)).resize((box.shape[1],box.shape[0]))).astype(np.float32)
    white=small.min(axis=2)>248
    bg=np.median(box[white],axis=0) if white.sum()>50 else np.array([246,246,246.])
    out=im*bg/255
    Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save('out/'+v['file'],'WEBP',quality=84,method=4)
    v.pop('blend'); v['baked']=bg.tolist(); print(k,p,bg)
json.dump(meta,open('out/img_meta.json','w'))
