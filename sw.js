const V='v1',P='pwa3|'+self.registration.scope+'|',C=P+V,F=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
const f=fetch(r).then(x=>{if(x&&x.ok){const y=x.clone();return caches.open(C).then(c=>c.put(r,y)).then(()=>x)}return x}).catch(()=>null);e.waitUntil(f);
const g=u=>caches.open(C).then(c=>c.match(u,{ignoreSearch:true}));
e.respondWith(g(r).then(m=>m||f.then(x=>x||g('index.html')).then(x=>x||g('./'))))});
