/* Shared behaviour for every page.
   - normal mode : builds the header from SITE_NAV, keeps it readable over any section colour, mobile menu
   - ?embed=1    : page is shown inside all.html (continuous scroll) -> no header, reports its size to the parent
   - data-mode="all" (all.html): header links scroll to #pNN instead of opening pages */
(function () {
  var nav = window.SITE_NAV; if (!nav) return;
  var tr = function (s) { return window.HZ_I18N ? window.HZ_I18N.t(s) : s; };
  var embed = /[?&]embed=1/.test(location.search);
  var allMode = document.body.getAttribute('data-mode') === 'all';
  var hd = document.getElementById('site-header');
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  function pageOfUrl(u) {
    var a = document.createElement('a'); a.href = u; var p = a.pathname;
    for (var k in nav.pages) { var f = nav.pages[k].file; if (p.slice(-f.length) === f && (f !== 'index.html' || !/pages\//.test(p))) return +k; }
    return 0;
  }

  /* ---------------- embedded inside all.html ---------------- */
  if (embed) {
    document.documentElement.classList.add('embed');
    if (hd) hd.parentNode.removeChild(hd);
    var me = +document.body.getAttribute('data-page'), pageEl = document.querySelector('.page'), lastSig = '';
    /* timer based (not requestAnimationFrame / ResizeObserver): browsers pause those in off-screen frames */
    var post = function (force) {
      var height = Math.ceil(pageEl.getBoundingClientRect().height);
      var secs = [].map.call(document.querySelectorAll('.sec'), function (s) { var r = s.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), getComputedStyle(s).backgroundColor]; });
      var sig = height + '|' + secs.length + '|' + window.innerWidth;
      if (!force && sig === lastSig) return; lastSig = sig;
      parent.postMessage({ hz: 1, type: 'size', page: me, height: height, secs: secs }, '*');
    };
    post(true); setInterval(post, 300);
    window.addEventListener('load', function () { post(true); }); window.addEventListener('resize', function () { post(true); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { post(true); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
      var h = a.getAttribute('href'); if (!h || h.charAt(0) === '#') return;
      var p = pageOfUrl(a.href); if (p) { e.preventDefault(); parent.postMessage({ hz: 1, type: 'go', page: p }, '*'); }
    });

    /* Scroll reveal animation */
    var revealItems = document.querySelectorAll(
      'h1, h2, h3, p, .t, .im img'
    );

    revealItems.forEach(function (el) {
      el.classList.add('hz-reveal');
    });

    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.12
      });

      revealItems.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else {
      revealItems.forEach(function (el) {
        el.classList.add('is-revealed');
      });
    }

    return;
  }

  if (!hd) return;
  var root = hd.getAttribute('data-root') || '';
  var cur = parseInt(document.body.getAttribute('data-page'), 10);
  var href = function (n) { return allMode ? '#p' + pad(n) : root + nav.pages[n].file; };

  var h = '<div class="hd-in"><a class="hd-logo" href="' + href(1) + '" aria-label="' + tr(nav.brand.zh) + '">' +
    '<img src="' + root + nav.brand.logo + '" alt=""><span class="hd-name">' + tr(nav.brand.zh) + '</span>' +
    '<span class="hd-sub">' + nav.brand.en + '</span></a><nav class="hd-nav" aria-label="主导航">';
  nav.groups.forEach(function (g) {
    var on = g.pages.indexOf(cur) > -1;
    h += '<div class="hd-item' + (on ? ' on' : '') + '" data-pages="' + g.pages.join(',') + '" style="left:calc(' + g.x + '*var(--u))">' +
      '<a class="hd-link" href="' + href(g.pages[0]) + '"' + (on ? ' aria-current="page"' : '') + '>' + tr(g.label) + '</a>';
    if (g.pages.length > 1) {
      h += '<div class="hd-menu">';
      g.pages.forEach(function (p) { h += '<a href="' + href(p) + '" data-p="' + p + '" class="' + (p === cur ? 'cur' : '') + '"><b>' + pad(p) + '</b>' + tr(nav.pages[p].title) + '</a>'; });
      h += '</div>';
    }
    h += '</div>';
  });
  h += '</nav><div class="hd-language hd-language-desktop" aria-label="Language"><button type="button" data-hz-lang="zh">中文</button><button type="button" data-hz-lang="th">ไทย</button><button type="button" data-hz-lang="en">EN</button></div><button class="hd-burger" aria-label="菜单" aria-expanded="false"><i></i><i></i><i></i></button></div><div class="hd-panel">';
  h += '<div class="hd-mobile-language"><span>Language</span><div class="hd-language" aria-label="Language"><button type="button" data-hz-lang="zh">中文</button><button type="button" data-hz-lang="th">ไทย</button><button type="button" data-hz-lang="en">EN</button></div></div>';
  nav.groups.forEach(function (g) {
    h += '<h4>' + tr(g.label) + '</h4>';
    g.pages.forEach(function (p) { h += '<a href="' + href(p) + '" data-p="' + p + '" class="' + (p === cur ? 'cur' : '') + '"><b>' + pad(p) + '</b>' + tr(nav.pages[p].title) + '</a>'; });
  });
  h += '</div>';
  hd.innerHTML = h;
  if (window.HZ_I18N) window.HZ_I18N.apply(hd);
  var btn = hd.querySelector('.hd-burger');
  btn.addEventListener('click', function () {
    var o = hd.classList.toggle('hd-open'); btn.setAttribute('aria-expanded', o);
    document.documentElement.style.overflow = o ? 'hidden' : '';
  });
  hd.querySelectorAll('.hd-panel a').forEach(function (a) {
    a.addEventListener('click', function () { hd.classList.remove('hd-open'); document.documentElement.style.overflow = ''; btn.setAttribute('aria-expanded', 'false'); });
  });

  /* used by all.html to highlight the page currently in view */
  window.hzSetCurrent = function (n) {
    hd.querySelectorAll('.hd-item').forEach(function (it) {
      var on = it.getAttribute('data-pages').split(',').indexOf(String(n)) > -1;
      it.classList.toggle('on', on);
      var l = it.querySelector('.hd-link'); if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
    hd.querySelectorAll('[data-p]').forEach(function (a) { a.classList.toggle('cur', +a.getAttribute('data-p') === n); });
  };
  /* header colours follow the section underneath */
  function lum(rgb) { var m = rgb.match(/[\d.]+/g); if (!m) return 1; return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255; }
  var last = '';
  window.hzSetHeaderBg = function (bg) {
    if (!bg || bg === last) return; last = bg;
    hd.style.setProperty('--hdr-bg', bg);
    hd.style.setProperty('--hdr-fg', lum(bg) < 0.55 ? '#ffffff' : '#141414');
  };
  if (allMode) return;
  function tick() {
    var y = hd.getBoundingClientRect().height / 2, els = document.elementsFromPoint(window.innerWidth / 2, y), sec = null;
    for (var i = 0; i < els.length; i++) { if (els[i].classList && els[i].classList.contains('sec')) { sec = els[i]; break; } }
    window.hzSetHeaderBg(sec ? getComputedStyle(sec).backgroundColor : document.body.getAttribute('data-hdr-bg'));
  }
  tick(); window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', tick);
})();
