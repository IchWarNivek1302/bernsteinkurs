// Textbausteine, Meldungen, Infokarte
/* Texte */
const pr=(a,b)=>`aria-pressed="${a===b}"`,tage=n=>`${n} ${n===1?"Tag":"Tage"}`;
const blow=(w,s,d=0)=>{const k=(w.len-d)/(SPEED*s.spd)/(sailT(w,s.spd,d)||1);return k>1.1?"Rückenwind":k<.9?"Gegenwind":"Seitenwind"};
const trip=(w,s,d=0)=>`${tage(etaW(w,eff(s),d))}, ${blow(w,s,d)}`;
const flag=t=>{const u=urgent(t);return u?`<span class="urg ${u.d>0?"want":""}">${ico(u.g)}${u.d>0?"Dringend gesucht: ":"Überschuss: "}${G[u.g][0]}</span>`:""};
const rows=(a,p)=>a.map(g=>`<div class="pl"><span>${ico(g)}${G[g][0]}</span><b>${p[g]}</b></div>`).join("");
const bar=(v,max=100,cls="")=>`<span class="bar ${cls}" role="img" aria-label="${Math.round(v/max*100)} Prozent"><i style="width:${clamp(v/max*100,0,100)}%"></i></span>`;
const repWord=r=>r<5?"unbekannt":r<15?"bekannt":r<30?"geachtet":r<50?"angesehen":r<70?"geschätzt":r<85?"verehrt":"gefeiert";
const kindOf=s=>KINDS[s.k][0];
let toastT;const toast=x=>{$("toast").textContent=x;$("toast").classList.remove("off");clearTimeout(toastT);toastT=setTimeout(()=>$("toast").classList.add("off"),5000)};

/* Ton: kurze Klänge aus dem Browser, keine Dateien */
let ac=null;const muted=()=>{try{return localStorage.getItem("bk-ton")==="0"}catch{return false}};
function sfx(k){if(muted())return;try{ac??=new AudioContext();if(ac.state==="suspended")ac.resume();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);
 const[type,f0,f1,dur,vol]={coin:["triangle",1320,1760,.12,.08],bell:["sine",660,660,.9,.12],boom:["sawtooth",90,40,.6,.2],up:["triangle",523,1046,.5,.1]}[k];
 o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.start(t);o.stop(t+dur)}catch{}}

/* Infokarte nur für die Maus, am Handy öffnet Antippen das Blatt */
let tipT=-1;
const townAt=(x,y)=>{let b=-1,d=1e9;T.forEach(([,tx,ty],i)=>{const a=(tx-V.x)*V.z-x,c=(ty-V.y)*V.z-y,up=72*V.z+(urgent(i)?40:0);if(Math.abs(a)<Math.max(34,44*V.z)&&c<up&&c>-26){const n=Math.hypot(a,c-18);if(n<d){d=n;b=i}}});return b};
function tip(t){tipT=t;const el=$("tip");if(t<0){el.hidden=true;return}const k=S.known[t];
 el.innerHTML=`<h2>${T[t][0]}</h2><small>${f(S.pop[t])} Einwohner, du bist hier ${repWord(S.rep[t])}${S.kon[t]?", eigenes Kontor":""}</small>${flag(t)}<p class="ph">Stellt her, Einkauf für</p>${rows(T[t][3],k.b)}<p class="ph">Braucht, zahlt</p>${rows(T[t][4],k.p)}<small style="margin-top:6px">Preise vom ${date(k.d)}. Rechtsklick: hinsegeln</small>`;el.hidden=false;
 const x=(T[t][1]-V.x)*V.z,y=(T[t][2]-V.y)*V.z,w=el.offsetWidth,h=el.offsetHeight,g=Math.max(46,50*V.z),R=V.w-pad()[0];el.style.left=Math.max(8,Math.min(R-w-8,x+g+w<R?x+g:x-g-w))+"px";el.style.top=Math.max(62,Math.min(V.h-h-8,y-h/2))+"px"}
