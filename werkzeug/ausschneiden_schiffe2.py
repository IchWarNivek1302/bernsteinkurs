# Schiffe H1-H4: jede Reihe ein Schiff in 5 Ansichten (0 rechts, 1 rechts unten, 2 zum Betrachter, 3 rechts oben weg, 4 Heck).
# Alle 5 Ansichten eines Schiffs kommen auf eine gleich große Fläche (unten bündig, mittig), damit sie gleich groß wirken.
# Aufruf: python3 werkzeug/ausschneiden_schiffe2.py <bild> <name,name,...> [...]
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img','karte','schiffe','r')+'/';os.makedirs(OUT,exist_ok=True)
a=sys.argv[1:]
for src,names in zip(a[::2],a[1::2]):
  names=names.split(',')
  im=np.asarray(Image.open(src).convert('RGB'));r,g,b=[im[...,i].astype(np.float32) for i in range(3)]
  d=g-np.maximum(r,b);al=np.clip(1-(d-25)/55,0,1);k=np.dstack([r,np.minimum(g,np.maximum(r,b)+8),b,al*255])
  m=ndimage.binary_opening(al>.15,iterations=1);big=ndimage.binary_dilation(m,iterations=9);lab,n=ndimage.label(big)
  objs=[(sl,i+1) for i,sl in enumerate(ndimage.find_objects(lab)) if (sl[0].stop-sl[0].start)*(sl[1].stop-sl[1].start)>2500]
  cy=lambda o:(o[0][0].start+o[0][0].stop)/2;cx=lambda o:(o[0][1].start+o[0][1].stop)/2
  objs.sort(key=cy);rows=[]
  for o in objs:
    if rows and abs(cy(o)-np.mean([cy(p) for p in rows[-1]]))<60:rows[-1].append(o)
    else:rows.append([o])
  assert len(rows)==len(names),(src,[len(x) for x in rows])
  for name,row in zip(names,rows):
    row=sorted(row,key=cx);assert len(row)==5,(name,len(row));cut=[]
    for sl,l in row:
      mm=ndimage.binary_dilation(m&(lab==l),iterations=1);ys,xs=np.where(mm);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
      t=k[y0:y1,x0:x1].copy();t[...,3]*=mm[y0:y1,x0:x1];cut.append(t)
    H=max(t.shape[0] for t in cut);W=max(t.shape[1] for t in cut);s=min(1,260/W)
    for v,t in enumerate(cut):
      c=np.zeros((H,W,4),np.float32);h,w=t.shape[:2];c[H-h:,(W-w)//2:(W-w)//2+w]=t
      img=Image.fromarray(np.clip(c,0,255).astype(np.uint8),'RGBA').resize((round(W*s),round(H*s)),Image.LANCZOS)
      img.save(OUT+f'{name}_{v}.webp',quality=85,method=6)
    print(name,round(W*s),round(H*s))
