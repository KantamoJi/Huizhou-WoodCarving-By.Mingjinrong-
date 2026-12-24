/* Linked hotspots: elements with data-hot="k" and data-hot-target="k" highlight each other
   on hover / focus / click. Used on pages 05, 11 and 15. */
(function () {
  var hots = document.querySelectorAll('[data-hot]'), tg = document.querySelectorAll('[data-hot-target]');
  function set(k) {
    hots.forEach(function (e) { e.classList.toggle('is-active', e.getAttribute('data-hot') === k); });
    tg.forEach(function (e) { e.classList.toggle('is-active', e.getAttribute('data-hot-target') === k); });
  }
  var pinned = null;
  hots.forEach(function (h) {
    var k = h.getAttribute('data-hot');
    h.addEventListener('mouseenter', function () { set(k); });
    h.addEventListener('focus', function () { set(k); });
    h.addEventListener('mouseleave', function () { set(pinned); });
    h.addEventListener('blur', function () { set(pinned); });
    h.addEventListener('click', function () { pinned = pinned === k ? null : k; set(pinned); });
  });
  tg.forEach(function (t) {
    var k = t.getAttribute('data-hot-target');
    t.addEventListener('mouseenter', function () { set(k); });
    t.addEventListener('mouseleave', function () { set(pinned); });
  });
})();
