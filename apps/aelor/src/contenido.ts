import type { ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Aelor.
 *
 * BORRADOR preparado con la información de Fernando y fuentes externas (2026-12-11).
 * Precios, plazos, mensualidades y cantidades dentro de "incluye" son SUPUESTOS por confirmar:
 * por eso todas las ofertas siguen en estado "borrador" (se ven en desarrollo y vista previa,
 * nunca en producción). Para publicar una: confírmala y cambia `estado` a "publicado".
 *
 * Fuentes de precios (orientativas, de proveedores con interés comercial):
 * - Neolo, Precio de una página web (2026): https://www.neolo.com/blog/precio-de-una-pagina-web.php (Desarrollo a medida desde 3 000 USD)
 * - goLance, cuánto cuesta crear una app en 2026: https://golance.com/es/blogs/how-much-to-build-a-mobile-app-2026 (MVP de 15 000 a 50 000 USD a nivel global)
 * - Develop Argentina, cuánto cuesta hacer una app en 2026: https://developargentina.com/blog/cuanto-cuesta-hacer-app-argentina-2026 (Una sola base de código (React Native o Flutter) reduce el costo entre 30 y 40 %)
 * - Lemon.io, informe de tarifas 2026: https://lemon.io/salary-report/ (Tarifa media de desarrollo en LatAm: 41 USD/h)
 */
export const contenido = {
  marca: "aelor",
  lema: "Apps a medida, pensadas pieza por pieza para tu negocio.",

  hero: {
    titulo: "La app que tu negocio necesita, diseñada pieza por pieza contigo.",
    subtitulo:
      "Diseño y construyo apps para el celular y la web: herramientas internas para tu equipo o productos para tus clientes. Empezamos con lo esencial, lo ponemos en manos reales y crecemos desde ahí.",
  },

  secciones: {
    productos: {
      titulo: "Apps para cada etapa de tu proyecto",
      descripcion:
        "Una herramienta interna para tu equipo, un primer producto para probar en el mercado o una app completa.",
    },
    servicios: {
      titulo: "Servicios antes, durante y después de tu app",
      descripcion:
        "Diagnóstico de apps existentes, prototipos navegables e integraciones con tus sistemas.",
    },
    proceso: { titulo: "Cómo construimos tu app" },
    preguntas: { titulo: "Preguntas frecuentes sobre tu app" },
    cierre: {
      titulo: "Cuéntame tu idea y te digo cuál sería la primera versión que conviene construir",
    },
  },

  productos: [
    {
      tipo: "producto",
      slug: "herramienta-interna",
      nombre: "Herramienta interna",
      resumen:
        "Una app web para tu equipo que reemplaza hojas de cálculo y mensajes sueltos: pedidos, inventario, reservas o tareas.",
      descripcion:
        "Muchos negocios funcionan con hojas de cálculo compartidas, chats y papeles. Una herramienta interna pone ese proceso en una app que funciona en el navegador y en el celular, con usuarios y permisos por rol. Diseñamos juntos el flujo, lo construyo con lo esencial y lo mejoramos con el uso de tu equipo.",
      incluye: [
        "App web que también funciona en el celular",
        "Usuarios con permisos por rol",
        "Hasta 5 pantallas principales para tu proceso",
        "Exportación de datos a hojas de cálculo",
        "Un mes de ajustes después de la entrega",
      ],
      paraQuien:
        "Para negocios que tienen un proceso interno importante funcionando a mano y quieren ordenarlo.",
      plazo: "Entre 4 y 6 semanas. + 99 USD/mes de mantenimiento y servidores",
      // Precio: Neolo pone el desarrollo a medida desde 3 000 USD; equivale a unas 85 horas a la tarifa media de LatAm (41 USD/h, Lemon.io).
      precio: { tipo: "desde", monto: 3500, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "primera-version",
      nombre: "Primera versión de tu app",
      resumen:
        "Un producto mínimo para iOS y Android, con lo esencial para probar tu idea con usuarios reales.",
      descripcion:
        "Antes de invertir en una app grande conviene saber si la gente la usa. Definimos juntos la función principal y lo mínimo que la rodea: registro, perfil, la función estrella y notificaciones. La construyo para iOS y Android con una sola base de código, la publicamos en las tiendas y medimos cómo la usan para decidir qué sigue.",
      incluye: [
        "Diseño de la experiencia y de la interfaz",
        "App para iOS y Android con una sola base de código",
        "Panel de administración básico",
        "Publicación en App Store y Google Play",
        "Medición de uso para decidir la siguiente versión",
      ],
      paraQuien:
        "Para emprendedores y empresas con una idea de app que quieren probarla en el mercado sin gastar de más.",
      plazo: "Entre 10 y 14 semanas. + 149 USD/mes de mantenimiento y servidores",
      // Precio: Un MVP cuesta de 15 000 a 50 000 USD a nivel global (goLance 2026); con tarifas de LatAm y una base de código compartida baja casi a la mitad.
      precio: { tipo: "desde", monto: 9000, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "app-completa",
      nombre: "App completa",
      resumen:
        "Una app con todas sus funciones, integraciones y panel de administración, construida por etapas.",
      descripcion:
        "Para productos con varias funciones, tipos de usuario, integraciones con otros sistemas o volumen alto de uso. Partimos de un diagnóstico, dividimos el producto en etapas con entregas cada pocas semanas y cuidamos la seguridad, las pruebas y el rendimiento desde el principio.",
      incluye: [
        "Diagnóstico y plan del producto por etapas",
        "App para iOS, Android y web según lo necesites",
        "Integraciones, panel de administración y pruebas automáticas",
        "Entregas por etapas con revisión en cada una",
      ],
      paraQuien:
        "Para empresas con un producto definido o una primera versión validada que quieren crecer.",
      plazo: "Por etapas, según el alcance acordado",
      // Precio: El alcance varía mucho según funciones e integraciones; se cotiza tras el diagnóstico.
      precio: { tipo: "cotizar" },
      orden: 3,
      estado: "borrador",
    },
  ],

  servicios: [
    {
      tipo: "servicio",
      slug: "diagnostico-de-app",
      nombre: "Diagnóstico de una app existente",
      resumen:
        "Reviso tu app actual y te digo en qué estado está, qué riesgos tiene y qué conviene hacer.",
      descripcion:
        "Para apps que dejaron de avanzar, que fallan o que cambiaron de proveedor. Reviso el código, los servidores, la seguridad básica y las dependencias, y te entrego un informe claro con los riesgos ordenados por prioridad y una recomendación: mejorar lo que hay o rehacer una parte.",
      incluye: [
        "Revisión de código, servidores, seguridad básica y dependencias",
        "Informe con riesgos priorizados y recomendación",
      ],
      paraQuien:
        "Para dueños de una app hecha por terceros que necesitan saber qué tienen antes de seguir invirtiendo.",
      plazo: "Entre 1 y 2 semanas",
      // Precio: Unas 11 horas de revisión e informe a la tarifa media de LatAm (Lemon.io 2026).
      precio: { tipo: "desde", monto: 450, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "prototipo-navegable",
      nombre: "Prototipo navegable",
      resumen:
        "Diseño tu app en un prototipo que se puede tocar y probar en el celular antes de escribir código.",
      descripcion:
        "Un prototipo te permite mostrar tu idea a socios, inversionistas o usuarios y descubrir problemas cuando cambiarlos todavía es barato. Diseñamos juntos las pantallas principales y las conecto para que se naveguen como una app real.",
      incluye: [
        "Diseño de hasta 10 pantallas principales",
        "Prototipo navegable en el celular",
        "Dos rondas de ajustes",
      ],
      paraQuien:
        "Para quien tiene una idea de app y quiere verla, probarla y presentarla antes de construirla.",
      plazo: "Entre 2 y 3 semanas",
      // Precio: Unas 22 horas de diseño a la tarifa media de LatAm (Lemon.io 2026).
      precio: { tipo: "desde", monto: 900, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "integraciones",
      nombre: "Integraciones y API",
      resumen:
        "Conecto tu app con otros sistemas: pagos, facturación, mapas, mensajería o el software de tu empresa.",
      descripcion:
        "Reviso qué permite cada sistema, su costo y sus límites, te lo explico antes de empezar y construyo la conexión con pruebas y monitoreo.",
      incluye: ["Revisión técnica del sistema a conectar", "Conexión, pruebas y monitoreo"],
      paraQuien: "Para apps que necesitan hablar con otros sistemas.",
      plazo: "Según el sistema a conectar",
      // Precio: Cada sistema tiene su propia forma de conexión y sus costos; se cotiza tras revisarlo.
      precio: { tipo: "cotizar" },
      orden: 3,
      estado: "borrador",
    },
  ],

  proceso: [
    {
      titulo: "Conversamos",
      descripcion:
        "Me cuentas tu idea o tu proceso, quién usará la app y qué problema debe resolver.",
    },
    {
      titulo: "Propuesta y pago seguro",
      descripcion:
        "Te envío una propuesta con la primera versión, el plazo y el precio. Si la apruebas, te envío un enlace de pago seguro.",
    },
    {
      titulo: "Diseño y prototipo",
      descripcion:
        "Diseñamos las pantallas y las pruebas en un prototipo antes de escribir código.",
    },
    {
      titulo: "Construcción por etapas",
      descripcion: "Construyo la app en entregas cortas para que la pruebes y opines en cada una.",
    },
    {
      titulo: "Publicación",
      descripcion: "La publicamos en las tiendas o en la web y medimos cómo la usan.",
    },
    {
      titulo: "Evolución",
      descripcion: "Con lo que aprendemos del uso real decidimos juntos qué construir después.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato y cómo pago?",
      respuesta:
        "Me escribes por el formulario, por WhatsApp o por correo, conversamos y te envío una propuesta con alcance, plazo y precio. Si la apruebas, te envío un enlace de pago seguro y empezamos. En esta web no se paga nada: todo se acuerda primero por escrito. En proyectos largos el pago puede dividirse por etapas, según lo acordado en la propuesta.",
    },
    {
      pregunta: "¿El código será mío?",
      respuesta:
        "Sí. Cuando terminas de pagar el proyecto, el código, el diseño y las cuentas de las tiendas quedan a tu nombre.",
    },
    {
      pregunta: "¿Qué costos hay aparte del desarrollo?",
      respuesta:
        "Las cuentas de desarrollador de Apple y Google, los servidores y los servicios externos que use la app. Te detallo cada uno en la propuesta antes de empezar.",
    },
    {
      pregunta: "¿Por qué empezar con una primera versión pequeña?",
      respuesta:
        "Porque así gastas menos antes de saber qué valoran de verdad tus usuarios. Con su uso real decidimos qué construir después, en vez de adivinar.",
    },
    {
      pregunta: "¿Firmas un acuerdo de confidencialidad?",
      respuesta: "Sí, si lo necesitas, antes de que me cuentes los detalles de tu idea.",
    },
    {
      pregunta: "¿Qué pasa después de publicar la app?",
      respuesta:
        "Con el mantenimiento mensual me encargo de las actualizaciones de los sistemas operativos, los respaldos y las correcciones. Las funciones nuevas se cotizan aparte.",
    },
  ],

  seo: {
    titulo: "Aelor | Desarrollo de apps a medida para iOS, Android y web",
    descripcion:
      "Apps a medida para tu negocio: herramientas internas, primeras versiones para probar tu idea y apps completas por etapas. Diseño, desarrollo y publicación.",
  },
} satisfies ContenidoMarcaEntrada;
