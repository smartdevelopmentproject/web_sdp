/*
 * SDP – Smart Development Projects · Prototipo estático.
 * Orden de carga (ver <head>/<body> de cada página): data/*.js -> i18n/*.js -> app.js
 * Sin dependencias externas. No envía datos a ningún servidor.
 */
(function () {
  'use strict';

  var SITE = {
    url: 'https://smartdevproject.com',
    whatsapp: '573116242610',
    email: 'juan.fernandez@smartdevproject.com',
    instagram: 'https://www.instagram.com/smartdevproject/',
    langs: ['es', 'en'],
    defaultLang: 'es',
    ogLocales: { es: 'es_CO', en: 'en_US' }
  };

  var NAV = [
    { key: 'home', href: 'index.html', label: 'nav.home' },
    { key: 'services', href: 'servicios.html', label: 'nav.services' },
    { key: 'portfolio', href: 'portafolio.html', label: 'nav.portfolio' },
    { key: 'products', href: 'productos.html', label: 'nav.products' },
    { key: 'about', href: 'nosotros.html', label: 'nav.about' },
    { key: 'contact', href: 'contacto.html', label: 'nav.contact' }
  ];

  var PAGE_NAV = { home: 'home', services: 'services', service: 'services', portfolio: 'portfolio', products: 'products', about: 'about', contact: 'contact' };
  var CAT_ICON = { aplicaciones: 'app', web: 'web', integraciones: 'link', empresariales: 'layers' };

  var ICONS = {
    app: '<path d="M4 5h16v11H4zM9 20h6M12 16v4"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>'
  };

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = {
    lang: resolveLang(),
    page: document.body.getAttribute('data-page') || 'home',
    filters: { portfolio: 'all', products: 'all' }
  };

  /* ---------- Utilidades ---------- */

  function resolveLang() {
    var fromUrl = new URLSearchParams(window.location.search).get('lang');
    var stored = null;
    try { stored = localStorage.getItem('sdp-lang'); } catch (e) { stored = null; }
    var candidate = SITE.langs.indexOf(fromUrl) !== -1 ? fromUrl : stored;
    return SITE.langs.indexOf(candidate) !== -1 ? candidate : SITE.defaultLang;
  }

  function t(key, vars) {
    var dict = window.SDP_I18N || {};
    var text = (dict[state.lang] && dict[state.lang][key]) || (dict[SITE.defaultLang] && dict[SITE.defaultLang][key]) || key;
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : ''; });
    }
    return text;
  }

  /* Valor bilingüe: string o { es, en }. */
  function L(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[state.lang] || value[SITE.defaultLang] || '';
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.chat) + '</svg>';
  }

  function pad(n) { return ('0' + n).slice(-2); }
  function uniq(arr) { return arr.filter(function (v, i) { return arr.indexOf(v) === i; }); }
  function q(sel) { return document.querySelector(sel); }
  function qa(sel) { return document.querySelectorAll(sel); }

  function allItems() {
    var items = [];
    SDP_SERVICES.forEach(function (cat) { items.push(cat); items = items.concat(cat.items); });
    return items.concat(SDP_PRODUCTS, SDP_PROJECTS);
  }

  function findById(id) {
    var found = null;
    allItems().forEach(function (it) { if (it.id === id) found = it; });
    return found;
  }

  function itemName(id) {
    var item = findById(id);
    return item ? L(item.name || item.title) : '';
  }

  /* ---------- Componentes compartidos ---------- */

  function skipHtml() {
    return '<a class="skip-link" href="#main" data-i18n="skip"></a>';
  }

  function langSwitchHtml() {
    return '<div class="lang-switch" role="group" data-i18n-attr="aria-label:lang.label">' +
      SITE.langs.map(function (l) {
        return '<button type="button" class="lang-switch__btn" data-lang-switch="' + l + '" aria-pressed="false">' + l.toUpperCase() + '</button>';
      }).join('') + '</div>';
  }

  function headerHtml() {
    var current = PAGE_NAV[state.page] || '';
    var links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '" data-i18n="' + n.label + '"' + (n.key === current ? ' aria-current="page"' : '') + '></a></li>';
    }).join('');
    return '<header class="site-header" id="site-header">' +
      '<div class="container site-header__inner">' +
        '<a class="brand" href="index.html" aria-label="SDP Smart Development Projects">' +
          '<img src="assets/img/brand/sdp-logo-dark.png" alt="" width="410" height="210">' +
        '</a>' +
        '<div class="header-tools">' + langSwitchHtml() + '</div>' +
        '<button class="nav-toggle" type="button" id="nav-toggle" aria-expanded="false" aria-controls="site-nav">' +
          '<span class="nav-toggle__bars" aria-hidden="true"></span>' +
          '<span class="visually-hidden" data-i18n="nav.menu"></span>' +
        '</button>' +
        '<nav class="site-nav" id="site-nav" data-i18n-attr="aria-label:nav.main">' +
          '<ul class="site-nav__list">' + links +
            '<li class="site-nav__cta"><a class="btn btn--primary" href="contacto.html#cotizacion" data-i18n="nav.quote"></a></li>' +
          '</ul>' +
        '</nav>' +
        '<a class="btn btn--primary btn--sm header-cta" href="contacto.html#cotizacion" data-i18n="nav.quote"></a>' +
      '</div>' +
    '</header>';
  }

  function footerHtml() {
    var navLinks = NAV.map(function (n) {
      return '<li><a href="' + n.href + '" data-i18n="' + n.label + '"></a></li>';
    }).join('');
    return '<footer class="site-footer">' +
      '<div class="container site-footer__grid">' +
        '<div class="site-footer__brand">' +
          '<img src="assets/img/brand/sdp-logo-dark.png" alt="SDP Smart Development Projects" width="410" height="210" loading="lazy">' +
          '<p data-i18n="footer.tagline"></p>' +
        '</div>' +
        '<div><h2 class="footer-title" data-i18n="footer.nav"></h2><ul class="footer-list">' + navLinks + '</ul></div>' +
        '<div><h2 class="footer-title" data-i18n="footer.services"></h2><ul class="footer-list">' +
          '<li><a href="servicio.html?c=aplicaciones" data-i18n="cat.aplicaciones"></a></li>' +
          '<li><a href="servicio.html?c=web" data-i18n="cat.web"></a></li>' +
          '<li><a href="productos.html" data-i18n="nav.products"></a></li>' +
        '</ul></div>' +
        '<div><h2 class="footer-title" data-i18n="footer.contact"></h2><ul class="footer-list">' +
          '<li><a href="#" data-wa="general">WhatsApp +57 311 624 2610</a></li>' +
          '<li><a href="mailto:' + SITE.email + '">' + SITE.email + '</a></li>' +
          '<li><a href="' + SITE.url + '/">smartdevproject.com</a></li>' +
          '<li><a href="' + SITE.instagram + '" target="_blank" rel="noopener">@smartdevproject</a></li>' +
          '<li data-i18n="footer.city"></li>' +
        '</ul></div>' +
      '</div>' +
      '<div class="container site-footer__bottom">' +
        '<p>&copy; <span data-year></span> Smart Development Projects. <span data-i18n="footer.rights"></span></p>' +
      '</div>' +
    '</footer>';
  }

  function waFloatHtml() {
    return '<a class="wa-float" href="#" data-wa="general" target="_blank" rel="noopener" data-i18n-attr="aria-label:wa.floatLabel">' +
      icon('chat') + '<span class="wa-float__label" aria-hidden="true" data-i18n="wa.floatLabel"></span></a>';
  }

  function dialogHtml() {
    return '<dialog class="detail-dialog" id="detail-dialog" aria-labelledby="detail-title">' +
      '<form method="dialog" class="detail-dialog__close">' +
        '<button class="icon-btn" type="submit" data-i18n-attr="aria-label:btn.close">' + icon('close') + '</button>' +
      '</form>' +
      '<div class="detail-dialog__body" id="detail-body"></div>' +
    '</dialog>';
  }

  function mountComponents() {
    document.body.insertAdjacentHTML('afterbegin', skipHtml() + headerHtml());
    var main = q('#main');
    if (main) main.insertAdjacentHTML('afterend', footerHtml());
    document.body.insertAdjacentHTML('beforeend', waFloatHtml() + dialogHtml());
  }

  /* ---------- Idioma y metadatos ---------- */

  function translateDom(root) {
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    root.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
  }

  function setContent(selector, value) {
    var el = q(selector);
    if (el) el.setAttribute('content', value);
  }

  function setMeta(title, description) {
    document.title = title;
    setContent('meta[name="description"]', description);
    setContent('meta[property="og:title"]', title);
    setContent('meta[property="og:description"]', description);
    setContent('meta[name="twitter:title"]', title);
    setContent('meta[name="twitter:description"]', description);
    setContent('meta[property="og:locale"]', SITE.ogLocales[state.lang]);
  }

  function applyPageMeta() {
    if (state.page === 'service') return;
    var key = 'meta.' + state.page + '.';
    setMeta(t(key + 'title'), t(key + 'description'));
  }

  function updateLangButtons() {
    qa('[data-lang-switch]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-switch') === state.lang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });
  }

  /* ---------- WhatsApp ---------- */

  function waLink(message) {
    return 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(message);
  }

  function waMessage(type, id) {
    if (type === 'general') return t('wa.general');
    var name = itemName(id);
    if (type === 'project') return t('wa.project', { item: name });
    if (type === 'info') return t('wa.info', { item: name });
    return t('wa.quote', { item: name });
  }

  function updateWaLinks(root) {
    (root || document).querySelectorAll('a[data-wa]').forEach(function (a) {
      var message = waMessage(a.getAttribute('data-wa'), a.getAttribute('data-wa-item'));
      a.href = waLink(message);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  /* ---------- Renderizado de componentes ---------- */

  function stepsHtml(steps) {
    return steps.map(function (s, i) {
      return '<li class="step" data-reveal><span class="step__num">' + pad(i + 1) + '</span>' +
        '<h3 class="step__title">' + esc(L(s.title)) + '</h3>' +
        '<p class="step__text">' + esc(L(s.text)) + '</p></li>';
    }).join('');
  }

  function faqHtml(items, group) {
    return '<div class="faq-list">' + items.map(function (f) {
      return '<details class="faq-item" name="' + group + '">' +
        '<summary><span>' + esc(L(f.q)) + '</span><span class="faq-item__icon" aria-hidden="true"></span></summary>' +
        '<div class="faq-item__body"><p>' + esc(L(f.a)) + '</p></div></details>';
    }).join('') + '</div>';
  }

  function renderServices(el, detailed) {
    if (!el) return;
    el.innerHTML = SDP_SERVICES.map(function (cat, i) {
      var tone = i % 2 === 0 ? 'dark' : 'light';
      var items = cat.items.map(function (it) {
        return detailed
          ? '<li><strong>' + esc(L(it.name)) + '</strong><span>' + esc(L(it.desc)) + '</span></li>'
          : '<li>' + esc(L(it.name)) + '</li>';
      }).join('');
      return '<article class="service-panel service-panel--' + tone + '" data-reveal>' +
        '<div class="service-panel__head"><span class="service-panel__num">' + pad(i + 1) + '</span>' +
          '<span class="service-panel__icon">' + icon(cat.icon) + '</span></div>' +
        '<h3 class="service-panel__title">' + esc(L(cat.title)) + '</h3>' +
        '<p class="service-panel__text">' + esc(L(cat.summary)) + '</p>' +
        '<ul class="service-panel__list">' + items + '</ul>' +
        '<a class="link-arrow" href="servicio.html?c=' + cat.id + '">' + esc(t('btn.explore')) + icon('arrow') + '</a>' +
      '</article>';
    }).join('');
  }

  function renderServiceDetail(el) {
    if (!el) return;
    var id = new URLSearchParams(window.location.search).get('c');
    var cat = SDP_SERVICES.filter(function (c) { return c.id === id; })[0];
    if (!cat) {
      setMeta(t('meta.services.title'), t('meta.services.description'));
      el.innerHTML = '<section class="section"><div class="container"><p>' + esc(t('svc.notFound')) + '</p>' +
        '<a class="btn btn--ghost" href="servicios.html">' + esc(t('btn.allServices')) + '</a></div></section>';
      return;
    }
    var name = L(cat.title);
    setMeta(t('meta.service.title', { name: name }), L(cat.summary));
    setContent('meta[property="og:url"]', SITE.url + '/servicio.html?c=' + cat.id);
    var canonical = q('link[rel="canonical"]');
    if (canonical) canonical.href = SITE.url + '/servicio.html?c=' + cat.id;

    var list = function (arr) {
      return '<ul class="check-list">' + arr.map(function (x) {
        return '<li>' + icon('check') + '<span>' + esc(L(x)) + '</span></li>';
      }).join('') + '</ul>';
    };
    var section = function (titleKey, inner, tone) {
      return '<section class="section' + (tone ? ' section--' + tone : '') + '"><div class="container">' +
        '<h2 class="section-title" data-reveal>' + esc(t(titleKey)) + '</h2>' + inner + '</div></section>';
    };
    var faq = SDP_FAQ.filter(function (f) { return f.category === cat.faqCategory; });

    el.innerHTML = [
      '<section class="page-hero">' +
        '<div class="container page-hero__inner">' +
          '<p class="eyebrow">' + esc(t('svc.hero.eyebrow')) + '</p>' +
          '<h1 class="page-hero__title">' + esc(name) + '</h1>' +
          '<p class="page-hero__lead">' + esc(L(cat.lead)) + '</p>' +
          '<div class="hero__actions">' +
            '<a class="btn btn--primary" href="contacto.html?interes=' + cat.id + '#cotizacion">' + esc(t('btn.quote')) + '</a>' +
            '<a class="btn btn--ghost" href="#" data-wa="quote" data-wa-item="' + cat.id + '">' + esc(t('btn.whatsapp')) + '</a>' +
          '</div>' +
        '</div>' +
      '</section>',
      section('svc.section.includes', '<div class="item-grid">' + cat.items.map(function (it) {
        return '<article class="item-card" data-reveal>' + icon('check') +
          '<h3>' + esc(L(it.name)) + '</h3><p>' + esc(L(it.desc)) + '</p></article>';
      }).join('') + '</div>'),
      section('svc.section.needs', list(cat.needs), 'paper'),
      section('svc.section.benefits', list(cat.benefits)),
      section('svc.section.features', '<div class="chip-list">' + cat.features.map(function (f) {
        return '<span class="chip-static">' + esc(L(f)) + '</span>';
      }).join('') + '</div>', 'paper'),
      section('svc.section.process', '<ol class="steps">' + stepsHtml(cat.process) + '</ol>'),
      faq.length ? section('svc.section.faq', faqHtml(faq, 'faq-' + cat.id), 'paper') : '',
      '<section class="cta-band"><div class="container cta-band__inner">' +
        '<div><h2>' + esc(t('svc.cta.title')) + '</h2><p>' + esc(t('svc.cta.lead')) + '</p></div>' +
        '<div class="cta-band__actions">' +
          '<a class="btn btn--primary" href="contacto.html?interes=' + cat.id + '#cotizacion">' + esc(t('btn.quote')) + '</a>' +
          '<a class="btn btn--ghost" href="#" data-wa="quote" data-wa-item="' + cat.id + '">' + esc(t('btn.whatsapp')) + '</a>' +
        '</div></div></section>'
    ].join('');
    updateWaLinks(el);
  }

  function renderFaqGroups(el) {
    if (!el) return;
    el.innerHTML = SDP_FAQ_CATEGORIES.map(function (cat) {
      var items = SDP_FAQ.filter(function (f) { return f.category === cat; });
      if (!items.length) return '';
      return '<div class="faq-group" data-reveal><h3 class="faq-group__title">' + esc(t('faq.cat.' + cat)) + '</h3>' +
        faqHtml(items, 'faq-' + cat) + '</div>';
    }).join('');
  }

  function renderHomeFaq(el) {
    if (!el) return;
    el.innerHTML = faqHtml(SDP_FAQ.filter(function (f) { return f.home; }), 'faq-home');
  }

  function renderSteps(el, steps) {
    if (el) el.innerHTML = stepsHtml(steps);
  }

  function cardHtml(kind, item) {
    var isProject = kind === 'project';
    var badge = isProject ? t('badge.demo') : t('badge.example');
    var tags = '';
    if (isProject) {
      tags = '<ul class="tags">' + (item.tech.length
        ? item.tech.map(function (x) { return '<li class="tag">' + esc(x) + '</li>'; }).join('')
        : '<li class="tag tag--muted">' + esc(t('tech.pending')) + '</li>') + '</ul>';
    }
    var actions = isProject
      ? '<a class="link-btn" href="#" data-wa="project" data-wa-item="' + item.id + '">' + esc(t('btn.info')) + '</a>'
      : '<a class="btn btn--primary btn--sm" href="contacto.html?interes=' + item.id + '#cotizacion">' + esc(t('btn.quote')) + '</a>' +
        '<a class="link-btn" href="#" data-wa="info" data-wa-item="' + item.id + '">' + esc(t('btn.info')) + '</a>';
    return '<article class="work-card" data-reveal>' +
      '<div class="work-card__cover cover--' + item.category + '" aria-hidden="true">' +
        '<span class="work-card__icon">' + icon(CAT_ICON[item.category] || 'chat') + '</span>' +
        '<span class="badge">' + esc(badge) + '</span>' +
      '</div>' +
      '<div class="work-card__body">' +
        '<p class="work-card__cat">' + esc(t('cat.' + item.category)) + '</p>' +
        '<h3 class="work-card__title">' + esc(L(item.name)) + '</h3>' +
        '<p class="work-card__text">' + esc(L(item.desc)) + '</p>' +
        tags +
        '<div class="work-card__actions">' +
          '<button type="button" class="link-btn" data-open="' + item.id + '">' + esc(t('btn.details')) + '</button>' +
          actions +
        '</div>' +
      '</div></article>';
  }

  function renderFeatured(el, kind, limit) {
    if (!el) return;
    var items = kind === 'project' ? SDP_PROJECTS : SDP_PRODUCTS;
    el.innerHTML = items.slice(0, limit).map(function (i) { return cardHtml(kind, i); }).join('');
  }

  function renderFilterableGrid(kind, scope) {
    var grid = q('[data-render="' + scope + '-grid"]');
    if (!grid) return;
    var items = kind === 'project' ? SDP_PROJECTS : SDP_PRODUCTS;
    var chips = q('[data-filter-scope="' + scope + '"]');
    var active = state.filters[scope];
    var cats = uniq(items.map(function (i) { return i.category; }));
    if (chips) {
      chips.innerHTML = ['all'].concat(cats).map(function (c) {
        return '<button type="button" class="chip" data-filter="' + c + '" aria-pressed="' + (c === active ? 'true' : 'false') + '">' + esc(t('cat.' + c)) + '</button>';
      }).join('');
    }
    var list = items.filter(function (i) { return active === 'all' || i.category === active; });
    grid.innerHTML = list.length
      ? list.map(function (i) { return cardHtml(kind, i); }).join('')
      : '<p class="empty-state">' + esc(t('products.empty')) + '</p>';
  }

  /* ---------- Diálogo de detalle ---------- */

  function openDetail(id) {
    var kind = 'project';
    var item = SDP_PROJECTS.filter(function (p) { return p.id === id; })[0];
    if (!item) {
      kind = 'product';
      item = SDP_PRODUCTS.filter(function (p) { return p.id === id; })[0];
    }
    if (!item) return;

    var isProject = kind === 'project';
    var body = q('#detail-body');
    var extra = isProject
      ? '<h3>' + esc(t('dialog.scope')) + '</h3><ul class="check-list">' + item.scope.map(function (s) {
          return '<li>' + icon('check') + '<span>' + esc(L(s)) + '</span></li>';
        }).join('') + '</ul>' +
        '<h3>' + esc(t('dialog.tech')) + '</h3><ul class="tags">' + (item.tech.length
          ? item.tech.map(function (x) { return '<li class="tag">' + esc(x) + '</li>'; }).join('')
          : '<li class="tag tag--muted">' + esc(t('tech.pending')) + '</li>') + '</ul>'
      : '<h3>' + esc(t('dialog.features')) + '</h3><ul class="check-list">' + item.features.map(function (f) {
          return '<li>' + icon('check') + '<span>' + esc(L(f)) + '</span></li>';
        }).join('') + '</ul>' +
        '<h3>' + esc(t('dialog.info')) + '</h3><p>' + esc(L(item.info)) + '</p>' +
        '<p><strong>' + esc(t('dialog.price')) + ':</strong> ' + esc(t('price.onRequest')) + '</p>';
    var actions = isProject
      ? '<a class="btn btn--ghost" href="#" data-wa="project" data-wa-item="' + id + '">' + esc(t('btn.info')) + '</a>'
      : '<a class="btn btn--primary" href="contacto.html?interes=' + id + '#cotizacion">' + esc(t('btn.quote')) + '</a>' +
        '<a class="btn btn--ghost" href="#" data-wa="info" data-wa-item="' + id + '">' + esc(t('btn.info')) + '</a>';

    body.innerHTML =
      '<p class="eyebrow">' + esc(t(isProject ? 'badge.demo' : 'badge.example')) + ' · ' + esc(t('cat.' + item.category)) + '</p>' +
      '<h2 id="detail-title">' + esc(L(item.name)) + '</h2>' +
      '<p class="detail-dialog__lead">' + esc(L(item.desc)) + '</p>' +
      extra +
      '<div class="detail-dialog__actions">' + actions + '</div>';
    updateWaLinks(body);

    var dialog = q('#detail-dialog');
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
  }

  /* ---------- Formulario de cotización ---------- */

  var RULES = {
    name: function (v) { return !v ? 'form.error.required' : v.length < 2 ? 'form.error.name' : ''; },
    email: function (v) { return !v ? 'form.error.required' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'form.error.email'; },
    phone: function (v) {
      if (!v) return 'form.error.required';
      var digits = v.replace(/\D/g, '');
      return /^\+?[\d\s()\-]+$/.test(v) && digits.length >= 7 && digits.length <= 15 ? '' : 'form.error.phone';
    },
    service: function (v) { return v ? '' : 'form.error.service'; },
    message: function (v) { return !v ? 'form.error.required' : v.length < 20 ? 'form.error.message' : ''; }
  };

  function fieldValue(form, name) {
    return (form.elements[name].value || '').trim();
  }

  function validateField(form, name) {
    var key = RULES[name](fieldValue(form, name));
    var field = form.elements[name];
    var errorEl = document.getElementById('err-' + name);
    field.setAttribute('aria-invalid', key ? 'true' : 'false');
    if (errorEl) {
      errorEl.textContent = key ? t(key) : '';
      errorEl.hidden = !key;
    }
    return !key;
  }

  function validateAll(form) {
    var first = null;
    Object.keys(RULES).forEach(function (name) {
      if (!validateField(form, name) && !first) first = form.elements[name];
    });
    if (first) {
      setFormStatus(t('form.status.summary'));
      first.focus();
    }
    return !first;
  }

  function contactData(form) {
    var svc = fieldValue(form, 'service');
    return {
      name: fieldValue(form, 'name'),
      company: fieldValue(form, 'company'),
      email: fieldValue(form, 'email'),
      phone: fieldValue(form, 'phone'),
      interest: svc === 'other' ? t('form.service.other') : itemName(svc),
      message: fieldValue(form, 'message')
    };
  }

  function contactText(d) {
    var intro = t('wa.form.intro', {
      name: d.name,
      company: d.company ? t('wa.form.companyFor', { company: d.company }) : ''
    });
    var lines = [t('form.name') + ': ' + d.name];
    if (d.company) lines.push(t('form.company') + ': ' + d.company);
    lines.push(t('form.email') + ': ' + d.email);
    lines.push(t('form.phone') + ': ' + d.phone);
    lines.push(t('form.service') + ': ' + d.interest);
    lines.push(t('form.message') + ':', d.message);
    return { intro: intro, lines: lines };
  }

  function setFormStatus(text, linkUrl) {
    var status = q('#form-status');
    if (!status) return;
    status.textContent = text;
    if (linkUrl) {
      var a = document.createElement('a');
      a.href = linkUrl;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'WhatsApp';
      status.append(' ', a);
    }
  }

  function sendWhatsApp(form) {
    if (!validateAll(form)) return;
    var c = contactText(contactData(form));
    var url = waLink([c.intro, ''].concat(c.lines).join('\n'));
    var win = window.open(url, '_blank');
    if (win) {
      win.opener = null;
      setFormStatus(t('form.status.wa'));
    } else {
      setFormStatus(t('form.status.blocked'), url);
    }
  }

  function sendMail(form) {
    if (!validateAll(form)) return;
    var d = contactData(form);
    var c = contactText(d);
    var subject = t('mail.subject', { interest: d.interest });
    var body = [c.intro, ''].concat(c.lines).join('\r\n');
    window.location.href = 'mailto:' + SITE.email +
      '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setFormStatus(t('form.status.mail'));
  }

  function renderInterestOptions(select) {
    if (!select) return;
    var current = select.value || new URLSearchParams(window.location.search).get('interes') || '';
    var option = function (value, label) {
      return '<option value="' + esc(value) + '">' + esc(label) + '</option>';
    };
    var services = SDP_SERVICES.map(function (cat) {
      return option(cat.id, L(cat.title)) + cat.items.map(function (it) {
        return option(it.id, '— ' + L(it.name));
      }).join('');
    }).join('');
    select.innerHTML = '<option value="">' + esc(t('form.service.placeholder')) + '</option>' +
      '<optgroup label="' + esc(t('form.service.group.services')) + '">' + services + '</optgroup>' +
      '<optgroup label="' + esc(t('form.service.group.products')) + '">' +
        SDP_PRODUCTS.map(function (p) { return option(p.id, L(p.name)); }).join('') +
      '</optgroup>' +
      option('other', t('form.service.other'));
    var exists = select.querySelector('option[value="' + current + '"]');
    select.value = exists ? current : '';
  }

  function initContactForm() {
    var form = document.getElementById('quote-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      sendWhatsApp(form);
    });
    form.addEventListener('input', function (e) {
      if (RULES[e.target.name] && e.target.getAttribute('aria-invalid') === 'true') validateField(form, e.target.name);
    });
    form.addEventListener('change', function (e) {
      if (RULES[e.target.name]) validateField(form, e.target.name);
    });
    form.addEventListener('blur', function (e) {
      if (RULES[e.target.name] && fieldValue(form, e.target.name)) validateField(form, e.target.name);
    }, true);
    var mailBtn = document.getElementById('send-mail');
    if (mailBtn) mailBtn.addEventListener('click', function () { sendMail(form); });
  }

  /* ---------- Interacción ---------- */

  function initReveal(root) {
    var els = (root || document).querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!els.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initHeader() {
    var header = q('#site-header');
    var toggle = q('#nav-toggle');
    var nav = q('#site-nav');
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var setOpen = function (open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(!header.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  function initDialog() {
    var dialog = q('#detail-dialog');
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  function initParallax() {
    var hero = q('[data-parallax]');
    if (!hero || reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * 2);
      hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--mx', 0);
      hero.style.setProperty('--my', 0);
    });
  }

  function setLang(lang) {
    if (SITE.langs.indexOf(lang) === -1 || lang === state.lang) return;
    state.lang = lang;
    try { localStorage.setItem('sdp-lang', lang); } catch (e) { /* almacenamiento no disponible */ }
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.toString());
    } catch (e) { /* entorno sin soporte de historial */ }
    renderAll();
  }

  function renderPage() {
    switch (state.page) {
      case 'home':
        renderServices(q('[data-render="services"]'), false);
        renderFeatured(q('[data-render="home-projects"]'), 'project', 3);
        renderFeatured(q('[data-render="home-products"]'), 'product', 3);
        renderSteps(q('[data-render="process"]'), SDP_PROCESS);
        renderHomeFaq(q('[data-render="faq-home"]'));
        break;
      case 'services':
        renderServices(q('[data-render="services"]'), true);
        renderFaqGroups(q('[data-render="faq-all"]'));
        break;
      case 'service':
        renderServiceDetail(q('[data-render="service"]'));
        break;
      case 'portfolio':
        renderFilterableGrid('project', 'portfolio');
        break;
      case 'products':
        renderFilterableGrid('product', 'products');
        break;
      case 'contact':
        renderInterestOptions(q('#service'));
        break;
    }
  }

  function renderAll() {
    document.documentElement.lang = state.lang;
    translateDom(document);
    applyPageMeta();
    renderPage();
    updateWaLinks(document);
    updateLangButtons();
    initReveal(document);
  }

  function bindGlobalClicks() {
    document.addEventListener('click', function (e) {
      var langBtn = e.target.closest('[data-lang-switch]');
      if (langBtn) { setLang(langBtn.getAttribute('data-lang-switch')); return; }

      var openBtn = e.target.closest('[data-open]');
      if (openBtn) { openDetail(openBtn.getAttribute('data-open')); return; }

      var filterBtn = e.target.closest('[data-filter]');
      if (filterBtn) {
        var scope = filterBtn.parentElement.getAttribute('data-filter-scope');
        state.filters[scope] = filterBtn.getAttribute('data-filter');
        renderFilterableGrid(scope === 'portfolio' ? 'project' : 'product', scope);
        updateWaLinks(document);
        initReveal(document);
      }
    });
  }

  function init() {
    mountComponents();
    initHeader();
    initDialog();
    initContactForm();
    initParallax();
    bindGlobalClicks();
    qa('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
