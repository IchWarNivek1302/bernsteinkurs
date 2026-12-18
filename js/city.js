// Begehbare Stadt: füllt die ganze Seite, ziehen zum Umschauen, Gebäude antippen, deine Figur läuft hin.
// Jede Stadt hat einen eigenen, festen Plan. Deine Bauwerke stehen auf echten Bauplätzen, Baustellen wachsen Tag für Tag.
/* Stadt */
const seeded=n=>()=>(n=n*16807%2147483647)/2147483647;
const ROOF=["#b5482f","#8e2415","#5d6b78","#7a4a2a","#9a3b5a"],WALL=["#f4ead2","#e9d3a8","#e0894f","#d8c7b0","#c9d6d2","#f1cf7a"];
// Wappen: Schild in Stadtfarben mit der wichtigsten Ware
const crest=t=>{const r=seeded(t*131+7),a=ROOF[Math.floor(r()*ROOF.length)],b=["#f0b429","#f4ead2","#1d6b74"][Math.floor(r()*3)];
 return`<svg class="crest" viewBox="0 0 28 32" aria-hidden="true"><path d="M2 2H26V16Q26 27 14 31Q2 27 2 16Z" fill="${a}" stroke="#2a1b12" stroke-width="1.500"/><path d="M2 2H14V31Q2 27 2 16Z" fill="${b}" opacity=".55"/><g transform="translate(6 8) scale(.67)">${ICON[T[t][3][0]]}</g></svg>`};

const CH=900,CELL=110,SY=[302,492,682],QUAY=724;
// Stadtplan: Zeilen A (Oberstadt), B (an der Marktstraße), C (zwischen Markt- und Hafenstraße). Gassen verbinden die Straßen.
const CP=new Map;
function cityPlan(t){if(CP.has(t))return CP.get(t);const r=seeded(t*977+31),W=Math.round((2300+T[t][5]/10)/100)*100,n=Math.floor((W-120)/CELL),X=i=>60+i*CELL;
 const alley=i=>i%6===5,A=Array(n).fill(null),B=Array(n).fill(null),C=Array(n).fill(null);
 const put=(row,want,len,k)=>{for(let d=0;d<n;d++)for(const s of[want+d,want-d]){if(s<0||s+len>n)continue;let ok=true;for(let i=s;i<s+len;i++)if(row[i]||alley(i))ok=false;if(ok){for(let i=s;i<s+len;i++)row[i]=i===s?k:"-";return s}}return -1};
 const mid=Math.floor(n/2)+Math.floor(r()*5)-2,rh=put(B,mid-1,3,"rathaus");put(C,rh,3,"markt");
 const side=r()<.5?-1:1;put(B,rh+side*(5+Math.floor(r()*3)),2,"kirche");put(B,rh-side*(4+Math.floor(r()*4)),1,"zunft");
 put(C,rh+3,1,"kontor");put(C,rh-2,1,"schenke");put(C,rh+side*(7+Math.floor(r()*4)),1,"bad");put(C,rh-side*(6+Math.floor(r()*5)),1,"lager");
 T[t][3].forEach(g=>put(C,Math.floor(r()*n),1,"w"+g));put(A,Math.floor(n*(.2+r()*.6)),1,"schule");
 const free=(row,name)=>row.map((v,i)=>v||alley(i)?null:{row:name,i}).filter(Boolean).sort((a,b)=>Math.abs(a.i-mid)-Math.abs(b.i-mid));
 const all=[...free(B,"B"),...free(C,"C"),...free(A,"A")],lots=all.slice(0,30),ph=all.slice(30).sort((a,b)=>"CBA".indexOf(a.row)-"CBA".indexOf(b.row))[0]||all.pop();
 if(ph){({A,B,C})[ph.row][ph.i]="pfand";if(lots.includes(ph))lots.splice(lots.indexOf(ph),1)}
 const p={W,n,X,alley,rows:{A,B,C},lots,mid,yard:r()<.5?"l":"r",seed:t*577+13};CP.set(t,p);return p}
const rowBase={A:282,B:472,C:662},rowStreet={A:0,B:1,C:2};

