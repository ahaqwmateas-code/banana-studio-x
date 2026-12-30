const CACHE='banana-studio-x-v3-arena';
const ASSETS=['./index.html','./app.js','./agent.js','./manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  // Network-first so app updates always load fresh assets
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(cc=>cc.put(e.request,cp));return r;})
    .catch(()=>caches.match(e.request).then(c=>c||caches.match('./index.html'))));
});
