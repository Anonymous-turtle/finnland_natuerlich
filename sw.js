// Offline-Speicher: startet immer sofort aus dem Speicher.
// Sobald Internet da ist, lädt er die Dateien neu und meldet der Seite, wenn sich etwas geändert hat.
// Bei einem neuen Commit muss hier nichts angepasst werden.
const C = 'wm-kasse';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'outfit.woff2'];
const fresh = f => fetch(new Request(f, {cache: 'no-cache'}));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(FILES.map(f => fresh(f).then(r => r.ok && c.put(f, r))))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))));
  self.clients.claim();
});

const same = (a, b) => { if (a.byteLength !== b.byteLength) return false;
  const x = new Uint8Array(a), y = new Uint8Array(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; return true; };

// Alle Dateien neu laden; true, wenn sich mindestens eine geändert hat
let running = null;
function refresh(){
  return running || (running = (async () => {
    const c = await caches.open(C); let changed = false;
    await Promise.all(FILES.map(async f => { try {
      const res = await fresh(f); if (!res.ok) return;
      const old = await c.match(f);
      // Nie durch eine ältere Version ersetzen (GitHub-Server liefern nach einem Update kurz gemischt alt/neu)
      const t = r => Date.parse(r.headers.get('last-modified') || '') || 0;
      if (old && t(res) && t(old) && t(res) <= t(old)) return;
      if (old && same(await res.clone().arrayBuffer(), await old.arrayBuffer())) return;
      await c.put(f, res); if (old) changed = true;
    } catch(e) {} }));
    if (changed) (await self.clients.matchAll()).forEach(cl => cl.postMessage({type: 'updated'}));
    return changed;
  })().finally(() => { running = null; }));
}

self.addEventListener('message', e => { if (e.data === 'check') e.waitUntil(refresh()); });

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') e.waitUntil(refresh());
  e.respondWith(caches.open(C).then(async c =>
    (await c.match(e.request, {ignoreSearch: true}))
    || (await fetch(e.request).catch(() => null))
    || (await c.match('index.html'))));
});
