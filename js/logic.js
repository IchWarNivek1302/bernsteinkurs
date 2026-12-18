// Spielregeln ohne Oberfläche: Markt, Schiffe, Kontore, Betriebe, Piraten, Aufträge, Ansehen, Zeit
const NG=G.length;
// Schiffstyp: Name, Laderaum, Tempo, Preis, Farbe, Mannschaft mindestens, höchstens, Kanonen höchstens, ab Rang
const KINDS=[["Schnigge",40,1.15,900,"#b92f1d",5,14,2,0],["Kogge",90,1,2600,"#1d6b74",10,26,4,0],["Holk",170,.85,6500,"#6b3a7a",16,40,8,2],["Kraweel",260,1.05,14000,"#2d6a3a",22,60,12,4]];
const NAMES=["Möwe","Seestern","Nordlicht","Alma","Sturmvogel","Frieda","Walross","Morgenrot","Bernsteinherz","Graugans","Silberling","Hoffnung","Tide","Kranich","Abendstern","Lotte","Seebär","Brise","Margarete","Austernfischer"];
// Rang: Titel, nötiges Vermögen, nötiges Ansehen in der Heimatstadt
const RANKS=[["Hausierer",0,0],["Krämer",4000,8],["Händler",12000,15],["Kaufmann",35000,25],["Großkaufmann",90000,35],["Ratsherr",200000,50],["Bürgermeister",400000,65],["Bundesvogt",800000,80]];
const SEASON=["Frühling","Sommer","Herbst","Winter"],FARM=[0,8,9,13,16];
const HOME=10,GUN=250,GUNROOM=4,HIRE=15,WAGE=1.2,KONTOR=3000,STOREUP=1500,BIZWAGE=30,MAXBIZ=8;
// Betriebe: Zutaten je hergestelltem Stück
const NEED={4:[[0,.5]],6:[[8,.8]],10:[[1,.15]],11:[[3,.1]],12:[[3,.1]],15:[[5,.5],[1,.3]],17:[[1,.6]],18:[[3,.15]]};
const bizOut=g=>Math.round(1100/G[g][1])/10,bizCost=g=>Math.round((900+G[g][1]*35)/100)*100,canBiz=(t,g)=>T[t][3].includes(g)&&g!==19;
const PIRN=["Einaug-Jörn","Rote Gesche","Hinnerk Schlagetot","Die Nebelkrähe","Mads Messer","Grete Grimm","Sturmbart","Lütte Lorenz","Der Graue Abt","Kalle Klabaster","Wilde Wiebke","Ole Ohnefurcht"];
const HOUSES=["Haus Vandersee","Familie Grotkop","Witwe Ahlers","Gebrüder Tamm","Haus Brodersen","Familie Quandt"];

let S;
const sum=a=>a.reduce((x,y)=>x+y,0),load=s=>sum(s.hold),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const say=x=>{S.log.unshift([Math.floor(S.t),x]);S.log.length=Math.min(S.log.length,60)};
// Kalender: Spielbeginn ist der 1. März
const month=()=>Math.floor((S.t+60)/30)%12,season=()=>[3,3,0,0,0,1,1,1,2,2,2,3][month()];
const ICE_Y=380,iceOn=()=>[11,0,1].includes(month()),iceF=y=>y<ICE_Y?(month()===11?.7:month()<2?.45:1):1;

/* Markt */
const popK=t=>S.pop[t]/4000;
const baseT=(t,g)=>G[g][2]*popK(t)*(T[t][4].includes(g)?1.4:1);
const prodS=g=>FARM.includes(g)?[.9,1.2,1.5,.45][season()]:g===2?[1,1.1,1,.6][season()]:1;
const demS=g=>g===1||g===14?[1,.8,1.1,1.6][season()]:g===4||g===13?[1,1.25,1,.9][season()]:1;
const evt=(t,g)=>S.ev.find(e=>e.t===t&&e.g===g);
const natural=(t,g)=>{const e=evt(t,g),own=T[t][3].includes(g);return baseT(t,g)*(e?e.k:own?1.7*prodS(g):T[t][4].includes(g)?.3:.85)/demS(g)};
const price=(t,g,s=S.stock[t][g])=>G[g][1]*1.8*Math.exp(-.6*Math.max(0,s)/baseT(t,g));
const buyP=(t,g)=>Math.ceil(price(t,g)*1.04),sellP=(t,g)=>Math.max(1,Math.floor(price(t,g,S.stock[t][g]+1)*.96));
const see=t=>{S.known[t]={d:Math.floor(S.t),p:G.map((_,g)=>sellP(t,g)),b:G.map((_,g)=>buyP(t,g))}};
// Versorgung einer Stadt mit den Waren, die sie braucht (0 bis 1)
const supply=t=>sum(T[t][4].map(g=>Math.min(1,S.stock[t][g]/(baseT(t,g)*.5))))/T[t][4].length;