/* Zeichenbausteine, alles in Weltkoordinaten der Stadt */
const snowy=()=>season()===3;
// Leichtes 3D von schräg oben: Vorderwand, Seitenwand nach hinten rechts, Dachflächen und Schatten am Boden
const DX=.22,DY=.16;
function bld(x,b,w,h,o={}){const wall=o.wall||"#f4ead2",roof=o.roof||"#b5482f",rh=o.rh??Math.min(70,h*.55+w*.12),r=o.r||Math.random,dx=clamp(w*DX,12,26),dy=dx*DY/DX;
 let s=`<path d="M${x+w} ${b}l${dx*2.2} ${-dy*.6}l${-dx*.2} ${-dy*1.6}l${-dx*2} 0z" fill="#0000001f"/><path d="M${x+w} ${b}l${dx} ${-dy}V${b-h-dy}l${-dx} ${dy}z" fill="${wall}"/><path d="M${x+w} ${b}l${dx} ${-dy}V${b-h-dy}l${-dx} ${dy}z" fill="#00000033"/><rect x="${x}" y="${b-h}" width="${w}" height="${h}" fill="${wall}"/>`;
 if(o.timber){s+=`<path d="M${x} ${b-h*.5}H${x+w}M${x+w*.33} ${b-h}V${b}M${x+w*.66} ${b-h}V${b}M${x} ${b-h}L${x+w*.33} ${b-h*.5}M${x+w} ${b-h}L${x+w*.66} ${b-h*.5}" stroke="#5c3b22" stroke-width="4" fill="none"/>`}
 if(o.gable){const st=Math.min(16,h*.12),k=5;s+=`<path d="M${x+w/2} ${b-h-st*k}l${dx} ${-dy}L${x+w+dx} ${b-h-dy}L${x+w} ${b-h}z" fill="${roof}"/><path d="M${x+w/2} ${b-h-st*k}l${dx} ${-dy}L${x+w+dx} ${b-h-dy}L${x+w} ${b-h}z" fill="#00000026"/>`;for(let i=0;i<k;i++){const ix=w*i/(2*k);s+=`<rect x="${x+ix}" y="${b-h-st*(i+1)}" width="${w-2*ix}" height="${st+1}" fill="${wall}"/>`}if(snowy())s+=`<path d="M${x} ${b-h}h${w}" stroke="#fff" stroke-width="4"/>`}
 else{s+=`<path d="M${x+w/2} ${b-h-rh}l${dx} ${-dy}L${x+w+8+dx} ${b-h-dy}L${x+w+8} ${b-h}Z" fill="${roof}"/><path d="M${x+w/2} ${b-h-rh}l${dx} ${-dy}L${x+w+8+dx} ${b-h-dy}L${x+w+8} ${b-h}Z" fill="#0000002e"/><path d="M${x-8} ${b-h}L${x+w/2} ${b-h-rh}L${x+w+8} ${b-h}Z" fill="${roof}"/><path d="M${x-8} ${b-h}L${x+w/2} ${b-h-rh}" stroke="#ffffff40" stroke-width="3"/>`;if(snowy())s+=`<path d="M${x-8} ${b-h}L${x+w/2} ${b-h-rh}L${x+w+8} ${b-h}" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/>`}
 if(o.chim){const cx=x+w*.72;s+=`<rect x="${cx}" y="${b-h-rh*.75}" width="10" height="${rh*.5}" fill="#6b4a33"/>`;if(o.smoke)s+=`<circle class="smoke" cx="${cx+5}" cy="${b-h-rh*.75-6}" r="7" fill="#e6e6e6"/><circle class="smoke s2" cx="${cx+5}" cy="${b-h-rh*.75-6}" r="7" fill="#e6e6e6"/>`}
 const rows=Math.max(1,Math.floor((h-36)/30)),cols=Math.max(1,Math.floor((w-10)/30));
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const wx=x+(w-cols*30)/2+i*30+8,wy=b-h+12+j*30;if(j===rows-1&&Math.abs(wx+7-(x+w/2))<16&&h<90)continue;s+=`<rect x="${wx}" y="${wy}" width="14" height="17" rx="2" fill="${r()<.22?"#ffe08a":"#3e5563"}"/><path d="M${wx} ${wy+8.5}h14M${wx+7} ${wy}v17" stroke="${wall}" stroke-width="2"/>`}
 const dw=Math.max(14,w*.16);s+=`<path d="M${x+w/2-dw/2} ${b}v-22a${dw/2} ${dw/2} 0 0 1 ${dw} 0v22z" fill="${o.door||"#4a2c1a"}"/>`;
 if(o.own)s+=`<path d="M${x+w/2} ${b-h-(o.gable?60:rh)}v-26" stroke="#3b2418" stroke-width="3"/><path d="M${x+w/2} ${b-h-(o.gable?60:rh)-26}h22l-6 7 6 7h-22z" fill="#f0b429"/>`;
 return s}
let pinLayer=null;
const pin=(x,y,txt,cls="")=>{const w=txt.length*7.4+18,m=`<g class="pin ${cls}" transform="translate(${x} ${y})"><rect x="${-w/2}" y="-13" width="${w}" height="24" rx="8"/><text y="4" text-anchor="middle">${txt}</text></g>`;if(pinLayer===null)return m;pinLayer+=m;return""};
const sign=(x,y,g)=>`<g transform="translate(${x} ${y})"><path d="M-22 -26h44" stroke="#3b2418" stroke-width="3"/><circle cy="-4" r="17" fill="#f4ead2" stroke="#3b2418" stroke-width="3"/><g transform="translate(-12 -16)">${ICON[g]}</g></g>`;
const hitBox=(go,label,x,y,w,h,door,street,inner,extra="")=>`<g class="hit" data-go="${go}" data-x="${door}" data-r="${street}" ${extra} role="button" tabindex="0" aria-label="${label}">${inner}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`;
// Position außen, Animation innen: sonst überschreibt die CSS-Animation die Position und die Figur schwebt davon
const person=(x,y,c,cls="")=>`<g transform="translate(${x} ${y})"><g class="${cls}"><circle cy="-30" r="6" fill="#e2b985"/><path d="M-7 -23h14l2 18h-18z" fill="${c}"/><path d="M-5 -5v8M5 -5v8" stroke="#3b2418" stroke-width="3"/></g></g>`;

// Werkstätten der Stadt und deine Betriebe: ein Haus mit Schild und passendem Beiwerk
function shop(g,x,b,w,r,own){const feat={1:`<g>${[0,1,2].map(i=>`<rect x="${x+w-40+i*4}" y="${b-12-i*10}" width="40" height="10" rx="5" fill="#a8703d" stroke="#5c3b22"/>`).join("")}</g>`,
  10:`<path d="M${x+w-34} ${b}v-60h24v60z" fill="#9a5038"/><circle class="smoke" cx="${x+w-22}" cy="${b-66}" r="9" fill="#d9c9c0"/><circle class="smoke s2" cx="${x+w-22}" cy="${b-66}" r="9" fill="#d9c9c0"/>`,
  5:`<path d="M${x+w-36} ${b}v-46l12-10 12 10v46z" fill="#5d564b"/><circle cx="${x+w-24}" cy="${b-18}" r="8" fill="#ff8a3d" class="beam"/>`,
  4:`${[0,1].map(i=>`<ellipse cx="${x+w-30+i*18}" cy="${b-10}" rx="9" ry="10" fill="#8a5a33" stroke="#4a2c1a" stroke-width="2"/>`).join("")}`,
  2:`<path d="M${x+w-44} ${b}v-34h34v34" stroke="#5c3b22" stroke-width="3" fill="none"/>${[0,1,2].map(i=>`<path d="M${x+w-38+i*10} ${b-30}l4 12l-4 4l-4 -4z" fill="#8fb0b8"/>`).join("")}`};
 const own2=own?{own:true,wall:"#f1cf7a",roof:"#8a5a1d"}:{};
 return bld(x+6,b,w-(feat[g]?50:12),70+r()*30,{r,wall:WALL[Math.floor(r()*WALL.length)],roof:ROOF[Math.floor(r()*ROOF.length)],chim:true,smoke:true,timber:r()<.5,...own2})+(feat[g]||`<rect x="${x+w-40}" y="${b-22}" width="22" height="22" fill="#a8703d" stroke="#5c3b22" stroke-width="2"/><rect x="${x+w-28}" y="${b-36}" width="16" height="14" fill="#c28c52" stroke="#5c3b22" stroke-width="2"/>`)+sign(x+18,b-62,g)}

