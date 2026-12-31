const C='quiz-v1',F='https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap';
const FILES=['./','index.html','manifest.webmanifest','quran-uthmani.txt','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(FILES);
 try{const res=await fetch(F);const css=await res.clone().text();await c.put(F,res);await c.addAll([...css.matchAll(/url\((https:[^)]+)\)/g)].map(x=>x[1]))}catch(err){}
 self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request))));
