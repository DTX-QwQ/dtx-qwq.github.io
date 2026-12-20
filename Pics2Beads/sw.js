const version = '914d9f88e63f271fdf3cce80ca9e65a63ea6b4dd1eb08d0860614968ddc64eef'
const assets = [
  [
    "assets/MARD-LICENSE-C8jQq0gi.txt",
    "sha256-fOdz6J1q4JxsbqDS7CAmSPV/JaJZY0A5rqP1f5iV6X4="
  ],
  [
    "assets/convert.worker-CKaiIip_.js",
    "sha256-ZLqxEf5YO6KcLgKiTzd3v2jxHWENcug4b1a7fwJE/00="
  ],
  [
    "assets/home-ByRWhgl5.js",
    "sha256-LYFLr0qc+3AqIOtYXFYkcyLUYoVvV0S/HYkUS/AyNnk="
  ],
  [
    "assets/home-D7vTFPvW.css",
    "sha256-VZBOhz0Cye+YwHcLVaXq7qTuyFIvFqlPvINQW/4Xa5Q="
  ],
  [
    "assets/html2canvas-B0hFr1v2.js",
    "sha256-piP7xj71CmmhLhtDpt7Ti26H0EMzaLFyUrUvNmwsYd0="
  ],
  [
    "assets/index-C5DafQHb.js",
    "sha256-Q2D9XyX4Ki7ZUr8xByvSgYt5x79O7k1+2BpurAk3y1w="
  ],
  [
    "assets/index-xNsnXveU.css",
    "sha256-b/kkbGakx4BW+90KOXhxjf3oQZJgdYyfksMp8pnyvuY="
  ],
  [
    "assets/index.es-DVGfLUdB.js",
    "sha256-Iv0qWDJ6QpkQ+70aMh7wcSnLJIE7UWdTLmboU8gNVvQ="
  ],
  [
    "assets/native-Cx5fRCIU.js",
    "sha256-GGDmZzbWAydYT8GqEF5ZJnDbrFaivBkQ4CbVyD/2PlA="
  ],
  [
    "assets/patternPdf-BxbgUyu-.js",
    "sha256-gzOHbtGq6fpW7zj2hHe0jltAUwBSvWkjkiDJNxaYsoo="
  ],
  [
    "assets/purify.es-B_dfWLHp.js",
    "sha256-JfT/zzlPPJ2krMxgWEmmi+AuQVmbCgLBuhuIxg1EIo8="
  ],
  [
    "assets/style-BHGx4e9d.js",
    "sha256-Ksic12xKaNlxLytlelyzlTccnolCtZotphcdqBJ/5Hc="
  ],
  [
    "assets/style-fZr9RJlO.css",
    "sha256-fobOkBaNOevhTz19F3AavcLKbmJ/TgetJ1J9nqXDHqE="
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
    "sha256-qVrWanGsWg0krg9Elr8Yyv6p3QzY/PO88j/rCIjUhts="
  ],
  [
    "index.html",
    "sha256-+ZVpo0fYsm7t+N7nWFhooylMKqoJo4JD7tLLOErqv18="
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
    "wasm-a35a9a8bc9dbfb96cbf9/bead_wasm.js",
    "sha256-gwRw1EiZn+0RDocTaireOpK9eFTIBBblxnBqq4RniFg="
  ],
  [
    "wasm-a35a9a8bc9dbfb96cbf9/bead_wasm_bg.wasm",
    "sha256-8oAjXgtVe0T16kZ9p7BEtnztB32XyqpYyIuR7xNCwJI="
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
