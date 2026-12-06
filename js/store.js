/* Consultas al catálogo (lee CATEGORIAS y PRODUCTOS de js/products.js). */
(function () {
  'use strict';

  const cats = CATEGORIAS.map((c, i) => Object.assign({ orden: i }, c));
  const prods = PRODUCTOS.map((p, i) => Object.assign({ orden: i }, p));

  // Avisos en consola si hay referencias repetidas o categorías mal escritas
  const vistos = {};
  prods.forEach((p) => {
    const k = p.ref.toUpperCase();
    if (vistos[k]) console.warn('[products.js] Referencia repetida: ' + p.ref);
    vistos[k] = true;
    if (!cats.find((c) => c.id === p.categoria)) console.warn('[products.js] Categoría desconocida "' + p.categoria + '" en ' + p.ref);
  });

  const Store = {
    tienda: CONFIG,

    categorias() { return cats.filter((c) => !c.oculta); },
    categoria(id) { return cats.find((c) => c.id === id && !c.oculta) || null; },

    visible(p) { const c = Store.categoria(p.categoria); return !!(c && !p.oculto); },

    producto(ref) {
      const k = String(ref || '').toUpperCase();
      const p = prods.find((x) => x.ref.toUpperCase() === k);
      return p && Store.visible(p) ? p : null;
    },

    demo(p) { return CONFIG.mostrarDemo && p.demo; },

    descuento(p) { return p.precioAnterior ? Math.round((1 - p.precio / p.precioAnterior) * 100) : 0; },

    // Grupos de opciones a elegir (talla, color, otra)
    opciones(p) {
      const g = [];
      if (p.tallas.length) g.push({ nombre: 'Talla', opciones: p.tallas, agotadas: p.tallasAgotadas });
      if (p.colores.length) g.push({ nombre: 'Color', opciones: p.colores, agotadas: p.coloresAgotados, color: true });
      if (p.otra && p.otra.nombre && (p.otra.opciones || []).length) g.push({ nombre: p.otra.nombre, opciones: p.otra.opciones, agotadas: p.otra.agotadas || [] });
      return g;
    },

    /* --- Fotos --- */
    baseFoto(p, n) { return 'assets/images/products/' + U.slug(p.ref) + '-' + n; },
    fotoEjemplo(p) {
      const c = cats.find((x) => x.id === p.categoria);
      return U.placeholder(p.nombre, c ? c.icono : 'blusa', p.orden);
    },
    // <img> de la foto n (1 = principal). Si no existe muestra la de ejemplo (o se elimina si fallback='remove')
    imgProducto(p, n, opts) {
      const o = opts || {};
      const list = p.fotos ? (p.fotos[n - 1] ? [U.src(p.fotos[n - 1])] : []) : U.candidates(Store.baseFoto(p, n));
      return U.img(Object.assign({ list, alt: p.nombre, fallback: o.remove ? 'remove' : Store.fotoEjemplo(p) }, o));
    },
    imgCategoria(c) {
      return U.img({ list: U.candidates('assets/images/categories/' + c.id), alt: '', fallback: U.placeholder(c.nombre, c.icono, c.orden) });
    },
    imgBanner(i, b) {
      return U.img({ list: U.candidates('assets/images/banners/banner-' + (i + 1)), alt: '', fallback: U.placeholder(b.titulo, ['vestido', 'maquillaje', 'oro', 'bolso'][i % 4], i), lazy: i > 0 });
    },

    /* --- Listados --- */
    productos(o) {
      o = o || {};
      let list = prods.filter(Store.visible);
      if (o.cat) list = list.filter((p) => p.categoria === o.cat);
      if (o.flag === 'nuevo') list = list.filter((p) => p.nuevo);
      if (o.flag === 'destacado') list = list.filter((p) => p.destacado);
      if (o.flag === 'oferta') list = list.filter((p) => Store.descuento(p) > 0);
      if (o.solo) list = list.filter((p) => p.disponibilidad !== 'agotado');
      if (o.talla) list = list.filter((p) => p.tallas.includes(o.talla) && !p.tallasAgotadas.includes(o.talla));
      if (o.precio) {
        const [min, max] = o.precio.split('-').map(Number);
        list = list.filter((p) => p.precio >= (min || 0) && (!max || p.precio <= max));
      }
      if (o.q) {
        const terms = U.norm(o.q).split(/\s+/).filter(Boolean);
        list = list.filter((p) => {
          const c = Store.categoria(p.categoria);
          const hay = U.norm([p.nombre, p.ref, p.descripcion, c && c.nombre, p.colores.join(' ')].join(' '));
          return terms.every((t) => hay.includes(t));
        });
      }
      const catOrd = (p) => { const c = Store.categoria(p.categoria); return c ? c.orden : 99; };
      switch (o.orden) {
        case 'precio-asc': list.sort((a, b) => a.precio - b.precio); break;
        case 'precio-desc': list.sort((a, b) => b.precio - a.precio); break;
        case 'nuevo': list.sort((a, b) => (b.nuevo - a.nuevo) || (a.orden - b.orden)); break;
        case 'nombre': list.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')); break;
        default: list.sort((a, b) => (b.destacado - a.destacado) || (catOrd(a) - catOrd(b)) || (a.orden - b.orden));
      }
      list.sort((a, b) => (a.disponibilidad === 'agotado') - (b.disponibilidad === 'agotado'));
      return list;
    },
  };

  window.Store = Store;
})();
