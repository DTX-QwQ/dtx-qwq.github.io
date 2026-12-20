const version = 'e4e53e9c9d4769288aee383c34f1523be45eade9cd148772a154395e50e4f787'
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
    "assets/home-BcRXPTIr.js",
    "sha256-/o0PBfg3mXsdYdt38zDEt+ZbGPmEiykABGB5APLOwQw="
  ],
  [
    "assets/home-JEmP0hLR.css",
    "sha256-Ft6nEWPn+UYkRchjIk8cUGBP3T0Vu1lftgwAt9MtDws="
  ],
  [
    "assets/html2canvas-Dxq8RYcP.js",
    "sha256-qwdMLfE4/JZlbsVaBN/eU8JVJrG3Ur23M5s8ceACfJE="
  ],
  [
    "assets/index-Cpyzq11e.css",
    "sha256-x3+rv9L+YNneZDq+dGd57ndYor3TOt8++2V6msynlYM="
  ],
  [
    "assets/index-CuTn_tGa.js",
    "sha256-qrODP22Lu40xVyGs8bXmgr5gJRVGLCWSdwY0pxnIlvo="
  ],
  [
    "assets/index.es-BcX4yb1d.js",
    "sha256-GJU4HWMjDj+oO/w8NPDVjfzHz8rT5+lh8husLcjfVhY="
  ],
  [
    "assets/native-yxKUE7xr.js",
    "sha256-vK7TdsGx8HWLyIF3DwCzyQEyxEvUnBCET/i+dSIKPSk="
  ],
  [
    "assets/patternPdf-Bk4zf84i.js",
    "sha256-x6Goq01KvF/numIthCvf9VlhiBReP2pjsuetTViw57s="
  ],
  [
    "assets/purify.es-B_dfWLHp.js",
    "sha256-JfT/zzlPPJ2krMxgWEmmi+AuQVmbCgLBuhuIxg1EIo8="
  ],
  [
    "assets/style-BTJ9VWRA.js",
    "sha256-/DlOzhb5GRFt9Yie4MZP98FmuemxyaU1icfU1nEdpAI="
  ],
  [
    "assets/style-Cb5XeOEW.css",
    "sha256-KyARY/WkMEYda1U04FZqSIJW5Mu52U92lna38dFf7Kc="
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
    "sha256-Iu/actnIltgQmBZEDS0ZjNxQWDLxMkZImzlrJkhVfqk="
  ],
  [
    "index.html",
    "sha256-jEVShvxjQo+ElFvOGbhehy9VAR6NzBALUHYrbKmXalE="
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