// Deine Wohnhäuser: Kate, Bürgerhaus, Giebelhaus
function home(i,x,b,w,r){return i===0?bld(x+16,b,w-32,58,{r,wall:"#d8c7b0",roof:"#a68a4a",rh:40,own:true,chim:true,smoke:true})+`<path d="M${x+8} ${b}h${w-16}" stroke="#7a9a4a" stroke-width="6"/>`
 :i===1?bld(x+8,b,w-16,104,{r,wall:"#f4ead2",roof:"#b5482f",timber:true,own:true,chim:true})
 :bld(x+4,b,w-8,150,{r,wall:"#f1cf7a",gable:true,own:true})+`<path d="M${x+4} ${b-150}h${w-8}" stroke="#c99a2e" stroke-width="5"/>`}

// Baustelle: Fundament, Gerüst, Wände wachsen mit dem Fortschritt, Holz und Ziegel liegen bereit
function site(x,b,w,l){const k=clamp((S.t-(l.b??S.t-1))/Math.max(1,l.end-(l.b??l.end-1)),0,1),h=20+k*110;
 return`<rect x="${x+8}" y="${b-10}" width="${w-16}" height="10" fill="#9a8f80"/><rect x="${x+14}" y="${b-h}" width="${w-28}" height="${h}" fill="#d8c7b0"/>
 ${[0,1,2,3].map(i=>`<path d="M${x+10+i*(w-20)/3} ${b}V${b-150}" stroke="#8a6a3a" stroke-width="4"/>`).join("")}${[1,2,3,4].map(i=>`<path d="M${x+6} ${b-i*36}H${x+w-6}" stroke="#8a6a3a" stroke-width="4"/>`).join("")}
 <path d="M${x+w-14} ${b-150}v-40h-50" stroke="#5c3b22" stroke-width="5" fill="none"/><path d="M${x+w-60} ${b-190}v${70-k*30}" stroke="#3b2418" stroke-width="2"/><rect class="swing" x="${x+w-68}" y="${b-122+k*-30}" width="16" height="10" fill="#b5482f"/>
 ${[0,1,2].map(i=>`<rect x="${x-8+i*7}" y="${b-8-i*6}" width="30" height="6" fill="#a8703d"/>`).join("")}${[0,1].map(i=>`<rect x="${x+w-30+i*3}" y="${b-8-i*8}" width="24" height="8" fill="#b5482f"/>`).join("")}
 ${person(x+w*.4,b-72,"#6b3a7a","work")}${person(x+w*.7,b,"#5c3b22","work w2")}
 ${pin(x+w/2,b-214,`Fertig am ${l.end+1}. Tag`,"site")}<rect x="${x+w/2-40}" y="${b-198}" width="80" height="7" rx="3" fill="#0006"/><rect x="${x+w/2-40}" y="${b-198}" width="${80*k}" height="7" rx="3" fill="#f0b429"/>`}

