/* XL 沐雪音乐 V3.20 | GitHub Pages 静态入口 Service Worker（自清理旧缓存，不缓存页面） */
'use strict';
self.addEventListener('install', function (event) {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) { return caches.delete(key); }));
    }).then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (clients) {
        clients.forEach(function (client) { try { client.navigate(client.url); } catch (err) {} });
      })
  );
});
self.addEventListener('fetch', function (event) {
  // 不拦截请求，全部直接走网络，保证始终展示最新版本入口
});