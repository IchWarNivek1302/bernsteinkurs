// Offline-Speicher für die installierte App: erst Netz, bei Funkloch aus dem Speicher.
// Bei neuen Dateien VERSION erhöhen, dann wird der alte Speicher gelöscht.
// Bilder: Ordner mit Namen, siehe img/
const PIC={"karte/orte":"dorf hafen mauerstadt grossstadt flussstadt schneestadt heimat nest","karte/schiffe":"schnigge kogge holk kraweel karacke ewer kaperjolle orlog windlaeufer kriegsholk pirat",
 "karte/meer":"fass kiste truhe pelz bernstein eisberg1 eisberg2 eisberg3 schollen","schiffe/deck":"deck4 deck6 deck8 deck12 deck16 deck20 deck24 deck30 w0 w1 w2 w3 w4 w5 w6 w7","karte/boden":"see wiese","schiffe/seite":"schnigge kogge holk kraweel karacke ewer kaperjolle hulk orlog windlaeufer kriegsholk pirat meister",
 "schiffe/kampf":"k0 k1 k2 k3 pirat kriegsholk sinkt feuer spritzer explosion kugel kette brandtopf",
 "stadt/bau":"bau1 bau2 bau3 baum bauplatz faesser gras gras_r kai kai_r karren mauer mauer_ecke pflaster pflaster_r tanne turm_holz turm_stein wasser wasser_r",
 "stadt/gasse":"anker bank banner brennholz bretter heuwagen laterne netze poller ruderboot saecke st_fisch st_gemuese st_tuch ziegel ziehbrunnen",
 "stadt/geb":"bad brunnen kirche kontor kontor_gold kran lager leuchtturm markt pfand rathaus schenke schule tor werft zunft",
 "stadt/haus":"brauerei haus_back haus_blau haus_creme haus_fach haus_ocker haus_rot kate muehle patrizier raeucherei saege schmiede weberei werkstatt ziegelei",
 "stadt/land":"birken bruecke_holz bruecke_stein fels gemuese hanf hof holz kuehe obst schafe steg teich wegweiser wein weizen",
 "stadt/werk":"bernstein boettcher gerber gold hering imker kaese kuerschner lehm met metzger mine pech salz schneider seiler",
 "stadt/schnee":"bau_bau1 bau_bau2 bau_bau3 bau_baum bau_bauplatz bau_faesser bau_gras bau_gras_r bau_kai bau_kai_r bau_karren bau_mauer bau_mauer_ecke bau_pflaster bau_pflaster_r bau_tanne bau_turm_holz bau_turm_stein bau_wasser bau_wasser_r gasse_anker gasse_bank gasse_banner gasse_brennholz gasse_bretter gasse_heuwagen gasse_laterne gasse_netze gasse_poller gasse_ruderboot gasse_saecke gasse_st_fisch gasse_st_gemuese gasse_st_tuch gasse_ziegel gasse_ziehbrunnen geb_bad geb_brunnen geb_kirche geb_kontor geb_kontor_gold geb_kran geb_lager geb_leuchtturm geb_markt geb_pfand geb_rathaus geb_schenke geb_schule geb_tor geb_werft geb_zunft haus_brauerei haus_haus_back haus_haus_blau haus_haus_creme haus_haus_fach haus_haus_ocker haus_haus_rot haus_kate haus_muehle haus_patrizier haus_raeucherei haus_saege haus_schmiede haus_weberei haus_werkstatt haus_ziegelei land_birken land_bruecke_holz land_bruecke_stein land_fels land_gemuese land_hanf land_hof land_holz land_kuehe land_obst land_schafe land_steg land_teich land_wegweiser land_wein land_weizen werk_bernstein werk_boettcher werk_gerber werk_gold werk_hering werk_imker werk_kaese werk_kuerschner werk_lehm werk_met werk_metzger werk_mine werk_pech werk_salz werk_schneider werk_seiler",
 "stadt/leute":"bauer bettler dame fischer gaensemagd haendler junge magd marktfrau matrose moench ratsherr schmied traeger wache zimmermann",
 "stadt/turm":"t1 t2 t3 t4 t5 w_t1 w_t2 w_t3 w_t4 w_t5",
 "stadt/mauer":"ecke_n ecke_o ecke_s ecke_w gang luecke m_a m_b mturm pal_a pal_b pal_ecke pal_tor tor_a tor_b tuer w_ecke_n w_ecke_o w_ecke_s w_ecke_w w_gang w_luecke w_m_a w_m_b w_mturm w_pal_a w_pal_b w_pal_ecke w_pal_tor w_tor_a w_tor_b w_tuer",
 "stadt/baum":"apfel birke bluehbusch buche busch eiche fels fichte h_apfel h_birke h_bluehbusch h_buche h_busch h_eiche h_fels h_fichte h_hecke h_kiefer h_kirsche h_linde h_schilf h_stumpf h_tanne_k h_weide hecke kiefer kirsche linde schilf stumpf tanne_k w_apfel w_birke w_bluehbusch w_buche w_busch w_eiche w_fels w_fichte w_hecke w_kiefer w_kirsche w_linde w_schilf w_stumpf w_tanne_k w_weide weide",
 "stadt/winter2":"blau creme eck fischer kate ocker rot schmal",
 "stadt/boden":"eis gras kai kai_stein pflaster pflaster_w planken sand schnee wasser weg",
 "stadt/winter":"w_gras w_gras_r w_haus_back w_haus_blau w_haus_creme w_haus_fach w_haus_ocker w_haus_rot w_kate w_kirche w_kontor w_patrizier w_pflaster w_pflaster_r w_rathaus w_schenke w_tanne w_wasser w_wasser_r"};
const VERSION="bk-22",FILES=["./","index.html","style.css","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","img/map.webp",
 ...Object.entries(PIC).flatMap(([d,n])=>n.split(" ").map(x=>`img/${d}/${x}.webp`)),
 ...["world","logic","state","icons","art","mapview","texts","controls","city","panels","battle","main"].map(n=>`js/${n}.js`)];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 e.respondWith(fetch(r).then(res=>{if(res.ok&&(new URL(r.url).origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):Response.error()))))});
