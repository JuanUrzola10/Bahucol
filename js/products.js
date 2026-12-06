/* =====================================================================
   PRODUCTOS Y CATEGORÍAS
   ---------------------------------------------------------------------
   AGREGAR UN PRODUCTO: copia una línea P(...) y cambia sus datos.

   P("REFERENCIA", "Nombre", "categoria", precio, precioAnterior, { opciones }),

   - REFERENCIA: código único del producto. Ej: "VES-004"
   - categoria: una de las de la lista CATEGORIAS de abajo. Ej: "vestidos"
   - precio: sin puntos ni $. Ej: 95000
   - precioAnterior: 0 si no tiene descuento. Si pones un valor mayor que el precio,
     el producto sale en OFERTAS con su porcentaje.

   Opciones (todas opcionales):
     d:  "Descripción"
     t:  ["S","M","L"]                 tallas
     ta: ["L"]                         tallas agotadas (salen tachadas)
     c:  ["Negro","Beige"]             colores
     ca: ["Beige"]                     colores agotados
     o:  { nombre: "Tono", opciones: ["Claro","Medio"] }   otra opción (tono, largo, modelo...)
     av: "pocas"  o  "agotado"         disponibilidad (si no lo pones: disponible)
     f:  1                             destacado (sale en el inicio)
     n:  1                             nuevo (sale en Novedades)
     oculto: 1                         no se muestra en la página
     demo: 1                           etiqueta DEMO (quítalo en tus productos reales)
     i:  ["assets/images/products/otra-foto.jpg"]   solo si quieres fotos con otro nombre

   FOTOS (automáticas): guarda las fotos en assets/images/products/ con el nombre
   de la referencia en minúsculas + número:
       VES-001  →  ves-001-1.jpg   (foto principal)
                   ves-001-2.jpg   ves-001-3.jpg   ves-001-4.jpg   (opcionales)
   Formatos aceptados: .jpg .jpeg .png .webp
   Si no hay foto, se muestra una imagen de ejemplo.
   ===================================================================== */

/* CATEGORÍAS (el orden de esta lista es el orden en la página).
   Foto de cada categoría: assets/images/categories/<id>.jpg  Ej: vestidos.jpg
   Para ocultar una categoría agrega:  oculta: 1                          */
const CATEGORIAS = [
  { id: "vestidos", nombre: "Vestidos", icono: "vestido" },
  { id: "blusas", nombre: "Blusas", icono: "blusa" },
  { id: "bodys", nombre: "Bodys", icono: "blusa" },
  { id: "tops-y-corsets", nombre: "Tops y corsets", icono: "blusa" },
  { id: "sets", nombre: "Sets", icono: "vestido" },
  { id: "deportivo-mujer", nombre: "Deportivo mujer", icono: "deportivo" },
  { id: "deportivo-hombre", nombre: "Deportivo hombre", icono: "camiseta" },
  { id: "accesorios-deportivos", nombre: "Accesorios deportivos", icono: "accesorio" },
  { id: "sueter-hombre", nombre: "Suéter hombre", icono: "sueter" },
  { id: "maquillaje", nombre: "Maquillaje", icono: "maquillaje" },
  { id: "productos-coreanos", nombre: "Productos coreanos", icono: "maquillaje" },
  { id: "accesorios", nombre: "Accesorios", icono: "accesorio" },
  { id: "oro-18k", nombre: "Oro 18k", icono: "oro" },
  { id: "bolsos-y-mochilas", nombre: "Bolsos y mochilas", icono: "bolso" },
  { id: "tecnologia", nombre: "Tecnología", icono: "tech" },
];

