const CACHE_NAME = "smarty-market-v1";

const ARCHIVOS_CACHE = [
  "/",
  "/index.html",
  "/favicon.svg",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-512-maskable.png",
  "/apple-touch-icon.png",
];

// Instalación
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ARCHIVOS_CACHE);
    }),
  );

  self.skipWaiting();
});

// Activación
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((nombres) => {
      return Promise.all(
        nombres
          .filter((nombre) => nombre !== CACHE_NAME)
          .map((nombre) => caches.delete(nombre)),
      );
    }),
  );

  self.clients.claim();
});

// Consultar recursos almacenados
self.addEventListener("fetch", (event) => {
  const solicitud = event.request;

  if (
    solicitud.method !== "GET" ||
    new URL(solicitud.url).origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith(
    fetch(solicitud)
      .then((respuesta) => {
        if (respuesta.ok) {
          const copia = respuesta.clone();

          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(solicitud, copia))
            .catch((error) => {
              console.error("Error al guardar el recurso en caché:", error);
            });
        }

        return respuesta;
      })
      .catch(async () => {
        const almacenada = await caches.match(solicitud);

        if (almacenada) {
          return almacenada;
        }

        if (solicitud.mode === "navigate") {
          return caches.match("/index.html");
        }

        return new Response("Recurso no disponible sin conexión", {
          status: 503,
          headers: { "Content-Type": "text/plain" },
        });
      }),
  );
});
