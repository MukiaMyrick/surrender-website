const CACHE='surrender-accountability-v1';
const ASSETS=['./accountability-partner.html','./accountability-reminders.js','./accountability-manifest.webmanifest','./accountability-icon.svg','./style.css'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('surrender-accountability-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const u=new URL(event.request.url);if(event.request.method!=='GET'||u.origin!==self.location.origin)return;if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).catch(()=>caches.match('./accountability-partner.html')));return}event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)))});
