// Befehle, Tastatur, Spielschleife, Start
/* Befehle */
const setSpeed=v=>{speed=v;if(v)last=v;draw()};
const learned=()=>{try{localStorage.setItem("bk-tipp","1")}catch{}};
function jump(s){for(let i=0;i<3000&&moving(s);i++)advance(.1);speed=0;day=Math.floor(S.t);mark=null;cur=Math.max(0,S.ships.indexOf(s));arrived(s)}
const arrived=s=>{save();if(s.at>=0)open(s.at);else{shut();near(pos(s))}};
$("body").addEventListener("pointerdown",()=>{down=true;tip(-1)});$("dock").addEventListener("pointerdown",()=>down=true);for(const x of["pointerup","pointercancel"])addEventListener(x,()=>setTimeout(()=>down=false));
$("speed").onclick=e=>{const b=e.target.closest("[data-s]");if(b)setSpeed(+b.dataset.s)};
const keys={Digit1:1,Digit2:4,Digit3:15};
addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||$("dlg").open)return;if(e.code==="Escape"){mark=null;shut();return}if(e.code==="F12"){e.preventDefault();setSpeed(speed===15?1:15);return}if(keys[e.code]&&e.target.tagName!=="SELECT"){setSpeed(keys[e.code]);return}if(e.code==="Space"&&!/BUTTON|SELECT/.test(e.target.tagName)){e.preventDefault();setSpeed(speed?0:last)}});
$("tabs").onclick=e=>{const t=e.target.dataset.tab;if(t!=null){tab=+t;view=-1;$("body").scrollTop=0;draw(true);limit()}};
$("close").onclick=shut;
{let y0=null;const g=$("grip");g.onpointerdown=e=>{if(e.target.id==="close"||wide())return;y0=e.clientY;g.setPointerCapture(e.pointerId);$("sheet").style.transition="none"};
 g.onpointermove=e=>{if(y0!==null)$("sheet").style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`};
 const end=e=>{if(y0===null)return;const d=e.clientY-y0;y0=null;$("sheet").style.transition=$("sheet").style.transform="";if(d>70)shut()};g.onpointerup=end;g.onpointercancel=end}
$("fleet").onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;const i=+b.dataset.f,same=i===cur;cur=i;mark=null;if(same||sheet)open(S.ships[i].at);else draw(true);centre(pos(ship()))};
$("acts").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,s=ship();
 if(a==="mark"&&mark)return sailTo({p:mark});if(a==="clear")mark=null;if(a==="open")return open(s.at);if(a==="jump"&&moving(s))return jump(s);
 if(a==="stop"&&moving(s)){halt(s);save()}if(a==="back"&&moving(s))return sailTo({t:s.from});draw(true)};
$("body").addEventListener("change",e=>{const d=e.target.dataset,v=+e.target.value,D=draft[ship().id];if(e.target.id==="tg")target=v;if(d.rt)D[d.rt].t=v;if(d.rg)D[d.rg].g=v;e.target.blur();draw(true)});
$("body").onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset,s=ship(),D=draft[s.id],go=view>=0&&view!==s.at?view:target;
 if(d.act==="sail")return sailTo({t:go});
 if(d.act==="jumpto"&&!s.route){order(s,{t:go});return jump(s)}
 if(d.q)q=+d.q;if(d.g)trade(s,+d.g,d.d*q);if(d.rx)D.splice(+d.rx,1);
 if(d.k){const k=KINDS[d.k];if(s.at>=0&&S.gold>=k[3]&&S.ships.length<MAXF){S.gold-=k[3];const n=newShip(+d.k,s.at);S.ships.push(n);say(`Die ${n.name} ist getauft und liegt in ${T[s.at][0]}.`);cur=S.ships.length-1;tab=0}}
 if(d.act==="end"){s.route=null;say(`Die ${s.name} hat ihre Route beendet.`)}
 if(d.act==="add")D.push({t:T.findIndex((_,i)=>!D.some(x=>x.t===i)),g:-1});
 if(d.act==="go"){startRoute(s,D);say(`Die ${s.name} fährt jetzt eine feste Route.`);save();shut();setSpeed(speed||last);return}
 if(d.act==="sell"&&S.ships.length>1&&!load(s)&&s.at>=0){S.gold+=s.val;S.ships.splice(cur,1);cur=0;tab=2;say(`Die ${s.name} ist verkauft.`)}
 if(d.act==="new"){$("dlg").showModal();return}
 save();draw(true)};
$("no").onclick=()=>$("dlg").close();$("yes").onclick=()=>{$("dlg").close();fresh();cur=0;tab=0;speed=0;draft={};target=20;save();shut();centre(pos(ship()))};
let t0=0,painted=0;
function frame(now){const dt=Math.min(.1,(now-t0)/1000);t0=now;
 if(speed){const w=[];for(let n=Math.ceil(dt*speed/.15),i=0;i<n&&!w.length;i++)w.push(...advance(dt*speed/1.5/n));dirty=true;
  if(w.length){speed=0;mark=null;cur=S.ships.indexOf(w[0]);arrived(w[0])}if(Math.floor(S.t)!==day){day=Math.floor(S.t);save();draw()}}
 if(V.w>1&&(dirty||hold||!calm.matches&&now-painted>45)){dirty=false;painted=now;paint(now)}requestAnimationFrame(frame)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({s:saved}));
const start=d=>{let x=d?.s,o;try{x??=localStorage.getItem("bernsteinkurs")}catch{}try{o=JSON.parse(x)}catch{}if(o?.v===2)S=o;else if(o?.v===1)convert(o);else fresh();S.loot??=[];stir();target=S.ships[0].at===20?10:20;save();draw(true);size.observe(cv);document.fonts?.ready.then(()=>dirty=true);
 let t;try{t=localStorage.getItem("bk-tipp")}catch{}if(!t)toast("Stadt antippen zum Handeln, lange drücken zum Hinsegeln");requestAnimationFrame(frame)};
hot?.ready?hot.ready(start):start(hot?.data);
