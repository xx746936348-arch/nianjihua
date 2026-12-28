const V='year-plan-121c5fb1b5',F=['./','index.html','art.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('year-plan-')&&x!==V&&x!=='year-plan-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open('year-plan-fonts').then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}));
if(u.origin!==location.origin)return;
e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))});
