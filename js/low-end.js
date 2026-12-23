/**
 * XL 沐雪音乐 V2.84
 * 文件：public/js/low-end.js
 * 功能：在页面样式渲染前识别低配手机/触屏设备，给 <html> 添加 xl-low-end 类，
 *       用于关闭大面积实时模糊、SVG 折射滤镜等重 GPU 特效，保证低配手机播放与滚动流畅。
 */
(function () {
  'use strict';
  try {
    var w = window.innerWidth || document.documentElement.clientWidth || 1024;
    var coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    var cores = Number(navigator.hardwareConcurrency) || 8;
    var mem = Number(navigator.deviceMemory) || 8;
    var mobileUa = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent || '');
    if (w < 900 || coarse || mobileUa || cores <= 4 || mem <= 4) {
      document.documentElement.classList.add('xl-low-end');
    }
  } catch (err) { /* 识别失败按默认设备处理 */ }
})();