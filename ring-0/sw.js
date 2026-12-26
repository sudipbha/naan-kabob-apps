const prefix='ringzero-arcade-shell-';
const cacheName=prefix+'114';
const root=new URL('./',self.location).href;
const assets=['./','manifest.webmanifest','packet-180.png','packet-192.png','packet-512.png'].map(x=>new URL(x,root).href);
self.addEventListener('install',ev=>ev.waitUntil((async()=>{let c=await caches.open(cacheName);await c.addAll(assets);await self.skipWaiting()})()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{for(let name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('fetch',ev=>{
 let u=new URL(ev.request.url);
 if(ev.request.method!=='GET'||!u.href.startsWith(root))return;
 let page=ev.request.mode==='navigate'&&(u.pathname===new URL(root).pathname||u.pathname===new URL('index.html',root).pathname);
 if(!page&&!assets.includes(u.href))return;
 ev.respondWith((async()=>{
  const cache=await caches.open(cacheName),key=page?root:u.href;
  try{const response=await fetch(ev.request,{cache:'no-cache'});if(response.ok&&!response.redirected){try{await cache.put(key,response.clone())}catch{}return response}return (await cache.match(key))||response}
  catch{return (await cache.match(key))||Response.error()}
 })())
})