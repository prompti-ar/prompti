/* ============================================================
   تقييم بالنجوم: بيظهر تحت صفحات البرومبتات وصفحة الخدمة
   - التقييم مرة واحدة لكل جهاز (localStorage + كوكي من السيرفر)
   - الكلام اختياري
   - المتوسط وعدد التقييمات من /api/reviews (المنشور بس)
   ============================================================ */
(function () {
  "use strict";

  var LS_KEY = "prompti_rated_v1";

  function host() {
    var box = document.querySelector("[data-rating]");
    if (box) return box;
    var main = document.querySelector("main");
    if (!main) return null;
    /* بنحطها في آخر محتوى الصفحة، قبل الفوتر */
    var wrap = main.querySelector(".wrap") || main;
    var sec = document.createElement("section");
    sec.className = "rate";
    sec.setAttribute("data-rating", "");
    wrap.appendChild(sec);
    return sec;
  }

  var root = host();
  if (!root) return;
  root.classList.add("rate");

  var rated = false;
  try { rated = localStorage.getItem(LS_KEY) === "1"; } catch (e) {}

  var value = 0;
  var sent = false;

  var title = root.getAttribute("data-title") || "قيّم البرومبت ده";

  root.innerHTML =
    '<h2 class="rate-title">' + title + '</h2>' +
    '<p class="rate-sub">دوس على النجوم. لو عايز تكتب كلمة، خانة الكلام اختيارية.</p>' +
    '<div class="rate-stars" role="radiogroup" aria-label="تقييم من خمس نجوم"></div>' +
    '<p class="rate-avg" hidden></p>' +
    '<div class="rate-more" hidden>' +
    '  <textarea class="rate-text" maxlength="400" rows="3" placeholder="البرومبت ساعدك في إيه؟ وإيه اللي كان ممكن يبقى أحسن؟ (اختياري)"></textarea>' +
    '  <button class="rate-send" type="button">ابعت التقييم</button>' +
    '</div>' +
    '<p class="rate-msg" role="status" aria-live="polite" hidden></p>';

  var starsWrap = root.querySelector(".rate-stars");
  var avgEl = root.querySelector(".rate-avg");
  var moreEl = root.querySelector(".rate-more");
  var textEl = root.querySelector(".rate-text");
  var sendEl = root.querySelector(".rate-send");
  var msgEl = root.querySelector(".rate-msg");

  function msg(text, kind) {
    msgEl.textContent = text;
    msgEl.className = "rate-msg" + (kind ? " is-" + kind : "");
    msgEl.hidden = false;
  }

  function paint() {
    Array.prototype.forEach.call(starsWrap.children, function (b) {
      var v = Number(b.getAttribute("data-v"));
      b.classList.toggle("on", v <= value);
      b.setAttribute("aria-checked", String(v === value));
    });
  }

  for (var i = 1; i <= 5; i++) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "rate-star";
    b.setAttribute("data-v", String(i));
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", "false");
    b.setAttribute("aria-label", i === 1 ? "نجمة واحدة" : i + " نجوم");
    b.textContent = "★";
    starsWrap.appendChild(b);
  }

  starsWrap.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".rate-star");
    if (!btn || rated || sent) return;
    value = Number(btn.getAttribute("data-v"));
    paint();
    moreEl.hidden = false;
    msgEl.hidden = true;
  });

  starsWrap.addEventListener("keydown", function (ev) {
    if (rated || sent) return;
    var k = ev.key;
    if (k !== "ArrowLeft" && k !== "ArrowRight" && k !== "ArrowUp" && k !== "ArrowDown") return;
    ev.preventDefault();
    var step = (k === "ArrowRight" || k === "ArrowUp") ? 1 : -1;
    value = Math.min(5, Math.max(1, (value || 0) + step));
    paint();
    moreEl.hidden = false;
  });

  function done(text) {
    rated = true; sent = true;
    try { localStorage.setItem(LS_KEY, "1"); } catch (e) {}
    moreEl.hidden = true;
    Array.prototype.forEach.call(starsWrap.children, function (x) { x.disabled = true; });
    msg(text, "is-ok");
  }

  sendEl.addEventListener("click", function () {
    if (!value) { msg("اختار عدد النجوم الأول.", "is-err"); return; }
    sendEl.disabled = true;
    msg("بيبعت…", "");
    fetch("/api/reviews", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ rating: value, text: textEl.value.trim(), page: location.pathname })
    })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (d) {
        if (d && d.ok) {
          done("شكرًا، تقييمك وصل. بيظهر على الموقع بعد المراجعة.");
        } else if (d && d.error === "already_voted") {
          done("إنت قيّمت قبل كده من الجهاز ده. شكرًا!");
        } else if (d && d.error === "bad_rating") {
          sendEl.disabled = false;
          msg("اختار عدد النجوم الأول.", "is-err");
        } else if (d && d.error === "not_configured") {
          sendEl.disabled = false;
          msg("التقييمات مش مفعّلة على السيرفر لسه.", "is-err");
        } else {
          sendEl.disabled = false;
          msg("ماحصلش إرسال، جرّب تاني بعد شوية.", "is-err");
        }
      })
      .catch(function () {
        sendEl.disabled = false;
        msg("ماحصلش إرسال، جرّب تاني بعد شوية.", "is-err");
      });
  });

  if (rated) {
    Array.prototype.forEach.call(starsWrap.children, function (x) { x.disabled = true; });
    msg("إنت قيّمت من الجهاز ده قبل كده. شكرًا!", "is-ok");
  }

  fetch("/api/reviews", { headers: { accept: "application/json" }, cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.count) return;
      var avg = Number(d.average) || 0;
      avgEl.innerHTML = "متوسط التقييم <b>" + avg.toFixed(1) + "</b> من ٥ — <b>" + d.count + "</b> تقييم";
      avgEl.hidden = false;
    })
    .catch(function () {});
})();
