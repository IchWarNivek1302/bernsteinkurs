# Funktionsgebäude F1-F4: 2x2, je Reihe ein Gebäude, links Sommer (img/stadt/geb), rechts Winter (img/stadt/w/geb).
# Aufruf: python3 werkzeug/ausschneiden_geb.py <bild> <oben,unten> [...]
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img','stadt')+'/'
a=sys.argv[1:]
for src,names in zip(a[::2],a[1::2]):
  im=np.asarray(Image.open(src).convert('RGB'));H,W=im.shape[:2];r,g,b=[im[...,i].astype(np.float32) for i in range(3)]
  d=g-np.maximum(r,b);al=np.clip(1-(d-25)/55,0,1);k=np.dstack([r,np.minimum(g,np.maximum(r,b)+8),b,al*255])
  for row,name in enumerate(names.split(',')):
    for col,dst in enumerate(['geb/','w/geb/']):
      y0,x0=row*H//2,col*W//2;kk=k[y0:y0+H//2,x0:x0+W//2].copy();m=kk[...,3]>40;m[:6]=m[-6:]=0;m[:,:6]=m[:,-6:]=0
      lab,n=ndimage.label(ndimage.binary_opening(m));s=ndimage.sum(m,lab,range(1,n+1));keep=[i+1 for i in range(n) if s[i]>s.max()*.003]
      mm=ndimage.binary_dilation(np.isin(lab,keep),iterations=2)|(kk[...,3]>8)&ndimage.binary_dilation(np.isin(lab,keep),iterations=40)
      ys,xs=np.where(mm);t=kk[ys.min():ys.max()+1,xs.min():xs.max()+1];t[...,3]*=mm[ys.min():ys.max()+1,xs.min():xs.max()+1]
      img=Image.fromarray(np.clip(t,0,255).astype(np.uint8),'RGBA');sc=min(1,400/max(img.size))
      img=img.resize((round(img.width*sc),round(img.height*sc)),Image.LANCZOS);os.makedirs(R+dst,exist_ok=True);img.save(R+dst+name+'.webp',quality=86,method=6);print(dst+name,img.size)
