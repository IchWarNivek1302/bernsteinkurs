OUT="/home/user/src/bernsteinkurs/kartenvorlage"
import json,re,numpy as np
from shapely.geometry import shape,box,LineString
from shapely.ops import unary_union
from shapely import affinity
from PIL import Image,ImageDraw
from scipy import ndimage
W,H=2560,2060;KX,KY,LO0,LA0=68,128,-4.5,66.2
SC=.75;Y0=-480;OW,OH=int(W*SC),int((H+960)*SC)
exec('# Höhenmodell'+open('terrain.py').read().split('# Höhenmodell')[1].split('# Land aus den Spiel-Küsten')[0])
P=lambda lo,la:((lo-LO0)*KX,(LA0-la)*KY)
tf=lambda g:affinity.affine_transform(g,[KX,0,0,-KY,-LO0*KX,LA0*KY])
clip=box(-9,44,40,71)
land=unary_union([shape(f['geometry']).intersection(clip) for f in json.load(open('ne/land.geojson'))['features'] if shape(f['geometry']).intersects(clip)])
lakes=unary_union([shape(f['geometry']) for f in json.load(open('ne/lakes.geojson'))['features'] if shape(f['geometry']).intersects(clip) and shape(f['geometry']).area>0.02])
L=tf(land);LK=tf(lakes)
SS=2
def mask(g):
  m=Image.new('L',(OW*SS,OH*SS),0);d=ImageDraw.Draw(m)
  for p in (g.geoms if hasattr(g,'geoms') else [g]):
    if p.area<20:continue
    d.polygon([(x*SC*SS,(y-Y0)*SC*SS) for x,y in p.exterior.coords],fill=255)
    for h in p.interiors:d.polygon([(x*SC*SS,(y-Y0)*SC*SS) for x,y in h.coords],fill=0)
  return np.asarray(m.resize((OW,OH),Image.LANCZOS)).astype(np.float32)/255
la=mask(L);lk=mask(LK)
landA=np.clip(la-lk,0,1);landB=landA>.5;lake=lk>.5
# Flüsse schmal
RIV=[[(3.6,51.98),(4.4,51.9),(5.0,51.85),(5.9,51.85),(6.5,51.7),(6.7,51.4),(6.8,51.15),(6.96,50.94),(7.0,50.8),(7.3,50.4),(7.6,50.1),(8.0,49.95),(8.3,49.5),(8.45,49.0),(7.8,48.5),(7.6,47.6)],
 [(8.5,53.95),(9.1,53.85),(9.5,53.65),(9.99,53.55),(10.6,53.35),(11.5,53.1),(11.9,52.6),(12.2,52.0),(13.2,51.3),(14.2,50.85)],
 [(8.45,53.75),(8.5,53.45),(8.65,53.2),(8.8,53.08),(9.1,52.6),(9.3,52.2),(9.6,51.6)],
 [(1.4,51.47),(0.6,51.47),(0.2,51.47),(-0.1,51.5),(-0.6,51.45),(-1.2,51.6),(-1.9,51.7)],
 [(28.8,60.0),(29.6,59.95),(30.3,59.93),(30.8,59.88),(31.05,59.98),(31.2,60.15)],
 [(32.3,60.35),(32.3,60.12),(32.3,59.85),(32.0,59.45),(31.7,59.05),(31.3,58.55),(31.25,58.4)],
 [(18.8,54.35),(18.9,53.5),(18.6,53.0),(19.3,52.6),(21.0,52.2),(21.6,51.4),(21.0,50.4)],
 [(14.3,53.9),(14.6,53.4),(14.6,52.6),(14.7,52.0),(15.5,51.6),(16.9,51.1),(17.9,50.4)],
 [(21.1,55.3),(22.0,55.1),(23.9,54.9),(24.3,54.0)],
 [(24.0,57.0),(24.8,56.7),(26.0,56.3),(27.5,55.8),(29.0,55.3)]]
rv=Image.new('L',(OW*SS,OH*SS),0);d=ImageDraw.Draw(rv)
for r in RIV:
  pts=[((x)*SC*SS,(y-Y0)*SC*SS) for x,y in (P(*q) for q in r)]
  for i in range(len(pts)-1):
    w=int(SS*(2.2+1.6*(1-i/len(pts))));d.line([pts[i],pts[i+1]],fill=255,width=w,joint='curve')
riv=np.asarray(rv.resize((OW,OH),Image.LANCZOS)).astype(np.float32)/255*landA
# Farben wie im Spiel, aber feine Küste
El=np.where(landB,np.maximum(E,0),0)
gy,gx=np.gradient(ndimage.gaussian_filter(El,1.2));sh=np.clip(1+(-gx-gy)*0.012,0.55,1.45)
def ramp(v,stops):
  out=np.zeros(v.shape+(3,),np.float32)
  for i in range(len(stops)-1):
    a,ca=stops[i];b,cb=stops[i+1];t=np.clip((v-a)/(b-a),0,1)[...,None];msk=((v>=a)&(v<b))[...,None] if i<len(stops)-2 else (v>=a)[...,None]
    out=np.where(msk,np.array(ca)*(1-t)+np.array(cb)*t,out)
  return out
col=ramp(El,[(0,(116,146,78)),(200,(132,148,84)),(500,(146,134,92)),(900,(126,112,90)),(1400,(156,150,140)),(1900,(236,238,240)),(9000,(242,242,246))])*sh[...,None]
dep=np.where(E<0,-E,8)
wc=ramp(np.log1p(dep),[(0,(130,186,190)),(np.log1p(40),(88,152,174)),(np.log1p(150),(54,108,150)),(np.log1p(800),(36,72,118)),(20,(28,54,94))])
wc=np.where(lake[...,None],np.array((96,156,186)),wc)
a=landA[...,None];img=col*a+wc*(1-a)
img=img*(1-riv[...,None])+np.array((70,128,170))*riv[...,None]
im=Image.fromarray(np.clip(img,0,255).astype(np.uint8))
import os;os.makedirs(OUT,exist_ok=True)
im.save(OUT+'/kartenvorlage.png')
# vier Stücke mit Überlappung
hw,hh,ov=OW//2,OH//2,120
for n,(x,y) in {'1_oben_links':(0,0),'2_oben_rechts':(1,0),'3_unten_links':(0,1),'4_unten_rechts':(1,1)}.items():
  im.crop((max(0,x*hw-ov),max(0,y*hh-ov),min(OW,(x+1)*hw+ov),min(OH,(y+1)*hh+ov))).save(OUT+f'/kartenvorlage_{n}.png')
print(im.size)
