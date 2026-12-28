/* ============================================================
   تحميل بيانات المكتبة بعد أول رسم.
   السبب: ٢٨ ملف بيانات (~700 كيلو) كانوا بيتنزّلوا مع أول الصفحة
   فبيزحموا الاتصال ويأخّروا الخطوط والـCSS وأول رسم على الموبايل.
   دلوقتي بيتحمّلوا بعد حدث load، وبعدهم بيتحمّل app.js اللي بيرسم
   المكتبة — فالمحتوى نفسه بالظبط، بس النص بيبان أسرع.
   ============================================================ */
(function () {
  var self = document.currentScript;
  var root = (self && self.src) ? self.src.replace(/assets\/[^/]+$/, "") : "/";
  var FILES = ["data/s-photo.js",
    "data/s-video.js",
    "data/s-writing.js",
    "data/s-writing-extra.js",
    "data/s-social.js",
    "data/s-marketing.js",
    "data/s-design.js",
    "data/s-code.js",
    "data/s-work.js",
    "data/s-study.js",
    "data/s-agents.js",
    "data/s-commerce.js",
    "data/s-career.js",
    "data/s-photo-extra.js",
    "data/s-image-edit.js",
    "data/s-health.js",
    "data/s-travel.js",
    "data/s-seo.js",
    "data/s-sales.js",
    "data/s-legal.js",
    "data/s-finance.js",
    "data/s-hr.js",
    "data/s-support.js",
    "data/s-teaching.js",
    "data/s-data.js",
    "data/s-ops.js",
    "data/s-ecommerce.js",
    "data/s-realestate.js",
    "data/s-music.js",
    "data/s-podcast.js",
    "data/search-terms.js"];
  var started = false;

  function addApp() {
    var s = document.createElement("script");
    s.src = root + "assets/app.js";
    document.body.appendChild(s);
  }

  function start() {
    if (started) return;
    started = true;
    var left = FILES.length;
    if (!left) { addApp(); return; }
    FILES.forEach(function (name) {
      var s = document.createElement("script");
      s.src = root + name;
      s.async = false;
      s.onload = s.onerror = function () { if (--left === 0) addApp(); };
      document.body.appendChild(s);
    });
  }

  function schedule() {
    if (window.requestAnimationFrame) requestAnimationFrame(function () { setTimeout(start, 0); });
    else setTimeout(start, 0);
  }

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule);
})();
