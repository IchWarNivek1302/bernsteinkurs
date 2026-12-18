# Laufbilder L1-L12: je Figur 4x4 (Zeilen = Richtung 0..3, Spalten = Schritt 0..3).
# Jede Richtung bekommt einen gemeinsamen Ausschnitt, damit die Füße beim Abspielen nicht springen.
# Aufruf: python3 werkzeug/ausschneiden_lauf.py <bild> <figur> [<bild> <figur> ...]
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img','stadt','lauf')+'/'
os.makedirs(R,exist_ok=True)
def key(a):
  r,g,b=[a[...,i].astype(np.float32) for i in range(3)]
  d=g-np.maximum(r,b);al=np.clip(1-(d-25)/55,0,1)
  return np.dstack([r,np.minimum(g,np.maximum(r,b)+8),b,al*255])
def cell(k,M=10):
  a=ndimage.binary_opening(k[...,3]>40,iterations=1);a[:M]=a[-M:]=0;a[:,:M]=a[:,-M:]=0
  lab,n=ndimage.label(a)
  if not n:return None
  s=ndimage.sum(a,lab,range(1,n+1));keep=[i+1 for i in range(n) if s[i]>s.max()*.04]
  return ndimage.binary_dilation(np.isin(lab,keep),iterations=2)
a=sys.argv[1:]
for src,fig in zip(a[::2],a[1::2]):
  im=np.asarray(Image.open(src).convert('RGB'));H,W=im.shape[:2];cw,ch=W//4,H//4
  for d in range(4):
    ks,ms=[],[]
    for f in range(4):
      k=key(im[d*ch:(d+1)*ch,f*cw:(f+1)*cw]);m=cell(k);ks.append(k);ms.append(m)
    ok=[m for m in ms if m is not None]
    ys=np.concatenate([np.where(m)[0] for m in ok]);xs=np.concatenate([np.where(m)[1] for m in ok])
    # gemeinsame Box: Breite um die Mitte jeder Figur, Unterkante = Füße
    y0,y1=ys.min(),ys.max()+1;w=0;cx=[]
    for m in ms:
      if m is None:cx.append(None);continue
      xx=np.where(m)[1];c=(xx.min()+xx.max())//2;cx.append(c);w=max(w,xx.max()-c+1,c-xx.min()+1)
    for f in range(4):
      m=ms[f]
      if m is None:print('LEER',fig,d,f);continue
      bot=np.where(m)[0].max()+1;top=bot-(y1-y0)
      t=np.zeros((y1-y0,2*w,4),np.float32);kk=ks[f].copy();kk[...,3]*=m
      sy0=max(0,top);sx0=max(0,cx[f]-w);sx1=min(cw,cx[f]+w)
      t[sy0-top:bot-top,sx0-(cx[f]-w):sx1-(cx[f]-w)]=kk[sy0:bot,sx0:sx1]
      img=Image.fromarray(np.clip(t,0,255).astype(np.uint8),'RGBA');s=min(1,120/img.height)
      img=img.resize((round(img.width*s),round(img.height*s)),Image.LANCZOS)
      img.save(R+f'{fig}_{d}_{f}.webp',quality=85,method=6)
print('fertig')
