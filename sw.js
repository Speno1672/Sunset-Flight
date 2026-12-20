// Sunset Flight: lets the game work offline once it's been opened.
//
// IMPORTANT: when you upload changed files to GitHub, change VERSION below
// (e.g. 'sunset-flight-v2') so every phone and PC throws away its old copy.
const VERSION = 'sunset-flight-v3';

// every file the game needs, saved when the game is first opened.
// Only the first two worlds are here: the others are saved as you reach them
// (by the "pictures, fonts etc" part below), so opening the game stays quick.
const FILES = [
  "./",
  "index.html",
  "manifest.json",
  "firebase-config.js",
  "lib/firebase.js",
  "fonts/pixelify-sans-latin-400-normal.woff2",
  "fonts/pixelify-sans-latin-700-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-400-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-700-normal.woff2",
  "fonts/opendyslexic-latin-400-normal.woff2",
  "fonts/opendyslexic-latin-700-normal.woff2",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/favicon-64.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "sprites/Collie.png",
  "sprites/DairyCow.png",
  "sprites/Dragon.png",
  "sprites/Fox.png",
  "sprites/Giraffe.png",
  "sprites/Goat.png",
  "sprites/HighlandCow.png",
  "sprites/Horse.png",
  "sprites/Macaw.png",
  "sprites/Panda.png",
  "sprites/Pig.png",
  "sprites/Tabby.png",
  "sprites/Unicorn.png",
  "sprites/gold/Gold_Collie.png",
  "sprites/gold/Gold_DairyCow.png",
  "sprites/gold/Gold_Dragon.png",
  "sprites/gold/Gold_Fox.png",
  "sprites/gold/Gold_Giraffe.png",
  "sprites/gold/Gold_Goat.png",
  "sprites/gold/Gold_HighlandCow.png",
  "sprites/gold/Gold_Horse.png",
  "sprites/gold/Gold_Macaw.png",
  "sprites/gold/Gold_Panda.png",
  "sprites/gold/Gold_Pig.png",
  "sprites/gold/Gold_Tabby.png",
  "sprites/gold/Gold_Unicorn.png",
  "worlds/000/Background.png",
  "worlds/000/Floor.png",
  "worlds/000/Lower.png",
  "worlds/000/Upper.png",
  "worlds/030/Background.png",
  "worlds/030/Floor.png",
  "worlds/030/Lower.png",
  "worlds/030/Upper.png",
  "sprites/diamond/Diamond_Collie.png",
  "sprites/diamond/Diamond_DairyCow.png",
  "sprites/diamond/Diamond_Dragon.png",
  "sprites/diamond/Diamond_Fox.png",
  "sprites/diamond/Diamond_Giraffe.png",
  "sprites/diamond/Diamond_Goat.png",
  "sprites/diamond/Diamond_HighlandCow.png",
  "sprites/diamond/Diamond_Horse.png",
  "sprites/diamond/Diamond_Macaw.png",
  "sprites/diamond/Diamond_Panda.png",
  "sprites/diamond/Diamond_Pig.png",
  "sprites/diamond/Diamond_Tabby.png",
  "sprites/diamond/Diamond_Unicorn.png",
  "sprites/rainbow/Rainbow_Collie.png",
  "sprites/rainbow/Rainbow_DairyCow.png",
  "sprites/rainbow/Rainbow_Dragon.png",
  "sprites/rainbow/Rainbow_Fox.png",
  "sprites/rainbow/Rainbow_Giraffe.png",
  "sprites/rainbow/Rainbow_Goat.png",
  "sprites/rainbow/Rainbow_HighlandCow.png",
  "sprites/rainbow/Rainbow_Horse.png",
  "sprites/rainbow/Rainbow_Macaw.png",
  "sprites/rainbow/Rainbow_Panda.png",
  "sprites/rainbow/Rainbow_Pig.png",
  "sprites/rainbow/Rainbow_Tabby.png",
  "sprites/rainbow/Rainbow_Unicorn.png",
  "sprites/trails/gold.png",
  "sprites/trails/diamond.png",
  "sprites/trails/rainbow.png",
  "sprites/secret/Umbra_Eclipse.png",
  "sprites/secret/Umbra_BloodMoon.png",
  "sprites/secret/Umbra_Stormfang.png",
  "sprites/secret/Umbra_VoidRegent.png",
  "sprites/trails/eclipse.png",
  "sprites/trails/bloodmoon.png",
  "sprites/trails/stormfang.png",
  "sprites/trails/voidregent.png"
];

// gives up on one file after a while, so a stalled download can't hold up the rest
const giveUpAfter = (promise, ms) => Promise.race([promise, new Promise((resolve, reject) => setTimeout(() => reject(new Error('too slow')), ms))]);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      // save each file on its own, so one missing (or very slow) file can't stop the rest;
      // 'reload' always downloads the newest copy, never one the browser kept from before
      .then(cache => Promise.all(FILES.map(f => giveUpAfter(cache.add(new Request(f, { cache: 'reload' })), 30000)
        .catch(() => console.warn('Could not save for offline:', f)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))   // remove old versions
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // the page itself: get the newest when online, use the saved copy when offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then(r => r || caches.match('index.html')))
    );
    return;
  }

  // pictures, fonts etc: use the saved copy straight away, refresh it in the background
  event.respondWith(
    caches.match(req).then(cached => {
      const fresh = fetch(req)
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; })
        .catch(() => cached);
      return cached || fresh;
    })
  );
});