/* Die ganze Szene */
function cityScene(t){pinLayer="";const P=cityPlan(t),{W,X}=P,r=seeded(P.seed),sea=season(),winter=sea===3,R2=seeded(P.seed+5),pick2=a=>a[Math.floor(r()*a.length)];
 const sky=winter?["#9fb3bd","#dfe8eb"]:sea===2?["#e9b27a","#f8e3c0"]:["#76bfd4","#dff1f4"],hill=winter?"#e9eff1":sea===2?"#b58a42":"#86a34a",tree=winter?"#6d8a7a":sea===2?"#c46a24":"#3f6b36",ground=winter?"#eef3f4":sea===2?"#c9a764":"#a9bd6a";
 let s=`<defs><linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><pattern id="cob" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="${winter?"#d6dcdf":"#bdb09a"}"/><path d="M0 6h24M6 0v6M18 6v6" stroke="${winter?"#b9c2c6":"#a3947b"}" stroke-width="1.500"/></pattern>
 <pattern id="wav" width="60" height="18" patternUnits="userSpaceOnUse"><path d="M0 9q15 -8 30 0t30 0" stroke="#ffffff33" stroke-width="2" fill="none"/></pattern></defs>
 <rect width="${W}" height="${CH}" fill="url(#csky)"/>`;
 // Wolken, Hügel, Wald, Windmühle
 for(let i=0;i<Math.ceil(W/500);i++){const x=r()*W,y=30+r()*60;s+=`<g class="cloud" style="--d:${80+r()*80}s"><ellipse cx="${x}" cy="${y}" rx="${50+r()*40}" ry="16" fill="#fff" opacity=".8"/><ellipse cx="${x+30}" cy="${y-10}" rx="34" ry="16" fill="#fff" opacity=".8"/></g>`}
 s+=`<path d="M0 170Q${W*.2} ${90+r()*40} ${W*.45} 150T${W} ${120+r()*40}V300H0Z" fill="${hill}"/><path d="M0 200Q${W*.3} ${150+r()*30} ${W*.6} 190T${W} 180V300H0Z" fill="${hill}" opacity=".75"/>`;
 for(let i=0;i<W/60;i++){const x=r()*W,y=150+r()*50;s+=`<path d="M${x} ${y}l14 -40l14 40z" fill="${tree}"/>`}
 const mx=W*(.1+r()*.8);s+=`<g><path d="M${mx-18} 200l6 -70h24l6 70z" fill="#e9e3d3"/><path d="M${mx-14} 130l14 -18 14 18z" fill="#7a4a2a"/><g class="mill" style="transform-origin:${mx}px 122px">${[0,1,2,3].map(i=>`<rect x="${mx-4}" y="58" width="8" height="64" fill="#f4ead2" stroke="#5c3b22" transform="rotate(${i*90} ${mx} 122)"/>`).join("")}</g></g>`;
 // Stadtmauer oder Palisade, Tore, Türme
 const wall=has(t,4),wy=232;
 s+=wall?`<rect x="0" y="${wy-34}" width="${W}" height="40" fill="#9a8f80"/>${Array.from({length:Math.ceil(W/36)},(_,i)=>`<rect x="${i*36}" y="${wy-48}" width="22" height="16" fill="#9a8f80"/>`).join("")}<path d="M0 ${wy-4}H${W}" stroke="#7d7466" stroke-width="6"/>`
  :`${Array.from({length:Math.ceil(W/16)},(_,i)=>`<path d="M${i*16} ${wy}v-${30+(i%3)*4}l6 -8 6 8v${30+(i%3)*4}z" fill="#8a6a3a"/>`).join("")}`;
 if((S.fwork[t]||[]).some(f=>f.i===4))s+=`<g>${Array.from({length:Math.ceil(W/140)},(_,i)=>`<path d="M${i*140+20} ${wy}V${wy-70}M${i*140+90} ${wy}V${wy-70}M${i*140+10} ${wy-40}h90" stroke="#8a6a3a" stroke-width="4"/>`).join("")}</g>`+pin(W/2,wy-90,"Stadtmauer im Bau","site");
 const tw=S.tow[t];for(let k=0;k<3;k++){const tx=W*(.15+k*.35)-30;if(k<tw.lv){const h=80+tw.lv*30;s+=`<rect x="${tx}" y="${wy-h}" width="60" height="${h}" fill="#8f8577"/>${[0,1,2,3].map(i=>`<rect x="${tx-6+i*20}" y="${wy-h-16}" width="14" height="18" fill="#8f8577"/>`).join("")}<rect x="${tx+24}" y="${wy-h+30}" width="12" height="22" rx="6" fill="#2a2622"/><path d="M${tx+30} ${wy-h-16}v-30" stroke="#3b2418" stroke-width="3"/><path d="M${tx+30} ${wy-h-46}h26l-7 7 7 7h-26z" fill="${ROOF[t%5]}"/>`}
  else if(k===tw.lv&&tw.b)s+=`<rect x="${tx}" y="${wy-40}" width="60" height="40" fill="#b9ad97"/>${[0,1,2].map(i=>`<path d="M${tx-6+i*36} ${wy}V${wy-120}" stroke="#8a6a3a" stroke-width="4"/>`).join("")}<path d="M${tx-10} ${wy-60}h80M${tx-10} ${wy-100}h80" stroke="#8a6a3a" stroke-width="4"/>`+pin(tx+30,wy-140,`${TOWER[tw.bl][0]} bis ${date(tw.b)}`,"site")}
 // Straßen und Gassen
 s+=`<rect x="0" y="${wy}" width="${W}" height="${CH-wy}" fill="${ground}"/>`;
 for(const y of SY)s+=`<rect x="0" y="${y-17}" width="${W}" height="34" fill="url(#cob)"/>`;
 for(let i=0;i<P.n;i++)if(P.alley(i))s+=`<rect x="${X(i)+30}" y="${SY[0]}" width="50" height="${SY[2]-SY[0]}" fill="url(#cob)"/>`;
 // Kai, Wasser, Werft, Kran, Leuchtturm
 const iced=winter&&T[t][2]<ICE_Y;
 s+=`<rect x="0" y="${QUAY-26}" width="${W}" height="26" fill="#a39886"/><rect x="0" y="${QUAY}" width="${W}" height="${CH-QUAY}" fill="${iced?"#cfe6ea":"#1d6b74"}"/><rect x="0" y="${QUAY}" width="${W}" height="${CH-QUAY}" fill="url(#wav)"/><path d="M0 ${QUAY}H${W}" stroke="#7d7466" stroke-width="8"/>`;
 for(let x=60;x<W;x+=140)s+=`<rect x="${x}" y="${QUAY-14}" width="10" height="14" rx="3" fill="#5d564b"/>`;
 const yx=P.yard==="l"?40:W-380;
 s+=hitBox("werft","Werft",yx,QUAY-200,340,330,yx+170,2,`<path d="M${yx} ${QUAY+40}L${yx+60} ${QUAY-30}H${yx+340}V${QUAY+40}Z" fill="#8a5a33"/><path d="M${yx+90} ${QUAY-40}Q${yx+200} ${QUAY+10} ${yx+310} ${QUAY-40}" stroke="#5c3b22" stroke-width="8" fill="none"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${yx+110+i*30} ${QUAY-30}v-${40-Math.abs(i-3)*8}" stroke="#7a4526" stroke-width="6"/>`).join("")}
  ${bld(yx+20,QUAY-60,110,90,{wall:"#c9a77a",roof:"#5c3b22",r:R2})}<path d="M${yx+300} ${QUAY-30}V${QUAY-190}H${yx+220}" stroke="#3b2418" stroke-width="8" fill="none"/><path d="M${yx+230} ${QUAY-190}v50" stroke="#3b2418" stroke-width="2"/><rect class="swing" x="${yx+220}" y="${QUAY-142}" width="22" height="14" fill="#a8703d"/>${person(yx+170,QUAY-30,"#1d6b74","work")}`)+pin(yx+170,QUAY-215,"Werft");
 const kx=W*.5+(P.yard==="l"?200:-200);
 if(has(t,1))s+=`<g><circle cx="${kx}" cy="${QUAY-70}" r="38" fill="none" stroke="#7a4526" stroke-width="8"/><path d="M${kx} ${QUAY-70}l0 -38M${kx} ${QUAY-70}l33 19M${kx} ${QUAY-70}l-33 19" stroke="#7a4526" stroke-width="4"/><path d="M${kx-20} ${QUAY-26}L${kx} ${QUAY-170}L${kx+90} ${QUAY-150}" stroke="#5c3b22" stroke-width="9" fill="none"/><path d="M${kx+88} ${QUAY-150}v60" stroke="#3b2418" stroke-width="2"/><rect class="swing" x="${kx+78}" y="${QUAY-92}" width="22" height="16" fill="#a8703d"/></g>`+pin(kx,QUAY-190,"Hafenkran");
 if((S.fwork[t]||[]).some(f=>f.i===1))s+=`<path d="M${kx-30} ${QUAY-26}V${QUAY-120}M${kx+30} ${QUAY-26}V${QUAY-120}M${kx-36} ${QUAY-80}h72" stroke="#8a6a3a" stroke-width="4"/>`+pin(kx,QUAY-140,"Hafenkran im Bau","site");
 const lx=P.yard==="l"?W-90:60;
 if(has(t,2))s+=`<path d="M${lx-50} ${QUAY+60}h100" stroke="#7d7466" stroke-width="20"/><path d="M${lx-24} ${QUAY+50}l8 -230h32l8 230z" fill="#f4ead2"/><path d="M${lx-20} ${QUAY-20}h40M${lx-16} ${QUAY-100}h32" stroke="#b92f1d" stroke-width="18"/><rect x="${lx-18}" y="${QUAY-204}" width="36" height="26" fill="#3b2418"/><circle class="beam" cx="${lx}" cy="${QUAY-191}" r="12" fill="#ffe08a"/>`+pin(lx,QUAY-235,"Leuchtturm");
 if((S.fwork[t]||[]).some(f=>f.i===2))s+=`<path d="M${lx-24} ${QUAY+50}V${QUAY-120}M${lx+24} ${QUAY+50}V${QUAY-120}M${lx-30} ${QUAY-40}h60M${lx-30} ${QUAY-90}h60" stroke="#8a6a3a" stroke-width="4"/>`+pin(lx,QUAY-140,"Leuchtturm im Bau","site");
 // Schiffe am Kai: deine glänzen je nach Güte, fremde sind grau
 const mine=docked(t),theirs=S.riv.filter(v=>v.at===t),fleet=[...mine.map(v=>[v,1]),...theirs.map(v=>[v,0])].slice(0,Math.floor((W-500)/170));
 let sx=P.yard==="l"?470:150;for(const[v,own]of fleet){const k=.9+KINDS[v.k][1]/400,g=grade(v);const art=`<g transform="translate(${sx+60} ${QUAY+62}) scale(${k*1.5})" class="${g>100?"glow":g<100?"shabby":""}" style="--g:${Math.abs(g-100)/100}"><g class="bob">${own?hull(v.jolly?"#26262a":"#fff",KINDS[v.k][4]):hull("#c9d1d3","#6b7d83")}</g></g>`;
  s+=own?hitBox("ship",v.name,sx,QUAY-40,140,150,sx+60,2,art,`data-id="${v.id}"`)+pin(sx+60,QUAY+120,v.name+" "+g):art;sx+=170}
 // Hinterhäuser vor der Mauer und Bäume in den Gassen: die Stadt wirkt dichter
 for(let x=-10;x<W;x+=44+r()*14)s+=bld(x,wy+46,36+r()*10,30+r()*34,{r,wall:pick2(WALL),roof:pick2(ROOF),rh:22+r()*10});
 for(let i=0;i<P.n;i++)if(P.alley(i))for(const y of[SY[0]+60,SY[1]+60])s+=`<path d="M${X(i)+55} ${y+50}v-22" stroke="#5c3b22" stroke-width="5"/><circle cx="${X(i)+55}" cy="${y+16}" r="20" fill="${tree}"/>`;
 // Häuserzeilen
 const lotAt={};P.lots.forEach((c,j)=>lotAt[c.row+c.i]=j);
 for(const row of["A","B","C"]){const b=rowBase[row],st=rowStreet[row],cells=P.rows[row];
  for(let i=0;i<P.n;i++){const x=X(i),k=cells[i];if(P.alley(i)||k==="-")continue;
   if(k==="rathaus"){const w=3*CELL-10,has0=S.offers.some(o=>o.t===t);s+=hitBox("rathaus","Rathaus",x,b-330,w,330,x+w/2,st,`${bld(x+60,b,w-120,150,{wall:"#e7d9b6",gable:true,r:R2})}${bld(x,b,80,120,{wall:"#ddd0aa",roof:"#8e2415",r:R2})}${bld(x+w-80,b,80,120,{wall:"#ddd0aa",roof:"#8e2415",r:R2})}
     <rect x="${x+w/2-34}" y="${b-290}" width="68" height="150" fill="#e7d9b6"/><path d="M${x+w/2-42} ${b-290}L${x+w/2} ${b-350}L${x+w/2+42} ${b-290}Z" fill="#54717a"/><circle cx="${x+w/2}" cy="${b-250}" r="18" fill="#fff" stroke="#3b2418" stroke-width="3"/><path d="M${x+w/2} ${b-250}v-12M${x+w/2} ${b-250}h9" stroke="#3b2418" stroke-width="3"/>
     ${[0,1,2,3].map(j=>`<path d="M${x+76+j*36} ${b}v-30a12 12 0 0 1 24 0v30z" fill="#5d6b78"/>`).join("")}${has0?`<g class="cry"><rect x="${x+w/2+40}" y="${b-70}" width="34" height="40" fill="#fff8e6" stroke="#8a5a33" stroke-width="2"/><path d="M${x+w/2+46} ${b-60}h22M${x+w/2+46} ${b-52}h22M${x+w/2+46} ${b-44}h16" stroke="#8a5a33" stroke-width="2"/></g>`:""}`)+pin(x+w/2,b-370,has0?"Rathaus · Aufträge":"Rathaus");continue}
   if(k==="markt"){const w=3*CELL-10,urg=urgent(t),wares=[...T[t][3],0,1,2].slice(0,4);
    s+=hitBox("markt","Markt",x,b-170,w,170,x+w/2,st,`<rect x="${x}" y="${b-60}" width="${w}" height="60" fill="url(#cob)"/>${[0,1,2,3].map(j=>{const sx2=x+10+j*80,c=["#b92f1d","#1d6b74","#f0b429","#6b3a7a"][j];return`<path d="M${sx2+6} ${b}V${b-70}M${sx2+66} ${b}V${b-70}" stroke="#5c3b22" stroke-width="5"/><path d="M${sx2-4} ${b-70}L${sx2+36} ${b-100}L${sx2+76} ${b-70}Z" fill="${c}"/><path d="M${sx2-4} ${b-70}h80" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/><rect x="${sx2+4}" y="${b-34}" width="64" height="14" fill="#a8703d"/><g transform="translate(${sx2+22} ${b-60}) scale(1.1)">${ICON[wares[j]]}</g>`}).join("")}
     ${has(t,0)?`<ellipse cx="${x+w/2}" cy="${b-6}" rx="34" ry="9" fill="#7d7466"/><path d="M${x+w/2} ${b-6}v-34" stroke="#7d7466" stroke-width="8"/><circle class="drop" cx="${x+w/2}" cy="${b-42}" r="5" fill="#a8dfdc"/>`:(S.fwork[t]||[]).some(f=>f.i===0)?`<rect x="${x+w/2-30}" y="${b-20}" width="60" height="20" fill="#b9ad97"/>${pin(x+w/2,b-36,"Brunnen im Bau","site")}`:""}
     ${person(x+40,b,"#6b3a7a","walk w1")}${person(x+150,b,"#b92f1d","walk w2")}${person(x+250,b,"#1d6b74","walk")}${urg?`<g class="cry"><rect x="${x+w/2-80}" y="${b-150}" width="160" height="34" rx="12" fill="#fff"/><text x="${x+w/2}" y="${b-127}" text-anchor="middle" class="cryt">${G[urg.g][0]} ${urg.d>0?"gesucht!":"im Überfluss!"}</text></g>`:""}`)+pin(x+w/2,b-190,"Markt");continue}
   if(k==="kirche"){const w=2*CELL-10;s+=hitBox("rathaus","Kirche",x,b-420,w,420,x+w/2,st,`<rect x="${x+70}" y="${b-150}" width="${w-70}" height="150" fill="#e9e3d3"/><path d="M${x+62} ${b-150}L${x+70+(w-70)/2} ${b-210}L${x+w+8} ${b-150}Z" fill="#8e2415"/><circle cx="${x+70+(w-70)/2}" cy="${b-100}" r="22" fill="#5d6b78" stroke="#c9b98f" stroke-width="5"/>
     <rect x="${x}" y="${b-260}" width="70" height="260" fill="#e9e3d3"/><path d="M${x-6} ${b-260}L${x+35} ${b-400}L${x+76} ${b-260}Z" fill="#54717a"/><rect x="${x+24}" y="${b-220}" width="22" height="34" rx="11" fill="#3b2418"/><path d="M${x+20} ${b}v-46a15 15 0 0 1 30 0v46z" fill="#4a2c1a"/>${snowy()?`<path d="M${x-6} ${b-260}L${x+35} ${b-400}L${x+76} ${b-260}" stroke="#fff" stroke-width="6" fill="none"/>`:""}`)+pin(x+35,b-420,"Kirche");continue}
   if(k==="kontor"){const own=S.kon[t];s+=hitBox("kontor","Kontor",x,b-200,CELL-10,200,x+50,st,bld(x+4,b,CELL-18,118,{wall:own?"#f1cf7a":"#d8c7b0",gable:true,own:!!own,r:R2})+`<path d="M${x+50} ${b-118}v-26h34v10" stroke="#3b2418" stroke-width="5" fill="none"/><path d="M${x+84} ${b-134}v40" stroke="#3b2418" stroke-width="2"/><rect x="${x+76}" y="${b-94}" width="16" height="14" fill="#a8703d" class="swing"/>`)+pin(x+50,b-200,own?"Dein Kontor":"Kontorhaus");continue}
   if(k==="schenke"){s+=hitBox("stadt","Schenke",x,b-150,CELL-10,150,x+50,st,bld(x+2,b,CELL-14,84,{wall:"#c99a6a",roof:"#5c3b22",timber:true,chim:true,smoke:true,r:R2})+`<path d="M${x+CELL-12} ${b-70}h20" stroke="#3b2418" stroke-width="3"/><rect x="${x+CELL-2}" y="${b-70}" width="22" height="26" rx="4" fill="#f0b429" class="swing"/><rect x="${x+10}" y="${b-12}" width="30" height="6" fill="#7a4526"/>${person(x+20,b-6,"#b92f1d")}`)+pin(x+50,b-170,"Schenke");continue}
   if(k==="bad"){s+=hitBox("bad","Badehaus",x,b-140,CELL-10,140,x+50,st,bld(x+4,b,CELL-18,76,{wall:"#c9d6d2",roof:"#5d6b78",r:R2})+`<circle class="smoke" cx="${x+40}" cy="${b-120}" r="10" fill="#fff"/><circle class="smoke s2" cx="${x+60}" cy="${b-120}" r="10" fill="#fff"/>`,`data-say="Im Badehaus erzählt man sich: ${gossip(t).replace(/"/g,"")}"`)+pin(x+50,b-160,"Badehaus");continue}
   if(k==="zunft"){s+=hitBox("info","Zunfthaus",x,b-200,CELL-10,200,x+50,st,bld(x+4,b,CELL-18,130,{wall:"#e0894f",timber:true,gable:true,r:R2}),`data-say="Im Zunfthaus beraten die Meister von ${T[t][0]}. Wer hier baut, lässt die Zünfte gut verdienen."`)+pin(x+50,b-215,"Zunfthaus");continue}
   if(k==="lager"){s+=hitBox("info","Lagerhaus",x,b-220,CELL-10,220,x+50,st,bld(x+10,b,CELL-30,118,{wall:"#a8703d",roof:"#5c3b22",r:R2})+`<path d="M${x+50} ${b-118}v-14h30" stroke="#3b2418" stroke-width="4" fill="none"/>`,`data-say="Im Lagerhaus der Stadt liegen ${T[t][3].map(g=>G[g][0]).join(", ")}."`)+pin(x+50,b-190,"Lagerhaus");continue}
   if(k==="pfand"){s+=hitBox("pfand","Pfandhaus",x,b-190,CELL-10,190,x+50,st,bld(x+4,b,CELL-18,120,{wall:"#5d6b78",roof:"#2a3a44",gable:true,r:R2})+`<path d="M${x+CELL-14} ${b-96}h18" stroke="#3b2418" stroke-width="3"/>${[0,1,2].map(i=>`<circle cx="${x+CELL-2+(i-1)*9}" cy="${b-80+(i===1?-8:0)}" r="6" fill="#f0b429" stroke="#8a5a1d"/>`).join("")}`)+pin(x+50,b-205,S.debt?"Pfandhaus":"Pfandhaus · schuldenfrei");continue}
   if(k==="schule"){s+=hitBox("info","Lateinschule",x,b-170,CELL-10,170,x+50,st,bld(x+4,b,CELL-18,100,{wall:"#f4ead2",roof:"#5d6b78",r:R2}),`data-say="In der Lateinschule lernen die Kinder der Kaufleute Rechnen und Schreiben."`)+pin(x+50,b-185,"Schule");continue}
   if(k&&k[0]==="w"){const g=+k.slice(1);s+=hitBox("info",bizName(g),x,b-160,CELL-10,160,x+50,st,shop(g,x,b,CELL-10,R2,false),`data-say="${bizName(g)} der Stadt: ${G[g][0]} gibt es hier auf dem Markt günstig."`)+pin(x+50,b-170,bizName(g));continue}
   const j=lotAt[row+i];
   if(j!=null&&j<plots(t)){const l=S.lots[t][j];
    if(!l){const ok=!buildRight(t,"h");if(!S.kon[t]){s+=`<rect x="${x+4}" y="${b-40}" width="${CELL-18}" height="40" fill="${winter?"#f4f7f8":"#b9cf7a"}"/><path d="M${x+4} ${b-40}h${CELL-18}v40" stroke="#8a6a3a" stroke-width="3" fill="none"/>`;continue}s+=hitBox("lot","Bauplatz "+(j+1),x,b-110,CELL-10,110,x+50,st,`<rect x="${x+4}" y="${b-40}" width="${CELL-18}" height="40" fill="${winter?"#f4f7f8":"#b9cf7a"}"/><path d="M${x+4} ${b-40}h${CELL-18}v40" stroke="#8a6a3a" stroke-width="3" stroke-dasharray="6 6" fill="none"/><path d="M${x+20} ${b-10}v-50" stroke="#5c3b22" stroke-width="4"/><rect x="${x+6}" y="${b-80}" width="58" height="28" rx="5" fill="${ok?"#2f8a4b":"#8f8577"}"/><text x="${x+35}" y="${b-60}" text-anchor="middle" class="lotno">${j+1}</text>`,`data-lot="${j}"`);continue}
    if(l.end){s+=hitBox("lot","Baustelle",x,b-220,CELL-10,220,x+50,st,site(x,b,CELL-10,l),`data-lot="${j}"`);continue}
    const art=l.w==="h"?home(l.i,x,b,CELL-10,R2):l.w==="b"?shop(l.i,x,b,CELL-10,R2,true):bld(x+2,b,CELL-14,110,{wall:"#f4ead2",roof:"#b92f1d",r:R2})+`<path d="M${x+38} ${b-60}h20M${x+48} ${b-70}v20" stroke="#b92f1d" stroke-width="7"/>`;
    s+=hitBox(l.w==="b"?"kontor":"stadt",whatName(l.w,l.i),x,b-180,CELL-10,180,x+50,st,art)+pin(x+50,b-(l.w==="h"?[100,190,235][l.i]:l.w==="b"?150:190),whatName(l.w,l.i),"own");continue}
   // Bürgerhäuser der Stadt
   for(const[ox,ww]of r()<.6?[[2,48],[54,48]]:[[4,CELL-18]])s+=bld(x+ox,b,ww-r()*6,row==="C"?60+r()*44:74+r()*110,{r,wall:pick2(WALL),roof:pick2(ROOF),gable:row!=="C"&&r()<.35,timber:r()<.35,chim:r()<.5,smoke:r()<.12});
   if(r()<.25)s+=`<path d="M${x-4} ${b}l12 -40l12 40z" fill="${tree}"/>`}}
 // Leute auf den Straßen, Karren, Möwen
 for(let i=0;i<Math.round(W/70);i++){const y=SY[i%3]+12,x=r()*W,c=pick2(["#b92f1d","#1d6b74","#6b3a7a","#5c3b22","#f0b429","#2f8a4b"]);s+=`<g class="stroll" style="--d:${30+r()*40}s;--dx:${(r()<.5?-1:1)*(200+r()*400)}px">${person(x,y,c)}</g>`}
 for(let i=0;i<2;i++){const x=r()*W;s+=`<g class="stroll" style="--d:${60+r()*40}s;--dx:${300+r()*300}px"><g transform="translate(${x} ${SY[1+i]+14})"><rect x="-26" y="-30" width="40" height="20" fill="#a8703d"/><circle cx="-16" cy="-8" r="9" fill="#5c3b22"/><circle cx="6" cy="-8" r="9" fill="#5c3b22"/><path d="M14 -24h16" stroke="#5c3b22" stroke-width="3"/><ellipse cx="44" cy="-24" rx="16" ry="10" fill="#8a6a4a"/></g></g>`}
 for(let i=0;i<4;i++){const x=r()*W,y=QUAY-120-r()*200;s+=`<path class="gull" style="--d:${8+r()*6}s" d="M${x-10} ${y}q5 -6 10 0q5 -6 10 0" stroke="#fff" stroke-width="3" fill="none"/>`}
 if(banned(t))s+=`<rect width="${W}" height="${CH}" fill="#3a0a0a55"/>`+pin(W/2,120,"Du bist hier geächtet!","site");
 s+=pinLayer;pinLayer=null;return s}