/* Schiffe */
const room=s=>s.cap-(s.guns||0)*GUNROOM,space=x=>(x.kon?x.cap:room(x))-load(x);
const cond=s=>s.hp==null?1:(.55+.45*s.hp/100)*(s.crew>=KINDS[s.k][5]?1:.5);
const eff=s=>s.spd*cond(s);
const newShip=(k,at)=>({id:S.nid++,name:NAMES.find(n=>!S.ships.some(s=>s.name===n))||"Schiff "+S.nid,k,cap:KINDS[k][1],spd:KINDS[k][2],val:Math.round(KINDS[k][3]*.6),hold:G.map(()=>0),paid:G.map(()=>0),at,from:at,to:at,dist:0,route:null,hp:100,crew:KINDS[k][5],guns:0});
const windF=a=>1+.45*Math.cos(a-S.wind),SPEED=110;
const inStorm=(x,y)=>S.storms.some(o=>Math.hypot(o.x-x,o.y-y)<o.r);
const sailT=(w,spd,d0=0)=>{let t=0;for(let i=1;i<w.p.length;i++){const l=w.s[i]-Math.max(d0,w.s[i-1]);if(l>0)t+=l/(SPEED*spd*windF(Math.atan2(w.p[i][1]-w.p[i-1][1],w.p[i][0]-w.p[i-1][0]))*iceF(w.p[i][1]))}return t};
const etaW=(w,spd,d0)=>Math.max(1,Math.ceil(sailT(w,spd,d0))),eta=(a,b,spd,d0)=>etaW(way(a,b),spd,d0);
// Schiff liegt im Hafen (at), vor Anker (anchor) oder fährt; w ist ein freier Weg, sonst gilt from-to
const moving=s=>s.at<0&&!s.anchor,wayOf=s=>s.w||way(s.from,s.to);
const here=s=>{if(s.at>=0)return xy(PORT[s.at]);if(s.anchor)return s.anchor;const p=along(wayOf(s),s.dist);return[p.x,p.y]};
const plan=(s,d)=>{if(s.at>=0&&d.t>=0)return way(s.at,d.t);const a=here(s),e=d.t>=0?PORT[d.t]:nearFree(d.p);return find(nearFree(a),e,a,d.t>=0?xy(e):isFree(d.p)?d.p:xy(e))};
function order(s,d){if(s.at>=0&&d.t>=0)return depart(s,d.t);const w=plan(s,d);if(s.at>=0)s.from=s.at;s.w=w;s.at=-1;s.anchor=null;s.to=d.t>=0?d.t:-1;s.dist=0}
function halt(s){s.anchor=here(s);s.w=null;s.to=-1;s.dist=0}
function depart(s,to){if(s.at<0||s.at===to)return;s.from=s.at;s.to=to;s.dist=0;s.at=-1;s.w=s.anchor=null}

/* Handel. x ist ein Schiff oder ein Kontor; gehandelt wird nur in der Stadt, in der x gerade liegt. */
function trade(x,g,n,ok=()=>true){const t=x.at;if(!(t>=0)||!S.stock[t])return[0,0];let k=0,tot=0;
 if(n>0)while(k<n&&space(x)>0&&S.stock[t][g]>=1&&S.gold>=buyP(t,g)&&ok(buyP(t,g))){const p=buyP(t,g);S.gold-=p;x.paid[g]+=p;S.stock[t][g]--;x.hold[g]++;k++;tot+=p}
 else while(k<-n&&x.hold[g]>0&&ok(sellP(t,g))){const p=sellP(t,g),c=x.paid[g]/x.hold[g];if(S.stock[t][g]<baseT(t,g)*.6)fame(t,G[g][1]/2500);S.gold+=p;S.turn+=p;x.paid[g]-=c;S.stock[t][g]++;x.hold[g]--;k++;tot+=p-c}
 see(t);return[k,tot]}
// Umladen zwischen Schiff und Kontor derselben Stadt; n > 0 bringt Ware ins Kontor
function shift(s,ko,g,n){if(s.at<0||s.at!==ko.at)return 0;const[a,b]=n>0?[s,ko]:[ko,s],m=Math.min(Math.abs(n),a.hold[g],space(b));if(m<=0)return 0;
 const c=a.paid[g]/a.hold[g]*m;a.hold[g]-=m;a.paid[g]-=c;b.hold[g]+=m;b.paid[g]+=c;return m}

