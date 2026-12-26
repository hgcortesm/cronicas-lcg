const C='cronicas-v230';
const IMG='lcg-img',DATA='lcg-data';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./haven.png','./titulo.png','./iconos/primer-jugador.png','./cabecera.jpg','./fondo.jpg','./tarjetas/victoria.jpg','./tarjetas/derrota.jpg','./tarjetas/abandono.jpg','./tarjetas/diario.jpg','./faq-es.json','./cartas-es.json','./esferas/liderazgo.png','./esferas/saber.png','./esferas/espiritu.png','./esferas/tactica.png','./esferas/comunidad.png','./esferas/bolson.png','./esferas/neutral.png','./esferas/ataque.png','./esferas/defensa.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==IMG&&k!==DATA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
    return;
  }
  if(u.hostname==='ringsdb.com'&&u.pathname.startsWith('/api/public/cards')){const key=u.origin+u.pathname;
    const net=()=>fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(DATA).then(c=>c.put(key,cp))}return res});
    e.respondWith(r.cache==='reload'?net().catch(()=>caches.match(key)):caches.match(key).then(m=>m||net()));return}
  const isImg=u.hostname==='ringsdb.com'&&u.pathname.startsWith('/bundles/cards/');
  const cacheFirst=isImg||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(cacheFirst){
    const store=isImg?IMG:C;
    e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(store).then(c=>c.put(r,cp))}return res});return m||net}));
  }
});
