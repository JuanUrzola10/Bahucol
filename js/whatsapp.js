/* Mensajes y enlaces de WhatsApp (https://wa.me/). */
(function () {
  'use strict';

  const WA = {
    numero() { return U.digits(CONFIG.whatsapp); },
    // Número válido: 10 a 15 dígitos (Colombia: 57 + 10 dígitos)
    ok() { const n = WA.numero(); return n.length >= 10 && n.length <= 15 && !/X/i.test(CONFIG.whatsapp); },

    abrir(texto) {
      if (!WA.ok()) {
        U.toast('La tienda aún no ha configurado su número de WhatsApp.', 'warn');
        console.warn('Configura el número en js/config.js (whatsapp).');
        return false;
      }
      const url = 'https://wa.me/' + WA.numero() + (texto ? '?text=' + encodeURIComponent(texto) : '');
      const w = window.open(url, '_blank', 'noopener');
      if (!w) location.href = url;
      return true;
    },

    // Mensaje de la lista completa
    lista(cliente) {
      const lines = Cart.lines().filter((l) => l.valido);
      const c = cliente || {};
      const out = [];
      out.push('Hola, estoy interesado/a en los siguientes productos de la tienda ' + CONFIG.nombre + ':');
      out.push('');
      out.push('PRODUCTOS:');
      out.push('');
      lines.forEach((l, i) => {
        out.push((i + 1) + '. ' + l.producto.nombre);
        out.push('   Ref: ' + l.producto.ref);
        const v = U.variantText(l.item.variante);
        if (v) out.push('   ' + v);
        out.push('   Cantidad: ' + l.item.cantidad);
        out.push('   Precio unitario: ' + U.money(l.precio));
        out.push('   Subtotal: ' + U.money(l.subtotal));
        out.push('');
      });
      out.push('----------------------------');
      out.push('');
      out.push('TOTAL: ' + U.money(lines.reduce((s, l) => s + l.subtotal, 0)));
      out.push('');
      if (c.nombre) out.push('Nombre del cliente: ' + c.nombre);
      if (c.ciudad) out.push('Ciudad de envío: ' + c.ciudad);
      if (c.nombre || c.ciudad) out.push('');
      out.push('Quisiera obtener más información sobre estos productos. ¡Gracias!');
      return out.join('\n');
    },

    // Mensaje de un solo producto (botón en la página del producto)
    producto(p, variante, cantidad) {
      const out = ['Hola, estoy interesado/a en este producto de la tienda ' + CONFIG.nombre + ':', '', p.nombre, 'Ref: ' + p.ref];
      const v = U.variantText(variante);
      if (v) out.push(v);
      if (cantidad > 1) out.push('Cantidad: ' + cantidad);
      out.push('Precio: ' + U.money(p.precio));
      out.push('', '¿Está disponible? ¡Gracias!');
      return out.join('\n');
    },

    general() { return 'Hola, quisiera más información sobre los productos de la tienda ' + CONFIG.nombre + '.'; },
  };

  // Enlaces de redes (acepta usuario, @usuario o enlace completo)
  function social(valor, dominio) {
    const v = String(valor || '').trim();
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v;
    const u = v.replace(/^@/, '').replace(/[^A-Za-z0-9._-]/g, '');
    return u ? 'https://' + dominio + '/' + (dominio.includes('tiktok') ? '@' : '') + u : '';
  }
  WA.redes = () => [
    { id: 'instagram', nombre: 'Instagram', url: social(CONFIG.instagram, 'instagram.com') },
    { id: 'facebook', nombre: 'Facebook', url: social(CONFIG.facebook, 'facebook.com') },
    { id: 'tiktok', nombre: 'TikTok', url: social(CONFIG.tiktok, 'www.tiktok.com') },
  ].filter((r) => r.url);

  window.WA = WA;
})();
