// Service worker : met en cache les fichiers pour le hors-ligne et l'installation PWA.
const CACHE='meca-v44';
const FILES=['./','./index.html','./manifest.json','./favicon.ico','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-192.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./icons/favicon-32.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>
    Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;   // ne jamais intercepter/cacher les non-GET
  // stratégie : réseau d'abord, puis cache en secours (hors-ligne)
  e.respondWith(
    fetch(e.request)
      .then(resp=>{
        // on ne met en cache que les réponses valides (évite de cacher des 404/erreurs)
        if(resp.ok){
          const copy=resp.clone();
          caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});
        }
        return resp;
      })
      .catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html')))
  );
});
