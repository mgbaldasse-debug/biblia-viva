// abre rápido e funciona com internet fraca; sempre tenta a versão nova primeiro no código
const V='biblia-viva-e67accd422';
const ARQ=["./", "css/app.css", "css/dock.css", "css/letra.css", "css/plano.css", "css/ranking.css", "entrada.css", "entrada.js", "firebase.js", "icon-192.png", "index.html", "js/acessos.js", "js/app.js", "js/avatares.js", "js/bichos.js", "js/bichos2.js", "js/bichos3.js", "js/busca.js", "js/cenas.js", "js/chat.js", "js/corrida.js", "js/dados.js", "js/desliza.js", "js/devocionais.js", "js/devocional.js", "js/dock.js", "js/estante.js", "js/etapas.js", "js/figuras.js", "js/grupo.js", "js/jogos.js", "js/jornada.js", "js/levar.js", "js/mapa.js", "js/milagres.js", "js/palco.js", "js/panorama.js", "js/plano.js", "js/recados.js", "js/repertorio.js", "js/vitral.js", "manifest.webmanifest", "nuvem.css", "nuvem.js", "data/livros.json", "data/jogos.json", "data/pessoas.json", "data/plano.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('biblia-viva-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('versao.txt'))return;
  const guarda=r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r};
  if(u.pathname.includes('/data/'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(guarda)));
  else e.respondWith(fetch(e.request,{cache:'no-cache'}).then(guarda).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
