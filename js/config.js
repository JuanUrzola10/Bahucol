/* =====================================================================
   CONFIGURACIÓN DE LA TIENDA
   Edita SOLO este archivo para los datos de contacto y textos generales.
   Productos y categorías → js/products.js
   Fotos → carpeta assets/images/  (ver README.md)
   ===================================================================== */
const CONFIG = {
  nombre: "bahu col",
  eslogan: "By: Andrea Hoyos Urzola",
  logo: "",                    // Opcional. Ej: "assets/images/logo/logo.png". Vacío = se muestra el nombre.

  // WhatsApp de la tienda: 57 + número de 10 dígitos, sin espacios ni símbolos. Ej: "573001234567"
  whatsapp: "57",    // <-- REEMPLAZAR

  // Redes sociales. Vacío = no se muestra.
  instagram: "https://www.instagram.com/bahu_col?hvrq=MXVwc3h2NmNqZ240Yw==",               // Usuario o enlace. Ej: "bahucol"  o  "https://instagram.com/bahucol"
  facebook: "",                // Enlace completo. Ej: "https://facebook.com/bahucol"
  tiktok: "",                  // Usuario o enlace. Ej: "bahucol"

  atencion: "Atención personalizada por WhatsApp",
  horarios: "",                // Ej: "Lunes a sábado, 9:00 a. m. - 7:00 p. m."

  // true = muestra el aviso "Catálogo de demostración" y la etiqueta DEMO en productos de ejemplo
  mostrarDemo: false,

  // Mensajes de la barra superior
  barra: ["Envíos a todo el país", "Compra segura", "Atención personalizada"],

  // Banner principal. Foto: assets/images/banners/banner-1.jpg, banner-2.jpg, ...
  banners: [
    { titulo: "Nueva colección", texto: "Moda, comodidad y estilo en un solo lugar", boton: "Comprar ahora", enlace: "pages/catalogo.html?flag=nuevo" },
    { titulo: "Belleza y cuidado", texto: "Maquillaje y accesorios para completar tu look", boton: "Ver maquillaje", enlace: "pages/catalogo.html?cat=maquillaje" },
    { titulo: "Oro 18k", texto: "Piezas que acompañan cada momento", boton: "Ver joyería", enlace: "pages/catalogo.html?cat=oro-18k" }
  ],

  // Franjas de promoción del inicio. estilo: "claro" u "oscuro"
  promociones: [
    { titulo: "Liquidación", texto: "¡Aprovecha precios increíbles!", boton: "Ver ofertas", enlace: "pages/catalogo.html?flag=oferta", estilo: "claro" },
    { titulo: "Recién llegados", texto: "Descubre lo último de la tienda", boton: "Ver novedades", enlace: "pages/catalogo.html?flag=nuevo", estilo: "oscuro" }
  ],

  // Página "Nosotros"
  nosotros: {
    titulo: "Moda que se siente bien",
    parrafos: [
      "Somos una tienda de moda, accesorios, belleza y tecnología pensada para que encuentres todo en un solo lugar.",
      "Elegimos cada producto pensando en la calidad, la comodidad y el estilo. Arma tu lista, escríbenos por WhatsApp y te acompañamos en tu compra."
    ]
  }
};
