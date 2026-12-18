# Piratengesichter: 4x4 je Bild auf Grün -> img/kapitaene/x0..x47
# Aufruf: python3 werkzeug/ausschneiden_piraten.py bild1 bild2 bild3
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img','kapitaene')+'/'
n=0
for f in sys.argv[1:]:
  a=np.asarray(Image.open(f).convert('RGB')).astype(int);H,W=a.shape[:2]
  key=a[...,1]-np.maximum(a[...,0],a[...,2])
  al=np.clip((90-key)*255/60,0,255).astype(np.uint8)
  for r in range(4):
    for c in range(4):
      y0,y1,x0,x1=r*H//4,(r+1)*H//4,c*W//4,(c+1)*W//4
      m=al[y0:y1,x0:x1]>128;lab,k=ndimage.label(m)
      if k:
        s=ndimage.sum(m,lab,range(1,k+1));m=lab==(np.argmax(s)+1);m=ndimage.binary_dilation(m,iterations=3)
      ys,xs=np.where(m)
      rgb=a[y0:y1,x0:x1].copy();g=rgb[...,1];g[:]=np.minimum(g,np.maximum(rgb[...,0],rgb[...,2])+20)
      A=np.where(m,al[y0:y1,x0:x1],0).astype(np.uint8)
      img=Image.fromarray(np.dstack([rgb.astype(np.uint8),A]),'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
      img.thumbnail((160,160),Image.LANCZOS);img.save(R+f'x{n}.webp',quality=85,method=6);n+=1
print('fertig',n)
