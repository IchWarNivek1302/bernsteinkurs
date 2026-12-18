// Tippen, lange drücken, Ziehen, Zoomen
/* Steuerung auf der Karte */
const HOLD=480;let hold=null,moved=0,lastTap=[0,0,0],mouse=false;const pts=new Map;
const open=(v,t)=>{mark=null;const was=sheet;sheet=true;tip(-1);
 if(v>=0){mode="town";view=v;tab=t||"markt"}else{mode="ship";view=-1;tab=t||"ladung"}
 draw(true);if(!was||v>=0)$("body").scrollTop=0;if(v>=0)near({x:T[v][1],y:T[v][2]-20});else limit()};
const book=t=>{mode="book";view=-1;tab=t||"lage";mark=null;sheet=true;tip(-1);draw(true);$("body").scrollTop=0;limit()};
const shut=()=>{sheet=false;view=-1;draw(true);limit()};
function sailTo(d){const s=ship();if(s.route){toast(`Die ${s.name} fährt ihre Route. Beende sie zuerst.`);open(-1,"route");return}if(d.t>=0&&d.t===s.at){open(d.t,"markt");return}
 order(s,d);mark=null;learned();toast(`Die ${s.name} segelt ${d.t>=0?"nach "+T[d.t][0]:"hinaus aufs Meer"}: ${trip(wayOf(s),s)}`);shut();save();if(!speed)setSpeed(last)}
const world=(x,y)=>[V.x+x/V.z,V.y+y/V.z];
const seaAt=(x,y)=>{const p=world(x,y),l=S.loot.find(l=>Math.hypot(l.x-p[0],l.y-p[1])<Math.max(26,24/V.z));if(l)return[l.x,l.y];const c=xy(nearFree(p));return Math.hypot(c[0]-p[0],c[1]-p[1])<45?(isFree(p)?p:c):null};
const press=(x,y)=>{const t=townAt(x,y);if(t>=0)return sailTo({t});const p=seaAt(x,y);p?sailTo({p}):toast("Dort ist Land. Wähle eine Stadt oder das Meer.")};
const drop=()=>{if(hold){clearTimeout(hold.id);hold=null;dirty=true}};
cv.onpointerdown=e=>{mouse=e.pointerType==="mouse";if(e.button)return;cv.setPointerCapture(e.pointerId);if(!pts.size)moved=0;else{drop();moved=99}pts.set(e.pointerId,[e.offsetX,e.offsetY]);
 if(pts.size===1){const x=e.offsetX,y=e.offsetY;hold={x,y,t:performance.now(),id:setTimeout(()=>{hold=null;moved=99;try{navigator.vibrate?.(25)}catch{}press(x,y)},HOLD)}}};
cv.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o){if(e.pointerType==="mouse"){const t=townAt(e.offsetX,e.offsetY);cv.style.cursor=t>=0?"pointer":"";if(t!==tipT)tip(t)}return}const n=[e.offsetX,e.offsetY];
 if(pts.size===1){moved+=Math.hypot(n[0]-o[0],n[1]-o[1]);if(moved>9){drop();tip(-1);V.x-=(n[0]-o[0])/V.z;V.y-=(n[1]-o[1])/V.z;limit()}}
 else{tip(-1);const m=[...pts].find(p=>p[0]!==e.pointerId)[1];zoom(Math.hypot(n[0]-m[0],n[1]-m[1])/(Math.hypot(o[0]-m[0],o[1]-m[1])||1),(n[0]+m[0])/2,(n[1]+m[1])/2)}pts.set(e.pointerId,n)};
cv.onpointerleave=()=>{if(mouse)tip(-1)};cv.onpointercancel=e=>{drop();pts.delete(e.pointerId)};
cv.oncontextmenu=e=>{e.preventDefault();if(mouse)press(e.offsetX,e.offsetY)};
cv.onpointerup=e=>{drop();if(!pts.delete(e.pointerId)||moved>9)return;const X=e.offsetX,Y=e.offsetY,[x,y]=world(X,Y),now=performance.now(),dbl=now-lastTap[0]<320&&Math.hypot(X-lastTap[1],Y-lastTap[2])<40;lastTap=[dbl?0:now,X,Y];
 const t=townAt(X,Y),P=spots(),i=P.findIndex((p,k)=>Math.hypot(p.x-x,p.y-18-y)<Math.max(26,22/V.z)&&!(k===cur&&t>=0));
 if(i>=0){cur=i;open(S.ships[i].at);return}
 const pi=S.pir.find(p=>sighted(p)&&Math.hypot(p.x-x,p.y-14-y)<Math.max(30,24/V.z));if(pi&&t<0){toast(`${pi.name}: ${pi.guns} Kanonen, ${pi.crew} Mann, Zustand ${Math.round(pi.hp??70)} %${pi.mend?", läuft zum Ausbessern ins Versteck":""}. Kopfgeld ${f(pi.bounty)} Taler.`);return}
 if(t>=0){const own=S.ships.findIndex(v=>v.at===t);if(own>=0&&ship().at!==t)cur=own;if(dbl)enterTown(t);else open(t,"markt");return}
 if(dbl){mark=null;zoom(1.7,X,Y);draw(true);return}
 if(sheet){shut();return}
 mark=ship().route?null:seaAt(X,Y);draw(true)};
cv.addEventListener("wheel",e=>{e.preventDefault();tip(-1);zoom(Math.exp(-e.deltaY*.0015),e.offsetX,e.offsetY)},{passive:false});
$("zi").onclick=()=>zoom(1.35);$("zo").onclick=()=>zoom(1/1.35);
let placed=false;
const size=new ResizeObserver(()=>{const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!b.width)return;V.w=b.width;V.h=b.height;cv.width=b.width*d;cv.height=b.height*d;if(!placed){placed=true;V.z=b.width<800?.72:Math.max(.5,b.width/1700);limit();centre(pos(ship()))}limit()});
