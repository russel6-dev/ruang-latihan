// Service worker khusus halaman uji: nambahin header "isolasi" (COOP/COEP)
// supaya browser ngizinin mesin AI pakai banyak inti CPU sekaligus (SharedArrayBuffer).
// GitHub Pages nggak bisa ngatur header sendiri, jadi ditambahin di sini.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  // Semua file dari situs ini dikasih header (halaman, skrip, pekerja/worker).
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const res = await fetch(e.request);
    if (res.type === 'opaqueredirect' || res.status === 0) return res;
    const h = new Headers(res.headers);
    h.set('Cross-Origin-Opener-Policy', 'same-origin');
    h.set('Cross-Origin-Embedder-Policy', 'require-corp');
    h.set('Cross-Origin-Resource-Policy', 'same-origin');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  })());
});
