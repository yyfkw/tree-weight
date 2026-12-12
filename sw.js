const PREFIX='tree-weight-pwa-';
const CACHE=PREFIX+'0.4.0';
const scope=self.registration.scope;
const files=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||!r.url.startsWith(scope))return;if(r.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(files[1]))||fetch(r);})());}else if(files.includes(r.url)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(r))||fetch(r);})());}});
