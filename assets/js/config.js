/* ==========================================================================
   CONFIGURACIÓN DEL SITIO
   --------------------------------------------------------------------------
   Este es el único archivo que necesitas editar para personalizar el sitio.
   - Textos: cambia lo que está entre comillas.
   - Imágenes: coloca tus fotos en la carpeta correspondiente dentro de
     /assets/images/ y anótalas abajo. Las rutas siempre empiezan con
     "assets/images/...".
   - El orden de las imágenes en cada lista = orden en el sitio.
   - Si dejas un dato vacío ("") se oculta automáticamente (p. ej. email).
   Guarda, sube el archivo a tu hosting y recarga el navegador. Listo.
   ========================================================================== */

window.SITE = {

  /* ---------- Identidad ---------- */
  name: "Isaias Carrera Ventura",
  role: "Fotografía profesional",
  location: "Aguascalientes, Ags.",
  tagline: "Eventos, retrato, sesiones de estudio y fotografía de producto. Imágenes claras, bien iluminadas y con composición cuidada.",

  /* Texto corto de la página de inicio */
  intro:
    "Soy fotógrafo con experiencia en eventos, retrato, sesiones de estudio y fotografía de producto. Me enfoco en entregar imágenes claras, bien iluminadas y con composición cuidada, cumpliendo tiempos y objetivos definidos.",

  /* ---------- Contacto ---------- */
  email: "",                               // ej. "hola@tudominio.com" (vacío = se oculta)
  phone: "449 137 93 29",                  // como se muestra en el sitio
  instagram: "icv_PHOTO",                  // usuario, sin @
  whatsapp: "524491379329",                // código de país + número, solo dígitos
  whatsappMessage: "Hola Isaias, me gustaría cotizar una sesión fotográfica.",
  address: "16 de Septiembre #440, Barrio El Encino",
  city: "Aguascalientes, Ags.",
  availability: "",                        // ej. "Agenda abierta 2027" (vacío = se oculta)

  /* ---------- Proceso de trabajo ---------- */
  process: [
    {
      title: "Contratación de servicio",
      text: "Definición del tipo de proyecto, fechas, horarios, alcance del servicio y acuerdo de condiciones."
    },
    {
      title: "Cobertura fotográfica",
      text: "Realización de la cobertura o sesión según lo acordado, cuidando encuadres, iluminación y momentos clave."
    },
    {
      title: "Envío de material",
      text: "Galería de todas las fotografías obtenidas durante la sesión o evento."
    },
    {
      title: "Selección y retoque",
      text: "Selección de fotos y edición: ajustes de color, luz, encuadre y retoque para asegurar un resultado final consistente y profesional, de acuerdo a lo acordado."
    },
    {
      title: "Entrega final",
      text: "Envío del material final en formato digital, listo para uso personal o comercial, dentro del plazo establecido."
    }
  ],

  /* ---------- Página de inicio ---------- */
  // Imágenes grandes del inicio (cambian lentamente). Funcionan mejor horizontales.
  hero: [
    { src: "assets/images/hero/hero-01.jpg", alt: "Retrato en blanco y negro de una pareja abrazándose junto al mar" },
    { src: "assets/images/hero/hero-02.jpg", alt: "Dos manos que se buscan con luz cálida de atardecer" },
    { src: "assets/images/hero/hero-03.jpg", alt: "Novia sosteniendo su ramo a contraluz" }
  ],

  // Pequeña selección de fotos favoritas en el inicio.
  selected: [
    { src: "assets/images/portraits/portrait-01.jpg", alt: "Retrato de una mujer frente a un muro rosa" },
    { src: "assets/images/editorial/editorial-03.jpg", alt: "Editorial de moda frente a un muro verde con neón" },
    { src: "assets/images/weddings/wedding-01.jpg", alt: "Novios en una playa de piedras" },
    { src: "assets/images/portraits/portrait-05.jpg", alt: "Retrato de una mujer con chaqueta bordada" },
    { src: "assets/images/editorial/editorial-01.jpg", alt: "Modelo con vestido blanco en unas escaleras" },
    { src: "assets/images/portraits/portrait-10.jpg", alt: "Retrato de una mujer al atardecer" }
  ],

  /* ---------- Categorías del portafolio ----------
     Cada categoría tiene su propia página en /pages/ (ej. pages/portraits.html).
     "id" debe coincidir con el atributo data-category de esa página.
     "cover" es la imagen de portada en el inicio y en el portafolio.     */
  categories: [
    {
      id: "portraits",
      title: "Retratos",
      page: "pages/portraits.html",
      description: "Retratos personales y profesionales, en estudio o en locación, con luz y composición cuidadas.",
      cover: { src: "assets/images/portraits/portrait-01.jpg", alt: "Retrato de una mujer frente a un muro rosa" },
      images: [
        { src: "assets/images/portraits/portrait-01.jpg", alt: "Mujer frente a un muro rosa" },
        { src: "assets/images/portraits/portrait-02.jpg", alt: "Hombre con suéter tejido sobre fondo oscuro" },
        { src: "assets/images/portraits/portrait-03.jpg", alt: "Perfil de una mujer con luz violeta" },
        { src: "assets/images/portraits/portrait-04.jpg", alt: "Mujer joven junto a un lago" },
        { src: "assets/images/portraits/portrait-05.jpg", alt: "Mujer con chaqueta bordada" },
        { src: "assets/images/portraits/portrait-06.jpg", alt: "Hombre sonriente con suéter gris" },
        { src: "assets/images/portraits/portrait-07.jpg", alt: "Mujer iluminada con luz azul" },
        { src: "assets/images/portraits/portrait-08.jpg", alt: "Mujer con blusa negra transparente" },
        { src: "assets/images/portraits/portrait-09.jpg", alt: "Mujer con chamarra de mezclilla" },
        { src: "assets/images/portraits/portrait-10.jpg", alt: "Mujer con camisa a rayas al atardecer" },
        { src: "assets/images/portraits/portrait-11.jpg", alt: "Hombre joven con sombrero negro" }
      ]
    },
    {
      id: "editorial",
      title: "Editorial / Moda",
      page: "pages/editorial.html",
      description: "Historias de moda, catálogos y campañas para marcas, con una estética cuidada y consistente.",
      cover: { src: "assets/images/editorial/editorial-03.jpg", alt: "Editorial de moda frente a un muro verde con neón" },
      images: [
        { src: "assets/images/editorial/editorial-01.jpg", alt: "Modelo con vestido blanco en unas escaleras" },
        { src: "assets/images/editorial/editorial-02.jpg", alt: "Hombre sentado en una ventana circular" },
        { src: "assets/images/editorial/editorial-03.jpg", alt: "Modelo con pantalón a rayas frente a un muro verde" },
        { src: "assets/images/editorial/editorial-04.jpg", alt: "Modelo con conjunto amarillo en una cancha" },
        { src: "assets/images/editorial/editorial-05.jpg", alt: "Mujer con abrigo a cuadros en la calle" },
        { src: "assets/images/editorial/editorial-06.jpg", alt: "Mujer con suéter de cuello alto azul claro" },
        { src: "assets/images/editorial/editorial-07.jpg", alt: "Vestido floral de verano junto al mar" },
        { src: "assets/images/editorial/editorial-08.jpg", alt: "Mujer con sudadera frente a un muro azul" },
        { src: "assets/images/editorial/editorial-09.jpg", alt: "Mujer pelirroja bajo un marco turquesa" },
        { src: "assets/images/editorial/editorial-10.jpg", alt: "Mujer con lentes de sol frente a un muro amarillo" },
        { src: "assets/images/editorial/editorial-11.jpg", alt: "Ropa en tonos neutros en un perchero" }
      ]
    },
    {
      id: "weddings",
      title: "Bodas",
      page: "pages/weddings.html",
      description: "Cobertura de bodas cuidando los momentos clave, la luz y cada detalle del día.",
      cover: { src: "assets/images/weddings/wedding-01.jpg", alt: "Novios en una playa de piedras" },
      images: [
        { src: "assets/images/weddings/wedding-01.jpg", alt: "Novios en una playa de piedras" },
        { src: "assets/images/weddings/wedding-02.jpg", alt: "Beso en blanco y negro junto al mar" },
        { src: "assets/images/weddings/wedding-03.jpg", alt: "Novia con su ramo a contraluz" },
        { src: "assets/images/weddings/wedding-04.jpg", alt: "Pareja tomada de la mano" },
        { src: "assets/images/weddings/wedding-05.jpg", alt: "Invitados celebrando a los recién casados" },
        { src: "assets/images/weddings/wedding-06.jpg", alt: "Dos sillas decoradas con flores sobre el pasto" },
        { src: "assets/images/weddings/wedding-07.jpg", alt: "Manos con anillos de boda sobre un ramo" },
        { src: "assets/images/weddings/wedding-08.jpg", alt: "Ramo de novia con rosas color durazno" },
        { src: "assets/images/weddings/wedding-09.jpg", alt: "Ceremonia al aire libre con globos blancos" },
        { src: "assets/images/weddings/wedding-10.jpg", alt: "Dos anillos de boda dorados" },
        { src: "assets/images/weddings/wedding-11.jpg", alt: "Mesa larga de recepción con flores" }
      ]
    },
    {
      id: "events",
      title: "Eventos",
      page: "pages/events.html",
      description: "Conciertos, celebraciones y eventos corporativos cubiertos con discreción y energía.",
      cover: { src: "assets/images/events/event-02.jpg", alt: "Confeti cayendo sobre el público" },
      images: [
        { src: "assets/images/events/event-01.jpg", alt: "Público frente a un escenario iluminado" },
        { src: "assets/images/events/event-02.jpg", alt: "Confeti cayendo sobre el público" },
        { src: "assets/images/events/event-03.jpg", alt: "Salón de conferencias preparado para un evento" },
        { src: "assets/images/events/event-04.jpg", alt: "Teléfono en alto durante un concierto" },
        { src: "assets/images/events/event-05.jpg", alt: "Mesas de banquete bajo una carpa a rayas" },
        { src: "assets/images/events/event-06.jpg", alt: "Cañón de confeti sobre la pista de baile" },
        { src: "assets/images/events/event-07.jpg", alt: "Público en un auditorio oscuro" },
        { src: "assets/images/events/event-08.jpg", alt: "Público de festival bajo luces de colores" },
        { src: "assets/images/events/event-09.jpg", alt: "Globos metálicos en una fiesta" }
      ]
    }
  ],

  /* ---------- Página "Sobre mí" ---------- */
  about: {
    image: { src: "assets/images/about/photographer.jpg", alt: "Manos sosteniendo una cámara a contraluz" },
    detailImage: { src: "assets/images/about/studio-detail.jpg", alt: "Cámara antigua y fotografías impresas sobre un escritorio" }
  }
};
