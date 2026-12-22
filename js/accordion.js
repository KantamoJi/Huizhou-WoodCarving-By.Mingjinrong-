/* Accordion: .acc-item > button.acc-btn + .acc-panel */
document.querySelectorAll('.acc-item').forEach(function (item) {
  var btn = item.querySelector('.acc-btn');
  btn.addEventListener('click', function () {
    var open = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
});
