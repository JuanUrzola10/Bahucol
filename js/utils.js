/* Utilidades compartidas por la tienda y el panel. */
(function () {
  'use strict';

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  // Iconos de interfaz (trazo 24x24)
  const ICONS = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bag: '<path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    whatsapp: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.4.5c-.1.2-.1.4 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5-.1l.5-.6c.2-.2.4-.2.6-.1l1.4.7c.2.1.3.3.3.5 0 .9-.7 1.6-1.6 1.7-2.8.2-6.2-3.1-6.2-5.8 0-.5.1-1 .3-1.6Z" fill="currentColor" stroke="none"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.4 4.4 5 4.6"/>',
    heart: '<path d="M12 20s-7-4.4-9-9.1C1.7 7.6 4 4.5 7.2 4.5c2 0 3.4 1.2 4.8 3 1.4-1.8 2.8-3 4.8-3 3.2 0 5.5 3.1 4.2 6.4C19 15.6 12 20 12 20Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    chevronLeft: '<path d="m15 6-6 6 6 6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    megaphone: '<path d="M4 10v4h3l7 4V6l-7 4H4ZM18 9a4 4 0 0 1 0 6"/>',
    box: '<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  };

  // Siluetas para las imágenes de ejemplo (centradas en 0,0)
  const PH = {
    vestido: '<path d="M-28 -110 L-38 -58 L-82 112 L82 112 L38 -58 L28 -110 Q0 -84 -28 -110Z"/><path d="M-38 -58 L38 -58"/>',
    blusa: '<path d="M-40 -100 L-102 -68 L-82 -18 L-56 -32 L-56 100 L56 100 L56 -32 L82 -18 L102 -68 L40 -100 Q0 -66 -40 -100Z"/>',
    deportivo: '<path d="M-50 -112 L-50 -62 Q0 -42 50 -62 L50 -112"/><path d="M-56 -22 L56 -22 L62 112 L16 112 L0 24 L-16 112 L-62 112Z"/>',
    camiseta: '<path d="M-42 -100 L-104 -64 L-84 -20 L-58 -34 L-58 104 L58 104 L58 -34 L84 -20 L104 -64 L42 -100 Q0 -78 -42 -100Z"/><path d="M-24 -96 Q0 -80 24 -96"/>',
    maquillaje: '<rect x="-30" y="-6" width="60" height="112" rx="6"/><path d="M-22 -6 L-22 -70 L22 -98 L22 -6"/><path d="M-30 34 L30 34"/>',
    accesorio: '<circle cx="-50" cy="0" r="38"/><circle cx="50" cy="0" r="38"/><path d="M-12 -6 Q0 -16 12 -6 M-88 -6 L-112 -28 M88 -6 L112 -28"/>',
    oro: '<circle cx="0" cy="30" r="68"/><path d="M-26 -44 L-15 -78 L15 -78 L26 -44 L0 -24Z"/><path d="M-26 -44 L26 -44"/>',
    bolso: '<path d="M-92 -18 L92 -18 L80 102 L-80 102Z"/><path d="M-46 -18 Q-46 -102 0 -102 Q46 -102 46 -18"/>',
    mochila: '<rect x="-72" y="-70" width="144" height="172" rx="42"/><path d="M-30 -70 Q-30 -112 0 -112 Q30 -112 30 -70"/><rect x="-46" y="22" width="92" height="54" rx="10"/>',
    sueter: '<path d="M-44 -100 L-112 -60 L-112 92 L-82 92 L-76 -28 L-60 -28 L-60 102 L60 102 L60 -28 L76 -28 L82 92 L112 92 L112 -60 L44 -100 Q0 -74 -44 -100Z"/><path d="M-60 84 L60 84"/>',
    tech: '<rect x="-56" y="-106" width="112" height="212" rx="18"/><path d="M-16 86 L16 86"/>',
  };
  const PH_PALETTES = [['#f1e7dc', '#dcc8b4'], ['#f4ebe2', '#e3d1c0'], ['#eee2d4', '#d6c0aa'], ['#f2e8de', '#dac6b4']];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]); }

  const U = {
    esc,
    ICONS,
    PH_KINDS: Object.keys(PH),

    money(n) {
      const v = Math.round(Number(n) || 0);
      if (v === 0) return 'Consultar';
      const sign = v < 0 ? '-' : '';
      return sign + '$' + String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    },

    norm(s) {
      return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
    },

    slug(s) {
      return U.norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    },

    digits(s) { return String(s || '').replace(/\D/g, ''); },

    uid(prefix) {
      return (prefix || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    },

    today() {
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    },

    icon(name, cls) {
      return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
    },

    // Rellena <span data-icon="nombre"></span>
    icons(root) {
      (root || document).querySelectorAll('[data-icon]').forEach((el) => {
        if (!el.firstChild) el.innerHTML = U.icon(el.getAttribute('data-icon'));
      });
    },

    // Imagen de ejemplo identificada como tal (SVG en data URI)
    placeholder(label, kind, i) {
      const pal = PH_PALETTES[(i || 0) % PH_PALETTES.length];
      const icon = PH[kind] || PH.blusa;
      let text = String(label || '');
      if (text.length > 26) text = text.slice(0, 25) + '…';
      const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pal[0] + '"/><stop offset="1" stop-color="' + pal[1] + '"/></linearGradient></defs>' +
        '<rect width="600" height="750" fill="url(#g)"/>' +
        '<path d="M110 750V310a190 190 0 0 1 380 0v440" fill="#fffaf5" opacity=".35"/>' +
        '<g transform="translate(300 350)" fill="none" stroke="#6b4433" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".7">' + icon + '</g>' +
        '<text x="300" y="590" text-anchor="middle" font-family="Georgia,serif" font-size="32" fill="#4a2c21">' + esc(text) + '</text>' +
        '<text x="300" y="636" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" letter-spacing="5" fill="#8a7466">FOTO DE EJEMPLO</text>' +
        '</svg>';
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    },

    variantText(v) {
      if (!v) return '';
      return Object.keys(v).filter((k) => v[k]).map((k) => k + ': ' + v[k]).join(' · ');
    },

    toast(msg, type) {
      let el = document.getElementById('toast');
      if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
      el.textContent = msg;
      el.className = 'toast show' + (type ? ' toast--' + type : '');
      clearTimeout(U._tt);
      U._tt = setTimeout(() => { el.className = 'toast'; }, 2800);
    },
  };

  // Colores conocidos para mostrar una muestra junto al nombre
  const COLORES = {
    negro: '#2b2220', blanco: '#ffffff', beige: '#e3cfb4', crema: '#f3e7d3', arena: '#d9c4a5', champana: '#e8d3ae',
    chocolate: '#4a2c21', cafe: '#6b4433', moca: '#8a6450', camel: '#b98a55', gris: '#9a9590', 'gris jaspe': '#b5b1ac',
    'azul noche': '#1f2a44', azul: '#3b5b9a', rojo: '#b3262e', vino: '#702d43', rosa: '#e9c0c6', 'rosa palo': '#e6c3bf',
    fucsia: '#d6247a', verde: '#4f7a52', dorado: '#c9a253', plateado: '#c4c6c9', carey: '#7b4a2a', nude: '#d9a98c',
    terracota: '#b5603f', marfil: '#f9f3ef', morado: '#6a3e8c', lila: '#b9a2d4', amarillo: '#e8c547', naranja: '#e07b39'
  };
  U.colorHex = (name) => COLORES[U.norm(name)] || null;

  // Rutas relativas según la página (index.html está en la raíz; las demás en /pages)
  U.root = () => (document.body && document.body.dataset.root) || '';
  U.src = (path) => (/^(https?:|data:|\/)/.test(path) ? path : U.root() + path);
  U.page = (name, params) => {
    const base = name === 'inicio' ? U.root() + 'index.html' : U.root() + 'pages/' + name + '.html';
    const qs = params ? new URLSearchParams(params).toString() : '';
    return base + (qs ? '?' + qs : '');
  };

  // Imagen con varios intentos: prueba .jpg, .jpeg, .png y .webp; si ninguna existe,
  // muestra la imagen de ejemplo (fallback) o elimina el elemento (fallback = 'remove').
  const EXT = ['.jpg', '.jpeg', '.png', '.webp'];
  U.candidates = (base) => EXT.map((e) => U.src(base + e));
  U.img = (opts) => {
    const list = (opts.list || []).slice();
    const first = list.shift() || opts.fallback || '';
    return '<img src="' + esc(first) + '" alt="' + esc(opts.alt || '') + '"' +
      (opts.cls ? ' class="' + opts.cls + '"' : '') +
      (opts.lazy === false ? '' : ' loading="lazy" decoding="async"') +
      (opts.attrs || '') +
      ' data-try="' + esc(list.join('|')) + '" data-fb="' + esc(opts.fallback || 'remove') + '" onerror="U.imgFail(this)">';
  };
  U.imgFail = (el) => {
    const left = (el.dataset.try || '').split('|').filter(Boolean);
    if (left.length) { el.dataset.try = left.slice(1).join('|'); el.src = left[0]; return; }
    el.onerror = null;
    const fb = el.dataset.fb;
    if (fb && fb !== 'remove') { el.src = fb; el.dataset.fallback = '1'; return; }
    const holder = el.closest('[data-img-holder]') || el;
    const parent = holder.parentElement;
    holder.remove();
    if (parent) parent.dispatchEvent(new CustomEvent('imgremoved', { bubbles: true }));
  };

  window.U = U;
})();
