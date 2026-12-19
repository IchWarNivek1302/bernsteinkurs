// Karrieremodus ohne DOM: Missionen, Fortschritt, Lohn, Mappe im Rathaus der Heimatstadt
// Zähler kommen aus ev() in logic.js (S.car.c), Bedienhandlungen aus carUI(). Entwurf: werkzeug/karriere-entwurf.md
// Ablauf: Aufgaben werden angeboten (offer) und angenommen (act, höchstens CARSLOTS). Vertiefungen (opt) laufen nebenbei ohne Platz.
// Geschafftes kommt in news, die Oberfläche zeigt dafür nur ein kleines „!“ am Banner.
// Figuren: Name, Rolle, Gesicht (img/kapitaene/p…, mit 1 dahinter x… wie bei Piraten)
const CARF={
 wessel:["Ohm Wessel","alter Lotse aus Talen",2],gesche:["Gesche Wiebe","Marktfrau in Beckelü",25],jost:["Jost Kerkhoff","Stadtschreiber von Beckelü",26],
 grete:["Grete Lüders","Kontorschreiberin deines Vaters",15],ilsabe:["Ilsabe Krog","Wirtin in Beckelü",23],claus:["Claus Rode","Schiffbaumeister in Beckelü",27],
 tideke:["Tideke Brede","Kapitänin",4],brakel:["Ludolf Brakel","Ratsherr in Beckelü",3],alheyd:["Alheyd Steen","Bernsteinhändlerin",29],tamm:["Gebrüder Tamm","Handelshaus Tamm",24],
 grote:["Ortwin Grote","Hauptmann der Wache",31],okke:["Okke Vosswinkel","Pelzhändler aus Nishni",8],holt:["Gesa Holt","Meisterin der Werft in Kobenhavn",12],
 ahlers:["Witwe Ahlers","Reederin",6],reimar:["Reimar Flintwater","Eisfahrer aus Oulu",14],westphal:["Hinrik Westphal","Eldermann der Hanse",10],
 abt:["Der Graue Abt","Pirat",28,1],mette:["Mette Swarte","Schmugglerin",35,1]};
// Kapitel 1 bis 22 (Namen) und was man darin gelernt hat (Handbuch, Kapitelende)
const CARKAP=["","Leinen los","Der erste Gewinn","Ein eigenes Haus","Eine kleine Flotte","Wind und Wetter","Kanonen und Klingen","Bürger der Stadt","Werftkunst","Schatten im Hafen","Rat und Würde",
 "Bürgermeister von Beckelü","Die Bernsteinküste","Haus gegen Haus","Der Graue Abt","Pelze aus dem Osten","Meisterin Holt","Die Witwe Ahlers","Ratsherr","Eis und Gold","Der Eldermann","Bundesvogt","Mettes Netz"];
const CARLEARN={
 1:["Karte ziehen und zoomen, die Übersicht oben links, die ganze See mit dem Kartenknopf{{| oder Taste M}}.","Das Tempo stellst du oben ein: Pause, 1× zum Steuern, 5× und mehr für lange Fahrten.","{{Roten Punkt antippen segelt hin, lange drücken im Zeitraffer. Aufs Meer tippen lenkt um|Roten Punkt anklicken segelt hin, Rechtsklick im Zeitraffer. Aufs Meer klicken lenkt um}}, Anhalten ankert.","Das Stadtbild {{antippen|anklicken}} geht an Land, jedes Gebäude lässt sich öffnen.","Die Geldanzeige öffnet das Kontorbuch mit Flotte, Chronik, Einstellungen und drei Speicherplätzen."],
 2:["Kauf, wo eine Ware hergestellt wird, verkauf, wo sie gebraucht wird.","Günstige Waren sind im Markt hervorgehoben. Jedes Fass verschiebt den Preis ein wenig.","Über dem Markt wählst du die Menge: 1, 5, 10 oder alles. Gekauftes gibst du zum selben Preis zurück, solange das Schiff dort liegt.","Warenketten: Städte brauchen Zutaten, sonst wird ihre Ware knapp und teuer.","Aufträge nimmst du persönlich im Rathaus an und lieferst pünktlich. Briefe und Reisende bringen Geld nebenbei.","Im Kontorbuch unter Flotte steht der Gewinn jedes Schiffs."]};
