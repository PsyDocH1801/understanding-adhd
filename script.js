  (function () {
    var root = document.documentElement;
    var stored = null;
    try { stored = localStorage.getItem('ua-theme'); } catch (e) {}
    if (stored === 'light' || stored === 'dark') root.setAttribute('data-theme', stored);
    var btn = document.getElementById('themeToggle');
    btn.addEventListener('click', function () {
      var isDark = root.getAttribute('data-theme') === 'dark' ||
        (!root.hasAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var next = isDark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('ua-theme', next); } catch (e) {}
    });
  })();
