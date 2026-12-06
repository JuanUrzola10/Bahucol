/* Página de catálogo: categorías, búsqueda, filtros, orden y "Ver más". */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = U.esc;
  const app = $('#app');
  const POR_PAGINA = 12;

  const params = new URLSearchParams(location.search);
  const state = {
    cat: params.get('cat') || '',
    flag: params.get('flag') || '',
    q: params.get('q') || '',
    orden: params.get('orden') || 'relevancia',
    precio: params.get('precio') || '',
    talla: params.get('talla') || '',
    solo: params.get('solo') === '1',
    mostrar: POR_PAGINA,
  };
  if (state.cat && !Store.categoria(state.cat)) state.cat = '';

  const cats = Store.categorias();
  const FLAGS = { nuevo: 'Nueva colección', destacado: 'Destacados', oferta: 'Ofertas' };

  function titulo() {
    if (state.cat) return Store.categoria(state.cat).nombre;
    if (FLAGS[state.flag]) return FLAGS[state.flag];
    return 'Todo el catálogo';
  }

  function tallasDisponibles() {
    const set = new Set();
    Store.productos({ cat: state.cat, flag: state.flag }).forEach((p) => p.tallas.forEach((t) => set.add(t)));
    const orden = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'S/M', 'M/L'];
    return Array.from(set).sort((a, b) => {
      const ia = orden.indexOf(a), ib = orden.indexOf(b);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (!isNaN(a) && !isNaN(b)) return a - b;
      return (ia < 0) - (ib < 0) || String(a).localeCompare(b);
    });
  }

  function chipHref(o) { return U.page('catalogo', o); }

  function render() {
    const t = titulo();
    document.title = t + ' | ' + CONFIG.nombre;
    const tallas = tallasDisponibles();
    if (state.talla && !tallas.includes(state.talla)) state.talla = '';

    app.innerHTML =
      '<div class="page-head"><div class="container">' +
      '<nav class="crumbs" aria-label="Ruta"><a href="' + U.page('inicio') + '">Inicio</a>' + U.icon('chevronRight') +
      (state.cat || state.flag ? '<a href="' + U.page('catalogo') + '">Catálogo</a>' + U.icon('chevronRight') : '') +
      '<span>' + esc(t) + '</span></nav>' +
      '<h1>' + esc(t) + '</h1></div></div>' +
      '<div class="container">' +
      '<div class="chips">' +
      '<a class="chip' + (!state.cat && !state.flag ? ' is-active' : '') + '" href="' + chipHref() + '">Todo</a>' +
      '<a class="chip' + (state.flag === 'oferta' && !state.cat ? ' is-active' : '') + '" href="' + chipHref({ flag: 'oferta' }) + '">Ofertas</a>' +
      '<a class="chip' + (state.flag === 'nuevo' && !state.cat ? ' is-active' : '') + '" href="' + chipHref({ flag: 'nuevo' }) + '">Novedades</a>' +
      cats.map((c) => '<a class="chip' + (state.cat === c.id ? ' is-active' : '') + '" href="' + chipHref({ cat: c.id }) + '">' + esc(c.nombre) + '</a>').join('') +
      '</div>' +
      '<div class="filters-bar">' +
      '<label class="toolbar__search">' + U.icon('search') + '<input type="search" id="f-q" placeholder="Buscar por nombre o referencia" value="' + esc(state.q) + '" maxlength="60" aria-label="Buscar en el catálogo"></label>' +
      '<div class="filters-row">' +
      '<label class="select"><span>Ordenar</span><select id="f-orden">' +
      [['relevancia', 'Destacados'], ['nuevo', 'Novedades'], ['precio-asc', 'Menor precio'], ['precio-desc', 'Mayor precio'], ['nombre', 'Nombre A-Z']]
        .map(([v, x]) => '<option value="' + v + '"' + (state.orden === v ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></label>' +
      '<label class="select"><span>Precio</span><select id="f-precio">' +
      [['', 'Todos'], ['0-50000', 'Hasta $50.000'], ['50000-100000', '$50.000 a $100.000'], ['100000-200000', '$100.000 a $200.000'], ['200000-', 'Más de $200.000']]
        .map(([v, x]) => '<option value="' + v + '"' + (state.precio === v ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></label>' +
      (tallas.length ? '<label class="select"><span>Talla</span><select id="f-talla"><option value="">Todas</option>' +
        tallas.map((x) => '<option' + (state.talla === x ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select></label>' : '') +
      '<label class="check"><input type="checkbox" id="f-solo"' + (state.solo ? ' checked' : '') + '> Solo disponibles</label>' +
      '<button class="link-btn" id="f-clear" type="button">Limpiar filtros</button>' +
      '</div></div>' +
      '<p class="results" id="results" aria-live="polite"></p>' +
      '<div id="grid-wrap"></div>' +
      '<div class="more" id="more"></div>' +
      '</div>';

    let tq;
    $('#f-q').addEventListener('input', (e) => { clearTimeout(tq); tq = setTimeout(() => { state.q = e.target.value.trim(); state.mostrar = POR_PAGINA; update(); }, 200); });
    $('#f-orden').addEventListener('change', (e) => { state.orden = e.target.value; update(); });
    $('#f-precio').addEventListener('change', (e) => { state.precio = e.target.value; state.mostrar = POR_PAGINA; update(); });
    if ($('#f-talla')) $('#f-talla').addEventListener('change', (e) => { state.talla = e.target.value; state.mostrar = POR_PAGINA; update(); });
    $('#f-solo').addEventListener('change', (e) => { state.solo = e.target.checked; state.mostrar = POR_PAGINA; update(); });
    $('#f-clear').addEventListener('click', () => {
      Object.assign(state, { q: '', orden: 'relevancia', precio: '', talla: '', solo: false, mostrar: POR_PAGINA });
      render();
    });
    update();
    const active = document.querySelector('.chip.is-active');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  function update() {
    const list = Store.productos(state);
    const shown = list.slice(0, state.mostrar);
    $('#results').textContent = list.length + (list.length === 1 ? ' producto' : ' productos') + (state.q ? ' para “' + state.q + '”' : '');
    $('#grid-wrap').innerHTML = UI.grid(shown, state.q ? 'No hay productos que coincidan con “' + esc(state.q) + '”.' : 'No hay productos con estos filtros.');
    $('#more').innerHTML = list.length > shown.length
      ? '<p class="muted">Mostrando ' + shown.length + ' de ' + list.length + '</p><button class="btn btn--ghost" id="btn-more">Ver más productos</button>' : '';
    if ($('#btn-more')) $('#btn-more').addEventListener('click', () => { state.mostrar += POR_PAGINA; update(); });

    // Guarda los filtros en la dirección (para compartir o recargar)
    const p = new URLSearchParams();
    ['cat', 'flag', 'q', 'precio', 'talla'].forEach((k) => { if (state[k]) p.set(k, state[k]); });
    if (state.orden !== 'relevancia') p.set('orden', state.orden);
    if (state.solo) p.set('solo', '1');
    const qs = p.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  }

  render();
})();
