// Karriere im Bild: Banner über den Schiffen (mit „!“ bei Neuem), Reiter im Kontorbuch, Mappe im Rathaus der Heimatstadt,
// Fenster mit Geschafftem und neuen Angeboten (nur auf Antippen), Vorgeschichte, goldene Hinweise.
// Texte dürfen {{Handy|PC}} enthalten, dv() wählt den passenden Teil.
const CARLINE=["Gut gemacht.","So ist's recht.","Dein Vater wäre stolz.","Nicht schlecht für den Anfang.","Siehst du? Gar nicht schwer.","Das merkst du dir.","Ha! Wie ein alter Hase.","Weiter so."];
const STORYPIC=true;// true, sobald img/geschichte/g01…g20.webp da sind (dann auch in sw.js eintragen)
const carWho=m=>CARF[m.who]||CARF.wessel;
const carSrc=w=>w[4]!=null?`img/karriere/f${w[4]}.webp`:capFace({id:w[2],pir:w[3]}),carFace=w=>`<img class="carface" src="${carSrc(w)}" alt="" width="52" height="52">`;
const carGoals=id=>S.car.done[id]>0?CARM[id].go.map(g=>`<li class="ok">✓ ${g.l}</li>`).join(""):S.car.act[id]?carProg(id).map(([a,n,l])=>{const ok=a>=n;return`<li class="${ok?"ok":""}">${ok?"✓":"○"} ${l}${n>1?` <b>${f(Math.min(a,n))}/${f(n)}</b><i style="--p:${Math.max(0,Math.min(1,a/n)).toFixed(2)}"></i>`:""}</li>`}).join("")
 :CARM[id].go.map(g=>`<li>○ ${g.l}${(g.x||1)>1?` <b>${f(g.x)}</b>`:""}</li>`).join("");
// Karte einer Aufgabe. how: act (läuft), offer (angeboten, im Blatt), pop (angeboten, im Fenster), side (Vertiefung)
// Bilder zu Quests: img/quests/<Kennung>.webp. Kennung hier eintragen, sobald das Bild da ist (mehrere Aufgaben können eins teilen)
// Quest-Bilder: sobald img/quests/*.webp da sind, QPICON auf true setzen.
const QPICON=true,QPIC={F45v:"q-vorstoss",F21h:"q-haus",F51h:"q-hansetag",L48b:"q-sund",L48c:"q-messe",F48t:"q-messe",L45b:"q-werft",F99a:"q-runde",F99b:"q-runde",F40r:"q-raub",F70g:"q-geleit",F99c:"q-armada",L30i:"q-informant",F30w:"q-wette",F30m:"q-monopol",F48s:"q-spekulant",F86w:"q-schiffbruch",F95b:"q-blockade",F20e:"q-erbe",F55h:"q-hunger",F60v:"q-verrat",F67p:"q-pest",F99k:"q-koenig"},qpic=id=>{const f=QPICON&&QPIC[id];return f?`<img class="qpic" src="img/quests/${f}.webp" alt="" width="1200" height="800" loading="lazy">`:""};
function carCard(id,how){const m=CARM[id],w=carWho(m),c=S.car,run=c.act[id];
 const btn=how==="act"&&m.choice?m.choice.map(([l],k)=>`<button class="${k?"":"go"}" data-carch="${id}:${k}">${l}</button>`).join(""):how==="act"?`${m.sel||m.town!=null?`<button data-carshow="${id}">Zeig mir</button>`:""}${m.fix?"":`<button data-carx="${id}">Später</button>`}`
  :how==="offer"?`<button class="go" data-carok="${id}">Annehmen</button>${m.fix?"":`<button data-carx="${id}">Später</button>`}`
  :how==="pop"&&!m.fix?`<button data-carx="${id}">Später</button>`:how==="side"&&(m.sel||m.town!=null)?`<button data-carshow="${id}">Zeig mir</button>`:"";
 return dv(`${how==="pop"||how==="offer"?qpic(id):""}<div class="carcard${m.opt?" side":""}">${carFace(w)}<div><small>${m.opt?"Vertiefung · ":""}Kapitel ${m.kap}: ${CARKAP[m.kap]}</small><h4>${m.ti}</h4>${run&&T[run.origin]?`<small>Ausgangspunkt · ${T[run.origin][0]}</small>`:""}<p class="carwho"><b>${w[0]}</b> · ${w[1]}</p><p>„${m.tx}“</p><ul class="cargoal">${carGoals(id)}</ul><details class="carhi"><summary>Tipp</summary>${m.hi}</details>${m.choice?"<small>Entscheide dich, der Lohn hängt vom Weg ab.</small>":`<small>Lohn: ${carPayText(m)}${m.frist?run?` · bis ${dstr(run.t+m.frist)}`:` · ${m.frist} Tage Zeit`:""}</small>`}${run&&(how==="act"||how==="side")?`<button data-carpin="${id}" aria-pressed="${carTracked().includes(id)}">${carTracked().includes(id)?"Aus Übersicht entfernen":carTracked().length===3?"Auf Platz 3 anzeigen":"In Übersicht anzeigen"}</button>`:""}${btn?`<div class="row">${btn}</div>`:""}</div></div>`)}
// Kurzform im Kontorbuch: Titel und nächstes Ziel, antippen klappt die ganze Karte auf (gemerkt in carOpenId)
let carOpenId=null;
function carMini(id,how){const m=CARM[id],w=carWho(m),p=carProg(id),g=p.find(x=>x[0]<x[1])||p[p.length-1]||[0,1,"Entscheide dich"];
 return dv(`<details class="carmini" data-id="${id}" ${carOpenId===id?"open":""}><summary><img class="carface" src="${carSrc(w)}" alt="" width="34" height="34"><span><b>${m.ti}</b><small>${g[2]}${g[1]>1?` ${f(Math.min(g[0],g[1]))}/${f(g[1])}`:""}</small></span>${how==="offer"?"<i>Annehmen</i>":p.length?`<i>✓ ${p.filter(([v,n])=>v>=n).length}/${p.length}</i>`:""}${how!=="offer"&&p.length>1?`<span class="cargoal preview">${carGoals(id).replaceAll("<li","<span").replaceAll("</li>","</span>")}</span>`:""}</summary>${carCard(id,how)}</details>`)}
