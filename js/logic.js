// Spielregeln ohne Oberfläche: Waren, Städte, Wegsuche, Markt, Schiffe, Zeit
const R=Math.random,pick=a=>a[Math.floor(R()*a.length)];
// Ware: Name, Grundpreis, übliche Lagermenge
const G=[["Getreide",12,100],["Holz",9,100],["Fisch",16,85],["Salz",22,75],["Bier",26,68],["Eisen",38,54],["Tuch",52,44],["Bernstein",90,28],["Wolle",18,80],["Honig",30,60],["Ziegel",10,100],["Leder",34,56],["Käse",24,70],["Wein",60,40],["Pelze",78,32],["Werkzeug",64,38]];
// Stadt: Name, x, y, stellt her, braucht
const T=[["Ravnsund",470,138,[2,1],[0,6,4,13]],["Lindholt",800,168,[1,14],[3,2,5,12]],["Hohenkliff",1120,392,[10,5],[0,9,11,4]],["Birkmünde",1430,132,[1,9],[2,15,6,8]],["Eisenfurt",1668,232,[5,15],[0,4,7,12]],["Kaltwyk",1960,226,[14,2],[13,10,0,6]],["Nordertor",2290,292,[14,11],[4,3,15,1]],
["Dornhafen",2276,700,[8,12],[1,5,2,9]],["Weizwarden",2250,985,[0,4],[10,3,7,11]],["Goldau",2140,1418,[0,13],[5,1,3,14]],["Salzhorn",1655,1272,[3,6],[1,7,2,8]],["Grauwasser",1290,1438,[11,10],[12,5,13,2]],["Rotenwall",985,1186,[13,6],[14,3,1,15]],["Tuchwede",580,1452,[6,8],[11,9,0,7]],["Süderlo",300,1204,[13,9],[2,10,14,5]],
["Walsund",164,640,[2,3],[4,15,8,1]],["Achtermoor",182,928,[10,8],[0,3,13,6]],["Robbensand",560,470,[2,11],[12,1,0,5]],["Möwenoog",560,880,[7,2],[4,0,6,10]],["Steinholm",1040,642,[10,15],[2,9,4,14]],["Heringsriff",1244,842,[2,3],[0,11,1,13]],["Falkenö",1848,720,[12,4],[15,8,7,3]],["Krähenholm",1955,1070,[7,9],[12,6,10,4]]];
const KINDS=[["Schnigge",40,1.15,900,"#b92f1d"],["Kogge",90,1,2600,"#1d6b74"],["Holk",170,.85,6500,"#6b3a7a"]],MAXF=8;
const NAMES=["Möwe","Seestern","Nordlicht","Alma","Sturmvogel","Frieda","Walross","Morgenrot"];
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

let S;const evt=(t,g)=>S.ev.find(e=>e.t===t&&e.g===g);
const natural=(t,g)=>{const e=evt(t,g);return G[g][2]*(e?e.k:T[t][3].includes(g)?1.7:T[t][4].includes(g)?.3:.85)};
const price=(t,g,s=S.stock[t][g])=>G[g][1]*1.8*Math.exp(-.6*Math.max(0,s)/G[g][2]);
const buyP=(t,g)=>Math.ceil(price(t,g)*1.03),sellP=(t,g)=>Math.max(1,Math.floor(price(t,g,S.stock[t][g]+1)*.97));
const load=s=>s.hold.reduce((a,b)=>a+b,0),sum=a=>a.reduce((x,y)=>x+y,0);
const worth=()=>S.gold+sum(S.ships.map(s=>s.val+sum(s.hold.map((n,g)=>n*G[g][1]))));
const say=x=>{S.log.unshift([Math.floor(S.t),x]);S.log.length=Math.min(S.log.length,40)};
const see=t=>{S.known[t]={d:Math.floor(S.t),p:G.map((_,g)=>sellP(t,g)),b:G.map((_,g)=>buyP(t,g))}};
const newShip=(k,at)=>({id:S.nid++,name:NAMES.find(n=>!S.ships.some(s=>s.name===n))||"Schiff "+S.nid,k,cap:KINDS[k][1],spd:KINDS[k][2],val:Math.round(KINDS[k][3]*.6),hold:G.map(()=>0),paid:G.map(()=>0),at,from:at,to:at,dist:0,route:null});
function fresh(){S={v:2,loot:[],t:0,gold:500,nid:1,ships:[],ev:[],stock:[],wind:R()*6.28,log:[],known:[],riv:[0,4,9,13,16,20].map(a=>({at:a,from:a,to:a,dist:0,n:0,g:0,spd:.9}))};
 S.stock=T.map((_,t)=>G.map((_,g)=>natural(t,g)*(.85+R()*.3)));stir();T.forEach((_,t)=>see(t));S.ships.push(newShip(0,10));say("Händlerbriefe aus allen Häfen sind da: Du kennst die heutigen Preise.")}
