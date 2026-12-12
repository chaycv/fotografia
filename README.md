# Portafolio fotográfico — sitio web estático

Portafolio minimalista y editorial. HTML, CSS, Bootstrap 5 y JavaScript sin frameworks:
**sin compilación, sin servidor, sin base de datos.** Subes los archivos y funciona.

## Estructura

```
photographer-portfolio/
├── index.html                 Inicio
├── pages/
│   ├── portfolio.html         Resumen de todas las categorías
│   ├── portraits.html         Galería: Retratos
│   ├── editorial.html         Galería: Editorial / Moda
│   ├── events.html            Galería: Eventos (bodas, XV años, bautizos, pasarelas, deportes)
│   ├── weddings.html          Redirige a events.html (enlaces antiguos)
│   ├── about.html             Sobre mí, servicios y proceso
│   └── contact.html           WhatsApp, teléfono, Instagram, dirección
├── robots.txt / sitemap.xml  SEO (ver "SEO" abajo)
├── scripts/preparar-fotos.js   Miniaturas, medidas y sitemap (ejecutar al cambiar fotos)
├── scripts/generar-sitemap.js  Regenera sitemap.xml
├── assets/
│   ├── css/style.css          Estilos (colores y tipografías al inicio)
│   ├── js/config.js           ★ TU CONTENIDO: nombre, contacto, proceso, fotos
│   ├── js/main.js             Galería, visor, menú (no hace falta editarlo)
│   ├── js/fotos.js            Medidas de las fotos (generado, no editar)
│   └── images/
│       ├── portraits/  editorial/  events/
│       ├── about/             Foto de "Sobre mí" y foto de detalle
│       └── favicon.svg        Icono de la pestaña
└── README.md
```

## Personalizar

Casi todo está en **`assets/js/config.js`**. Ábrelo con cualquier editor de texto (VS Code, Bloc de notas,
TextEdit en modo texto plano).

| Qué | Dónde en `config.js` |
|---|---|
| Nombre, subtítulo, ciudad, frase | `name`, `role`, `location`, `tagline` |
| Presentación del inicio | `intro` |
| Teléfono / WhatsApp | `phone` (como se muestra), `whatsapp` (solo dígitos con código de país: `524491379329`) |
| Mensaje inicial de WhatsApp | `whatsappMessage` |
| Instagram | `instagram` (usuario, sin @) |
| Email | `email` — si está vacío `""`, se oculta en todo el sitio |
| Dirección (con enlace a Google Maps) | `address`, `city` |
| Disponibilidad | `availability` — vacío = oculto |
| Proceso de trabajo (inicio y "Sobre mí") | `process` |
| Fotos del inicio | `selected` |
| Galerías, títulos, descripciones, portadas | `categories` |
| Fotos de "Sobre mí" | `about` |

La biografía y la lista de servicios se editan directamente en `pages/about.html`.

### Cambiar fotos

1. Exporta en **JPG, ~1600 px del lado largo** (2200 px para las del inicio), calidad 70–80 %.
   Idealmente menos de 500 KB cada una, para que el sitio cargue rápido.
2. Colócalas en su carpeta, p. ej. `assets/images/events/`.
3. Agrégalas en `config.js`:
   ```js
   { src: "assets/images/events/boda-lopez-01.jpg", alt: "Descripción breve de la foto" },
   ```
   `alt` describe la foto para Google y lectores de pantalla. Opcional: `caption: "…"` muestra un pie de foto.
4. El orden de la lista es el orden en la página. Puedes mezclar fotos verticales y horizontales.
5. Prepara las fotos para la web (miniaturas, medidas y sitemap):
   ```
   node scripts/preparar-fotos.js
   ```
   Crea versiones chicas en `thumbs/` (600 y 1100 px) que usan las galerías; el visor abre la foto completa.
   También guarda las medidas de cada foto en `assets/js/fotos.js` (no lo edites a mano), para que la página
   reserve su espacio y descargue las fotos poco a poco mientras el visitante baja.

Usa nombres en minúsculas, sin espacios ni acentos (`evento-01.jpg`, no `Evento 01.JPG`).

### Agregar o renombrar una categoría

Por ejemplo, para "Producto" o "Estudio":

1. Copia una galería, p. ej. `pages/events.html` → `pages/producto.html`.
2. En el archivo nuevo, cambia `data-category="events"` del `<body>` por `data-category="producto"`.
3. Crea la carpeta `assets/images/producto/` con tus fotos.
4. Agrega un bloque en `categories` de `config.js` con `id: "producto"` y `page: "pages/producto.html"`.

El portafolio, el menú de categorías, el inicio y "Siguiente capítulo" se actualizan solos.
Para cambiar solo el nombre visible de una categoría, edita su `title` en `config.js`.

### Colores y tipografías

En `assets/css/style.css`, cambia las variables de `:root` (`--bg`, `--ink`, `--muted`…).
Las tipografías son Cormorant Garamond + Inter (Google Fonts).

## SEO

El sitio está preparado para el dominio **https://isaiascv.com**:

- Cada página tiene su título y descripción pensados para búsquedas como
  "fotógrafo en Aguascalientes" o "fotografía de XV años en Aguascalientes". Están en el `<head>` de cada HTML.
- Vista previa al compartir en WhatsApp/Facebook: imágenes de 1200×630 en `assets/images/og/`.
- Datos del negocio para Google (dirección, teléfono, Instagram) en el `<head>` de `index.html`
  (bloque `application/ld+json`). Si cambias teléfono o dirección en `config.js`, cámbialos también ahí.
- `robots.txt` y `sitemap.xml` en la raíz. El sitemap incluye todas las fotos para Google Imágenes.

**Cuando agregues fotos**, `node scripts/preparar-fotos.js` regenera también el sitemap.

**Si cambias de dominio**, busca y reemplaza `https://isaiascv.com` en todos los archivos.

Después de publicar, da de alta el sitio en [Google Search Console](https://search.google.com/search-console)
y envía `https://isaiascv.com/sitemap.xml`. Crear o reclamar tu perfil en
[Google Business Profile](https://business.google.com) es lo que más ayuda a aparecer en búsquedas locales y en Maps.

## Publicar por FTP

1. Conéctate a tu hosting con un cliente FTP (FileZilla, Cyberduck…).
2. Abre la carpeta pública (`public_html`, `www` o `htdocs`).
3. Sube **el contenido** de `photographer-portfolio/` (`index.html`, `pages/`, `assets/`, `robots.txt`, `sitemap.xml`).
4. Abre tu dominio. Listo: sin configuración, base de datos ni línea de comandos.

No hace falta subir los archivos ocultos `.DS_Store`. Todas las rutas son relativas: también funciona en una
subcarpeta y abriendo `index.html` directamente en tu computadora.

## Notas

- Bootstrap 5, Bootstrap Icons y Google Fonts se cargan desde CDNs públicos.
- Las galerías y los datos de contacto se generan con JavaScript desde `config.js`.
- Visor de fotos: clic en una imagen; flechas ← → o deslizar en el celular; Esc o deslizar hacia abajo para cerrar.
- Las fotos de ejemplo son de [Unsplash](https://unsplash.com) (licencia libre). Reemplázalas por tu propio trabajo antes de publicar.
# fotografia
# fotografia
# fotografia
# fotografia
