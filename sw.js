const CACHE_NAME='snow-coffee-bet-v2_2';
const ASSETS=['./','./index.html','./manifest.json'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS))); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k))))); });
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(caches.match(e.request).then(res=>res||fetch(e.request).then(fres=>{
    const copy=fres.clone(); caches.open(CACHE_NAME).then(c=>c.put(e.request, copy)); return fres;
  }).catch(()=>caches.match('./index.html'))));
});