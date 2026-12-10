import re,base64,sys,os
nm='/home/claude/build/atm-szablony/node_modules/'
sets={'E':[('@fontsource-variable/unbounded','index.css'),('@fontsource-variable/sora','index.css')],
'D':[('@fontsource-variable/sora','index.css')],
'A':[('@fontsource-variable/sofia-sans','index.css'),('@fontsource-variable/sofia-sans-condensed','index.css')],
'B':[('@fontsource/young-serif','400.css'),('@fontsource-variable/hanken-grotesk','index.css')],
'C':[('@fontsource/ibm-plex-sans','400.css'),('@fontsource/ibm-plex-sans','600.css'),('@fontsource/ibm-plex-sans-condensed','600.css'),('@fontsource/ibm-plex-mono','400.css')]}
for k,lst in sets.items():
    out=[]
    for pkg,css in lst:
        s=open(nm+pkg+'/'+css).read()
        for block in re.findall(r'(/\*[^*]*\*/\s*@font-face\s*\{[^}]*\})',s):
            c=re.match(r'/\*\s*([^*]+?)\s*\*/',block).group(1)
            if not re.search(r'-latin(-ext)?-[^-]+-normal$',c): continue
            f=re.search(r'url\(\./files/([^)]+\.woff2)\)',block).group(1)
            b=base64.b64encode(open(nm+pkg+'/files/'+f,'rb').read()).decode()
            block=re.sub(r'src:[^;]+;',f'src:url(data:font/woff2;base64,{b}) format("woff2");',block)
            out.append(block.replace(" Variable'","'"))
    p=f'/home/claude/build/atm-szablony/src/v/fonts-{k}.css'
    open(p,'w').write('\n'.join(out)); print(k,len(out),os.path.getsize(p))
