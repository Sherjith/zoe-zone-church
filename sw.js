// Fresh files when online, saved copies when offline
const C='zoe-2',FILES=["./","app.js","style.css","content.json","church-data.json","manifest.webmanifest","icon-192.png","icon-512.png","fonts/anek-tamil-latin-400-normal.woff2","fonts/anek-tamil-latin-500-normal.woff2","fonts/anek-tamil-latin-700-normal.woff2","fonts/anek-tamil-latin-800-normal.woff2","fonts/anek-tamil-tamil-400-normal.woff2","fonts/anek-tamil-tamil-500-normal.woff2","fonts/anek-tamil-tamil-700-normal.woff2","fonts/anek-tamil-tamil-800-normal.woff2","fonts/noto-serif-tamil-latin-600-normal.woff2","fonts/noto-serif-tamil-tamil-600-normal.woff2"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),k=e.request.mode==='navigate'?'./':e.request,old=await c.match(k);
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(k,r.clone());return r});e.waitUntil(net.catch(()=>{}));
  if(!old)return net;return Promise.race([net.then(r=>r.ok?r:old),new Promise(r=>setTimeout(()=>r(old),4000))]).catch(()=>old)})())});
