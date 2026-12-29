const V='dziennik-5';
const SHELL=['./','index.html','style.css','dane.js','roznicowanie.js','przesiew.js','app.js','manifest.webmanifest','vendor/qrcode.js','img/ikona.svg','img/ikona-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dziennik-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const big=/\/(vendor|fonts)\//.test(e.request.url);
  const put=r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r};
  e.respondWith(big?caches.match(e.request).then(r=>r||fetch(e.request).then(put)):fetch(e.request).then(put).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
