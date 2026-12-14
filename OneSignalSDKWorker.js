importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
/* offline shell */
const CACHE="melting-tapes-v70";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./","index.html","manifest.json","icon-192.png","icon-512.png","feed.xml","api.json"])).catch(()=>{}));self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&new URL(e.request.url).origin===location.origin){
      const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});
    } return r;
  }).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))));
});
