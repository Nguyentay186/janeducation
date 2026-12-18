const C='jed-a7f29cc0';const A=["./", "./index.html", "./logo.png", "./manifest.webmanifest", "./app-192.png", "./app-512.png", "./app-180.png", "./autocad.js?v=0869815daf", "./revit.js?v=2bfe09c945", "./solidworks.js?v=4256cc0f99", "./civil3d.js?v=ed65985843", "./msproject.js?v=fc9f1040c6", "./excel.js?v=49e8166591", "./acrobat.js?v=3d848e9afc", "./inventor.js?v=b9f7f77abc", "./catia.js?v=f8bce4ec9d", "./kct.js?v=d416916ca6", "./si.js?v=313b33ce04", "./nihongo.html?v=2954e061c4", "./english.html?v=5c7ee9ac07"];
// File có ?v=mã nội dung: nếu bản cũ trong máy cùng mã thì dùng lại, không tải lại
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);const ks=(await caches.keys()).filter(k=>k!==C);
 for(const u of A){let r=null;if(u.includes('?v='))for(const k of ks){r=await (await caches.open(k)).match(u);if(r)break}
  if(r)await c.put(u,r);else await c.add(new Request(u,{cache:'no-cache'}))}
 await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 const net=()=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&u.origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r});
 if(u.origin===location.origin&&u.searchParams.has('v')){e.respondWith(caches.match(e.request).then(r=>r||net()).catch(()=>caches.match(e.request,{ignoreSearch:true})));return}
 e.respondWith(net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
