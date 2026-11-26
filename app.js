(function () {
  'use strict';

  var WA = '51985364109';
  var VIEWS = ['inicio', 'productos', 'servicios', 'nosotros', 'contacto'];

  function waLink(text) {
    return 'https://wa.me/' + WA + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  /* ---------- Pestañas ---------- */
  function currentFromHash() {
    var id = (location.hash || '').replace('#', '');
    return VIEWS.indexOf(id) > -1 ? id : 'inicio';
  }

  function show(id, pushScroll) {
    VIEWS.forEach(function (v) {
      var el = document.getElementById('view-' + v);
      if (!el) return;
      var active = v === id;
      el.hidden = !active;
      if (active) {
        document.title = el.getAttribute('data-title') || document.title;
        // reinicia la animación de entrada
        el.style.animation = 'none';
        void el.offsetHeight;
        el.style.animation = '';
      }
    });
    document.querySelectorAll('[data-go]').forEach(function (a) {
      if (!a.closest('.tabs') && !a.closest('.tabbar')) return;
      if (a.getAttribute('data-go') === id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (pushScroll) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-go]');
    if (!a) return;
    var id = a.getAttribute('data-go');
    if (VIEWS.indexOf(id) < 0) return;
    e.preventDefault();
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    show(id, true);
  });

  window.addEventListener('popstate', function () { show(currentFromHash(), true); });
  window.addEventListener('hashchange', function () { show(currentFromHash(), true); });

  /* ---------- Catálogo ---------- */
  var grid = document.getElementById('grid');
  var filters = document.getElementById('filters');
  var search = document.getElementById('search');
  var empty = document.getElementById('empty');
  var state = { group: 'all', q: '' };

  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function icon(id) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'ic');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#' + id);
    svg.appendChild(use);
    return svg;
  }

  function card(p) {
    var g = GROUPS[p.group];
    var art = el('article', 'product' + (p.featured && state.group === 'all' && !state.q ? ' is-featured' : ''));

    var media = el('div', 'product-media');
    if (p.img) {
      var im = document.createElement('img');
      im.src = p.img; im.alt = p.name; im.loading = 'lazy';
      media.appendChild(im);
    } else {
      media.appendChild(icon(g.icon));
    }

    var body = el('div', 'product-body');
    body.appendChild(el('span', 'product-group', g.label));
    body.appendChild(el('h3', '', p.name));
    body.appendChild(el('p', '', p.desc));

    if (p.specs && p.specs.length) {
      var ul = el('ul', 'chips');
      p.specs.forEach(function (s) { ul.appendChild(el('li', '', s)); });
      body.appendChild(ul);
    }

    var foot = el('div', 'product-foot');
    var left = el('div');
    if (p.price) left.appendChild(el('span', 'price', p.price));
    else left.appendChild(el('span', 'stock', p.stock || 'Consultar'));
    foot.appendChild(left);

    var buy = el('a', 'buy');
    buy.href = waLink('Hola VoltDynamics, me interesa: ' + p.name);
    buy.target = '_blank';
    buy.rel = 'noopener';
    buy.appendChild(document.createTextNode('Consultar '));
    buy.appendChild(icon('i-arrow'));
    foot.appendChild(buy);

    body.appendChild(foot);
    art.appendChild(media);
    art.appendChild(body);
    return art;
  }

  function render() {
    var q = norm(state.q.trim());
    var list = PRODUCTS.filter(function (p) {
      if (state.group !== 'all' && p.group !== state.group) return false;
      if (!q) return true;
      return norm([p.name, p.desc, GROUPS[p.group].label].concat(p.specs || []).join(' ')).indexOf(q) > -1;
    });
    // el destacado va primero cuando se ve todo
    list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });

    grid.textContent = '';
    list.forEach(function (p) { grid.appendChild(card(p)); });
    empty.hidden = list.length > 0;
  }

  function buildFilters() {
    var items = [['all', 'Todo']].concat(Object.keys(GROUPS).map(function (k) { return [k, GROUPS[k].label]; }));
    items.forEach(function (it, i) {
      var b = el('button', '', it[1]);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.group = it[0];
        filters.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        render();
      });
      filters.appendChild(b);
    });
  }

  if (grid) {
    buildFilters();
    render();
    search.addEventListener('input', function () { state.q = search.value; render(); });
  }

  /* ---------- Destacado de inicio ---------- */
  var featureCta = document.getElementById('feature-cta');
  if (featureCta) featureCta.href = waLink('Hola VoltDynamics, me interesa el Pack 14S3P 9,6 Ah con BMS');

  /* ---------- Formulario → WhatsApp ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var nombre = f.nombre.value.trim();
      var msg = 'Hola VoltDynamics' + (nombre ? ', soy ' + nombre : '') + '.\n\n' +
        'Tipo de proyecto: ' + f.tipo.value +
        (f.detalle.value.trim() ? '\n\nDetalles:\n' + f.detalle.value.trim() : '');
      window.open(waLink(msg), '_blank', 'noopener');
    });
  }

  /* ---------- Año del pie ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Inicio ---------- */
  show(currentFromHash(), false);
})();