/* Ansehen und Rang */
const fame=(t,x)=>{S.rep[t]=clamp(S.rep[t]+x,0,100)};
const maxShips=()=>4+S.rank*2,maxKontor=()=>1+S.rank;
const kontors=()=>S.kon.filter(Boolean);
const worth=()=>S.gold-S.debt+sum(S.ships.map(s=>s.val+s.guns*GUN*.6+sum(s.hold.map((n,g)=>n*G[g][1]))))+sum(kontors().map(k=>KONTOR*.6+(k.cap-300)/200*STOREUP*.6+sum(k.hold.map((n,g)=>n*G[g][1]))+sum(k.biz.map((n,g)=>n*bizCost(g)*.6))));
const nextRank=()=>RANKS[S.rank+1];
function checkRank(){const w=worth();let up=false;while(nextRank()&&w>=nextRank()[1]&&S.rep[HOME]>=nextRank()[2]){S.rank++;up=true}
 if(up)say(`Der Rat von ${T[HOME][0]} ernennt dich zum ${RANKS[S.rank][0]}. Du darfst jetzt ${maxShips()} Schiffe und ${maxKontor()} Kontore haben.`);return up}

/* Werft und Schenke */
function buyShip(t,k){const K=KINDS[k];if(S.gold<K[3]||S.ships.length>=maxShips()||S.rank<K[8])return null;S.gold-=K[3];const n=newShip(k,t);S.ships.push(n);say(`Die ${n.name} läuft in ${T[t][0]} vom Stapel.`);return n}
function sellShip(s){if(S.ships.length<2||s.at<0||load(s)||s.route)return false;S.gold+=Math.round(s.val*(.4+.6*s.hp/100))+s.guns*Math.round(GUN*.6);S.ships.splice(S.ships.indexOf(s),1);S.jobs=S.jobs.filter(j=>j.ship!==s.id);say(`Die ${s.name} ist verkauft.`);return true}
const fixCost=s=>Math.ceil((100-s.hp)*KINDS[s.k][3]/260);
function repair(s){const c=fixCost(s);if(s.at<0||!c||S.gold<c)return false;S.gold-=c;s.hp=100;return true}
function hire(s,n){if(s.at<0)return 0;const max=KINDS[s.k][6],m=n>0?Math.min(n,max-s.crew,Math.floor(S.sail[s.at]),Math.floor(S.gold/HIRE)):Math.max(n,-s.crew);if(!m)return 0;s.crew+=m;if(m>0){S.gold-=m*HIRE;S.sail[s.at]-=m}else S.sail[s.at]-=m;return m}
function arm(s,n){if(s.at<0)return 0;let m=0;if(n>0)while(m<n&&s.guns<KINDS[s.k][7]&&S.gold>=GUN&&space(s)>=GUNROOM){s.guns++;S.gold-=GUN;m++}else while(m<-n&&s.guns>0){s.guns--;S.gold+=Math.round(GUN*.6);m++}return m}

/* Kontore und Betriebe */
const newKontor=t=>({at:t,kon:1,cap:300,hold:G.map(()=>0),paid:G.map(()=>0),biz:G.map(()=>0),mgr:G.map(()=>[0,0,0]),idle:-1});
function buildKontor(t){if(S.kon[t]||kontors().length>=maxKontor()||S.gold<KONTOR)return false;S.gold-=KONTOR;S.kon[t]=newKontor(t);fame(t,3);see(t);say(`Dein Kontor in ${T[t][0]} ist eröffnet.`);return true}
function storeUp(t){const k=S.kon[t];if(!k||k.cap>=1300||S.gold<STOREUP)return false;S.gold-=STOREUP;k.cap+=200;return true}
function buildBiz(t,g){const k=S.kon[t],c=bizCost(g);if(!k||!canBiz(t,g)||sum(k.biz)>=MAXBIZ||S.gold<c)return false;S.gold-=c;k.biz[g]++;fame(t,2);say(`In ${T[t][0]} arbeitet ein neuer Betrieb für ${G[g][0]}.`);return true}
function sellBiz(t,g){const k=S.kon[t];if(!k||!k.biz[g])return false;k.biz[g]--;S.gold+=Math.round(bizCost(g)*.5);return true}
const kontorCost=k=>12+k.cap/100*3+sum(k.biz)*BIZWAGE+(k.mgr.some(m=>m[0])?8:0);
// Tagesarbeit eines Kontors: Betriebe herstellen, Verwalter handelt
function work(k){const t=k.at;
 k.biz.forEach((n,g)=>{if(!n)return;const full=n*bizOut(g)*(FARM.includes(g)?prodS(g):1),need=NEED[g]||[];
  const out=Math.max(0,Math.min(Math.floor(full+R()),space(k),...need.map(([i,q])=>Math.floor(k.hold[i]/q))));
  if(out<full*.5){if(k.idle!==g){k.idle=g;const miss=need.find(([i,q])=>k.hold[i]<full*q);say(`Betriebe in ${T[t][0]} stocken: ${miss?"es fehlt "+G[miss[0]][0]:"das Lager ist voll"}.`)}}else if(k.idle===g)k.idle=-1;
  if(!out)return;for(const[i,q]of need){const u=Math.min(k.hold[i],Math.floor(out*q+R())),c=k.hold[i]?k.paid[i]/k.hold[i]*u:0;k.hold[i]-=u;k.paid[i]-=c;k.paid[g]+=c}
  k.paid[g]+=n*BIZWAGE*Math.min(1,out/full);k.hold[g]+=out});
 k.mgr.forEach(([m,p,n],g)=>{if(m===1&&k.hold[g]>n)trade(k,g,-Math.min(30,Math.floor(k.hold[g]-n)),x=>x>=p);if(m===2&&k.hold[g]<n)trade(k,g,Math.min(30,Math.ceil(n-k.hold[g])),x=>x<=p&&S.gold-x>=300)})}

