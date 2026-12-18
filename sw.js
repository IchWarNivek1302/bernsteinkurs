// Offline-Speicher für die installierte App: erst Netz, bei Funkloch aus dem Speicher.
// Bei neuen Dateien VERSION erhöhen, dann wird der alte Speicher gelöscht.
const VERSION="bk-11",FILES=["./","index.html","style.css","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","img/map.webp",
 ...["world","logic","state","icons","art","mapview","texts","controls","city","panels","battle","main"].map(n=>`js/${n}.js`)];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 e.respondWith(fetch(r).then(res=>{if(res.ok&&(new URL(r.url).origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):Response.error()))))});
