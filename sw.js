/**
 * XL 沐雪音乐 V3.32（多端版）
 * 文件：public/sw.js
 * 功能：PWA Service Worker。
 *       1) 应用外壳静态资源（HTML/CSS/JS/图标）安装时预缓存，之后缓存优先（显著减少手机端重复下载、提升打开与切页速度）；
 *          版本升级时通过 CACHE_NAME 版本号自动清理旧缓存并拉取新资源；
 *       2) API、音频流、下载与铃声文件全部走网络，不做缓存（歌曲本地缓存由 js/media-cache.js 的 IndexedDB 2GB 缓存负责）。
 *       V3.02：缓存名升级为 v302-shell-1，确保手机端立即拿到新的样式与脚本（修复登录按钮/焦点框/无声音/播放页）。
 */
// V3.32：新增禁定位脚本预缓存，版本升级时清理旧缓存
const CACHE_NAME = 'xl-muxue-v332-shell-1';
const SHELL_ASSETS = [
  '/', '/index.html', '/manifest.webmanifest',
  '/css/style.css', '/css/mobile.css',
  '/js/no-geo.js', '/js/api-base.js', '/js/low-end.js', '/js/icons.js', '/js/util.js', '/js/qrcode.js', '/js/web-bridge.js',
  '/js/state.js', '/js/profile-frames.js', '/js/media-cache.js', '/js/player.js', '/js/views.js',
  '/js/legal-docs.js', '/js/modals.js', '/js/ringtone.js', '/js/player-ui.js',
  '/js/desktop-lyric.js', '/js/snow-effect.js', '/js/notice.js', '/js/update.js', '/js/sys-notify.js', '/js/app.js', '/js/mobile-shell.js',
  '/assets/logo.png', '/assets/pwa/icon-192.png', '/assets/pwa/icon-512.png',
  '/assets/pwa/icon-maskable-512.png', '/assets/pwa/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(SHELL_ASSETS.map((u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // 动态接口、签名媒体代理、音频流、下载与铃声文件一律走网络
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/downloads/')) return;

  // 页面导航：网络优先（4 秒超时），失败回退缓存外壳，避免手机离开 WiFi 后长时间白屏
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => { try { ctrl.abort(); } catch (err) { /* 忽略 */ } }, 4000);
        let fresh;
        try {
          fresh = await fetch(req, { signal: ctrl.signal });
        } finally {
          clearTimeout(timer);
        }
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put('/index.html', fresh.clone()).catch(() => null);
          return fresh;
        }
        throw new Error('bad status ' + (fresh ? fresh.status : 0));
      } catch (err) {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match('/index.html')) || (await cache.match('/')) || Response.error();
      }
    })());
    return;
  }

  // 静态资源：缓存优先（已预缓存直接本地返回，速度最快），未命中再走网络并写入缓存
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok) cache.put(req, fresh.clone()).catch(() => null);
      return fresh;
    } catch (err) {
      return Response.error();
    }
  })());
});