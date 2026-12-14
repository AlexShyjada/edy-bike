import json,base64,io,re
from PIL import Image
import numpy as np
def lum(rgb):
    c=rgb/255.0; c=np.where(c<=0.03928,c/12.92,((c+0.055)/1.055)**2.4); return 0.2126*c[...,0]+0.7152*c[...,1]+0.0722*c[...,2]
worst={}
for d in json.load(open('/tmp/contrast.json')):
    im=np.array(Image.open(io.BytesIO(base64.b64decode(d['img']))).convert('RGB')).astype(float)
    for bx in d['boxes']:
        if bx['s'] in ('.hero__seal','.hero__ctas .btn--white'): continue
        x0,y0=int(max(0,bx['x'])),int(max(0,bx['y'])); x1,y1=int(bx['x']+bx['w']),int(bx['y']+bx['h'])
        reg=im[y0:y1,x0:x1].reshape(-1,3)
        if reg.size==0: continue
        v=[float(x) for x in re.findall(r'[\d.]+',bx['color'])]
        Lt=lum(np.array(v[:3])[None,:])[0]
        Lb=np.percentile(lum(reg),90)
        L1,L2=max(Lt,Lb),min(Lt,Lb); cr=(L1+0.05)/(L2+0.05)
        large = bx['size']>=24 or (bx['size']>=18.66 and int(bx['weight'])>=700)
        need=3 if large else 4.5
        k=(d['w'],d['p'],bx['s'])
        if cr<need: print(f"FAIL {d['w']} /{d['p']} {bx['s']} cr={cr:.2f} need {need}")
        worst[bx['s']]=min(worst.get(bx['s'],99),cr/need)
print({k:round(v,2) for k,v in worst.items()})
