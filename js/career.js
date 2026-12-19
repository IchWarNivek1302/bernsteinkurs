// Karrieremodus ohne DOM: Missionen, Fortschritt, Lohn, Mappe im Rathaus der Heimatstadt
// Zähler kommen aus ev() in logic.js (S.car.c), Bedienhandlungen aus carUI(). Entwurf: werkzeug/karriere-entwurf.md
// Figuren: Name, Rolle, Gesicht (img/kapitaene/p…)
const CARF=[["Ohm Wessel","alter Lotse aus Talen",7]];
// Kapitel 1 bis 22 (Namen) und was man darin gelernt hat (Handbuch, Kapitelende)
const CARKAP=["","Leinen los","Der erste Gewinn","Ein eigenes Haus","Eine kleine Flotte","Wind und Wetter","Kanonen und Klingen","Bürger der Stadt","Werftkunst","Schatten im Hafen","Rat und Würde",
 "Bürgermeister von Beckelü","Die Bernsteinküste","Haus gegen Haus","Der Graue Abt","Pelze aus dem Osten","Meisterin Holt","Die Witwe Ahlers","Ratsherr","Eis und Gold","Der Eldermann","Bundesvogt","Mettes Netz"];
const CARLEARN={
 1:["Karte ziehen und zoomen, die Übersicht oben links, die ganze See mit dem Kartenknopf oder Taste M.","Das Tempo stellst du oben ein: Pause, 1× zum Steuern, 5× und mehr für lange Fahrten.","Roten Punkt antippen segelt hin, lange drücken (Rechtsklick) im Zeitraffer. Aufs Meer tippen lenkt um, Anhalten ankert.","Das Stadtbild antippen geht an Land, jedes Gebäude lässt sich öffnen.","Die Geldanzeige öffnet das Kontorbuch mit Flotte, Chronik, Einstellungen und drei Speicherplätzen."],
 2:["Kauf, wo eine Ware hergestellt wird, verkauf, wo sie gebraucht wird.","Günstige Waren sind im Markt hervorgehoben. Jedes Fass verschiebt den Preis ein wenig.","Über dem Markt wählst du die Menge: 1, 5, 10 oder alles. Gekauftes gibst du zum selben Preis zurück, solange das Schiff dort liegt.","Warenketten: Städte brauchen Zutaten, sonst wird ihre Ware knapp und teuer.","Aufträge nimmst du persönlich im Rathaus an und lieferst pünktlich. Briefe und Reisende bringen Geld nebenbei.","Im Kontorbuch unter Flotte steht der Gewinn jedes Schiffs."]};
