# Decks (D-DECK-A, D-DECK-B) und Waffen (D-WAFFEN) von grünem Hintergrund freistellen und nach img/schiffe/deck/ schneiden.
# Reihenfolge der Teile: Zeile für Zeile, links nach rechts.
# Aufruf: python3 werkzeug/ausschneiden_decks.py <bild> <name,name,...> <Breite> [<bild> <namen> <Breite> ...]
#   Decks:  python3 werkzeug/ausschneiden_decks.py deckA.png k5,k7,k0,k1,k6,k8 640
#           python3 werkzeug/ausschneiden_decks.py deckB.png k2,k9,k3,k4,k10 640
#   Waffen: python3 werkzeug/ausschneiden_decks.py waffen.png w0,w1,w2,w3,w4,w5,w6,w7,leer 128
# Waffen bekommen alle dieselbe Fläche (unten bündig, mittig), damit sie gleich groß wirken.
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img','schiffe','deck')+'/';os.makedirs(OUT,exist_ok=True)
a=sys.argv[1:]
for src,names,width in zip(a[::3],a[1::3],a[2::3]):
  names=names.split(',');width=int(width)
  im=np.asarray(Image.open(src).convert('RGB'));r,g,b=[im[...,i].astype(np.float32) for i in range(3)]
  d=g-np.maximum(r,b);al=np.clip(1-(d-25)/55,0,1);k=np.dstack([r,np.minimum(g,np.maximum(r,b)+8),b,al*255])
  m=ndimage.binary_opening(al>.15,iterations=1);big=ndimage.binary_dilation(m,iterations=12);lab,n=ndimage.label(big)
  objs=[(sl,i+1) for i,sl in enumerate(ndimage.find_objects(lab)) if (sl[0].stop-sl[0].start)*(sl[1].stop-sl[1].start)>1500]
  cy=lambda o:(o[0][0].start+o[0][0].stop)/2;cx=lambda o:(o[0][1].start+o[0][1].stop)/2
  objs.sort(key=cy);rows=[]
  for o in objs:
    if rows and abs(cy(o)-np.mean([cy(p) for p in rows[-1]]))<80:rows[-1].append(o)
    else:rows.append([o])
  objs=[o for row in rows for o in sorted(row,key=cx)]
  assert len(objs)==len(names),(src,'gefunden',len(objs),'erwartet',len(names))
  cut=[]
  for sl,l in objs:
    mm=ndimage.binary_dilation(m&(lab==l),iterations=1);ys,xs=np.where(mm);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    t=k[y0:y1,x0:x1].copy();t[...,3]*=mm[y0:y1,x0:x1];cut.append(t)
  same=names[0].startswith('w')
  H=max(t.shape[0] for t in cut);W=max(t.shape[1] for t in cut)
  for name,t in zip(names,cut):
    if same:
      c=np.zeros((H,W,4),np.float32);h,w=t.shape[:2];c[H-h:,(W-w)//2:(W-w)//2+w]=t;t=c
    h,w=t.shape[:2];s=width/w
    Image.fromarray(np.clip(t,0,255).astype(np.uint8),'RGBA').resize((width,round(h*s)),Image.LANCZOS).save(OUT+name+'.webp',quality=86,method=6)
    print(name,width,round(h*s))
