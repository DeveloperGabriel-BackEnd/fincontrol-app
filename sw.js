/* FinControl — service worker: app instalável, offline (RNF02) e atualização controlada.

   COMO PUBLICAR UMA NOVA VERSÃO
   1. Aumente VERSAO (ex.: "1.1.0" → "1.2.0") e escreva o que mudou em NOVIDADES.
   2. Publique (publicar/atualizar-pasta.sh + git push).
   Os apps instalados detectam a nova versão, baixam tudo em segundo plano e mostram
   o aviso "Nova versão disponível". A troca só acontece quando o usuário toca em Atualizar. */
const VERSAO = "1.2.0";
const NOVIDADES = "Nova tela de Configurações (engrenagem no topo do Início).";
const CACHE = "fincontrol-" + VERSAO;
const APP = [
  "./",
  "./index.html",
  "./instalar.html",
  "./html/dashboard.html",
  "./css/dashboard.css",
  "./js/dashboard.js",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.ico",
];

/* Baixa todos os arquivos da versão nova (ignorando o cache HTTP) e fica esperando. */
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(APP.map((u) => new Request(u, { cache: "reload" })))),
  );
});

/* Ao assumir: apaga as versões antigas. */
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("fincontrol-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/* Mensagens do app: pedir a versão e aplicar a atualização. */
self.addEventListener("message", (e) => {
  if (e.data === "ATUALIZAR") self.skipWaiting();
  if (e.data === "VERSAO" && e.ports[0]) e.ports[0].postMessage({ versao: VERSAO, novidades: NOVIDADES });
});

/* Arquivos do app e fontes: cache primeiro (a versão fica estável até o usuário atualizar).
   O que não estiver no cache vem da rede e é guardado. Outras origens passam direto. */
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const proprio = url.origin === location.origin;
  const fonte = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!proprio && !fonte) return;
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const salvo = await c.match(req, { ignoreSearch: proprio });
      if (salvo) return salvo;
      const r = await fetch(req);
      if (r.ok || r.type === "opaque") c.put(req, r.clone());
      return r;
    }),
  );
});