// Ziele: U Bedienhandlung, N Zähler seit Missionsbeginn (Ort t, Ware g), H Zustand jetzt
const cU=(u,l)=>({u,x:1,l}),cN=(k,t,g,x,l)=>({k,t,g,x,l}),cH=(h,x,l)=>({h,x,l});
const CARHAT={pm:()=>Math.max(0,...S.ships.map(s=>shipPL(s)[0]))};
// Mission: id, Kapitel, Figur, Titel, Text, Ziele, Hinweis, Lohn {g Taler, r [Stadt, Ansehen]}, fix = nicht ablehnbar,
// sel = Element, das golden umrandet wird, town = Ring um die Stadt auf der Karte, on = Vorbereitung beim Start
const CAR=[
 {id:"L01",kap:1,ti:"Ein Blick über die See",fix:1,tx:"Bevor wir irgendwohin fahren: Schau dich um. Die See ist groß, und du solltest wissen, wo was liegt.",go:[cU("ziehen","Karte mit dem Finger verschieben")],hi:"Mit einem Finger übers Meer ziehen, am PC mit gedrückter Maustaste.",pay:{g:20}},
 {id:"L02",kap:1,ti:"Näher heran",fix:1,tx:"Mit alten Augen sieht man nicht weit. Zum Glück hast du junge.",go:[cU("zoomrein","Näher heran"),cU("zoomraus","Wieder weiter weg")],hi:"Zwei Finger auseinander und zusammen, am PC das Mausrad oder + und − oben rechts.",sel:"#zi,#zo",pay:{g:20}},
 {id:"L03",kap:1,ti:"Die kleine Karte",fix:1,tx:"Oben links hängt die Übersicht über die ganze See. Mit + und − daneben zoomst du sie, und am Griff am Rand ziehst du sie größer.",go:[cU("minizoom","Übersicht zoomen"),cU("minigross","Übersicht größer oder kleiner ziehen")],hi:"+ oder − neben der Übersicht, dann den Griff am rechten Rand ziehen.",sel:"#mzi,#mzo,#mgrip",pay:{g:20}},
 {id:"L04",kap:1,ti:"Die ganze See",fix:1,tx:"Und wenn du dich verirrt hast: Der Knopf mit der Karte zeigt alles auf einmal. Am PC reicht die Taste M.",go:[cU("weltkarte","Ganze Karte zeigen")],hi:"Kartenknopf unter der Übersicht oder Taste M.",sel:"#wmap",pay:{g:20}},
 {id:"L05",kap:1,ti:"Die Zeit in deiner Hand",fix:1,tx:"Auf See vergehen Tage. Oben stellst du ein, wie schnell. Pause zum Nachdenken, 1× zum Steuern, 5× und mehr für lange Fahrten.",go:[cU("tempo0","Pause"),cU("tempo1","1×"),cU("tempo5","5× oder schneller")],hi:"Oben die Pause und der Schieber (am PC die Knöpfe), dazu Leertaste und die Tasten 1 bis 4.",sel:"#speed",pay:{g:30}},
 {id:"L06",kap:1,ti:"Die erste Fahrt",tx:"Stockrost liegt gleich nebenan. Tipp den roten Punkt der Stadt an, dann segelt die Möwe hin, ganz gemütlich mit 1×.",go:[cN("ankunft",13,null,1,"In Stockrost ankommen")],hi:"Den roten Punkt von Stockrost antippen (Linksklick).",town:13,pay:{g:60}},
 {id:"L07",kap:1,ti:"Zeitraffer",tx:"Für den Rückweg nimm Schwung: Lange auf den Punkt von Beckelü drücken, am PC Rechtsklick. Dann geht es im Zeitraffer nach Hause.",go:[cU("segeln10","Im Zeitraffer lossegeln"),cN("ankunft",10,null,1,"In Beckelü ankommen")],hi:"Lange auf den roten Punkt von Beckelü drücken oder Rechtsklick.",town:10,pay:{g:60}},
 {id:"L08",kap:1,ti:"Kurs ändern",tx:"Unterwegs fällt dir etwas ein? Tipp einfach aufs Meer, dann dreht die Möwe sofort. Mit Anhalten ankert sie, wo sie gerade ist.",go:[cU("umlenken","Unterwegs aufs Meer tippen"),cU("anhalten","Anhalten")],hi:"Irgendwohin lossegeln, dann aufs Meer tippen, dann unten Anhalten.",sel:'[data-a="stop"]',pay:{g:40}},
 {id:"L09",kap:1,ti:"Hinein in die Stadt",tx:"Tipp das Stadtbild von Beckelü an, nicht den roten Punkt. Dann gehst du an Land. Jedes Gebäude lässt sich antippen.",go:[cU("stadtrein","Eine Stadt betreten"),cU("gebaeude","Ein Gebäude öffnen"),cU("stadtraus","Die Stadt verlassen")],hi:"Stadtbild antippen, dann zum Beispiel das Rathaus, dann „Zum Hafen hinaus“ oder Esc.",town:10,sel:"#tleave",pay:{g:40}},
 {id:"L10",kap:1,ti:"Das Kontorbuch",tx:"Ein Kaufmann ohne Buch ist ein Fischer mit Taschen. Tipp auf dein Geld oben links. Dort stehen Rang, Flotte, Aufträge und die Chronik.",go:[cU("buch","Kontorbuch öffnen"),cU("buch.chronik","Chronik lesen")],hi:"Geldanzeige oben links (Taste B), dann der Reiter Chronik.",sel:"#purse",pay:{g:40}},
 {id:"L11",kap:1,ti:"Sicher ist sicher",tx:"Bevor du etwas wagst, sichere deinen Stand. Unter Einstellungen gibt es drei Plätze. Dort stellst du auch Ton, Tempo und Schwierigkeit ein.",go:[cU("sichern","Spielstand sichern"),cU("einstellung","Eine Einstellung ändern")],hi:"Kontorbuch, Reiter Einstellungen, Sichern bei Platz 1.",sel:'[data-tab="opt"],[data-sv="1"]',pay:{g:40}},
 {id:"L12",kap:1,ti:"Deine Flotte",tx:"Unten siehst du deine Schiffe. Eins antippen wählt es, noch einmal antippen öffnet sein Blatt. Der Knopf Flotte zeigt alle auf einmal.",go:[cU("schiffblatt","Blatt der Möwe öffnen"),cU("buch.besitz","Flottenliste öffnen")],hi:"Die Möwe unten zweimal antippen, dann ☰ Flotte.",sel:"#fleet",pay:{g:40}},
 {id:"L13",kap:2,ti:"Der erste Einkauf",tx:"Beckelü siedet Salz, darum ist es hier billig. Geh auf den Markt und kauf zehn Fass.",go:[cN("kauf",10,3,10,"Salz in Beckelü kaufen")],hi:"Liegt die Möwe in Beckelü, öffnet der Markt beim Antippen des roten Punkts. Dort bei Salz kaufen.",town:10,pay:{g:60}},
 {id:"L14",kap:2,ti:"Günstig ist gut",tx:"Was gerade unter dem üblichen Preis zu haben ist, hebt der Markt hervor. Kauf fünf Fass von so einer Ware.",go:[cN("guenstig",null,null,5,"Günstig eingekauft")],hi:"Im Markt die hervorgehobenen Waren ansehen. Dort, wo eine Ware hergestellt wird, ist sie oft günstig.",pay:{g:60}},
 {id:"L15",kap:2,ti:"Fünf, zehn, alles",tx:"Über dem Markt wählst du, wie viel ein Tipp kauft: 1, 5, 10 oder alles. Aber Vorsicht, jedes Fass verschiebt den Preis.",go:[cU("menge10","Menge 10 wählen"),cU("mengemax","Menge Max wählen"),cN("kauf",null,null,10,"Waren kaufen")],hi:"Die Mengenknöpfe über dem Markt.",sel:'[data-q="10"],[data-q="999"]',pay:{g:60}},
 {id:"L16",kap:2,ti:"Zurück zum selben Preis",tx:"Verzählt? Solange die Möwe hier liegt, gibst du Gekauftes zum selben Preis zurück.",go:[cN("rueckgabe",null,null,1,"Ware zurückgeben")],hi:"Das kleine − neben einer gekauften Ware im Markt.",sel:"[data-ug]",pay:{g:40}},
 {id:"L17",kap:2,ti:"Wo das Salz fehlt",tx:"Hier ist Salz billig, weil Beckelü es selbst siedet. Woanders fehlt es. Finde eine Stadt, die Salz braucht, und verkauf dort zehn Fass mit Gewinn.",go:[cN("verkauf",null,3,10,"Salz verkaufen"),cN("gewinn",null,3,40,"Taler Gewinn mit Salz")],hi:"Schau in die Märkte anderer Städte: Wo Salz teuer ist, wird es gebraucht. Wer Hering salzt, braucht viel davon.",pay:{g:150}},
 {id:"L18",kap:2,ti:"Preise aus der Ferne",tx:"Schau dir den Markt einer Stadt an, in der du gerade nicht bist. Du siehst, was sie herstellt und braucht, mit den Preisen vom letzten Besuch.",go:[cU("fernmarkt","Markt einer fremden Stadt ansehen")],hi:"Das Stadtbild einer anderen Stadt antippen und dort den Markt öffnen.",pay:{g:40}},
 {id:"L19",kap:2,ti:"Billig hier, teuer dort",tx:"Jetzt allein: Kauf, wo etwas hergestellt wird, und verkauf, wo es gebraucht wird. Dreihundert Taler Gewinn, das ist dein Ziel.",go:[cN("gewinn",null,null,300,"Taler Gewinn")],hi:"Fisch aus Kobenhavn ist in Beckelü gefragt.",pay:{g:300}},
 {id:"L20",kap:2,ti:"Die Warenkette",tx:"Die Packer von Beckelü machen aus Fisch und Salz Salzhering. Fehlt der Fisch, steht die Packerei still. Bring Fisch nach Beckelü.",go:[cN("verkauf",10,2,20,"Fisch in Beckelü verkaufen")],hi:"Fisch gibt es günstig in Kobenhavn.",town:14,pay:{g:250,r:[10,2]}},
 {id:"L21",kap:2,ti:"Ein Aushang",tx:"Im Rathaus hängen Aufträge. Annehmen musst du sie persönlich, also mit einem Schiff im Hafen oder mit einem Kontor.",go:[cN("annahme",null,null,1,"Einen Auftrag annehmen")],hi:"In Beckelü das Rathaus öffnen und einen Auftrag annehmen.",town:10,on:"lief",pay:{g:60}},
 {id:"L22",kap:2,ti:"Geliefert wie bestellt",tx:"Bring die Ware und liefere im Rathaus der Zielstadt ab. Pünktlich, sonst leidet dein Ruf.",go:[cN("auftrag.lief",null,null,1,"Eine Lieferung abgeben")],hi:"Im Kontorbuch unter Aufträge stehen Ziel und Frist.",pay:{g:200}},
 {id:"L23",kap:2,ti:"Briefe und Reisende",tx:"Manche zahlen nur für die Fahrt: ein Brief, ein paar Reisende. Leicht verdient, wenn du ohnehin hinfährst.",go:[cN("auftrag.post",null,null,1,"Brief oder Reisende ans Ziel bringen")],hi:"Im Rathaus von Beckelü liegt ein Brief nach Stockrost.",town:10,on:"brief",pay:{g:150}},
 {id:"L24",kap:2,ti:"Was hat es gebracht?",tx:"Im Kontorbuch unter Flotte steht, was jedes Schiff diesen Monat eingebracht hat. Fünfhundert sollten es schon sein.",go:[cU("buch.besitz","Flotte im Kontorbuch ansehen"),cH("pm",500,"Taler Gewinn eines Schiffs in diesem Monat")],hi:"Weiter handeln, dann im Kontorbuch den Reiter Flotte öffnen.",pay:{g:300}}];
