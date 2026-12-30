/* Biology Quest : hors connexion. Fichier généré par scripts/sw.mjs. */
const CACHE = "biology-quest-7a896ca89040", FILES = ["./","./app-CczgkewF.js","./app-cormorant-garamond-latin-600-normal-BJ_2uknN.woff2","./app-poppins-latin-700-italic-C-aRG58P.woff2","./app-space-grotesk-latin-400-normal-DGs0U9aM.woff2","./app-space-grotesk-latin-600-normal-CZRRnQaJ.woff2","./app-style-BMCVE3Wk.css","./app.webmanifest","./favicon-32.png","./icon-180.png","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./maskable-192.png","./maskable-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((u) => new Request(u, { cache: "reload" }))))));
self.addEventListener("message", (e) => { if (e.data === "ouvrir") self.skipWaiting(); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("biology-quest-") && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => { const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true, cacheName: CACHE }).then((hit) => hit || fetch(r).catch(() => r.mode === "navigate" ? caches.match("./index.html") : Response.error()))); });
