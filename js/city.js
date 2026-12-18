// Begehbare Stadtansicht: jede Stadt anders, Gebäude antippen öffnet Markt, Kontor, Werft, Rathaus
/* Stadt */
const seeded=n=>()=>(n=n*16807%2147483647)/2147483647;
const ROOF=["#b5482f","#8e2415","#5d6b78","#7a4a2a","#9a3b5a"],WALL=["#f4ead2","#e9d3a8","#e0894f","#d8c7b0","#c9d6d2","#f1cf7a"];
// Wappen: Schild in Stadtfarben mit der wichtigsten Ware
const crest=t=>{const r=seeded(t*131+7),a=ROOF[Math.floor(r()*ROOF.length)],b=["#f0b429","#f4ead2","#1d6b74"][Math.floor(r()*3)];
 return`<svg class="crest" viewBox="0 0 28 32" aria-hidden="true"><path d="M2 2H26V16Q26 27 14 31Q2 27 2 16Z" fill="${a}" stroke="#2a1b12" stroke-width="1.500"/><path d="M2 2H14V31Q2 27 2 16Z" fill="${b}" opacity=".55"/><g transform="translate(6 8) scale(.67)">${ICON[T[t][3][0]]}</g></svg>`};
// Haus mit Satteldach; snow: Schnee auf dem Dach
function hut(x,b,w,h,wall,roof,o={}){const r=h*.55+w*.15,snow=season()===3;let s=`<path d="M${x} ${b}V${b-h}H${x+w}V${b}Z" fill="${wall}"/><path d="M${x+w*.55} ${b}V${b-h}H${x+w}V${b}Z" fill="#0001"/>`;
 if(o.gable){const st=5;s+=`<path d="M${x} ${b-h}V${b-h-st}H${x+w*.15}V${b-h-st*2}H${x+w*.3}V${b-h-st*3}H${x+w*.7}V${b-h-st*2}H${x+w*.85}V${b-h-st}H${x+w}V${b-h}Z" fill="${wall}"/>`}
 else s+=`<path d="M${x-3} ${b-h}L${x+w/2} ${b-h-r}L${x+w+3} ${b-h}Z" fill="${roof}"/>${snow?`<path d="M${x-3} ${b-h}L${x+w/2} ${b-h-r}L${x+w+3} ${b-h}" stroke="#fff" stroke-width="2.500" fill="none"/>`:""}`;
 s+=`<path d="M${x+w/2-3} ${b}v-9h6v9z" fill="#3b2418"/>`;if(h>18)s+=`<rect x="${x+4}" y="${b-h+5}" width="5" height="5" fill="#ffe08a"/><rect x="${x+w-9}" y="${b-h+5}" width="5" height="5" fill="#ffe08a"/>`;
 if(o.own)s+=`<path d="M${x+w/2} ${b-h-r}v-12" stroke="#3b2418" stroke-width="1.500"/><path d="M${x+w/2} ${b-h-r-12}h10l-3 3 3 3h-10z" fill="#f0b429"/>`;
 if(o.smoke)s+=`<rect x="${x+w*.7}" y="${b-h-r*.8}" width="4" height="${r*.6}" fill="#5c3b22"/><circle class="smoke" cx="${x+w*.7+2}" cy="${b-h-r*.8-4}" r="3" fill="#ddd"/><circle class="smoke s2" cx="${x+w*.7+2}" cy="${b-h-r*.8-4}" r="3" fill="#ddd"/>`;
 return s}
