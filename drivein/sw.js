const C='faruit-drivein-shell-1',F=['./','index.html','app.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/version\.json|app\.bin/.test(u.pathname))return;
 e.respondWith((async()=>{const c=await caches.open(C);try{const r=await Promise.race([fetch(e.request),new Promise((_,n)=>setTimeout(n,5000))]);if(r.ok)c.put(e.request,r.clone());return r}catch(x){return(await c.match(e.request,{ignoreSearch:true}))||(await c.match('./'))||Response.error()}})())});
