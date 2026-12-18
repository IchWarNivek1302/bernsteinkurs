# Schiffs-Sheets (RR1-RR6): findet jedes Schiff als Fleck, sortiert in Reihen und Spalten.
# Aufruf: python3 werkzeug/ausschneiden_schiffe.py <bild> <zielordner> <präfix>
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage
src,out,pre=sys.argv[1:4];os.makedirs(out,exist_ok=True)
a=np.asarray(Image.open(src).convert('RGB'));r,g,b=[a[...,i].astype(np.float32) for i in range(3)]
d=g-np.maximum(r,b);al=np.clip(1-(d-25)/55,0,1)
k=np.dstack([r,np.minimum(g,np.maximum(r,b)+8),b,al*255])
m=ndimage.binary_opening(al>.15,iterations=1)
# Takelage hängt nicht immer zusammen: großzügig verbinden
big=ndimage.binary_dilation(m,iterations=9);lab,n=ndimage.label(big)
objs=[(sl,i+1) for i,sl in enumerate(ndimage.find_objects(lab)) if (sl[0].stop-sl[0].start)*(sl[1].stop-sl[1].start)>2500]
cy=lambda o:(o[0][0].start+o[0][0].stop)/2;cx=lambda o:(o[0][1].start+o[0][1].stop)/2
objs.sort(key=cy);rows=[]
for o in objs:
  if rows and abs(cy(o)-np.mean([cy(p) for p in rows[-1]]))<60:rows[-1].append(o)
  else:rows.append([o])
for ri,row in enumerate(rows):
  for ci,(sl,l) in enumerate(sorted(row,key=cx)):
    mm=m&(lab==l);mm=ndimage.binary_dilation(mm,iterations=1);ys,xs=np.where(mm)
    y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;t=k[y0:y1,x0:x1].copy();t[...,3]*=mm[y0:y1,x0:x1]
    Image.fromarray(np.clip(t,0,255).astype(np.uint8),'RGBA').save(f'{out}/{pre}_{ri}_{ci}.png')
print(pre,[len(r) for r in rows])
