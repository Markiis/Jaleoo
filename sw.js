const CACHE='jaleoo-local-3fedf2b42bc5'
const assets=['/local.html','/jaleoo-192.png','/jaleoo-512.png']
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('jaleoo-local-')&&key!==CACHE)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(u.origin!==location.origin||req.method!=='GET')return
 if(req.mode==='navigate'&&u.pathname==='/'&&!u.search){
  event.respondWith(fetch(req).catch(()=>Response.redirect(new URL('/local.html',location.origin).href)))
 }else if(assets.includes(u.pathname)){
  event.respondWith(fetch(req).catch(()=>caches.open(CACHE).then(c=>c.match(u.pathname))))
 }
})