// Zeichnungen: Küsten, Bäume, Städte, Schiffe
/* Karte */
const cv=$("cv"),cx=cv.getContext("2d"),V={x:0,y:0,z:1,w:1,h:1};
const L=new Path2D();LAND.forEach(p=>{p.forEach(([x,y],i)=>i?L.lineTo(x,y):L.moveTo(x,y));L.closePath()});
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const spot=(m,far)=>{for(let k=0;k<400;k++){const x=rnd()*(W+900)-450,y=rnd()*(H+1100)-550;if([[0,0],[m,0],[-m,0],[0,m],[0,-m]].every(([a,b])=>isLand(x+a,y+b))&&T.every(t=>Math.hypot((x-t[1])*.8,y-t[2]+20)>far))return[x,y]}};
const waves=[];
for(let i=0;i<1500&&waves.length<170;i++){const x=rnd()*W,y=rnd()*H;if(openSea[(y/C|0)*NX+(x/C|0)]&&waves.every(w=>Math.hypot(w[0]-x,w[1]-y)>62))waves.push([x,y])}
const sprite=(svg,x,y,w,h)=>{const o={x,y,w,h,c:null},im=new Image;im.onload=()=>{const c=document.createElement("canvas");c.width=w*3;c.height=h*3;c.getContext("2d").drawImage(im,0,0,w*3,h*3);o.c=c;dirty=true};im.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*3}" height="${h*3}" viewBox="${x} ${y} ${w} ${h}">${svg}</svg>`);return o};
const stamp=(s,x,y,k=1)=>{if(s.c)cx.drawImage(s.c,x+s.x*k,y+s.y*k,s.w*k,s.h*k)};
const tree=sprite(`<ellipse cx="7" cy="2" rx="17" ry="5" fill="#0003"/><path d="M-2 0h4v-9h-4z" fill="#5c3b22"/><path d="M0-48C5-32 13-18 15-7Q0-1-15-7C-13-18-5-32 0-48Z" fill="#3f6b36"/><path d="M0-48C5-32 13-18 15-7Q8-4 3-4Q6-24 0-48Z" fill="#28502c"/>`,-18,-50,44,60);
const rock=sprite(`<ellipse cx="10" cy="0" rx="62" ry="9" fill="#0002"/><path d="M-54 0Q-34-30-22-58L-10-50 4-84 20-60 30-66Q44-30 60 0Q0 10-54 0Z" fill="#8f9a94"/><path d="M4-84 20-60 30-66Q44-30 60 0Q40 6 14 6Q22-30 4-84Z" fill="#66746f"/><path d="M4-84-10-50 0-54 8-46 14-56 20-60Z" fill="#fff"/>`,-58,-88,134,102);
const house=(x,y,w,h,c)=>`<path d="M${x} ${y}v${-h}l${w/2} ${-w*.7}l${w/2} ${w*.7}v${h}z" fill="${c}"/><path d="M${x+w/2} ${y}v${-h-w*.7}l${w/2} ${w*.7}v${h}z" fill="#0002"/><path d="M${x-3} ${y-h+2}l${w/2+3} ${-w*.7-4}l${w/2+3} ${w*.7+4}" stroke="#8e2415" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M${x+w/2-3} ${y}v-10h6v10z" fill="#3b2418"/><path d="M${x+w/2-3} ${y-h+1}h6v7h-6z" fill="#ffe08a"/>`;
const towns=[0,1,2,3,4,5].map(i=>sprite(`<ellipse cx="6" cy="1" rx="52" ry="8" fill="#0003"/>${i%2?`<path d="M-10-28V-70H14V-28Z" fill="#b5654a"/><path d="M2-28V-70H14V-28Z" fill="#0002"/><path d="M-13-70V-82H-6V-76H-1V-82H5V-76H10V-82H17V-70Z" fill="#8e4630"/>`:`<path d="M-7-58L2-${88+i*4}L11-58Z" fill="#54717a"/><path d="M-7-28V-60H11V-28Z" fill="#e9e3d3"/><path d="M2-28V-60H11V-28Z" fill="#0002"/>`}${house(-44,0,26,22+i%2*8,["#e0894f","#f4ead2","#d8694a"][i%3])}${house(20,0,25,24+i%3*4,["#f4ead2","#e0894f","#b9c9c4"][i%3])}${house(-16,0,30,18+i%3*5,["#d8694a","#f1cf7a","#b9c9c4"][i%3])}`,-50,-112,112,124));
const hull=(a,b,fl="#f0b429")=>`<path d="M-40 12Q0 24 40 12" stroke="#bfe6e2" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-34-10Q-30 14-14 15H16Q31 12 36-14L24-8H-22Z" fill="#7a4526"/><path d="M-32-1Q0 7 33-3" stroke="#4d2915" stroke-width="3" fill="none"/><path d="M-37-20h16v12h-13z" fill="#93572f"/><path d="M0-8V-66" stroke="#3b2418" stroke-width="4"/><path d="M-22-58H22Q30-38 23-18Q0-10-21-18Q-14-38-22-58Z" fill="${a}"/><path d="M-8-58H8Q15-36 8-14Q0-13-8-14Q-1-36-8-58Z" fill="${b}"/><path d="M0-66l17 5-17 5z" fill="${fl}"/>`;
const boats=KINDS.map(k=>sprite(hull("#fff",k[4]),-44,-70,88,92)),foe=sprite(hull("#3a4f55","#5d767d"),-44,-70,88,92),BS=KINDS.map(k=>Math.min(1.2,.45+Math.sqrt(k[1])/30));
const rogue=sprite(hull("#2b2b2e","#111114","#d8382a")+`<circle cx="0" cy="-38" r="7" fill="#e9e3d3"/><path d="M-3-37h2v2h-2zM1-37h2v2h-2z" fill="#111"/><path d="M-6-28L6-24M6-28L-6-24" stroke="#e9e3d3" stroke-width="2"/>`,-44,-70,88,92);
const pennant=sprite(`<path d="M0 0V-34" stroke="#3b2418" stroke-width="3"/><path d="M1-34H24L18-27L24-20H1Z" fill="#f0b429" stroke="#8a5a1d" stroke-width="1.500"/>`,-3,-36,30,38);
const crate=sprite(`<path d="M-20 8Q0 15 20 8" stroke="#bfe6e2" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="rotate(-9)"><path d="M-13-13H13V9H-13Z" fill="#a8703d"/><path d="M0-13H13V9H0Z" fill="#8a5a33"/><path d="M-13-13H13V9H-13ZM-13-6H13M-13 2H13" fill="none" stroke="#5f3a1d" stroke-width="2"/></g><path d="M4-13V-28" stroke="#5f3a1d" stroke-width="2"/><path d="M4-28L17-24L4-19Z" fill="#f0b429"/>`,-24,-32,48,48);
const gIcon=ICON.map(x=>sprite(x,0,0,24,24));
// Bilder aus img/ (freigestellte Sprites). pic lädt einmal, picDraw zeichnet mit Anker (Standard: unten Mitte).
const PICS={};
const pic=p=>PICS[p]||(PICS[p]=Object.assign(new Image(),{onload:()=>dirty=true,src:`img/${p}.webp`}));
const picOk=p=>{const i=pic(p);return i.complete&&i.naturalWidth>0};
// Schiffe in 5 Ansichten (img/karte/schiffe/r/<name>_<v>): 0 rechts, 1 rechts unten, 2 zum Betrachter, 3 rechts oben weg, 4 Heck.
// Aus dem Kurswinkel (Bildschirm, y nach unten) wird Ansicht, Spiegeln und der Rest-Winkel für sanftes Drehen.
const SVIEW=[[0,0],[1,0],[2,0],[1,1],[0,1],[3,1],[4,0],[3,0]];
const shipView=a=>{const t=((a%6.2832)+6.2832)%6.2832/(Math.PI/4),s=Math.round(t)%8;return[...SVIEW[s],(t-Math.round(t))*Math.PI/4]};
function picDraw(c,p,x,y,w,ax=.5,ay=1){const i=pic(p);if(!i.complete||!i.naturalWidth)return false;const h=w*i.naturalHeight/i.naturalWidth;c.drawImage(i,x-w*ax,y-h*ay,w,h);return true}
// Schiffsbilder je Typ (Reihenfolge wie KINDS)
const SHIPIMG=["schnigge","kogge","holk","kraweel","karacke","ewer","kaperjolle","hulk","orlog","windlaeufer","kriegsholk"];
const MAPSHIP=["schnigge","kogge","holk","kraweel","karacke","ewer","kaperjolle","holk","orlog","windlaeufer","kriegsholk"];
// Ort auf der Karte nach Größe und Lage
const townImg=i=>i===HOME?"heimat":ICY.includes(i)?"schneestadt":[19,20,21].includes(i)?"flussstadt":T[i][5]>=6000?"grossstadt":T[i][5]>=4400?"mauerstadt":T[i][5]>=3000?"hafen":"dorf";
// Treibgut: Bernstein, Pelz und Kostbares bekommen eigene Bilder
const lootImg=l=>l.rich?"truhe":/Bernstein/.test(G[l.g][0])?"bernstein":/Pelz/.test(G[l.g][0])?"pelz":l.g%2?"kiste":"fass";

