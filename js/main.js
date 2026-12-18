// Befehle, Tastatur, Piratenbegegnungen, Spielschleife, Start
/* Befehle */
const setSpeed=v=>{speed=v;if(v)last=v;draw()};
const learned=()=>{try{localStorage.setItem("bk-tipp","1")}catch{}};
function jump(s){for(let i=0;i<3000&&moving(s);i++){const e=advance(.1).filter(o=>o.p);if(e.length){enc.push(...e);break}}speed=0;day=Math.floor(S.t);mark=null;cur=Math.max(0,S.ships.indexOf(s));if(enc.length)return showEnc();arrived(s)}
const arrived=s=>{save();sfx("bell");if(s.at>=0)open(s.at);else{shut();near(pos(s))}};
$("body").addEventListener("pointerdown",()=>{down=true;tip(-1)});$("dock").addEventListener("pointerdown",()=>down=true);for(const x of["pointerup","pointercancel"])addEventListener(x,()=>setTimeout(()=>down=false));
$("speed").onclick=e=>{const b=e.target.closest("[data-s]");if(b)setSpeed(+b.dataset.s)};
$("purse").onclick=()=>sheet&&mode==="book"?shut():book();
const keys={Digit1:1,Digit2:4,Digit3:15};
addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||$("dlg").open||$("enc").open)return;if(/INPUT/.test(e.target.tagName))return;if(e.code==="Escape"){mark=null;shut();return}if(e.code==="F12"){e.preventDefault();setSpeed(speed===15?1:15);return}if(keys[e.code]&&e.target.tagName!=="SELECT"){setSpeed(keys[e.code]);return}if(e.code==="KeyB"){book();return}if(e.code==="Space"&&!/BUTTON|SELECT/.test(e.target.tagName)){e.preventDefault();setSpeed(speed?0:last)}});
$("tabs").onclick=e=>{const t=e.target.closest("[data-tab]")?.dataset.tab;if(t){tab=t;$("body").scrollTop=0;draw(true);limit()}};
$("close").onclick=shut;
{let y0=null;const g=$("grip");g.onpointerdown=e=>{if(e.target.id==="close"||wide())return;y0=e.clientY;g.setPointerCapture(e.pointerId);$("sheet").style.transition="none"};
 g.onpointermove=e=>{if(y0!==null)$("sheet").style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`};
 const end=e=>{if(y0===null)return;const d=e.clientY-y0;y0=null;$("sheet").style.transition=$("sheet").style.transform="";if(d>70)shut()};g.onpointerup=end;g.onpointercancel=end}
$("fleet").onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;const i=+b.dataset.f,same=i===cur;cur=i;mark=null;part="";if(same||sheet)open(S.ships[i].at);else draw(true);centre(pos(ship()))};
$("acts").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,s=ship();
 if(a==="mark"&&mark)return sailTo({p:mark});if(a==="clear")mark=null;if(a==="open"){part="s"+s.id;return open(s.at)}if(a==="jump"&&moving(s))return jump(s);
 if(a==="stop"&&moving(s)){halt(s);save()}if(a==="back"&&moving(s))return sailTo({t:s.from});draw(true)};
$("body").addEventListener("change",e=>{const el=e.target,d=el.dataset,v=+el.value,D=draft[ship().id],k=S.kon[view];
 if(el.id==="tg")target=v;
 if(D){if(d.rt)D[d.rt].t=v;if(d.rm)D[d.rm].mode=el.value;if(d.rl){const[i,j]=d.rl.split(":");D[i].load[j]=v}D.forEach(x=>{if(!S.kon[x.t])x.mode="sell"})}
 if(k&&d.mm!=null){const m=k.mgr[d.mm];m[0]=v;if(v&&!m[1]){m[1]=Math.round(G[d.mm][1]*(v===1?1.05:.8));m[2]=v===1?0:40}}
 if(k&&d.mp!=null)k.mgr[d.mp][1]=Math.max(0,v||0);if(k&&d.mn!=null)k.mgr[d.mn][2]=Math.max(0,v||0);
 el.blur();save();draw(true)});
$("body").onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const d=b.dataset,s=ship(),D=draft[s.id],t=view;
 if(d.act==="sail")return sailTo({t:+d.to});
 if(d.act==="jumpto"&&!s.route){order(s,{t:+d.to});return jump(s)}
 if(d.act==="town")return open(+d.to);
 if(d.pt!=null){part=d.pt;const sh=byId(d.pt.slice(1));if(sh)cur=S.ships.indexOf(sh)}
 if(d.q)q=+d.q;
 // Handel nur mit Partnern, die jetzt in dieser Stadt liegen
 if(d.g!=null){const x=deal(t);if(x&&x.m!=="x"&&x.x.at===t&&trade(x.x,+d.g,d.d*q)[0])sfx("coin")}
 if(d.sh!=null){const x=deal(t);if(x&&x.m==="x")shift(x.x,x.k,+d.sh,d.d*q)}
 if(d.act==="kontor"&&buildKontor(t))sfx("up");if(d.act==="store")storeUp(t);if(d.act==="mgr")mgrOpen=!mgrOpen;
 if(d.bz!=null)(+d.d>0?buildBiz:sellBiz)(t,+d.bz);
 const own=byId(d.rp??d.cr??d.gn??d.sl);
 if(d.rp&&own)repair(own);if(d.cr&&own)hire(own,+d.n);if(d.gn&&own)arm(own,+d.n);if(d.sl&&own){sellShip(own);cur=0}
 if(d.k){const n=buyShip(t,+d.k);if(n){cur=S.ships.indexOf(n);part="s"+n.id;sfx("up")}}
 if(d.ac){const o=S.offers.find(x=>x.id===+d.ac);if(o){const err=accept(o,s);if(err)toast(err)}}
 if(d.dl){const j=S.jobs.find(x=>x.id===+d.dl),x=d.src==="k"?S.kon[t]:byId(d.src);if(j&&x&&deliver(j,x))sfx("up")}
 if(d.dn)donate(t,+d.dn);if(d.lo)borrow(+d.lo);if(d.rpay)repay(S.gold);
 if(d.sel!=null){cur=+d.sel;mark=null;part="";centre(pos(ship()));return open(ship().at)}
 if(d.ko!=null&&+d.ko>=0)return open(+d.ko,d.tab||"kontor");
 if(D){if(d.rx)D.splice(+d.rx,1);if(d.ra)D[+d.ra].load.push(-1);if(d.act==="add")D.push({t:T.findIndex((_,i)=>!D.some(x=>x.t===i)),load:[],mode:"sell"})}
 if(d.act==="end"){s.route=null;say(`Die ${s.name} hat ihre Route beendet.`)}
 if(d.act==="go"&&D){startRoute(s,D.map(x=>({...x,load:[...new Set(x.load.filter(g=>g>=0))]})));say(`Die ${s.name} fährt jetzt eine feste Route.`);save();shut();setSpeed(speed||last);return}
 if(d.act==="snd"){try{localStorage.setItem("bk-ton",muted()?"1":"0")}catch{}sfx("coin")}
 if(d.act==="new"){$("dlg").showModal();return}
 save();draw(true)};
$("no").onclick=()=>$("dlg").close();$("yes").onclick=()=>{$("dlg").close();fresh();cur=0;tab="markt";speed=0;draft={};part="";target=20;enc=[];lastRank=0;save();shut();centre(pos(ship()))};

/* Piraten: Spieler entscheidet für Schiffe ohne Route */
let encNow=null;
function showEnc(){speed=0;draw(true);while(enc.length&&!(S.ships.includes(enc[0].s)&&S.pir.includes(enc[0].p)))enc.shift();if(!enc.length){encNow=null;$("enc").open&&$("enc").close();return}
 const{s,p}=encNow=enc[0],a=strength(s),b=pstr(p);cur=S.ships.indexOf(s);centre(pos(s));
 $("enc").innerHTML=`<h2>Piraten!</h2><p style="margin-top:6px">${p.name} hält mit gehisster Flagge auf die ${s.name} zu.</p><div class="vs"><div><small>${s.name}</small><b>${Math.round(a)}</b><small>${s.guns} Kanonen, ${s.crew} Mann, Zustand ${Math.round(s.hp)} %</small></div><div><small>${p.name}</small><b>${b}</b><small>${p.guns} Kanonen, ${p.crew} Mann</small></div></div>
 <p>Siegchance etwa ${Math.round(winChance(a,b)*100)} %, Fluchtchance etwa ${Math.round(fleeChance(s)*100)} %. ${load(s)?"Gibst du auf, nehmen sie die Hälfte der Ladung.":"Gibst du auf, verlangen sie Lösegeld."}</p>
 <div class="row"><button class="go" data-en="fight">Kämpfen</button><button data-en="flee">Fliehen</button><button data-en="yield">Aufgeben</button></div>`;
 if(!$("enc").open)$("enc").showModal();$("enc").querySelector("button").focus()}
$("enc").addEventListener("cancel",e=>e.preventDefault());
$("enc").onclick=e=>{const b=e.target.closest("[data-en]");if(!b||!encNow)return;const{s,p}=encNow,k=b.dataset.en;
 if(k==="ok"){enc.shift();encNow=null;$("enc").close();if(enc.length)return showEnc();save();draw(true);if(S.ships.includes(s)&&!moving(s)&&s.at<0)near(pos(s));return}
 if(k==="fight")sfx("boom");const r=k==="fight"?fight(s,p):k==="flee"?flee(s,p):yieldTo(s,p);
 $("enc").innerHTML=`<h2>${/Sieg|entkommt/.test(r)?"Glück gehabt":"Bitter"}</h2><p style="margin-top:8px">${r}</p><div class="row"><button class="go" data-en="ok">Weiter</button></div>`;$("enc").querySelector("button").focus();save()};

let t0=0,painted=0,lastRank=-1;
function frame(now){const dt=Math.min(.1,(now-t0)/1000);t0=now;
 if(speed&&!enc.length){const w=[];for(let n=Math.ceil(dt*speed/.15),i=0;i<n&&!w.length;i++)w.push(...advance(dt*speed/1.5/n));dirty=true;
  if(w.length){speed=0;mark=null;const e=w.filter(o=>o.p);if(e.length){enc.push(...e);showEnc()}else{cur=Math.max(0,S.ships.indexOf(w[0].s));arrived(w[0].s)}}
  if(Math.floor(S.t)!==day){day=Math.floor(S.t);save();draw()}}
 if(S.rank!==lastRank){if(lastRank>=0&&S.rank>lastRank){sfx("up");toast(`Neuer Rang: ${RANKS[S.rank][0]}!`)}lastRank=S.rank}
 if(V.w>1&&(dirty||hold||!calm.matches&&now-painted>45)){dirty=false;painted=now;paint(now)}requestAnimationFrame(frame)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({s:saved}));
const start=d=>{let x=d?.s,o;try{x??=localStorage.getItem("bernsteinkurs")}catch{}try{o=JSON.parse(x)}catch{}
 try{if(o?.v===3){S=o;upgrade(o)}else if(o?.v===1||o?.v===2)upgrade(o);else fresh()}catch(err){console.error(err);fresh()}
 stir();target=S.ships[0].at===20?10:20;save();draw(true);size.observe(cv);document.fonts?.ready.then(()=>dirty=true);
 let t;try{t=localStorage.getItem("bk-tipp")}catch{}if(!t)toast("Stadt antippen zum Handeln, lange drücken zum Hinsegeln");requestAnimationFrame(frame)};
hot?.ready?hot.ready(start):start(hot?.data);
