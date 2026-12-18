// Lädt world.js und logic.js ohne Browser und prüft die Spielregeln
const fs=require("fs"),path=require("path"),assert=require("assert");
const src=["world.js","logic.js"].map(f=>fs.readFileSync(path.join(__dirname,"../js",f),"utf8")).join("\n");
const ok=m=>console.log("ok  "+m);
const run=new Function("assert","ok",src+`
const dry=w=>{for(let d=0;d<w.len;d+=5){const p=along(w,d);if(isLand(p.x,p.y))return false}return true};
T.forEach((a,i)=>T.forEach((b,j)=>{if(i!==j)assert(dry(way(i,j)),a[0]+" - "+b[0]+" führt über Land")}));
ok("alle Hafenwege liegen im Wasser");

G.forEach((g,i)=>{assert(T.filter(t=>t[3].includes(i)).length>=2,g[0]+" wird zu selten hergestellt");assert(T.filter(t=>t[4].includes(i)).length>=1,g[0]+" braucht niemand")});
T.forEach(t=>assert(!t[3].some(g=>t[4].includes(g)),t[0]+" stellt eine Ware her und braucht sie zugleich"));
ok("jede Ware hat Hersteller und Abnehmer");

fresh();let s=S.ships[0];S.gold=500;const g0=S.gold;trade(s,3,5);assert.equal(s.hold[3],5);trade(s,3,-5);assert.equal(s.hold[3],0);assert(S.gold<g0,"Kaufen und sofort verkaufen darf keinen Gewinn bringen");
trade(s,3,999);assert(load(s)<=room(s)&&S.gold>=0);
ok("Markt, Laderaum und Geld bleiben in Grenzen");

// Fehler aus dem Spiel: Wer aus der Stadt hinaussegelt, kann dort nichts mehr kaufen oder verkaufen
fresh();s=S.ships[0];S.gold=5000;const town=s.at;order(s,{t:0});advance(.3);assert(moving(s));
const before=JSON.stringify([S.gold,s.hold,S.stock[town]]);
for(let g=0;g<NG;g++){trade(s,g,10);trade(s,g,-10)}
assert.equal(JSON.stringify([S.gold,s.hold,S.stock[town]]),before,"Handel auf See darf nichts verändern");
s.hold[2]=5;const k=S.kon[town];assert.equal(shift(s,k,2,5),0,"Umladen ins Kontor nur im selben Hafen");
assert(!repair(s)&&!hire(s,3)&&!arm(s,1),"Werft und Schenke nur im Hafen");
ok("unterwegs ist kein Handel mit der Stadt möglich");

fresh();s=S.ships[0];
for(let k=0;k<300;k++){const d=R()<.4?{t:Math.floor(R()*T.length)}:{p:[R()*W,R()*H]};if(d.t===s.at)continue;order(s,d);assert(dry(wayOf(s)),"freier Weg führt über Land");for(let i=R()*60;i>0&&moving(s);i--)advance(.2);if(R()<.2&&moving(s))halt(s);assert(load(s)<=room(s));if(!S.ships.includes(s))s=S.ships[0]}
ok("freies Segeln, Umkehren und Anhalten");

fresh();s=S.ships[0];const ko=S.kon[HOME];S.gold=3000;trade(ko,3,20);assert.equal(ko.hold[3],20);
assert.equal(shift(s,ko,3,-8),8);assert.equal(s.hold[3],8);assert.equal(shift(s,ko,3,8),8);assert.equal(ko.hold[3],20);
S.gold=50000;assert(buildBiz(HOME,6));ko.hold[8]=100;const tuch=ko.hold[6];for(let i=0;i<10;i++)work(ko);assert(ko.hold[6]>tuch&&ko.hold[8]<100,"Tuchweberei verarbeitet Wolle");
assert(!buildBiz(HOME,0),"Getreide wächst nicht in Salzhorn");
ok("Kontor, Umladen und Betriebe:",Math.round(ko.hold[6]-tuch),"Tuch in 10 Tagen");

fresh();s=S.ships[0];S.gold=1500;startRoute(s,[{t:10,load:[6],mode:"sell"},{t:22,load:[7],mode:"sell"}]);for(let i=0;i<400;i++)advance(.25);assert(s.route.earn>0);
ok("Handelsroute bringt Gewinn: "+Math.round(s.route.earn)+" Taler in 100 Tagen");

fresh();s=S.ships[0];const p=spawnPirate();s.guns=12;s.crew=60;let w=0;for(let i=0;i<50;i++){const a=strength(s),b=pstr(p);w+=winChance(a,b)}assert(w/50>.8);
S.pir=[p];const r=fight(s,p);assert(typeof r==="string");
fresh();s=S.ships[0];const q=spawnPirate();s.hold[2]=30;yieldTo(s,q);assert.equal(s.hold[2],15);
ok("Piraten: Kampf und Plünderung");

fresh();S.gold=1e6;assert(checkRank()&&S.rank>=1);ok("Aufstieg zum "+RANKS[S.rank][0]);

fresh();for(let i=0;i<4000;i++){const out=advance(.25);for(const e of out)if(e.p)fight(e.s,e.p)}
T.forEach((_,t)=>G.forEach((_,g)=>assert(Number.isFinite(S.stock[t][g])&&S.stock[t][g]>=0)));assert(S.pop.every(n=>n>=1500&&n<=25000));assert(Number.isFinite(worth()));
const ps=T.map((_,t)=>price(t,0));ok("1000 Tage Welt laufen stabil, Getreide kostet "+Math.round(Math.min(...ps))+" bis "+Math.round(Math.max(...ps))+" Taler, "+S.pir.length+" Piraten");

const old={v:2,loot:[],t:50,gold:900,nid:3,ships:[{id:1,name:"Möwe",k:0,cap:40,spd:1.15,val:540,hold:Array(16).fill(1),paid:Array(16).fill(10),at:3,from:3,to:3,dist:0,route:{stops:[{t:3,g:2},{t:5,g:-1}],i:0,earn:0,since:0}}],ev:[],stock:T.map(()=>Array(16).fill(50)),wind:1,log:[],known:[],riv:[{at:0,from:0,to:0,dist:0,n:0,g:0,spd:.9}]};
upgrade(JSON.parse(JSON.stringify(old)));assert.equal(S.v,3);assert.equal(S.ships[0].hold.length,NG);assert.equal(S.stock[0].length,NG);assert.deepEqual(S.ships[0].route.stops[0].load,[2]);for(let i=0;i<40;i++)advance(.25);
ok("alter Spielstand (Version 2) lädt weiter");
`);
run(assert,(...a)=>console.log("ok  "+a.join(" ")));