addEventListener("toggle",e=>{const d=e.target;if(d.classList?.contains("carmini"))carOpenId=d.open?d.dataset.id:carOpenId===d.dataset.id?null:carOpenId},true);
// Reiter „Karriere“ im Kontorbuch
// Kapitel 9 freiwillig: Mette fragt
const carDarkAsk=()=>`<div class="carcard">${carFace(CARF.mette)}<p><b>${CARF.mette[0]}</b>, ${CARF.mette[1]}: „Willst du auch die dunkle Seite lernen? Kapern, Klagen, Ächtung. Wer das kennt, wird nicht so leicht übers Ohr gehauen.“</p></div><div class="row"><button data-cardark="0">Nein, lieber nicht</button><button class="go" data-cardark="1">Ja, zeig es mir</button></div>`;
const carLehr=()=>`<div class="carbrief"><b>Lehrbrief</b><p>Die Hanse bezeugt: Im Haus Valk führt wieder jemand das Kontor, der das Handwerk des Kaufmanns gelernt hat, von der ersten Fahrt bis vor den Eldermann.</p><small>Ausgestellt in ${T[HOME][0]}</small></div>`;
function carTab(){const c=S.car;if(!c)return`<p>Dieses Spiel läuft ohne Karriere.</p>${carOpt()}`;const ids=carMain(),side=carSide();
 const kaps=CARKAP.slice(1).map((n,i)=>{const k=i+1,all=CAR.filter(m=>m.kap===k&&!m.opt),d=all.filter(m=>c.done[m.id]).length;return`<li class="${all.length&&d===all.length?"ok":""}"><span>${k}. ${n}</span><b>${all.length?`${d}/${all.length}`:"bald"}</b></li>`}).join("");
 const learnt=Object.keys(CARLEARN).filter(k=>c.kap[k]).map(k=>`<details><summary>Kapitel ${k}: ${CARKAP[k]}</summary><ul class="help">${CARLEARN[k].map(x=>`<li>${dv(x)}</li>`).join("")}</ul></details>`).join("");
 return`${!c.quick&&!c.kap[2]&&!c.done.L22&&S.jobs.length<4&&present(10)&&!carMain().some(id=>CARM[id].kap>2)?'<button data-briefstart>Kurzstart · Kapitel 1 und 2 durch eine Salzfahrt ersetzen</button>':""}${taleJournal()}<h3>Deine Aufgaben (${ids.length} von ${CARSLOTS})</h3>${ids.length?ids.map(x=>carMini(x,"act")).join(""):`<p>${c.offer.length?"Gerade keine Aufgabe angenommen.":c.shelf.length?"Gerade keine Aufgabe. In der Mappe liegt noch etwas.":"Alles erledigt, was es bisher gibt. Die nächsten Kapitel kommen mit einem der nächsten Updates."}</p>`}
 ${c.offer.length?`<h3>Neu angeboten</h3>${c.offer.map(x=>carMini(x,"offer")).join("")}`:""}${carPostList()}${traitList()}
 ${side.length?`<details class="carside" ${side.includes(carOpenId)?"open":""}><summary>Nebenbei: ${side.length} Vertiefung${side.length>1?"en":""}</summary><p><small>Laufen von selbst mit, ohne einen Platz zu belegen. Lohn gibt es, sobald du es nebenbei schaffst.</small></p>${side.map(x=>carMini(x,"side")).join("")}</details>`:""}
 <h3>Mappe im Rathaus von ${T[HOME][0]}</h3>${c.shelf.length?`<ul class="carmap">${c.shelf.map(x=>`<li><span>${CARM[x].ti}<small>Kapitel ${CARM[x].kap}: ${CARKAP[CARM[x].kap]}</small></span><button data-cardrop="${x}">Ablehnen</button></li>`).join("")}</ul><small>Wieder aufnehmen im Rathaus von ${T[HOME][0]}, mit einem Schiff im Hafen oder einem Kontor. Ablehnen streicht eine Aufgabe für immer.</small>`:`<small>Leer. Was du auf später legst, hebt der Stadtschreiber dort auf, bis du es erledigst oder ablehnst.</small>`}
 ${c.kap[8]&&c.dark==null?`<h3>Eine Frage im Hafen</h3>${carDarkAsk()}`:""}
 ${carBrief()?`<h3>Dein Lehrbrief</h3>${carLehr()}`:""}
 <h3>Kapitel</h3><ul class="carkap">${kaps}</ul>${learnt?`<h3>Das hast du gelernt</h3>${learnt}`:""}
 <div class="row"><button data-carstory="1">Vorgeschichte ansehen</button>${c.dark===0?`<button data-cardark="1">Dunkle Seite lernen</button>`:""}${carBrief()?"":`<button data-carskip="1">Lernteil überspringen</button>`}</div>`}
