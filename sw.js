/* FinControl — service worker: deixa o app abrir offline (RNF02) e instalável.
   Troque a versão de CACHE a cada publicação para os celulares baixarem os arquivos novos. */
const CACHE = "fincontrol-v3";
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

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(APP)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/* Arquivos do app: rede primeiro (sempre a versão mais nova) e cache quando estiver offline.
   Fontes do Google: cache primeiro, pois não mudam. Qualquer outra coisa passa direto. */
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
      if (fonte && salvo) return salvo;
      try {
        const r = await fetch(req);
        if (r.ok || r.type === "opaque") c.put(req, r.clone());
        return r;
      } catch (err) {
        if (salvo) return salvo;
        throw err;
      }
    }),
  );
});
