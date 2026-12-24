const version = '3b4698dabdc190d86a95f87b53492752503185055f317a6a0139a9ff6bd870b4'
const assets = [
  [
    "assets/MARD-LICENSE-C8jQq0gi.txt",
    "sha256-fOdz6J1q4JxsbqDS7CAmSPV/JaJZY0A5rqP1f5iV6X4="
  ],
  [
    "assets/convert.worker-D7v-V8M1.js",
    "sha256-LwtsBmn2678l9LQEc/0xB9bgV4/dgYwYvsF+oMx/+Rg="
  ],
  [
    "assets/home-B4jUphVC.css",
    "sha256-WskHwAaIQKhy+TEe3ZUZxg93CLWr6QsXeSoZKLfWGfY="
  ],
  [
    "assets/home-D1imevaY.js",
    "sha256-kqFcTxpMSzMtDprs9tYSDm3441aj4cG9jOQHLsblj98="
  ],
  [
    "assets/html2canvas-BtB4OZhu.js",
    "sha256-K6xZeJQwY4BKhxij4DZGr0mF/qfpamenNO5bvgyiI7Q="
  ],
  [
    "assets/index-Bp8hgu_O.css",
    "sha256-OlvmPKCT05fqVDRrIrNUTcAWgDPGFZSiZ7zmjw0PMRk="
  ],
  [
    "assets/index-D3w8KVQY.js",
    "sha256-2rHwq1CfDg5L5+89q0VwQE6ivX0ZOL1sfRBk19KeVAU="
  ],
  [
    "assets/index.es-Z8eDXlsa.js",
    "sha256-9lUmkXs7Xv5JlYHRZ6ZCieepY4YA8XaTOqe0iFjbZLg="
  ],
  [
    "assets/native-BBFHup9e.js",
    "sha256-wPluW0lrzlG1q4ij+B7qgH6WW1SnQxjfHWgt1evol7Q="
  ],
  [
    "assets/patternPdf-aoO72SHY.js",
    "sha256-0jnvjDlowo8vZ+0dG56awAkr2NXLNe0eQq8vloMoUMg="
  ],
  [
    "assets/purify.es-B_dfWLHp.js",
    "sha256-JfT/zzlPPJ2krMxgWEmmi+AuQVmbCgLBuhuIxg1EIo8="
  ],
  [
    "assets/style-7vGbkM6B.js",
    "sha256-/RVv9htlwo+LhesH34fhVrQYQ2baM+4uUM0doi+NH3c="
  ],
  [
    "assets/style-CzrA6Pf6.css",
    "sha256-D2P1dBGThkQqUyc86i/oThGNhfIvMqkijkuY787qc2c="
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
    "sha256-fP4Kd94n6ts2uDodGG40PAlLuh/zJoTBVbsX643env4="
  ],
  [
    "index.html",
    "sha256-5pb1ByPqutzddZI4mL0+yUp/I/hBouuC9IHto17s6YY="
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
    "wasm-37dcb07eff5de4b8b4b7/bead_wasm.js",
    "sha256-91BzIfc5caVoNulYrFI9hRPU+8DeqUt9/uglhgOcKp8="
  ],
  [
    "wasm-37dcb07eff5de4b8b4b7/bead_wasm_bg.wasm",
    "sha256-5uPXnpGIqL8WQyf4FVYcwTXRF37NdYWq83g5N0SZoww="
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
