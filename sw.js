const V='izh-ramadhan-v3',CORE=['./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/icon-180.png','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.concat('./index.html').map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  /* Halaman utama: ambil dari jaringan dulu agar selalu versi HTML terbaru; cadangan dari cache saat offline */
  if(r.mode==='navigate'||/(^|\/)(index\.html)?$/.test(u.pathname)){e.respondWith(fetch(r.url,{cache:'no-store'}).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put('./index.html',c));return n}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(r,c));return n}).catch(()=>Response.error())));return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>{const f=fetch(r).then(n=>{c.put(r,n.clone());return n}).catch(()=>h);return h||f})))}});
