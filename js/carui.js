// Karriere im Bild: Banner über den Schiffen, Reiter im Kontorbuch, Mappe im Rathaus der Heimatstadt, Fenster, goldene Hinweise
const CARLINE=["Gut gemacht.","So ist's recht.","Dein Vater wäre stolz.","Nicht schlecht für den Anfang.","Siehst du? Gar nicht schwer.","Das merkst du dir.","Ha! Wie ein alter Hase.","Weiter so."];
const carFace=k=>`<img class="carface" src="${capFace({id:CARF[k||0][2]})}" alt="" width="52" height="52">`;
const carGoals=id=>carProg(id).map(([a,n,l])=>{const ok=a>=n;return`<li class="${ok?"ok":""}">${ok?"✓":"○"} ${l}${n>1?` <b>${f(Math.min(a,n))}/${f(n)}</b><i style="--p:${Math.max(0,Math.min(1,a/n)).toFixed(2)}"></i>`:""}</li>`}).join("");
function carCard(id,btn=true){const m=CARM[id],w=CARF[m.who||0];return`<div class="carcard">${carFace(m.who)}<div><small>Kapitel ${m.kap}: ${CARKAP[m.kap]}</small><h4>${m.ti}</h4><p>${w[0]}: „${m.tx}“</p><ul class="cargoal">${carGoals(id)}</ul><p class="carhi">Tipp: ${m.hi}</p><small>Lohn: ${carPayText(m)}${m.frist&&S.car.act[id]?` · bis ${dstr(S.car.act[id].t+m.frist)}`:""}</small>${btn?`<div class="row">${m.sel||m.town!=null?`<button data-carshow="${id}">Zeig mir</button>`:""}${m.fix?"":`<button data-carx="${id}">Später</button>`}</div>`:""}</div></div>`}
// Reiter „Karriere“ im Kontorbuch
function carTab(){const c=S.car;if(!c)return"<p>Dieses Spiel läuft ohne Karriere.</p>";const ids=carIds();
 const kaps=CARKAP.slice(1).map((n,i)=>{const k=i+1,all=CAR.filter(m=>m.kap===k),d=all.filter(m=>c.done[m.id]).length;return`<li class="${all.length&&d===all.length?"ok":""}"><span>${k}. ${n}</span><b>${all.length?`${d}/${all.length}`:"bald"}</b></li>`}).join("");
 const learnt=Object.keys(CARLEARN).filter(k=>c.kap[k]).map(k=>`<details><summary>Kapitel ${k}: ${CARKAP[k]}</summary><ul class="help">${CARLEARN[k].map(x=>`<li>${x}</li>`).join("")}</ul></details>`).join("");
 return`<h3>Deine Aufgaben (${ids.length} von ${CARSLOTS})</h3>${ids.length?ids.map(x=>carCard(x)).join(""):`<p>${c.shelf.length?"Gerade keine Aufgabe. In der Mappe liegt noch etwas.":"Alles erledigt, was es bisher gibt. Die nächsten Kapitel kommen mit einem der nächsten Updates."}</p>`}
 <h3>Mappe im Rathaus von ${T[HOME][0]}</h3>${c.shelf.length?`<ul class="help">${c.shelf.map(x=>`<li>${CARM[x].ti} <small>(Kapitel ${CARM[x].kap})</small></li>`).join("")}</ul><small>Abholen im Rathaus von ${T[HOME][0]}, mit einem Schiff im Hafen oder einem Kontor.</small>`:`<small>Leer. Was du auf später legst, hebt der Stadtschreiber dort auf.</small>`}
 <h3>Kapitel</h3><ul class="carkap">${kaps}</ul>${learnt?`<h3>Das hast du gelernt</h3>${learnt}`:""}`}
// Mappe des Stadtschreibers im Rathaus der Heimatstadt
function carMappe(t){const c=S.car;if(!c||t!==HOME||!c.shelf.length)return"";const here=atTown(HOME);
 return`<h3>Mappe des Stadtschreibers</h3><p><small>Der Stadtschreiber hebt alles auf, auch das, was du lieber vergessen würdest.${here?"":" Abholen nur mit einem Schiff im Hafen oder einem Kontor."}</small></p><ul class="carmap">${c.shelf.map(x=>`<li><span>${CARM[x].ti}<small>Kapitel ${CARM[x].kap}: ${CARKAP[CARM[x].kap]}</small></span><button data-cartake="${x}" ${here?"":"disabled"}>Wieder aufnehmen</button></li>`).join("")}</ul>`}