const CARM=Object.fromEntries(CAR.map(m=>[m.id,m]));
// Vorbereitung beim Missionsstart: sicher ein passender Auftrag im Rathaus der Heimatstadt
const CARON={
 lief:()=>{if(!S.offers.some(o=>o.t===HOME&&o.type==="lief"))S.offers.push({id:S.nid++,type:"lief",t:HOME,to:HOME,g:2,n:20,eil:false,pay:600,rep:0,due:S.t+60,end:S.t+60})},
 brief:()=>{if(!S.offers.some(o=>o.t===HOME&&(o.type==="brief"||o.type==="gast")))S.offers.push({id:S.nid++,type:"brief",t:HOME,to:13,pay:150,due:S.t+30,end:S.t+40})}};
const CARSLOTS=3;// so viele Aufgaben laufen gleichzeitig
const carNew=()=>({v:1,act:{},done:{},shelf:[],c:{},pop:[],kap:{}});
const carKey=g=>g.u?"ui."+g.u:g.k+(g.t!=null?"@"+g.t:"")+(g.g!=null?"#"+g.g:"");
const carIds=()=>CAR.map(m=>m.id).filter(id=>S.car?.act[id]);// laufende Aufgaben in Reihenfolge
function carUI(n){ev("ui."+n)}
// Aufgabe beginnen: Zählerstand merken, damit nur zählt, was ab jetzt passiert
function carBegin(id){const m=CARM[id],c=S.car;if(!m||!c)return;const b={};for(const g of m.go)if(!g.h){const k=carKey(g);b[k]=c.c[k]||0}c.act[id]={b,t:S.t};if(m.on)CARON[m.on]?.()}
// Freie Plätze mit den nächsten Aufgaben füllen (weder erledigt noch in der Mappe noch laufend), gibt die neuen zurück
function carFill(){const c=S.car,add=[];if(!c)return add;for(const m of CAR){if(Object.keys(c.act).length>=CARSLOTS)break;if(!c.done[m.id]&&!c.shelf.includes(m.id)&&!c.act[m.id]){carBegin(m.id);add.push(m.id)}}return add}
// Fortschritt je Ziel: [erreicht, nötig, Text]
function carProg(id){const m=CARM[id],a=S.car?.act[id];if(!m)return[];return m.go.map(g=>[g.h?Math.floor(CARHAT[g.h]()):a?(S.car.c[carKey(g)]||0)-(a.b[carKey(g)]||0):0,g.x||1,g.l])}
const carMet=id=>carProg(id).every(p=>p[0]>=p[1]);
function carPay(m){const p=m.pay||{};if(p.g)S.gold+=p.g;if(p.r)fame(p.r[0],p.r[1])}
const carPayText=m=>{const p=m.pay||{};return[p.g?`${p.g} Taler`:"",p.r?`Ansehen in ${T[p.r[0]][0]} +${p.r[1]}`:""].filter(Boolean).join(", ")};
// Kapitel geschafft, wenn keine Aufgabe daraus mehr offen ist (abgelegte zählen nicht)
const carKapDone=k=>CAR.filter(m=>m.kap===k).every(m=>S.car.done[m.id]||S.car.shelf.includes(m.id));
function carFinish(id){const c=S.car,m=CARM[id];delete c.act[id];c.done[id]=Math.floor(S.t)+1;carPay(m);say(`Aufgabe geschafft: ${m.ti}. Lohn: ${carPayText(m)}.`);
 const kap=!c.kap[m.kap]&&carKapDone(m.kap)?m.kap:0;if(kap)c.kap[kap]=Math.floor(S.t)+1;c.pop.push({done:id,add:carFill(),kap})}
