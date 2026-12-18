# Runde 3: Gebäude Sommer/Winter, Tiere, Vögel, Porträts, Arbeit, Hafen, Laufrichtungen.
# Aufruf: python3 werkzeug/ausschneiden3.py <ordner mit 38 ... 65>
import sys,os,glob,numpy as np
from PIL import Image
from scipy import ndimage
SRC=sys.argv[1].rstrip('/')+'/'
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img')+'/'
def src(n):return glob.glob(SRC+f'{n}.*')[0]
G=[('geb/kirche','geb/rathaus','geb/markt','geb/kontor'),('geb/schenke','geb/bad','geb/pfand','geb/zunft'),('geb/schule','geb/lager','geb/werft','geb/leuchtturm'),
   ('geb/kran','geb/brunnen','geb/tor','haus/patrizier'),('haus/brauerei','haus/schmiede','haus/weberei','haus/muehle'),('haus/saege','haus/raeucherei','haus/ziegelei','haus/werkstatt'),
   ('haus/fischer','haus/haus_rot','haus/haus_blau','haus/haus_creme'),('haus/haus_ocker','haus/haus_back','haus/eck','haus/kate')]
SOM={53:0,52:1,40:2,51:3,50:4,49:5,48:6,47:7};WIN={46:0,45:1,44:2,43:3,42:4,41:6,38:7}
WALK={63:['haendler','marktfrau','traeger','matrose'],60:['wache','magd','moench','junge'],65:['dame','bauer','zimmermann','fischer']}
S=[]
for n,g in SOM.items():S.append((n,2,2,['stadt/'+p for p in G[g]],400))
for n,g in WIN.items():S.append((n,2,2,['stadt/w/'+p for p in G[g]],400))
S+= [(54,4,4,['stadt/tiere/'+x for x in 'hund hund_sitz katze_sitz katze pferdewagen pferd kuh kuh_grast schaf schaf_grast schwein ziege huhn hahn esel hase'.split()],140),
     (55,4,4,['stadt/voegel/'+x for x in 'm1 m2 m3 m4 m5 m6 m7 m8 moewe pfahl taube taube_pick kraehe_flug kraehe schwan ente'.split()],110),
     (56,4,4,[f'kapitaene/p{i}' for i in range(16)],160),(57,4,4,[f'kapitaene/p{i}' for i in range(16,32)],160),
     (59,4,4,['stadt/arbeit/'+x for x in 'fass kiste netz seil stand besen fisch prediger handschlag reifen trinker laute wache waesche karre bank'.split()],150),
     (58,4,4,['stadt/hafen/'+x for x in 'kapitaen steuermann schiffsjunge koch pirat piratin seebaer zimmermann schreiber traeger ruderer fischfrau leiter winker hafenmeister truhe'.split()],150)]
for n,names in WALK.items():S.append((n,4,4,[f'stadt/gehen/{f}_{d}' for f in names for d in range(4)],120))
def key(a):
  r,g,b=[a[...,i].astype(np.float32) for i in range(3)]
  d=g-np.maximum(r,b);al=np.clip(1-(d-25)/55,0,1)
  return np.dstack([r,np.minimum(g,np.maximum(r,b)+8),b,al*255])
for n,C,Rw,labels,MAXS in S:
  im=np.asarray(Image.open(src(n)).convert('RGB'));H,W=im.shape[:2];cw,ch=W/C,H/Rw;k=key(im)
  a=ndimage.binary_opening(k[...,3]>40,iterations=1);lab,nl=ndimage.label(a)
  objs=ndimage.find_objects(lab);sizes=ndimage.sum(a,lab,range(1,nl+1));cells=[[] for _ in range(C*Rw)]
  for i,sl in enumerate(objs):
    if sizes[i]<40:continue
    cy,cx=ndimage.center_of_mass(lab[sl]==i+1);cy+=sl[0].start;cx+=sl[1].start
    cells[min(Rw-1,int(cy//ch))*C+min(C-1,int(cx//cw))].append(i+1)
  for c,lb in enumerate(labels):
    if not cells[c]:print('LEER',n,lb);continue
    os.makedirs(os.path.dirname(R+lb),exist_ok=True)
    m=ndimage.binary_dilation(np.isin(lab,cells[c]),iterations=2)
    ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    t=k[y0:y1,x0:x1].copy();t[...,3]*=m[y0:y1,x0:x1]
    img=Image.fromarray(np.clip(t,0,255).astype(np.uint8),'RGBA');s=min(1,MAXS/max(img.size))
    if s<1:img=img.resize((round(img.width*s),round(img.height*s)),Image.LANCZOS)
    img.save(R+lb+'.webp',quality=85,method=6)
print('fertig')
