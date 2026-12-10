import io,os,base64
from PIL import Image, ImageFilter
import numpy as np
from collections import deque
src='/home/claude/atm/site/assets/img/produkty/'
out='/home/claude/build/atm-szablony/src/imgT.ts'
names=[f[:-5] for f in sorted(os.listdir(src)) if f!='futura-instrukcja.webp']
lines=['export const IMGT: Record<string,string> = {']
os.makedirs('/tmp/cut',exist_ok=True)
for n in names:
    im=Image.open(src+n+'.webp').convert('RGB'); im.thumbnail((640,640))
    a=np.asarray(im).astype(int); h,w,_=a.shape
    mn=a.min(axis=2); bright=mn>=(200 if n=='futura-hero' else 232)
    bg=np.zeros((h,w),bool); q=deque()
    for x in range(w):
        for y in (0,h-1):
            if bright[y,x] and not bg[y,x]: bg[y,x]=True; q.append((y,x))
    for y in range(h):
        for x in (0,w-1):
            if bright[y,x] and not bg[y,x]: bg[y,x]=True; q.append((y,x))
    while q:
        y,x=q.popleft()
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
            yy,xx=y+dy,x+dx
            if 0<=yy<h and 0<=xx<w and not bg[yy,xx] and bright[yy,xx]: bg[yy,xx]=True; q.append((yy,xx))
    alpha=np.where(bg,0,255).astype(np.uint8)
    # soft edge: near-white non-bg pixels adjacent get partial alpha
    al=Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(0.8))
    rgba=im.convert('RGBA'); rgba.putalpha(al)
    bb=rgba.getbbox(); rgba=rgba.crop(bb) if bb else rgba
    bio=io.BytesIO(); rgba.save(bio,'WEBP',quality=82); rgba.save('/tmp/cut/'+n+'.png')
    lines.append(f'  "{n}": "data:image/webp;base64,{base64.b64encode(bio.getvalue()).decode()}",')
lines.append('}'); open(out,'w').write('\n'.join(lines)); print(os.path.getsize(out))