/* Aufträge im Rathaus */
function newOffer(t){const r=R(),id=S.nid++;
 if(r<.25&&S.pir.length){const p=pick(S.pir);if(!S.offers.some(o=>o.pid===p.id)&&!S.jobs.some(o=>o.pid===p.id))return{id,type:"jagd",t,pid:p.id,name:p.name,pay:Math.round((500+p.guns*160+p.crew*20)/50)*50,due:S.t+90,end:S.t+25}}
 if(r<.6){const g=pick(T[t][4]),n=clamp(Math.round(G[g][2]*popK(t)*(.25+R()*.3)/5)*5,10,120);return{id,type:"lief",t,g,n,pay:Math.round(n*G[g][1]*(1.45+R()*.4)/10)*10+100,due:S.t+25+Math.floor(R()*25),end:S.t+20}}
 let to;do to=Math.floor(R()*T.length);while(to===t);const d=eta(t,to,1);
 return{id,type:R()<.5?"brief":"gast",t,to,pay:Math.round((120+d*45+(R()*80))/10)*10,due:S.t+Math.ceil(d*1.7)+4,end:S.t+15}}
function accept(o,sel){if(S.jobs.length>=4)return"Du hast schon vier offene Aufträge.";const ship=(o.type==="brief"||o.type==="gast")?(sel&&sel.at===o.t?sel:S.ships.find(s=>s.at===o.t)):null;
 if((o.type==="brief"||o.type==="gast")&&!ship)return"Dafür muss ein Schiff von dir im Hafen liegen.";
 S.offers=S.offers.filter(x=>x!==o);S.jobs.push({...o,ship:ship?.id});say(`Auftrag angenommen: ${jobText(o)}.`);return null}
const jobText=o=>o.type==="lief"?`${o.n} ${G[o.g][0]} nach ${T[o.t][0]}`:o.type==="jagd"?`Kopfgeld auf ${o.name}`:o.type==="brief"?`Brief nach ${T[o.to][0]}`:`Reisende nach ${T[o.to][0]}`;
// Lieferung aus einem Schiff oder Kontor in der Auftragsstadt
function deliver(j,x){if(j.type!=="lief"||x.at!==j.t||x.hold[j.g]<j.n)return false;const c=x.paid[j.g]/x.hold[j.g]*j.n;x.hold[j.g]-=j.n;x.paid[j.g]-=c;S.stock[j.t][j.g]+=j.n;done(j);return true}
function done(j){S.jobs=S.jobs.filter(x=>x!==j);S.gold+=j.pay;S.turn+=j.pay;fame(j.t,6);if(j.to>=0)fame(j.to,2);say(`Auftrag erfüllt: ${jobText(j)}. Lohn ${j.pay} Taler.`)}
function donate(t,x){if(S.gold<x)return false;S.gold-=x;fame(t,x/150);say(`${T[t][0]} dankt für deine Spende von ${x} Taler.`);return true}
const loanMax=()=>Math.max(0,Math.round((1500+S.rank*4000+Math.max(0,worth())*.25)/100)*100-S.debt);
function borrow(x){x=Math.min(x,loanMax());if(x<=0)return false;S.debt+=x;S.gold+=x;return true}
function repay(x){x=Math.min(x,S.debt,S.gold);if(x<=0)return false;S.debt-=x;S.gold-=x;if(S.debt<1)S.debt=0;return true}

