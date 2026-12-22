/* ============================================================
   صفحة نماذج المواقع — السعر من config.js + فورم الطلب
   ============================================================ */
(function () {
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  var cfg = (window.SITE_CONFIG && window.SITE_CONFIG.sites) || {};
  var price = Number(cfg.price) || 1500;
  var currency = cfg.currency || 'جنيه';

  /* السعر بالكلام كمان: الأرقام العربية ١٥٠٠ بتتلخبط مع ١٠٠٠ على الشاشة الصغيرة.
     لو غيّرت السعر في config.js، ضيف صيغته بالكلام هنا. */
  var WORDS = {
    1500: 'ألف وخمسمية',
    1750: 'ألف وسبعمية وخمسين',
    2000: 'ألفين',
    2500: 'ألفين وخمسمية',
    3000: 'تلات آلاف',
    3500: 'تلات آلاف وخمسمية',
    4000: 'أربع آلاف',
    5000: 'خمس آلاف'
  };
  var priceText = (WORDS[price] || ar(price)) + ' ' + currency;

  /* كل مكان فيه السعر بيتظبط من هنا */
  document.querySelectorAll('[data-price="site"]').forEach(function (el) {
    el.textContent = priceText;
  });

  var select = document.getElementById('siteChoice');

  /* زر «اطلب زي ده» في كل كارت: يختار النموذج وينزل على الفورم */
  document.querySelectorAll('[data-buy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var want = btn.getAttribute('data-buy');
      if (select) select.value = want;
      var order = document.getElementById('order');
      if (order) order.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var name = document.getElementById('siteName');
      if (name) setTimeout(function () { try { name.focus({ preventScroll: true }); } catch (e) { name.focus(); } }, 420);
    });
  });

  /* ---------- الفورم ---------- */
  var form = document.getElementById('siteForm');
  if (!form) return;
  var err = document.getElementById('siteError');
  var msg = document.getElementById('siteMsg');
  var submit = document.getElementById('siteSubmit');

  function showError(text) {
    if (!err) return;
    err.textContent = text;
    err.hidden = false;
  }
  function showOk(phone) {
    if (!msg) return;
    msg.textContent = 'استلمنا طلبك. هنتواصل معاك على ' + phone + ' في أقرب وقت.';
    msg.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (err) err.hidden = true;
    if (msg) msg.hidden = true;

    var name = (document.getElementById('siteName').value || '').trim();
    var phone = (document.getElementById('sitePhone').value || '').trim();
    var note = (document.getElementById('siteNote').value || '').trim();
    var hp = form.querySelector('input[name="hp"]');
    var model = select ? select.value : 'restaurant';

    if (name.length < 2) { showError('اكتب اسمك الأول.'); return; }
    if (phone.replace(/[^0-9]/g, '').length < 8) { showError('اكتب رقم واتساب صح، عشان نقدر نرد عليك.'); return; }

    submit.disabled = true;
    var old = submit.textContent;
    submit.textContent = 'بنبعت...';

    fetch('/api/site-request', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        model: model,
        name: name,
        phone: phone,
        note: note,
        hp: hp ? hp.value : '',
        page: '/sites/'
      })
    })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (data) {
        if (data && data.ok) {
          form.reset();
          showOk(phone);
        } else {
          showError('الطلب مابعتش. جرب تاني بعد شوية، أو كلمنا على بوت تليجرام واكتب اسم النموذج.');
        }
      })
      .catch(function () {
        showError('في مشكلة في الاتصال. جرب تاني، أو كلمنا على بوت تليجرام.');
      })
      .then(function () {
        submit.disabled = false;
        submit.textContent = old;
      });
  });
})();
