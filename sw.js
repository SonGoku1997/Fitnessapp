/* Hybrid – Service Worker: App offline verfügbar. Version a6ee92f68e */
const CACHE='hybriddna-a6ee92f68e';
const CORE=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "datenschutz.html"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hybriddna-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),base=self.registration.scope;if(u.origin!==location.origin)return;
 const p=u.origin+u.pathname,key=p===base?'./':p.startsWith(base)?p.slice(base.length):'';if(!CORE.includes(key))return;const url=new URL(key,base).href;
 e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(url);
  const net=fetch(new Request(r,{cache:'no-cache'})).then(res=>{if(res&&res.ok&&!res.redirected)c.put(url,res.clone());return res}).catch(()=>hit||Response.error());
  if(hit)e.waitUntil(net.catch(()=>{}));return hit||net}))});
