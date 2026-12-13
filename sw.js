const PREFIX='tree-weight-pwa-';
const CACHE=PREFIX+'0.4.1';
const root=new URL('./',self.registration.scope).href;
const files=['manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,root).href);
async function clean(r){if(!r.ok)throw new Error('HTTP '+r.status);return new Response(await r.blob(),{status:r.status,headers:{'Content-Type':r.headers.get('Content-Type')||'text/html; charset=utf-8'}});}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.put(root,await clean(await fetch(root,{cache:'reload'})));await c.addAll(files.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(root))return;if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);try{return await clean(await fetch(root));}catch(err){return (await c.match(root))||new Response('Offline cache unavailable',{status:503});}})());}else if(files.includes(r.url)){e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r);})());}});
