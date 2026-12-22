/* all.html — all 15 pages stacked into ONE continuously scrolling page.
   Each page is loaded in an auto-height frame (?embed=1), so the mouse wheel simply scrolls the whole site. */
(function () {
  var nav = window.SITE_NAV, stack = document.getElementById('stack');
  var DH = { 1: 3100, 2: 2829, 3: 2550, 4: 2598, 5: 2860, 6: 3510, 7: 3250, 8: 2560, 9: 2730, 10: 2810, 11: 2760, 12: 2420, 13: 2880, 14: 5540, 15: 2037 };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var hdr = document.getElementById('site-header'), frames = [], secs = {}, curPage = 0;
  var hdrH = function () { return hdr.getBoundingClientRect().height; };
  var est = function (n) { return Math.round(DH[n] * Math.min(innerWidth, 1440) / 1440 * (innerWidth <= 780 ? 1.9 : 1)); };

  Object.keys(nav.pages).map(Number).forEach(function (n) {
    var s = document.createElement('section'); s.className = 'pg'; s.id = 'p' + pad(n);
    var f = document.createElement('iframe');
    f.src = (nav.pages[n].file) + '?embed=1'; f.title = nav.pages[n].title; f.setAttribute('scrolling', 'no');
    f.style.height = est(n) + 'px'; f.dataset.page = n;
    f.addEventListener('load', function () {
      if (window.HZ_I18N) f.contentWindow.postMessage({ hz: 1, type: 'language', language: window.HZ_I18N.getLanguage() }, '*');
    });
    s.appendChild(f); stack.appendChild(s); frames.push(f);
  });
  var frameOf = function (w) { for (var i = 0; i < frames.length; i++) if (frames[i].contentWindow === w) return frames[i]; return null; };

  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || !d.hz) return;
    var f = frameOf(e.source); if (!f) return;
    if (d.type === 'size') { f.style.height = d.height + 'px'; secs[d.page] = d.secs; schedule(); }
    else if (d.type === 'go') {
      var target = document.getElementById('p' + pad(d.page));
      if (target) {
        history.replaceState(null, '', '#p' + pad(d.page));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    else if (d.type === 'scrollto') {
      var r = f.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + r.top + d.offset - hdrH(), behavior: 'smooth' });
    }
  });

  var queued = false;
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  function update() {
    queued = false;
    var vh = innerHeight, hh = hdrH(), probe = Math.max(hh + 1, vh * 0.35), cp = 0;
    frames.forEach(function (f) {
      var r = f.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) cp = +f.dataset.page;
      if (r.bottom > -vh && r.top < vh * 2 && f.contentWindow) f.contentWindow.postMessage({ hz: 1, type: 'view', top: r.top, vh: vh }, '*');
      if (r.top <= hh / 2 && r.bottom > hh / 2 && secs[f.dataset.page]) {
        var ly = hh / 2 - r.top, bands = secs[f.dataset.page];
        for (var i = 0; i < bands.length; i++) if (ly >= bands[i][0] && ly < bands[i][1]) { window.hzSetHeaderBg(bands[i][2]); break; }
      }
    });
    if (cp && cp !== curPage) { curPage = cp; if (window.hzSetCurrent) window.hzSetCurrent(cp); document.title = window.HZ_I18N ? (window.HZ_I18N.t(nav.pages[cp].title) + ' · ' + window.HZ_I18N.t('徽州木雕')) : nav.pages[cp].title + ' · 徽州木雕'; }
  }
  window.addEventListener('scroll', schedule, { passive: true }); window.addEventListener('resize', schedule);
  document.addEventListener('hz-language-change', function (ev) {
    var lang = ev.detail && ev.detail.language || (window.HZ_I18N ? window.HZ_I18N.getLanguage() : 'zh');
    frames.forEach(function (f) { f.contentWindow.postMessage({ hz: 1, type: 'language', language: lang }, '*'); });
    if (curPage) document.title = window.HZ_I18N ? (window.HZ_I18N.t(nav.pages[curPage].title) + ' · ' + window.HZ_I18N.t('徽州木雕')) : nav.pages[curPage].title;
  });
  if (window.hzSetHeaderBg) window.hzSetHeaderBg('#F6F4EF');
  schedule();
  /* honour #p07 etc. once frames have their real height */
  if (location.hash) setTimeout(function () { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }, 900);
})();
