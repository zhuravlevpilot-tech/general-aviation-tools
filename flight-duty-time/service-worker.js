const PREFIX='fdt381-'+self.registration.scope+'-';
const CACHE=PREFIX+'v9.4-20261230-r2'+'-analytics-v1';
const base=self.registration.scope;
const urls=['./','./index.html','./manifest.webmanifest','./aviation-analytics.js','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'].map(p=>new URL(p,base).href);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(urls.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||!req.url.startsWith(base))return;if(new URL(req.url).pathname.endsWith('/network-check.txt')||new URL(req.url).pathname.endsWith('/analytics-frame.html'))return;if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(new URL('./index.html',base).href))||fetch(req);})());return;}if(urls.includes(req.url))event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());});
