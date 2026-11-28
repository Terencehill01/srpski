// Service Worker: macht die App offline nutzbar – inklusive aller Sprachaufnahmen (Spracherkennung braucht Internet).
const CACHE = "srpski-v40";
const FILES = ["./", "./index.html", "./styles.css", "./data.js", "./art.js", "./landmarks.js", "./legal.js", "./app.js", "./audio/index.js", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./fonts/baloo2-latin.woff2", "./fonts/baloo2-latin-ext.woff2", "./images/emoji/index.js", "./images/kilim-band.svg", "./images/kilim-diamond.svg", "./images/flag-rs.svg", "./images/flag-de.svg", "./images/belgrad-hero-800.jpg", "./images/belgrad-hero.jpg"]
  .concat(Array.from({ length: 13 }, (_, i) => "./images/lm-" + String(i + 1).padStart(2, "0") + ".jpg"));

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
    // Alle Aufnahmen im Hintergrund speichern, damit die Stimmen auch offline funktionieren
    try {
      const txt = await (await fetch("./audio/index.js")).text();
      const files = [...new Set(Object.values(JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1))))];
      const c = await caches.open(CACHE);
      for (let i = 0; i < files.length; i += 20) {
        await Promise.all(files.slice(i, i + 20).map(async f => {
          const url = "./audio/" + f;
          if (!(await c.match(url))) { try { await c.add(url); } catch (err) {} }
        }));
      }
    } catch (err) {}
    // Einheitliche Wort-Bilder ebenfalls offline verfügbar machen
    try {
      const txt = await (await fetch("./images/emoji/index.js")).text();
      const keys = JSON.parse(txt.slice(txt.indexOf("["), txt.lastIndexOf("]") + 1));
      const c = await caches.open(CACHE);
      await Promise.all(keys.map(async k => { const url = "./images/emoji/" + k + ".svg"; if (!(await c.match(url))) { try { await c.add(url); } catch (err) {} } }));
    } catch (err) {}
  })());
});
// Aufnahmen: Cache zuerst. App-Dateien: Netzwerk zuerst (damit Updates ankommen), sonst Cache.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.pathname.endsWith("config.json")) return; // Start-Prüfung immer live, nie aus dem Speicher
  if (url.pathname.endsWith(".mp3") || url.pathname.includes("/images/emoji/")) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
    })));
    return;
  }
  // App-Dateien immer beim Server nachfragen (no-cache = kurz prüfen, ob neu) – so kommen Updates sofort an
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html"))));
});
