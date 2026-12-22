/* Page 14 — gallery: smooth in-page category navigation, scroll-spy, search.
   Everything happens on ONE page; categories never change the URL. */
(function () {
  var secs = [].slice.call(document.querySelectorAll('[data-section]'));      // overview + 4 categories
  var pills = [].slice.call(document.querySelectorAll('.controls .pill-btn'));
  var header = document.getElementById('site-header');
  var embed = document.documentElement.classList.contains('embed'), view = { top: 0, vh: window.innerHeight };
  window.addEventListener('message', function (e) { var d = e.data; if (d && d.hz && d.type === 'view') { view = d; update(); } });

  /* ---------- compact sticky bar (same controls, shown after the originals scroll away) ---------- */
  var sticky = document.createElement('div'); sticky.className = 'g-sticky'; sticky.setAttribute('aria-hidden', 'true');
  var tr = function (s) { return window.HZ_I18N ? window.HZ_I18N.t(s) : s; };
  var inner = '<div class="in">';
  pills.forEach(function (p) { inner += '<button type="button" tabindex="-1" data-target="' + p.getAttribute('data-target') + '" data-label="' + p.getAttribute('data-label') + '">' + tr(p.getAttribute('data-label')) + '</button>'; });
  inner += '<span class="sp"></span><input type="search" tabindex="-1" placeholder="' + tr('搜索作品名称或题材') + '" aria-label="' + tr('搜索作品名称或题材') + '"></div>';
  sticky.innerHTML = inner; document.body.appendChild(sticky);
  var sBtns = [].slice.call(sticky.querySelectorAll('button'));
  var sInput = sticky.querySelector('input'), mainInput = document.querySelector('.g-search');
  var controls = document.querySelector('.controls');

  /* ---------- navigation ---------- */
  function go(sel) {
    var el = document.querySelector(sel); if (!el) return;
    if (embed) parent.postMessage({ hz: 1, type: 'scrollto', offset: el.getBoundingClientRect().top }, '*');
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function bind(btn) { btn.addEventListener('click', function () { go(btn.getAttribute('data-target')); }); }
  pills.forEach(bind); sBtns.forEach(bind);
  document.querySelectorAll('.gcard').forEach(function (c) {
    c.addEventListener('click', function (e) { e.preventDefault(); go(c.getAttribute('href')); });
  });

  /* ---------- active category follows the visible section ---------- */
  var ticking = false, current = '';
  function update() {
    ticking = false;
    var line = (embed ? view.vh : window.innerHeight) * 0.35 - (embed ? view.top : 0), active = secs[0];
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= line) active = s; });
    var label = active.getAttribute('data-section') === 'all' ? '全部' : active.getAttribute('data-section');
    if (label !== current) {
      current = label;
      pills.concat(sBtns).forEach(function (b) {
        var l = b.getAttribute('data-label') || b.textContent;
        b.classList.toggle('is-active', l === label);
        if (b.getAttribute('role') !== 'x') b.setAttribute('aria-pressed', l === label);
      });
    }
    if (embed) return;
    var cb = controls.getBoundingClientRect(), hh = header.getBoundingClientRect().height;
    var past = cb.bottom < hh + 4;
    sticky.classList.toggle('show', past); sticky.setAttribute('aria-hidden', !past);
    sBtns.concat([sInput]).forEach(function (b) { b.tabIndex = past ? 0 : -1; });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update); update();
  document.addEventListener('hz-language-change', function () {
    pills.forEach(function (p) {
      var span = p.querySelector('.t');
      if (span) span.textContent = tr(p.getAttribute('data-label'));
    });

    sBtns.forEach(function (p) {
      p.textContent = tr(p.getAttribute('data-label'));
    });
    if (mainInput) mainInput.placeholder = tr('搜索作品名称或题材');
    if (sInput) sInput.placeholder = tr('搜索作品名称或题材');
    update();
  });

  /* ---------- search ---------- */
  var grid = document.getElementById('gallery-grid'), cards = [].slice.call(grid.querySelectorAll('.gcard')), none = document.querySelector('.no-result');
  function norm(s) { return (s || '').toLowerCase().replace(/\s+/g, ''); }
  function filter(q) {
    q = norm(q); var shown = 0;
    cards.forEach(function (c) {
      var raw = [c.dataset.title, c.dataset.cat, c.dataset.no, c.dataset.kw, '设计示意'];
      var hay = norm(raw.concat(raw.map(function (v) { return tr(v); })).join(' '));
      var ok = !q || hay.indexOf(q) > -1;
      c.hidden = !ok; if (ok) shown++;
    });
    grid.classList.toggle('searching', !!q);
    none.hidden = shown > 0;
  }
  function onInput(src, other) { return function () { other.value = src.value; filter(src.value); }; }
  mainInput.addEventListener('input', onInput(mainInput, sInput));
  sInput.addEventListener('input', onInput(sInput, mainInput));
  [mainInput, sInput].forEach(function (i) {
    i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go('#overview'); } });
    i.addEventListener('search', function () { onInput(i, i === mainInput ? sInput : mainInput)(); });
  });
})();
