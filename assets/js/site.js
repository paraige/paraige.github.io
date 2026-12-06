// Paraige website: language switch and the pages explorer. Works without it (English, Home).
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  // Screenshots next to this script (assets/img/), from the home page as from docs/.
  var script = document.currentScript;
  var images = script ? new URL('../img/', script.src).href : 'assets/img/';

  // ---------- Language ----------

  function setLang(lang, save) {
    root.lang = lang;
    root.dataset.lang = lang;
    if (save) {
      try { localStorage.setItem('paraige-lang', lang); } catch (e) {}
    }
    document.querySelectorAll('[data-set-lang]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    });
    // Screenshots in the chosen language.
    document.querySelectorAll('img[data-shot]').forEach(function (img) {
      img.src = images + img.dataset.shot + '-' + lang + '.webp';
    });
    // Each page gives its titles on <html data-title-en data-title-fr>.
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (button) {
    button.addEventListener('click', function () { setLang(button.dataset.setLang, true); });
  });
  setLang(root.dataset.lang === 'fr' ? 'fr' : 'en', false);

  // ---------- Pages explorer ----------

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.explorer-nav [role="tab"]'));
  var panel = document.getElementById('panel-pages');
  if (!tabs.length || !panel) return;
  var shot = panel.querySelector('img[data-shot]');
  var texts = panel.querySelectorAll('.page-text');

  // Warm the cache so switching pages does not flash.
  tabs.forEach(function (tab) {
    var preload = new Image();
    preload.src = images + tab.dataset.page + '-' + root.dataset.lang + '.webp';
  });

  function select(tab, focus) {
    tabs.forEach(function (other) {
      var selected = other === tab;
      other.setAttribute('aria-selected', String(selected));
      other.tabIndex = selected ? 0 : -1;
    });
    var page = tab.dataset.page;
    shot.dataset.shot = page;
    shot.src = images + page + '-' + root.dataset.lang + '.webp';
    texts.forEach(function (text) { text.hidden = text.dataset.page !== page; });
    var name = tab.querySelector('[lang="' + root.dataset.lang + '"]');
    shot.alt = name ? name.textContent : '';
    panel.setAttribute('aria-labelledby', tab.id);
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { select(tab, false); });
    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        select(next, true);
      }
    });
  });
})();