/* Piraten */
const strength=s=>(s.guns*6+s.crew)*(.5+.5*s.hp/100),pstr=p=>p.guns*6+p.crew;
const winChance=(a,b)=>a**1.5/(a**1.5+b**1.5);
const fleeChance=s=>clamp(.45+(eff(s)-.9)*1.3,.1,.85);
function spawnPirate(){for(let k=0;k<400;k++){const i=Math.floor(R()*free.length),[x,y]=xy(i);if(!free[i]||PORT.some(p=>Math.hypot(xy(p)[0]-x,xy(p)[1]-y)<300))continue;
 const guns=2+Math.floor(R()*(2+S.rank)),p={id:S.nid++,name:PIRN.find(n=>!S.pir.some(q=>q.name===n))||"Namenloser Freibeuter",x,y,w:null,dist:0,guns,crew:10+Math.floor(R()*(8+S.rank*3)),cool:0,bounty:Math.round((200+guns*90)/10)*10};
 S.pir.push(p);say(`Seeleute warnen: ${p.name} kapert Schiffe auf See.`);return p}}
function pirMove(p,d){const tg=S.ships.filter(s=>s.at<0).map(s=>[s,here(s)]).map(([s,q])=>[s,q,Math.hypot(q[0]-p.x,q[1]-p.y)]).filter(a=>a[2]<280&&clear([p.x,p.y],a[1])).sort((a,b)=>a[2]-b[2])[0];
 if(tg&&p.cool<=S.t){const[,q,l]=tg,v=Math.min(l,SPEED*.95*d);p.x+=(q[0]-p.x)/l*v;p.y+=(q[1]-p.y)/l*v;p.ang=Math.atan2(q[1]-p.y,q[0]-p.x);p.w=null;return}
 if(!p.w||p.dist>=p.w.len){let e;for(let k=0;k<30;k++){const i=Math.floor(R()*free.length),c=xy(i);if(free[i]&&Math.hypot(c[0]-p.x,c[1]-p.y)<700&&PORT.every(o=>Math.hypot(xy(o)[0]-c[0],xy(o)[1]-c[1])>140)){e=i;break}}if(e==null)return;p.w=find(nearFree([p.x,p.y]),e,[p.x,p.y],xy(e));p.dist=0}
 p.dist+=SPEED*.8*d;const a=along(p.w,p.dist);p.x=a.x;p.y=a.y;p.ang=a.ang}
const loot=(s,k)=>{let n=0;s.hold.forEach((h,g)=>{const m=Math.floor(h*k);if(m){s.paid[g]-=s.paid[g]/h*m;s.hold[g]-=m;n+=m}});return n};
function sinkPirate(p){S.pir=S.pir.filter(q=>q!==p);S.offers=S.offers.filter(o=>o.pid!==p.id);const j=S.jobs.find(o=>o.pid===p.id);if(j)done(j)}
function lose(s){S.ships.splice(S.ships.indexOf(s),1);S.jobs=S.jobs.filter(j=>j.ship!==s.id);
 if(!S.ships.length){const n=newShip(0,HOME);S.ships.push(n);fame(HOME,-8);say(`Der Rat von ${T[HOME][0]} leiht dir die ${n.name}, damit dein Handel weitergeht.`)}}
// Ausgang eines Kampfes, liefert einen Bericht
function fight(s,p,k=1){const a=strength(s)*k,b=pstr(p),win=R()<winChance(a,b);S.fights++;
 if(win){s.hp=Math.max(5,s.hp-Math.round(4+26*R()*b/(a+b)));s.crew-=Math.floor(s.crew*.12*R());S.gold+=p.bounty;S.bounty+=p.bounty;S.wins++;let g=Math.floor(R()*NG),n=Math.min(space(s),Math.round(80/G[g][1]*(1+R()*2)));if(n>0)s.hold[g]+=n;
  const t=nearest(here(s));fame(t,4);fame(HOME,2);sinkPirate(p);const r=`Sieg! Die ${s.name} versenkt ${p.name}. Kopfgeld ${p.bounty} Taler${n>0?`, erbeutet: ${n} ${G[g][0]}`:""}.`;say(r);return r}
 s.hp-=Math.round(25+35*R());s.crew-=Math.ceil(s.crew*.3);const n=loot(s,.7);p.cool=S.t+5;p.guns=Math.min(14,p.guns+1);
 if(s.hp<=0){const r=`Die ${s.name} wurde von ${p.name} gekapert und ist verloren.`;say(r);lose(s);return r}
 const r=`Niederlage gegen ${p.name}. Die ${s.name} ist schwer beschädigt${n?`, ${n} Fässer Ladung sind fort`:""}.`;say(r);return r}
function flee(s,p){if(R()<fleeChance(s)){p.cool=S.t+3;const r=`Die ${s.name} entkommt ${p.name}.`;say(r);return r}return"Flucht misslungen. "+fight(s,p,.8)}
function yieldTo(s,p){p.cool=S.t+6;const n=loot(s,.5);let r;if(n)r=`${p.name} plündert die ${s.name}: ${n} Fässer Ladung sind weg.`;else{const x=Math.min(800,Math.floor(S.gold*.1));S.gold-=x;r=`${p.name} findet keine Ladung und erpresst ${x} Taler.`}say(r);return r}
// Schiffe auf Routen entscheiden selbst
const autoFight=(s,p)=>strength(s)>=pstr(p)*.9?fight(s,p):load(s)?yieldTo(s,p):flee(s,p);
const nearest=q=>{let b=0,d=1e9;T.forEach((t,i)=>{const e=Math.hypot(t[1]-q[0],t[2]-q[1]);if(e<d){d=e;b=i}});return b};