// In den Einstellungen und im Reiter: Karriere im laufenden Spiel zuschalten
const carOpt=()=>S.car?"":HOME!==10?`<h3>Karriere</h3><p>Die Karriere spielt in Beckelü. Mit ${T[HOME][0]} als Heimat gibt es sie nicht, starte dafür ein neues Spiel als Karriere.</p>`:`<h3>Karriere</h3><p>Schalte die Karriere zu: Aufgaben von Leuten aus ${T[HOME][0]}, die dir das Spiel Stück für Stück zeigen. Was du schon kannst, wird abgehakt, ohne Taler und mit halbem Ansehen.</p><div class="row"><button data-carjoin="1">Karriere zuschalten</button></div>`;
// Mappe des Stadtschreibers im Rathaus der Heimatstadt
function carMappe(t){const c=S.car;if(!c||t!==HOME||!c.shelf.length)return"";const here=atTown(HOME);
 return`<h3>Mappe des Stadtschreibers</h3><p><small>${CARF.jost[0]} hebt alles auf, bis du es erledigst oder ablehnst.${here?"":" Abholen nur mit einem Schiff im Hafen oder einem Kontor."}</small></p><ul class="carmap">${c.shelf.map(x=>`<li><span>${CARM[x].ti}<small>Kapitel ${CARM[x].kap}: ${CARKAP[CARM[x].kap]}</small></span><span class="row"><button data-cartake="${x}" ${here?"":"disabled"}>Wieder aufnehmen</button><button data-cardrop="${x}">Ablehnen</button></span></li>`).join("")}</ul>`}
// Banner über den Schiffen und goldene Hinweise; nach jedem Zeichnen. „!“ zeigt Geschafftes oder neue Angebote
function carDraw(){questDraw();const el=$("car");if(!el)return;for(const x of document.querySelectorAll(".carhint"))x.classList.remove("carhint");const c=S.car;
 const ids=c?carMain():[],bang=!!c&&(c.offer.length>0||c.news.length>0);el.hidden=!c;el.classList.toggle("news",bang);if(el.hidden)return;
 // Schriftrolle unter der Übersicht, mit Abzeichen für Neuigkeiten
 const h=`<svg viewBox="0 0 56 56" width="51" height="51" aria-hidden="true">
 <path d="M12 9h30q7 0 6 9h-8v22q0 7-6 7H12q-6 0-5-9h7V15q0-5-2-6Z" fill="#ffdd89" stroke="#975519" stroke-width="2"/>
 <path d="M14 37h17q-1 7 4 9H12q-5 0-5-9h7M41 10v8h7q0-8-7-8Z" fill="#eda943" stroke="#975519" stroke-width="2"/>
 <path d="M20 17h14M20 22h9" stroke="#9d5a28" stroke-width="2.5" stroke-linecap="round"/>
 <path d="m21 29 5 5 10-11" stroke="#155348" fill="none" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>${bang?'<b class="bang">!</b>':""}`;
 el.title=bang?"Aufgaben · Neuigkeiten":"Aufgaben";el.setAttribute("aria-label",el.title);
 put(el,h);for(const x of ids){const s=CARM[x].sel;if(s)for(const e of document.querySelectorAll(s))e.classList.add("carhint")}}
// Goldener Ring um Städte, in die eine angenommene Aufgabe führt (nach paint)
function carRing(now){taleRings();if(cityOn>=0)return;const targets=S.jobs.filter(j=>j.type==="lief").map(dest);const ts=[...new Set([...targets,...carMain().map(x=>CARM[x].town).filter(t=>t!=null)])];if(!ts.length)return;
 const ctx=cv.getContext("2d"),r=cv.width/V.w,k=calm.matches?0:(now||0)/350;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.strokeStyle="#f0b429";ctx.lineWidth=3*r;ctx.globalAlpha=.6+.3*Math.sin(k);
 for(const t of ts){ctx.strokeStyle=targets.includes(t)?"#54ffdf":"#f0b429";ctx.beginPath();ctx.arc((T[t][1]-V.x)*V.z*r,(T[t][2]-V.y)*V.z*r,(19+3*Math.sin(k))*r,0,6.283);ctx.stroke()}ctx.restore()}
