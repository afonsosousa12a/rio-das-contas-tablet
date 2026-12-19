const CACHE='rio-contas-offline-transfer-v2';
const ASSETS=['./','./index.html','./tablet.css?v=2','./tablet.js?v=2','./manifest.webmanifest?v=2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rio-contas-offline-transfer-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{if(x.ok)caches.open(CACHE).then(c=>c.put(e.request,x.clone()));return x}).catch(()=>caches.match('./index.html'))))});