/* Routen: Halt {t, load:[Waren], mode:"sell"|"kontor"} */
function doStop(s){const r=s.route,st=r.stops[r.i],t=s.at,k=S.kon[t],keep=new Set(st.load);
 if(s.hp<55&&S.gold>fixCost(s)+300)repair(s);if(s.crew<KINDS[s.k][5])hire(s,KINDS[s.k][5]-s.crew);
 if(st.mode==="kontor"&&k)G.forEach((_,g)=>{if(s.hold[g]&&!keep.has(g))shift(s,k,g,s.hold[g])});
 G.forEach((_,g)=>{if(!s.hold[g]||keep.has(g))return;const c=s.paid[g]/s.hold[g];r.earn+=trade(s,g,-9999,p=>p>=c)[1];if(s.hold[g])r.earn+=trade(s,g,-Math.ceil(s.hold[g]/2))[1]});
 r.i=(r.i+1)%r.stops.length;const nx=r.stops[r.i],toK=nx.mode==="kontor"&&S.kon[nx.t];
 st.load.forEach((g,i)=>{const share=()=>Math.floor(space(s)/(st.load.length-i));if(k&&share()>0)shift(s,k,g,-Math.min(share(),k.hold[g]));
  if(share()>0)trade(s,g,share(),p=>S.gold-p>=200&&(toK?p<=G[g][1]*1.15:p<S.known[nx.t].p[g]*.92))});
 depart(s,nx.t)}
function startRoute(s,stops){s.route={stops:stops.map(x=>({t:x.t,load:[...x.load],mode:x.mode||"sell"})),i:0,earn:0,since:Math.floor(S.t)};if(s.at<0)return order(s,{t:stops[0].t});const i=stops.findIndex(x=>x.t===s.at);if(i>=0){s.route.i=i;doStop(s)}else depart(s,stops[0].t)}

/* Treibgut, Stürme, Ereignisse */
function salvage(s){const[x,y]=here(s),i=S.loot.findIndex(l=>Math.hypot(l.x-x,l.y-y)<42);if(i<0)return;const l=S.loot[i],n=Math.min(l.n,space(s));if(n<=0)return;s.hold[l.g]+=n;l.n-=n;if(!l.n)S.loot.splice(i,1);say(`Die ${s.name} birgt Treibgut: ${n} ${G[l.g][0]}.`)}
function drift(){for(let k=0;k<50;k++){const i=Math.floor(R()*free.length),[x,y]=xy(i);if(free[i]&&PORT.every(p=>Math.hypot(xy(p)[0]-x,xy(p)[1]-y)>130)){const g=Math.floor(R()*NG);S.loot.push({x,y,g,n:Math.max(2,Math.min(20,Math.round(150/G[g][1]*(.6+R())))),end:S.t+40});return}}}
function storm(){const i=Math.floor(R()*free.length);if(!free[i])return;const[x,y]=xy(i);S.storms.push({x,y,r:110+R()*90,end:S.t+4+R()*6});say("Ein Sturm zieht über die See. Schiffe darin werden langsam und nehmen Schaden.")}
function event(){const t=Math.floor(R()*T.length);if(S.ev.some(e=>e.t===t))return;const r=R();
 if(r<.08){[1,10].forEach(g=>{S.ev.push({t,g,k:.05,end:S.t+30});S.stock[t][g]=Math.min(S.stock[t][g],baseT(t,g)*.1)});S.pop[t]*=.97;return say(`Feuer in ${T[t][0]}! Für den Wiederaufbau fehlen Holz und Ziegel.`)}
 if(r<.16){[4,13,18].forEach(g=>{S.ev.push({t,g,k:.15,end:S.t+15});S.stock[t][g]=Math.min(S.stock[t][g],baseT(t,g)*.2)});return say(`${T[t][0]} feiert ein großes Fest. Bier, Wein und Fleisch sind gefragt.`)}
 const short=R()<.65,g=short?(R()<.7?pick(T[t][4]):Math.floor(R()*NG)):(R()<.7?pick(T[t][3]):Math.floor(R()*NG));
 S.ev.push({t,g,k:short?.05:2.4,end:S.t+25});S.stock[t][g]=short?Math.min(S.stock[t][g],baseT(t,g)*.1):Math.max(S.stock[t][g],baseT(t,g)*2.2);
 say(short?pick([`In ${T[t][0]} wird ${G[g][0]} knapp.`,`${T[t][0]} zahlt Höchstpreise für ${G[g][0]}.`]):`In ${T[t][0]} quellen die Speicher über: ${G[g][0]} ist billig.`)}
