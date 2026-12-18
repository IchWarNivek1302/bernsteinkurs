// Gemeinsamer Zustand der Oberfläche und Speichern
const $=i=>document.getElementById(i),f=n=>Math.round(n).toLocaleString("de-DE"),calm=matchMedia("(prefers-reduced-motion:reduce)");
const MON=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],date=t=>{t=Math.floor(t)+60;return`${t%30+1}. ${MON[(t/30|0)%12]}`};
// mode: Blatt zeigt Stadt (view), Schiff oder Kontorbuch; part: Handelspartner im Markt ("s<id>", "k" oder "x<id>" zum Umladen)
let cur=0,target=1,mode="town",tab="markt",q=5,speed=0,last=1,dirty=true,saved=null,down=false,draft={},day=-1,sheet=false,view=-1,mark=null,pv=null,part="",enc=[];
const ship=()=>S.ships[cur]||S.ships[cur=0];
const save=()=>{saved=JSON.stringify(S);try{localStorage.setItem("bernsteinkurs",saved)}catch{}};
