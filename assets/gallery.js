// 사진 크게 보기 + 종류별 보기 (사진 묶음마다 따로 동작)
(function () {
  var dlg = document.querySelector('dialog.viewer');
  var canModal = dlg && dlg.showModal;
  var big = dlg && dlg.querySelector('img');
  var cap = dlg && dlg.querySelector('p');
  var group = [];
  var current = 0;

  function visible() { return group.filter(function (li) { return !li.hidden; }); }
  function show(li) {
    var img = li.querySelector('img');
    big.src = img.getAttribute('src');
    big.alt = img.alt;
    cap.textContent = li.querySelector('figcaption').textContent;
    current = visible().indexOf(li);
  }
  function step(d) {
    var v = visible();
    show(v[(current + d + v.length) % v.length]);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.gallery'), function (gal) {
    var items = Array.prototype.slice.call(gal.querySelectorAll('li'));
    if (canModal) {
      items.forEach(function (li) {
        li.querySelector('button').addEventListener('click', function () { group = items; show(li); dlg.showModal(); });
      });
    }
    var section = gal.closest('section') || document;
    var buttons = Array.prototype.slice.call(section.querySelectorAll('.filters button'));
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-filter');
        buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        items.forEach(function (li) { li.hidden = k !== 'all' && li.getAttribute('data-kind') !== k; });
      });
    });
  });

  if (!canModal) return;
  dlg.querySelector('[data-prev]').addEventListener('click', function () { step(-1); });
  dlg.querySelector('[data-next]').addEventListener('click', function () { step(1); });
  dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
})();
