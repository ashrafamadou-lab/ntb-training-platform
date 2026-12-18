/* Novarea Training Platform — coque hors ligne. Les données (Supabase) ne sont jamais mises en cache. */
const CACHE='ntb-shell-v2';
const SHELL=['/','/style.css','/app.js','/logo.png','/manifest.json','/icon-192.png','/icon-512.png',
'/fonts/inter-latin-400-normal.woff2','/fonts/inter-latin-500-normal.woff2','/fonts/inter-latin-600-normal.woff2','/fonts/inter-latin-700-normal.woff2','/fonts/manrope-latin-700-normal.woff2','/fonts/manrope-latin-800-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;           // Supabase et CDN : réseau seul
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));}return res;})
    .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('/'):Response.error()))));  // réseau d'abord, cache si hors ligne
});

/* Rappels de séance (notifications push) */
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{};}catch(x){d={title:'Novarea Training',body:e.data?e.data.text():''};}
  e.waitUntil(self.registration.showNotification(d.title||'Novarea Training',{body:d.body||'',icon:'/icon-192.png',badge:'/icon-192.png',tag:d.tag||'ntb',renotify:true,requireInteraction:true,vibrate:[200,100,200],data:{url:d.url||'/#mon'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'/#mon';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus' in c){c.navigate&&c.navigate(url).catch(()=>{});return c.focus();}}
    return self.clients.openWindow(url);}));
});
