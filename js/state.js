// Gemeinsamer Zustand der Oberfläche und Speichern
const $=i=>document.getElementById(i),f=n=>Math.round(n).toLocaleString("de-DE"),calm=matchMedia("(prefers-reduced-motion:reduce)");
const MON=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],date=t=>{t=Math.floor(t)+60;return`${t%30+1}. ${MON[(t/30|0)%12]}`};
// view: angetippte Stadt, mark: markierter Punkt auf See, pv: Vorschau des Wegs
let cur=0,target=1,tab=0,q=5,speed=0,last=1,dirty=true,saved=null,down=false,draft={},day=-1,sheet=false,view=-1,mark=null,pv=null;
const ship=()=>S.ships[cur]||S.ships[cur=0];
const save=()=>{saved=JSON.stringify(S);try{localStorage.setItem("bernsteinkurs",saved)}catch{}};
