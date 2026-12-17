(function () {
  var root = document.documentElement;

  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* Language */
  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
  }
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-set-lang');
      setLang(l);
      save('lang', l);
    });
  });
  setLang(root.getAttribute('data-lang') || 'id');

  /* Theme: follows the system until the visitor picks one. */
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function current() {
    var t = root.getAttribute('data-theme');
    return t || (mq.matches ? 'dark' : 'light');
  }
  document.getElementById('theme-btn').addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    save('theme', next);
  });

  /* Email: make it clickable without publishing it as plain mailto text. */
  var el = document.getElementById('email');
  if (el) {
    var addr = ['andi.prianto', 'gmail.com'].join('@');
    var a = document.createElement('a');
    a.href = 'mailto:' + addr;
    a.textContent = addr;
    el.textContent = '';
    el.appendChild(a);
  }
})();
