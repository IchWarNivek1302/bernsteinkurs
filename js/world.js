// Welt ohne Oberfläche: Waren, Städte, Küsten, Wasserraster und Wegsuche
const R=Math.random,pick=a=>a[Math.floor(R()*a.length)];
// Ware: Name, Grundpreis, übliche Lagermenge bei 4000 Einwohnern. Nur hinten anhängen.
const G=[["Getreide",12,100],["Holz",9,100],["Fisch",16,85],["Salz",22,75],["Bier",26,68],["Eisen",38,54],["Tuch",52,44],["Bernstein",90,28],["Wolle",18,80],["Honig",30,60],["Ziegel",10,100],["Leder",34,56],["Käse",24,70],["Wein",60,40],["Pelze",78,32],["Werkzeug",64,38],
 ["Hanf",20,70],["Pech",28,50],["Fleisch",32,55],["Gewürze",110,22]];
// Stadt: Name, x, y, stellt her, braucht, Einwohner zu Beginn. Nur hinten anhängen.
const T=[["Ravnsund",470,138,[2,1],[0,6,4,13,19],5200],["Lindholt",800,168,[1,14,17],[3,2,5,12],3800],["Hohenkliff",1120,392,[10,5],[0,9,11,4,18],4200],["Birkmünde",1430,132,[1,9],[2,15,6,8,16],3600],["Eisenfurt",1668,232,[5,15],[0,4,7,12,19],4800],["Kaltwyk",1960,226,[14,2,17],[13,10,0,6,18],3000],["Nordertor",2290,292,[14,11],[4,3,15,1,19],4000],
["Dornhafen",2276,700,[8,12,18],[1,5,2,9],3400],["Weizwarden",2250,985,[0,4,16],[10,3,7,11],4600],["Goldau",2140,1418,[0,13,19],[5,1,3,14],6200],["Salzhorn",1655,1272,[3,6],[1,7,2,8,17],5600],["Grauwasser",1290,1438,[11,10],[12,5,13,2],3900],["Rotenwall",985,1186,[13,6],[14,3,1,15,16],4400],["Tuchwede",580,1452,[6,8,16],[11,9,0,7],4100],["Süderlo",300,1204,[13,9,18],[2,10,14,5],3500],
["Walsund",164,640,[2,3,18],[4,15,8,1],3300],["Achtermoor",182,928,[10,8,16],[0,3,13,6],2800],["Robbensand",560,470,[2,11,17],[12,1,0,5],2600],["Möwenoog",560,880,[7,2],[4,0,6,10,17],2900],["Steinholm",1040,642,[10,15],[2,9,4,14,18],3700],["Heringsriff",1244,842,[2,3],[0,11,1,13,17],3100],["Falkenö",1848,720,[12,4],[15,8,7,3,16],3300],["Krähenholm",1955,1070,[7,9,19],[12,6,10,4],2700]];
// Küsten als Stützpunkte, Inseln eigene Formen
const SHAPES=[
[[-1400,-1400],[3500,-1400],[3500,260],[2330,300],[2180,180],[1960,230],[1840,380],[1700,330],[1640,170],[1420,130],[1220,220],[1120,400],[1010,420],[930,250],[760,160],[560,200],[420,120],[200,180],[-1400,150]],
[[-1400,3200],[-1400,1250],[120,1290],[300,1200],[430,1290],[480,1430],[680,1460],[860,1360],[930,1200],[1040,1180],[1120,1330],[1290,1440],[1530,1400],[1650,1270],[1830,1250],[1950,1380],[2140,1420],[2280,1300],[3500,1260],[3500,3200]],
[[3500,500],[2380,560],[2270,700],[2330,860],[2240,980],[2350,1080],[3500,1060]],
[[-1400,480],[90,520],[170,640],[110,800],[190,930],[80,1020],[-1400,1040]],
[[700,640],[860,560],[1040,640],[1180,620],[1300,720],[1240,850],[1080,820],[960,900],[780,850],[660,760]],
[[1560,620],[1700,560],[1830,640],[1850,800],[1740,900],[1600,860],[1530,740]],
[[380,420],[510,400],[580,490],[530,590],[400,580],[340,500]],
[[380,830],[500,780],[570,880],[520,1010],[400,1000],[340,920]],
[[1330,1040],[1450,1000],[1520,1080],[1440,1160],[1330,1140]],
[[1960,1000],[2060,960],[2120,1050],[2050,1140],[1950,1100]],
[[1430,420],[1520,400],[1550,470],[1480,520],[1410,490]],
[[2030,580],[2110,560],[2140,640],[2070,690],[2010,650]],
[[760,1080],[830,1070],[840,1130],[770,1150]],[[690,400],[740,390],[760,440],[700,455]]];
const smooth=p=>{const o=[],n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];for(let k=0;k<8;k++){const t=k/8;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}return o};
const LAND=SHAPES.map(smooth);
const isLand=(x,y)=>LAND.some(p=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c});
// Wasserraster für die Wegsuche
const W=2400,H=1600,C=20,NX=W/C,NY=H/C,free=new Uint8Array(NX*NY);
for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const a=x*C+10,b=y*C+10;free[y*NX+x]=[-20,0,20].every(i=>[-20,0,20].every(j=>!isLand(a+i,b+j)))?1:0}
const DIR=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
{const q=[46*NX+70],seen=new Uint8Array(NX*NY);seen[q[0]]=1;while(q.length){const c=q.pop(),x=c%NX,y=c/NX|0;for(const[a,b]of DIR.slice(0,4)){const u=x+a,v=y+b,k=v*NX+u;if(u>=0&&v>=0&&u<NX&&v<NY&&free[k]&&!seen[k]){seen[k]=1;q.push(k)}}}free.forEach((_,i)=>free[i]=seen[i])}
const PORT=T.map(([,x,y])=>{let b=1e9,r;free.forEach((f,i)=>{if(f){const d=(i%NX*C+10-x)**2+((i/NX|0)*C+10-y)**2;if(d<b){b=d;r=i}}});return r});
const xy=i=>[i%NX*C+10,(i/NX|0)*C+10];
const clear=(p,q)=>{const n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/6);for(let i=0;i<=n;i++)if(!free[((p[1]+(q[1]-p[1])*i/n)/C|0)*NX+((p[0]+(q[0]-p[0])*i/n)/C|0)])return false;return true};
const cache={};
function way(a,b){const key=a+"-"+b;if(cache[key])return cache[key];if(a>b)return cache[key]=measure([...way(b,a).p].reverse());return cache[key]=find(PORT[a],PORT[b],xy(PORT[a]),xy(PORT[b]))}
const isFree=p=>p[0]>=0&&p[1]>=0&&p[0]<W&&p[1]<H&&free[(p[1]/C|0)*NX+(p[0]/C|0)]===1;
const nearFree=p=>{if(isFree(p))return(p[1]/C|0)*NX+(p[0]/C|0);let b=1e9,r=0;free.forEach((f,i)=>{if(f){const d=(i%NX*C+10-p[0])**2+((i/NX|0)*C+10-p[1])**2;if(d<b){b=d;r=i}}});return r};
// Weg zwischen zwei Wasserzellen mit genauen Anfangs- und Endpunkten
function find(s,e,p0,p1){const ex=e%NX,ey=e/NX|0,cost=new Float32Array(NX*NY).fill(1e9),from=new Int32Array(NX*NY).fill(-1),heap=[[0,s]];cost[s]=0;
 const push=n=>{let i=heap.push(n)-1;while(i){const p=i-1>>1;if(heap[p][0]<=n[0])break;heap[i]=heap[p];i=p}heap[i]=n};
 const pop=()=>{const r=heap[0],n=heap.pop();if(heap.length){let i=0;for(;;){let c=2*i+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=n[0])break;heap[i]=heap[c];i=c}heap[i]=n}return r};
 while(heap.length){const c=pop()[1];if(c===e)break;const x=c%NX,y=c/NX|0;for(const[i,j]of DIR){const u=x+i,v=y+j,k=v*NX+u;if(u<0||v<0||u>=NX||v>=NY||!free[k]||i&&j&&!(free[y*NX+u]&&free[v*NX+x]))continue;const d=cost[c]+Math.hypot(i,j);if(d<cost[k]-1e-4){cost[k]=d;from[k]=c;push([d+Math.hypot(u-ex,v-ey),k])}}}
 const raw=[];for(let c=e;c>=0;c=from[c])raw.unshift(xy(c));if(raw.length<2)return measure([p0,p1]);raw[0]=p0;raw[raw.length-1]=p1;const p=[raw[0]];let i=0;while(i<raw.length-1){let j=raw.length-1;while(j>i+1&&!clear(raw[i],raw[j]))j--;p.push(raw[j]);i=j}
 return measure(p)}
const measure=p=>{const s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,s,len:s[s.length-1]}};
function along(w,d){let i=1;while(i<w.p.length-1&&w.s[i]<d)i++;const a=w.p[i-1],b=w.p[i],u=Math.min(1,Math.max(0,(d-w.s[i-1])/(w.s[i]-w.s[i-1]||1)));return{x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u,ang:Math.atan2(b[1]-a[1],b[0]-a[0]),i}}
