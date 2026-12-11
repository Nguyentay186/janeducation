const C='jed-ae963797';const A=["./", "./index.html", "./logo.png", "./manifest.webmanifest", "./app-192.png", "./app-512.png", "./app-180.png", "./autocad.js?v=eeaa92e2cc", "./revit.js?v=bbb72ca0cc", "./solidworks.js?v=bf61ebe908", "./civil3d.js?v=63111bde65", "./msproject.js?v=6e41a62e6d", "./excel.js?v=f8a9f87834", "./acrobat.js?v=591dff8212", "./kct.js?v=a8e939220a", "./si.js?v=313b33ce04", "./nihongo.html?v=5f8f8e76ce", "./english.html?v=2b7b9c27e6"];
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
