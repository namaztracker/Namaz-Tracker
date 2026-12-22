const C='namaz-18b',F=['./','index.html','cities.js','themes.js','duas.js','guide.js','voice.js','voice-ur.js','jummah.js','leaflet.js','verses.js','ur.js','privacy.html','review.html','jummah.json','manifest.webmanifest','icon-192.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Newest version when online, the saved one when offline.
addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.endsWith('.apk')||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