/* Bedienung: Kamera, eigene Figur, ziehen und zoomen */
let cityOn=-1,citySig="",buildAt=-1,meY=null;
const CV={x:0,y:0,z:1,w:1,h:1,base:1,me:{x:0,s:2,path:[],then:null},keys:{},drag:0,follow:true};
const tsv=$("tsv");
const vbW=()=>CV.w/(CV.base*CV.z),vbH=()=>CV.h/(CV.base*CV.z);
function camClamp(){if(cityOn<0)return;const P=cityPlan(cityOn),vw=vbW(),vh=vbH();CV.x=vw>=P.W?(P.W-vw)/2:clamp(CV.x,0,P.W-vw);CV.y=vh>=CH?(CH-vh)/2:clamp(CV.y,0,CH-vh);tsv.setAttribute("viewBox",`${CV.x} ${CV.y} ${vw} ${vh}`)}
function camSize(){const b=$("town").getBoundingClientRect();if(!b.width)return;CV.w=b.width;CV.h=b.height;CV.base=b.height/CH*(b.width<700?1.05:1);camClamp()}
const meSvg=()=>`<g id="me" transform="translate(${CV.me.x} ${SY[CV.me.s]+14})"><ellipse cy="2" rx="14" ry="4" fill="#0003"/><g class="body"><path d="M-9 -26h18l3 24h-24z" fill="#b92f1d"/><path d="M-5 -2v6M5 -2v6" stroke="#3b2418" stroke-width="4"/><circle cy="-34" r="8" fill="#e2b985"/><path d="M-12 -38h24l-4 -6h-16z" fill="#10272d"/><path d="M-12 -38h24" stroke="#f0b429" stroke-width="2"/><path d="M9 -20l8 10" stroke="#b92f1d" stroke-width="5" stroke-linecap="round"/></g></g>`;
function cityKey(t){return[t,season(),plots(t),JSON.stringify(S.lots[t]),S.found[t].join(),(S.fwork[t]||[]).map(f=>f.i+":"+f.end).join(),JSON.stringify(S.tow[t]),!!S.kon[t],docked(t).map(v=>v.id+":"+grade(v)+(v.jolly?"j":"")).join(),S.riv.filter(v=>v.at===t).length,S.offers.some(o=>o.t===t),urgent(t)?.g,banned(t),!buildRight(t,"h"),sites(t).length?Math.floor(S.t):0].join("|")}
function cityRefresh(force){if(cityOn<0)return;const k=cityKey(cityOn);if(!force&&k===citySig)return;citySig=k;tsv.innerHTML=cityScene(cityOn)+meSvg();
 const no=buildRight(cityOn,"h");$("tinfo").textContent=no||`Du hast Baurecht · ${usedPlots(cityOn)} von ${plots(cityOn)} Bauplätzen belegt`}
