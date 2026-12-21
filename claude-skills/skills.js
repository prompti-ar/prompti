/* نسخ محتوى المهارة — من صفحة المهارة أو من الكارت في صفحة القسم */
(function () {
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; })
        .catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function flash(btn, ok) {
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
    btn.textContent = ok ? 'تم النسخ' : 'مقدرتش أنسخ';
    btn.classList.toggle('copied', ok);
    setTimeout(function () {
      btn.textContent = btn.dataset.label;
      btn.classList.remove('copied');
    }, 1800);
  }

  function clean(t) {
    return t.replace(/^\s*\n/, '').replace(/\s+$/, '');
  }

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('.copy-btn');
    if (!btn) return;
    ev.preventDefault();

    var sel = btn.getAttribute('data-copy-target');
    if (sel) {
      var el = document.querySelector(sel);
      if (el) copyText(clean(el.textContent)).then(function (ok) { flash(btn, ok); });
      return;
    }

    var file = btn.getAttribute('data-file');
    if (file) {
      fetch(file).then(function (r) { return r.text(); })
        .then(function (t) { return copyText(clean(t)); })
        .then(function (ok) { flash(btn, ok); })
        .catch(function () { flash(btn, false); });
    }
  });
})();
