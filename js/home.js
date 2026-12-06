/* Página de inicio */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = U.esc;
  const T = CONFIG;
  const app = $('#app');

  const banners = (T.banners || []).filter((b) => b.titulo);
  const cats = Store.categorias();
  const nuevos = Store.productos({ flag: 'nuevo', orden: 'nuevo' }).slice(0, 4);
  const destacados = Store.productos({ flag: 'destacado' }).slice(0, 8);
  const ofertas = Store.productos({ flag: 'oferta' }).slice(0, 4);
  const promos = (T.promociones || []).filter((p) => p.titulo);
  const redes = WA.redes();

  let html = '';

  if (banners.length) {
    html += '<section class="hero" aria-label="Promociones principales"><div class="hero__track">' +
      banners.map((b, i) =>
        '<div class="hero__slide' + (i === 0 ? ' is-active' : '') + '" aria-hidden="' + (i !== 0) + '">' +
        '<div class="hero__copy">' +
        '<h1 class="hero__title">' + esc(b.titulo) + '</h1><span class="hero__rule"></span>' +
        (b.texto ? '<p class="hero__sub">' + esc(b.texto) + '</p>' : '') +
        (b.boton ? '<a class="btn btn--primary btn--lg" href="' + esc(U.src(b.enlace || 'pages/catalogo.html')) + '">' + esc(b.boton) + U.icon('chevronRight') + '</a>' : '') +
        '</div>' +
        '<div class="hero__media"><div class="hero__arch">' + Store.imgBanner(i, b) + '</div></div>' +
        '</div>').join('') + '</div>' +
      (banners.length > 1 ? '<div class="hero__dots">' + banners.map((_, i) => '<button aria-label="Ver promoción ' + (i + 1) + '" class="' + (i === 0 ? 'is-active' : '') + '" data-slide="' + i + '"></button>').join('') + '</div>' : '') +
      '</section>';
  }

  html += '<section class="benefits container">' +
    [['truck', 'Envíos', 'a todo el país'], ['card', 'Múltiples', 'medios de pago'], ['shield', 'Compra', '100% segura'], ['whatsapp', 'Atención', 'personalizada por WhatsApp']]
      .map((b) => '<div class="benefit">' + U.icon(b[0]) + '<p><strong>' + b[1] + '</strong><span>' + b[2] + '</span></p></div>').join('') +
    '</section>';

  html += '<section class="section container">' + UI.sectionTitle('Compra por categoría') +
    '<div class="cats">' + cats.map((c) =>
      '<a class="cat" href="' + U.page('catalogo', { cat: c.id }) + '"><span class="cat__img">' + Store.imgCategoria(c) + '</span><span class="cat__name">' + esc(c.nombre) + '</span></a>').join('') +
    '</div></section>';

  if (destacados.length) html += '<section class="section container">' + UI.sectionTitle('Productos destacados', U.page('catalogo', { flag: 'destacado' })) + UI.grid(destacados) + '</section>';

  if (promos.length) {
    html += '<section class="section container promos">' + promos.map((p) =>
      '<a class="promo promo--' + esc(p.estilo === 'oscuro' ? 'oscuro' : 'claro') + '" href="' + esc(U.src(p.enlace || 'pages/catalogo.html')) + '">' +
      '<div><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.texto || '') + '</p></div>' +
      (p.boton ? '<span class="btn ' + (p.estilo === 'oscuro' ? 'btn--light' : 'btn--primary') + '">' + esc(p.boton) + U.icon('chevronRight') + '</span>' : '') +
      '</a>').join('') + '</section>';
  }

  if (nuevos.length) html += '<section class="section container">' + UI.sectionTitle('Novedades', U.page('catalogo', { flag: 'nuevo' })) + UI.grid(nuevos) + '</section>';
  if (ofertas.length) html += '<section class="section container">' + UI.sectionTitle('Ofertas', U.page('catalogo', { flag: 'oferta' })) + UI.grid(ofertas) + '</section>';

  html += '<section class="section container">' + UI.sectionTitle('¿Cómo hacer tu pedido?') +
    '<ol class="steps">' +
    '<li><span>1</span><strong>Explora</strong><p>Recorre las categorías y entra al detalle de cada producto.</p></li>' +
    '<li><span>2</span><strong>Arma tu lista</strong><p>Elige talla, color y cantidad, y agrégalo a tu lista de interés.</p></li>' +
    '<li><span>3</span><strong>Consulta por WhatsApp</strong><p>Envíanos tu lista con un clic y te confirmamos disponibilidad y envío.</p></li>' +
    '</ol>' +
    '<div class="how__cta">' +
    (WA.ok() ? '<a class="btn btn--wa btn--lg" href="https://wa.me/' + WA.numero() + '?text=' + encodeURIComponent(WA.general()) + '" target="_blank" rel="noopener">' + U.icon('whatsapp') + ' Hablar con una asesora</a>' : '') +
    redes.filter((r) => r.id === 'instagram').map((r) => '<a class="btn btn--ig btn--lg" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + U.icon('instagram') + ' Síguenos en Instagram</a>').join('') +
    '</div></section>';

  app.innerHTML = html;

  // Carrusel del banner
  const slides = $$('.hero__slide');
  if (slides.length > 1) {
    let idx = 0, timer = null;
    const go = (n) => {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { s.classList.toggle('is-active', i === idx); s.setAttribute('aria-hidden', String(i !== idx)); });
      $$('.hero__dots button').forEach((d, i) => d.classList.toggle('is-active', i === idx));
    };
    const restart = () => { clearInterval(timer); timer = setInterval(() => go(idx + 1), 6000); };
    $$('.hero__dots button').forEach((d) => d.addEventListener('click', () => { go(+d.dataset.slide); restart(); }));
    let x0 = null;
    const hero = $('.hero');
    hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); restart(); }
      x0 = null;
    });
    restart();
  }
})();
