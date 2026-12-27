const CACHE='xarji-v1';
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.add('xarji.html')));
});
self.addEventListener('fetch',e=>{
  if(!new URL(e.request.url).pathname.endsWith('/xarji.html'))return;
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put('xarji.html',copy))}
      return r;
    }).catch(()=>caches.match('xarji.html'))
  );
});
