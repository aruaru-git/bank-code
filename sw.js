// 通信できるときは最新を取得して保存し、できないときは保存分を返す
const NAME='bank-v1';
self.addEventListener('install',e=>e.waitUntil(
  caches.open(NAME).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith((async()=>{
    const cache=await caches.open(NAME);
    try{
      const res=await fetch(e.request);
      if(res.ok) await cache.put(e.request.url,res.clone()).catch(()=>{});
      return res;
    }catch(err){
      const hit=await cache.match(e.request.url,{ignoreSearch:true});
      if(hit) return hit;
      throw err;
    }
  })());
});
