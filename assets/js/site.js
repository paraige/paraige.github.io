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

  // ---------- Menu on narrow screens ----------

  // The header links do not fit on a phone: a button shows them below the header.
  var nav = document.querySelector('.top-nav');
  var topInner = document.querySelector('.top-inner');
  if (nav && topInner) {
    nav.id = nav.id || 'top-nav';
    var menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'menu-toggle';
    menuButton.setAttribute('aria-controls', nav.id);
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Menu');
    menuButton.innerHTML = '<span></span><span></span><span></span>';
    topInner.appendChild(menuButton);
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      menuButton.setAttribute('aria-expanded', String(open));
    };
    menuButton.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });
    // A link followed (often an anchor of the same page) closes the menu.
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });
  }

  // ---------- Screenshots enlarged on click ----------

  // Fitted to the screen first; a click on the image shows it at full size (scrollable),
  // useful on a phone. Escape, the close button or a click beside the image closes it.
  var lightbox = null;
  var lastFocus = null;
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.remove();
    lightbox = null;
    document.body.classList.remove('lightbox-open');
    if (lastFocus) lastFocus.focus();
  }
  function openLightbox(img) {
    lastFocus = document.activeElement;
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', img.alt || 'Screenshot');
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'lightbox-close';
    close.setAttribute('aria-label', root.dataset.lang === 'fr' ? 'Fermer' : 'Close');
    close.textContent = '×';
    var big = document.createElement('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    lightbox.appendChild(close);
    lightbox.appendChild(big);
    document.body.appendChild(lightbox);
    document.body.classList.add('lightbox-open');
    close.focus();
    close.addEventListener('click', closeLightbox);
    big.addEventListener('click', function (event) {
      event.stopPropagation();
      lightbox.classList.toggle('actual');
    });
    lightbox.addEventListener('click', closeLightbox);
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeLightbox();
  });
  document.querySelectorAll('.window img').forEach(function (img) {
    img.classList.add('zoomable');
    img.tabIndex = 0;
    img.addEventListener('click', function () { openLightbox(img); });
    img.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(img);
      }
    });
  });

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
