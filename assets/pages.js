/* نسخ البرومبت من صفحات المهام */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".copy-btn");
    if (!btn) return;
    var block = btn.closest(".pblock");
    var pre = block && block.querySelector(".pblock-text");
    if (!pre) {
      var card = btn.closest(".yt-card");
      if (card) pre = card.querySelector(card.getAttribute("data-lang") === "en" ? ".yt-en" : ".yt-ar");
    }
    if (!pre) return;
    var text = pre.textContent;
    var isEn = pre.getAttribute("dir") === "ltr" || pre.classList.contains("yt-en");
    var label = isEn ? "Copy" : "نسخ";
    var done = function () {
      btn.textContent = isEn ? "Copied" : "تم النسخ";
      btn.classList.add("copied");
      setTimeout(function () { btn.textContent = label; btn.classList.remove("copied"); }, 1600);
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

/* ---------- تخصيص البرومبت: خانات + معاينة فورية ---------- */
(function promptCustomize() {
  "use strict";
  var RE = /\[([^\[\]\n]{1,80})\]/g;
  var uid = 0;

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function keysOf(text) {
    var out = [], seen = {}, m;
    RE.lastIndex = 0;
    while ((m = RE.exec(text))) {
      var k = m[1];
      if (!seen[k]) { seen[k] = 1; out.push(k); }
    }
    return out;
  }

  function attach(pre, opts) {
    if (!pre || pre.getAttribute("data-cz") === "1") return null;
    var original = pre.textContent || "";
    var keys = keysOf(original);
    if (!keys.length) return null;
    pre.setAttribute("data-cz", "1");

    var host = pre.closest(".pblock") || pre;
    var panel = document.createElement("div");
    panel.className = "cz";
    if (opts && opts.lang) panel.setAttribute("data-for", opts.lang);

    var id = "cz" + (++uid);
    var html = '<div class="cz-head">' +
      '<span class="cz-title">خصّص البرومبت</span>' +
      '<span class="cz-hint">عدّل الخانات والنص بيتحدّث فورًا</span>' +
      '<button class="cz-reset" type="button">مسح</button>' +
      '</div><div class="cz-grid">';
    keys.forEach(function (k, i) {
      var parts = k.split("/").map(function (s) { return s.trim(); }).filter(Boolean);
      var ph = parts.length > 1 ? parts[0] : "";
      var fid = id + "-" + i;
      html += '<label class="cz-f" for="' + fid + '">' +
        '<span class="cz-l">' + esc(k) + '</span>' +
        '<input class="cz-i" id="' + fid + '" type="text" autocomplete="off" spellcheck="false" data-k="' + esc(k) + '"' +
        (ph ? ' placeholder="' + esc(ph) + '"' : "") + ">" +
        "</label>";
    });
    html += "</div>";
    panel.innerHTML = html;

    host.parentNode.insertBefore(panel, host);
    if (pre.hidden) panel.hidden = true;

    var inputs = panel.querySelectorAll(".cz-i");
    var reset = panel.querySelector(".cz-reset");

    function render() {
      var vals = {}, filled = 0;
      Array.prototype.forEach.call(inputs, function (inp) {
        var v = inp.value.trim();
        vals[inp.getAttribute("data-k")] = v;
        if (v) filled++;
      });
      var out = "", last = 0, m;
      RE.lastIndex = 0;
      while ((m = RE.exec(original))) {
        out += esc(original.slice(last, m.index));
        var v2 = vals[m[1]];
        out += v2 ? '<mark class="czv">' + esc(v2) + "</mark>" : '<mark class="czp">' + esc(m[0]) + "</mark>";
        last = m.index + m[0].length;
      }
      out += esc(original.slice(last));
      pre.innerHTML = out;
      panel.classList.toggle("cz-filled", filled > 0);
    }

    panel.addEventListener("input", render);
    panel.addEventListener("keydown", function (e) {
      if (e.key === "Enter") e.preventDefault();
    });
    if (reset) {
      reset.addEventListener("click", function () {
        Array.prototype.forEach.call(inputs, function (inp) { inp.value = ""; });
        render();
        if (inputs[0]) inputs[0].focus();
      });
    }

    render();
    return panel;
  }

  window.PromptiCZ = { attach: attach };

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll(".pblock-text"), function (pre) {
      attach(pre, { lang: pre.getAttribute("dir") === "ltr" ? "en" : "ar" });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* ============================================================
   تحميل خانة التقييم تلقائياً في أي صفحة فيها برومبت أو [data-rating]
   (الصفحات اللي فيها وسم rating.js بنفسها مش بتتحمل تاني)
   ============================================================ */
(function ratingBootstrap() {
  "use strict";
  if (!document.querySelector("[data-rating], .pblock-text")) return;
  if (document.querySelector('script[src*="rating.js"]')) return;

  var here = document.currentScript && document.currentScript.src ? document.currentScript.src : "";
  var base = here.replace(/assets\/pages\.js.*$/, "assets/");

  if (!document.querySelector('link[href*="rating.css"]')) {
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = base + "rating.css";
    document.head.appendChild(css);
  }

  var js = document.createElement("script");
  js.src = base + "rating.js";
  js.defer = true;
  document.head.appendChild(js);
})();

/* ============================================================
   «جرّبه» — يفتح شات جي بي تي أو كلود بالبرومبت جاهز في المحادثة،
   وجيميني بينسخ البرومبت ويفتح المحادثة (جيميني مبيقراش البرومبت من اللينك).
   ============================================================ */
(function tryIt() {
  "use strict";
  var pres = document.querySelectorAll(".pblock-text");
  if (pres.length !== 2) return;
  var arPre = document.querySelector('.pblock-text:not([dir="ltr"])');
  var block = document.querySelector(".pblock");
  if (!arPre || !block || !block.parentNode) return;
  if (document.querySelector(".tryrow")) return;
  if ((currentText().length || 0) > 3000) {
    var longNote = document.createElement("p");
    longNote.className = "try-note";
    longNote.textContent = "البرومبت ده طويل على الفتح التلقائي — انسخه بزر النسخ اللي فوق والصقه في الأداة.";
    block.parentNode.insertBefore(longNote, block.nextSibling);
    return;
  }

  var row = document.createElement("div");
  row.className = "tryrow";
  row.innerHTML = '<span class="tryrow-label">جرّبه من هنا:</span>' +
    '<button class="try-btn" type="button" data-engine="chatgpt">شات جي بي تي</button>' +
    '<button class="try-btn" type="button" data-engine="claude">كلود</button>' +
    '<button class="try-btn" type="button" data-engine="gemini">جيميني</button>';
  var note = document.createElement("p");
  note.className = "try-note";
  note.textContent = "البرومبت بيتفتح جاهز في المحادثة — راجعه واضغط إرسال. جيميني بيتنسخ لك البرومبت وتلزقه.";
  block.parentNode.insertBefore(row, block.nextSibling);
  row.parentNode.insertBefore(note, row.nextSibling);

  function currentText() {
    return (arPre.textContent || "").trim();
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { legacy(text); });
    }
    legacy(text);
    return Promise.resolve();
  }
  function legacy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  row.addEventListener("click", function (e) {
    var btn = e.target.closest(".try-btn");
    if (!btn) return;
    var text = currentText();
    if (!text) return;
    var engine = btn.getAttribute("data-engine");
    if (engine === "gemini") {
      copyText(text);
      btn.textContent = "اتنسخ — الصقه في جيميني";
      setTimeout(function () { btn.textContent = "جيميني"; }, 2600);
      window.open("https://gemini.google.com/app", "_blank", "noopener");
      return;
    }
    var url = engine === "claude"
      ? "https://claude.ai/new?q=" + encodeURIComponent(text)
      : "https://chatgpt.com/?q=" + encodeURIComponent(text);
    window.open(url, "_blank", "noopener");
  });
})();

/* ============================================================
   مزامنة الأرقام المكتوبة في الصفحة مع بيانات البرومبتات الحقيقية.
   السبب: لو نسخة HTML قديمة اتخزنت في أي كاش (متصفح أو حافة)،
   العنوان والأرقام المكتوبة بتبان قديمة. الدالة دي بتقرأ العدد من
   نفس ملفات البيانات اللي المكتبة بتقرا منها وتصلّح الأرقام الظاهرة.
   ============================================================ */
(function () {
  function fixCounts() {
    var P = window.PROMPTS;
    if (!P || !P.length) return false;
    var n = P.length, secs = {}, i;
    for (i = 0; i < P.length; i++) if (P[i].section) secs[P[i].section] = 1;
    var sn = Object.keys(secs).length;

    document.title = document.title
      .replace(/[0-9][0-9,]*\s*برومبت/, n + " برومبت")
      .replace(/[0-9]+\s*قسم/, sn + " قسم");

    var meta = document.getElementById("libMeta");
    if (meta && /برومبت|قسم/.test(meta.textContent)) {
      meta.textContent = meta.textContent
        .replace(/[0-9][0-9,]*\s*برومبت/, n + " برومبت")
        .replace(/[0-9]+\s*قسم/, sn + " قسم");
    }
    var eyebrow = document.querySelector(".poster-eyebrow");
    if (eyebrow) {
      eyebrow.textContent = eyebrow.textContent.replace(/[0-9][0-9,]*\s*برومبت/, n + " برومبت");
    }
    var badge = document.getElementById("statBadge");
    if (badge) badge.textContent = String(n);
    var metas = document.querySelectorAll(".sec-meta");
    for (i = 0; i < metas.length; i++) {
      var t = metas[i].textContent;
      if (/[0-9]+\s*قسم/.test(t) && /[0-9][0-9,]*\s*برومبت/.test(t)) {
        metas[i].textContent = t.replace(/[0-9]+\s*قسم/, sn + " قسم")
                                .replace(/[0-9][0-9,]*\s*برومبت/, n + " برومبت");
      }
    }
    return true;
  }
  function run() {
    /* بنعيد التطبيق كذا مرة: app.js بيحط العنوان من config.js بعد التحميل،
       فممكن يكتب رقم قديم لو الكاش قدّم نسخة قديمة من config.js */
    [0, 700, 1600, 3200, 6000].forEach(function (ms) {
      setTimeout(fixCounts, ms);
    });
  }
  if (document.readyState === "complete") run();
  else window.addEventListener("load", function () { setTimeout(run, 300); });
})();
