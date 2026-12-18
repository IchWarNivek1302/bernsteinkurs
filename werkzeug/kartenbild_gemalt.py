# Gemalte Karte einbauen: python3 kartenbild_gemalt.py bild.jpg
# Teil 1: feine Küstenmaske aus Natural Earth (Pfad NE anpassen)
import json,numpy as np
from shapely.geometry import shape,box
from shapely.ops import unary_union
from shapely import affinity
from PIL import Image,ImageDraw
W,H=2560,2060;KX,KY,LO0,LA0=68,128,-4.5,66.2
SC=.75;Y0=-480;OW,OH=int(W*SC),int((H+960)*SC)
tf=lambda g:affinity.affine_transform(g,[KX,0,0,-KY,-LO0*KX,LA0*KY])
NE='/tmp/claude-0/s/220105059749/scratchpad/ne/'
clip=box(-9,44,40,71)
land=unary_union([shape(f['geometry']).intersection(clip) for f in json.load(open(NE+'land.geojson'))['features'] if shape(f['geometry']).intersects(clip)])
lakes=unary_union([shape(f['geometry']) for f in json.load(open(NE+'lakes.geojson'))['features'] if shape(f['geometry']).intersects(clip) and shape(f['geometry']).area>0.02])
SS=3
def mask(g):
  m=Image.new('L',(OW*SS,OH*SS),0);d=ImageDraw.Draw(m)
  for p in (g.geoms if hasattr(g,'geoms') else [g]):
    if p.area<15:continue
    d.polygon([(x*SC*SS,(y-Y0)*SC*SS) for x,y in p.exterior.coords],fill=255)
    for h in p.interiors:d.polygon([(x*SC*SS,(y-Y0)*SC*SS) for x,y in h.coords],fill=0)
  return np.asarray(m.resize((OW,OH),Image.LANCZOS)).astype(np.float32)/255
la=mask(tf(land));lk=mask(tf(lakes))
print(OW,OH)

# Teil 2: gemaltes Bild auf 1920x2265, Küste nachschneiden (Land und Wasser je aus dem Bild, dazwischen die echte Küste)
import sys,numpy as np
from PIL import Image
from scipy import ndimage
src=sys.argv[1]
P=np.asarray(Image.open(src).convert('RGB').resize((1920,2265),Image.LANCZOS)).astype(np.float32)
A=np.clip(la-lk,0,1);L=A>.5
r,g,b=P[...,0],P[...,1],P[...,2]
pw=(b>g+6)&(b>r+20)            # gemaltes Wasser
pw=ndimage.binary_opening(pw,iterations=1)
dL=ndimage.distance_transform_edt(L);dW=ndimage.distance_transform_edt(~L)
badL=L&pw&(dL<30)               # echtes Land, gemalt Wasser (nahe Küste)
badW=~L&~pw&(dW<60)             # echtes Wasser, gemalt Land
def fill(img,bad,ok):
  idx=ndimage.distance_transform_edt(~ok,return_distances=False,return_indices=True)
  out=img.copy();out[bad]=img[idx[0][bad],idx[1][bad]];return out
landC=fill(P,badL,L&~pw);watC=fill(P,badW,~L&pw)
# Land- und Wasserfarbe je Pixel, dann weich über die feine Maske mischen
LC=np.where(L[...,None],landC,fill(P,~L,L&~pw))
WC=np.where(~L[...,None],watC,fill(P,L,~L&pw))
a=A[...,None]
img=LC*a+WC*(1-a)
# feine Küstenlinie und heller Saum
edge=np.clip(1-np.abs(A-.5)*2,0,1)
img=img*(1-edge[...,None]*.35)
foam=np.clip(1-dW/7,0,1)*(~L)
img=img*(1-foam[...,None]*.18)+np.array([225,240,236])*foam[...,None]*.18
Image.fromarray(np.clip(img,0,255).astype(np.uint8)).save('/home/user/bernsteinkurs/img/map.webp',quality=80,method=6)