const carDlgFree=()=>!war&&!enc.length&&!DONE.length&&!$("fin").open&&!$("enc").open&&!$("dlg").open&&!$("ask").open;
// Fenster auf Antippen des Banners (oder beim Start): Geschafftes, gelernte Kapitel, neue Angebote
function carNews(start){const c=S.car,d=$("fin");if(!c||d.open)return;const ne=c.news.splice(0);let h="";
 if(start)h+=`<button class="go" id="quickStart">Kurzstart · 10 Salz nach Stockrost</button><p>Eine Handelsfahrt ersetzt Kapitel 1 und 2. Für den ausführlichen Einstieg unten „Los geht’s“ wählen.</p><h2>${CARF.wessel[0]} wartet am Kai</h2><div class="carcard">${carFace(CARF.wessel)}<p>„Dein Vater hätte gewollt, dass du weitermachst. Ich zeig dir, wie es geht. Immer nur drei Dinge auf einmal, mehr behält keiner. Die anderen im Hafen helfen auch, du wirst sehen.“</p></div>`;
 for(const e of ne)if(e.join!=null)h+=`<h2>Karriere zugeschaltet</h2><p>${e.join} Aufgaben sind schon abgehakt, weil du das längst kannst. Dafür gibt es halbes Ansehen, aber keine Taler.</p>`;
 const dn=ne.filter(e=>e.done&&CARM[e.done]);
 if(dn.length)h+=`<h2>Geschafft!</h2><ul class="cardone">${dn.map(e=>{const m=CARM[e.done],w=carWho(m);return`<li><b>✓ ${m.ti}${m.opt?" (Vertiefung)":""}</b><ul class="cargoal">${carGoals(m.id)}</ul><small>${w[0]}: „${CARLINE[(parseInt(m.id.slice(1))||0)%CARLINE.length]}“ Lohn: ${carPayText(m)}</small></li>`}).join("")}</ul>`;
 for(const e of ne)if(e.kap&&CARLEARN[e.kap])h+=`<h3>Kapitel ${e.kap} geschafft: ${CARKAP[e.kap]}</h3><ul class="help">${CARLEARN[e.kap].map(x=>`<li>${dv(x)}</li>`).join("")}</ul>`;
 for(const e of ne)if(e.dark&&S.car.dark==null)h+=`<h3>Eine Frage im Hafen</h3><div id="cardq">${carDarkAsk()}</div>`;
 for(const e of ne)if(e.fail&&CARM[e.fail])h+=`<p>„${CARM[e.fail].ti}“ ist gescheitert. Die Aufgabe ist vorbei.</p>`;
 for(const e of ne)if(e.late&&CARM[e.late])h+=`<p>Zu spät für „${CARM[e.late].ti}“. Sie liegt jetzt in der Mappe im Rathaus von ${T[HOME][0]}, ohne Nachteil.</p>`;
 const offers=()=>S.car.offer.length?`<h3>${start?"Deine ersten Aufgaben":S.car.offer.length>1?"Neue Aufgaben":"Neue Aufgabe"}</h3>${S.car.offer.map(x=>carCard(x,"pop")).join("")}`:dn.length&&!carMain().length?`<p><small>Mehr Kapitel kommen mit den nächsten Updates.</small></p>`:"";
 h+=`<div id="caroff">${offers()}</div><div class="row">${start?"":`<button id="cartab">Alle Aufgaben</button>`}<button class="go" id="carok"></button></div>`;
 d.innerHTML=h;const lab=()=>$("carok").textContent=S.car.offer.length?start?"Los geht's":"Annehmen":"Weiter";lab();sfx("page",.6);d.showModal();
 d.onclick=e=>{const q=e.target.closest("[data-cardark]");if(q){e.stopPropagation();carDark(q.dataset.cardark==="1");$("cardq").innerHTML=`<p>${S.car.dark?"Mette nickt: „Gut. Wir sehen uns in der Schenke.“":"Mette zuckt mit den Schultern: „Dann eben nicht. Du weißt, wo du mich findest.“"}</p>`;$("caroff").innerHTML=offers();lab();save();return}const b=e.target.closest("[data-carx]");if(b&&carShelve(b.dataset.carx)){sfx("page",.5);$("caroff").innerHTML=offers();lab();save()}};
 // Ein verspätetes „close“ vom vorigen Inhalt (z. B. der Geschichte) nicht mitzählen: nur wenn wirklich zu und noch dieses Fenster
 const gen=d._g=(d._g||0)+1;d.addEventListener("close",function h(){if(d._g!==gen||d.open)return;d.removeEventListener("close",h);d.onclick=null;draw(true)});
 if($("quickStart"))$("quickStart").onclick=()=>{if(quickVoyage()){d.close();save();draw(true);open(10,"markt")}else toast("Kurzstart nur mit freiem Auftrag in Beckelü.")};
 $("carok").onclick=()=>{carAcceptAll();d.close();save()};if($("cartab"))$("cartab").onclick=()=>{d.close();save();book("karriere")};$("carok").focus()}
// Vorgeschichte als Bilderbuch (ohne Bilder nur Text), überspringbar
function carStory(i=0,then){const d=$("fin"),n=CARSTORY.length,[ti,tx]=CARSTORY[i];
 d.innerHTML=`<div class="story${STORYPIC?" pic":""}">${STORYPIC?`<img src="img/geschichte/g${String(CARSTORY[i][2]).padStart(2,"0")}.webp" alt="" width="1200" height="800">`:""}<small>Der letzte Geleitzug · ${i+1} von ${n}</small><h2>${ti}</h2><p>${tx}</p></div><div class="row"><button id="sskip">Überspringen</button>${i?`<button id="sback">Zurück</button>`:""}<button class="go" id="snext">${i<n-1?"Weiter":"Leinen los"}</button></div>`;
 if(!d.open)d.showModal();const end=()=>{d.close();then?.()};
 $("snext").onclick=()=>i<n-1?carStory(i+1,then):end();$("sskip").onclick=end;if($("sback"))$("sback").onclick=()=>carStory(i-1,then);$("snext").focus()}
// Im Spieltakt: prüfen, kurz melden (kein Fenster), beim Start einmal Vorgeschichte und erste Angebote
// Jeder neue Haken wird direkt gespeichert, auch bei angehaltener Spielzeit.
const carChecked=new WeakMap();
let questLast=0;
function carTick(){
 const now=performance.now();if(now-questLast>350){questLast=now;questDraw()}
 const c=S.car;if(!c)return;
 if(c.tales?.news?.length&&carDlgFree()&&!c.intro){
  const id=c.tales.news.shift(),[name,tx]=TALE_TEXT[id];
  askBox(`<b>${name}</b><br>${tx}`,()=>{openD.add("tales");book("karriere")},"Später","Geschichte öffnen");save()
 }
 const updates=[];
 const out=carStep((id,goals)=>{
  const task=c.act[id],before=carChecked.get(task)||0;
  let mask=0,last="";
  goals.forEach(([v,n,label],i)=>{if(v>=n){mask|=1<<i;if(!(before&(1<<i)))last=label}});
  if(mask!==before){
   carChecked.set(task,mask);
   if(last)updates.push(`✓ ${last} · ${goals.filter(([v,n])=>v>=n).length}/${goals.length}`)
  }
 });
 if(!out.length&&updates.length){questDraw();save();toast(dv(updates.join(" · ")));if(sheet&&mode==="book"&&tab==="karriere")draw(true)}
 if(out.length){const m=CARM[out[0]];toast(dv(`✓ ${m.opt?"Vertiefung":"Aufgabe"} geschafft: ${m.ti}${out.length>1?` und ${out.length-1} weitere`:""}. {{Tipp|Klick}} auf die Schriftrolle mit !`));sfx("up",.5);save();draw()}
 if(c.intro&&carDlgFree()){delete c.intro;save();carStory(0,()=>carNews(true))}}
