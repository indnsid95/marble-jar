// Keeps the games working with no internet. Videos always come live from YouTube.
const C='marble-jar-3',FILES=['./','index.html','videos.json','manifest.webmanifest','icon-192.png','fonts/grandstander-800.woff2','fonts/lexend-400.woff2','fonts/lexend-600.woff2','config.json','voice.json',...'cat dog cow pig sheep rooster hen frog bird cricket'.split(' ').map(n=>'sounds/'+n+'.mp3')];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('marble-jar-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 // Big files carry their version in the address, so a saved copy is always right.
 if(new URL(e.request.url).searchParams.has('v')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(async c=>{for(const q of await c.keys())if(new URL(q.url).pathname===new URL(e.request.url).pathname)await c.delete(q);await c.put(e.request,k)}))}return r})));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
