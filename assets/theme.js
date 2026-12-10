(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeBtn');
  var saved = null;
  try { saved = localStorage.getItem('nf-theme'); } catch (e) {}
  if (saved) { root.setAttribute('data-theme', saved); }
  function sync() {
    if (!btn) { return; }
    btn.textContent = root.getAttribute('data-theme') === 'light' ? 'Dark' : 'Light';
  }
  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('nf-theme', next); } catch (e) {}
      sync();
    });
  }
  sync();
})();