$("car").onclick=()=>{const c=S.car;if(c&&(c.offer.length||c.news.length))return carNews();sheet&&mode==="book"&&tab==="karriere"?shut():book("karriere")};
// Knöpfe im Blatt (main.js speichert und zeichnet danach)
// Ware abgeben (Erbe) und Getreide spenden (Hungerwinter) im Rathaus
function giveBox(t){const c=S.car,rows=[];if(c)for(const id of carIds())for(const g of CARM[id].go)if(g.k==="abgabe"&&g.t===t&&g.g!=null){const done=(c.c[carKey(g)]||0)-(c.act[id].b[carKey(g)]||0),left=Math.max(0,g.x-done),h=haveAt(t,g.g);if(left)rows.push(`<div class="kv"><span>${ico(g.g)} ${G[g.g][0]} abgeben<small>${CARM[id].ti}: noch ${left} · da ${h}</small></span><button data-give="${t}:${g.g}:${Math.min(left,h)}" ${h?"":"disabled"}>Abgeben</button></div>`)}
 if(S.hunger?.ts.includes(t)){const h=haveAt(t,0);rows.push(`<div class="kv"><span>${ico(0)} Getreide spenden<small>Hungerwinter: kein Geld, aber viel Ansehen und Verdienste. Da: ${h}</small></span><button class="go" data-give="${t}:0:${h}" ${h?"":"disabled"}>Spenden</button></div>`)}
 return rows.length?`<h3>Ware abgeben</h3>${rows.join("")}`:""}
// Der Verräter: Schenke fragt, Kontorbuch beschuldigt
const traitAsk=t=>S.trait?`<h3>Der Verräter</h3><p>${S.trait.clues.length?`Bisher weißt du: ${S.trait.clues.join(" ")}`:"Hier wissen vielleicht Leute etwas."}</p><button class="wide" data-trq="${t}" ${traitWhy(t)?"disabled":""}>Nach dem Verräter fragen (${TRAITPAY} Taler)</button>${traitWhy(t)?`<small>${traitWhy(t)}</small>`:""}`:"";
const traitList=()=>S.trait?`<h3>Der Verräter</h3><p>${S.trait.clues.length?S.trait.clues.join(" "):"Noch keine Hinweise. Frag in den Schenken."}</p>${S.caps.filter(c=>c.ship!=null).map(c=>`<div class="kv"><span>${c.name}<small>${capAge(c)} Jahre · ${CTR[c.tr][0]} · ${S.ships.find(v=>v.id===c.ship)?.name||""}</small></span><button class="danger" data-acc="${c.id}">Beschuldigen</button></div>`).join("")}`:"";
$("body").addEventListener("click",e=>{const b=e.target.closest("[data-give],[data-trq],[data-acc]");if(!b||b.disabled)return;const d=b.dataset;
 if(d.give){const[t,g,n]=d.give.split(":").map(Number),k=give(t,g,n);if(k){sfx("coin",.5);toast(`${k} ${G[g][0]} abgegeben.`)}}
 if(d.trq){const x=traitClue(+d.trq);if(x){sfx("coin",.5);toast(x)}}
 if(d.acc){const c=S.caps.find(x=>x.id===+d.acc);return askBox(`Kapitän <b>${c?.name}</b> des Verrats beschuldigen? Ist er es nicht, verlässt er dich gekränkt.`,()=>{toast(accuse(+d.acc));save();draw(true)},"Nein","Beschuldigen")}
 save();draw(true)});
// Aushänge: Vertiefungen, die man vor Ort abholt
function carPosts(t,p){const c=S.car;if(!c?.post)return"";const ids=Object.keys(c.post).filter(id=>c.post[id].t===t&&c.post[id].p===p&&CARM[id]);if(!ids.length)return"";
 return`<h3>📜 Aushang</h3>${ids.map(id=>{const m=CARM[id],w=carWho(m),why=carPostWhy(id,t);return`${qpic(id)}<div class="carcard side">${carFace(w)}<div><small>Vertiefung · Kapitel ${m.kap}: ${CARKAP[m.kap]}</small><h4>${m.ti}</h4><small>Aushang in ${T[t][0]}</small><p class="carwho"><b>${w[0]}</b> · ${w[1]}</p><p>„${m.tx}“</p><div class="row"><button class="go" data-cpost="${id}" data-cpt="${t}" ${why?"disabled":""}>Annehmen</button></div>${why?`<small>${why}</small>`:""}</div></div>`}).join("")}`}
