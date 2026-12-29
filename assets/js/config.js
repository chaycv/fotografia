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
  tagline: "Una selección de retratos, moda, XV años y bodas.",

  /* Texto corto de la página de inicio */
  intro:
    "Me enfoco en entregar imágenes claras, bien iluminadas y con composición cuidada, cumpliendo los tiempos y objetivos acordados en cada proyecto.",

  /* ---------- Contacto ---------- */
  email: "",                               // ej. "hola@tudominio.com" (vacío = se oculta)
  phone: "449 137 93 29",                  // como se muestra en el sitio
  instagram: "isaiascarrerav",                  // usuario, sin @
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

  /* ---------- Reseñas (inicio) ---------- */
  // Texto copiado de las reseñas de Google Maps. Para cambiar cuáles se muestran,
  // edita la lista "items". "rating" y "count" se actualizan a mano.
  reviews: {
    rating: "5.0",
    count: 37,
    url: "https://www.google.com/maps/place/Isaias+Fotograf%C3%ADa/@21.8770128,-102.2913893,17z/data=!4m8!3m7!1s0x8429ef8d13ff8b19:0x970cd87576855abe!8m2!3d21.8770128!4d-102.2913893!9m1!1b1!16s%2Fg%2F11mz8h4pvc",
    items: [
      {
        name: "Jazmín H.",
        text: "Es uno de los mejores fotógrafos de Aguascalientes. El ambiente es increíble, te hace sentir en confianza y te dirige mucho a la hora de posar. Y sus resultados son increíbles."
      },
      {
        name: "Esmeralda C.",
        text: "Desde el inicio me hizo súper en confianza y me guió en todo momento; eso se nota en las fotos. Si quieren fotos que de verdad valgan la pena, él es la mejor opción."
      },
      {
        name: "Cinthia R.",
        text: "Su trabajo es increíble y te transmite confianza desde el primer momento. Gracias por plasmar mi boda y revelación en tan bellas fotografías."
      },
      {
        name: "Lisette B.",
        text: "El mejor. Mi primera sesión sintiéndome cómoda, muy bueno dando indicaciones de las poses. Excelente servicio."
      },
      {
        name: "María Guadalupe L.",
        text: "Es un fotógrafo mega talentoso y creativo, se adapta a la idea y temática que tengas en mente y, sobre todo, te hace sentir muy cómoda durante el proceso."
      },
      {
        name: "Anlly S.",
        text: "Excelente dirección de poses, y las fotos ni se digan. Hace un trabajo espectacular. Quedé mega satisfecha; voy a volver sin duda."
      }
    ]
  },

  /* ---------- Página de inicio ---------- */

  // Primera pantalla del inicio: tres fotos grandes, cada una enlaza a su galería.
  // "label" es el texto bajo la foto. La descripción (alt) se toma de la galería.
  hero: [
    { src: "assets/images/events/event-35.jpg", label: "Bodas y eventos", page: "pages/events.html" },
    { src: "assets/images/portraits/portrait-25.jpg", label: "Retratos", page: "pages/portraits.html" },
    { src: "assets/images/editorial/editorial-55.jpg", label: "Editorial y moda", page: "pages/editorial.html" }
  ],

  // Pequeña selección de fotos favoritas en el inicio.
  selected: [
    { src: "assets/images/editorial/editorial-21.jpg", alt: "Mujer recostada en un sillón mirando a cámara" },
    { src: "assets/images/events/event-46.jpg", alt: "Novio abrazando a la novia que sostiene un ramo de rosas blancas junto a un barandal" },
    { src: "assets/images/portraits/portrait-04.jpg", alt: "Mujer con chamarra de piel y bolso rojo" },
    { src: "assets/images/editorial/editorial-55.jpg", alt: "Modelo con vestido rojo recostada en el piso del estudio" },
    { src: "assets/images/events/event-03.jpg", alt: "Quinceañera con vestido azul rey sentada en un jardín" },
    { src: "assets/images/editorial/editorial-80.jpg", alt: "Mujer sentada dentro de un marco dorado decorado con flores" },
    { src: "assets/images/editorial/editorial-98.jpg", alt: "Modelo recostada con brazalete plateado y manos en el rostro, en blanco y negro" },
    { src: "assets/images/events/event-33.jpg", alt: "Novio besando la mejilla de la novia frente a un muro de enredadera, en blanco y negro" },
    { src: "assets/images/portraits/portrait-25.jpg", alt: "Hombre con camisa negra y pantalón blanco sobre fondo rojo" }
  ],

  /* ---------- Categorías del portafolio ----------
     Cada categoría tiene su propia página en /pages/ (ej. pages/portraits.html).
     "id" debe coincidir con el atributo data-category de esa página.
     "cover" es la imagen de portada en el inicio y en el portafolio.
     Una categoría con "images: []" se oculta del sitio hasta que agregues fotos. */
  // En cada categoría:
  //   cta: frase de la invitación a escribir que aparece al final de su galería.
  //   whatsappMessage: mensaje con el que se abre WhatsApp desde esa galería
  //   (si falta, se usa el whatsappMessage general de arriba).
  categories: [
    {
      id: "portraits",
      title: "Retratos",
      page: "pages/portraits.html",
      description: "Retratos personales y profesionales, en estudio o en locación, con luz y composición cuidadas.",
      cta: "¿Quieres una sesión de retrato?",
      whatsappMessage: "Hola Isaias, vi tu galería de retratos y me gustaría cotizar una sesión.",
      cover: { src: "assets/images/portraits/portrait-01.jpg", alt: "Mujer con sombrero vaquero negro y labios rojos" },
      images: [
        { src: "assets/images/portraits/portrait-01.jpg", alt: "Mujer con sombrero vaquero negro y labios rojos" },
        { src: "assets/images/portraits/portrait-02.jpg", alt: "Mujer de cabello rizado con flores y pedrería sobre fondo rosa" },
        { src: "assets/images/portraits/portrait-03.jpg", alt: "Primer plano de un rostro con maquillaje de pedrería" },
        { src: "assets/images/portraits/portrait-04.jpg", alt: "Mujer con chamarra de piel y bolso rojo" },
        { src: "assets/images/portraits/portrait-05.jpg", alt: "Mujer con camisa blanca y corbata cubriéndose el rostro con una revista" },
        { src: "assets/images/portraits/portrait-06.jpg", alt: "Mirada de una mujer asomándose sobre una revista, en blanco y negro" },
        { src: "assets/images/portraits/portrait-07.jpg", alt: "Mujer sentada en el piso sosteniendo una corbata, en blanco y negro" },
        { src: "assets/images/portraits/portrait-08.jpg", alt: "Hombre cubriéndose medio rostro con la mano, en blanco y negro" },
        { src: "assets/images/portraits/portrait-09.jpg", alt: "Primer plano de un hombre con la mano sobre el rostro" },
        { src: "assets/images/portraits/portrait-10.jpg", alt: "Primer plano de mujer con maquillaje rosa y mano en el rostro" },
        { src: "assets/images/portraits/portrait-11.jpg", alt: "Mujer con maquillaje rosa y manos en el cabello" },
        { src: "assets/images/portraits/portrait-12.jpg", alt: "Mujer recostada con maquillaje azul sobre una superficie reflejante" },
        { src: "assets/images/portraits/portrait-13.jpg", alt: "Mujer de cabello corto con maquillaje azul mirando sobre el hombro" },
        { src: "assets/images/portraits/portrait-14.jpg", alt: "Mujer con maquillaje azul y blusa de satín" },
        { src: "assets/images/portraits/portrait-15.jpg", alt: "Mujer de cabello largo con mano sobre el hombro" },
        { src: "assets/images/portraits/portrait-16.jpg", alt: "Mujer de cabello corto con abrigo de pelo blanco sobre fondo vino" },
        { src: "assets/images/portraits/portrait-17.jpg", alt: "Retrato con efecto de movimiento y abrigo de pelo blanco" },
        { src: "assets/images/portraits/portrait-18.jpg", alt: "Detalle de labios y manos, en blanco y negro" },
        { src: "assets/images/portraits/portrait-19.jpg", alt: "Mujer con lentes, gorro negro y chamarra verde olivo bajo luz violeta" },
        { src: "assets/images/portraits/portrait-20.jpg", alt: "Primer plano de mujer con lentes y gorro negro sobre fondo de luces violeta" },
        { src: "assets/images/portraits/portrait-21.jpg", alt: "Mujer con vestido verde sosteniendo globos dorados con el número 20" },
        { src: "assets/images/portraits/portrait-22.jpg", alt: "Hombre con saco oscuro recargado en un muro, en blanco y negro" },
        { src: "assets/images/portraits/portrait-23.jpg", alt: "Mujer de cabello largo en movimiento con saco negro de lentejuelas, en blanco y negro" },
        { src: "assets/images/portraits/portrait-24.jpg", alt: "Mujer pelirroja con saco negro y falda blanca de olanes" },
        { src: "assets/images/portraits/portrait-25.jpg", alt: "Hombre con camisa negra y pantalón blanco sobre fondo rojo" }
      ]
    },
    {
      id: "editorial",
      title: "Editorial y moda",
      page: "pages/editorial.html",
      description: "Historias de moda, catálogos y campañas para marcas, con una estética cuidada y consistente.",
      cta: "¿Tienes una campaña, un catálogo o un proyecto de moda?",
      whatsappMessage: "Hola Isaias, vi tu galería de editorial y moda y me gustaría cotizar un proyecto.",
      cover: { src: "assets/images/editorial/editorial-24.jpg", alt: "Primer plano de una mujer recostada, en blanco y negro" },
      images: [
        { src: "assets/images/editorial/editorial-01.jpg", alt: "Mujer con vestido negro posando en estudio, en blanco y negro" },
        { src: "assets/images/editorial/editorial-02.jpg", alt: "Mujer con vestido negro y medias sobre fondo gris" },
        { src: "assets/images/editorial/editorial-03.jpg", alt: "Mujer con sombrero vaquero y jeans acampanados" },
        { src: "assets/images/editorial/editorial-04.jpg", alt: "Modelo con jersey de fútbol americano y cabello en movimiento" },
        { src: "assets/images/editorial/editorial-05.jpg", alt: "Modelo con jersey número 16 y audífonos" },
        { src: "assets/images/editorial/editorial-06.jpg", alt: "Modelo con jersey de béisbol mostrando una pelota" },
        { src: "assets/images/editorial/editorial-07.jpg", alt: "Detalle de guante de béisbol, medias blancas y tacones" },
        { src: "assets/images/editorial/editorial-08.jpg", alt: "Mujer con lentes de corazón sobre fondo lila" },
        { src: "assets/images/editorial/editorial-09.jpg", alt: "Modelo recargada en una motocicleta bajo luz azul y violeta" },
        { src: "assets/images/editorial/editorial-10.jpg", alt: "Modelo recostada junto a una motocicleta con luz rosa" },
        { src: "assets/images/editorial/editorial-11.jpg", alt: "Modelo con chamarra negra sobre fondo rojo" },
        { src: "assets/images/editorial/editorial-12.jpg", alt: "Mujer colocándose un casco de motocicleta" },
        { src: "assets/images/editorial/editorial-13.jpg", alt: "Mujer en cuclillas con camisa blanca, en blanco y negro" },
        { src: "assets/images/editorial/editorial-14.jpg", alt: "Mujer con camisa blanca y corbata sentada en el piso" },
        { src: "assets/images/editorial/editorial-15.jpg", alt: "Mujer recostada en un sillón junto a una ventana, vista desde arriba" },
        { src: "assets/images/editorial/editorial-16.jpg", alt: "Mujer recostada en un sillón, en blanco y negro" },
        { src: "assets/images/editorial/editorial-17.jpg", alt: "Mujer pensativa recargada en una barra de cocina" },
        { src: "assets/images/editorial/editorial-18.jpg", alt: "Mujer de pie junto a un balcón con vista a la ciudad" },
        { src: "assets/images/editorial/editorial-19.jpg", alt: "Mujer recargada en una pared junto a la escalera" },
        { src: "assets/images/editorial/editorial-20.jpg", alt: "Mujer bajando una escalera descalza, en blanco y negro" },
        { src: "assets/images/editorial/editorial-21.jpg", alt: "Mujer recostada en un sillón mirando a cámara" },
        { src: "assets/images/editorial/editorial-22.jpg", alt: "Mujer con las manos en el cabello, en blanco y negro" },
        { src: "assets/images/editorial/editorial-23.jpg", alt: "Mujer recostada sobre sábanas blancas mirando a cámara" },
        { src: "assets/images/editorial/editorial-24.jpg", alt: "Primer plano de una mujer recostada, en blanco y negro" },
        { src: "assets/images/editorial/editorial-25.jpg", alt: "Modelo con chaqueta de vinil vino y falda larga negra, cabello en movimiento" },
        { src: "assets/images/editorial/editorial-26.jpg", alt: "Modelo con chaqueta de vinil vino y falda amplia negra" },
        { src: "assets/images/editorial/editorial-27.jpg", alt: "Detalle de chaqueta de vinil vino con estoperoles" },
        { src: "assets/images/editorial/editorial-28.jpg", alt: "Modelo con chaqueta voluminosa color vino y maquillaje azul" },
        { src: "assets/images/editorial/editorial-29.jpg", alt: "Modelo con chaqueta voluminosa vino y medias negras" },
        { src: "assets/images/editorial/editorial-30.jpg", alt: "Modelo con body negro y medias en pose amplia" },
        { src: "assets/images/editorial/editorial-31.jpg", alt: "Modelo en movimiento con exposición larga, en blanco y negro" },
        { src: "assets/images/editorial/editorial-32.jpg", alt: "Modelo con body negro sentada en el piso del estudio" },
        { src: "assets/images/editorial/editorial-33.jpg", alt: "Modelo sentada bajo luz azul intensa" },
        { src: "assets/images/editorial/editorial-34.jpg", alt: "Modelo inclinada con chaqueta vino y tiras colgantes" },
        { src: "assets/images/editorial/editorial-35.jpg", alt: "Mujer con maquillaje azul cubriéndose con el cuello de una chaqueta de vinil" },
        { src: "assets/images/editorial/editorial-36.jpg", alt: "Primer plano de mujer con piercing y maquillaje violeta junto a una tira de vinil" },
        { src: "assets/images/editorial/editorial-37.jpg", alt: "Modelo con vestido de satín azul y brazos sobre la cabeza" },
        { src: "assets/images/editorial/editorial-38.jpg", alt: "Modelo con vestido negro recostada sobre una superficie reflejante" },
        { src: "assets/images/editorial/editorial-39.jpg", alt: "Modelo de espaldas en cuclillas con vestido negro escotado" },
        { src: "assets/images/editorial/editorial-40.jpg", alt: "Modelo recostada con maquillaje azul sobre una superficie reflejante" },
        { src: "assets/images/editorial/editorial-41.jpg", alt: "Modelo recostada sobre un piso espejo con cielo nublado de fondo" },
        { src: "assets/images/editorial/editorial-42.jpg", alt: "Modelo de perfil con vestido negro de espalda descubierta" },
        { src: "assets/images/editorial/editorial-43.jpg", alt: "Modelo con vestido plateado drapeado y abertura en la pierna" },
        { src: "assets/images/editorial/editorial-44.jpg", alt: "Modelo de cuerpo completo con vestido plateado sobre piso reflejante" },
        { src: "assets/images/editorial/editorial-45.jpg", alt: "Modelo con vestido plateado en movimiento" },
        { src: "assets/images/editorial/editorial-46.jpg", alt: "Modelo con vestido strapless verde lima" },
        { src: "assets/images/editorial/editorial-47.jpg", alt: "Modelo con vestido verde lima y manos en la cintura" },
        { src: "assets/images/editorial/editorial-48.jpg", alt: "Modelo con vestido verde lima y brazaletes dorados" },
        { src: "assets/images/editorial/editorial-49.jpg", alt: "Modelo con vestido verde lima en pose de danza" },
        { src: "assets/images/editorial/editorial-50.jpg", alt: "Modelo con vestido rojo de tul y brazos abiertos" },
        { src: "assets/images/editorial/editorial-51.jpg", alt: "Modelo con vestido rojo en movimiento, retrato con barrido" },
        { src: "assets/images/editorial/editorial-52.jpg", alt: "Modelo con vestido rojo en exposición larga" },
        { src: "assets/images/editorial/editorial-53.jpg", alt: "Modelo con vestido rojo de tul mirando de lado" },
        { src: "assets/images/editorial/editorial-54.jpg", alt: "Modelo con vestido rojo girando, efecto de movimiento" },
        { src: "assets/images/editorial/editorial-55.jpg", alt: "Modelo con vestido rojo recostada en el piso del estudio" },
        { src: "assets/images/editorial/editorial-56.jpg", alt: "Modelo con vestido rojo de tul apoyada en el piso" },
        { src: "assets/images/editorial/editorial-57.jpg", alt: "Modelo con vestido azul índigo en penumbra" },
        { src: "assets/images/editorial/editorial-58.jpg", alt: "Modelo con vestido azul índigo sosteniendo la tela" },
        { src: "assets/images/editorial/editorial-59.jpg", alt: "Modelo con vestido azul índigo con luz lateral dramática" },
        { src: "assets/images/editorial/editorial-60.jpg", alt: "Modelo con vestido azul con olán sobre fondo claro" },
        { src: "assets/images/editorial/editorial-61.jpg", alt: "Modelo con vestido azul y brazos sobre la cabeza" },
        { src: "assets/images/editorial/editorial-62.jpg", alt: "Retrato de mujer con cabello rizado y maquillaje plateado" },
        { src: "assets/images/editorial/editorial-63.jpg", alt: "Primer plano de mujer de cabello rizado con manos en la cabeza" },
        { src: "assets/images/editorial/editorial-64.jpg", alt: "Mujer con saco de piel y corbata recargada en un muro de concreto, en blanco y negro" },
        { src: "assets/images/editorial/editorial-65.jpg", alt: "Mujer abriendo un saco largo frente a un muro de concreto, en blanco y negro" },
        { src: "assets/images/editorial/editorial-66.jpg", alt: "Mujer con lentes oscuros de pie sobre un pedestal entre estructuras metálicas, en blanco y negro" },
        { src: "assets/images/editorial/editorial-67.jpg", alt: "Mujer con lentes oscuros de pie sobre un pedestal entre estructuras metálicas" },
        { src: "assets/images/editorial/editorial-68.jpg", alt: "Mujer con saco de piel y corbata vino sentada en una escalinata" },
        { src: "assets/images/editorial/editorial-69.jpg", alt: "Mujer con lentes oscuros sentada en una escalinata, en blanco y negro" },
        { src: "assets/images/editorial/editorial-70.jpg", alt: "Modelo con chaqueta de vinil vino y falda negra sobre fondo oscuro" },
        { src: "assets/images/editorial/editorial-71.jpg", alt: "Mujer de cabello corto con vestido negro de satín sobre fondo vino" },
        { src: "assets/images/editorial/editorial-72.jpg", alt: "Mujer con saco de piel recostada en una escalinata" },
        { src: "assets/images/editorial/editorial-73.jpg", alt: "Mujer con corbata vino sentada en una escalinata" },
        { src: "assets/images/editorial/editorial-74.jpg", alt: "Mujer con lentes oscuros en una escalinata, en blanco y negro" },
        { src: "assets/images/editorial/editorial-75.jpg", alt: "Mujer de cabello corto con vestido negro y manos en la cintura sobre fondo vino" },
        { src: "assets/images/editorial/editorial-76.jpg", alt: "Mujer con abrigo de pelo blanco recostada, en blanco y negro" },
        { src: "assets/images/editorial/editorial-77.jpg", alt: "Mujer con abrigo de pelo rosa recostada sobre fondo vino" },
        { src: "assets/images/editorial/editorial-78.jpg", alt: "Perfil de mujer de cabello corto con abrigo de pelo, en blanco y negro" },
        { src: "assets/images/editorial/editorial-79.jpg", alt: "Mujer con vestido blanco de satín dentro de un marco dorado con flores" },
        { src: "assets/images/editorial/editorial-80.jpg", alt: "Mujer sentada dentro de un marco dorado decorado con flores" },
        { src: "assets/images/editorial/editorial-81.jpg", alt: "Mujer sentada con vestido blanco y marco dorado con flores" },
        { src: "assets/images/editorial/editorial-82.jpg", alt: "Mujer con vestido blanco sentada junto a jarrones de flores" },
        { src: "assets/images/editorial/editorial-83.jpg", alt: "Mujer apoyada en un marco con flores, en blanco y negro" },
        { src: "assets/images/editorial/editorial-84.jpg", alt: "Mujer con vestido blanco sosteniendo un marco dorado inclinado" },
        { src: "assets/images/editorial/editorial-85.jpg", alt: "Mujer recostada sobre telas blancas rodeada de flores" },
        { src: "assets/images/editorial/editorial-86.jpg", alt: "Mujer sentada entre telas y flores con luz azul lavanda" },
        { src: "assets/images/editorial/editorial-87.jpg", alt: "Mujer con vestido de satín sosteniendo una flor bajo luz azul" },
        { src: "assets/images/editorial/editorial-88.jpg", alt: "Mujer con vestido blanco en exposición múltiple" },
        { src: "assets/images/editorial/editorial-89.jpg", alt: "Modelo con vestido rosa metálico con abertura entre telas rosas" },
        { src: "assets/images/editorial/editorial-90.jpg", alt: "Modelo con vestido rosa metálico posando entre cortinas de tela rosa" },
        { src: "assets/images/editorial/editorial-91.jpg", alt: "Modelo rubia con ojos cerrados envuelta en telas rosas" },
        { src: "assets/images/editorial/editorial-92.jpg", alt: "Modelo con corsé blanco y falda de olanes sobre fondo rosa" },
        { src: "assets/images/editorial/editorial-93.jpg", alt: "Modelo de perfil con corsé blanco y falda de olanes sobre fondo rosa" },
        { src: "assets/images/editorial/editorial-94.jpg", alt: "Mujer con vestido negro largo y mascada al vuelo sobre fondo oscuro" },
        { src: "assets/images/editorial/editorial-95.jpg", alt: "Mujer con chaleco y falda sastre con abertura, en blanco y negro" },
        { src: "assets/images/editorial/editorial-96.jpg", alt: "Modelo rubia con body negro recostada sobre fondo blanco" },
        { src: "assets/images/editorial/editorial-97.jpg", alt: "Modelo con body y medias negras recostada con las piernas en alto" },
        { src: "assets/images/editorial/editorial-98.jpg", alt: "Modelo recostada con brazalete plateado y manos en el rostro, en blanco y negro" },
        { src: "assets/images/editorial/editorial-99.jpg", alt: "Modelo con vestido de encaje y mangas de organza bajo luz azul" },
        { src: "assets/images/editorial/editorial-100.jpg", alt: "Modelo con vestido de encaje y mangas de organza, manos en la cintura, bajo luz azul" },
        { src: "assets/images/editorial/editorial-101.jpg", alt: "Modelo con mangas de organza en penumbra con luz lateral" },
        { src: "assets/images/editorial/editorial-102.jpg", alt: "Modelo con mangas voluminosas de organza y manos en la cabeza sobre fondo gris" },
        { src: "assets/images/editorial/editorial-103.jpg", alt: "Modelo de cuerpo completo con vestido de encaje y mangas de organza sobre fondo gris" }
      ]
    },
    {
      id: "events",
      title: "Eventos",
      page: "pages/events.html",
      description: "Bodas, XV años, bautizos, primeras comuniones, pasarelas, espectáculos y eventos deportivos, cuidando los momentos clave, la luz y cada detalle.",
      cta: "¿Planeas tus XV años, tu boda o un evento?",
      whatsappMessage: "Hola Isaias, vi tu galería de eventos y me gustaría cotizar mi evento (XV años, boda u otro). La fecha es: ",
      cover: { src: "assets/images/events/event-21.jpg", alt: "Manos entrelazadas de una pareja, en blanco y negro" },
      images: [
        { src: "assets/images/events/event-01.jpg", alt: "Quinceañera con vestido azul rey y ramo de flores bajo unos arcos" },
        { src: "assets/images/events/event-03.jpg", alt: "Quinceañera con vestido azul rey sentada en un jardín" },
        { src: "assets/images/events/event-21.jpg", alt: "Manos entrelazadas de una pareja, en blanco y negro" },
        { src: "assets/images/events/event-43.jpg", alt: "Novio tendiendo la mano a la novia que baja por una escalera de madera" },
        { src: "assets/images/events/event-44.jpg", alt: "Novio abrazando a la novia por la espalda en una escalera de madera" },
        { src: "assets/images/events/event-45.jpg", alt: "Novios tomados de la mano caminando por un pasillo con barandal de hierro" },
        { src: "assets/images/events/event-46.jpg", alt: "Novio abrazando a la novia que sostiene un ramo de rosas blancas junto a un barandal" },
        { src: "assets/images/events/event-47.jpg", alt: "Novia con ramo subiendo una escalera de madera mientras el novio la espera arriba" },
        { src: "assets/images/events/event-31.jpg", alt: "Novio abrazando a la novia junto a un barandal de madera y una ventana en arco" },
        { src: "assets/images/events/event-32.jpg", alt: "Novia con velo largo y ramo de flores en un jardín, en blanco y negro" },
        { src: "assets/images/events/event-33.jpg", alt: "Novio besando la mejilla de la novia frente a un muro de enredadera, en blanco y negro" },
        { src: "assets/images/events/event-34.jpg", alt: "Novios abrazados frente a un muro de enredadera con el velo al viento, en blanco y negro" },
        { src: "assets/images/events/event-35.jpg", alt: "Novios besándose y levantando el ramo frente a una puerta en arco, en blanco y negro" },
        { src: "assets/images/events/event-36.jpg", alt: "Novia mirando a cámara abrazada al novio en un pasillo con barandales de hierro, en blanco y negro" },
        { src: "assets/images/events/event-22.jpg", alt: "Niña de primera comunión junto a su mamá en un jardín" },
        { src: "assets/images/events/event-23.jpg", alt: "Niña de primera comunión sonriendo frente a una fuente" },
        { src: "assets/images/events/event-24.jpg", alt: "Detalle de vestido blanco, marco dorado y flores" },
        { src: "assets/images/events/event-25.jpg", alt: "Pareja tomada de la mano caminando en un parque" },
        { src: "assets/images/events/event-26.jpg", alt: "Niña de primera comunión con vestido blanco frente a una puerta de madera" },
        { src: "assets/images/events/event-04.jpg", alt: "Grupo de mujeres con sombreros vaqueros sobre vías de tren" },
        { src: "assets/images/events/event-14.jpg", alt: "Modelos con ropa de arte urbano en una pasarela con luces" },
        { src: "assets/images/events/event-16.jpg", alt: "Modelo con vestido oscuro en pasarela con humo y círculo luminoso" },
        { src: "assets/images/events/event-37.jpg", alt: "Catrina con falda de olanes de colores del arcoíris y corona de flores al aire libre" },
        { src: "assets/images/events/event-38.jpg", alt: "Catrina con tocado de cempasúchil, rosas y mariposas detrás de un abanico rojo con luces" },
        { src: "assets/images/events/event-39.jpg", alt: "Catrín con capa floreada y sombrero negro sobre escalinata de piedra, en blanco y negro" },
        { src: "assets/images/events/event-40.jpg", alt: "Catrín con sombrero vaquero y torso maquillado bajo luces de escenario" },
        { src: "assets/images/events/event-41.jpg", alt: "Catrina con vestido de lunares y flor en el cabello, en blanco y negro" },
        { src: "assets/images/events/event-42.jpg", alt: "Catrina con vestido dorado y tocado de flores entre humo amarillo en un escenario" },
        { src: "assets/images/events/event-06.jpg", alt: "Línea de golpeo en un partido de fútbol americano" },
        { src: "assets/images/events/event-08.jpg", alt: "Jugadores de fútbol americano en la banda junto al marcador de downs" }
      ]
    }
  ],

  /* ---------- Página "Sobre mí" ---------- */
  about: {
    image: { src: "assets/images/about/photographer.jpg", alt: "Isaias Carrera Ventura sentado en un cubo blanco bajo una lámpara de estudio, en blanco y negro" }
  }
};
