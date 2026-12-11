/* Hybrid – Service Worker: App offline verfügbar. Version e3ed9ce1f3 */
const CACHE='hybriddna-e3ed9ce1f3';
const CORE=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hybriddna-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(new Request(r,{cache:'no-cache'})).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>hit||Response.error());
  if(hit)e.waitUntil(net.catch(()=>{}));return hit||net}))});
