const version='grok-demo-v3'
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./tablet.html','./app.js','./motion.css','./entrada.png','./manifest.webmanifest','./192.png','./512.png']))))
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))})