function enterTown(t){if(cityOn!==t){const P=cityPlan(t);CV.me={x:P.X(P.mid)+150,s:2,path:[],then:null};meY=SY[2];CV.z=1;CV.follow=true}cityOn=t;view=t;citySig="";document.body.classList.add("intown");$("town").hidden=false;
 put($("tname"),`${crest(t)}${T[t][0]}`);camSize();cityRefresh(true);CV.x=CV.me.x-vbW()/2;CV.y=CH;camClamp();dirty=true;draw()}
function leaveTown(){cityOn=-1;buildAt=-1;$("town").hidden=true;document.body.classList.remove("intown");tsv.innerHTML="";if(sheet)shut();dirty=true}
// Weg: entlang der Straße, über die nächste Gasse auf eine andere Straße
function walkTo(x,s,then){const P=cityPlan(cityOn),m=CV.me,al=[...Array(P.n).keys()].filter(P.alley).map(i=>P.X(i)+55);x=clamp(x,30,P.W-30);
 const path=[];if(s!==m.s){const a=al.sort((p,q)=>Math.abs(p-m.x)+Math.abs(p-x)-Math.abs(q-m.x)-Math.abs(q-x))[0];path.push([a,m.s],[a,s])}path.push([x,s]);m.path=path.map(([px,ps])=>({x:px,y:SY[ps],s:ps}));m.then=then;CV.follow=true}