// Vorgeschichte „Der letzte Geleitzug“ (werkzeug/vorgeschichte.md), Bilder img/geschichte/g01…g20.webp, sobald sie da sind
const CARSTORY=[
 ["Beckelü, Frühjahr 1399","Über den Salzspeichern kreischen die Möwen. Am Kai liegt der Seeadler, das Schiff deines Vaters Hinrich Valk."],
 ["Knoten und Geschichten","Als Kind sitzt du am Kai. Ohm Wessel, der alte Lotse, zeigt dir Knoten und erzählt von Stürmen, die keiner außer ihm überlebt hat."],
 ["Das Kontor der Valks","Waagen, Bücher, ein Stück Bernstein auf dem Tisch. „Ein Kaufmann rechnet“, sagt dein Vater, „aber er hält auch Wort.“"],
 ["Ein Auftrag der Hanse","Im Herbst hungert der Norden. Eldermann Hinrik Westphal bittet deinen Vater, einen Geleitzug mit Getreide nach Talen zu führen."],
 ["Der Abschied","Fünf Schiffe laufen im Novembernebel aus, der Seeadler vorneweg. Du stehst am Kai und winkst, bis das letzte Segel verschwindet."],
 ["Die offene See","Drei Tage Sturm. Die Koggen stampfen durch graue Wellen, aber keine bleibt zurück."],
 ["Nebel bei den Schären","In der vierten Nacht liegt Nebel auf dem Wasser. Nur die Laternen der Schiffe halten den Geleitzug zusammen."],
 ["Graue Segel","Aus dem Nebel tauchen fremde Schiffe auf, ihre Segel grau wie Asche. Am Bug des ersten steht ein Mann in Mönchskutte und hebt eine Laterne."],
 ["Die Schlacht","Dein Vater wendet den Seeadler und stellt sich zwischen die Piraten und die Getreideschiffe. Kanonen donnern, Pulverdampf frisst den Nebel."],
 ["An der Reling","Die Piraten entern. Hinrich Valk hält die Reling, bis die Getreideschiffe im Dunkel verschwunden sind."],
 ["Der Seeadler brennt","Das Feuer leuchtet über das Wasser. Die vier Getreideschiffe entkommen."],
 ["Der Graue Abt","Auf seinem Deck sieht der Mann in der Kutte dem Feuer zu. Er betet, sagen die Überlebenden. Für wen, weiß keiner."],
 ["Der Morgen danach","Auf dem grauen Wasser treiben Planken, ein gebrochener Mast und ein Filzhut."],
 ["Brot für Talen","Die Getreideschiffe erreichen Talen. Auf dem vereisten Kai jubeln die Leute und weinen zugleich."],
 ["Die Nachricht","Ohm Wessel kommt nach Beckelü zurück. In seiner Hand liegt der Siegelring mit dem Falken."],
 ["Kerzen in der Kirche","In der Kirche von Beckelü hängt ein kleines Schiff unter der Decke. Für jeden Seemann, der nicht heimkehrt, brennt eine Kerze."],
 ["Die Gläubiger","Der Seeadler war nicht versichert. Männer mit Schuldscheinen kommen ins Kontor und tragen Fass um Fass hinaus."],
 ["Das leere Kontor","Der Stadtschreiber nimmt die Schlüssel. Das Kontor der Valks ist verkauft."],
 ["Was bleibt","Am Kai liegt die kleine Schnigge Möwe. Dazu ein Beutel Taler und der Kompass deines Vaters."],
 ["Leinen los","Im Morgengrauen wartet Ohm Wessel an der Möwe. „Dein Vater hätte gewollt, dass du weitermachst. Ich zeig dir, wie es geht.“"]];
