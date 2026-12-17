const version='grok-live-v4'
self.addEventListener('install',e=>e.waitUntil((async()=>{
const c=await caches.open(version)
await c.addAll(['./','./tablet.html','./app.js','./motion.css','./cast.js','./api.js','./qr.js','./equipo.html','./manifest.webmanifest','./192.png','./512.png'])
await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const k of await caches.keys())if(k.startsWith('grok-demo-')||k==='grok-live-v1'||k==='grok-live-v2'||k==='grok-live-v3')await caches.delete(k)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))})