// Dringend: gemeldeter Mangel (1) oder Überschuss (-1), solange der Speicher es noch hergibt
const urgent=t=>{for(const e of S.ev){if(e.t!==t)continue;const x=S.stock[t][e.g]/baseT(t,e.g);if(e.k<1?x<.5:x>1.3)return{g:e.g,d:e.k<1?1:-1}}return null};
const stir=()=>{for(let i=0;i<60&&S.ev.length<5;i++)event();while(S.loot.length<3)drift()};

/* Spielstand */
function fresh(){S={v:3,t:0,gold:1500,debt:0,nid:1,rank:0,turn:0,fights:0,wins:0,bounty:0,ships:[],ev:[],stock:[],known:[],loot:[],storms:[],pir:[],kon:T.map(()=>null),offers:[],jobs:[],hist:[],
 pop:T.map(t=>t[5]),rep:T.map((_,i)=>i===HOME?20:3),sail:T.map(t=>Math.round(6+t[5]/500)),wind:R()*6.28,log:[],houses:HOUSES.map(n=>({n,w:Math.round(3000+R()*9000)})),
 riv:[0,4,9,13,16,20,7,18].map(a=>({at:a,from:a,to:a,dist:0,n:0,g:0,spd:.9}))};
 S.stock=T.map((_,t)=>G.map((_,g)=>natural(t,g)*(.85+R()*.3)));stir();T.forEach((_,t)=>{see(t);if(R()<.5)S.offers.push(newOffer(t))});
 S.ships.push(newShip(0,HOME));S.ships[0].crew=7;S.offers=S.offers.filter(o=>o.t!==HOME);S.offers.push({...newOffer(HOME),type:"lief",g:2,n:30,pay:900,due:40,end:30});S.kon[HOME]=newKontor(HOME);
 say(`Dein Vater hinterlässt dir ein Kontor in ${T[HOME][0]} und die Schnigge ${S.ships[0].name}. Mach etwas daraus!`)}
// Ältere Spielstände auf Version 3 bringen
function upgrade(o){S=o;const pad=a=>{while(a.length<NG)a.push(0);return a};
 if(o.v===1){const old=o;fresh();S.t=old.day||0;S.gold=old.gold;S.ships[0].cap=[40,60,90,130][old.ship]||40;old.hold.forEach((n,g)=>{S.ships[0].hold[g]=n;S.ships[0].paid[g]=old.paid[g]});return}
 if(o.v===2){S.v=3;S.debt=0;S.rank=0;S.turn=0;S.fights=S.wins=S.bounty=0;S.storms=[];S.pir=[];S.kon=T.map(()=>null);S.offers=[];S.jobs=[];S.hist=[];S.pop=T.map(t=>t[5]);S.rep=T.map((_,i)=>i===HOME?20:3);S.sail=T.map(t=>Math.round(6+t[5]/500));S.houses=HOUSES.map(n=>({n,w:Math.round(3000+R()*9000)}));
  S.stock.forEach((a,t)=>{for(let g=a.length;g<NG;g++)a.push(natural(t,g))});S.ships.forEach(s=>{pad(s.hold);pad(s.paid);s.hp=100;s.crew=KINDS[s.k][5];s.guns=0;if(s.route)s.route.stops=s.route.stops.map(x=>({t:x.t,load:x.g>=0?[x.g]:[],mode:"sell"}))});
  for(const r of S.riv)r.spd??=.9;while(S.riv.length<8)S.riv.push({at:7,from:7,to:7,dist:0,n:0,g:0,spd:.9});T.forEach((_,t)=>see(t));checkRank();say("Neue Zeiten: Kontore, Betriebe, Piraten und Aufträge sind da.")}
 S.loot??=[];S.storms??=[];S.pir??=[];S.offers??=[];S.jobs??=[];S.hist??=[]}

/* Zeit */
function rival(r){const a=r.at;if(r.n)S.stock[a][r.g]+=r.n;let best=0,to=(a+1)%T.length;r.n=0;
 T.forEach((_,b)=>{if(b===a)return;const far=Math.hypot(T[a][1]-T[b][1],T[a][2]-T[b][2])+300;G.forEach((_,g)=>{const m=(price(b,g)-price(a,g))*R()/far;if(m>best&&S.stock[a][g]>15){best=m;to=b;r.g=g}})});
 if(best){r.n=Math.min(25,Math.floor(S.stock[a][r.g]/2));S.stock[a][r.g]-=r.n}depart(r,to)}