const carPostList=()=>{const c=S.car,ids=Object.keys(c?.post||{}).filter(id=>CARM[id]);return ids.length?`<h3>Aushänge zum Abholen</h3><ul class="carmap">${ids.map(id=>{const q=c.post[id],m=CARM[id];return`<li><span>${m.ti}<small>${CARF[m.who][0]} · ${PLACEN[q.p]} von ${T[q.t][0]}</small></span></li>`}).join("")}</ul><small>Hinfahren und im Gebäude annehmen. Höchstens ${CARSIDE} Vertiefungen laufen gleichzeitig.</small>`:""};
// Der Vorstoß: Kasten im Markt der Stadt, wo der Geleitzug wartet
function vorBox(t){if(!S.vor||S.vor.t!==t)return"";const s=ship(),why=s?vorWhy(s):"Kein Schiff gewählt";return`<div class="carmini vor"><b>⚓ Der Geleitzug der Hanse wartet</b><p>Zwei Händler wollen durch den Sund, draußen lauern die Seewölfe mit drei Schiffen. Nur selbst gesteuert.</p><p class="tip">Tipp: Schick ein schnelles Schiff vor, das zuerst Schaden macht. Beschädigte Schiffe werden langsamer, dann holt der Rest sie ein.</p><button class="go" data-vor="1" ${why?"disabled":""}>Mit dem Geleitzug auslaufen</button>${why?`<small>${why}</small>`:""}</div>`}
$("body").addEventListener("click",e=>{const b=e.target.closest("[data-vor]");if(!b||b.disabled)return;const s=ship();if(!s||vorWhy(s))return toast(vorWhy(s));shut();startBattle("vorstoss",s,vorFoe(s))});
$("body").addEventListener("click",e=>{const b=e.target.closest("[data-cpost]");if(!b||b.disabled)return;const id=b.dataset.cpost,t=+b.dataset.cpt;if(carPick(id,t)){toast(`Angenommen: ${CARM[id].ti}`);sfx("page",.6);save();draw(true)}else toast(carPostWhy(id,t))});
$("body").addEventListener("click",e=>{const b=e.target.closest("[data-carx],[data-carok],[data-cartake],[data-cardrop],[data-carshow],[data-carstory],[data-carjoin],[data-cardark],[data-carskip],[data-carch]");if(!b||b.disabled)return;const d=b.dataset;
 if(d.carjoin){if(!S.car){carJoin();save();shut();carNews()}return}
 if(d.carstory){shut();return carStory(0)}
 if(!S.car)return;
 if(d.carch){const[id,k]=d.carch.split(":");if(carChoose(id,+k)){sfx("page",.6);save();carTick();draw(true)}return}
 if(d.cardark){carDark(d.cardark==="1");sfx("page",.6);save();draw(true);if(S.car.offer.length)carNews();return}
 if(d.carskip){askBox(`Den ganzen Lernteil (Kapitel 1 bis 10) abhaken?<br><small>Ohne Lohn. Danach geht es mit den nächsten Kapiteln weiter, sobald es sie gibt.</small>`,()=>{const n=carSkip();toast(`${n} Aufgaben abgehakt.`);save();draw(true)},"Lieber nicht","Abhaken");return}
 if(d.carx&&carShelve(d.carx))sfx("page",.6);
 if(d.carok){const r=carAccept(d.carok);if(r)toast(r);else sfx("page",.6)}
 if(d.cardrop){const id=d.cardrop;askBox(`„${CARM[id].ti}“ für immer ablehnen?<br><small>Die Aufgabe ist dann weg, ohne Lohn.</small>`,()=>{carDrop(id);save();draw(true)},"Behalten","Ablehnen")}
 if(d.cartake){const r=carTake(d.cartake);if(r)toast(r);else sfx("page",.6)}
 if(d.carshow){const m=CARM[d.carshow];shut();if(m.town!=null){if(cityOn>=0&&cityOn!==m.town)leaveTown();if(cityOn<0)centre({x:T[m.town][1],y:T[m.town][2]})}toast(dv(m.hi))}});

