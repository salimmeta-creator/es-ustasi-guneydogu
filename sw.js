// Çevrimdışı çalışma: önce önbellek, arka planda güncelleme.
const NAME='es-guneydogu-v1';
const FILES=[
 "./",
 "manifest.webmanifest",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "fonts/barlow-condensed-latin-600-normal.woff2",
 "fonts/barlow-condensed-latin-700-normal.woff2",
 "fonts/barlow-condensed-latin-ext-600-normal.woff2",
 "fonts/barlow-condensed-latin-ext-700-normal.woff2",
 "fonts/barlow-latin-400-normal.woff2",
 "fonts/barlow-latin-500-normal.woff2",
 "fonts/barlow-latin-600-normal.woff2",
 "fonts/barlow-latin-700-normal.woff2",
 "fonts/barlow-latin-ext-400-normal.woff2",
 "fonts/barlow-latin-ext-500-normal.woff2",
 "fonts/barlow-latin-ext-600-normal.woff2",
 "fonts/barlow-latin-ext-700-normal.woff2"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('es-guneydogu-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 const key=r.mode==='navigate'?'./':r;
 const net=caches.open(NAME).then(async c=>{const x=await fetch(r);if(x.ok)await c.put(key,x.clone());return x});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(NAME).then(c=>c.match(key)).then(x=>x||net))});
