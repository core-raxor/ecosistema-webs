import type { ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Dextor.
 *
 * BORRADOR preparado con la información de Fernando y fuentes externas (2026-12-11).
 * Precios, plazos, mensualidades y cantidades dentro de "incluye" son SUPUESTOS por confirmar:
 * por eso todas las ofertas siguen en estado "borrador" (se ven en desarrollo y vista previa,
 * nunca en producción). Para publicar una: confírmala y cambia `estado` a "publicado".
 *
 * Fuentes de precios (orientativas, de proveedores con interés comercial):
 * - Fiverr, ejemplo de paquetes de dashboards en Power BI: https://es.fiverr.com/jorge_luna_mx/create-for-you-a-professional-power-bi-dashboard (Paquetes de 200 a 600 USD; paneles complejos de 1 000 a 2 500 USD)
 * - Freelancer.com, proyecto de dashboard de KPIs: https://www.br.freelancer.com/projects/business-intelligence/kpi-focused-dashboard-build (Oferta media de 474 USD por un panel de indicadores)
 * - Lemon.io, informe de tarifas 2026: https://lemon.io/salary-report/ (Tarifa media de desarrollo en LatAm: 41 USD/h)
 */
export const contenido = {
  marca: "dextor",
  lema: "Tus números, claros y al día, en una sola pantalla.",

  hero: {
    titulo: "Mira cómo va tu negocio hoy, no a fin de mes.",
    subtitulo:
      "Dashboards que se actualizan solos con tus datos. Primero los indicadores clave, luego el gráfico principal, la lista y el detalle: entiendes en segundos y bajas a la causa en un clic.",
  },

  secciones: {
    productos: {
      titulo: "Paneles listos para cada área de tu negocio",
      descripcion:
        "Finanzas, Comercial, Clientes, Operaciones, Técnico y Ejecutivo, todos con el mismo esqueleto claro.",
    },
    servicios: {
      titulo: "Servicios para datos y paneles a la medida",
      descripcion:
        "Ordeno tus datos antes de mostrarlos y diseño paneles para casos que no encajan en una plantilla.",
    },
    proceso: { titulo: "De tus datos sueltos a un panel que se lee en segundos" },
    preguntas: { titulo: "Preguntas frecuentes sobre los dashboards" },
    cierre: {
      titulo: "Cuéntame qué números revisas cada semana y te muestro cómo se verían en un panel",
    },
  },

  productos: [
    {
      tipo: "producto",
      slug: "panel-de-area",
      nombre: "Panel de un área",
      resumen:
        "Un dashboard para el área que más necesitas ver: Finanzas, Comercial, Clientes, Operaciones o Técnico.",
      descripcion:
        "Eliges un área y la conectamos a tus datos. Finanzas muestra ingresos, gastos, flujo de caja, márgenes y cobros pendientes. Comercial sigue el embudo de campaña a prospecto y venta, por producto. Clientes mide retención, salud de la relación y entregas. Operaciones sigue procesos, tareas e inventario. Técnico vigila disponibilidad, alertas y respaldos. Todos siguen el mismo orden: indicadores, gráfico principal, lista y detalle, y se ven bien en el celular.",
      incluye: [
        "Un panel de área conectado a tus datos",
        "Hasta 3 fuentes de datos: hojas de cálculo, sistemas o bases de datos",
        "Actualización automática según lo que permita cada fuente",
        "Vista adaptada al celular y acceso para tu equipo",
        "Una ronda de ajustes tras la primera semana de uso",
      ],
      paraQuien:
        "Para negocios que hoy arman informes a mano en hojas de cálculo y quieren ver un área al día sin esfuerzo.",
      plazo: "Entre 2 y 3 semanas. + 39 USD/mes de alojamiento y actualización",
      // Precio: En Fiverr los paneles complejos van de 1 000 a 2 500 USD; este entra más abajo porque parte de un esqueleto ya probado.
      precio: { tipo: "desde", monto: 900, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "panel-ejecutivo",
      nombre: "Panel Ejecutivo",
      resumen:
        "Una pantalla que resume todo tu negocio y te deja bajar al detalle de hasta tres áreas.",
      descripcion:
        "El Panel Ejecutivo responde a una pregunta: ¿cómo va el negocio? Junta los indicadores clave de hasta tres áreas, por ejemplo Finanzas, Comercial y Clientes, en una sola pantalla. Si algo llama tu atención, haces clic y entras al panel del área con su gráfico, su lista y su detalle. Incluye los tres paneles de área.",
      incluye: [
        "Vista ejecutiva con los indicadores clave del negocio",
        "Tres paneles de área conectados a tus datos",
        "Hasta 6 fuentes de datos",
        "Informe semanal automático por correo",
        "Dos rondas de ajustes durante el primer mes",
      ],
      paraQuien:
        "Para dueños y gerentes que quieren una sola pantalla para decidir y el detalle a un clic.",
      plazo: "Entre 4 y 6 semanas. + 69 USD/mes de alojamiento y actualización",
      // Precio: Tres paneles de área más la vista ejecutiva, con descuento por compartir conexiones de datos.
      precio: { tipo: "desde", monto: 2400, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "suite-de-paneles",
      nombre: "Suite de seis paneles",
      resumen:
        "Los seis paneles: Ejecutivo, Finanzas, Comercial, Clientes, Operaciones y Técnico, conectados entre sí.",
      descripcion:
        "La Suite cubre el negocio completo. Los seis paneles comparten datos, de modo que una venta del panel Comercial aparece como cliente en Clientes y como ingreso en Finanzas. El panel Ejecutivo los resume a todos. Incluye alertas cuando un indicador cruza el límite que tú definas.",
      incluye: [
        "Los seis paneles conectados entre sí",
        "Fuentes de datos sin límite fijo, según el alcance acordado",
        "Alertas por correo cuando un indicador cruza un límite",
        "Capacitación para tu equipo y acompañamiento el primer mes",
      ],
      paraQuien:
        "Para empresas con varias áreas que quieren medir todo el negocio con un mismo criterio.",
      plazo: "Entre 8 y 10 semanas. + 99 USD/mes de alojamiento y actualización",
      // Precio: Seis paneles con datos cruzados; equivale a unas 120 horas de trabajo a la tarifa media de LatAm (41 USD/h, Lemon.io 2026).
      precio: { tipo: "desde", monto: 4900, moneda: "USD" },
      orden: 3,
      estado: "borrador",
    },
  ],

  servicios: [
    {
      tipo: "servicio",
      slug: "orden-de-datos",
      nombre: "Conexión y orden de tus datos",
      resumen:
        "Ordeno, limpio y conecto tus datos para que tus paneles muestren cifras confiables.",
      descripcion:
        "Un panel solo es tan bueno como sus datos. Reviso tus hojas de cálculo y sistemas, unifico nombres y formatos, quito duplicados y dejo una fuente ordenada que se actualiza sola. Te entrego un informe con lo que corregí y lo que conviene cambiar en la forma de registrar.",
      incluye: [
        "Revisión de hasta 5 fuentes de datos",
        "Limpieza, unificación y conexión automática",
        "Informe con correcciones y recomendaciones de registro",
      ],
      paraQuien:
        "Para negocios con datos repartidos en varias hojas o sistemas que no coinciden entre sí.",
      plazo: "Entre 1 y 3 semanas",
      // Precio: Unas 15 horas de revisión y limpieza a la tarifa media de LatAm (Lemon.io 2026).
      precio: { tipo: "desde", monto: 600, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "panel-a-la-medida",
      nombre: "Panel a la medida",
      resumen:
        "Un dashboard diseñado para tu caso, como el uso de tu app o un proceso propio de tu industria.",
      descripcion:
        "Algunos casos no encajan en una plantilla: medir cómo usan tu app o tu software, seguir un proceso propio de tu industria o cruzar datos poco comunes. Diseñamos juntos qué preguntas debe responder el panel y lo construimos con el mismo orden claro: indicadores, gráfico principal, lista y detalle.",
      incluye: [
        "Taller para definir las preguntas que debe responder el panel",
        "Diseño y construcción del panel con tus datos",
        "Ajustes durante el primer mes de uso",
      ],
      paraQuien:
        "Para productos digitales y empresas con procesos propios que necesitan medir algo específico.",
      plazo: "Según el alcance acordado",
      // Precio: Depende de las fuentes, el volumen de datos y las preguntas a responder; se cotiza tras el taller.
      precio: { tipo: "cotizar" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
  ],

  proceso: [
    {
      titulo: "Conversamos",
      descripcion: "Me cuentas qué números revisas, cada cuánto y qué decisiones tomas con ellos.",
    },
    {
      titulo: "Propuesta y pago seguro",
      descripcion:
        "Te envío una propuesta con los paneles, las fuentes, el plazo y el precio. Si la apruebas, te envío un enlace de pago seguro.",
    },
    {
      titulo: "Datos",
      descripcion: "Conecto y ordeno tus fuentes para que las cifras sean confiables.",
    },
    {
      titulo: "Diseño y construcción",
      descripcion:
        "Armo el panel con el orden indicadores, gráfico, lista y detalle, y lo revisamos juntos.",
    },
    {
      titulo: "Entrega y ajustes",
      descripcion:
        "Lo publicas para tu equipo y ajustamos lo que haga falta tras la primera semana de uso.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato y cómo pago?",
      respuesta:
        "Me escribes por el formulario, por WhatsApp o por correo, conversamos y te envío una propuesta con alcance, plazo y precio. Si la apruebas, te envío un enlace de pago seguro y empezamos. En esta web no se paga nada: todo se acuerda primero por escrito.",
    },
    {
      pregunta: '¿Qué tan "en tiempo real" son los datos?',
      respuesta:
        "Depende de la fuente. Si tu sistema permite conexión directa, el panel se actualiza en segundos o minutos. Si los datos vienen de una hoja de cálculo o una exportación, se actualizan con la frecuencia que acordemos. Te lo explico con claridad antes de empezar.",
    },
    {
      pregunta: "¿Con qué herramientas trabajas?",
      respuesta:
        "Con las que tengas: hojas de cálculo, sistemas contables, CRM, tiendas en línea o bases de datos, siempre que ofrezcan una forma de conexión o exportación. Si no la ofrecen, buscamos una alternativa.",
    },
    {
      pregunta: "¿Quién puede ver mis paneles?",
      respuesta:
        "Solo las personas a las que tú das acceso. Cada persona entra con su propia cuenta.",
    },
    {
      pregunta: "¿Necesito pagar licencias de otros programas?",
      respuesta:
        "No para ver los paneles. Si alguna de tus fuentes de datos cobra por su conexión, te lo aviso en la propuesta antes de empezar.",
    },
    {
      pregunta: "¿Puedo empezar con un panel y sumar otros después?",
      respuesta:
        "Sí. Todos comparten el mismo esqueleto, así que puedes empezar con un área y sumar las demás o el Panel Ejecutivo cuando quieras.",
    },
  ],

  seo: {
    titulo: "Dextor | Dashboards en tiempo real para tu negocio",
    descripcion:
      "Paneles de Finanzas, Comercial, Clientes, Operaciones, Técnico y Ejecutivo conectados a tus datos. Indicadores, gráfico, lista y detalle.",
  },
} satisfies ContenidoMarcaEntrada;
