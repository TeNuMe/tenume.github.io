/* TeMeNu-TV — service worker cache-first para la app; la telemetría HLS va a la red */
const CACHE = "temenu-tv-v4";
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "vendor/hls.light.min.js",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "logos/estrellas.png","logos/aztecauno.png","logos/canal5.png","logos/azteca7.png",
  "logos/imagen.png","logos/once.png","logos/canal22.png","logos/mexiquense.png",
  "logos/canal44.png","logos/adn40.png","logos/milenio.png","logos/espn.png",
  "logos/chavo.png","logos/nickjr.png","logos/bitme.png"
];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET") return;
  const url=new URL(req.url);
  if(url.origin!==location.origin) return;            // streams y CDN: red directa
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const hit=await cache.match(req,{ignoreSearch:true});
    if(hit) return hit;
    try{
      const res=await fetch(req);
      if(res.ok && res.type==="basic") cache.put(req,res.clone());
      return res;
    }catch(err){
      return (await cache.match("index.html")) || new Response("Sin conexión",{status:503});
    }
  })());
});
