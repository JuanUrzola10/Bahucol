/* Páginas "Nosotros" y "Contacto" */
(function () {
  'use strict';
  const esc = U.esc;
  const T = CONFIG;
  const app = document.getElementById('app');
  const page = document.body.dataset.page;
  const redes = WA.redes();

  const contacto =
    '<div class="contact-card">' +
    '<button class="btn btn--wa btn--lg" id="c-wa">' + U.icon('whatsapp') + ' Escribir por WhatsApp</button>' +
    redes.map((r) => '<a class="btn btn--ghost btn--lg" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + U.icon(r.id) + ' ' + r.nombre + '</a>').join('') +
    '</div>' +
    '<ul class="contact-info">' +
    (T.atencion ? '<li>' + U.icon('info') + esc(T.atencion) + '</li>' : '') +
    (T.horarios ? '<li>' + U.icon('clock') + esc(T.horarios) + '</li>' : '') +
    '<li>' + U.icon('truck') + 'Envíos a todo el país</li>' +
    '</ul>';

  if (page === 'nosotros') {
    const n = T.nosotros || {};
    app.innerHTML =
      '<div class="page-head"><div class="container"><nav class="crumbs"><a href="' + U.page('inicio') + '">Inicio</a>' + U.icon('chevronRight') + '<span>Nosotros</span></nav><h1>Nosotros</h1></div></div>' +
      '<div class="container narrow">' +
      '<section class="section about"><h2>' + esc(n.titulo || T.nombre) + '</h2>' +
      (n.parrafos || []).map((x) => '<p>' + esc(x) + '</p>').join('') +
      '<div class="about__cta"><a class="btn btn--primary btn--lg" href="' + U.page('catalogo') + '">Ver el catálogo</a>' +
      '<a class="btn btn--ghost btn--lg" href="' + U.page('contacto') + '">Contáctanos</a></div></section></div>';
  } else {
    const faq = [
      ['¿Cómo hago un pedido?', 'Agrega los productos a tu lista de interés y presiona “Consultar pedido por WhatsApp”. Allí confirmamos disponibilidad, precio final y forma de envío.'],
      ['¿Enviar la lista confirma mi compra?', 'No. El mensaje inicia la conversación con la tienda; el pedido queda confirmado cuando acordamos los detalles por WhatsApp.'],
      ['¿Cómo sé si hay mi talla o color?', 'En cada producto, las opciones agotadas aparecen tachadas. Si tienes dudas, pregúntanos por WhatsApp.'],
      ['¿Hacen envíos?', 'Sí, hacemos envíos a todo el país. Escríbenos para conocer el costo y el tiempo de entrega a tu ciudad.'],
      ['¿Qué medios de pago reciben?', 'Recibimos varios medios de pago. Te los indicamos por WhatsApp al confirmar tu pedido.'],
      ['¿Puedo hacer cambios?', 'Pregunta por WhatsApp antes de tu compra para conocer las condiciones de cambio vigentes.'],
    ];
    app.innerHTML =
      '<div class="page-head"><div class="container"><nav class="crumbs"><a href="' + U.page('inicio') + '">Inicio</a>' + U.icon('chevronRight') + '<span>Contacto</span></nav><h1>Contacto</h1><p>Escríbenos y te ayudamos a elegir.</p></div></div>' +
      '<div class="container narrow">' +
      '<section class="section">' + contacto + '</section>' +
      '<section class="section faq">' + UI.sectionTitle('Preguntas frecuentes') +
      faq.map((f) => '<details><summary>' + esc(f[0]) + U.icon('chevronDown') + '</summary><p>' + esc(f[1]) + '</p></details>').join('') +
      '</section></div>';
    document.getElementById('c-wa').addEventListener('click', () => WA.abrir(WA.general()));
  }
})();