// Prüft alle laufenden Aufgaben, gibt die fertigen zurück (im Spieltakt und nach Handlungen); Frist abgelaufen: ab in die Mappe
function carStep(){const c=S.car;if(!c)return[];const out=[];for(const id of carIds()){const m=CARM[id];if(carMet(id)){carFinish(id);out.push(id)}else if(m.frist&&S.t>c.act[id].t+m.frist){delete c.act[id];c.shelf.push(id);say(`Zu spät für „${m.ti}“. Die Aufgabe liegt jetzt in der Mappe im Rathaus von ${T[HOME][0]}, ohne Nachteil.`);c.pop.push({late:id,add:carFill()})}}return out}
// Später: in die Mappe des Stadtschreibers im Rathaus der Heimatstadt, der Platz wird mit der nächsten Aufgabe gefüllt
function carShelve(id){const c=S.car,m=CARM[id];if(!c||!m||m.fix||!c.act[id])return false;delete c.act[id];if(!c.shelf.includes(id))c.shelf.push(id);say(`„${m.ti}“ liegt jetzt in der Mappe im Rathaus von ${T[HOME][0]}.`);const add=carFill();if(add.length)c.pop.push({add});return true}
// Wieder aufnehmen: nur vor Ort in der Heimatstadt. Sind alle Plätze belegt, wartet die neueste Aufgabe aus der Reihe (sie kommt später wieder)
function carTake(id){const c=S.car;if(!c||!c.shelf.includes(id))return"Diese Aufgabe liegt nicht in der Mappe.";if(!atTown(HOME))return`Die Mappe liegt im Rathaus von ${T[HOME][0]}: Leg dort an oder eröffne ein Kontor.`;
 const ids=carIds();if(ids.length>=CARSLOTS){const v=ids.filter(x=>!c.act[x].m&&!CARM[x].fix).pop();if(!v)return`Du hast schon ${CARSLOTS} Aufgaben aus der Mappe. Erledige erst eine.`;delete c.act[v]}
 c.shelf=c.shelf.filter(x=>x!==id);carBegin(id);c.act[id].m=1;say(`„${CARM[id].ti}“ wieder aufgenommen.`);return null}
// Sprung zu einer Aufgabe (Überspringen, Tests): alles davor gilt als erledigt
function carGo(id){const c=S.car,i=CAR.findIndex(m=>m.id===id);if(!c||i<0)return;c.act={};for(let j=0;j<i;j++)c.done[CAR[j].id]??=Math.floor(S.t)+1;carBegin(id);carFill()}
// Neues Spiel als Karriere: wenig Geld, kein Kontor, wenig Ansehen
function freshCareer(){fresh();S.gold=2000;S.kon[HOME]=null;S.rep[HOME]=6;S.offers=S.offers.filter(o=>o.t!==HOME);S.log=[];
 say(`Dein Vater ist tot, sein Kontor in ${T[HOME][0]} ist verkauft, um die Schulden zu zahlen. Geblieben sind die ${S.ships[0].name}, ein Beutel Taler und ${CARF[0][0]}, der am Kai auf dich wartet.`);
 S.car=carNew();S.car.pop.push({add:carFill(),start:1})}
