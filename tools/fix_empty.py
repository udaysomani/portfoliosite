import json, numpy as np
from PIL import Image
M=json.load(open('meta_nodes.json'))
meta=json.load(open('out/img_meta.json'))
L=json.load(open('out/leaves.json'))
roots={'home':'1:5495','maidan':'1:5739','tohands':'1:10410','zo-astro':'1:14564','instijunta':'1:19346'}
page_of={l['id']:p for p,v in L.items() for l in v['leaves']}
renders={}
def absxy(i,root):
    x=y=0
    while i and i!=root:
        n=M.get(i)
        if not n: return None
        x+=n['x']; y+=n['y']; i=n['p']
    return (x,y) if i==root else None
fixed=0; thin=0
for k,v in meta.items():
    p=page_of.get(k)
    if v.get('empty'):
        xy=absxy(k,roots[p]) if k in M else None
        if not xy: print('no pos',k); continue
        if p not in renders: renders[p]=Image.open(f'/home/claude/src/renders/{p}.png').convert('RGB')
        n=M[k]; x,y=xy
        box=(int(round(x)),int(round(y)),int(round(x+max(n['w'],1))),int(round(y+max(n['h'],1))))
        im=renders[p].crop(box).resize((box[2]-box[0])*2 and ((box[2]-box[0])*2,(box[3]-box[1])*2) or (2,2),Image.LANCZOS)
        safe=k.replace(':','-').replace(';','_')
        f=f'img/{p}/{safe}.webp'; im.save('out/'+f,'WEBP',quality=88)
        v.pop('empty'); v.update({'file':f,'w':im.width,'h':im.height,'bdx':0,'bdy':0,'bw':im.width,'bh':im.height,'fromRender':1})
        fixed+=1
print('fixed',fixed)
json.dump(meta,open('out/img_meta.json','w'))
