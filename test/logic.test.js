// Lädt logic.js ohne Browser und prüft die Spielregeln
const fs=require("fs"),path=require("path"),assert=require("assert");
const src=fs.readFileSync(path.join(__dirname,"../js/logic.js"),"utf8");
const run=new Function("assert",src+`
const dry=w=>{for(let d=0;d<w.len;d+=5){const p=along(w,d);if(isLand(p.x,p.y))return false}return true};
T.forEach((a,i)=>T.forEach((b,j)=>{if(i!==j)assert(dry(way(i,j)),a[0]+" - "+b[0]+" führt über Land")}));
console.log("ok  alle Hafenwege liegen im Wasser");

fresh();let s=S.ships[0];S.gold=500;const g0=S.gold;trade(s,3,5);assert.equal(s.hold[3],5);trade(s,3,-5);assert.equal(s.hold[3],0);assert(S.gold<g0,"Kaufen und sofort verkaufen darf keinen Gewinn bringen");
trade(s,3,999);assert(load(s)<=s.cap&&S.gold>=0);
console.log("ok  Markt, Laderaum und Geld bleiben in Grenzen");

fresh();s=S.ships[0];
for(let k=0;k<300;k++){const d=R()<.4?{t:Math.floor(R()*T.length)}:{p:[R()*W,R()*H]};if(d.t===s.at)continue;order(s,d);assert(dry(wayOf(s)),"freier Weg führt über Land");for(let i=R()*60;i>0&&moving(s);i--)advance(.2);if(R()<.2&&moving(s))halt(s);assert(load(s)<=s.cap)}
console.log("ok  freies Segeln, Umkehren und Anhalten");

fresh();s=S.ships[0];S.gold=1500;startRoute(s,[{t:10,g:6},{t:22,g:7}]);for(let i=0;i<400;i++)advance(.25);assert(s.route.earn>0);
console.log("ok  Handelsroute bringt Gewinn:",Math.round(s.route.earn),"Taler in 100 Tagen");
`);
run(assert);
