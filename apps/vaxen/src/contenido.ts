import type { ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Vaxen.
 *
 * BORRADOR preparado con la información de Fernando y fuentes externas (2026-12-11).
 * Precios, plazos, mensualidades y cantidades dentro de "incluye" son SUPUESTOS por confirmar:
 * por eso todas las ofertas siguen en estado "borrador" (se ven en desarrollo y vista previa,
 * nunca en producción). Para publicar una: confírmala y cambia `estado` a "publicado".
 *
 * Fuentes de precios (orientativas, de proveedores con interés comercial):
 * - Aurora Inbox, cuánto cuesta un chatbot para WhatsApp en 2026: https://www.aurorainbox.com/?p=38229 (Puesta en marcha de 200 a 1 000 USD; costo por mensaje de Meta)
 * - eesel, chatbot de IA para WhatsApp en 2026 y las nuevas reglas de Meta: https://www.eesel.ai/es/blog/whatsapp-ai-chatbot (Restricción de asistentes de IA de uso general desde el 15 de enero de 2026)
 * - Lemon.io, informe de tarifas 2026: https://lemon.io/salary-report/ (Tarifa media de desarrollo en LatAm: 41 USD/h)
 */
export const contenido = {
  marca: "vaxen",
  lema: "Chatbots que atienden, califican y llevan a la venta.",

  hero: {
    titulo: "Cada conversación en tu web o WhatsApp, convertida en una oportunidad de venta.",
    subtitulo:
      "Vaxen responde con la información de tu negocio, entiende qué necesita cada visitante, le explica la oferta adecuada y te entrega el contacto calificado, listo para cerrar.",
  },

  secciones: {
    productos: {
      titulo: "Tres niveles, un mismo cerebro",
      descripcion:
        "Empieza respondiendo dudas y sube a vender o a hacer reservas y pedidos cuando lo necesites.",
    },
    servicios: {
      titulo: "Servicios para llevar tu chatbot más lejos",
      descripcion: "Conexión a WhatsApp Business y chatbots a la medida conectados a tus sistemas.",
    },
    proceso: { titulo: "Cómo ponemos tu chatbot a atender" },
    preguntas: { titulo: "Preguntas frecuentes sobre Vaxen" },
    cierre: {
      titulo: "Cuéntame qué preguntan tus clientes y te muestro cómo respondería tu chatbot",
    },
  },

  productos: [
    {
      tipo: "producto",
      slug: "vaxen-atencion",
      nombre: "Vaxen Atención",
      resumen:
        "Un chatbot que responde dudas y guía a tus clientes con la información de tu negocio.",
      descripcion:
        "Vaxen Atención lee solo la base de conocimiento que preparamos contigo: tus servicios, horarios, políticas y preguntas frecuentes. Responde con el tono de tu marca y, si no sabe algo, lo dice y ofrece hablar con una persona. Es la forma más simple de quitarle a tu equipo las preguntas repetidas sin perder la calidad de la atención.",
      incluye: [
        "Chatbot en tu web con el estilo de tu marca",
        "Base de conocimiento armada con tu información",
        "Paso a una persona cuando el chatbot no sabe la respuesta",
        "Tope de gasto mensual y registro de conversaciones",
      ],
      paraQuien:
        "Para negocios que reciben muchas preguntas repetidas y quieren responderlas al instante, a cualquier hora.",
      plazo: "Entre 1 y 2 semanas. + 39 USD/mes de alojamiento y ajustes",
      // Precio: Aurora Inbox ubica la puesta en marcha de un chatbot con IA entre 200 y 1 000 USD; Atención queda en la parte media con diseño de marca.
      precio: { tipo: "desde", monto: 450, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "vaxen-ventas",
      nombre: "Vaxen Ventas",
      resumen:
        "Un chatbot que entiende qué necesita cada visitante, le recomienda la oferta adecuada y te entrega el contacto calificado.",
      descripcion:
        "Vaxen Ventas hace todo lo de Atención y además vende. Pregunta lo justo para entender qué busca el visitante, le explica la oferta que mejor encaja, resuelve sus objeciones con tu información y lo lleva al formulario, a agendar una llamada o a escribirte. Cada conversación termina en una ficha del prospecto con sus datos, su interés y el siguiente paso, para que tú o tu equipo cierren la venta.",
      incluye: [
        "Todo lo de Vaxen Atención",
        "Guía de compra según lo que necesita cada visitante",
        "Captación y calificación de prospectos con preguntas acordadas contigo",
        "Ficha del prospecto con datos, interés y siguiente paso",
        "Agenda de llamadas en tu calendario",
      ],
      paraQuien:
        "Para negocios que venden servicios o productos con asesoría y quieren atender a cada visitante como lo haría su mejor vendedor.",
      plazo: "Entre 2 y 3 semanas. + 69 USD/mes de alojamiento y ajustes",
      // Precio: Suma calificación, fichas y agenda; queda en el tope del rango de puesta en marcha de Aurora Inbox (200 a 1 000 USD).
      precio: { tipo: "desde", monto: 950, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "vaxen-transaccional",
      nombre: "Vaxen Transaccional",
      resumen:
        "Un chatbot que además hace acciones reales, como reservas, pedidos o consultas de estado, siempre con confirmación.",
      descripcion:
        "Vaxen Transaccional suma acciones a la conversación: reservar una cita, tomar un pedido, consultar el estado de una orden o modificar una reserva. Antes de cada acción muestra un resumen y pide confirmación al cliente. Se conecta con tu sistema de reservas, inventario o pedidos según lo que permita, y cada acción queda registrada.",
      incluye: [
        "Todo lo de Vaxen Ventas",
        "Hasta 3 acciones reales conectadas a tus sistemas",
        "Resumen y confirmación del cliente antes de cada acción",
        "Registro de cada acción realizada",
      ],
      paraQuien:
        "Para restaurantes, clínicas, tiendas y negocios de servicios que quieren que el cliente resuelva su trámite sin esperar.",
      plazo: "Entre 4 y 6 semanas. + 99 USD/mes de alojamiento y ajustes",
      // Precio: Cada acción exige conectar y probar un sistema externo; suma unas 25 horas a Ventas a la tarifa media de LatAm (Lemon.io 2026).
      precio: { tipo: "desde", monto: 1900, moneda: "USD" },
      orden: 3,
      estado: "borrador",
    },
  ],

  servicios: [
    {
      tipo: "servicio",
      slug: "canal-whatsapp",
      nombre: "Canal WhatsApp",
      resumen:
        "Tu chatbot también atiende por WhatsApp, con respuestas cortas y el mismo cerebro que en tu web.",
      descripcion:
        "Conecto tu chatbot a la API oficial de WhatsApp Business. Usa la misma base de conocimiento, las mismas reglas y el mismo tope de gasto que en tu web, pero con respuestas más cortas y directas. Te acompaño en el registro y la verificación de tu número con Meta.",
      incluye: [
        "Registro y verificación del número en WhatsApp Business",
        "Adaptación del tono y la longitud a WhatsApp",
        "Plantillas de mensajes aprobadas por Meta",
      ],
      paraQuien:
        "Para negocios cuyos clientes prefieren escribir por WhatsApp, que en buena parte de LatAm es casi todos.",
      plazo: "Entre 1 y 2 semanas, según la aprobación de Meta",
      // Precio: Unas 6 horas de configuración, registro y pruebas. Los mensajes de Meta se pagan aparte, según tu país y el tipo de mensaje.
      precio: { tipo: "desde", monto: 250, moneda: "USD" },
      destacado: true,
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "chatbot-a-la-medida",
      nombre: "Chatbot a la medida",
      resumen:
        "Un chatbot para un proceso particular, con integraciones y reglas propias de tu negocio.",
      descripcion:
        "Para casos que no encajan en los tres niveles: varios idiomas, integraciones con sistemas poco comunes, flujos con muchas reglas o volúmenes altos de conversaciones. Empezamos con un diagnóstico y lo construimos por etapas.",
      incluye: [
        "Diagnóstico del proceso y diseño de la conversación",
        "Integraciones a la medida con tus sistemas",
        "Construcción por etapas con pruebas",
      ],
      paraQuien: "Para empresas con procesos de atención o venta complejos o con mucho volumen.",
      plazo: "Según el alcance acordado",
      // Precio: Depende de los sistemas, los idiomas y el volumen; se cotiza tras el diagnóstico.
      precio: { tipo: "cotizar" },
      orden: 2,
      estado: "borrador",
    },
  ],

  proceso: [
    {
      titulo: "Conversamos",
      descripcion:
        "Me cuentas qué preguntan tus clientes, qué vendes y cómo cierras una venta hoy.",
    },
    {
      titulo: "Propuesta y pago seguro",
      descripcion:
        "Te envío una propuesta con el nivel, los canales, el plazo y el precio. Si la apruebas, te envío un enlace de pago seguro.",
    },
    {
      titulo: "Base de conocimiento",
      descripcion:
        "Armamos juntos la información que usará el chatbot y las preguntas para calificar prospectos.",
    },
    {
      titulo: "Pruebas",
      descripcion:
        "Lo pruebas con conversaciones reales antes de publicarlo y ajustamos el tono y las respuestas.",
    },
    {
      titulo: "Publicación y mejora",
      descripcion:
        "Lo publicamos en tu web o WhatsApp y revisamos las conversaciones para mejorarlo cada mes.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato y cómo pago?",
      respuesta:
        "Me escribes por el formulario, por WhatsApp o por correo, conversamos y te envío una propuesta con alcance, plazo y precio. Si la apruebas, te envío un enlace de pago seguro y empezamos. En esta web no se paga nada: todo se acuerda primero por escrito.",
    },
    {
      pregunta: "¿Qué pasa si el chatbot no sabe una respuesta?",
      respuesta:
        "Lo dice con claridad y ofrece pasar la conversación a una persona de tu equipo o dejar los datos para que lo contacten. No inventa información que no está en tu base de conocimiento.",
    },
    {
      pregunta: "¿Está permitido usar IA en WhatsApp?",
      respuesta:
        "Sí, para atender sobre tu negocio. Desde enero de 2026 Meta no permite asistentes de IA de uso general en la API de WhatsApp Business, y Vaxen responde solo sobre tu empresa, tus servicios y tus clientes.",
    },
    {
      pregunta: "¿Qué costos hay aparte del precio y la mensualidad?",
      respuesta:
        "El consumo del modelo de IA, con un tope mensual que tú fijas, y si usas WhatsApp, los mensajes que cobra Meta según tu país y el tipo de mensaje. Te doy una estimación en la propuesta.",
    },
    {
      pregunta: "¿Puedo ver las conversaciones?",
      respuesta:
        "Sí. Todas quedan registradas para que revises cómo responde el chatbot, qué preguntan tus clientes y qué conviene mejorar.",
    },
    {
      pregunta: "¿Funciona con mi web actual?",
      respuesta:
        "Sí. Se instala en casi cualquier web con un fragmento de código. Si tu web la hizo otra persona, le envío las instrucciones o lo instalo yo.",
    },
  ],

  seo: {
    titulo: "Vaxen | Chatbots con IA para web y WhatsApp que venden",
    descripcion:
      "Chatbots que responden con la información de tu negocio, califican prospectos y agendan llamadas en tu web y WhatsApp. Atención, Ventas y Transaccional.",
  },
} satisfies ContenidoMarcaEntrada;