// Banner über den Schiffen und goldene Hinweise; nach jedem Zeichnen
function carDraw(){const el=$("car");if(!el)return;const ids=S.car?carIds():[];for(const x of document.querySelectorAll(".carhint"))x.classList.remove("carhint");el.hidden=!ids.length;if(!ids.length)return;
 const m=CARM[ids[0]],p=carProg(ids[0]),g=p.find(x=>x[0]<x[1])||p[p.length-1];
 put(el,`<b aria-hidden="true">📜</b><span><b>${m.ti}</b><small>${g[2]}${g[1]>1?` ${f(Math.min(g[0],g[1]))}/${f(g[1])}`:""}</small></span>${ids.length>1?`<i title="weitere Aufgaben">+${ids.length-1}</i>`:""}`);
 for(const x of ids){const s=CARM[x].sel;if(s)for(const e of document.querySelectorAll(s))e.classList.add("carhint")}}
// Goldener Ring um Städte, in die eine Aufgabe führt (nach paint)
function carRing(now){if(!S.car||cityOn>=0)return;const ts=[...new Set(carIds().map(x=>CARM[x].town).filter(t=>t!=null))];if(!ts.length)return;
 const ctx=cv.getContext("2d"),r=cv.width/V.w,k=calm.matches?0:(now||0)/350;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.strokeStyle="#f0b429";ctx.lineWidth=3*r;ctx.globalAlpha=.6+.3*Math.sin(k);
 for(const t of ts){ctx.beginPath();ctx.arc((T[t][1]-V.x)*V.z*r,(T[t][2]-V.y)*V.z*r,(19+3*Math.sin(k))*r,0,6.283);ctx.stroke()}ctx.restore()}
// Fenster: Start, geschafft, zu spät, neue Aufgaben
function carPop(){const c=S.car,e=c.pop.shift();if(!e)return;const d=$("fin"),add=(e.add||[]).filter(x=>c.act[x]);let h="";
 if(e.start)h+=`<h2>${CARF[0][0]} wartet am Kai</h2><p>„Da bist du ja. Dein Vater hätte gewollt, dass du weitermachst. Ich zeig dir, wie es geht: immer drei Dinge auf einmal, nicht mehr.“</p>`;
 if(e.done){const m=CARM[e.done];h+=`<h2>Geschafft!</h2><p><b>${m.ti}</b><br>${CARF[m.who||0][0]}: „${CARLINE[(parseInt(m.id.slice(1))||0)%CARLINE.length]}“</p><p><small>Lohn: ${carPayText(m)}</small></p>`;
  if(e.kap&&CARLEARN[e.kap])h+=`<h3>Kapitel ${e.kap} geschafft: ${CARKAP[e.kap]}</h3><ul class="help">${CARLEARN[e.kap].map(x=>`<li>${x}</li>`).join("")}</ul>`}
 if(e.late)h+=`<h2>Zu spät</h2><p>„${CARM[e.late].ti}“ liegt jetzt in der Mappe im Rathaus von ${T[HOME][0]}. Kein Nachteil: Dort kannst du sie wieder holen.</p>`;
 if(add.length)h+=`<h3>${e.start?"Deine ersten Aufgaben":add.length>1?"Neue Aufgaben":"Neue Aufgabe"}</h3>${add.map(x=>carCard(x,false)).join("")}`;else if(e.done&&!carIds().length)h+=`<p><small>Mehr Kapitel kommen mit den nächsten Updates.</small></p>`;
 h+=`<div class="row">${add.length===1&&!CARM[add[0]].fix?`<button id="carlater">Später</button>`:""}<button class="go" id="carok">${add.length?"Los geht's":"Weiter"}</button></div>`;
 d.innerHTML=h;sfx(e.done?"up":"page",.6);d.showModal();$("carok").onclick=()=>{d.close();draw(true)};const l=$("carlater");if(l)l.onclick=()=>{d.close();carShelve(add[0]);save();draw(true)};$("carok").focus()}
// Prüfen und Fenster zeigen, wenn gerade nichts anderes offen ist (aus dem Spieltakt)
function carTick(){if(!S.car)return;if(carStep().length){save();draw()}if(S.car.pop.length&&!war&&!enc.length&&!DONE.length&&!$("fin").open&&!$("enc").open&&!$("dlg").open&&!$("ask").open)carPop()}
$("car").onclick=()=>sheet&&mode==="book"&&tab==="karriere"?shut():book("karriere");
// Knöpfe im Blatt (main.js speichert und zeichnet danach)
$("body").addEventListener("click",e=>{const b=e.target.closest("[data-carx],[data-cartake],[data-carshow]");if(!b||b.disabled||!S.car)return;const d=b.dataset;
 if(d.carx&&carShelve(d.carx))sfx("page",.6);
 if(d.cartake){const r=carTake(d.cartake);if(r)toast(r);else sfx("page",.6)}
 if(d.carshow){const m=CARM[d.carshow];shut();if(m.town!=null){if(cityOn>=0&&cityOn!==m.town)leaveTown();if(cityOn<0)centre({x:T[m.town][1],y:T[m.town][2]})}toast(m.hi)}});
