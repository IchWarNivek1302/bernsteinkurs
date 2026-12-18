// Textbausteine, Meldungen, Infokarte
/* Texte */
const pr=(a,b)=>`aria-pressed="${a===b}"`,tage=n=>`${n} ${n===1?"Tag":"Tage"}`;
const blow=(w,s,d=0)=>{const k=(w.len-d)/(SPEED*s.spd)/(sailT(w,s.spd,d)||1);return k>1.1?"Rückenwind":k<.9?"Gegenwind":"Seitenwind"};
const trip=(w,s,d=0)=>`${tage(etaW(w,s.spd,d))}, ${blow(w,s,d)}`;
const flag=t=>{const u=urgent(t);return u?`<span class="urg ${u.d>0?"want":""}">${ico(u.g)}${u.d>0?"Dringend gesucht: ":"Überschuss: "}${G[u.g][0]}</span>`:""};
const rows=(a,p)=>a.map(g=>`<div class="pl"><span>${ico(g)}${G[g][0]}</span><b>${p[g]}</b></div>`).join("");
let toastT;const toast=x=>{$("toast").textContent=x;$("toast").classList.remove("off");clearTimeout(toastT);toastT=setTimeout(()=>$("toast").classList.add("off"),5000)};

/* Infokarte nur für die Maus, am Handy öffnet Antippen das Blatt */
let tipT=-1;
const townAt=(x,y)=>{let b=-1,d=1e9;T.forEach(([,tx,ty],i)=>{const a=(tx-V.x)*V.z-x,c=(ty-V.y)*V.z-y,up=72*V.z+(urgent(i)?40:0);if(Math.abs(a)<Math.max(34,44*V.z)&&c<up&&c>-26){const n=Math.hypot(a,c-18);if(n<d){d=n;b=i}}});return b};
function tip(t){tipT=t;const el=$("tip");if(t<0){el.hidden=true;return}const k=S.known[t];
 el.innerHTML=`<h2>${T[t][0]}</h2>${flag(t)}<p class="ph">Stellt her, Einkauf für</p>${rows(T[t][3],k.b)}<p class="ph">Hat meist Mangel, zahlt</p>${rows(T[t][4],k.p)}<small style="margin-top:6px">Preise vom ${date(k.d)}. Rechtsklick: hinsegeln</small>`;el.hidden=false;
 const x=(T[t][1]-V.x)*V.z,y=(T[t][2]-V.y)*V.z,w=el.offsetWidth,h=el.offsetHeight,g=Math.max(46,50*V.z),R=V.w-pad()[0];el.style.left=Math.max(8,Math.min(R-w-8,x+g+w<R?x+g:x-g-w))+"px";el.style.top=Math.max(62,Math.min(V.h-h-8,y-h/2))+"px"}
