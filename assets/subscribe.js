/* ============================================================
   خانة الإيميل — التسجيل وتنزيل ملف أفضل ٥٠ برومبت
   بيشتغل من غير أي مكتبة خارجية، ومحمّل بـ defer فمش بيبطّئ الصفحة.
   ============================================================ */
(function () {
  "use strict";

  var PDF = "/assets/prompts-50-ar.pdf";
  var KEY = "prompti_pdf_50";

  function store(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }
  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function download() {
    var a = document.createElement("a");
    a.href = PDF;
    a.setAttribute("download", "افضل-50-برومبت-عربي.pdf");
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function linkHtml(label) {
    return '<a href="' + PDF + '" download="افضل-50-برومبت-عربي.pdf">' + label + "</a>";
  }

  var forms = document.querySelectorAll("[data-sub-form]");
  for (var i = 0; i < forms.length; i++) {
    (function (form) {
      var input = form.querySelector("[data-sub-email]");
      var btn = form.querySelector("[data-sub-btn]");
      var msg = form.querySelector("[data-sub-msg]");
      var hp = form.querySelector("input[name=hp]");
      if (!input || !btn || !msg) return;

      function say(html, isErr) {
        msg.innerHTML = html;
        msg.className = isErr ? "sub-msg err" : "sub-msg";
        msg.hidden = false;
      }

      /* زائر سجّل قبل كده على نفس الجهاز: نوريه اللينك على طول */
      if (stored()) {
        say("الملف متاح ليك في أي وقت: " + linkHtml("نزّل أفضل ٥٠ برومبت"), false);
        form.querySelector(".sub-row").hidden = true;
        var lbl = form.querySelector(".sub-label");
        if (lbl) lbl.hidden = true;
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = (input.value || "").trim();
        if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
          input.setAttribute("aria-invalid", "true");
          say("اكتب إيميل صحيح زي name@example.com", true);
          input.focus();
          return;
        }
        input.removeAttribute("aria-invalid");
        btn.disabled = true;
        btn.textContent = "لحظة…";

        fetch("/api/subscribe", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email: email, hp: hp ? hp.value : "" })
        })
          .then(function (r) { return r.json().catch(function () { return {}; }); })
          .then(function (data) {
            if (data && data.ok) {
              store("1");
              download();
              say("تمام، الملف بينزل دلوقتي. لو مش نزل لوحده: " + linkHtml("دوس هنا"), false);
              form.querySelector(".sub-row").hidden = true;
              var lbl = form.querySelector(".sub-label");
              if (lbl) lbl.hidden = true;
            } else {
              say("التسجيل مش ماشي دلوقتي، بس الملف ليك: " + linkHtml("نزّله من هنا"), true);
              btn.disabled = false;
              btn.textContent = "نزّل الملف";
            }
          })
          .catch(function () {
            say("النت قطع في النص. الملف ليك برضه: " + linkHtml("نزّله من هنا"), true);
            btn.disabled = false;
            btn.textContent = "نزّل الملف";
          });
      });
    })(forms[i]);
  }
})();
