// Offline-Speicher für die installierte App: erst Netz, bei Funkloch aus dem Speicher.
// Bei neuen Dateien VERSION erhöhen, dann wird der alte Speicher gelöscht.
// Bilder: Ordner mit Namen, siehe img/
const PIC={"karte/orte":"dorf hafen mauerstadt grossstadt flussstadt schneestadt heimat nest","karte/schiffe":"schnigge kogge holk kraweel karacke ewer kaperjolle orlog windlaeufer kriegsholk pirat",
 "karte/meer":"fass kiste truhe pelz bernstein eisberg1 eisberg2 eisberg3 schollen","schiffe/deck":"deck4 deck6 deck8 deck12 deck16 deck20 deck24 deck30 w0 w1 w2 w3 w4 w5 w6 w7","karte/boden":"see wiese","schiffe/seite":"schnigge kogge holk kraweel karacke ewer kaperjolle hulk orlog windlaeufer kriegsholk pirat meister",
 "schiffe/kampf":"k0 k1 k2 k3 pirat kriegsholk sinkt feuer spritzer explosion kugel kette brandtopf"};
const VERSION="bk-15",FILES=["./","index.html","style.css","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","img/map.webp",
 ...Object.entries(PIC).flatMap(([d,n])=>n.split(" ").map(x=>`img/${d}/${x}.webp`)),
 ...["world","logic","state","icons","art","mapview","texts","controls","city","panels","battle","main"].map(n=>`js/${n}.js`)];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 e.respondWith(fetch(r).then(res=>{if(res.ok&&(new URL(r.url).origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):Response.error()))))});
