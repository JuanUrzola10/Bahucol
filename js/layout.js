/* Partes comunes a todas las páginas: barra superior, encabezado, menús,
   lista de interés, favoritos, pie de página y tarjetas de producto. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = U.esc;
  const T = CONFIG;
  const PAGE = document.body.dataset.page || '';

  const DISP = {
    disponible: { txt: 'Disponible', cls: 'ok' },
    pocas: { txt: 'Últimas unidades', cls: 'warn' },
    agotado: { txt: 'Agotado', cls: 'bad' },
  };

  /* ---------- Componentes ---------- */
  function brand() {
    if (T.logo) return '<img src="' + esc(U.src(T.logo)) + '" alt="' + esc(T.nombre) + '" class="brand__logo">';
    return '<span class="brand__name">' + esc(T.nombre) + '</span>' + (T.eslogan ? '<span class="brand__tag">' + esc(T.eslogan) + '</span>' : '');
  }

  function card(p) {
    const c = Store.categoria(p.categoria);
    const d = Store.descuento(p);
    const disp = DISP[p.disponibilidad];
    const agotado = p.disponibilidad === 'agotado';
    const tieneOpc = Store.opciones(p).length > 0;
    const url = U.page('producto', { ref: p.ref });
    const fav = Favs.has(p.ref);
    const badges = [];
    if (agotado) badges.push('<span class="badge badge--bad">Agotado</span>');
    else if (d) badges.push('<span class="badge badge--sale">-' + d + '%</span>');
    if (p.nuevo && !agotado) badges.push('<span class="badge">Nuevo</span>');
    if (Store.demo(p)) badges.push('<span class="badge badge--demo">Demo</span>');
    return '<article class="card' + (agotado ? ' is-out' : '') + '">' +
      '<a href="' + url + '" class="card__media" aria-label="Ver ' + esc(p.nombre) + '">' +
      Store.imgProducto(p, 1) +
      '<div class="card__badges">' + badges.join('') + '</div></a>' +
      '<button class="fav-btn' + (fav ? ' is-on' : '') + '" data-fav="' + esc(p.ref) + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Quitar de' : 'Agregar a') + ' favoritos">' + U.icon('heart') + '</button>' +
      '<div class="card__body">' +
      '<p class="card__cat">' + esc(c ? c.nombre : '') + '</p>' +
      '<h3 class="card__title"><a href="' + url + '">' + esc(p.nombre) + '</a></h3>' +
      '<p class="card__desc">' + esc(p.descripcion) + '</p>' +
      '<div class="card__price"><span class="price">' + U.money(p.precio) + '</span>' + (d ? '<s>' + U.money(p.precioAnterior) + '</s>' : '') + '</div>' +
      '<span class="stock stock--' + disp.cls + '">' + disp.txt + '</span>' +
      '<div class="card__actions">' +
      '<a class="btn btn--ghost btn--sm" href="' + url + '">Ver detalles</a>' +
      '<button class="btn btn--primary btn--sm" data-add="' + esc(p.ref) + '"' + (agotado ? ' disabled' : '') + '>' +
      (agotado ? 'Agotado' : (tieneOpc ? 'Elegir opciones' : U.icon('bag') + ' Agregar')) + '</button>' +
      '</div></div></article>';
  }

  function grid(list, vacio) {
    if (!list.length) {
      return '<div class="empty">' + U.icon('search') + '<p>' + (vacio || 'No encontramos productos.') + '</p><a href="' + U.page('catalogo') + '" class="btn btn--ghost">Ver todo el catálogo</a></div>';
    }
    return '<div class="grid">' + list.map(card).join('') + '</div>';
  }

  function sectionTitle(t, link, linkTxt) {
    return '<div class="section-title"><h2>' + esc(t) + '</h2>' + (link ? '<a href="' + link + '" class="section-title__link">' + esc(linkTxt || 'Ver todo') + U.icon('chevronRight') + '</a>' : '') + '</div>';
  }

  /* ---------- Estructura ---------- */
  function build() {
    const cats = Store.categorias();
    const barra = (T.barra || []).filter(Boolean);
    const redes = WA.redes();
    const navItems = [
      ['inicio', 'Inicio', U.page('inicio')],
      ['catalogo', 'Catálogo', U.page('catalogo')],
      ['__cats'],
      ['ofertas', 'Ofertas', U.page('catalogo', { flag: 'oferta' })],
      ['nosotros', 'Nosotros', U.page('nosotros')],
      ['contacto', 'Contacto', U.page('contacto')],
    ];

    const top =
      (barra.length ? '<div class="topbar"><ul class="topbar__list container">' + barra.map((t, i) => '<li class="' + (i === 0 ? 'is-active' : '') + '">' + (i === 0 ? U.icon('truck') : '') + '<span>' + esc(t) + '</span></li>').join('') + '</ul></div>' : '') +
      '<header class="header">' +
      '<div class="header__inner container">' +
      '<button class="icon-btn" id="btn-menu" aria-label="Abrir menú">' + U.icon('menu') + '</button>' +
      '<a href="' + U.page('inicio') + '" class="brand" aria-label="Inicio">' + brand() + '</a>' +
      '<div class="header__actions">' +
      '<button class="icon-btn" id="btn-search" aria-label="Buscar productos">' + U.icon('search') + '</button>' +
      '<button class="icon-btn cart-btn hide-sm" data-open="favs-drawer" aria-label="Mis favoritos">' + U.icon('heart') + '<span class="count-badge" data-fav-count>0</span></button>' +
      '<button class="icon-btn cart-btn" data-open="cart-drawer" aria-label="Mi lista de interés">' + U.icon('bag') + '<span class="count-badge" data-cart-count>0</span></button>' +
      '</div></div>' +
      '<nav class="nav" aria-label="Principal"><ul class="nav__list container">' +
      navItems.map((n) => {
        if (n[0] === '__cats') {
          return '<li class="has-mega"><button type="button" class="nav__mega-btn" aria-expanded="false" id="mega-btn">Categorías ' + U.icon('chevronDown') + '</button>' +
            '<div class="mega"><div class="mega__grid">' + cats.map((c) => '<a href="' + U.page('catalogo', { cat: c.id }) + '"><span class="mega__img">' + Store.imgCategoria(c) + '</span><span>' + esc(c.nombre) + '</span></a>').join('') + '</div></div></li>';
        }
        return '<li><a href="' + n[2] + '"' + (PAGE === n[0] ? ' class="is-active" aria-current="page"' : '') + '>' + n[1] + '</a></li>';
      }).join('') +
      '</ul></nav>' +
      '<div class="search-panel" id="search-panel" hidden><form class="search-form container" id="search-form" role="search">' + U.icon('search') +
      '<input type="search" id="search-input" placeholder="¿Qué estás buscando?" aria-label="Buscar productos" autocomplete="off" maxlength="60">' +
      '<button type="submit" class="btn btn--primary btn--sm">Buscar</button>' +
      '<button type="button" class="icon-btn" id="search-close" aria-label="Cerrar búsqueda">' + U.icon('close') + '</button></form></div>' +
      '</header>' +
      (T.mostrarDemo ? '<div class="notice notice--demo">Catálogo de demostración: los productos, fotos y precios son de ejemplo y se reemplazarán por los reales.</div>' : '');

    const drawers =
      // Menú
      '<aside class="drawer drawer--left" id="menu-drawer" aria-label="Menú" aria-hidden="true">' +
      '<div class="drawer__head"><strong class="drawer__title">Menú</strong><button class="icon-btn" data-close aria-label="Cerrar">' + U.icon('close') + '</button></div>' +
      '<div class="drawer__body"><ul class="menu-list">' +
      '<li><a href="' + U.page('inicio') + '">' + U.icon('home') + 'Inicio</a></li>' +
      '<li><a href="' + U.page('catalogo') + '">' + U.icon('grid') + 'Todo el catálogo</a></li>' +
      '<li><a href="' + U.page('catalogo', { flag: 'nuevo' }) + '">' + U.icon('tag') + 'Nueva colección</a></li>' +
      '<li><a href="' + U.page('catalogo', { flag: 'oferta' }) + '">' + U.icon('tag') + 'Ofertas</a></li>' +
      '<li><button type="button" data-open="favs-drawer">' + U.icon('heart') + 'Mis favoritos</button></li>' +
      '<li><a href="' + U.page('nosotros') + '">' + U.icon('info') + 'Nosotros</a></li>' +
      '<li><a href="' + U.page('contacto') + '">' + U.icon('whatsapp') + 'Contacto</a></li>' +
      redes.map((r) => '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + U.icon(r.id) + r.nombre + '</a></li>').join('') +
      '</ul><p class="menu-label">Categorías</p><ul class="menu-cats">' +
      cats.map((c) => '<li><a href="' + U.page('catalogo', { cat: c.id }) + '"><span class="menu-cats__img">' + Store.imgCategoria(c) + '</span><span>' + esc(c.nombre) + '</span>' + U.icon('chevronRight') + '</a></li>').join('') +
      '</ul></div></aside>' +
      // Lista de interés
      '<aside class="drawer drawer--right" id="cart-drawer" aria-label="Mi lista de interés" aria-hidden="true">' +
      '<div class="drawer__head"><div><strong class="drawer__title">Mi lista de interés</strong><p class="drawer__sub" id="cart-sub">0 productos</p></div><button class="icon-btn" data-close aria-label="Cerrar">' + U.icon('close') + '</button></div>' +
      '<div class="drawer__body"><ul class="lines" id="cart-lines"></ul></div>' +
      '<div class="drawer__foot" id="cart-foot">' +
      '<div class="total-row"><span>Total estimado</span><strong id="cart-total">$0</strong></div>' +
      '<div class="cart-form">' +
      '<label class="field"><span>Tu nombre <em>(opcional)</em></span><input type="text" id="cliente-nombre" maxlength="60" autocomplete="name" placeholder="Ej: Laura Gómez"></label>' +
      '<label class="field"><span>Ciudad de envío <em>(opcional)</em></span><input type="text" id="cliente-ciudad" maxlength="60" autocomplete="address-level2" placeholder="Ej: Montería"></label>' +
      '</div>' +
      '<button class="btn btn--wa btn--block btn--lg" id="btn-wa">' + U.icon('whatsapp') + ' Consultar pedido por WhatsApp</button>' +
      '<p class="cart-note">Este mensaje inicia una conversación con la tienda. El pedido <strong>no queda confirmado</strong> hasta que el vendedor confirme disponibilidad, precio y envío.</p>' +
      '<button class="link-btn" id="btn-clear">Vaciar lista</button>' +
      '</div></aside>' +
      // Favoritos
      '<aside class="drawer drawer--right" id="favs-drawer" aria-label="Mis favoritos" aria-hidden="true">' +
      '<div class="drawer__head"><div><strong class="drawer__title">Mis favoritos</strong><p class="drawer__sub" id="favs-sub">0 productos</p></div><button class="icon-btn" data-close aria-label="Cerrar">' + U.icon('close') + '</button></div>' +
      '<div class="drawer__body"><ul class="lines" id="favs-lines"></ul></div></aside>' +
      '<div class="overlay" id="overlay" hidden></div>';

    const wa = WA.ok();
    const footer =
      '<footer class="footer"><div class="container footer__grid">' +
      '<div><div class="brand brand--footer">' + brand() + '</div><p class="footer__text">Moda, accesorios, belleza y tecnología. Arma tu lista de interés y consúltala con nosotros por WhatsApp.</p>' +
      (redes.length ? '<div class="socials">' + redes.map((r) => '<a href="' + esc(r.url) + '" target="_blank" rel="noopener" aria-label="' + r.nombre + '">' + U.icon(r.id) + '</a>').join('') + '</div>' : '') +
      '</div>' +
      '<div><h4>Categorías</h4><ul>' + cats.slice(0, 6).map((c) => '<li><a href="' + U.page('catalogo', { cat: c.id }) + '">' + esc(c.nombre) + '</a></li>').join('') + '</ul></div>' +
      '<div><h4 class="footer__spacer">Más</h4><ul>' + cats.slice(6).map((c) => '<li><a href="' + U.page('catalogo', { cat: c.id }) + '">' + esc(c.nombre) + '</a></li>').join('') + '</ul></div>' +
      '<div><h4>Atención</h4><ul>' +
      (wa ? '<li><a href="https://wa.me/' + WA.numero() + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + ' Escríbenos por WhatsApp</a></li>' : '') +
      (T.atencion ? '<li>' + esc(T.atencion) + '</li>' : '') +
      (T.horarios ? '<li>' + esc(T.horarios) + '</li>' : '') +
      '<li><a href="' + U.page('nosotros') + '">Nosotros</a></li>' +
      '<li><a href="' + U.page('contacto') + '">Contacto y preguntas frecuentes</a></li>' +
      '</ul></div></div>' +
      '<div class="footer__bottom container"><span>© ' + new Date().getFullYear() + ' ' + esc(T.nombre) + '</span>' +
      (T.mostrarDemo ? '<span class="pill pill--demo">Catálogo de demostración</span>' : '') + '</div></footer>' +
      '<nav class="bottom-nav" aria-label="Accesos rápidos">' +
      '<a href="' + U.page('inicio') + '"' + (PAGE === 'inicio' ? ' class="is-active"' : '') + '>' + U.icon('home') + 'Inicio</a>' +
      '<a href="' + U.page('catalogo') + '"' + (PAGE === 'catalogo' ? ' class="is-active"' : '') + '>' + U.icon('grid') + 'Catálogo</a>' +
      '<button type="button" data-open="favs-drawer"><span class="bn-ico">' + U.icon('heart') + '<span class="count-badge" data-fav-count>0</span></span>Favoritos</button>' +
      '<button type="button" data-open="cart-drawer"><span class="bn-ico">' + U.icon('bag') + '<span class="count-badge" data-cart-count>0</span></span>Mi lista</button>' +
      '</nav>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';

    const main = $('main');
    main.insertAdjacentHTML('beforebegin', '<a class="skip" href="#app">Saltar al contenido</a>' + top);
    main.insertAdjacentHTML('afterend', drawers + footer);

    document.title = (document.title ? document.title + ' | ' : '') + T.nombre;

    if (barra.length > 1) {
      let k = 0;
      setInterval(() => {
        const li = $$('.topbar__list li');
        li.forEach((x) => x.classList.remove('is-active'));
        k = (k + 1) % li.length;
        li[k].classList.add('is-active');
      }, 3500);
    }
  }

  /* ---------- Paneles ---------- */
  let lastFocus = null;
  function openDrawer(id) {
    closeDrawers(true);
    lastFocus = document.activeElement;
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    const ov = $('#overlay');
    ov.hidden = false;
    requestAnimationFrame(() => ov.classList.add('show'));
    document.body.classList.add('no-scroll');
    const f = el.querySelector('[data-close]');
    if (f) f.focus();
  }
  function closeDrawers(silent) {
    $$('.drawer.open').forEach((d) => { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); });
    const ov = $('#overlay');
    if (ov) { ov.classList.remove('show'); ov.hidden = true; }
    document.body.classList.remove('no-scroll');
    closeMega();
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function closeMega() {
    const m = $('.has-mega');
    if (m) { m.classList.remove('open'); $('#mega-btn').setAttribute('aria-expanded', 'false'); }
  }
  function toggleSearch(show) {
    const p = $('#search-panel');
    p.hidden = show === undefined ? !p.hidden : !show;
    if (!p.hidden) { closeDrawers(true); $('#search-input').focus(); }
  }

  /* ---------- Lista y favoritos ---------- */
  function renderCart() {
    const lines = Cart.lines();
    const n = Cart.count();
    $$('[data-cart-count]').forEach((b) => { b.textContent = n > 99 ? '99+' : n; b.classList.toggle('is-zero', !n); });
    $('#cart-sub').textContent = n + (n === 1 ? ' producto' : ' productos');
    $('#cart-total').textContent = U.money(Cart.total());
    $('#cart-foot').classList.toggle('is-empty', !lines.length);
    if (!lines.length) {
      $('#cart-lines').innerHTML = '<li class="lines__empty">' + U.icon('bag') + '<p><strong>Tu lista está vacía</strong><br>Agrega productos desde el catálogo para consultarlos por WhatsApp.</p><a href="' + U.page('catalogo') + '" class="btn btn--primary">Explorar catálogo</a></li>';
      return;
    }
    $('#cart-lines').innerHTML = lines.map((l) => {
      const it = l.item, p = l.producto, v = U.variantText(it.variante);
      if (!l.valido) {
        return '<li class="line is-invalid"><div class="line__info"><p class="line__name">' + esc(p ? p.nombre : 'Producto no disponible (' + it.ref + ')') + '</p>' +
          (v ? '<p class="line__var">' + esc(v) + '</p>' : '') +
          '<p class="line__warn">Este producto ya no está disponible y no se incluirá en el mensaje.</p>' +
          '<button class="link-btn" data-remove="' + esc(it.key) + '">' + U.icon('trash') + ' Quitar</button></div></li>';
      }
      const url = U.page('producto', { ref: p.ref });
      return '<li class="line">' +
        '<a href="' + url + '" class="line__img">' + Store.imgProducto(p, 1) + '</a>' +
        '<div class="line__info">' +
        '<a href="' + url + '" class="line__name">' + esc(p.nombre) + '</a>' +
        (v ? '<p class="line__var">' + esc(v) + '</p>' : '') +
        '<p class="line__unit">' + U.money(l.precio) + ' c/u</p>' +
        '<div class="line__row"><div class="qty">' +
        '<button data-dec="' + esc(it.key) + '" aria-label="Disminuir">' + U.icon('minus') + '</button>' +
        '<input type="number" min="1" max="99" value="' + it.cantidad + '" data-qty="' + esc(it.key) + '" aria-label="Cantidad de ' + esc(p.nombre) + '" inputmode="numeric">' +
        '<button data-inc="' + esc(it.key) + '" aria-label="Aumentar">' + U.icon('plus') + '</button></div>' +
        '<strong class="line__sub">' + U.money(l.subtotal) + '</strong></div>' +
        '<button class="link-btn line__remove" data-remove="' + esc(it.key) + '">' + U.icon('trash') + ' Eliminar</button>' +
        '</div></li>';
    }).join('');
  }

  function renderFavs() {
    const list = Favs.products();
    $$('[data-fav-count]').forEach((b) => { b.textContent = list.length; b.classList.toggle('is-zero', !list.length); });
    $('#favs-sub').textContent = list.length + (list.length === 1 ? ' producto' : ' productos');
    $$('[data-fav]').forEach((b) => {
      const on = Favs.has(b.dataset.fav);
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', (on ? 'Quitar de' : 'Agregar a') + ' favoritos');
    });
    if (!list.length) {
      $('#favs-lines').innerHTML = '<li class="lines__empty">' + U.icon('heart') + '<p><strong>Aún no tienes favoritos</strong><br>Toca el corazón de un producto para guardarlo aquí.</p><a href="' + U.page('catalogo') + '" class="btn btn--primary">Explorar catálogo</a></li>';
      return;
    }
    $('#favs-lines').innerHTML = list.map((p) => {
      const url = U.page('producto', { ref: p.ref });
      return '<li class="line"><a href="' + url + '" class="line__img">' + Store.imgProducto(p, 1) + '</a>' +
        '<div class="line__info"><a href="' + url + '" class="line__name">' + esc(p.nombre) + '</a>' +
        '<p class="line__unit">' + U.money(p.precio) + '</p>' +
        '<div class="line__row"><a href="' + url + '" class="btn btn--primary btn--sm">Ver producto</a>' +
        '<button class="link-btn" data-fav="' + esc(p.ref) + '">' + U.icon('trash') + ' Quitar</button></div></div></li>';
    }).join('');
  }

  function bump() {
    $$('[data-open="cart-drawer"]').forEach((b) => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  }

  function sendWhatsApp() {
    if (!Cart.lines().some((l) => l.valido)) { U.toast('Primero agrega productos a tu lista de interés.', 'warn'); return; }
    const cliente = { nombre: $('#cliente-nombre').value.trim().slice(0, 60), ciudad: $('#cliente-ciudad').value.trim().slice(0, 60) };
    try { localStorage.setItem('bahucol_cliente_v1', JSON.stringify(cliente)); } catch (e) { /* ignorar */ }
    WA.abrir(WA.lista(cliente));
  }

  /* ---------- Eventos ---------- */
  function bind() {
    $('#btn-menu').addEventListener('click', () => openDrawer('menu-drawer'));
    $('#btn-search').addEventListener('click', () => toggleSearch());
    $('#search-close').addEventListener('click', () => toggleSearch(false));
    $('#search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const q = $('#search-input').value.trim();
      location.href = U.page('catalogo', q ? { q } : null);
    });
    $('#overlay').addEventListener('click', () => closeDrawers());
    $('#btn-wa').addEventListener('click', sendWhatsApp);
    $('#btn-clear').addEventListener('click', () => { if (Cart.count() && confirm('¿Vaciar tu lista de interés?')) Cart.clear(); });

    document.addEventListener('click', (e) => {
      const t = e.target.closest('button, a');
      if (!t) { if (!e.target.closest('.has-mega')) closeMega(); return; }
      if (t.id === 'mega-btn') {
        const li = t.parentElement;
        const open = !li.classList.contains('open');
        li.classList.toggle('open', open);
        t.setAttribute('aria-expanded', String(open));
        return;
      }
      if (!t.closest('.has-mega')) closeMega();
      if (t.dataset.open) { openDrawer(t.dataset.open); return; }
      if (t.hasAttribute('data-close')) { closeDrawers(); return; }
      if (t.dataset.fav) {
        e.preventDefault();
        const on = Favs.toggle(t.dataset.fav);
        U.toast(on ? 'Guardado en favoritos' : 'Quitado de favoritos', 'ok');
        return;
      }
      if (t.dataset.add) {
        const p = Store.producto(t.dataset.add);
        if (!p) return;
        if (Store.opciones(p).length) { location.href = U.page('producto', { ref: p.ref }); return; }
        Cart.add(p.ref, {}, 1);
        U.toast('Agregado a tu lista: ' + p.nombre, 'ok');
        bump();
        return;
      }
      if (t.dataset.remove) { Cart.remove(t.dataset.remove); return; }
      if (t.dataset.inc || t.dataset.dec) {
        const key = t.dataset.inc || t.dataset.dec;
        const l = Cart.lines().find((x) => x.item.key === key);
        if (l) Cart.setQty(key, l.item.cantidad + (t.dataset.inc ? 1 : -1));
      }
    });
    document.addEventListener('change', (e) => { if (e.target.matches('[data-qty]')) Cart.setQty(e.target.dataset.qty, e.target.value); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawers(); toggleSearch(false); } });

    try {
      const c = JSON.parse(localStorage.getItem('bahucol_cliente_v1') || '{}');
      if (c.nombre) $('#cliente-nombre').value = c.nombre;
      if (c.ciudad) $('#cliente-ciudad').value = c.ciudad;
    } catch (e) { /* ignorar */ }

    Cart.onChange(renderCart);
    Favs.onChange(renderFavs);
  }

  build();
  bind();
  renderCart();
  renderFavs();
  if (location.hash === '#lista') openDrawer('cart-drawer');

  window.UI = { card, grid, sectionTitle, bump, openDrawer, refreshFavs: renderFavs, DISP };
})();
