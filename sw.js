// 選用：和 qingyu-toolbox.html 放同一資料夾，即可離線使用（CDN 函式庫／模型第一次用到後自動快取）
const C='qingyu-single-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add('./').catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http')||r.headers.has('range'))return;
e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(r,{ignoreSearch:true});
const n=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone()).catch(()=>{});return x}).catch(()=>null);
if(h){e.waitUntil(n);return h}const x=await n;if(x)return x;if(r.mode==='navigate'){const d=await c.match('./');if(d)return d}return new Response('',{status:504})})())});