// Offene Schritte auf See und in der Stadt, unabhängig von der Schriftrolle.
function questDraw(){
 const jobs=S.jobs.filter(j=>j.type==="lief"&&!j.hiddenQuest),box=$("quests");
 const ids=carTracked().filter(id=>id!=="L22"||!S.jobs.some(j=>j.type==="lief"));
 const repairs=S.ships.filter(s=>s.trackHull&&s.hp<=40&&s.work?.w!=="repair").slice(0,3);
 const tasks=repairs.map(s=>`<div class="questRow"><button data-yardship="${s.id}"><b>Reparatur · ${s.name} · ${Math.round(s.hp)} %</b>${s.at<0?"Hafen anlaufen":s.route?"Route prüfen":"Werft öffnen und ausbessern"}</button><button data-quest-hide="repair" data-hideyard="${s.id}" aria-label="Reparatur ausblenden">×</button></div>`).join("");
 const letters=openLetters().filter(i=>!S.letters[i].hidden).slice(0,3-repairs.length);
 const notes=letters.map(i=>{
  const {l,t,g,left,take,count,fleet}=letterStep(i);
  const step=left?(take?`Rathaus ${T[t][0]} · ${take} abgeben`:`${left} ${G[g][0]} nach ${T[t][0]}`):fleet<count?`Donlon · ${fleet}/${count} Schiffe ab 80 %`:"Flotte im Rathaus vorzeigen";
  return `<div class="questRow"><button data-note="${i}"><b>${l.title}</b>${step}</button><button data-hidenote="${i}" aria-label="Brief ausblenden">×</button></div>`
 }).join("");
 const deliveries=jobs.slice(0,3-repairs.length-letters.length).map(j=>{
  const t=dest(j),local=sum(deliverySources(t).map(x=>x.hold[j.g])),have=sum(S.ships.map(x=>x.hold[j.g]))+(S.kon[t]?.hold[j.g]||0);
  const step=j.bulk&&local>0&&local<j.n?"Teillieferung im Rathaus abgeben":local>=j.n?"Rathaus öffnen und abliefern":have>=j.n?`Roten Punkt von ${T[t][0]} wählen`:`Kaufe noch ${j.n-have} ${G[j.g][0]} im Markt`;
  return `<div class="questRow"><button data-delivery="${j.id}"><b>${jobText(j)}</b>${step} · ${due(j.due)}</button><button data-quest-hide="delivery" data-hidejob="${j.id}" aria-label="Lieferung ausblenden">×</button></div>`
 }).join("");
 box.hidden=!notes&&!deliveries&&!repairs.length&&(!S.car||!Object.keys(S.car.act).length);
 if(box.hidden)return;
 put($("questRows"),tasks+notes+deliveries+ids.slice(0,Math.max(0,3-repairs.length-letters.length-jobs.length)).map(id=>{
  const [step,v,n]=carNext(id);
  return dv(`<div class="questRow"><button data-quest="${id}"><b>${CARM[id].ti}</b><span>${step}${CARM[id].kap<=10&&!CARSTEPS[id]&&id!=="L22"?`<small>${CARM[id].hi}</small>`:""}${n>1?` <strong>${f(v)}/${f(n)}</strong>`:""}</span></button><button data-quest-hide="${id}" aria-label="Aufgabe ausblenden: ${CARM[id].ti}" title="Ausblenden">×</button></div>`)
 }).join("")+(ids.length+repairs.length+letters.length+jobs.length<3&&S.car&&Object.keys(S.car.act).length>ids.length?'<button data-quest-add>＋ Aufgabe auswählen</button>':""))
}
if(matchMedia("(max-width:799px), (pointer:coarse)").matches){$("questRows").hidden=true;$("questToggle").setAttribute("aria-expanded","false")}
$("questToggle").onclick=()=>{
 if(war)return;
 const rows=$("questRows");
 rows.hidden=!rows.hidden;
 $("questToggle").setAttribute("aria-expanded",String(!rows.hidden))
};
$("questRows").onclick=e=>{
 const note=e.target.closest("[data-note],[data-hidenote]")?.dataset;
 if(note){
  const step=letterStep(+(note.note??note.hidenote));if(!step)return;
  if(note.hidenote!=null){step.a.hidden=true;save();questDraw();return}
  if(cityOn!==step.t)enterTown(step.t);open(step.t,"rathaus");return
 }
 const order=e.target.closest("[data-delivery],[data-hidejob]")?.dataset;
 if(order){
  const j=S.jobs.find(o=>o.id===+(order.delivery??order.hidejob));if(!j)return;
  if(order.hidejob!=null){j.hiddenQuest=true;save();questDraw();return}
  const t=dest(j);
  if(deliverySources(t).length){if(cityOn!==t)enterTown(t);open(t,"rathaus")}
  else if(ship().at>=0&&ship().hold[j.g]<j.n)open(ship().at,"markt");
  else{if(cityOn>=0)leaveTown();shut();centre({x:T[t][1],y:T[t][2]});toast("Zum Segeln den roten Punkt von "+T[t][0]+" wählen.")}
  return
 }
 const action=e.target.closest("[data-yardship],[data-hideyard]")?.dataset;
 if(action){
  const s=byId(action.yardship??action.hideyard);if(!s)return;
  if(action.hideyard!=null){delete s.trackHull;save();questDraw();return}
  cur=S.ships.indexOf(s);
  if(s.at>=0&&!s.route){if(cityOn!==s.at)enterTown(s.at);open(s.at,"werft")}
  else{if(cityOn>=0)leaveTown();centre(pos(s));open(-1,s.route?"route":"ladung")}
  return
 }
 const hide=e.target.closest("[data-quest-hide]")?.dataset.questHide;
 if(hide){
  if(carTracked().includes(hide)){carPin(hide);save();draw(true)}
  return
 }
 if(e.target.closest("[data-quest-add]"))return book("karriere");
 const id=e.target.closest("[data-quest]")?.dataset.quest;
 if(!S.car?.act[id])return;
 carOpenId=id;book("karriere");
 const card=$("body").querySelector(`.carmini[data-id="${id}"]`);
 if(card){
  const side=card.closest(".carside");
  if(side)side.open=true;
  card.open=true;card.scrollIntoView({block:"nearest"})
 }
};
$("body").addEventListener("click",e=>{
 const id=e.target.closest("[data-carpin]")?.dataset.carpin;
 if(!id||!S.car?.act[id])return;
 if(!carPin(id))return;
 carOpenId=id;save();draw(true);
 toast(carTracked().includes(id)?"In der Übersicht":"Aus der Übersicht entfernt · Aufgabe bleibt aktiv")
});
// Die Übersicht ist frei skalierbar. In der Stadt steht oben die Stadtleiste.
const questLayout=new ResizeObserver(()=>{
 const town=cityOn>=0,mini=$("minibox").getBoundingClientRect();
 const short=innerHeight<=500;
 const top=Math.ceil(short?64:(town?$("tbar").getBoundingClientRect().bottom:mini.bottom+65)+8);
 const end=town&&!short&&mini.width?mini.top:$("dock").getBoundingClientRect().top;
 const box=$("quests");
 box.style.setProperty("--miniRight",mini.right+"px");
 if(end-top<100&&!short){
  box.style.top=Math.max(64,end-180)+"px";
  box.style.left=(mini.right+box.offsetWidth+8<innerWidth?mini.right+6:8)+"px"
 }else{
  box.style.left="";
  box.style.top=top+"px";
 }
 box.style.maxHeight=Math.max(96,end-parseFloat(box.style.top)-6)+"px"
});
for(const id of ["minibox","tbar","dock","quests","cv"])questLayout.observe($(id));

// Eine Meldung pro Schadensphase, auch für alte Spielstände und freie Partien.
function warnHull(){
 if(!carDlgFree()||S.car?.intro)return;
 const ships=hullAlerts();
 if(!ships.length||document.querySelector("dialog[open]"))return;
 const list=ships.map(s=>`<b>${s.name} · ${Math.round(s.hp)} %</b>`).join("<br>");
 askBox(`<span class="hullAlert">Zeit für die Werft</span>${list}<br><br>Im Hafen die Werft öffnen und den Rumpf ausbessern. Unter ${NOSAIL} % kann das Schiff nicht mehr auslaufen.${ships.some(s=>s.route)?" Für eine manuelle Reparatur zuerst die Route beenden.":""}`,()=>{
  for(const s of ships)s.trackHull=true;
  $("questRows").hidden=false;$("questToggle").setAttribute("aria-expanded","true");
  save();questDraw()
 },"Später","Reparatur verfolgen");
 for(const s of ships)s.hullWarned=true;
 save()
}