function cityStep(dt){if(cityOn<0)return;const m=CV.me,el=$("me");if(!el)return;meY??=SY[m.s];let moving=false;
 const kx=(CV.keys.r?1:0)-(CV.keys.l?1:0);if(kx&&!m.path.length){m.x=clamp(m.x+kx*420*dt,30,cityPlan(cityOn).W-30);moving=true;CV.follow=true}
 if(m.path.length){const p=m.path[0],dx=p.x-m.x,dy=p.y-meY,d=Math.hypot(dx,dy),v=760*dt;moving=true;if(d<=v){m.x=p.x;meY=p.y;m.s=p.s;m.path.shift();if(!m.path.length&&m.then){const f=m.then;m.then=null;f()}}else{m.x+=dx/d*v;meY+=dy/d*v}}
 const left=kx<0||(m.path[0]&&m.path[0].x<m.x-1);el.setAttribute("transform",`translate(${m.x} ${meY+14})${left?" scale(-1 1)":""}`);el.classList.toggle("go",moving);
 if(CV.follow&&performance.now()-CV.drag>900){const tx=m.x-vbW()/2,ty=meY-vbH()*.55;CV.x+=(tx-CV.x)*Math.min(1,dt*4);CV.y+=(ty-CV.y)*Math.min(1,dt*4);camClamp()}}
