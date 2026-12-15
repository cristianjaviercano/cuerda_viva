// Service worker de CuerdaViva!: permite instalar la app y usarla sin conexión.
// Estrategia: red primero (siempre la versión más reciente) y, si no hay señal, la copia guardada.
// Las rutas /api/ (perfiles y composiciones) nunca se guardan en caché.
// Al agregar un archivo a js/ hay que listarlo aquí (la auditoría lo verifica) y subir CACHE_VERSION.
const CACHE_VERSION = 'cuerdaviva-v2';

const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/css/style.css',
  '/data/cancionero_digital.json',
  '/js/app.js',
  '/js/audio-engine.js',
  '/js/chords-db.js',
  '/js/circle-of-fifths.js',
  '/js/circle-view.js',
  '/js/composer-db.js',
  '/js/composer-studio.js',
  '/js/credits.js',
  '/js/curriculum-db.js',
  '/js/fretboard-route.js',
  '/js/fretboard.js',
  '/js/glossary.js',
  '/js/guitar-3d.js',
  '/js/item-analysis.js',
  '/js/keyner-rhythms.js',
  '/js/music-theory.js',
  '/js/pdf-exporter.js',
  '/js/pedagogy.js',
  '/js/pitch-detector.js',
  '/js/practice-metrics.js',
  '/js/pwa.js',
  '/js/rhythm-trainer.js',
  '/js/skill-drills.js',
  '/js/song-studio.js',
  '/js/songs-db.js',
  '/js/spaced-repetition.js',
  '/js/tab-player.js',
  '/js/tabs-db.js',
  '/js/user-store.js',
  '/assets/img/guitar_hands_numbering.jpg',
  '/assets/img/guitar_parts_diagram.jpg',
  '/assets/img/guitar_posture_styles.jpg',
  '/assets/img/keyner_numeric_fretboard.jpg',
  '/assets/icons/apple-touch-icon.png',
  '/assets/icons/favicon-32.png',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/assets/icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    try {
      const fresh = await fetch(req);
      if (fresh.ok && fresh.type === 'basic') cache.put(req, fresh.clone());
      return fresh;
    } catch (err) {
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) return cached;
      if (req.mode === 'navigate') {
        const shell = await cache.match('/index.html');
        if (shell) return shell;
      }
      throw err;
    }
  })());
});
