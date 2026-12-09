// Zoé : fonctionnement hors ligne
const VERSION='zoe-v39';
const CORE=['./','index.html','manifest.webmanifest','tome1.json','tome2.json','tome3.json','tome4.json','plan.json','bible/index.json','icons/icon-192.png','icons/icon-512.png','supabase.js','confidentialite.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=='zoe-bible').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('push',e=>{let d={};try{d=e.data.json();}catch(x){d={title:'Zoé',body:e.data?e.data.text():'Ta lettre du jour t’attend.'};}
  e.waitUntil(self.registration.showNotification(d.title||'Zoé',{body:d.body||'',icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:d.tag||'zoe',data:{url:d.url||'./#today'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'./#today';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w){w.navigate(u).catch(()=>{});return w.focus();}}return clients.openWindow(u);}));});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.hostname.endsWith('goatcounter.com')||url.hostname==='gc.zgo.at')return; // statistiques : jamais en cache
  if(url.hostname.endsWith('supabase.co'))return; // comptes et sauvegarde : toujours en direct
  if(url.search.indexOf('code=')>=0)return; // retour de connexion
  if(url.pathname.endsWith('/audio/playlist.json'))return; // laisser passer : facultatif
  // pages et code de l'app : réseau d'abord, pour toujours avoir la dernière version ; le cache sert hors ligne
  const fresh=req.mode==='navigate'||url.pathname.endsWith('.html')||url.pathname.endsWith('/')||url.pathname.endsWith('sw.js')||url.pathname.endsWith('supabase.js');
  if(fresh&&url.origin===location.origin){
    e.respondWith(fetch(req,{cache:'no-store'}).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put(req,copy));}return res;}).catch(()=>caches.match(req).then(h=>h||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>{
    const net=fetch(req).then(res=>{if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(VERSION).then(c=>c.put(req,copy));}return res;}).catch(()=>hit);
    return hit||net;
  }));
});
