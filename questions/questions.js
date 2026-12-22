/* نسخ البرومبت من كارت السؤال أو من صفحة السؤال */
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
    if (!sel) return;
    var el = document.querySelector(sel);
    if (!el) return;
    copyText(clean(el.textContent)).then(function (ok) { flash(btn, ok); });
  });
})();
