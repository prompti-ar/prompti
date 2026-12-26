/* ============================================================
   برومبتي — منطق الصفحة: عرض على دفعات، بحث، تصفية، نسخ
   ============================================================ */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || { name: "مكتبة برومبتات", tagline: "", description: "", version: "" };
  var sections = window.SECTIONS || [];
  var prompts = window.PROMPTS || [];
  var CHUNK = 24;

  /* ---------- حقن الاسم من الإعدادات ---------- */
  document.title = cfg.title || (cfg.name + " · " + cfg.tagline);
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", cfg.seoDescription || cfg.description);
  bindText("[data-site-name]", cfg.name);
  bindText("[data-site-tagline]", cfg.tagline);
  bindText("[data-site-desc]", cfg.description);
  bindText("[data-site-version]", cfg.version);

  function bindText(sel, value) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
      if (el.textContent !== value) el.textContent = value;
    });
  }

  /* ---------- أدوات بحث ---------- */
  function norm(s) {
    return (s || "")
      .toString()
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640\u200c\u200f\u200e]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/پ/g, "ب")
      .replace(/چ/g, "ج")
      .replace(/ڤ/g, "ف")
      .replace(/گ/g, "ك")
      .replace(/[\u0660-\u0669]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x0660 + 48); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x06F0 + 48); })
      .replace(/\s+/g, " ")
      .trim();
  }

  function esc(s) {
    return (s == null ? "" : String(s))
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var secById = {};
  sections.forEach(function (s) { secById[s.id] = s; });

  /* ---------- فهرس البحث ---------- */
  var TERMS = (typeof window !== "undefined" && window.SEARCH_TERMS) || { groups: [], tags: {} };
  var index = prompts.map(function (p) {
    return {
      head: norm([p.title_ar, p.title_en, (p.tags_ar || []).join(" "), (p.tags_en || []).join(" "),
        (TERMS.tags && TERMS.tags[p.id] || []).join(" ")].join(" ")),
      mid: norm([p.desc_ar, p.desc_en].join(" ")),
      body: norm([p.ar, p.en].join(" "))
    };
  });

  /* ---------- مرادفات البحث ---------- */
  var SYN_GROUPS = [
    { "باسبور": 3, "باسپور": 3, "فيزا": 3, "صوره شخصيه": 3, "صوره هويه": 3, "كارت هويه": 3, "هويه": 1, "جواز": 2, "بروفايل": 2, "خلفيه بيضا": 1, "خلفيه ساده": 1 },
    { "بحر": 3, "شاطئ": 3, "ساحل": 3, "مايوه": 2, "بحرية": 2, "مياه": 1 },
    { "صحراء": 3, "رمال": 3, "رمل": 2, "جبل": 2, "جبال": 2, "صحراوية": 2 },
    { "حفله": 3, "احتفال": 3, "عيد ميلاد": 3, "احتفالية": 2, "مناسبه": 1 },
    { "3d": 3, "ثلاثي الابعاد": 3, "ثلاثيه": 2, "مجسم": 2 },
    { "خلفيه ساده": 3, "خلفيه بيضا": 3, "خلفيه ملونه": 3, "ساده": 2, "بيضا": 2, "ملونه": 2, "استوديو": 2 }
  ];
  if (TERMS.groups && TERMS.groups.length) SYN_GROUPS = TERMS.groups;
  var SYN_MAP = {};
  SYN_GROUPS.forEach(function (g) {
    Object.keys(g).forEach(function (term) {
      var k = norm(term);
      if (!SYN_MAP[k]) SYN_MAP[k] = {};
      Object.keys(g).forEach(function (other) {
        var o = norm(other);
        if (!SYN_MAP[k][o] || SYN_MAP[k][o] < g[other]) SYN_MAP[k][o] = g[other];
      });
    });
  });

  /* ---------- نوايا المهام: جملة كاملة تتحول لاستعلام مفهوم ---------- */
  var INTENTS = ((TERMS && TERMS.intents) || []).map(function (it) {
    return { p: (it.p || []).map(norm), q: it.q || "" };
  });
  function applyIntents(q) {
    var n = norm(q);
    if (!n) return q;
    for (var i = 0; i < INTENTS.length; i++) {
      for (var j = 0; j < INTENTS[i].p.length; j++) {
        if (INTENTS[i].p[j] && n.indexOf(INTENTS[i].p[j]) !== -1) return INTENTS[i].q;
      }
    }
    return q;
  }

  var STOP = {};
  ["في", "على", "من", "الى", "مع", "عن", "او", "و", "هو", "هي", "ده", "دي", "اللي"].forEach(function (w) { STOP[norm(w)] = 1; });

  function tokenScore(text, token) {
    if (text.indexOf(token) !== -1) return 3;
    var group = SYN_MAP[token];
    if (group) {
      var best = 0;
      Object.keys(group).forEach(function (alt) {
        if (alt !== token && text.indexOf(alt) !== -1 && group[alt] > best) best = group[alt];
      });
      return best;
    }
    return 0;
  }

  /* الوزن حسب مكان الكلمة: العنوان والوسوم أهم بكتير من نص البرومبت */
  function promptScore(ix, token) {
    var s = 0, h = tokenScore(ix.head, token), m = tokenScore(ix.mid, token), b = tokenScore(ix.body, token);
    if (h) s += h * 4;
    if (m) s += m * 2;
    if (b) s += b;
    return s;
  }

  /* ---------- عناصر ---------- */
  var navChips = document.getElementById("navChips");
  var filterRow = document.getElementById("filterRow");
  var grid = document.getElementById("grid");
  var meta = document.getElementById("resultsMeta");
  var sectionDesc = document.getElementById("sectionDesc");
  var emptyEl = document.getElementById("empty");
  var searchInput = document.getElementById("searchInput");
  var toast = document.getElementById("toast");
  var loadWrap = document.getElementById("loadWrap");
  var loadBtn = document.getElementById("loadBtn");

  var state = { q: "", section: "all", shown: CHUNK };
  var fuzzy = false;
  var matches = [];

  function countIn(id) {
    var n = 0;
    for (var i = 0; i < prompts.length; i++) if (prompts[i].section === id) n++;
    return n;
  }

  /* شرائح الهيدر */
  var navAll = document.createElement("button");
  navAll.type = "button";
  navAll.className = "nav-chip";
  navAll.textContent = "كل البرومبتات";
  navAll.dataset.section = "all";
  navAll.addEventListener("click", function () { setSection("all"); });
  navChips.appendChild(navAll);

  sections.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "nav-chip";
    b.textContent = s.ar;
    b.dataset.section = s.id;
    b.addEventListener("click", function () { setSection(s.id); });
    navChips.appendChild(b);
  });

  /* فلاتر المكتبة */
  function addFilter(id, label, color, count) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter";
    b.dataset.section = id;
    if (color) b.style.setProperty("--sec", color);
    b.innerHTML = '<span class="swatch"></span><span>' + esc(label) + '</span><span class="count">' + count + "</span>";
    b.addEventListener("click", function () { setSection(id); });
    filterRow.appendChild(b);
  }
  addFilter("all", "كل الأقسام", "", prompts.length);
  sections.forEach(function (s) { addFilter(s.id, s.ar, "", countIn(s.id)); });

  function setSection(id) {
    state.section = id;
    syncControls();
    render();
    if (id !== "all") {
      var target = document.getElementById("library");
      if (target && target.getBoundingClientRect().top < 0) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function syncControls() {
    Array.prototype.forEach.call(document.querySelectorAll(".filter"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.section === state.section ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".nav-chip"), function (b) {
      b.setAttribute("aria-selected", b.dataset.section === state.section ? "true" : "false");
    });
  }

  /* ---------- بناء كارت ---------- */
  function createCard(p) {
    var art = document.createElement("article");
    art.className = "card";
    art.dataset.section = p.section;
    art.dataset.lang = "ar";

    var tagsHtml = (p.tags_ar || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

    art.innerHTML =
      '<div class="row-num">' + String(p._n).padStart(3, "0") + "</div>" +
      '<div class="row-body">' +
        "<h3>" + esc(p.title_ar) + "</h3>" +
        '<p class="desc">' + esc(p.desc_ar) + "</p>" +
        '<a class="card-page" href="/prompts/' + p.section + "/" + p.id + '.html">صفحة البرومبت كاملة</a>' +
        '<div class="prompt">' +
          '<pre class="prompt-text p-ar" dir="rtl">' + esc(p.ar) + "</pre>" +
          '<pre class="prompt-text p-en" dir="ltr" hidden>' + esc(p.en) + "</pre>" +
        "</div>" +
        '<button class="btn-more" type="button" aria-expanded="false">عرض البرومبت كامل</button>' +
        '<ul class="tags">' + tagsHtml + "</ul>" +
      "</div>" +
      '<div class="row-act">' +
        '<button class="btn-copy" type="button">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>' +
          "<span>انسخ</span>" +
        "</button>" +
        '<button class="btn-ghost btn-lang" type="button" aria-pressed="false">English</button>' +
      "</div>";

    var copyBtn = art.querySelector(".btn-copy");
    copyBtn.addEventListener("click", function () {
      var lang = art.dataset.lang;
      var livePre = art.querySelector(lang === "en" ? ".p-en" : ".p-ar");
      copyText(livePre ? livePre.textContent : (lang === "en" ? p.en : p.ar)).then(function (ok) {
        if (!ok) { showToast("مقدرتش أنسخ، حدد النص وانسخه يدوياً"); return; }
        copyBtn.classList.add("copied");
        copyBtn.querySelector("span").textContent = "تم النسخ";
        setTimeout(function () {
          copyBtn.classList.remove("copied");
          copyBtn.querySelector("span").textContent = "انسخ";
        }, 1600);
        showToast(lang === "en" ? "تم نسخ النسخة الإنجليزية" : "تم نسخ البرومبت");
      });
    });

    var langBtn = art.querySelector(".btn-lang");
    langBtn.addEventListener("click", function () {
      var toEn = art.dataset.lang !== "en";
      art.dataset.lang = toEn ? "en" : "ar";
      art.querySelector(".p-ar").hidden = toEn;
      art.querySelector(".p-en").hidden = !toEn;
      Array.prototype.forEach.call(art.querySelectorAll(".cz"), function (pn) {
        pn.hidden = pn.getAttribute("data-for") !== (toEn ? "en" : "ar");
      });
      langBtn.textContent = toEn ? "عربي" : "English";
      langBtn.setAttribute("aria-pressed", toEn ? "true" : "false");
      var moreBtn = art.querySelector(".btn-more");
      if (art.classList.contains("expanded")) {
        art.classList.remove("expanded");
        moreBtn.setAttribute("aria-expanded", "false");
        moreBtn.textContent = "عرض البرومبت كامل";
      }
      queueOverflowCheck(art);
    });

    var moreBtn = art.querySelector(".btn-more");
    moreBtn.addEventListener("click", function () {
      var open = !art.classList.contains("expanded");
      art.classList.toggle("expanded", open);
      moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
      moreBtn.textContent = open ? "تصغير" : "عرض البرومبت كامل";
      if (open && window.PromptiCZ) {
        window.PromptiCZ.attach(art.querySelector(".p-ar"), { lang: "ar" });
        window.PromptiCZ.attach(art.querySelector(".p-en"), { lang: "en" });
        Array.prototype.forEach.call(art.querySelectorAll(".cz"), function (pn) {
          pn.hidden = pn.getAttribute("data-for") !== art.dataset.lang;
        });
      }
    });

    return art;
  }

  function queueOverflowCheck(card) {
    requestAnimationFrame(function () {
      var pre = card.querySelector(".prompt-text:not([hidden])");
      var moreBtn = card.querySelector(".btn-more");
      if (!pre || !moreBtn) return;
      var overflowing = pre.scrollHeight > pre.clientHeight + 2;
      moreBtn.style.display = (overflowing || card.classList.contains("expanded")) ? "block" : "none";
    });
  }

  /* ---------- نسخ ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2000);
  }

  /* ---------- زرار المشاركة ---------- */
  (function () {
    var btn = document.getElementById("shareBtn");
    var menu = document.getElementById("shareMenu");
    if (!btn || !menu) return;

    var canonical = document.querySelector('link[rel="canonical"]');
    var live = location.protocol === "http:" || location.protocol === "https:";
    var pageUrl = live ? (location.origin + location.pathname)
      : (canonical && canonical.href ? canonical.href : "");
    if (!pageUrl) pageUrl = "https://prompti.pages.dev/";

    var shareText = "611 برومبت عربي جاهز للنسخ، مجاني وبدون تسجيل:";
    var shareMsg = shareText + " " + pageUrl;

    var wa = document.getElementById("shareWa");
    var fb = document.getElementById("shareFb");
    var xx = document.getElementById("shareX");
    var cp = document.getElementById("shareCopy");
    if (wa) wa.href = "https://wa.me/?text=" + encodeURIComponent(shareMsg);
    if (fb) fb.href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(pageUrl);
    if (xx) xx.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareText) +
      "&url=" + encodeURIComponent(pageUrl);

    function openMenu() {
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
    }
    function closeMenu() {
      if (menu.hidden) return;
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (menu.hidden) openMenu(); else closeMenu();
    });

    document.addEventListener("click", function (e) {
      if (menu.hidden) return;
      if (!menu.contains(e.target) && e.target !== btn) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    if (cp) {
      cp.addEventListener("click", function () {
        copyText(pageUrl).then(function (ok) {
          showToast(ok ? "تم نسخ لينك الموقع" : "مقدرتش أنسخ، حدد اللينك وانسخه يدويًا");
          closeMenu();
        });
      });
    }

    Array.prototype.forEach.call(menu.querySelectorAll("a.share-item"), function (a) {
      a.addEventListener("click", function () { setTimeout(closeMenu, 150); });
    });
  })();

  /* ---------- فورم «اطلب برومبت» ---------- */
  (function () {
    var modal = document.getElementById("requestModal");
    var openBtn = document.getElementById("requestBtn");
    var form = document.getElementById("requestForm");
    var doneBox = document.getElementById("reqDone");
    var errBox = document.getElementById("reqError");
    var submitBtn = document.getElementById("reqSubmit");
    var promptField = document.getElementById("reqPrompt");
    var detailsField = document.getElementById("reqDetails");
    var emailField = document.getElementById("reqEmail");
    var typeField = document.getElementById("reqType");
    var doneMsg = document.getElementById("reqDoneMsg");
    var reqCfg = cfg.requestForm || {};
    if (!modal || !openBtn || !form) return;

    /* الإيميل إلزامي في الطلب المدفوع بس */
    function syncEmailRequired() {
      if (!emailField || !typeField) return;
      var paid = typeField.value === "custom";
      if (paid) {
        emailField.setAttribute("required", "required");
        emailField.setAttribute("aria-required", "true");
      } else {
        emailField.removeAttribute("required");
        emailField.setAttribute("aria-required", "false");
        emailField.removeAttribute("aria-invalid");
      }
    }
    if (typeField) typeField.addEventListener("change", syncEmailRequired);
    syncEmailRequired();

    var lastFocus = null;
    var busy = false;

    function openModal() {
      lastFocus = document.activeElement;
      form.hidden = false;
      doneBox.hidden = true;
      errBox.hidden = true;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      setTimeout(function () { if (promptField) promptField.focus(); }, 50);
    }

    function closeModal() {
      if (busy) return;
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    }

    function showError(msg) {
      errBox.textContent = msg;
      errBox.hidden = false;
    }

    openBtn.addEventListener("click", openModal);

    try {
      var qp = new URLSearchParams(window.location.search);
      if (qp.get("type") === "custom" && typeField) typeField.value = "custom";
    } catch (e) {}
    if (window.location.hash === "#request") { setTimeout(openModal, 80); }

    Array.prototype.forEach.call(modal.querySelectorAll("[data-close-request]"), function (el) {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return;
      errBox.hidden = true;
      if (emailField) emailField.removeAttribute("aria-invalid");

      var prompt = (promptField.value || "").trim();
      var details = (detailsField.value || "").trim();
      var email = (emailField.value || "").trim();
      var reqType = (typeField && typeField.value === "custom") ? "custom" : "library";

      if (prompt.length < 4) {
        showError("اكتب البرومبت اللي محتاجه الأول.");
        promptField.focus();
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showError("الإيميل شكله مش مظبوط. صحّحه أو سيب الخانة فاضية.");
        emailField.setAttribute("aria-invalid", "true");
        emailField.focus();
        return;
      }
      if (reqType === "custom" && !email) {
        showError("الإيميل مطلوب في الطلب المدفوع، عشان نقدر نرد عليك بتأكيد السعر وطريقة الدفع.");
        emailField.setAttribute("aria-invalid", "true");
        emailField.focus();
        return;
      }
      if (!reqCfg.accessKey) {
        showError("الفورم لسه مش متظبط. جرّب تاني بعد شوية.");
        return;
      }

      var payload = {
        access_key: reqCfg.accessKey,
        subject: reqType === "custom" ? "طلب برومبت مخصوص (مدفوع) من الموقع" : "طلب برومبت للمكتبة (مجاني) من الموقع",
        from_name: "مكتبة برومبتات",
        "البرومبت المطلوب": prompt,
        "تفاصيل إضافية": details || "-",
        "نوع الطلب": reqType === "custom" ? "مدفوع (رد خلال 24 ساعة)" : "مجاني (للمكتبة)",
        "إيميل للرد": email || "مش متاح"
      };
      if (email) payload.replyto = email;

      busy = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "بيتبعت…";

      fetch(reqCfg.endpoint || "https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) {
          return r.json().then(function (d) { return { ok: r.ok, data: d }; });
        })
        .then(function (res) {
          if (!res.ok || !res.data || res.data.success !== true) {
            throw new Error((res.data && res.data.message) || "send failed");
          }
          if (doneMsg) {
            doneMsg.innerHTML = reqType === "custom"
              ? "وصل طلبك، شكراً!<br>هنرد عليك على إيميلك بتأكيد السعر وطريقة الدفع في أقرب وقت."
              : "وصل طلبك، شكراً!<br>هنضيفه للمكتبة في أقرب وقت.";
          }
          form.reset();
          form.hidden = true;
          errBox.hidden = true;
          doneBox.hidden = false;
          showToast("وصل طلبك، شكراً!");
        })
        .catch(function () {
          showError("مقدرتش أبعت الطلب دلوقتي. جرّب تاني بعد شوية.");
        })
        .then(function () {
          busy = false;
          submitBtn.disabled = false;
          submitBtn.textContent = "ابعت الطلب";
        });
    });
  })();

  /* ---------- العرض ---------- */
  function appendCards(list) {
    var frag = document.createDocumentFragment();
    var created = [];
    for (var i = 0; i < list.length; i++) {
      var card = createCard(list[i]);
      frag.appendChild(card);
      created.push(card);
    }
    grid.appendChild(frag);
    requestAnimationFrame(function () {
      for (var j = 0; j < created.length; j++) queueOverflowCheck(created[j]);
    });
  }

  function render() {
    var rawTokens = norm(applyIntents(state.q)).split(/\s+/).filter(Boolean);
    var tokens = rawTokens.filter(function (t) { return !STOP[t]; });
    if (!tokens.length) tokens = rawTokens;
    var exact = [], near = [];
    for (var i = 0; i < prompts.length; i++) {
      if (state.section !== "all" && prompts[i].section !== state.section) continue;
      if (!tokens.length) { exact.push({ p: prompts[i], s: 0 }); continue; }
      var total = 0, all = true;
      for (var t = 0; t < tokens.length; t++) {
        var hit = promptScore(index[i], tokens[t]);
        if (!hit && tokens[t].indexOf("ال") === 0 && tokens[t].length > 4) {
          hit = promptScore(index[i], tokens[t].slice(2));
        }
        if (!hit) all = false;
        total += hit;
      }
      if (all) exact.push({ p: prompts[i], s: total });
      else if (total >= 2) near.push({ p: prompts[i], s: total });
    }
    fuzzy = !exact.length && near.length > 0;
    var list = (exact.length ? exact : near).slice().sort(function (a, b) { return b.s - a.s; });
    matches = list.map(function (x) { return x.p; });

    state.shown = CHUNK;
    grid.innerHTML = "";
    appendCards(matches.slice(0, state.shown));
    updateChrome();
  }

  function updateChrome() {
    var rb = document.getElementById("reqBox");
    if (rb) {
      var suggEl = document.getElementById("emptySugg");
      if (matches.length === 0 && suggEl) {
        if (rb.parentNode !== suggEl) { suggEl.appendChild(rb); rb.classList.add("req-box--inline"); }
      } else {
        var homeEl = document.getElementById(rb.getAttribute("data-home") || "library");
        if (homeEl && rb.parentNode !== homeEl) { homeEl.appendChild(rb); rb.classList.remove("req-box--inline"); }
      }
    }
    var remaining = matches.length - state.shown;
    emptyEl.hidden = matches.length !== 0;
    loadWrap.hidden = remaining <= 0;
    if (remaining > 0) {
      loadBtn.textContent = "اعرض " + Math.min(CHUNK, remaining) + " برومبت كمان";
    }

    var label = state.section === "all" ? "كل الأقسام" : (secById[state.section] ? secById[state.section].ar : "");
    var q = state.q.trim();
    meta.textContent = (fuzzy && q ? 'مفيش تطابق كامل لـ"' + q + '" — دي أقرب نتائج. ' : "") +
      "ظاهر " + Math.min(state.shown, matches.length) + " من " + matches.length +
      (state.section === "all" ? " برومبت في كل الأقسام" : " برومبت في " + label) +
      (q ? ' · بحث: "' + q + '"' : "");

    if (state.section !== "all" && secById[state.section] && secById[state.section].desc) {
      sectionDesc.textContent = secById[state.section].desc;
      sectionDesc.hidden = false;
    } else {
      sectionDesc.hidden = true;
    }
  }

  loadBtn.addEventListener("click", function () {
    var from = state.shown;
    var to = Math.min(from + CHUNK, matches.length);
    appendCards(matches.slice(from, to));
    state.shown = to;
    updateChrome();
  });

  /* ---------- تفاعل البحث ---------- */
  var searchTimer;
  searchInput.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.q = searchInput.value;
      render();
    }, 140);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
    if (e.key === "Escape" && document.activeElement === searchInput) {
      searchInput.value = "";
      state.q = "";
      render();
      searchInput.blur();
    }
  });

  document.getElementById("resetBtn").addEventListener("click", function () {
    searchInput.value = "";
    state.q = "";
    setSection("all");
  });

  /* ---------- شرائح البحث السريع ---------- */
  var chipsWrap = document.getElementById("searchChips");
  if (chipsWrap) {
    chipsWrap.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      searchInput.value = b.dataset.q || "";
      state.q = searchInput.value;
      render();
      var lib = document.getElementById("library");
      if (lib && lib.getBoundingClientRect().top < 0) lib.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- اقتراحات لما مفيش نتائج ---------- */
  function renderEmptySuggestions() {
    var box = document.getElementById("emptySugg");
    if (!box) return;
    var picks = ["photo", "design", "marketing", "video"];
    var html = '<p class="sugg-title">جرّب قسم بدل كده:</p><div class="sugg-row">';
    picks.forEach(function (id) {
      var sec = secById[id];
      if (sec) html += '<button type="button" class="chip" data-sec="' + id + '">' + esc(sec.ar) + "</button>";
    });
    html += "</div>";
    box.innerHTML = html;
  }
  renderEmptySuggestions();
  var suggBox = document.getElementById("emptySugg");
  if (suggBox) {
    suggBox.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      searchInput.value = "";
      state.q = "";
      setSection(b.dataset.sec);
    });
  }


  var REQ_ENDPOINT = "https://prompti-requests.ahmedelshamy14.workers.dev/api/request";

  /* ---------- خانة «مش لاقي اللي بتدوّر عليه؟» ---------- */
  (function () {
    var box = document.getElementById("reqBox");
    var form = document.getElementById("reqForm");
    if (!box || !form) return;
    var ta = document.getElementById("reqText");
    var send = document.getElementById("reqSend");
    var statusEl = document.getElementById("reqStatus");
    var emailEl = document.getElementById("reqSmallEmail");
    var emailErr = document.getElementById("reqSmallEmailError");
    var home = box.parentNode;
    box.setAttribute("data-home", home.id || "library");
    var openedAt = Date.now();
    window.__placeReqBox = function (inEmpty) {
      var sugg = document.getElementById("emptySugg");
      if (inEmpty && sugg) {
        sugg.appendChild(box);
        box.classList.add("req-box--inline");
      } else {
        if (box.parentNode !== home) home.appendChild(box);
        box.classList.remove("req-box--inline");
      }
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = (ta.value || "").trim();
      var email = (emailEl && emailEl.value ? emailEl.value : "").trim();
      if (emailErr) emailErr.hidden = true;
      if (emailEl) emailEl.removeAttribute("aria-invalid");
      if (text.length < 8) {
        statusEl.textContent = "اكتب طلبك في سطر واضح الأول.";
        ta.focus();
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        statusEl.textContent = "";
        if (emailErr) {
          emailErr.textContent = "الإيميل شكله مش مظبوط. صحّحه أو سيب الخانة فاضية.";
          emailErr.hidden = false;
        }
        emailEl.setAttribute("aria-invalid", "true");
        emailEl.focus();
        return;
      }
      if (Date.now() - openedAt < 1500) return;
      send.disabled = true;
      statusEl.textContent = "بتبعت…";
      fetch(REQ_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: text, page: location.pathname, reply_email: email, hp: form.hp ? form.hp.value : "" })
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d && d.ok) {
            statusEl.textContent = "وصل الطلب، شكرًا. هنبص عليه.";
            ta.value = "";
            if (emailEl) emailEl.value = "";
          } else {
            statusEl.textContent = "ماحصلش إرسال، جرّب تاني بعد شوية.";
          }
        })
        .catch(function () { statusEl.textContent = "ماحصلش إرسال، جرّب تاني بعد شوية."; })
        .then(function () { send.disabled = false; });
    });
  })();

  /* ---------- عدّاد الزيارات ----------
     بيتشغّل بعد ما الصفحة تخلص تحميل، عشان طلب الدومين الخارجي
     ميأخّرش أول رسم على الموبايل. */
  function startVisitCounter() {
    var wrap = document.getElementById("visits");
    var num = document.getElementById("visitCount");
    if (!wrap || !num) return;
    var readOnly = location.search.indexOf("nocount") !== -1;
    var url = "https://abacus.jasoncameron.dev/" + (readOnly ? "get" : "hit") + "/prompti-ahmad/visits";
    fetch(url, { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && typeof d.value === "number") {
          num.textContent = d.value;
        }
      })
      .catch(function () {});

    /* ---------- عدّاد المصدر: ?ref=xxx ---------- */
    if (!readOnly) {
      var refMatch = location.search.match(/[?&]ref=([^&#]*)/);
      if (refMatch) {
        var ref = "";
        try { ref = decodeURIComponent(refMatch[1]); } catch (e) { ref = refMatch[1]; }
        ref = ref.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 20);
        if (ref) {
          fetch("https://abacus.jasoncameron.dev/hit/prompti-" + ref + "/visits", { cache: "no-store" })
            .catch(function () {});
        }
      }
    }
  }

  function whenIdle(fn) {
    if (window.requestIdleCallback) window.requestIdleCallback(fn, { timeout: 2500 });
    else setTimeout(fn, 1200);
  }
  if (document.readyState === "complete") whenIdle(startVisitCounter);
  else window.addEventListener("load", function () { whenIdle(startVisitCounter); });

  /* ---------- أرقام الهيرو ---------- */
  var statCount = document.getElementById("statCount");
  var statSections = document.getElementById("statSections");
  var statBadge = document.getElementById("statBadge");
  function setStat(el, value) {
    if (!el) return;
    var v = String(value);
    if (el.textContent.trim() !== v) el.textContent = v;
  }
  setStat(statCount, prompts.length);
  setStat(statSections, sections.length);
  setStat(statBadge, prompts.length);

  /* ---------- تشغيل ---------- */
  prompts.forEach(function (p, i) { p._n = i + 1; });
  /* ---------- برومبت اليوم ---------- */
  function renderDaily() {
    var root = document.getElementById("daily");
    if (!root || !prompts.length) return;
    var key = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    var days = Math.floor(Date.parse(key + "T00:00:00Z") / 86400000);
    var idx = ((days % prompts.length) + prompts.length) % prompts.length;
    var p = prompts[idx];
    var dateEl = document.getElementById("dailyDate");
    try {
      dateEl.textContent = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
        timeZone: "Africa/Cairo", weekday: "long", day: "numeric", month: "long", year: "numeric"
      }).format(new Date());
    } catch (e) { dateEl.textContent = key; }
    document.getElementById("dailyNum").textContent = String(p._n).padStart(3, "0");
    document.getElementById("dailyTitle").textContent = p.title_ar;
    document.getElementById("dailyDesc").textContent = p.desc_ar;
    var withPage = ["career-ats-check","career-cv-summary","career-questions-to-ask","career-star-stories","design-logo","design-poster","mkt-ad-copy","mkt-campaign-plan","mkt-landing-page","mkt-objections","photo-cv-headshot","photo-id-photo","photo-interior-fix","photo-print-ready","photo-product-studio","photo-restore-old","photo-retouch","photo-upscale","study-book-summary","study-study-guide","video-60s-product","video-ai-shotlist","video-hook-variants","video-reel-script","video-ugc-ad"];
    document.getElementById("dailyLink").href = withPage.indexOf(p.id) > -1
      ? "prompts/" + p.section + "/" + p.id + ".html"
      : "prompts/" + p.section + "/#" + p.id;
    var btn = document.getElementById("dailyCopy");
    btn.addEventListener("click", function () {
      copyText(p.ar).then(function (ok) {
        if (!ok) { showToast("مقدرتش أنسخ، حدد النص وانسخه يدوياً"); return; }
        btn.classList.add("copied");
        btn.querySelector("span").textContent = "تم النسخ";
        setTimeout(function () {
          btn.classList.remove("copied");
          btn.querySelector("span").textContent = "انسخ";
        }, 1600);
        showToast("تم نسخ برومبت اليوم");
      });
    });
    root.hidden = false;
  }
  renderDaily();

  syncControls();
  render();

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      Array.prototype.forEach.call(grid.children, queueOverflowCheck);
    }, 150);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      Array.prototype.forEach.call(grid.children, queueOverflowCheck);
    });
  }

  /* ---------- لينك بحث مباشر: /?q=كلمة ---------- */
  (function queryFromUrl() {
    var q = "";
    try {
      q = (new URLSearchParams(window.location.search).get("q") || "").trim();
    } catch (e) { return; }
    if (!q) return;
    searchInput.value = q;
    state.q = q;
    state.shown = CHUNK;
    render();
    var lib = document.getElementById("library");
    if (lib) setTimeout(function () { lib.scrollIntoView({ block: "start" }); }, 80);
  })();
})();
