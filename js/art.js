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
