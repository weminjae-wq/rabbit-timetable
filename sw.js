// 인터넷이 없어도 열리도록 앱 파일과 글꼴을 보관한다
const C='rabbit-v1',SHELL=['./','manifest.webmanifest','icon-192.png','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('rabbit-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=(req,res)=>{if(res.ok||res.type==='opaque'){const x=res.clone();return caches.open(C).then(c=>c.put(req,x)).then(()=>res)}return res};
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>keep(e.request,x))));
  else if(u.origin===location.origin){const k=e.request.mode==='navigate'?'./':e.request;e.respondWith(fetch(e.request).then(x=>keep(k,x)).catch(()=>caches.match(k)))}
});
