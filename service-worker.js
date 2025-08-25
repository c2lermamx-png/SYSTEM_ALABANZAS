const CACHE = 'alabanzas-cache-v1';
const ASSETS = [
  "index.html",
  "app.js",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "songs/a-voces.png",
  "songs/al-senor-mientras-viva.png",
  "songs/aleluya-gloria-aleluya.png",
  "songs/alma-misionera.png",
  "songs/andando-de-tu-mano.png",
  "songs/bajeo.png",
  "songs/con-estas-ofrendas.png",
  "songs/de-do.png",
  "songs/de-las-madrinas.png",
  "songs/de-mejia.png",
  "songs/de-poncho.png",
  "songs/de-re.png",
  "songs/esto-que-te-doy.png",
  "songs/hemos-entregado.png",
  "songs/hoy-en-oracion.png",
  "songs/hoy-jesus.png",
  "songs/juvenil-aleluya.png",
  "songs/mi-canto-es-de-alegria.png",
  "songs/popular-gloria.png",
  "songs/popular-santo.png",
  "songs/popular-stp.png",
  "songs/que-alegria-es-venir.png",
  "songs/que-calle-la-vida.png",
  "songs/rapidito-cordero.png",
  "songs/rapidito-stp.png",
  "songs/ritmico-gloria.png",
  "songs/ritmico-stp.png",
  "songs/solemne-bm.png",
  "songs/soy-pecador.png",
  "songs/te-presentamos-el-vino-y-el-pan.png",
  "songs/venimos-hoy-a-tu-altar.png",
  "songs/vienen-con-alegria.png"
];


self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    ))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request))
  );
});
