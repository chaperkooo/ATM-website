import base64, io, os, sys
from PIL import Image
src='/home/claude/atm/site/assets/img/'
out='/home/claude/build/atm-szablony/src/img.ts'
files=[f for f in sorted(os.listdir(src+'produkty')) if f!='futura-instrukcja.webp']
lines=['export const IMG: Record<string,string> = {']
for f in files:
    b=open(src+'produkty/'+f,'rb').read()
    # downscale to 560px to keep bundle small
    im=Image.open(io.BytesIO(b)); im.thumbnail((560,560)); bio=io.BytesIO(); im.save(bio,'WEBP',quality=80)
    lines.append(f'  "{f[:-5]}": "data:image/webp;base64,{base64.b64encode(bio.getvalue()).decode()}",')
logo=Image.open(src+'marka/atm-logo.webp').convert('RGBA')
for name,col in (('logoLight',None),('logoDark',(29,29,27))):
    im=logo.copy()
    if col:
        px=im.load()
        for y in range(im.size[1]):
            for x in range(im.size[0]):
                r,g,b,a=px[x,y]
                if a and r>200 and g>200 and b>200: px[x,y]=(*col,a)
    bio=io.BytesIO(); im.save(bio,'PNG',optimize=True)
    lines.append(f'  "{name}": "data:image/png;base64,{base64.b64encode(bio.getvalue()).decode()}",')
lines.append('}')
open(out,'w').write('\n'.join(lines))
print(len(files), os.path.getsize(out))
