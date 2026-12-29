/* İnternetsiz oynama: oyun bir kez açılınca telefonda saklanır.
   İnternet varsa her açılışta en yenisi alınır; yoksa ya da 3 saniyede gelmezse saklanan açılır. */
const DEPO='ilmek',DOSYA=['./','manifest.webmanifest','simge-180.png','simge-512.png'];
const taze=u=>fetch(u,{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected){const k=r.clone();try{await(await caches.open(DEPO)).put(u,k)}catch{}}return r});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(Promise.all(DOSYA.map(async u=>{if(!(await taze(u)).ok)throw Error(u)})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),kok=new URL('./',self.location).pathname;
  if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(kok))return;
  const ad=u.pathname.slice(kok.length),anahtar=ad===''||ad==='index.html'?'./':ad;
  if(!DOSYA.includes(anahtar))return;
  const ag=taze(anahtar);e.waitUntil(ag.catch(()=>{}));
  e.respondWith((async()=>{
    const eski=await(await caches.open(DEPO)).match(anahtar);
    if(!eski)return ag;
    return Promise.race([ag.then(r=>r.ok?r:eski,()=>eski),new Promise(c=>setTimeout(c,3000,eski))]);
  })());
});