// Ziele: U Bedienhandlung, N Zähler seit Missionsbeginn (Ort t, Ware g), H Zustand jetzt
const cU=(u,l)=>({u,x:1,l}),cN=(k,t,g,x,l)=>({k,t,g,x,l}),cH=(h,x,l)=>({h,x,l});
const CARHAT={pm:()=>Math.max(0,...S.ships.map(s=>shipPL(s)[0]))};
// Mission: id, Kapitel, who (Figur aus CARF), Titel, Text, Ziele, Hinweis, Lohn {g Taler, r [Stadt, Ansehen], ship Schiffstyp},
// fix = nicht ablehnbar, opt = Vertiefung (läuft nebenbei, ohne Platz), sel = Element, das golden umrandet wird,
// town = Ring um die Stadt auf der Karte, on = Vorbereitung beim Start, need = erst anbieten, wenn das gilt, pre = im laufenden Spiel schon erfüllt
const CAR=[
 {id:"L01",kap:1,who:"wessel",ti:"Ein Blick über die See",fix:1,tx:"Bevor wir irgendwohin fahren: Schau dich um. Die See ist groß, und du solltest wissen, wo was liegt.",go:[cU("ziehen","Karte {{mit dem Finger|mit der Maus}} verschieben")],hi:"{{Mit einem Finger übers Meer ziehen.|Mit gedrückter Maustaste übers Meer ziehen.}}",pay:{g:20}},
 {id:"L02",kap:1,who:"wessel",ti:"Näher heran",fix:1,tx:"Mit alten Augen sieht man nicht weit. Zum Glück hast du junge.",go:[cU("zoomrein","Näher heran"),cU("zoomraus","Wieder weiter weg")],hi:"{{Zwei Finger auseinander und zusammen|Das Mausrad drehen}}, oder + und − oben rechts.",sel:"#zi,#zo",pay:{g:20}},
 {id:"L03",kap:1,who:"wessel",opt:1,ti:"Die kleine Karte",tx:"Oben links hängt die Übersicht über die ganze See. Mit + und − daneben zoomst du sie, und am Griff am Rand ziehst du sie größer.",go:[cU("minizoom","Übersicht zoomen"),cU("minigross","Übersicht größer oder kleiner ziehen")],hi:"+ oder − neben der Übersicht, dann den Griff am rechten Rand ziehen.",sel:"#mzi,#mzo,#mgrip",pay:{g:20}},
 {id:"L04",kap:1,who:"wessel",opt:1,ti:"Die ganze See",tx:"Und wenn du dich verirrt hast: Der Knopf mit der Karte zeigt alles auf einmal.{{| Die Taste M geht auch.}}",go:[cU("weltkarte","Ganze Karte zeigen")],hi:"Kartenknopf unter der Übersicht{{| oder Taste M}}.",sel:"#wmap",pay:{g:20}},
 {id:"L05",kap:1,who:"wessel",ti:"Die Zeit in deiner Hand",fix:1,tx:"Auf See vergehen Tage. Oben stellst du ein, wie schnell. Pause zum Nachdenken, 1× zum Steuern, 5× und mehr für lange Fahrten.",go:[cU("tempo0","Pause"),cU("tempo1","1×"),cU("tempo5","5× oder schneller")],hi:"{{Oben die Pause und der Schieber.|Oben die Pause und die Tempoknöpfe, dazu die Leertaste und die Tasten 1 bis 4.}}",sel:"#speed",pay:{g:30}},
 {id:"L06",kap:1,who:"wessel",ti:"Die erste Fahrt",tx:"Stockrost liegt gleich nebenan. {{Tipp den roten Punkt der Stadt an|Klick den roten Punkt der Stadt an}}, dann segelt die Möwe hin, ganz gemütlich mit 1×.",go:[cN("ankunft",13,null,1,"In Stockrost ankommen")],hi:"Den roten Punkt von Stockrost {{antippen|anklicken (Linksklick)}}.",town:13,pay:{g:60}},
 {id:"L07",kap:1,who:"wessel",opt:1,ti:"Zeitraffer",tx:"Für lange Wege nimm Schwung: {{Lange auf den roten Punkt einer Stadt drücken|Rechtsklick auf den roten Punkt einer Stadt}}, dann geht es im Zeitraffer hin.",go:[cU("segeln10","Im Zeitraffer lossegeln"),cN("ankunft",null,null,1,"Ankommen")],hi:"{{Lange auf einen roten Punkt drücken.|Rechtsklick auf einen roten Punkt.}}",pay:{g:60}},
 {id:"L08",kap:1,who:"wessel",opt:1,ti:"Kurs ändern",tx:"Unterwegs fällt dir etwas ein? {{Tipp|Klick}} einfach aufs Meer, dann dreht die Möwe sofort. Mit Anhalten ankert sie, wo sie gerade ist.",go:[cU("umlenken","Unterwegs aufs Meer {{tippen|klicken}}"),cU("anhalten","Anhalten")],hi:"Irgendwohin lossegeln, dann aufs Meer {{tippen|klicken}}, dann im Schiffsblatt Anhalten.",pay:{g:40}},
 {id:"L09",kap:1,who:"wessel",ti:"Hinein in die Stadt",tx:"{{Tipp|Klick}} das Stadtbild von Beckelü an, nicht den roten Punkt. Dann gehst du an Land. Jedes Gebäude lässt sich {{antippen|anklicken}}.",go:[cU("stadtrein","Eine Stadt betreten"),cU("gebaeude","Ein Gebäude öffnen"),cU("stadtraus","Die Stadt verlassen")],hi:"Stadtbild {{antippen|anklicken}}, dann zum Beispiel das Rathaus, dann „Zum Hafen hinaus“{{| oder Esc}}.",town:10,sel:"#tleave",pay:{g:40}},
 {id:"L10",kap:1,who:"grete",ti:"Das Kontorbuch",tx:"Dreißig Jahre habe ich die Bücher deines Vaters geführt. Ein Kaufmann ohne Buch ist ein Fischer mit Taschen. {{Tipp|Klick}} auf dein Geld oben links, dort stehen Rang, Flotte, Aufträge und die Chronik.",go:[cU("buch","Kontorbuch öffnen"),cU("buch.chronik","Chronik lesen")],hi:"Geldanzeige oben links{{| (Taste B)}}, dann der Reiter Chronik.",sel:"#purse",pay:{g:40}},
 {id:"L11",kap:1,who:"grete",opt:1,ti:"Sicher ist sicher",tx:"Bevor du etwas wagst, sichere deinen Stand. Unter Einstellungen gibt es drei Plätze. Dort stellst du auch Ton, Tempo und Schwierigkeit ein.",go:[cU("sichern","Spielstand sichern"),cU("einstellung","Eine Einstellung ändern")],hi:"Kontorbuch, Reiter Einstellungen, Sichern bei Platz 1.",pay:{g:40}},
 {id:"L12",kap:1,who:"wessel",opt:1,ti:"Deine Flotte",tx:"Unten siehst du deine Schiffe. {{Eins antippen|Ein Klick}} wählt es, {{noch einmal antippen|ein zweiter}} öffnet sein Blatt. Der Knopf Flotte zeigt alle auf einmal.",go:[cU("schiffblatt","Blatt der Möwe öffnen"),cU("buch.besitz","Flottenliste öffnen")],hi:"Die Möwe unten zweimal {{antippen|anklicken}}, dann ☰ Flotte.",pay:{g:40}},
 {id:"L13",kap:2,who:"gesche",ti:"Der erste Einkauf",tx:"Du bist also Hinrichs Kind. Dein Vater hat bei mir immer zuerst nach dem Salz gefragt. Beckelü siedet es selbst, darum ist es hier billig. Kauf zehn Fass.",go:[cN("kauf",10,3,10,"Salz in Beckelü kaufen")],hi:"Liegt die Möwe in Beckelü, öffnet der Markt beim {{Antippen|Anklicken}} des roten Punkts. Dort bei Salz kaufen.",town:10,pay:{g:60}},
 {id:"L14",kap:2,who:"gesche",opt:1,ti:"Günstig ist gut",tx:"Was gerade unter dem üblichen Preis zu haben ist, hebt der Markt hervor. Kauf fünf Fass von so einer Ware.",go:[cN("guenstig",null,null,5,"Günstig eingekauft")],hi:"Im Markt die hervorgehobenen Waren ansehen. Dort, wo eine Ware hergestellt wird, ist sie oft günstig.",pay:{g:60}},
 {id:"L15",kap:2,who:"gesche",ti:"Fünf, zehn, alles",tx:"Über dem Markt wählst du, wie viel ein {{Tipp|Klick}} kauft: 1, 5, 10 oder alles. Aber Vorsicht, jedes Fass verschiebt den Preis.",go:[cU("menge10","Menge 10 wählen"),cU("mengemax","Menge Max wählen"),cN("kauf",null,null,10,"Waren kaufen")],hi:"Die Mengenknöpfe über dem Markt.",sel:'[data-q="10"],[data-q="999"]',pay:{g:60}},
 {id:"L16",kap:2,who:"gesche",opt:1,ti:"Zurück zum selben Preis",tx:"Verzählt? Solange die Möwe hier liegt, gibst du Gekauftes zum selben Preis zurück. Das macht nicht jede Marktfrau mit, ich schon.",go:[cN("rueckgabe",null,null,1,"Ware zurückgeben")],hi:"Das kleine − neben einer gekauften Ware im Markt.",pay:{g:40}},
 {id:"L17",kap:2,who:"gesche",ti:"Wo das Salz fehlt",tx:"Hier ist Salz billig, woanders fehlt es. Finde eine Stadt, die Salz braucht, und verkauf dort zehn Fass mit Gewinn.",go:[cN("verkauf",null,3,10,"Salz verkaufen"),cN("gewinn",null,3,40,"Taler Gewinn mit Salz")],hi:"Schau in die Märkte anderer Städte: Wo Salz teuer ist, wird es gebraucht. Wer Hering salzt, braucht viel davon.",pay:{g:150}},
 {id:"L18",kap:2,who:"gesche",opt:1,ti:"Preise aus der Ferne",tx:"Schau dir den Markt einer Stadt an, in der du gerade nicht bist. Du siehst, was sie herstellt und braucht, mit den Preisen vom letzten Besuch.",go:[cU("fernmarkt","Markt einer fremden Stadt ansehen")],hi:"Das Stadtbild einer anderen Stadt {{antippen|anklicken}} und dort den Markt öffnen.",pay:{g:40}},
 {id:"L19",kap:2,who:"gesche",ti:"Billig hier, teuer dort",tx:"Jetzt allein: Kauf, wo etwas hergestellt wird, und verkauf, wo es gebraucht wird. Dreihundert Taler Gewinn, dann glaub ich, dass du Hinrichs Kind bist.",go:[cN("gewinn",null,null,300,"Taler Gewinn")],hi:"Fisch aus Kobenhavn ist in Beckelü gefragt.",pay:{g:300}},
 {id:"L20",kap:2,who:"gesche",opt:1,ti:"Die Warenkette",tx:"Die Packer von Beckelü machen aus Fisch und Salz Salzhering. Fehlt der Fisch, steht die Packerei still. Bring Fisch nach Beckelü.",go:[cN("verkauf",10,2,20,"Fisch in Beckelü verkaufen")],hi:"Fisch gibt es günstig in Kobenhavn.",pay:{g:250,r:[10,2]}},
 {id:"L21",kap:2,who:"jost",ti:"Ein Aushang",tx:"Im Rathaus hängen Aufträge. Annehmen musst du sie persönlich, also mit einem Schiff im Hafen oder mit einem Kontor. So steht es in der Ordnung.",go:[cN("annahme",null,null,1,"Einen Auftrag annehmen")],hi:"In Beckelü das Rathaus öffnen und einen Auftrag annehmen.",town:10,on:"lief",pay:{g:60}},
 {id:"L22",kap:2,who:"jost",ti:"Geliefert wie bestellt",tx:"Bring die Ware und liefere im Rathaus der Zielstadt ab. Pünktlich, sonst leidet dein Ruf, und den schreibe ich auf.",go:[cN("auftrag.lief",null,null,1,"Eine Lieferung abgeben")],hi:"Im Kontorbuch unter Aufträge stehen Ziel und Frist.",pay:{g:200}},
 {id:"L23",kap:2,who:"jost",opt:1,ti:"Briefe und Reisende",tx:"Manche zahlen nur für die Fahrt: ein Brief, ein paar Reisende. Leicht verdient, wenn du ohnehin hinfährst.",go:[cN("auftrag.post",null,null,1,"Brief oder Reisende ans Ziel bringen")],hi:"Im Rathaus von Beckelü liegt ein Brief nach Stockrost.",on:"brief",pay:{g:150}},
 {id:"L24",kap:2,who:"grete",opt:1,ti:"Was hat es gebracht?",tx:"Im Kontorbuch unter Flotte steht, was jedes Schiff diesen Monat eingebracht hat. Fünfhundert sollten es schon sein.",go:[cU("buch.besitz","Flotte im Kontorbuch ansehen"),cH("pm",500,"Taler Gewinn eines Schiffs in diesem Monat")],hi:"Weiter handeln, dann im Kontorbuch den Reiter Flotte öffnen.",pay:{g:300}}];