function move(s,d){const w=wayOf(s),a=along(w,s.dist),st=inStorm(a.x,a.y);s.dist+=SPEED*eff(s)*windF(a.ang)*iceF(a.y)*(st?.55:1)*d;
 if(s.hp!=null){s.hp=Math.max(st?8:1,s.hp-(st?1.4:.07)*d)}
 if(s.dist<w.len)return false;if(s.to>=0)s.at=s.from=s.to;else s.anchor=w.p[w.p.length-1];s.w=null;s.dist=0;return true}
function tick(){const day=Math.floor(S.t);S.loot=S.loot.filter(l=>l.end>S.t);if(R()<.12&&S.loot.length<5)drift();S.wind+=(R()-.5)*.6;S.ev=S.ev.filter(e=>e.end>S.t);
 S.storms=S.storms.filter(o=>o.end>S.t);if(R()<.07&&S.storms.length<2)storm();
 // Kosten
 const cost=sum(S.ships.map(s=>s.crew*WAGE+s.cap/40))+sum(kontors().map(kontorCost));S.gold-=Math.round(cost);S.cost=Math.round(cost);
 if(S.debt){S.debt=Math.round(S.debt*1.0012)}
 if(S.gold<0){S.debt+=-S.gold;S.gold=0;fame(HOME,-1);say("Die Kasse ist leer: Der Geldverleiher hat deine Rechnungen bezahlt. Das kostet Zinsen.")}
 // Städte
 T.forEach((_,t)=>{G.forEach((_,g)=>{const s=S.stock[t][g];S.stock[t][g]=Math.max(0,s+(natural(t,g)-s)*.08+(R()-.5)*.02*baseT(t,g))});
  const k=S.kon[t];S.pop[t]=clamp(S.pop[t]*(1+.0015*(supply(t)-.55)+(k?sum(k.biz)*.00008:0)),1500,25000);S.sail[t]=Math.min(30,S.sail[t]+.4);fame(t,S.rep[t]>10?-.02:0)});
 for(const k of kontors()){work(k);see(k.at)}
 S.ships.forEach(s=>s.at>=0&&see(s.at));
 if(R()<.24)event();
 // Aufträge
 S.offers=S.offers.filter(o=>o.end>S.t&&(o.type!=="jagd"||S.pir.some(p=>p.id===o.pid)));
 if(R()<.5){const t=Math.floor(R()*T.length);if(S.offers.filter(o=>o.t===t).length<2){const o=newOffer(t);if(o)S.offers.push(o)}}
 for(const j of[...S.jobs])if(j.due<S.t){S.jobs=S.jobs.filter(x=>x!==j);fame(j.t,-5);say(`Auftrag verfehlt: ${jobText(j)}. Dein Ansehen in ${T[j.t][0]} leidet.`)}
 // Piraten tauchen erst nach drei Wochen auf
 const most=Math.min(6,1+Math.floor(S.t/120)+Math.floor(S.rank/2));if(S.t>20&&S.pir.length<most&&R()<.05)spawnPirate();
 S.houses.forEach(h=>h.w=Math.round(h.w*(1.0022+(R()-.5)*.008)));
 S.hist.push([day,Math.round(worth())]);if(S.hist.length>240)S.hist.shift();checkRank()}
// Zeit vorrücken; liefert Meldungen, auf die der Spieler reagieren muss: {s} wartet auf Befehl, {s,p} Piratenbegegnung
function advance(d){const day=Math.floor(S.t),out=[];S.t+=d;
 for(const s of[...S.ships])if(moving(s)){const end=move(s,d);salvage(s);if(!end)continue;if(s.at<0){say(`Die ${s.name} liegt auf See vor Anker.`);out.push({s});continue}
  see(s.at);for(const j of[...S.jobs])if((j.type==="brief"||j.type==="gast")&&j.ship===s.id&&j.to===s.at)done(j);
  if(s.route&&s.route.stops[s.route.i].t===s.at)doStop(s);else if(s.route)depart(s,s.route.stops[s.route.i].t);else{say(`Die ${s.name} ist in ${T[s.at][0]} angekommen.`);out.push({s})}}
 for(const r of S.riv)if(r.at>=0||move(r,d))rival(r);
 for(const o of S.storms){o.x+=Math.cos(S.wind)*25*d;o.y+=Math.sin(S.wind)*25*d}
 for(const p of[...S.pir]){pirMove(p,d);if(p.cool>S.t)continue;for(const s of S.ships){if(s.at>=0||!S.pir.includes(p))continue;const q=here(s);if(Math.hypot(q[0]-p.x,q[1]-p.y)<30){p.cool=S.t+1;if(s.route)autoFight(s,p);else out.push({s,p});break}}}
 if(Math.floor(S.t)>day)tick();return out}
