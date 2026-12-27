const root=self.registration.scope, prefix='adhdme-studio-'+root+'-', key=prefix+'7eb8924594c4';
const files=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(p=>new URL(p,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(key);await c.addAll(files);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const id of await caches.keys())if(id.startsWith(prefix)&&id!==key)await caches.delete(id);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);url.search='';url.hash='';
 const id=url.href===root?files[0]:url.href;
 if(!files.includes(id))return;
 event.respondWith((async()=>{const c=await caches.open(key);return await c.match(id)||fetch(event.request)})())
});