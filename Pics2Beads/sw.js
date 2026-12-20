const version = 'b67a14fe6d435a4d40abd91a77ae3d8416e06e86310b91a50c5e956de6e801f7'
const assets = [
  [
    "assets/MARD-LICENSE-C8jQq0gi.txt",
    "sha256-fOdz6J1q4JxsbqDS7CAmSPV/JaJZY0A5rqP1f5iV6X4="
  ],
  [
    "assets/convert.worker-B-oTe6A1.js",
    "sha256-u4M3QwMgWhryPRQf45/f93MzmFKz2UOqvAK7ObZx/8c="
  ],
  [
    "assets/html2canvas-mFTlkPxM.js",
    "sha256-TTVBMc8l7Oz8MNy1NZTH7HqoxxFPFuB1ASKWSV8C5F8="
  ],
  [
    "assets/index-BIc_Tsn6.css",
    "sha256-QJAPzTbo1uXRNNkwfZ6nDDppIck7XmOyq6nxCNSI4GU="
  ],
  [
    "assets/index-Coq0i9Jr.js",
    "sha256-nJ8O8p5ur5udO9Frt7dlA/2Cn5jhdCKs6cKperW55g0="
  ],
  [
    "assets/index.es-CMZJxEpB.js",
    "sha256-bLXJIXrsKbzN0vEoBAePsJFRP3QA9wGc0DiZkoPc4To="
  ],
  [
    "assets/native-CsrpjMRW.js",
    "sha256-MojIS90ip8b/meqrqHKXME/bk2gbyfqFD5JS3KXsLW0="
  ],
  [
    "assets/patternPdf-BPoQ5CU7.js",
    "sha256-/47CxI3QQjzYTLNKFJDBYLieo3UxWTVJbXvrLuu9r1M="
  ],
  [
    "assets/purify.es-B_dfWLHp.js",
    "sha256-JfT/zzlPPJ2krMxgWEmmi+AuQVmbCgLBuhuIxg1EIo8="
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
    "index.html",
    "sha256-FWTozqdOnGoYncaX994hbpniGFWGbHnsQQHp7i8hNvQ="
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
    "wasm-519521b8d848c1cb1496/bead_wasm.js",
    "sha256-AzM1cax9s4F6dUE08pHqZUDkIuBzMbKAPbYaetSJEAI="
  ],
  [
    "wasm-519521b8d848c1cb1496/bead_wasm_bg.wasm",
    "sha256-+AtW+1Xyy1RcIYFs67iEFXswnORZJD/FNhoaeXNGm6U="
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
