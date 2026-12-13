const CACHE='intizar-schools-v1';
const CORE=['./','index.html','manifest.json','lib/xlsx.full.min.js','lib/html2canvas.min.js','lib/jspdf.umd.min.js','lib/pdf.min.js','lib/tesseract/tesseract.min.js','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin){e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));return}
  // أدوات قراءة PDF الكبيرة تُحفظ عند أول استخدام
  if(url.pathname.includes('/lib/')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return res})));return}
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
