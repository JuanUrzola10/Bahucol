/* Página de detalle del producto (pages/producto.html?ref=VES-001) */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = U.esc;
  const app = $('#app');

  const ref = new URLSearchParams(location.search).get('ref');
  const p = Store.producto(ref);

  if (!p) {
    document.title = 'Producto no encontrado';
    app.innerHTML = '<div class="container"><div class="empty empty--page">' + U.icon('search') +
      '<h1>No encontramos este producto</h1><p>Puede que ya no esté disponible.</p><a href="' + U.page('catalogo') + '" class="btn btn--primary">Ver catálogo</a></div></div>';
    return;
  }

  document.title = p.nombre;
  const c = Store.categoria(p.categoria);
  const d = Store.descuento(p);
  const disp = UI.DISP[p.disponibilidad];
  const agotado = p.disponibilidad === 'agotado';
  const grupos = Store.opciones(p);
  const sel = {};
  grupos.forEach((g) => {
    const libres = g.opciones.filter((o) => !g.agotadas.includes(o));
    if (libres.length === 1) sel[g.nombre] = libres[0];
  });
  let qty = 1;
  const nFotos = p.fotos ? p.fotos.length : 4;
  const related = Store.productos({ cat: p.categoria }).filter((x) => x.ref !== p.ref).slice(0, 4);
  const fav = Favs.has(p.ref);

  const thumbs = [];
  for (let n = 1; n <= Math.max(1, nFotos); n++) {
    thumbs.push('<button type="button" data-img-holder class="' + (n === 1 ? 'is-active' : '') + '" aria-label="Ver foto ' + n + '">' + Store.imgProducto(p, n, { remove: true, alt: '' }) + '</button>');
  }

  app.innerHTML =
    '<div class="container product">' +
    '<nav class="crumbs" aria-label="Ruta"><a href="' + U.page('inicio') + '">Inicio</a>' + U.icon('chevronRight') +
    '<a href="' + U.page('catalogo', { cat: c.id }) + '">' + esc(c.nombre) + '</a>' + U.icon('chevronRight') + '<span>' + esc(p.nombre) + '</span></nav>' +
    '<div class="product__grid">' +
    '<div class="gallery">' +
    '<div class="gallery__main" id="g-main">' + Store.imgProducto(p, 1, { lazy: false }) +
    (Store.demo(p) ? '<span class="badge badge--demo gallery__demo">Producto de demostración</span>' : '') + '</div>' +
    '<div class="gallery__thumbs" id="g-thumbs">' + thumbs.join('') + '</div>' +
    '</div>' +
    '<div class="info">' +
    '<p class="info__cat">' + esc(c.nombre) + '</p>' +
    '<div class="info__titlerow"><h1 class="info__title">' + esc(p.nombre) + '</h1>' +
    '<button class="fav-btn fav-btn--inline' + (fav ? ' is-on' : '') + '" data-fav="' + esc(p.ref) + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Quitar de' : 'Agregar a') + ' favoritos">' + U.icon('heart') + '</button></div>' +
    '<p class="info__ref">Ref: ' + esc(p.ref) + '</p>' +
    '<div class="info__price"><span class="price price--lg">' + U.money(p.precio) + '</span>' +
    (d ? '<s>' + U.money(p.precioAnterior) + '</s><span class="badge badge--sale">-' + d + '%</span>' : '') + '</div>' +
    '<span class="stock stock--' + disp.cls + '">' + disp.txt + '</span>' +
    (p.descripcion ? '<p class="info__desc">' + esc(p.descripcion) + '</p>' : '') +
    grupos.map((g) =>
      '<fieldset class="variant"><legend>' + esc(g.nombre) + ': <span data-sel="' + esc(g.nombre) + '">' + esc(sel[g.nombre] || 'elige una opción') + '</span></legend>' +
      '<div class="variant__opts">' + g.opciones.map((o) => {
        const off = g.agotadas.includes(o);
        const hex = g.color ? U.colorHex(o) : null;
        return '<button type="button" class="opt' + (sel[g.nombre] === o ? ' is-active' : '') + (off ? ' is-off' : '') + '" data-var="' + esc(g.nombre) + '" data-val="' + esc(o) + '"' +
          (off ? ' disabled title="Agotado"' : '') + ' aria-pressed="' + (sel[g.nombre] === o) + '">' +
          (hex ? '<i class="swatch" style="background:' + hex + '"></i>' : '') + esc(o) + '</button>';
      }).join('') + '</div></fieldset>').join('') +
    '<p class="variant__error" id="var-error" role="alert"></p>' +
    '<div class="buy">' +
    '<div class="qty qty--lg"><button type="button" id="q-dec" aria-label="Disminuir cantidad">' + U.icon('minus') + '</button>' +
    '<input type="number" id="q-val" value="1" min="1" max="99" inputmode="numeric" aria-label="Cantidad">' +
    '<button type="button" id="q-inc" aria-label="Aumentar cantidad">' + U.icon('plus') + '</button></div>' +
    '<button class="btn btn--primary btn--lg btn--grow" id="btn-add"' + (agotado ? ' disabled' : '') + '>' + (agotado ? 'Producto agotado' : U.icon('bag') + ' Agregar a mi lista') + '</button>' +
    '</div>' +
    '<button class="btn btn--wa-outline btn--block" id="btn-consult">' + U.icon('whatsapp') + ' Preguntar por este producto</button>' +
    '<ul class="info__perks">' +
    '<li>' + U.icon('whatsapp') + 'Al enviar tu lista por WhatsApp confirmamos disponibilidad, precio final y envío.</li>' +
    '<li>' + U.icon('truck') + 'Envíos a todo el país.</li>' +
    '</ul>' +
    '</div></div>' +
    (related.length ? '<section class="section">' + UI.sectionTitle('También te puede gustar', U.page('catalogo', { cat: c.id })) + UI.grid(related) + '</section>' : '') +
    '</div>';

  /* Galería: las miniaturas de fotos que no existen se eliminan solas */
  const thumbsEl = $('#g-thumbs');
  const checkThumbs = () => { thumbsEl.hidden = $$('button', thumbsEl).length < 2; };
  thumbsEl.addEventListener('imgremoved', checkThumbs);
  checkThumbs();
  thumbsEl.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const img = b.querySelector('img');
    const main = $('#g-main img');
    if (img && main) { main.dataset.try = ''; main.src = img.currentSrc || img.src; }
    $$('button', thumbsEl).forEach((x) => x.classList.toggle('is-active', x === b));
  });

  /* Opciones */
  $$('.opt').forEach((b) => b.addEventListener('click', () => {
    const n = b.dataset.var;
    sel[n] = b.dataset.val;
    $$('.opt').filter((x) => x.dataset.var === n).forEach((x) => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
    const lab = $$('[data-sel]').find((x) => x.dataset.sel === n);
    if (lab) lab.textContent = sel[n];
    $('#var-error').textContent = '';
  }));

  const qv = $('#q-val');
  const setQ = (n) => { qty = Math.max(1, Math.min(99, Math.floor(Number(n) || 1))); qv.value = qty; };
  $('#q-dec').addEventListener('click', () => setQ(qty - 1));
  $('#q-inc').addEventListener('click', () => setQ(qty + 1));
  qv.addEventListener('change', () => setQ(qv.value));

  const variante = () => { const v = {}; grupos.forEach((g) => { if (sel[g.nombre]) v[g.nombre] = sel[g.nombre]; }); return v; };

  $('#btn-add').addEventListener('click', () => {
    const faltan = grupos.filter((g) => !sel[g.nombre]).map((g) => g.nombre.toLowerCase());
    if (faltan.length) { $('#var-error').textContent = 'Selecciona ' + faltan.join(' y ') + ' antes de agregar.'; return; }
    const v = variante();
    Cart.add(p.ref, v, qty);
    U.toast('Agregado a tu lista: ' + p.nombre + (U.variantText(v) ? ' (' + U.variantText(v) + ')' : ''), 'ok');
    UI.bump();
  });

  $('#btn-consult').addEventListener('click', () => WA.abrir(WA.producto(p, variante(), qty)));
})();
