const version = '11e1d962c0665ddebd54848ef24404edfadc83cfe96aa1fc271ca319dfc34d7b'
const assets = [
  [
    "assets/MARD-LICENSE-C8jQq0gi.txt",
    "sha256-fOdz6J1q4JxsbqDS7CAmSPV/JaJZY0A5rqP1f5iV6X4="
  ],
  [
    "assets/convert.worker-OpjjiAbZ.js",
    "sha256-xb32ikx7hDc/QA8eKgcSPu+7R19beKIW68NLYuuqWlE="
  ],
  [
    "assets/home-C4SkvexH.js",
    "sha256-KuH36q1+KT8Ew1JPCVQIvaN7+yK4+K98Vdr5MSI0LKw="
  ],
  [
    "assets/home-Cvz0_nhH.css",
    "sha256-JLQIWJ3IlVl4kX3P0d8kotNKW8s0q6YWFp8bxhKnDSk="
  ],
  [
    "assets/html2canvas-BIwdGtNh.js",
    "sha256-fI8f1TojbA4PIMKf41VV7xJek2iNc8louARNxuR/K40="
  ],
  [
    "assets/index-DLHDTcWq.css",
    "sha256-p5a57Vi97S978+kR5qvdkZ5VuXMf7yR7MIOiQjJrwwM="
  ],
  [
    "assets/index-TsAWtMpm.js",
    "sha256-PRyJI07CPNHvH6+pUnAriWYPaCvvEbX66nbFRRV+src="
  ],
  [
    "assets/index.es-CLpqjFi0.js",
    "sha256-Wc7yuHEnj/DmZeLFLROw5BVu2UTvQcSzo5A8+jWHzI0="
  ],
  [
    "assets/native-DzCOqIlU.js",
    "sha256-OFpKcbjbEAkDf8jVyGTZaB7MTtLFx0YGkfPzn5gasWw="
  ],
  [
    "assets/patternPdf-C8sofyK4.js",
    "sha256-E/V+LBTf3T7k64qHVlhfs++8vQrnplRMDBlS/wpJ2/8="
  ],
  [
    "assets/purify.es-B_dfWLHp.js",
    "sha256-JfT/zzlPPJ2krMxgWEmmi+AuQVmbCgLBuhuIxg1EIo8="
  ],
  [
    "assets/style-fZr9RJlO.css",
    "sha256-fobOkBaNOevhTz19F3AavcLKbmJ/TgetJ1J9nqXDHqE="
  ],
  [
    "assets/style-m0o3a2rF.js",
    "sha256-i2oVaaqBeQGCRUZVLDRIoN+unHTGUCkSY3SkRfaALAw="
  ],
  [
    "beads-192.png",
    "sha256-OiefDPaTRciMyXTL21E7C9EtRRudcZRO8oYv5xtUshw="
  ],
  [
    "beads-512.png",
    "sha256-fPXPc5lW4L5kqKbFYlPw5u6pr5MJvSyVvrlClVcjTO0="
  ],
  [
    "beads.svg",
    "sha256-pqw3HaxsC86Oh4LQGcUkuE2uvEEJcunwQmNlB9ZT8qc="
  ],
  [
    "fonts/OFL.txt",
    "sha256-HAXGjDT5cIQVqtpR8X4bAJLSzqcJv0qUzTgRT55z19k="
  ],
  [
    "fonts/chart-sc.ttf",
    "sha256-UaI2IqkJ98cslNR7I9XKbwfKmj38Uzzn3rOrXXRYurw="
  ],
  [
    "fonts/workbench-sc.woff2",
    "sha256-aFt6TcWPvhQ8hoiiq2HyHnSC867AV5tiMhNvlt7DBrI="
  ],
  [
    "home.html",
    "sha256-9poi3jfU2Fh0liHvvoWgNEnadd3/ppRkhxsAOONONNg="
  ],
  [
    "index.html",
    "sha256-CcILb29furcv8tNUBqlDjGeWiGndEj/WyFM5QLnJwHA="
  ],
  [
    "manifest.webmanifest",
    "sha256-yhfGrxL80WaiHujDVnZhDbiS141ieem5CKjthQDfPBc="
  ],
  [
    "pixel-sky.svg",
    "sha256-6sQ/Nl+xtMEJZXe4yXvtYSmnzBHrik0PhrjqXlbu6KY="
  ],
  [
    "wasm-9284a043916d86a1764d/bead_wasm.js",
    "sha256-J7DolOehNCfAXYIIQPpJOc8uwfoJw+gu7st7XPllgXE="
  ],
  [
    "wasm-9284a043916d86a1764d/bead_wasm_bg.wasm",
    "sha256-gc647r8SxmeqNRBl/quTNB9lCtcCRVSt/9/EibjwbwI="
  ]
]
// The build supplies version and [relative path, integrity] pairs.
const scope = self.registration.scope
const prefix = 'pics2-beads:' + scope + ':'
const cacheName = prefix + version
const urls = new Map(assets.map(([path, integrity]) => [new URL(path, scope).href, integrity]))
const entry = new URL('index.html', scope).href

self.addEventListener('install', event => {
  // One atomic batch. A missing file or a response from another release fails installation.
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    try {
      await cache.addAll(Array.from(urls, ([url, integrity]) =>
        new Request(url, { cache: 'reload', integrity })))
    } catch (error) {
      await caches.delete(cacheName)
      throw error
    }
  })())
})

// Let the browser wait for the previous version's last window to close.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== cacheName)
      .map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (request.mode === 'navigate') url.search = ''
  const key = url.href === scope ? entry : url.href
  if (!urls.has(key)) return
  event.respondWith((async () => {
    const cached = await caches.match(key, { cacheName })
    return cached ?? fetch(key, { integrity: urls.get(key) })
  })())
})