const CARM=Object.fromEntries(CAR.map(m=>[m.id,m]));
// Vorbereitung beim Missionsstart: sicher ein passender Auftrag im Rathaus der Heimatstadt; pir: ab jetzt kommen Piraten
const CARON={
 lief:()=>{if(!S.offers.some(o=>o.t===HOME&&o.type==="lief"))S.offers.push({id:S.nid++,type:"lief",t:HOME,to:HOME,g:2,n:20,eil:false,pay:600,rep:0,due:S.t+60,end:S.t+60})},
 brief:()=>{if(!S.offers.some(o=>o.t===HOME&&(o.type==="brief"||o.type==="gast")))S.offers.push({id:S.nid++,type:"brief",t:HOME,to:13,pay:150,due:S.t+30,end:S.t+40})},
 pir:()=>{S.car.pir||=Math.max(1,Math.floor(S.t))}};
const CARSLOTS=3;// so viele Aufgaben laufen gleichzeitig (Vertiefungen zählen nicht)
const carNew=()=>({v:2,act:{},done:{},shelf:[],offer:[],news:[],c:{},kap:{}});
// Alte Karriere-Stände (v1: Fenster-Warteschlange pop) anpassen
function carFix(){const c=S.car;c.offer??=[];c.news??=[];c.shelf??=[];c.kap??={};c.done??={};c.act??={};c.c??={};if(c.pop){if(c.pop.some(e=>e.start))c.intro=1;delete c.pop}c.v=2}
const carKey=g=>g.u?"ui."+g.u:g.k+(g.t!=null?"@"+g.t:"")+(g.g!=null?"#"+g.g:"");
const carIds=()=>CAR.map(m=>m.id).filter(id=>S.car?.act[id]);// alle laufenden, in Reihenfolge
const carMain=()=>carIds().filter(id=>!CARM[id].opt);// belegen einen der Plätze
const carSide=()=>carIds().filter(id=>CARM[id].opt);// Vertiefungen nebenbei
const carOpen=id=>{const c=S.car;return!c.done[id]&&!c.shelf.includes(id)&&!c.act[id]&&!c.offer.includes(id)};
const carDay=()=>Math.floor(S.t)+1;
function carUI(n){ev("ui."+n)}
// Aufgabe beginnen: Zählerstand merken, damit nur zählt, was ab jetzt passiert
function carBegin(id){const m=CARM[id],c=S.car;if(!m||!c)return;const b={};for(const g of m.go)if(!g.h){const k=carKey(g);b[k]=c.c[k]||0}c.act[id]={b,t:S.t};c.offer=c.offer.filter(x=>x!==id);if(m.on)CARON[m.on]?.()}
// Angebote auffüllen (der Reihe nach, bis alle Plätze vergeben sind), gibt die neuen zurück.
// Vertiefungen eines Kapitels starten still, sobald dort eine Pflichtaufgabe angeboten oder begonnen ist.
function carFill(){const c=S.car,add=[];if(!c)return add;
 for(const m of CAR){if(m.opt||!carOpen(m.id))continue;if(carMain().length+c.offer.length>=CARSLOTS||m.need&&!m.need())break;c.offer.push(m.id);add.push(m.id)}
 const on=new Set(CAR.filter(m=>!m.opt&&(c.act[m.id]||c.done[m.id]||c.offer.includes(m.id))).map(m=>m.kap));
 for(const m of CAR)if(m.opt&&on.has(m.kap)&&carOpen(m.id))carBegin(m.id);
 return add}
