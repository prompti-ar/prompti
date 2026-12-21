/* ============================================================
   صفحة الباكات — الأسعار من config.js (مكان واحد) + فورم الطلب
   ============================================================ */
(function () {
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  var cfg = (window.SITE_CONFIG && window.SITE_CONFIG.packs) || {};
  var single = Number(cfg.single) || 49;
  var bundle = Number(cfg.bundle) || 129;
  var currency = cfg.currency || 'جنيه';

  function money(n) { return ar(n) + ' ' + currency; }

  /* كل مكان فيه السعر بيتظبط من هنا */
  function fillPrices() {
    document.querySelectorAll('[data-price="single"]').forEach(function (el) { el.textContent = money(single); });
    document.querySelectorAll('[data-price="bundle"]').forEach(function (el) { el.textContent = money(bundle); });
    document.querySelectorAll('[data-price="separate"]').forEach(function (el) { el.textContent = money(single * 3); });
  }
  fillPrices();

  var select = document.getElementById('packChoice');
  var LABELS = {
    jobs: 'باك الوظائف والسيرة الذاتية',
    design: 'باك التصميم والصور',
    office: 'باك الشغل والمكتب',
    bundle: 'التلاتة مع بعض'
  };
  function fillOptions() {
    if (!select) return;
    var rows = [['jobs', single], ['design', single], ['office', single], ['bundle', bundle]];
    rows.forEach(function (row, i) {
      var opt = select.options[i];
      if (!opt) return;
      opt.value = row[0];
      opt.textContent = LABELS[row[0]] + ' — ' + money(row[1]);
    });
  }
  fillOptions();

  /* زر «اطلب الباك» في كل كارت: يختار الباك وينزل على الفورم */
  document.querySelectorAll('[data-buy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var want = btn.getAttribute('data-buy');
      if (select) select.value = want;
      var order = document.getElementById('order');
      if (order) order.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var name = document.getElementById('packName');
      if (name) setTimeout(function () { try { name.focus({ preventScroll: true }); } catch (e) { name.focus(); } }, 420);
    });
  });

  /* ---------- الفورم ---------- */
  var form = document.getElementById('packForm');
  if (!form) return;
  var err = document.getElementById('packError');
  var msg = document.getElementById('packMsg');
  var submit = document.getElementById('packSubmit');

  function showError(text) {
    if (!err) return;
    err.textContent = text;
    err.hidden = false;
  }
  function showOk(contact) {
    if (!msg) return;
    msg.textContent = '';
    var p = document.createElement('p');
    p.style.margin = '0 0 6px';
    p.textContent = 'استلمنا طلبك. هتوصلك بيانات الدفع فودافون كاش على ' + contact + ' في أقرب وقت.';
    var p2 = document.createElement('p');
    p2.style.margin = '0';
    p2.textContent = 'بعد ما تحوّل، ابعت صورة التحويل على نفس المحادثة، وأول ما نتأكد إن الفلوس وصلت الملف يتبعتلك.';
    msg.appendChild(p);
    msg.appendChild(p2);
    msg.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (err) err.hidden = true;
    if (msg) msg.hidden = true;

    var name = (document.getElementById('packName').value || '').trim();
    var contact = (document.getElementById('packContact').value || '').trim();
    var note = (document.getElementById('packNote').value || '').trim();
    var hp = form.querySelector('input[name="hp"]');
    var pack = select ? select.value : 'jobs';

    if (name.length < 2) { showError('اكتب اسمك الأول.'); return; }
    if (contact.length < 4) { showError('اكتب طريقة تواصل نقدر نرد عليك عليها: يوزر تليجرام أو رقم واتساب.'); return; }

    var price = pack === 'bundle' ? bundle : single;
    submit.disabled = true;
    var old = submit.textContent;
    submit.textContent = 'بنبعت...';

    fetch('/api/order', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        pack: pack,
        price: price,
        name: name,
        contact: contact,
        note: note,
        hp: hp ? hp.value : '',
        page: '/packs/'
      })
    })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (data) {
        if (data && data.ok) {
          form.reset();
          fillOptions();
          showOk(contact);
        } else {
          showError('الطلب مابعتش. جرب تاني بعد شوية، أو كلمنا على بوت تليجرام واكتب اسم الباك.');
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
