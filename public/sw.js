/* Fanthron Service Worker: Seite lädt schnell und klappt auch mit schlechtem Netz.
   Seite und Skripte: erst Netz (immer aktuell), bei Funkloch aus dem Speicher.
   Schriften, Icons, Bilder: aus dem Speicher (ändern sich kaum). Bei Änderungen an Schriften/Icons VERSION erhöhen. */
const VERSION='fanthron-5';
const CORE=['/','/index.html','/abzeichen.js','/flamme.js','/lernen.js','/quiz.js','/team.js','/album.js','/compare.js','/secret-data.js','/secret.js','/manifest.json','/fonts/archivo-latin.woff2','/fonts/inter-latin.woff2','/icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
 const stat=/\/(fonts|icons)\/|\.(png|woff2)$/.test(u.pathname);
 if(stat){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c));return res})));return}
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('/'))))});