// Annehmen: aus den Angeboten auf einen freien Platz
function carAccept(id){const c=S.car;if(!c?.offer.includes(id))return"Diese Aufgabe wird gerade nicht angeboten.";if(carMain().length>=CARSLOTS)return`Du hast schon ${CARSLOTS} Aufgaben. Erledige erst eine oder leg sie in die Mappe.`;carBegin(id);return null}
function carAcceptAll(){for(const id of[...(S.car?.offer||[])])carAccept(id)}
// Fortschritt je Ziel: [erreicht, nötig, Text]
function carProg(id){const m=CARM[id],a=S.car?.act[id];if(!m)return[];return m.go.map(g=>[g.h?Math.floor(CARHAT[g.h]()):a?(S.car.c[carKey(g)]||0)-(a.b[carKey(g)]||0):0,g.x||1,g.l])}
const carMet=id=>carProg(id).every(p=>p[0]>=p[1]);
// Lohn: Taler, Ansehen, Schiff (liegt im Heimathafen, die Flotte gilt dafür nie als voll)
function carPay(m,half){const p=m.pay||{};if(half){if(p.r)fame(p.r[0],Math.ceil(p.r[1]/2));return}if(p.g)S.gold+=p.g;if(p.r)fame(p.r[0],p.r[1]);
 if(p.ship!=null){const s=newShip(p.ship,HOME);S.ships.push(s);say(`Die ${s.name} (${KINDS[p.ship][0]}) liegt jetzt für dich in ${T[HOME][0]}.`)}}
