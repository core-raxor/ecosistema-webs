import type { ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Raxor.
 *
 * BORRADOR preparado con la información de Fernando y fuentes externas (2026-12-11).
 * Precios, plazos, mensualidades y cantidades dentro de "incluye" son SUPUESTOS por confirmar:
 * por eso todas las ofertas siguen en estado "borrador" (se ven en desarrollo y vista previa,
 * nunca en producción). Para publicar una: confírmala y cambia `estado` a "publicado".
 *
 * Fuentes de precios (orientativas, de proveedores con interés comercial):
 * - Neolo, Precio de una página web (2026): https://www.neolo.com/blog/precio-de-una-pagina-web.php (Freelancer senior o agencia pequeña: 800 a 2 500 USD por web corporativa; agencias: 1 500 a 10 000 USD)
 * - Cangrejo Digital, precios de diseño web en Colombia 2026: https://cangrejodigital.com/?p=10455 (Landing 400 a 800 USD; web corporativa 1 000 a 2 000 USD; e-commerce 2 500 a 6 500 USD)
 * - Lemon.io, informe de tarifas 2026: https://lemon.io/salary-report/ (Tarifa media de desarrollo en LatAm: 41 USD/h)
 */
export const contenido = {
  marca: "raxor",
  lema: "Webs premium, rápidas y hechas para vender.",

  hero: {
    titulo: "Una web a la altura de tu marca, rápida en el celular y clara al vender.",
    subtitulo:
      "Diseño y construyo webs a medida, sin plantillas: cada página guía al visitante hacia el contacto por formulario o WhatsApp, carga rápido en el celular y se puede leer con cualquier tamaño de letra.",
  },

  secciones: {
    productos: {
      titulo: "Webs listas para lanzar tu marca",
      descripcion:
        "Desde una página de aterrizaje hasta una web de ventas con tus ofertas. Todas a medida, rápidas y accesibles.",
    },
    servicios: {
      titulo: "Servicios para la web que ya tienes o la que imaginas",
      descripcion:
        "Velocidad y SEO técnico, rediseños completos y webs a la medida con funciones especiales.",
    },
    proceso: { titulo: "Cómo diseñamos y lanzamos tu web" },
    preguntas: { titulo: "Preguntas frecuentes sobre tu web" },
    cierre: { titulo: "Cuéntame sobre tu marca y te propongo la web que necesita" },
  },

  productos: [
    {
      tipo: "producto",
      slug: "landing-premium",
      nombre: "Landing premium",
      resumen:
        "Una página de aterrizaje diseñada a medida para presentar una oferta y convertir visitas en contactos.",
      descripcion:
        "Una sola página, muy bien pensada, para lanzar un producto, una campaña o un servicio. Escribimos juntos el mensaje, la diseño a medida con la identidad de tu marca y la construyo para que cargue rápido en el celular. Termina siempre en una acción clara: formulario, WhatsApp o agenda. Incluye las bases de SEO y la medición de visitas y contactos.",
      incluye: [
        "Diseño a medida de una página con hasta 8 secciones",
        "Textos ajustados contigo para vender",
        "Formulario y botón de WhatsApp",
        "SEO técnico básico y medición de visitas y contactos",
        "Dos rondas de ajustes de diseño",
      ],
      paraQuien:
        "Para emprendedores y marcas que lanzan una oferta y necesitan una página que convierta desde el primer día.",
      plazo: "Entre 2 y 3 semanas. + 49 USD/mes de mantenimiento opcional",
      // Precio: Cangrejo Digital ubica una landing entre 400 y 800 USD; esta va en la parte alta por diseño a medida y textos incluidos.
      precio: { tipo: "desde", monto: 650, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "web-de-marca",
      nombre: "Web de marca",
      resumen:
        "Una web completa para tu empresa o marca personal, con diseño propio y páginas pensadas para generar contactos.",
      descripcion:
        "La web que representa a tu marca: inicio, servicios, sobre ti o tu empresa, preguntas frecuentes y contacto. Defino contigo una dirección visual propia y la aplico a cada página, con animaciones ligeras que no frenan la carga. La construyo accesible, rápida y lista para buscadores, y te dejo un panel para editar textos e imágenes sin depender de nadie.",
      incluye: [
        "Dirección visual propia y diseño de hasta 6 páginas",
        "Animaciones ligeras que respetan la preferencia de movimiento reducido",
        "Panel para editar textos e imágenes",
        "SEO técnico, velocidad móvil y accesibilidad",
        "Formulario, WhatsApp y medición de contactos",
      ],
      paraQuien:
        "Para empresas y profesionales que quieren una web que se vea premium y les traiga clientes, no solo una tarjeta de presentación.",
      plazo: "Entre 4 y 6 semanas. + 49 USD/mes de mantenimiento opcional",
      // Precio: Freelancers senior y agencias pequeñas cobran de 800 a 2 500 USD (Neolo); esta va en la mitad por dirección visual propia.
      precio: { tipo: "desde", monto: 1600, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "web-de-ventas",
      nombre: "Web de ventas",
      resumen:
        "Una web con tus productos y servicios, cada uno con su página de detalle, que cierra por formulario o WhatsApp.",
      descripcion:
        "Para marcas que venden varias ofertas. Cada producto o servicio tiene su página con lo que incluye, para quién es, plazo y precio de referencia, y termina en un formulario o en WhatsApp con la oferta ya elegida. Tú confirmas y envías el pago por tu medio preferido. Puede sumar un chatbot de Vaxen que atiende y califica a cada visitante. Incluye un panel para agregar o editar ofertas.",
      incluye: [
        "Todo lo de la Web de marca",
        "Catálogo de ofertas con página de detalle para cada una",
        "Formulario y WhatsApp con la oferta elegida ya cargada",
        "Panel para agregar y editar ofertas",
        "Preparada para sumar un chatbot de Vaxen",
      ],
      paraQuien:
        "Para negocios con varios productos o servicios que venden con asesoría y quieren cada consulta ya filtrada.",
      plazo: "Entre 6 y 8 semanas. + 49 USD/mes de mantenimiento opcional",
      // Precio: Cangrejo Digital ubica una tienda en línea entre 2 500 y 6 500 USD; esta no cobra en línea, por eso queda en la parte baja.
      precio: { tipo: "desde", monto: 2900, moneda: "USD" },
      orden: 3,
      estado: "borrador",
    },
  ],

  servicios: [
    {
      tipo: "servicio",
      slug: "velocidad-y-seo",
      nombre: "Velocidad y SEO técnico",
      resumen:
        "Hago que tu web actual cargue más rápido en el celular y que los buscadores la entiendan mejor.",
      descripcion:
        "Mido tu web con las herramientas de Google, encuentro lo que la frena y lo corrijo: imágenes pesadas, código que sobra, fuentes mal cargadas y errores de estructura para buscadores. Te entrego un informe con la medición antes y después de los cambios.",
      incluye: [
        "Medición inicial de velocidad y SEO técnico",
        "Corrección de los problemas encontrados",
        "Informe con la medición antes y después",
      ],
      paraQuien:
        "Para negocios con una web que ya funciona pero carga lento o no aparece en buscadores.",
      plazo: "Entre 1 y 2 semanas",
      // Precio: Unas 8 horas de medición y corrección a la tarifa media de LatAm (41 USD/h, Lemon.io 2026).
      precio: { tipo: "desde", monto: 350, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "rediseno",
      nombre: "Rediseño completo",
      resumen:
        "Renuevo tu web con una dirección visual nueva, sin perder tu contenido ni tu posición en buscadores.",
      descripcion:
        "Cuando tu web ya no representa a tu marca. Revisamos qué funciona y qué no, rediseño cada página con una dirección visual nueva, migro tu contenido y cuido las direcciones antiguas para no perder lo ganado en buscadores.",
      incluye: [
        "Revisión de la web actual y de sus resultados",
        "Nueva dirección visual y rediseño de hasta 6 páginas",
        "Migración de contenido y redirecciones para buscadores",
      ],
      paraQuien: "Para marcas cuya web se quedó atrás de lo que hoy son.",
      plazo: "Entre 4 y 6 semanas",
      // Precio: Parecido a una Web de marca, con algo menos de trabajo porque el contenido y la estructura ya existen.
      precio: { tipo: "desde", monto: 1400, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "web-a-la-medida",
      nombre: "Web a la medida",
      resumen:
        "Una web con funciones especiales: áreas privadas, reservas, varios idiomas o integraciones con tus sistemas.",
      descripcion:
        "Para proyectos que van más allá de una web de marca o de ventas: portales con acceso para clientes, reservas, sitios en varios idiomas, tiendas en línea o conexiones con tus sistemas. Empezamos con un diagnóstico y lo construimos por etapas.",
      incluye: ["Diagnóstico y diseño de la solución", "Construcción por etapas con revisiones"],
      paraQuien: "Para empresas con necesidades que una web estándar no cubre.",
      plazo: "Según el alcance acordado",
      // Precio: Las funciones especiales cambian mucho el trabajo; se cotiza tras el diagnóstico.
      precio: { tipo: "cotizar" },
      orden: 3,
      estado: "borrador",
    },
  ],

  proceso: [
    {
      titulo: "Conversamos",
      descripcion: "Me cuentas sobre tu marca, a quién le vendes y qué debe lograr tu web.",
    },
    {
      titulo: "Propuesta y pago seguro",
      descripcion:
        "Te envío una propuesta con páginas, plazo y precio. Si la apruebas, te envío un enlace de pago seguro.",
    },
    {
      titulo: "Mensaje y dirección visual",
      descripcion:
        "Definimos qué decir y cómo se verá. Te presento la dirección visual antes de diseñar todas las páginas.",
    },
    {
      titulo: "Diseño y construcción",
      descripcion:
        "Diseño cada página, la construyo y la reviso en celulares reales, con distintos tamaños de letra.",
    },
    {
      titulo: "Lanzamiento",
      descripcion: "Publicamos tu web, conectamos la medición y te enseño a editarla.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato y cómo pago?",
      respuesta:
        "Me escribes por el formulario, por WhatsApp o por correo, conversamos y te envío una propuesta con alcance, plazo y precio. Si la apruebas, te envío un enlace de pago seguro y empezamos. En esta web no se paga nada: todo se acuerda primero por escrito.",
    },
    {
      pregunta: "¿La web será mía?",
      respuesta:
        "Sí. Cuando terminas de pagar el proyecto, el diseño, el código y el contenido son tuyos, y el dominio queda a tu nombre.",
    },
    {
      pregunta: "¿Qué incluye el mantenimiento mensual?",
      respuesta:
        "Es opcional. Incluye respaldos, actualizaciones de seguridad, revisión de que todo funcione y pequeños cambios de texto o imagen cada mes. El dominio y el alojamiento se pagan aparte, a tu nombre.",
    },
    {
      pregunta: "¿Puedo cobrar en línea desde la web?",
      respuesta:
        "Las webs de marca y de ventas cierran por formulario o WhatsApp y tú envías el pago por tu medio preferido. Si necesitas cobrar en línea, lo vemos como una Web a la medida.",
    },
    {
      pregunta: "¿Tú escribes los textos?",
      respuesta:
        "Los trabajamos juntos. Tú conoces tu negocio y yo los ordeno para que se lean fácil y lleven al contacto. Las fotos las pones tú o te recomiendo cómo conseguirlas.",
    },
    {
      pregunta: "¿Funcionará bien en celulares?",
      respuesta:
        "Sí. Diseño primero para el celular, pruebo en equipos reales y cuido que el texto se lea bien con cualquier tamaño de letra.",
    },
  ],

  seo: {
    titulo: "Raxor | Diseño de webs premium a medida",
    descripcion:
      "Webs a medida, rápidas en el celular y hechas para vender: landing, web de marca y web de ventas que cierran por formulario o WhatsApp.",
  },
} satisfies ContenidoMarcaEntrada;
