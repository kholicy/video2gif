// 改版本号 = 强制用户更新缓存
const CACHE_VERSION = 'v2';
const CACHE_NAME = 'video2gif-' + CACHE_VERSION;

// 首次安装时缓存这些文件
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './lib/gifenc.esm.js',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

// 安装：预缓存核心文件
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

// 激活：清掉旧版本缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k.startsWith('video2gif-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// 拦截请求：缓存优先，网络兜底
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // 只处理同源请求（不拦 CDN、不拦 blob 等）
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;

      return fetch(req).then((res) => {
        // 只缓存成功响应
        if (!res || res.status !== 200 || res.type !== 'basic') return res;

        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        return res;
      }).catch(() => {
        // 网络也失败：如果是页面请求，回退到缓存的 index.html
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('离线且未缓存', { status: 503 });
      });
    })
  );
});
