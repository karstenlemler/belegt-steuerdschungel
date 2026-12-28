const PREFIX='belegt-karte-v2-', CACHE=PREFIX+'99049daba46dec1';
const assets=['./','./index.html','./manifest.webmanifest','./spiel.bin','./icon-180.png','./icon-192.png','./icon-512.png'];
const urls=assets.map(path=>new URL(path,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(CACHE);
 await store.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith(PREFIX)&&id!==CACHE)await caches.delete(id);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);url.search='';url.hash='';
 if(!urls.includes(url.href))return;
 event.respondWith((async()=>{const store=await caches.open(CACHE);return await store.match(url.href)||fetch(event.request)})());
});