// Spielstände des ersten Entwurfs übernehmen
function convert(o){const town=["Ravnsund","Lindholt","Eisenfurt","Goldau","Salzhorn","Möwenoog"][o.at];fresh();S.t=o.day||0;S.gold=o.gold;const s=S.ships[0];s.at=s.from=s.to=T.findIndex(t=>t[0]===town);s.cap=[40,60,90,130][o.ship]||40;o.hold.forEach((n,g)=>{s.hold[g]=n;s.paid[g]=o.paid[g]});T.forEach((_,t)=>see(t));say("Dein bisheriger Spielstand segelt in der neuen Welt weiter.")}
const windF=a=>1+.45*Math.cos(a-S.wind),SPEED=110;
const sailT=(w,spd,d0=0)=>{let t=0;for(let i=1;i<w.p.length;i++){const l=w.s[i]-Math.max(d0,w.s[i-1]);if(l>0)t+=l/(SPEED*spd*windF(Math.atan2(w.p[i][1]-w.p[i-1][1],w.p[i][0]-w.p[i-1][0])))}return t};
const etaW=(w,spd,d0)=>Math.max(1,Math.ceil(sailT(w,spd,d0))),eta=(a,b,spd,d0)=>etaW(way(a,b),spd,d0);
// Schiff liegt im Hafen (at), vor Anker (anchor) oder fährt; w ist ein freier Weg, sonst gilt from-to
const moving=s=>s.at<0&&!s.anchor,wayOf=s=>s.w||way(s.from,s.to);
const here=s=>{if(s.at>=0)return xy(PORT[s.at]);if(s.anchor)return s.anchor;const p=along(wayOf(s),s.dist);return[p.x,p.y]};
const plan=(s,d)=>{if(s.at>=0&&d.t>=0)return way(s.at,d.t);const a=here(s),e=d.t>=0?PORT[d.t]:nearFree(d.p);return find(nearFree(a),e,a,d.t>=0?xy(e):isFree(d.p)?d.p:xy(e))};
function order(s,d){if(s.at>=0&&d.t>=0)return depart(s,d.t);const w=plan(s,d);if(s.at>=0)s.from=s.at;s.w=w;s.at=-1;s.anchor=null;s.to=d.t>=0?d.t:-1;s.dist=0}
function halt(s){s.anchor=here(s);s.w=null;s.to=-1;s.dist=0}
function trade(s,g,n,ok=()=>true){let k=0,tot=0;const t=s.at;
 if(n>0)while(k<n&&load(s)<s.cap&&S.stock[t][g]>=1&&S.gold>=buyP(t,g)&&ok(buyP(t,g))){const p=buyP(t,g);S.gold-=p;s.paid[g]+=p;S.stock[t][g]--;s.hold[g]++;k++;tot+=p}
 else while(k<-n&&s.hold[g]>0&&ok(sellP(t,g))){const p=sellP(t,g),c=s.paid[g]/s.hold[g];S.gold+=p;s.paid[g]-=c;S.stock[t][g]++;s.hold[g]--;k++;tot+=p-c}
 see(t);return[k,tot]}
function depart(s,to){if(s.at<0||s.at===to)return;s.from=s.at;s.to=to;s.dist=0;s.at=-1;s.w=s.anchor=null}
function doStop(s){const r=s.route,st=r.stops[r.i];
 G.forEach((_,g)=>{if(!s.hold[g]||g===st.g)return;const c=s.paid[g]/s.hold[g];r.earn+=trade(s,g,-999,p=>p>=c)[1];if(s.hold[g])r.earn+=trade(s,g,-Math.ceil(s.hold[g]/2))[1]});
 r.i=(r.i+1)%r.stops.length;const nx=r.stops[r.i].t;if(st.g>=0)trade(s,st.g,999,p=>S.gold-p>=50&&p<S.known[nx].p[st.g]*.92);depart(s,nx)}
