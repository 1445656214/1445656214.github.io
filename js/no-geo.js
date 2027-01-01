/* XL 沐雪音乐 V3.32 | 文件：renderer/js/no-geo.js
 * 功能：在网页脚本执行前禁用 navigator.geolocation，确保桌面端与网页端不获取、不上报设备位置。
 * 说明：仅拦截定位接口，不影响播放、登录、通知等其它浏览器能力。 */
(function () {
  'use strict';
  try {
    Object.defineProperty(Navigator.prototype, 'geolocation', {
      configurable: true,
      get: function () { return undefined; }
    });
  } catch (err) { /* 某些旧内核无法改原型时继续尝试实例覆盖 */ }
  try {
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: undefined,
      writable: false
    });
  } catch (err2) { /* 忽略 */ }
  try {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition = function (_ok, fail) {
        if (typeof fail === 'function') {
          try { fail({ code: 1, message: '定位功能已禁用' }); } catch (e) { /* 忽略 */ }
        }
      };
      navigator.geolocation.watchPosition = function () { return 0; };
      navigator.geolocation.clearWatch = function () {};
    }
  } catch (err3) { /* 忽略 */ }
  try {
    if (navigator.permissions && typeof navigator.permissions.query === 'function') {
      var originalQuery = navigator.permissions.query.bind(navigator.permissions);
      navigator.permissions.query = function (desc) {
        if (desc && desc.name === 'geolocation') {
          return Promise.resolve({ state: 'denied', onchange: null });
        }
        return originalQuery(desc);
      };
    }
  } catch (err4) { /* 忽略 */ }
})();