// Drehbare Schiffe: orthografische Projektion, Bug auf +X, Höhe auf +Z.
// Anzahl Masten, Farbe, Rahsegel mit Kreuz, Lateiner, Heckaufbau, Breite, Stückpforten.
const HULL_MODELS={
 schnigge:[1,"linen",1,0,4,12,0],kogge:[1,"linen",1,0,12,16,0],holk:[2,"linen",1,0,15,17,3],
 kraweel:[3,"linen",0,1,7,13,2],karacke:[3,"linen",0,0,15,18,6],ewer:[1,"tan",0,0,3,14,0],
 kaperjolle:[1,"black",0,0,9,13,2],orlog:[3,"linen",1,0,12,17,7],windlaeufer:[3,"linen",0,0,9,13,3],
 kriegsholk:[3,"red",0,0,14,18,8],pirat:[3,"black",0,0,14,17,6]
};
const hullImages=new Map(),hullTurns=new WeakMap();
function easedCourse(owner,angle,now,still){
 const prev=hullTurns.get(owner);
 if(!still&&prev&&now>=prev.time&&now-prev.time<400){
  const delta=Math.atan2(Math.sin(angle-prev.a),Math.cos(angle-prev.a)),step=(now-prev.time)*.0038;
  angle=prev.a+Math.max(-step,Math.min(step,delta))
 }
 hullTurns.set(owner,{a:angle,time:now});return angle
}
function shipBanner(g,x,y,w){
 const lv=shipTier(g);if(!lv)return "";
 return `<g transform="translate(${x} ${y}) scale(${w/20})"><path d="M0 0H20V25L10 19 0 25Z" fill="${lv===4?"#842923":"#154457"}" stroke="#ffce65" stroke-width="1.5"/>${Array.from({length:lv},(_,i)=>`<path d="M4 ${6+i*4}l6 -3 6 3" fill="none" stroke="#ffdf82" stroke-width="2"/>`).join("")}</g>`
}
function drawHullView(ctx,name,angle,width,tier=0){
 const index=(Math.round(angle*36/Math.PI)%72+72)%72,scale=width>85?2:1,key=name+"/"+tier+"/"+index+"/"+scale;
 let img=hullImages.get(key);
 if(!img){
  img=document.createElement("canvas");img.width=144*scale;img.height=160*scale;
  const c=img.getContext("2d");c.scale(scale,scale);c.translate(68,115);
  projectHull(c,name,index*Math.PI/36,tier);
  if(hullImages.size>=160)hullImages.delete(hullImages.keys().next().value);
 }else hullImages.delete(key);
 hullImages.set(key,img);
 const k=width/110;ctx.drawImage(img,-68*k,-115*k,144*k,160*k)
}
function projectHull(c,name,angle,tier=0){
 const [masts,cloth,cross,lateen,castle,beam,guns]=HULL_MODELS[name]||HULL_MODELS.kogge;
 const tilt=.54,a=Math.atan2(Math.sin(angle)/tilt,Math.cos(angle)),co=Math.cos(a),si=Math.sin(a);
 const project=([x,y,z])=>[x*co-y*si,(x*si+y*co)*tilt-z*.88];
 const outline="#402918",rope="#483221",gold="#dbad60",black=cloth==="black",red=cloth==="red";
 const palette={linen:["#c4ac87","#ebddbc","#fff3d4"],red:["#712720","#a43c30","#cc6040"],black:["#1b2024","#373938","#50514c"],tan:["#865032","#ad7446","#ca9260"]}[cloth];
 c.lineJoin="round";c.lineCap="round";
 function path(points,fill=null,ink=outline,w=.85){
  c.beginPath();points.forEach((v,i)=>{const [x,y]=project(v);if(i)c.lineTo(x,y);else c.moveTo(x,y)});
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(ink){c.strokeStyle=ink;c.lineWidth=w;c.stroke()}
 }
 const line=(u,v,color=rope,w=.72)=>path([u,v],null,color,w);
 const ring=(scale,h)=>[[-46,-.57],[-30,-.91],[-5,-1],[19,-.9],[38,-.55],[52,0],[38,.55],[19,.9],[-5,1],[-30,.91],[-46,.57]].map(([x,y])=>[x*scale,y*beam*scale,h+Math.pow(Math.abs(x)/52,3)*7]);
 path(ring(1.09,-2),"#103b4555","#fff7da88",2);
 for(let j=0;j<4;j++){
  const lo=ring(.82+j*.045,j*3),hi=ring(.865+j*.045,j*3+3);
  for(let i=0;i<lo.length;i++){
   const k=(i+1)%lo.length;
   if((lo[k][0]-lo[i][0])*co-(lo[k][1]-lo[i][1])*si>0)continue;
   path([lo[i],lo[k],hi[k],hi[i]],["#56331f","#88532a","#996437","#b78649"][j],outline,.65)
  }
 }
 path(ring(1,12),"#cf9957",outline,1.4);
 for(let i=-8;i<=8;i+=4)line([-41,i,16],[36,i,15],"#986034",.6);
 path(ring(1,13),null,tier?"#ffdb68":gold,tier?2.8:1);
 if(tier>=2)path(ring(.96,6),null,"#116574",3);
 const side=co>0?1:-1;
 for(let j=0;j<guns;j++){
  const x=-29+57*(j+.5)/guns,y=side*beam*(.95-.00014*x*x);
  path([[x-2,y,7],[x+2,y,7],[x+2,y,11],[x-2,y,11]],"#231c15","#dda657",.55)
 }
 function tower(x,l,b,z,h){
  const top=[[x,-b,z+h],[x+l,-b,z+h],[x+l,b,z+h],[x,b,z+h]];
  for(let j=0;j<4;j++){
   const u=top[j],v=top[(j+1)%4];
   if((v[0]-u[0])*co-(v[1]-u[1])*si>0)continue;
   path([u,v,[v[0],v[1],z],[u[0],u[1],z]],j%2?"#794022":"#92572b");
   const n=Math.max(2,Math.round(Math.hypot(u[0]-v[0],u[1]-v[1])/4));
   for(let i=0;i<n;i++){
    const p=[u[0]+(v[0]-u[0])*i/n,u[1]+(v[1]-u[1])*i/n];
    line([...p,z],[...p,z+h+2],i%2?outline:gold,1.1)
   }
  }
  path(top,"#b68142",gold,1)
 }
 line([31,0,13],[63,0,29],outline,2.4);
 line([31,0,14],[63,0,30],gold,.7);
 if(tier>=2){
  line([56,0,26],[56,0,43],outline,1.8);
  path([[56,0,43],[39,1,39],[56,0,35]],tier===4?"#ffcf35":"#147984",outline,1)
 }
 const spars=masts===1?[[0,84,48]]:masts===2?[[-11,89,43],[24,63,31]]:[[-30,61,24],[-3,91,40],[26,68,31]];
 const pieces=[[-38,()=>tower(-46,17,beam*.65,16,castle+(tier>=3?7:0))],[38,()=>tower(31,11,beam*.42,16,castle*.42)]];
 for(const [x,h,b] of spars){
  const main=h>=84;
  pieces.push([x,()=>{
   const base=[x,0,13],peak=[x,0,h];
   line(base,peak,outline,3);line([x-1,0,13],[x-1,0,h],gold,.8);
   line(peak,[x<0?-45:51,0,19]);line([x,0,h-10],[x>0?62:-38,0,25]);
   for(const dir of [-1,1])for(const offset of [-8,-3,2])line([x,0,h-12],[x+offset,dir*beam*.8,14],"#443120cc",.65);
   if(main&&castle>8)tower(x-3,6,3,h-10,4);
   const flag=black?"#252423":red?"#efb03e":"#ae3426";
   path([peak,[x-7,1,h+1],[x-16,0,h-2],[x-7,1,h-4],[x,0,h-5]],flag,outline,.55);
   line([x,0,h-2],[x-9,1,h-1],black?"#eee3c5":"#ffe6a1",1);
   if(lateen||masts===3&&x===-30&&!red&&!black){
    line([x-15,0,h],[x+12,0,23],outline,2);
    path([[x-14,0,h-2],[x+9,0,25],[x-4,5,26],[x-15,1,30]],palette[1],outline,.9);
    if(main&&tier>=3)line([x-13,1,h-8],[x-13,1,31],tier===4?"#ffbf35":"#146479",3);
    line([x-12,0,h-6],[x-5,4,28],palette[0],1);return
   }
   function sail(top,depth,width,emblem){
    const sheet=(u,v)=>[x+width*(.32*u+.23*Math.sin(v*Math.PI)+.035*Math.cos(u*3)),width*u*(1-.12*v),top-depth*v-3*u*u*v];
    line(sheet(-.56,0),sheet(.56,0),outline,2.6);
    for(let i=0;i<8;i++){
     const u=-.5+i/8,v=u+.125,poly=[];
     for(let k=0;k<=6;k++)poly.push(sheet(u,k/6));
     for(let k=6;k>=0;k--)poly.push(sheet(v,k/6));
     path(poly,palette[i===0||i===7?0:i<4?2:1],"#51351e60",.45)
    }
    for(const u of [-.5,.5])path(Array.from({length:7},(_,i)=>sheet(u,i/6)),null,outline,.85);
    if(main&&tier>=3){
     for(const u of [-.42,.42])path(Array.from({length:7},(_,i)=>sheet(u,i/6)),null,tier===4?"#e99e18":"#146479",2.5);
    }
    if(main&&tier===4&&!emblem)path([[0,.18],[.24,.5],[0,.82],[-.24,.5]].map(([u,v])=>sheet(u,v)),"#a53626","#ffce55",1.6);
    if(emblem){
     const paint="#a53626";
     path([[-.07,.08],[.07,.08],[.05,.4],[.31,.35],[.31,.56],[.05,.52],[.08,.88],[-.08,.88],[-.05,.52],[-.31,.56],[-.31,.35],[-.05,.4]].map(([u,v])=>sheet(u,v)),paint,null)
    }
   }
   if(masts===3&&main){sail(h-10,18,b*.72,false);sail(h-31,34,b,!!cross)}
   else sail(h-11,h-33,b,!!cross)
  }])
 }
 pieces.sort((u,v)=>(u[0]-v[0])*si).forEach(([,draw])=>draw())
}