function taleCard(id,r,local=false){
 const m=TALES[id],[name,intro]=TALE_TEXT[id],q=r&&taleStep(id,r);
 const text=`<b>${name}</b><p>${intro}</p>${m.limit?`<small>${r?due(r.start+m.limit):m.limit+" Tage ab Annahme"}</small>`:""}${m.reward||m.j?`<small>Lohn · ${[m.reward?f(m.reward)+" Taler":"",m.j?m.j+" Meisterbrief"+(m.j>1?"e":""):""].filter(Boolean).join(", ")}</small>`:""}`;
 if(!r)return `<div class="card">${text}<button data-tbegin="${id}">Beginnen</button></div>`;
 const chart=["S24","E1"].includes(id)?taleChart(id,r):"";
 const action=(label,i=0)=>`<button class="go" data-tact="${id}:${r.i}:${i}">${label}</button>`;
 const place=q.t==null?"":T[q.t][0]+" · "+({rathaus:"Rathaus",schenke:"Schenke",bad:"Badehaus",kontor:"Kontor"})[q.place];
 const progress=q.key?taleCount(r,q)+"/"+q.n:q.wait?due(r.since+q.wait):q.sea?r.days+"/"+q.sea+" Tage im Kreis":"";
 const list=(q.cargo||[]).map(([g,n])=>`<div>${ico(g)} ${G[g][0]} · ${r.paid[g]||0}/${n} · hier ${sum(deliverySources(q.t).map(x=>x.hold[g]))}</div>`).join("");
 return `<section class="card tale">${chart}${local?"<b>"+name+"</b>":text}
 <small>Schritt ${r.i+1}/${m.steps.length} ${r.ship?" · "+(shipOfId(r.ship)?.name||""):""}</small><p><b>${place}</b> ${q.txt} ${progress}</p>${list}
 ${m.point&&(q.sea||id==="E1"||id==="S24")?`<button data-tmap="${id}">Suchkreis zeigen</button>`:""}
 ${q.options?q.options.map(([l,cash,g,rep,t],i)=>action(l+(id==="S21"&&!i?" · −"+f(Math.ceil(sum(S.ships.map(s=>s.crew))*WAGE*30)):"")+(t!=null?" · "+T[t][0]:"")+(cash?" · −"+f(cash):g?" · +"+f(g):"")+(rep?" · Ansehen "+(rep>0?"+":"")+rep:""),i)).join(""):q.key||q.sea||q.wait?"":q.t!=null&&!local?`<button data-tplace="${id}">Zum Gebäude</button>`:action(q.cargo?"Vorhandene Menge abgeben":q.fee?"Bezahlen · "+f(q.fee):q.dice?"Würfeln":"Weiter")}
 </section>`
}
function taleJournal(){
 const b=taleBook(),running=Object.keys(b.runs),ready=Object.keys(TALES).filter(id=>id[0]==="S"&&taleAllowed(id));
 return foldDesk("tales","Geschichten · "+running.length+" aktiv · "+ready.length+" bereit",
 running.map(id=>taleCard(id,b.runs[id])).join("")+ready.map(id=>taleCard(id)).join("")+
 (!running.length&&!ready.length?"<p>Ab dem Rang Händler beginnt in Talen die Suche nach dem Siegelring. Weitere Geschichten hängen von Jahreszeit, Rang und deinen Entscheidungen ab.</p>":"")+
 b.past.slice(0,3).map(x=>"<small>"+x+"</small>").join("")+
 Object.entries(b.done).map(([id,d])=>`<p>✓ ${TALE_TEXT[id][0]} · ${dstr(d.day)} ${d.log.join(" · ")}</p>`).join(""))
}
function taleAt(t,place){
 return Object.entries(S.car?.tales?.runs||{}).map(([id,r])=>{const q=taleStep(id,r);return q.t===t&&q.place===place?taleCard(id,r,true):""}).join("")
}
$("body").addEventListener("click",e=>{
 if(e.target.closest("[data-briefstart]")){
  askBox("Offene Übungen aus Kapitel 1 und 2 durch die Lieferung nach Stockrost ersetzen?",()=>{if(quickVoyage()){save();draw(true);open(10,"markt")}},"Zurück","Kurzstart");return
 }
 const d=e.target.closest("[data-tbegin],[data-tact],[data-tmap],[data-tplace]")?.dataset;
 if(!d||!S.car)return;
 if(d.tmap){const id=d.tmap,r=taleBook().runs[id];if(!r)return;
  const [x,y,z]=taleCircle(id,r);shut();if(cityOn>=0)leaveTown();V.z=Math.min(1.3,Math.max(.25,Math.min(V.w,V.h)/(2.5*z)));centre({x,y});dirty=true;return}
 if(d.tplace){const id=d.tplace,r=taleBook().runs[id];if(!r)return;const q=taleStep(id,r);
  if(cityOn!==q.t)enterTown(q.t);open(q.t,q.place);return}
 if(d.tbegin)taleStart(d.tbegin);
 else{const [id,i,o]=d.tact.split(":");toast(taleAct(id,+i,+o))}
 openD.add("tales");save();draw(true)
});
function taleRings(){
 if(cityOn>=0)return;
 for(const [id,r] of Object.entries(S.car?.tales?.runs||{})){
  if(id==="S19"&&S.t%1<.5)continue;
  if(!TALES[id].point||!taleStep(id,r).sea&&!["E1","S24"].includes(id))continue;
  const [x,y,z]=taleCircle(id,r),k=cv.width/V.w;
  cx.save();cx.setTransform(k,0,0,k,0,0);cx.beginPath();cx.arc((x-V.x)*V.z,(y-V.y)*V.z,z*V.z,0,2*Math.PI);
  cx.fillStyle="#ffcf4c18";cx.fill();cx.strokeStyle="#ffdc72";cx.setLineDash([6,4]);cx.lineWidth=2;cx.stroke();cx.restore()
 }
}
function taleChart(id,r){
 const [x,y,z]=taleCircle(id,r),left=Math.max(0,Math.min(W-800,x-400)),top=y+480-210;
 const blur=Math.max(0,Math.log2(z/65)*2.5);
 return `<svg class="taleChart" viewBox="${left} ${top} 800 420" aria-label="Kartenausschnitt mit Suchgebiet"><image href="img/map.webp" width="${W}" height="${H+960}" preserveAspectRatio="none" style="filter:blur(${blur}px)"/><circle cx="${x}" cy="${y+480}" r="${Math.min(z,200)}" fill="#ffda6333" stroke="#802e19" stroke-width="5" stroke-dasharray="14 8"/></svg>`
}