// Ankunft vor einem Gebäude
function cityAct(el){const go=el.dataset.go,t=cityOn;
 if(go==="info"){toast(el.dataset.say);return}
 if(go==="lot"){buildAt=+el.dataset.lot;open(t,"stadt");return}
 if(go==="ship"){const v=byId(el.dataset.id);if(v){cur=S.ships.indexOf(v);part="s"+v.id}open(t,"werft");return}
 if(go==="stadt")buildAt=-1;open(t,go)}
function cityTap(el){walkTo(+el.dataset.x,+el.dataset.r,null);cityAct(el)}
function cityZoom(k,cx,cy){const b=tsv.getBoundingClientRect(),px=cx-b.left,py=cy-b.top,ax=CV.x+px/(CV.base*CV.z),ay=CV.y+py/(CV.base*CV.z);CV.z=clamp(CV.z*k,.45,2.2);CV.x=ax-px/(CV.base*CV.z);CV.y=ay-py/(CV.base*CV.z);CV.drag=performance.now();CV.follow=false;camClamp()}
{const pts=new Map;let moved=0;
 tsv.addEventListener("pointerdown",e=>{tsv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=pts.size===1?0:99});
 tsv.addEventListener("pointermove",e=>{const o=pts.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY],k=CV.base*CV.z;
  if(pts.size===1){moved+=Math.hypot(n[0]-o[0],n[1]-o[1]);if(moved>8){CV.x-=(n[0]-o[0])/k;CV.y-=(n[1]-o[1])/k;CV.drag=performance.now();CV.follow=false;camClamp()}}
  else{const m=[...pts].find(p=>p[0]!==e.pointerId)[1];cityZoom(Math.hypot(n[0]-m[0],n[1]-m[1])/(Math.hypot(o[0]-m[0],o[1]-m[1])||1),(n[0]+m[0])/2,(n[1]+m[1])/2)}pts.set(e.pointerId,n)});
 tsv.addEventListener("pointerup",e=>{if(!pts.delete(e.pointerId)||moved>8)return;const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest?.("[data-go]");if(hit)return cityTap(hit);
  const b=tsv.getBoundingClientRect(),wx=CV.x+(e.clientX-b.left)/(CV.base*CV.z),wy=CV.y+(e.clientY-b.top)/(CV.base*CV.z),s=SY.reduce((a,y,i)=>Math.abs(y-wy)<Math.abs(SY[a]-wy)?i:a,0);if(sheet)shut();walkTo(wx,s,null)});
 tsv.addEventListener("pointercancel",e=>pts.delete(e.pointerId));
 tsv.addEventListener("wheel",e=>{e.preventDefault();cityZoom(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)},{passive:false});
 tsv.addEventListener("keydown",e=>{const el=e.target.closest?.("[data-go]");if(el&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.stopPropagation();cityTap(el)}})}
// Nächstes Gebäude an der eigenen Straße betreten (Taste E)
function cityEnter(){const m=CV.me;let best=null,bd=90;for(const el of tsv.querySelectorAll("[data-go]")){if(+el.dataset.r!==m.s)continue;const d=Math.abs(+el.dataset.x-m.x);if(d<bd){bd=d;best=el}}if(best)cityTap(best);else toast("Hier ist keine Tür. Geh näher an ein Gebäude.")}
function cityStreet(dir){const m=CV.me,s=clamp(m.s+dir,0,2);if(s!==m.s)walkTo(m.x,s,null)}
$("tleave").onclick=leaveTown;
addEventListener("keydown",e=>{if(cityOn<0||sheet||war||$("enc").open||$("dlg").open||e.ctrlKey||e.metaKey||e.altKey)return;const k={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"}[e.code];
 if(k){CV.keys[k]=true;e.preventDefault();return}if(e.code==="ArrowUp"||e.code==="KeyW"){e.preventDefault();cityStreet(-1)}if(e.code==="ArrowDown"||e.code==="KeyS"){e.preventDefault();cityStreet(1)}
 if(e.code==="KeyE"){e.preventDefault();cityEnter()}});
addEventListener("keyup",e=>{const k={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"}[e.code];if(k)CV.keys[k]=false});
new ResizeObserver(()=>{if(cityOn>=0)camSize()}).observe($("town"));
