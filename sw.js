const V = '8246f4fbb1', SHELL = ["./","index.html","style.css","data.js","media.js","foods.js","rig.js","store.js","conta.js","nuvem.js","app.js","instalar.js","manifest.webmanifest","icones/192.png","icones/180.png","videos/abdutora.jpg","videos/adutora.jpg","videos/afundo-halter.jpg","videos/agachamento-livre.jpg","videos/agachamento-smith.jpg","videos/barra-fixa.jpg","videos/bulgaro.jpg","videos/cadeira-flexora.jpg","videos/crossover.jpg","videos/crucifixo-halter.jpg","videos/crucifixo-inverso-halter.jpg","videos/crucifixo-inverso.jpg","videos/desenvolvimento-barra.jpg","videos/desenvolvimento-halter.jpg","videos/desenvolvimento-maquina.jpg","videos/elevacao-frontal.jpg","videos/elevacao-lateral-polia.jpg","videos/elevacao-lateral.jpg","videos/encolhimento.jpg","videos/face-pull.jpg","videos/hack.jpg","videos/hip-thrust.jpg","videos/leg-press.jpg","videos/mesa-flexora.jpg","videos/panturrilha-pe.jpg","videos/paralelas.jpg","videos/pulldown-reto.jpg","videos/pullover-halter.jpg","videos/puxada-frente.jpg","videos/remada-baixa.jpg","videos/remada-curvada.jpg","videos/remada-maquina.jpg","videos/remada-unilateral.jpg","videos/rosca-alternada.jpg","videos/rosca-direta.jpg","videos/rosca-martelo.jpg","videos/rosca-polia.jpg","videos/rosca-scott.jpg","videos/stiff.jpg","videos/supino-barra.jpg","videos/supino-halter.jpg","videos/supino-inclinado-barra.jpg","videos/supino-inclinado-halter.jpg","videos/supino-maquina.jpg","videos/terra.jpg","videos/triceps-coice.jpg","videos/triceps-corda.jpg","videos/triceps-frances.jpg","videos/triceps-testa.jpg"], C = 'app-' + V, VID = 'videos-1', FONT = 'fontes-1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => ![C, VID, FONT, 'copia-1'].includes(n)).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// O celular pede vídeos em pedaços: guardamos o arquivo inteiro e devolvemos o trecho pedido
const part = async (r, range) => {
  const m = /bytes=(\d*)-(\d*)/.exec(range || ''); if (!m) return r;
  const b = await r.arrayBuffer(), n = b.byteLength, s = m[1] ? +m[1] : n - +m[2], t = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (s > t) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  return new Response(b.slice(s, t + 1), { status: 206, headers: { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${s}-${t}/${n}`, 'Content-Length': String(t - s + 1) } });
};
const video = async q => { const c = await caches.open(VID); let r = await c.match(q.url); if (!r) { r = await fetch(q.url); if (r.status !== 200) return r; await c.put(q.url, r.clone()).catch(() => {}); } return part(r, q.headers.get('range')); };
const font = async q => { const c = await caches.open(FONT), h = await c.match(q.url); if (h) return h; const r = await fetch(q); if (r.ok || r.type === 'opaque') c.put(q.url, r.clone()).catch(() => {}); return r; };
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return e.respondWith(font(q));
  if (u.origin !== location.origin) return;
  if (u.pathname.endsWith('.mp4')) return e.respondWith(video(q));
  if (q.mode === 'navigate') return e.respondWith(fetch(q).catch(() => caches.open(C).then(c => c.match('index.html'))));
  e.respondWith(caches.open(C).then(c => c.match(q, { ignoreSearch: true })).then(r => r || fetch(q)));
});