const pin=(x,y,txt)=>`<g class="pin"><rect x="${x-txt.length*2.9-5}" y="${y}" width="${txt.length*5.8+10}" height="13" rx="4" fill="#10272dd9"/><text x="${x}" y="${y+9.5}" text-anchor="middle">${txt}</text></g>`;
const area=(go,label,x,y,w,h,inner)=>`<g class="hit" data-go="${go}" role="button" tabindex="0" aria-label="${label}">${inner}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`;
function cityView(t){const r=seeded(t*977+31),sea=season(),winter=sea===3,mirror=r()<.5,P=(arr)=>arr[Math.floor(r()*arr.length)];
 const sky=winter?["#9fb3bd","#d8e2e6"]:sea===2?["#e9b27a","#f6dfb8"]:["#7cc3d6","#d7eef2"],hill=winter?"#e8eef0":sea===2?"#b8893f":"#8fa24a",tree=winter?"#6d8a7a":sea===2?"#c46a24":"#3f6b36";
 let s=`<svg class="city" viewBox="0 0 360 240" role="group" aria-label="Stadtansicht von ${T[t][0]}"><defs><linearGradient id="sky${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
 <rect width="360" height="240" fill="url(#sky${t})"/><path d="M0 92Q${60+r()*60} ${50+r()*20} 160 84T360 ${70+r()*20}V140H0Z" fill="${hill}"/><path d="M0 112Q90 ${92+r()*10} 200 108T360 104V150H0Z" fill="${hill}" opacity=".7"/>`;
 for(let i=0;i<7;i++){const x=r()*360,y=96+r()*14;s+=`<path d="M${x} ${y}l7 -20l7 20z" fill="${tree}"/>`}
 // Stadtmauer, wenn gestiftet
 if(has(t,4)){s+=`<path d="M0 128H360V138H0Z" fill="#9a8f80"/>`;for(let x=0;x<360;x+=14)s+=`<rect x="${x}" y="122" width="8" height="7" fill="#9a8f80"/>`}
 // Hinten: Bürgerhäuser, je mehr Einwohner, desto dichter
 const n=clamp(Math.round(S.pop[t]/650),5,18);for(let i=0;i<n;i++){const x=(i+.2)*(360/n)+r()*6-3;s+=hut(x,134,14+r()*6,12+r()*10,P(WALL),P(ROOF),{gable:r()<.25})}
 // Kirche
 const cx=mirror?300:30;s+=`<path d="M${cx} 134V96H${cx+18}V134Z" fill="#e9e3d3"/><path d="M${cx-2} 96L${cx+9} ${r()<.5?60:70}L${cx+20} 96Z" fill="#54717a"/><path d="M${cx+18} 134V108H${cx+42}V134Z" fill="#e9e3d3"/><path d="M${cx+16} 108L${cx+30} 98L${cx+44} 108Z" fill="#8e2415"/>`;
 // Wehrturm
 const w=S.tow[t];if(w.lv){const tx=mirror?80:262,h=26+w.lv*10;s+=`<path d="M${tx} 136V${136-h}H${tx+16}V136Z" fill="#8f8577"/>`;for(let i=0;i<3;i++)s+=`<rect x="${tx-2+i*7}" y="${130-h}" width="5" height="6" fill="#8f8577"/>`;s+=`<rect x="${tx+6}" y="${126-h+10}" width="4" height="7" fill="#2a2622"/>`}
 if(w.b)s+=pin(mirror?88:270,140-26-((w.bl||1)*10),`Bau bis ${date(w.b)}`);
 // Mitte: Rathaus, Markt, Kontor, Schenke
 const rh=area("rathaus","Rathaus",130,86,100,80,`<path d="M134 166V112H226V166Z" fill="#e7d9b6"/><path d="M130 112L180 86L230 112Z" fill="#8e2415"/><path d="M172 112V70H188V112Z" fill="#e7d9b6"/><path d="M170 70L180 56L190 70Z" fill="#54717a"/><circle cx="180" cy="80" r="4" fill="#fff" stroke="#3b2418"/>${[146,162,198,214].map(x=>`<rect x="${x}" y="122" width="7" height="12" rx="3" fill="#5d6b78"/>`).join("")}<path d="M174 166v-18h12v18z" fill="#3b2418"/>${S.offers.some(o=>o.t===t)?`<rect x="190" y="144" width="12" height="14" fill="#fff8e6" stroke="#8a5a33"/><path d="M192 148h8M192 151h8M192 154h5" stroke="#8a5a33"/>`:""}`)+pin(180,170,"Rathaus");
 const mk=mirror?250:14;
 const market=area("markt","Markt",mk,130,100,40,[0,1,2].map(i=>{const x=mk+i*32;return`<path d="M${x} 166V150H${x+26}V166" stroke="#5c3b22" stroke-width="2" fill="none"/><path d="M${x-2} 150L${x+13} 140L${x+28} 150Z" fill="${["#b92f1d","#1d6b74","#f0b429"][i]}"/><path d="M${x} 150h26" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/><rect x="${x+3}" y="158" width="20" height="5" fill="#a8703d"/>`}).join("")+(urgent(t)?`<g class="cry"><rect x="${mk+20}" y="116" width="62" height="16" rx="6" fill="#fff"/><text x="${mk+51}" y="127" text-anchor="middle" class="cryt">${G[urgent(t).g][0]}!</text></g>`:""))+pin(mk+48,170,"Markt");
 const kx=mirror?112:266,own=S.kon[t];
 const kontor=area("kontor","Kontor",kx-34,112,48,56,hut(kx-30,166,40,30,own?"#f1cf7a":"#d8c7b0",own?"#8a5a1d":"#6b6b6b",{gable:true,own}))+pin(kx-10,170,own?"Dein Kontor":"Kontor");
 const sx=mirror?40:292,tav=area("stadt","Schenke",sx,120,40,48,hut(sx,166,34,22,"#a8703d","#5c3b22",{smoke:true})+`<path d="M${sx+34} 148h8v8h-8z" fill="#f0b429"/>`)+pin(sx+17,170,"Schenke");
 s+=rh+market+kontor+tav;
 // Brunnen auf dem Platz
 if(has(t,0))s+=`<ellipse cx="180" cy="180" rx="12" ry="4" fill="#7d7466"/><path d="M180 180v-10" stroke="#7d7466" stroke-width="3"/><circle class="drop" cx="180" cy="170" r="2" fill="#a8dfdc"/>`;
 // Vorne: deine Häuser und freie Bauplätze, rechts die Werft
 const items=[];HOUSE.forEach((_,i)=>{for(let k=0;k<S.homes[t][i];k++)items.push(i)});if(has(t,3))items.push("spital");const free=Math.max(0,plots(t)-usedPlots(t));
 const show=items.slice(0,8),slots=Math.min(8,show.length+Math.min(free,3)),iw=Math.min(36,250/Math.max(1,slots));
 show.forEach((it,i)=>{const x=6+i*iw;s+=area("stadt","Dein Haus",x,180,iw,40,it==="spital"?hut(x,214,iw-4,22,"#f4ead2","#b92f1d")+`<path d="M${x+iw/2-5} 200h8M${x+iw/2-1} 196v8" stroke="#b92f1d" stroke-width="2.500"/>`:hut(x,214,iw-4,[14,20,26][it],[ "#d8c7b0","#f4ead2","#f1cf7a"][it],["#7a4a2a","#b5482f","#8e2415"][it],{gable:it===2,own:true}))});
 for(let i=show.length;i<slots;i++){const x=6+i*iw;s+=area("bau","Freier Bauplatz",x,188,iw,30,`<rect x="${x+2}" y="196" width="${iw-6}" height="18" rx="3" fill="none" stroke="#fff" stroke-dasharray="3 3"/><text x="${x+iw/2-2}" y="209" text-anchor="middle" class="plus">+</text>`)}
 if(items.length>8)s+=pin(130,216,`+${items.length-8} Häuser`);
 s+=area("werft","Werft",270,176,90,46,`<path d="M276 214L300 186H350L356 214Z" fill="#8a5a33"/><path d="M290 200Q320 218 350 200" stroke="#5c3b22" stroke-width="3" fill="none"/>${[300,312,324,336].map(x=>`<path d="M${x} 198v12" stroke="#5c3b22" stroke-width="2"/>`).join("")}${has(t,1)?`<path d="M346 214V170H330" stroke="#3b2418" stroke-width="3" fill="none"/><path d="M332 170v14" stroke="#3b2418"/><rect x="328" y="184" width="8" height="6" fill="#a8703d"/>`:""}`)+pin(316,218,"Werft");
 // Leuchtturm
 if(has(t,2)){const lx=mirror?346:4;s+=`<path d="M${lx} 222l3 -60h6l3 60z" fill="#f4ead2"/><path d="M${lx+1} 204h12M${lx+2} 186h10" stroke="#b92f1d" stroke-width="5"/><circle class="beam" cx="${lx+6}" cy="158" r="5" fill="#ffe08a"/>`}
 // Kai und Wasser mit deinen Schiffen
 s+=`<path d="M0 222H360V228H0Z" fill="#8f8577"/><rect y="228" width="360" height="12" fill="${winter&&T[t][2]<ICE_Y?"#cfe6ea":"#1d6b74"}"/>`;
 docked(t).slice(0,5).forEach((v,i)=>{s+=`<g transform="translate(${40+i*60} 236) scale(.32)">${hull(v.jolly?"#26262a":"#fff",KINDS[v.k][4])}</g>`});
 // Leute auf dem Platz
 for(let i=0;i<5;i++){const x=110+r()*140,c=P(["#b92f1d","#1d6b74","#6b3a7a","#5c3b22","#f0b429"]);s+=`<g class="walk w${i%3}"><circle cx="${x}" cy="${172+i%2*4}" r="2.200" fill="#e2b985"/><path d="M${x-2.5} ${175+i%2*4}h5v7h-5z" fill="${c}"/></g>`}
 if(banned(t))s+=`<rect width="360" height="240" fill="#2a0a0a66"/>`+pin(180,20,"Du bist hier geächtet!");
 return s+"</svg>"}