const carPayText=m=>{const p=m.pay||{};return[p.g?`${p.g.toLocaleString("de-DE")} Taler`:"",p.r?`Ansehen in ${T[p.r[0]][0]} +${p.r[1]}`:"",p.ship!=null?`eine ${KINDS[p.ship][0]}`:""].filter(Boolean).join(", ")};
// Kapitel geschafft, wenn keine Pflichtaufgabe daraus mehr offen ist (abgelegte zählen nicht)
const carKapDone=k=>CAR.filter(m=>m.kap===k&&!m.opt).every(m=>S.car.done[m.id]||S.car.shelf.includes(m.id));
function carFinish(id){const c=S.car,m=CARM[id];delete c.act[id];c.done[id]=carDay();carPay(m);say(`${m.opt?"Vertiefung":"Aufgabe"} geschafft: ${m.ti}. Lohn: ${carPayText(m)}.`);
 const kap=!m.opt&&!c.kap[m.kap]&&carKapDone(m.kap)?m.kap:0;if(kap)c.kap[kap]=carDay();c.news.push({done:id,kap});carFill()}
// Prüft alle laufenden Aufgaben, gibt die fertigen zurück (im Spieltakt); Frist abgelaufen: ab in die Mappe
function carStep(){const c=S.car;if(!c)return[];const out=[];for(const id of carIds()){const m=CARM[id];if(carMet(id)){carFinish(id);out.push(id)}else if(m.frist&&S.t>c.act[id].t+m.frist){delete c.act[id];c.shelf.push(id);say(`Zu spät für „${m.ti}“. Die Aufgabe liegt jetzt in der Mappe im Rathaus von ${T[HOME][0]}, ohne Nachteil.`);c.news.push({late:id});carFill()}}return out}
// Später: angeboten oder laufend in die Mappe des Stadtschreibers im Rathaus der Heimatstadt, dann rückt die nächste nach
function carShelve(id){const c=S.car,m=CARM[id];if(!c||!m||m.fix||!c.act[id]&&!c.offer.includes(id))return false;delete c.act[id];c.offer=c.offer.filter(x=>x!==id);if(!c.shelf.includes(id))c.shelf.push(id);say(`„${m.ti}“ liegt jetzt in der Mappe im Rathaus von ${T[HOME][0]}.`);carFill();return true}
// Ablehnen: aus der Mappe für immer streichen (gilt als übersprungen, ohne Lohn)
function carDrop(id){const c=S.car;if(!c?.shelf.includes(id))return false;c.shelf=c.shelf.filter(x=>x!==id);c.done[id]=-carDay();say(`„${CARM[id].ti}“ abgelehnt.`);const k=CARM[id].kap;if(!c.kap[k]&&carKapDone(k))c.kap[k]=carDay();carFill();return true}
// Wieder aufnehmen: nur vor Ort in der Heimatstadt (Schiff im Hafen oder Kontor), braucht einen freien Platz
function carTake(id){const c=S.car;if(!c||!c.shelf.includes(id))return"Diese Aufgabe liegt nicht in der Mappe.";if(!atTown(HOME))return`Die Mappe liegt im Rathaus von ${T[HOME][0]}: Leg dort an oder eröffne ein Kontor.`;
 if(carMain().length>=CARSLOTS)return`Du hast schon ${CARSLOTS} Aufgaben. Erledige erst eine oder leg eine in die Mappe.`;
 if(carMain().length+c.offer.length>=CARSLOTS)c.offer.pop();c.shelf=c.shelf.filter(x=>x!==id);carBegin(id);say(`„${CARM[id].ti}“ wieder aufgenommen.`);return null}
