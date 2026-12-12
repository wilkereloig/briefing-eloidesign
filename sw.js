// Sem internet, abre a última versão do que já foi visto. Tudo pela rede primeiro (versão nova aparece na hora); cache só sem rede.
// ponytail: cache só cresce com o que a pessoa visitou; trocar o nome do cache se um dia precisar limpar.
const C='eloi-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.hostname.endsWith('supabase.co'))return;
  const guarda=res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(C).then(k=>k.put(r,c))}return res};
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(guarda).catch(()=>caches.match(r,{ignoreSearch:false}).then(x=>x||caches.match(r,{ignoreSearch:true}))));return}
  e.respondWith(fetch(r).then(guarda).catch(()=>caches.match(r)));
});
