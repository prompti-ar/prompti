/* نسخ البرومبت من صفحات المهام */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".copy-btn");
    if (!btn) return;
    var block = btn.closest(".pblock");
    var pre = block && block.querySelector(".pblock-text");
    if (!pre) return;
    var text = pre.textContent;
    var done = function () {
      btn.textContent = "تم النسخ";
      btn.classList.add("copied");
      setTimeout(function () { btn.textContent = "نسخ"; btn.classList.remove("copied"); }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
    } else { fallback(text, done); }
  });
  function fallback(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (err) {}
    document.body.removeChild(ta);
  }
})();

/* خلّي رابط الصفحة الحالية ظاهر في شريط التنقل على الموبايل */
(function scrollActiveNav() {
  try {
    var nav = document.querySelector(".top-nav");
    var active = nav && nav.querySelector("a.is-active");
    if (!nav || !active) return;
    if (nav.scrollWidth <= nav.clientWidth + 4) return;
    var target = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
    nav.scrollLeft = target;
  } catch (e) {}
})();

/* ---------- عدّاد الزيارات لكل قسم وكل صفحة ---------- */
(function pageCounter() {
  "use strict";
  try {
    if (location.search.indexOf("nocount") !== -1) return;
    var path = location.pathname.replace(/\/+$/, "");
    var key = "";
    var m = path.match(/^\/prompts\/([a-z0-9-]+)$/);
    if (m) {
      key = "sec-" + m[1];
    } else {
      m = path.match(/^\/prompts\/([a-z0-9-]+)\/([a-z0-9-]+)$/);
      if (m) key = "sec-" + m[1] + "-p";
    }
    if (!key && path === "/image-tools") key = "image-tools";
    if (!key && path === "/ai-tools") key = "ai-tools";
    if (!key) return;
    fetch("https://abacus.jasoncameron.dev/hit/prompti-ahmad/" + key, { cache: "no-store" }).catch(function () {});
  } catch (e) {}
})();
