# Runde 2: Sheets mit beliebigem Raster freistellen (Grün #00FF00) und Texturen kachelbar machen.
# Aufruf: python3 werkzeug/ausschneiden2.py <ordner mit 20.jpg ... 39.jpg>
import sys,os,glob,numpy as np
from PIL import Image
from scipy import ndimage
SRC=sys.argv[1].rstrip('/')+'/'
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img')+'/'
def src(n):return glob.glob(SRC+f'{n}.*')[0]
BAUM=['eiche','buche','birke','linde','fichte','kiefer','tanne_k','apfel','kirsche','weide','busch','bluehbusch','hecke','schilf','fels','stumpf']
MAUER=['m_a','m_b','ecke_s','ecke_n','ecke_o','ecke_w','tor_a','tor_b','mturm','gang','luecke','tuer','pal_a','pal_b','pal_ecke','pal_tor']
# Ordner: (Bildnummer, Spalten, Zeilen, Namen, größte Kante, Gitterlinien)
S=[
 ('stadt/leute',20,4,4,['haendler','marktfrau','fischer','traeger','matrose','junge','gaensemagd','moench','ratsherr','wache','bauer','magd','schmied','zimmermann','dame','bettler'],160,0),
 ('stadt/turm',34,3,2,['t1','t2','t3','t4','t5',''],320,0),
 ('stadt/turm',33,3,2,['w_t1','w_t2','w_t3','w_t4','w_t5',''],320,0),
 ('stadt/mauer',32,4,4,MAUER,256,1),
 ('stadt/mauer',31,4,4,['w_'+m for m in MAUER],256,0),
 ('stadt/baum',37,4,4,BAUM,256,0),
 ('stadt/baum',35,4,4,['h_'+b for b in BAUM],256,0),
 ('stadt/baum',36,4,4,['w_'+b for b in BAUM],256,0),
 ('stadt/winter2',39,2,2,['fischer','rot','blau','creme'],360,0),
 ('stadt/winter2',38,2,2,['ocker','schmal','eck','kate'],360,0),
]
def key(a):
  r,g,b=[a[...,i].astype(np.float32) for i in range(3)]
  d=g-np.maximum(r,b);al=np.clip(1-(d-25)/55,0,1)
  return np.dstack([r,np.minimum(g,np.maximum(r,b)+8),b,al*255])
for name,n,C,Rw,labels,MAXS,grid in S:
  im=np.asarray(Image.open(src(n)).convert('RGB'));H,W=im.shape[:2];cw,ch=W/C,H/Rw;k=key(im)
  if grid:
    for i in range(1,C):x=int(i*cw);k[:,x-6:x+6,3]=0
    for i in range(1,Rw):y=int(i*ch);k[y-6:y+6,:,3]=0
    k[:8,:,3]=0;k[-8:,:,3]=0;k[:,:8,3]=0;k[:,-8:,3]=0
  a=ndimage.binary_opening(k[...,3]>40,iterations=1);lab,nl=ndimage.label(a)
  objs=ndimage.find_objects(lab);sizes=ndimage.sum(a,lab,range(1,nl+1));cells=[[] for _ in range(C*Rw)]
  for i,sl in enumerate(objs):
    if sizes[i]<40:continue
    cy,cx=ndimage.center_of_mass(lab[sl]==i+1);cy+=sl[0].start;cx+=sl[1].start
    cells[min(Rw-1,int(cy//ch))*C+min(C-1,int(cx//cw))].append(i+1)
  os.makedirs(R+name,exist_ok=True)
  for c,lb in enumerate(labels):
    if not lb:continue
    if not cells[c]:print('LEER',name,lb);continue
    m=ndimage.binary_dilation(np.isin(lab,cells[c]),iterations=2)
    ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    t=k[y0:y1,x0:x1].copy();t[...,3]*=m[y0:y1,x0:x1]
    img=Image.fromarray(np.clip(t,0,255).astype(np.uint8),'RGBA');s=min(1,MAXS/max(img.size))
    if s<1:img=img.resize((round(img.width*s),round(img.height*s)),Image.LANCZOS)
    img.save(R+f'{name}/{lb}.webp',quality=85,method=6)
# Texturen: quadratisch zuschneiden, Ränder überblenden, damit sie nahtlos kacheln
TEX={30:'gras',29:'pflaster',28:'planken',27:'kai_stein',26:'wasser',25:'schnee',24:'eis',23:'sand',22:'weg',21:'pflaster_w'}
def seamless(a,b=0.18):
  a=a.astype(np.float32);n=a.shape[0];w=int(n*b)
  sh=np.roll(np.roll(a,n//2,0),n//2,1)  # halb verschoben: Nähte in der Mitte
  y,x=np.mgrid[0:n,0:n];d=np.minimum(np.minimum(x,n-1-x),np.minimum(y,n-1-y))
  m=np.clip(d/w,0,1)[...,None]          # am Rand das verschobene Bild, innen das Original
  return (a*m+sh*(1-m)).astype(np.uint8)
os.makedirs(R+'stadt/boden',exist_ok=True)
for n,lb in TEX.items():
  im=Image.open(src(n)).convert('RGB');W,H=im.size
  if n==27:im=im.crop((40,0,40+620,620))  # Kai: unten ist Wasser
  elif W!=H:s=min(W,H);im=im.crop(((W-s)//2,(H-s)//2,(W-s)//2+s,(H-s)//2+s))
  im=im.resize((512,512),Image.LANCZOS)
  Image.fromarray(seamless(np.asarray(im))).save(R+f'stadt/boden/{lb}.webp',quality=86,method=6)
print('fertig')
