/* ============================================================
   تقييمات العملاء — بتظهر بس لما يبقى فيه تقييمات حقيقية معتمدة
   ============================================================ */
(function reviewsSection() {
  "use strict";

  var box = document.getElementById("reviewsBox");
  var section = document.getElementById("reviewsSection");
  if (!box || !section) return;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stars(n) {
    var full = Math.round(n);
    var out = "";
    for (var i = 1; i <= 5; i++) {
      out += '<span class="rv-star' + (i <= full ? " on" : "") + '" aria-hidden="true">★</span>';
    }
    return out;
  }

  function dateOf(ts) {
    try {
      return new Intl.DateTimeFormat("ar-EG", { year: "numeric", month: "long" }).format(new Date(ts));
    } catch (e) {
      return "";
    }
  }

  fetch("/api/reviews", { headers: { accept: "application/json" } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data || !data.count || !data.items || !data.items.length) return;
      var html = "";
      html += '<div class="rv-head">';
      html += '<div class="rv-score"><b>' + esc(data.average) + "</b>" + stars(data.average) + "</div>";
      html += '<p class="rv-count">' + esc(data.count) + " تقييم من عملاء استلموا شغلهم</p>";
      html += "</div>";
      html += '<ul class="rv-list">';
      data.items.slice(0, 6).forEach(function (it) {
        html += '<li class="rv-item">';
        html += '<div class="rv-top"><span class="rv-name">' + esc(it.name || "عميل") + "</span>" + stars(it.rating) + "</div>";
        html += '<p class="rv-text">' + esc(it.text) + "</p>";
        html += '<span class="rv-date">' + esc(dateOf(it.at)) + "</span>";
        html += "</li>";
      });
      html += "</ul>";
      box.innerHTML = html;
      section.hidden = false;
      var empty = document.getElementById("proofEmpty");
      if (empty) empty.hidden = true;
    })
    .catch(function () {});
})();
