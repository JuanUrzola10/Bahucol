# bahu col — catálogo web estático

HTML + CSS + JavaScript puro. No necesita servidor, base de datos ni instalación. Funciona abriendo `index.html` (o mejor, con la extensión **Live Server** de VS Code) y se publica en Netlify arrastrando la carpeta.

```
index.html               Inicio
pages/catalogo.html      Catálogo (categorías, búsqueda, filtros)
pages/producto.html      Detalle de producto
pages/nosotros.html      Nosotros
pages/contacto.html      Contacto y preguntas frecuentes
js/config.js             ← WhatsApp, Instagram, Facebook, horarios, banners, textos
js/products.js           ← Productos y categorías (una línea por producto)
assets/images/products/  ← Fotos de productos
assets/images/categories/← Fotos de categorías
assets/images/banners/   ← Fotos del banner
```

Solo tienes que editar **`js/config.js`**, **`js/products.js`** y las **fotos**. El resto no se toca.

---

## 1. Configurar contacto (obligatorio)
Abre `js/config.js` en VS Code:
- `whatsapp: "57XXXXXXXXXX"` → tu número: `57` + 10 dígitos, sin espacios. Ej: `"573001234567"`.
  Mientras no lo cambies, el botón avisa que el número no está configurado.
- `instagram`, `facebook`, `tiktok` → usuario o enlace. Si quedan vacíos, no se muestran.
- `horarios`, `atencion` → textos de atención.
- `mostrarDemo: false` → quita el aviso "Catálogo de demostración" y las etiquetas DEMO.

## 2. Agregar o cambiar productos
En `js/products.js`, dentro de `PRODUCTOS`, cada producto es una línea. Copia una y cambia los datos:

```js
P("VES-004", "Vestido largo floral", "vestidos", 95000, 0, { d: "Vestido fresco de tela ligera.", t: ["S", "M", "L"], c: ["Azul", "Rojo"], f: 1, n: 1 }),
```

| Parte | Qué es |
|---|---|
| `"VES-004"` | Referencia única (no repetir) |
| `"Vestido largo floral"` | Nombre |
| `"vestidos"` | Categoría: `vestidos`, `blusas`, `deportivo`, `deportivo-hombre`, `maquillaje`, `accesorios`, `oro-18k`, `bolsos`, `mochilas`, `sueter-hombre`, `tecnologia` |
| `95000` | Precio, sin puntos ni $ |
| `0` | Precio anterior. `0` = sin descuento. Si es mayor que el precio, sale en **Ofertas** |

Opciones dentro de `{ }` (todas opcionales):
`d` descripción · `t` tallas · `ta` tallas agotadas · `c` colores · `ca` colores agotados · `o: { nombre: "Tono", opciones: [...] }` otra opción · `av: "pocas"` o `av: "agotado"` · `f: 1` destacado · `n: 1` nuevo · `oculto: 1` ocultar · `demo: 1` etiqueta DEMO.

Para borrar un producto de ejemplo, borra su línea completa (o ponle `oculto: 1`).

## 3. Fotos (automáticas)
No hay que escribir rutas. La página busca la foto por la **referencia** del producto:

| Referencia | Nombre de la foto |
|---|---|
| `VES-001` | `assets/images/products/ves-001-1.jpg` (principal) |
| | `ves-001-2.jpg`, `ves-001-3.jpg`, `ves-001-4.jpg` (opcionales) |

- Nombre **en minúsculas**, igual a la referencia, más `-1`, `-2`…
- Sirve `.jpg`, `.jpeg`, `.png` o `.webp`.
- En cada carpeta de fotos hay un archivo **`NOMBRES-DE-FOTOS.txt`** con el nombre exacto de cada foto.
- Categorías: `assets/images/categories/vestidos.jpg`, `blusas.jpg`… (el id de la categoría).
- Banner: `assets/images/banners/banner-1.jpg`, `banner-2.jpg`, `banner-3.jpg`.
- Si falta una foto, se muestra una imagen de ejemplo que dice "FOTO DE EJEMPLO".
- Recomendado: fotos verticales (4:5, ej. 1000×1250 px) de menos de 300 KB. Puedes reducirlas en squoosh.app.

## 4. Publicar en Netlify
1. Entra a https://app.netlify.com/drop (o *Add new site → Deploy manually*).
2. Arrastra la carpeta completa del proyecto.
3. Para actualizar: en tu sitio → pestaña **Deploys** → arrastra de nuevo la carpeta.

> Netlify distingue mayúsculas y minúsculas: `Ves-001-1.JPG` no es lo mismo que `ves-001-1.jpg`.

## 5. Probar
Abre `index.html` con doble clic, o en VS Code clic derecho sobre `index.html` → **Open with Live Server**.
- Catálogo: elige una categoría, busca "VES-001", filtra por precio o talla, "Ver más".
- Producto: elige talla y color → agregar a mi lista. Toca el corazón para favoritos.
- Lista: recarga la página; los productos se conservan.
- WhatsApp: "Consultar pedido por WhatsApp" (lista completa) o "Preguntar por este producto".

Si la página sale en blanco después de editar `products.js`, casi siempre falta una coma o una comilla en la última línea que tocaste. Presiona F12 → pestaña Console para ver la línea del error.
