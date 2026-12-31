// Service worker (version web) : met en cache le jeu pour le hors-ligne et l'installation PWA.
// L'APK n'enregistre pas ce service worker (jeu embarqué, mis à jour par paquets).
const CACHE='meca-v52';
const FILES=['./','./index.html','./manifest.json','./capacitor.js','./favicon.ico','./icons/icon-192.png','./icons/icon-512.png',
  './icons/maskable-192.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./icons/favicon-32.png',
  './fonts/fredoka-latin-500-normal.woff2','./fonts/fredoka-latin-600-normal.woff2','./fonts/fredoka-latin-700-normal.woff2',
  './sons/accident.mp3','./sons/aiguillage.mp3','./sons/arrivee-gare.mp3','./sons/butoir.mp3','./sons/echec.mp3','./sons/erreur.mp3','./sons/gomme.mp3','./sons/niveau-debloque.mp3','./sons/rail-pose.mp3','./sons/rail-tourne.mp3','./sons/roues.mp3','./sons/sifflet-depart.mp3','./sons/victoire.mp3','./sons/wagon-accroche.mp3','./sons/musique/musique-automne.mp3','./sons/musique/musique-desert.mp3','./sons/musique/musique-hiver.mp3','./sons/musique/musique-nuit.mp3','./sons/musique/musique-printemps.mp3'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate',e=>{
  // toutes les applis de Chris partagent la même adresse : on ne supprime que les anciens caches de ce jeu
  e.waitUntil(caches.keys().then(keys=>
    Promise.all(keys.filter(k=>k.startsWith('meca-')&&k!==CACHE).map(k=>caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin)return;               // GitHub, API… : réseau seul
  if(url.pathname.endsWith('/version.json'))return;     // numéro de version : toujours le réseau
  // réseau d'abord, cache en secours (hors-ligne)
  e.respondWith(
    fetch(e.request)
      .then(resp=>{
        if(resp.ok){const copy=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});}
        return resp;
      })
      .catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html')))
  );
});