// Sprung zu einer Aufgabe (Überspringen, Tests): alle Pflichtaufgaben davor gelten als erledigt
function carGo(id){const c=S.car,i=CAR.findIndex(m=>m.id===id);if(!c||i<0)return;c.act={};c.offer=[];for(let j=0;j<i;j++)if(!CAR[j].opt)c.done[CAR[j].id]??=carDay();carBegin(id);carFill()}
// Neues Spiel als Karriere: wenig Geld, kein Kontor, wenig Ansehen. Erst die Vorgeschichte, dann die ersten Angebote
function freshCareer(){fresh();S.gold=2000;S.kon[HOME]=null;S.rep[HOME]=6;S.offers=S.offers.filter(o=>o.t!==HOME);S.log=[];
 say(`Dein Vater ist in einer Seeschlacht gefallen, sein Kontor in ${T[HOME][0]} ist verkauft, um die Schulden zu zahlen. Geblieben sind die ${S.ships[0].name}, ein Beutel Taler und ${CARF.wessel[0]}, der am Kai auf dich wartet.`);
 S.car=carNew();S.car.intro=1;carFill()}
// Karriere im laufenden Spiel zuschalten: Kapitel 1 und, wer schon eine Weile handelt, Kapitel 2 sind abgehakt,
// ebenso alles, was der Stand schon erfüllt (pre). Abgehakt heißt: ohne Taler, mit halbem Ansehen
function carJoin(){if(S.car)return 0;S.car=carNew();const c=S.car,old=S.t>120||S.rank>=1;let n=0;
 for(const m of CAR)if(m.kap===1||m.kap===2&&old||m.pre?.()){c.done[m.id]=-carDay();carPay(m,true);n++}
 for(const m of CAR)if(!c.kap[m.kap]&&carKapDone(m.kap))c.kap[m.kap]=carDay();
 if(S.t>90&&S.rank>=1)c.pir=90;c.news.push({join:n});carFill();say(`Die Karriere ist zugeschaltet. ${n} Aufgaben sind schon abgehakt.`);return n}
