// Kamera und Zeichnen der Karte
/* Kartenansicht. Das offene Blatt verdeckt einen Teil, darum zählt nur die freie Fläche. */
const wide=()=>V.w>=800,pad=()=>sheet?(wide()?[398,0]:[0,$("sheet").offsetHeight]):[0,0];
const clampAxis=(v,vis,world)=>vis>=world?(world-vis)/2:Math.min(world-vis,Math.max(0,v));
const limit=()=>{const[a,b]=pad();V.z=Math.min(2,Math.max(V.w/W,V.h/H*.68,V.z));V.x=clampAxis(V.x,(V.w-a)/V.z,W);V.y=clampAxis(V.y,(V.h-b)/V.z,H);dirty=true};
const zoom=(k,x=V.w/2,y=V.h/2)=>{const a=V.x+x/V.z,b=V.y+y/V.z;V.z=Math.min(2,Math.max(V.w/W,V.h/H*.68,V.z*k));V.x=a-x/V.z;V.y=b-y/V.z;limit()};
const pos=s=>moving(s)?along(wayOf(s),s.dist):{x:here(s)[0],y:here(s)[1],ang:0};
const spots=()=>{const n={};return S.ships.map(s=>{const p={...pos(s)};if(s.at>=0){const k=n[s.at]=(n[s.at]||0)+1;p.x+=(k-1)%3*34*(p.x>W/2?-1:1);p.y+=((k-1)/3|0)*26}return p})};
const centre=p=>{const[a,b]=pad();V.x=p.x-(V.w-a)/V.z/2;V.y=p.y-(V.h-b)/V.z/2;limit()};
const near=p=>{const[a,b]=pad(),x=(p.x-V.x)*V.z,y=(p.y-V.y)*V.z;if(x<60||y<130||x>V.w-a-60||y>V.h-b-(sheet?45:130))centre(p)};
function line(w,d,col){const a=along(w,d);cx.beginPath();cx.moveTo(a.x,a.y);for(let i=a.i;i<w.p.length;i++)cx.lineTo(...w.p[i]);cx.strokeStyle=col;cx.lineWidth=2.6/V.z;cx.setLineDash([1,8/V.z]);cx.lineCap="round";cx.stroke();cx.setLineDash([])}
function paint(now){const r=cv.width/V.w,z=V.z*r,A=V.x-100,B=V.x+V.w/V.z+100,D=V.y-40,E=V.y+V.h/V.z+120,on=(x,y)=>x>A&&x<B&&y>D&&y<E,s=ship(),still=calm.matches;
 cx.setTransform(1,0,0,1,0,0);const gr=cx.createLinearGradient(0,0,cv.width*.4,cv.height);gr.addColorStop(0,"#23838d");gr.addColorStop(1,"#11596a");cx.fillStyle=gr;cx.fillRect(0,0,cv.width,cv.height);
 cx.setTransform(z,0,0,z,-V.x*z,-V.y*z);cx.lineJoin="round";cx.lineCap="round";
 for(const[w,c]of[[64,"#2b8b95"],[34,"#5fb3b0"]]){cx.lineWidth=w;cx.strokeStyle=c;cx.stroke(L)}
 // Winter: Packeis im Norden bremst die Schiffe
 if(iceOn()){const g=cx.createLinearGradient(0,ICE_Y-140,0,ICE_Y);g.addColorStop(0,month()===11?"#e8f6f855":"#eef9fbb0");g.addColorStop(1,"#eef9fb00");cx.fillStyle=g;cx.fillRect(-1400,-1400,4900,ICE_Y+1400)}
 // Wellenkämme wölben sich in Windrichtung und laufen mit dem Wind
 const c=Math.cos(S.wind),q=Math.sin(S.wind),lay=[[],[],[]];waves.forEach(([x,y],i)=>{if(!on(x,y))return;const u=still?.5:(now/3600+i*.381)%1,k=(u-.5)*64;lay[Math.min(2,Math.sin(u*Math.PI)*3|0)].push([x+c*k,y+q*k])});
 lay.forEach((l,i)=>{cx.beginPath();for(const[x,y]of l)for(const[b,h]of[[0,13],[-10,8]]){const X=x+c*b,Y=y+q*b;cx.moveTo(X+q*h-c*5,Y-c*h-q*5);cx.quadraticCurveTo(X+c*8,Y+q*8,X-q*h-c*5,Y+c*h-q*5)}cx.strokeStyle=["#a8dfdc30","#a8dfdc70","#c3ece9b0"][i];cx.lineWidth=2.4;cx.stroke()});
 cx.lineWidth=13;cx.strokeStyle="#f3dc94";cx.stroke(L);cx.fillStyle="#d9b34c";cx.fill(L,"evenodd");cx.save();cx.clip(L,"evenodd");hills.forEach(([x,y,k],i)=>{cx.fillStyle=i%2?"#b9a445":"#a9a043";cx.beginPath();cx.ellipse(x,y,k,k*.5,0,0,7);cx.fill()});cx.restore();
 const st=s.route?s.route.stops:sheet&&tab===1&&draft[s.id];
 if(st)st.forEach((a,i)=>{const b=st[(i+1)%st.length];if(a.t!==b.t)line(way(a.t,b.t),0,"#f0b429")});
 if(moving(s))line(wayOf(s),s.dist,pv?"#ffffff77":"#fff");if(pv)line(pv,0,"#ffe08a");
 const bob=i=>still?0:Math.sin(now/600+i*2);
 for(const l of S.loot)if(on(l.x,l.y)){stamp(crate,l.x,l.y+bob(l.x)*2,1);}
 for(const[y,o,x,k,t]of scen)if(on(x,y))stamp(o,x,y,t>=0?.62+Math.min(.5,S.pop[t]/16000):k);
 for(const k of kontors()){const[,x,y]=T[k.at];if(on(x,y))stamp(pennant,x+30,y-34,1)}
 // Türme der Städte: ein Strich je Stufe, eingerüstet wenn im Bau
 S.tow?.forEach((w,i)=>{if(!w.lv&&!w.b)return;const[,x,y]=T[i];if(!on(x,y))return;const h=12+w.lv*7,tx=x-34,ty=y-20;cx.fillStyle=w.lv?"#7d7466":"#b9ad97";cx.fillRect(tx-5,ty-h,10,h);cx.fillStyle="#5b3a2a";cx.beginPath();cx.moveTo(tx-7,ty-h);cx.lineTo(tx,ty-h-9);cx.lineTo(tx+7,ty-h);cx.fill();
  if(w.b){cx.strokeStyle="#8a6a3a";cx.lineWidth=1.5;cx.strokeRect(tx-8,ty-h-2,16,h+2)}for(let k=0;k<w.lv;k++){cx.fillStyle="#f0b429";cx.fillRect(tx-2,ty-h+4+k*6,4,3)}});
 // Piratenverstecke: gefundene als Totenkopfhütte, gesuchte als Suchgebiet
 const nhunt=new Set(S.jobs.filter(j=>j.type==="nest").map(j=>j.nid));
 S.nests?.forEach(n=>{if(!n.found&&nhunt.has(n.id)&&n.hint){const h=n.hint;cx.fillStyle="#d8382a14";cx.strokeStyle="#d8382a";cx.lineWidth=2.5/V.z;cx.setLineDash([4/V.z,6/V.z]);cx.beginPath();cx.arc(h.x,h.y,230,0,7);cx.fill();cx.stroke();cx.setLineDash([]);
   cx.font=`700 ${15/V.z}px "Alegreya Sans",system-ui,sans-serif`;cx.textAlign="center";cx.fillStyle="#fff";cx.strokeStyle="#7a1d14";cx.lineWidth=4/V.z;cx.strokeText("Versteck: "+n.name,h.x,h.y);cx.fillText("Versteck: "+n.name,h.x,h.y)}
  if(!n.found||!on(n.x,n.y))return;cx.save();cx.translate(n.x,n.y);cx.fillStyle="#3b2b20";cx.beginPath();cx.moveTo(-16,4);cx.lineTo(-16,-10);cx.lineTo(0,-22);cx.lineTo(16,-10);cx.lineTo(16,4);cx.fill();
   cx.fillStyle="#e9e3d3";cx.beginPath();cx.arc(0,-8,6,0,7);cx.fill();cx.fillStyle="#111";cx.fillRect(-3,-10,2,2);cx.fillRect(1,-10,2,2);cx.strokeStyle="#111";cx.lineWidth=1.5;cx.beginPath();cx.moveTo(26,4);cx.lineTo(26,-30);cx.stroke();cx.fillStyle="#111";cx.fillRect(26,-30,14,9);
   cx.font='700 13px "Alegreya Sans",system-ui,sans-serif';cx.textAlign="center";cx.fillStyle="#fff";cx.strokeStyle="#111";cx.lineWidth=3;cx.strokeText(n.name,0,22);cx.fillText(n.name,0,22);cx.restore()});
 // Stürme
 for(const o of S.storms)if(on(o.x,o.y)){const r=o.r,a=still?0:now/900;cx.fillStyle="#1d2f3a44";cx.beginPath();cx.arc(o.x,o.y,r,0,7);cx.fill();cx.strokeStyle="#e6f2f499";cx.lineWidth=3;for(let i=0;i<3;i++){cx.beginPath();cx.arc(o.x,o.y,r*(.35+i*.22),a+i*2,a+i*2+2.2);cx.stroke()}}
 // Güte: über 100 goldener Schein, unter 100 trüber Schatten
 const aura=(v,p,k)=>{const g=plus(v);if(Math.abs(g)<8)return;const a=Math.min(1,Math.abs(g)/100),rr=(34+26*a)*k,gr=cx.createRadialGradient(p.x,p.y-14*k,4,p.x,p.y-14*k,rr);
  gr.addColorStop(0,g>0?`rgba(255,214,90,${.25+.5*a})`:`rgba(60,45,30,${.2+.35*a})`);gr.addColorStop(1,"rgba(0,0,0,0)");cx.fillStyle=gr;cx.beginPath();cx.arc(p.x,p.y-14*k,rr,0,7);cx.fill();
  if(g>=50&&!still){const t=now/400+p.x;cx.fillStyle="#fff6c8";for(let m=0;m<3;m++){const q=t+m*2.1;cx.globalAlpha=.5+.5*Math.sin(q*1.7);cx.fillRect(p.x+Math.cos(q)*rr*.7-1.5,p.y-14*k+Math.sin(q*1.3)*rr*.5-1.5,3,3)}cx.globalAlpha=1}};
 const boat=(o,p,k,i)=>{cx.save();cx.translate(p.x,p.y);cx.scale(Math.cos(p.ang)<-.01?-k:k,k);cx.rotate(bob(i)*.05);stamp(o,0,0);cx.restore()};
 const jolly=S.ships.filter(v=>v.jolly&&!v.lead);
 S.riv.forEach((v,i)=>{if(v.at<0){const p=pos(v);if(on(p.x,p.y)){aura(v,p,.55);boat(foe,p,.55,i);
  // Unter schwarzer Flagge: Stärke der Händler in der Nähe als Bomben
  const j=jolly.find(o=>{const q=pos(o);return Math.hypot(q.x-p.x,q.y-p.y)<320});if(j){const n=bombs(fleetStr(j),rstr(v));cx.font=`${13/V.z}px system-ui,sans-serif`;cx.textAlign="center";cx.fillText("💣".repeat(Math.floor(n))+(n%1?"½":""),p.x,p.y-48)}}}});
 const hunt=new Set(S.jobs.filter(j=>j.type==="jagd").map(j=>j.pid));
 // Gejagte Piraten: Suchgebiet aus den letzten Hinweisen
 S.pir.forEach(p=>{if(!hunt.has(p.id)||!p.hint)return;const h=p.hint;cx.fillStyle="#d8382a1c";cx.strokeStyle="#d8382a";cx.lineWidth=2.5/V.z;cx.setLineDash([10/V.z,7/V.z]);cx.beginPath();cx.arc(h.x,h.y,190,0,7);cx.fill();cx.stroke();cx.setLineDash([]);
  cx.font=`700 ${15/V.z}px "Alegreya Sans",system-ui,sans-serif`;cx.textAlign="center";cx.fillStyle="#fff";cx.strokeStyle="#7a1d14";cx.lineWidth=4/V.z;cx.strokeText("Suchgebiet: "+p.name,h.x,h.y);cx.fillText("Suchgebiet: "+p.name,h.x,h.y)});
 S.pir.forEach((p,i)=>{if(!on(p.x,p.y)||!sighted(p))return;if(hunt.has(p.id)){cx.strokeStyle="#d8382a";cx.lineWidth=3/V.z;cx.setLineDash([6/V.z,5/V.z]);cx.beginPath();cx.arc(p.x,p.y-14,40,0,7);cx.stroke();cx.setLineDash([])}aura(p,p,.82);boat(rogue,{x:p.x,y:p.y,ang:p.ang||0},.82,i+30)});
 const P=spots();S.ships.forEach((v,i)=>{if(v.lead&&v.at<0){P[i].x-=26;P[i].y+=16}aura(v,P[i],BS[v.k]);if(i===cur){cx.strokeStyle="#f0b429";cx.lineWidth=3;cx.beginPath();cx.ellipse(P[i].x,P[i].y+10,38*BS[v.k],13*BS[v.k],0,0,7);cx.stroke()}boat(boats[v.k],P[i],BS[v.k],i+9)});
 cx.setTransform(r,0,0,r,0,0);
 if(mark){const x=(mark[0]-V.x)*V.z,y=(mark[1]-V.y)*V.z;cx.strokeStyle="#ffe08a";cx.lineWidth=3;cx.beginPath();cx.arc(x,y,11,0,7);cx.moveTo(x-4,y-4);cx.lineTo(x+4,y+4);cx.moveTo(x+4,y-4);cx.lineTo(x-4,y+4);cx.stroke()}
 // Ortsschilder in fester Größe, Überlappungen fallen weg
 cx.font='700 13px "Alegreya Sans",system-ui,sans-serif';cx.textAlign="center";cx.textBaseline="middle";const used=[],sel=sheet?view:-1;
 const order=T.map((_,i)=>i).sort((a,b)=>(b===sel)-(a===sel)||(b===s.at)-(a===s.at)||(b===s.to)-(a===s.to));
 for(const i of order){const[n0,x,y]=T[i],cnt=S.ships.filter(v=>v.at===i).length,n=(i===HOME?"🏠 ":"")+n0+(ICY.includes(i)?" ❄":"")+(cnt?"  ⚓"+cnt:""),w=cx.measureText(n).width+12,a=(x-V.x)*V.z-w/2,b=(y-V.y)*V.z+4;if(a+w<0||b<-25||a>V.w||b>V.h||used.some(u=>a<u[0]+u[2]+3&&u[0]<a+w+3&&Math.abs(u[1]-b)<22))continue;used.push([a,b,w]);
  const own=S.ships.some(v=>v.at===i)||S.jobs.some(j=>dest(j)===i);cx.fillStyle=i===sel?"#b92f1d":own?"#f0b429":"#fff";cx.beginPath();cx.roundRect(a,b,w,19,5);cx.fill();cx.fillStyle=i===sel?"#fff":"#10272d";cx.fillText(n,a+w/2,b+10)}
 const bs=Math.min(1,.62+V.z*.4);
 T.forEach(([,x,y],i)=>{const u=urgent(i);if(!u)return;const a=(x-V.x)*V.z,b=(y-72-V.y)*V.z-18*bs;if(a<-20||a>V.w+20||b<-20||b>V.h+20)return;const c=u.d>0?"#b92f1d":"#1d6b74";cx.save();cx.translate(a,b);cx.scale(bs,bs);
  cx.fillStyle=c;cx.beginPath();cx.moveTo(-7,14);cx.lineTo(0,25);cx.lineTo(7,14);cx.fill();cx.beginPath();cx.arc(0,0,18,0,7);cx.fill();cx.fillStyle="#fff";cx.beginPath();cx.arc(0,0,15,0,7);cx.fill();stamp(gIcon[u.g],-11,-11,.92);
  cx.fillStyle=c;cx.strokeStyle="#fff";cx.lineWidth=2;cx.beginPath();cx.arc(15,-11,8.5,0,7);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(15,-11+4*u.d);cx.lineTo(15,-11-4*u.d);cx.moveTo(11.5,-11-.5*u.d);cx.lineTo(15,-11-4*u.d);cx.lineTo(18.5,-11-.5*u.d);cx.stroke();cx.restore()});
 // Ring füllt sich beim langen Drücken
 if(hold){const u=Math.min(1,(now-hold.t-90)/(HOLD-90));if(u>0){cx.lineWidth=6;cx.strokeStyle="#0c414c88";cx.beginPath();cx.arc(hold.x,hold.y,36,0,7);cx.stroke();cx.strokeStyle="#f0b429";cx.beginPath();cx.arc(hold.x,hold.y,36,-1.57,-1.57+u*6.283);cx.stroke()}}}
