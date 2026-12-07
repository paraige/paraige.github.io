// Paraige documentation: the sidebar of topics, built from the list below (the only one: every
// page of docs/ uses it), the current page, previous / next links, and the sidebar button on narrow
// screens. Without it, the docs home (docs/index.html) still lists every topic.
// A new page: add it here, and its card in docs/index.html.
(function () {
  var SECTIONS = [
    { fr: 'Démarrer', en: 'Getting started', pages: [
      ['index', 'Bienvenue', 'Welcome'],
      ['install', 'Installer et mettre à jour', 'Install and update'],
      ['first-steps', 'Premiers pas', 'First steps'],
      ['concepts', 'Les notions de Paraige', 'Key concepts']
    ] },
    { fr: 'Votre patrimoine', en: 'Your wealth', pages: [
      ['owners', 'Détenteurs et quotes-parts', 'Owners and shares'],
      ['accounts', 'Banques et comptes', 'Banks and accounts'],
      ['deferred-card', 'Cartes à débit différé', 'Deferred debit cards'],
      ['balances', 'Soldes', 'Balances'],
      ['assets', 'Actifs', 'Assets'],
      ['prices', 'Cours des actifs', 'Asset prices'],
      ['loans', 'Emprunts', 'Loans'],
      ['currencies', 'Devises', 'Currencies']
    ] },
    { fr: 'Vos mouvements', en: 'Your transactions', pages: [
      ['import', 'Importer des relevés', 'Import statements'],
      ['csv-formats', 'Formats CSV', 'CSV formats'],
      ['enable-banking', 'Synchronisation bancaire', 'Bank sync'],
      ['transactions', 'Mouvements', 'Transactions'],
      ['categorization', 'Catégories et règles', 'Categories and rules'],
      ['budgets', 'Objectifs budgétaires', 'Budget targets'],
      ['recurring', 'Frais fixes', 'Fixed charges'],
      ['holidays', 'Vacances', 'Holidays']
    ] },
    { fr: 'Comprendre', en: 'Understand', pages: [
      ['home', 'Accueil', 'Home'],
      ['cashflow', 'Flux', 'Cash flow'],
      ['recap', 'Récap et détentions', 'Recap and holdings'],
      ['projection', 'Projection', 'Projection'],
      ['alerts', 'Alertes', 'Alerts']
    ] },
    { fr: 'Données et sécurité', en: 'Data and security', pages: [
      ['backups', 'Sauvegardes et données', 'Backups and data'],
      ['security', 'Sécurité', 'Security'],
      ['privacy', 'Confidentialité', 'Privacy'],
      ['assistant', 'Assistant (MCP)', 'Assistant (MCP)'],
      ['database', 'La base de données', 'The database']
    ] },
    { fr: 'Réglages et aide', en: 'Settings and help', pages: [
      ['settings', 'Paramètres et apparence', 'Settings and appearance'],
      ['shortcuts', 'Raccourcis clavier', 'Keyboard shortcuts'],
      ['faq', 'Questions fréquentes', 'FAQ']
    ] }
  ];

  var nav = document.querySelector('[data-docs-nav]');
  if (!nav) return;
  var current = document.body.dataset.page;

  // Both languages; site.css shows the chosen one.
  function bilingual(fr, en) {
    var fragment = document.createDocumentFragment();
    [['en', en], ['fr', fr]].forEach(function (pair) {
      var span = document.createElement('span');
      span.lang = pair[0];
      span.textContent = pair[1];
      fragment.appendChild(span);
    });
    return fragment;
  }

  // ---------- Sidebar ----------

  var order = [];
  SECTIONS.forEach(function (section, index) {
    var title = document.createElement('h2');
    title.id = 'docs-nav-' + index;
    title.appendChild(bilingual(section.fr, section.en));
    var list = document.createElement('ul');
    list.setAttribute('aria-labelledby', title.id);
    section.pages.forEach(function (page) {
      var item = document.createElement('li');
      var link = document.createElement('a');
      link.href = page[0] + '.html';
      link.appendChild(bilingual(page[1], page[2]));
      if (page[0] === current) link.setAttribute('aria-current', 'page');
      item.appendChild(link);
      list.appendChild(item);
      order.push(page);
    });
    nav.appendChild(title);
    nav.appendChild(list);
  });

  // The current page in view when the sidebar scrolls (small windows).
  var active = nav.querySelector('[aria-current="page"]');
  if (active && active.offsetTop > nav.clientHeight - 60) {
    nav.scrollTop = active.offsetTop - nav.clientHeight / 2;
  }

  // ---------- Previous / next ----------

  var pager = document.querySelector('[data-docs-pager]');
  var position = -1;
  order.forEach(function (page, index) { if (page[0] === current) position = index; });
  function pagerLink(page, kind, fr, en) {
    var link = document.createElement('a');
    link.className = kind;
    link.href = page[0] + '.html';
    var small = document.createElement('small');
    small.appendChild(bilingual(fr, en));
    var name = document.createElement('span');
    name.appendChild(bilingual(page[1], page[2]));
    link.appendChild(small);
    link.appendChild(name);
    return link;
  }
  if (pager && position >= 0) {
    if (position > 0) pager.appendChild(pagerLink(order[position - 1], 'prev', '← Précédent', '← Previous'));
    if (position < order.length - 1) pager.appendChild(pagerLink(order[position + 1], 'next', 'Suivant →', 'Next →'));
  }

  // ---------- Narrow screens: the sidebar behind a button ----------

  var toggle = document.querySelector('.docs-nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
})();
