const C='recettes-v5',F=['./','index.html','manifest.json','icon.png','https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
const U=F.map(f=>new URL(f,self.location).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(U.map(u=>new Request(u,{cache:'reload',mode:'cors'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(U.includes(e.request.url))e.respondWith(caches.match(e.request.url).then(r=>r||fetch(e.request)))});
