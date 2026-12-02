const cacheName="a-midi-public-v1";
const files=["./", "index.html", "manifest.webmanifest", "assets/icon-192.png", "assets/icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("a-midi-")&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET"||!event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).catch(error=>{
    if(event.request.mode==="navigate") return caches.match(new URL("index.html",self.registration.scope).href);
    throw error;
  })));
});
