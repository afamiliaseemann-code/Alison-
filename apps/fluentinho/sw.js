// Rede primeiro, cache como reserva: online você sempre vê a última versão; offline o app abre.
const CACHE = 'fluentinho-v1';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'assets/img/icone-192.png',
  'assets/fonts/fredoka.woff2', 'assets/fonts/nunito-sans.woff2', 'assets/img/oi.webp', 'assets/img/pensando.webp', 'assets/img/susto.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('fluentinho-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function buscar(pedido) {
  const cache = await caches.open(CACHE);
  try {
    // Pede o arquivo inteiro: resposta parcial (206) não pode ir para o cache.
    const r = await fetch(pedido.headers.has('range') ? pedido.url : pedido);
    if (r.status === 200) await cache.put(pedido.url, r.clone());
    return r;
  } catch (erro) {
    const salvo = await cache.match(pedido.url, { ignoreSearch: true });
    if (salvo) return salvo;
    if (pedido.mode === 'navigate') return cache.match('index.html');
    throw erro;
  }
}

// O Safari só toca áudio se o pedido por trecho receber um trecho.
async function responder(pedido) {
  const r = await buscar(pedido);
  const trecho = /^bytes=(\d+)-(\d*)$/.exec(pedido.headers.get('range') || '');
  if (!trecho || r.status !== 200) return r;
  const dados = await r.arrayBuffer();
  const ini = +trecho[1], fim = Math.min(trecho[2] ? +trecho[2] : Infinity, dados.byteLength - 1);
  return new Response(dados.slice(ini, fim + 1), { status: 206, headers: {
    'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Range': `bytes ${ini}-${fim}/${dados.byteLength}`,
    'Content-Length': String(fim - ini + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) {
    e.respondWith(responder(e.request));
  }
});