const PRODUCTOS = [
  // ---------- VESTIDOS ----------
  P("VES-001", "Vestido Florencia", "vestidos", 80000, 0, { f: 1 }),
  P("VES-002", "Vestido Amara", "vestidos", 0, 0, {}),
  P("VES-003", "Vestido Liora", "vestidos", 0, 0, { n: 1 }),
  P("VES-004", "Vestido Camille", "vestidos", 0, 0, {}),
  P("VES-005", "Vestido Olivia", "vestidos", 0, 0, {}),
  P("VES-006", "Vestido Isabella", "vestidos", 0, 0, {}),
  P("VES-007", "Vestido Sienna", "vestidos", 0, 0, {}),
  P("VES-008", "Vestido Monaco", "vestidos", 0, 0, {}),
  P("VES-009", "Vestido Atenea", "vestidos", 0, 0, {}),

  // ---------- BLUSAS ----------
  P("BLU-001", "Blusa coquette unicolor", "blusas", 0, 0, { f: 1 }),
  P("BLU-002", "Blusa coquette popelina", "blusas", 0, 0, {}),
  P("BLU-003", "Blusa coquette estampada", "blusas", 0, 0, {}),
  P("BLU-004", "Blusa coquette estampada 2", "blusas", 0, 0, {}),
  P("BLU-005", "Blusa coquette con amarres", "blusas", 0, 0, {}),

  // ---------- BODYS ----------
  P("BOD-001", "Body Alessia", "bodys", 0, 0, {}),
  P("BOD-002", "Body Amelie", "bodys", 0, 0, { n: 1 }),
  P("BOD-003", "Body Mia", "bodys", 0, 0, {}),

  // ---------- TOPS Y CORSETS ----------
  P("TOP-001", "Corset Noir", "tops-y-corsets", 0, 0, { f: 1 }),
  P("TOP-002", "Corset Barbie", "tops-y-corsets", 0, 0, {}),
  P("TOP-003", "Top Scarlett", "tops-y-corsets", 0, 0, {}),

  // ---------- SETS ----------
  P("SET-001", "Set Paula", "sets", 0, 0, { f: 1 }),

  // ---------- DEPORTIVO MUJER ----------
  P("DPM-001", "Enterizo largo", "deportivo-mujer", 0, 0, { f: 1 }),
  P("DPM-002", "Enterizo manga larga", "deportivo-mujer", 0, 0, {}),
  P("DPM-003", "Enterizo Anplova", "deportivo-mujer", 0, 0, {}),
  P("DPM-004", "Vestido deportivo", "deportivo-mujer", 0, 0, { c: ["Morado", "Negro"] }),
  P("DPM-005", "Buzo manga corta", "deportivo-mujer", 0, 0, {}),
  P("DPM-006", "Buzos manga larga", "deportivo-mujer", 0, 0, { c: ["Negro", "Blanco", "Vinotinto"] }),

  // ---------- DEPORTIVO HOMBRE ----------
  P("DPH-001", "Set deportivo hombre", "deportivo-hombre", 60000, 0, { t: ["S", "M"], f: 1 }),
  P("DPH-002", "Pantalonetas hombre", "deportivo-hombre", 38000, 0, { t: ["S", "M", "L"] }),
  P("DPH-003", "Camisillas hombre", "deportivo-hombre", 32000, 0, { t: ["S", "M"] }),

  // ---------- SUÉTER HOMBRE ----------
  P("SUH-001", "Suéter hombre gris claro", "sueter-hombre", 0, 0, { t: ["S"], f: 1 }),
  P("SUH-002", "Suéter hombre verde", "sueter-hombre", 0, 0, { t: ["M"] }),
  P("SUH-003", "Suéter hombre gris oscuro", "sueter-hombre", 0, 0, { t: ["L"] }),
  P("SUH-004", "Suéter hombre tipo polo", "sueter-hombre", 0, 0, { t: ["L"] }),
  P("SUH-005", "Camisa hombre", "sueter-hombre", 0, 0, { t: ["L"] }),

  // ---------- MAQUILLAJE ----------
  P("MAQ-001", "Gloss Garden Trendy", "maquillaje", 0, 0, { f: 1 }),
  P("MAQ-002", "Gloss Cherry Trendy", "maquillaje", 0, 0, {}),
  P("MAQ-003", "Kit x8 gloss Trendy", "maquillaje", 0, 0, { n: 1 }),
  P("MAQ-004", "Red lips Trendy", "maquillaje", 0, 0, {}),
  P("MAQ-005", "Delineador de labios", "maquillaje", 0, 0, {}),
  P("MAQ-006", "Rubor Mia", "maquillaje", 0, 0, {}),
  P("MAQ-007", "Rubor Aura Trendy", "maquillaje", 0, 0, {}),

  // ---------- PRODUCTOS COREANOS ----------
  P("COR-001", "Kit Dr. Althea 345", "productos-coreanos", 150000, 0, { f: 1 }),
  P("COR-002", "Dr. Althea 345", "productos-coreanos", 114000, 0, {}),
  P("COR-003", "Limpiador facial", "productos-coreanos", 75000, 0, {}),
  P("COR-004", "Contorno de ojos Mary & May", "productos-coreanos", 30000, 0, {}),
  P("COR-005", "Parches hidrocoloides para granitos", "productos-coreanos", 14000, 0, {}),
  P("COR-006", "Mascarilla facial", "productos-coreanos", 12000, 0, {}),

  // ---------- ACCESORIOS ----------
  P("ACC-001", "Pulsera", "accesorios", 9000, 0, {}),
  P("ACC-002", "Set cadena + pulsera", "accesorios", 16000, 0, { n: 1 }),

  // ---------- BOLSOS Y MOCHILAS ----------
  P("BOL-001", "Mochila Nacar", "bolsos-y-mochilas", 120000, 0, {}),
  P("BOL-002", "Mochila Aurelia", "bolsos-y-mochilas", 100000, 0, { f: 1 }),
  P("BOL-003", "Mochila Siena", "bolsos-y-mochilas", 90000, 0, {}),
  P("BOL-004", "Mochila Malva", "bolsos-y-mochilas", 60000, 0, { n: 1 }),
  P("BOL-005", "Mochila Rosé", "bolsos-y-mochilas", 0, 0, {}),

  // ---------- TECNOLOGÍA ----------
  P("TEC-001", "AirPods 3.ª generación", "tecnologia", 0, 0, { f: 1 }),
  P("TEC-002", "Kit smartwatch + auriculares", "tecnologia", 0, 0, { n: 1 }),
  P("TEC-003", "Cargador 25W", "tecnologia", 0, 0, {}),
  P("TEC-004", "Cargador USB-C 35W", "tecnologia", 0, 0, {}),
  P("TEC-005", "Case iPhone 16 Pro", "tecnologia", 0, 0, {}),
  P("TEC-006", "Case iPhone 16", "tecnologia", 0, 0, {}),
  P("TEC-007", "Case iPhone 16 Pro corazones", "tecnologia", 0, 0, {}),
  P("TEC-008", "Case iPhone 14 Pro Max", "tecnologia", 0, 0, {}),
  P("TEC-009", "Case iPhone 13", "tecnologia", 0, 0, {}),
  P("TEC-010", "Táser de defensa personal", "tecnologia", 40000, 0, {}),
];

/* ---- No es necesario editar debajo de esta línea ---- */
function P(ref, nombre, categoria, precio, anterior, o) {
  o = o || {};
  return {
    ref: String(ref).trim(), nombre, categoria, precio: Number(precio) || 0,
    precioAnterior: Number(anterior) > Number(precio) ? Number(anterior) : null,
    descripcion: o.d || "", tallas: o.t || [], tallasAgotadas: o.ta || [],
    colores: o.c || [], coloresAgotados: o.ca || [], otra: o.o || null,
    disponibilidad: o.av === "agotado" ? "agotado" : (o.av === "pocas" || o.av === "pocas unidades" ? "pocas" : "disponible"),
    destacado: !!o.f, nuevo: !!o.n, oculto: !!o.oculto, demo: !!o.demo, fotos: o.i || null
  };
}