function startRoute(s,stops){s.route={stops:stops.map(x=>({...x})),i:0,earn:0,since:Math.floor(S.t)};if(s.at<0)return order(s,{t:stops[0].t});const i=stops.findIndex(x=>x.t===s.at);if(i>=0){s.route.i=i;doStop(s)}else depart(s,stops[0].t)}
// Treibgut einsammeln
function salvage(s){const[x,y]=here(s),i=S.loot.findIndex(l=>Math.hypot(l.x-x,l.y-y)<42);if(i<0)return;const l=S.loot[i],n=Math.min(l.n,s.cap-load(s));if(!n)return;s.hold[l.g]+=n;l.n-=n;if(!l.n)S.loot.splice(i,1);say(`Die ${s.name} birgt Treibgut: ${n} ${G[l.g][0]}.`)}
function drift(){for(let k=0;k<50;k++){const i=Math.floor(R()*free.length),[x,y]=xy(i);if(free[i]&&PORT.every(p=>Math.hypot(xy(p)[0]-x,xy(p)[1]-y)>130)){const g=Math.floor(R()*G.length);S.loot.push({x,y,g,n:Math.max(2,Math.min(20,Math.round(150/G[g][1]*(.6+R())))),end:S.t+40});return}}}
function tick(){S.loot=S.loot.filter(l=>l.end>S.t);if(R()<.12&&S.loot.length<5)drift();S.gold=Math.max(0,S.gold-sum(S.ships.map(s=>Math.round(s.cap/15))));S.wind+=(R()-.5)*.6;S.ev=S.ev.filter(e=>e.end>S.t);
 T.forEach((_,t)=>G.forEach((_,g)=>{const s=S.stock[t][g];S.stock[t][g]=Math.max(0,s+(natural(t,g)-s)*.08+(R()-.5)*.02*G[g][2])}));
 if(R()<.24)event()}
function event(){const t=Math.floor(R()*T.length);if(S.ev.some(e=>e.t===t))return;const short=R()<.65,g=short?(R()<.7?pick(T[t][4]):Math.floor(R()*G.length)):(R()<.7?pick(T[t][3]):Math.floor(R()*G.length));
 S.ev.push({t,g,k:short?.05:2.4,end:S.t+25});S.stock[t][g]=short?Math.min(S.stock[t][g],G[g][2]*.1):Math.max(S.stock[t][g],G[g][2]*2.2);
 say(short?pick([`In ${T[t][0]} wird ${G[g][0]} knapp.`,`${T[t][0]} zahlt Höchstpreise für ${G[g][0]}.`]):`In ${T[t][0]} quellen die Speicher über: ${G[g][0]} ist billig.`)}
// Dringend: gemeldeter Mangel (1) oder Überschuss (-1), solange der Speicher es noch hergibt
const urgent=t=>{const e=S.ev.find(e=>e.t===t);if(!e)return null;const x=S.stock[t][e.g]/G[e.g][2];return e.k<1?(x<.5?{g:e.g,d:1}:null):(x>1.3?{g:e.g,d:-1}:null)};
const stir=()=>{for(let i=0;i<60&&S.ev.length<5;i++)event();while(S.loot.length<3)drift()};
function move(s,d){s.dist+=SPEED*s.spd*windF(along(wayOf(s),s.dist).ang)*d;const w=wayOf(s);if(s.dist<w.len)return false;if(s.to>=0)s.at=s.from=s.to;else s.anchor=w.p[w.p.length-1];s.w=null;s.dist=0;return true}
function rival(r){const a=r.at;if(r.n)S.stock[a][r.g]+=r.n;let best=0,to=(a+1)%T.length;r.n=0;
 T.forEach((_,b)=>{if(b===a)return;const far=Math.hypot(T[a][1]-T[b][1],T[a][2]-T[b][2])+300;G.forEach((_,g)=>{const m=(price(b,g)-price(a,g))*R()/far;if(m>best&&S.stock[a][g]>15){best=m;to=b;r.g=g}})});
 if(best){r.n=Math.min(12,Math.floor(S.stock[a][r.g]/2));S.stock[a][r.g]-=r.n}depart(r,to)}
// Zeit vorrücken; liefert Schiffe, die auf einen Befehl warten
function advance(d){const day=Math.floor(S.t),out=[];S.t+=d;
 for(const s of S.ships)if(moving(s)){const end=move(s,d);salvage(s);if(!end)continue;if(s.at<0){say(`Die ${s.name} liegt auf See vor Anker.`);out.push(s);continue}see(s.at);if(s.route&&s.route.stops[s.route.i].t===s.at)doStop(s);else if(s.route)depart(s,s.route.stops[s.route.i].t);else{say(`Die ${s.name} ist in ${T[s.at][0]} angekommen.`);out.push(s)}}
 for(const r of S.riv)if(r.at>=0||move(r,d))rival(r);
 if(Math.floor(S.t)>day){tick();S.ships.forEach(s=>s.at>=0&&see(s.at))}return out}
