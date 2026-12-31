const C='festa-3';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  const req=e.request,u=new URL(req.url);
  if(req.method!=='GET'||u.origin!==self.location.origin||req.headers.has('range'))return;
  const doc=req.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
  e.respondWith((async()=>{
    try{const r=await fetch(doc?new Request(req.url,{cache:'no-store'}):req);
      if(r&&r.status===200){const k=r.clone();caches.open(C).then(c=>c.put(req,k))}return r;
    }catch(err){const m=await caches.match(req,{ignoreSearch:true});if(m)return m;throw err}
  })());
});
