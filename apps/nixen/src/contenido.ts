import type { ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Nixen.
 *
 * BORRADOR preparado con la información de Fernando y fuentes externas (2026-12-11).
 * Precios, plazos, mensualidades y cantidades dentro de "incluye" son SUPUESTOS por confirmar:
 * por eso todas las ofertas siguen en estado "borrador" (se ven en desarrollo y vista previa,
 * nunca en producción). Para publicar una: confírmala y cambia `estado` a "publicado".
 *
 * Fuentes de precios (orientativas, de proveedores con interés comercial):
 * - GoodFirms, costo de un agente de IA para pymes: https://www.goodfirms.co/blog/ai-agent-development-cost (Referencia de unos 7 000 USD por un agente de una tarea (mercado de EE. UU.))
 * - Lemon.io, informe de tarifas 2026: https://lemon.io/salary-report/ (Tarifa media de desarrollo en LatAm: 41 USD/h)
 */
export const contenido = {
  marca: "nixen",
  referencia: "tipo Ultron",
  lema: "Agentes de IA que trabajan por área, con reglas claras y un tope de gasto.",

  hero: {
    titulo: "Un agente de IA para cada área de tu negocio, bajo tus reglas.",
    subtitulo:
      "Cada agente de Nixen tiene un objetivo, un horario, las herramientas que tú le das y un tope de gasto diario. Todo lo que hace queda registrado y lo delicado espera tu confirmación.",
  },

  secciones: {
    productos: {
      titulo: "Planes de agentes",
      descripcion:
        "Desde un agente que hace una tarea hasta un equipo coordinado. A cualquiera le puedes sumar memoria persistente.",
    },
    servicios: {
      titulo: "Servicios para ir más allá de un plan",
      descripcion:
        "Memoria persistente, pasos de IA dentro de tus flujos y agentes diseñados a la medida.",
    },
    proceso: { titulo: "Cómo ponemos a trabajar a tu primer agente" },
    preguntas: { titulo: "Preguntas frecuentes sobre los agentes" },
    cierre: {
      titulo: "Cuéntame qué tarea te quita más tiempo y vemos si un agente la puede hacer",
    },
  },

  productos: [
    {
      tipo: "producto",
      slug: "agente-de-tarea",
      nombre: "Agente de tarea",
      resumen:
        "Un agente que hace una tarea concreta cuando se lo pides o cuando ocurre algo en tu negocio.",
      descripcion:
        "El Agente de tarea resuelve un trabajo bien definido: clasificar correos y registrar lo importante, preparar el borrador de una propuesta, responder dudas internas con tus documentos o resumir lo que pasó en el día. Se activa a pedido o cuando ocurre un evento, como un formulario nuevo. Solo usa las herramientas que le das, trabaja con un tope de gasto diario y deja registro de cada acción. Antes de construirlo reviso si un flujo fijo, sin IA, resuelve lo mismo más barato; si es así, te lo digo.",
      incluye: [
        "Un agente con un objetivo y hasta 3 herramientas",
        "Activación a pedido o por evento",
        "Tope de gasto diario y registro de cada acción",
        "Confirmación obligatoria en acciones delicadas",
        "Ajustes durante las 2 primeras semanas de uso",
      ],
      paraQuien:
        "Para negocios que quieren probar un agente con una tarea repetitiva y medir si de verdad ahorra tiempo.",
      plazo: "Entre 2 y 3 semanas. + 49 USD/mes de monitoreo y ajustes",
      // Precio: GoodFirms estima unos 7 000 USD por un agente de una tarea en pymes de EE. UU.; con tarifas de LatAm (41 USD/h, Lemon.io) y base propia baja mucho.
      precio: { tipo: "desde", monto: 1200, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "agente-vigia",
      nombre: "Agente vigía",
      resumen:
        "Un agente que revisa tus datos en un horario fijo y te avisa cuando algo necesita tu atención.",
      descripcion:
        "El Agente vigía trabaja por horario: cada mañana, cada hora o cuando tú definas. Lee tus datos de ventas, cobros, inventario o sistemas y te avisa solo cuando algo se sale de lo normal, con la cifra y la fuente. Por ejemplo, un cobro que venció, un producto que se agota o una caída en las ventas de la semana. Puede proponerte la siguiente acción y esperar tu visto bueno para hacerla.",
      incluye: [
        "Un agente que revisa por horario hasta 3 fuentes de datos",
        "Reglas de alerta definidas contigo",
        "Avisos por correo o mensaje con la cifra y su fuente",
        "Tope de gasto diario y registro de cada revisión",
      ],
      paraQuien:
        "Para dueños y gerentes que no pueden revisar todo cada día y quieren enterarse a tiempo de lo importante.",
      plazo: "Entre 3 y 4 semanas. + 69 USD/mes de monitoreo y ajustes",
      // Precio: Suma al agente de tarea las reglas de alerta, el horario y más fuentes de datos: unas 15 horas más de trabajo.
      precio: { tipo: "desde", monto: 1800, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "equipo-de-agentes",
      nombre: "Equipo de agentes",
      resumen:
        "Varios agentes, uno por área, coordinados por un agente orquestador que reparte el trabajo.",
      descripcion:
        "El Equipo pone un agente en cada área que lo necesite, por ejemplo Ventas, Clientes y Finanzas, y un orquestador que reparte las tareas entre ellos y junta los resultados. Cada agente mantiene sus propias reglas, herramientas y tope de gasto, y el equipo completo tiene un tope general. Ves en un solo registro qué hizo cada uno, cuándo y por qué.",
      incluye: [
        "Hasta 4 agentes por área y un orquestador",
        "Tope de gasto por agente y tope general del equipo",
        "Registro unificado de acciones de todos los agentes",
        "Acompañamiento durante el primer mes de uso",
      ],
      paraQuien:
        "Para empresas con varias áreas que quieren delegar trabajo repetitivo en varios frentes sin perder el control.",
      plazo: "Entre 6 y 8 semanas. + 149 USD/mes de monitoreo y ajustes",
      // Precio: Equivale a cuatro agentes más la coordinación entre ellos; sigue por debajo del costo de un solo agente en EE. UU. según GoodFirms.
      precio: { tipo: "desde", monto: 4800, moneda: "USD" },
      orden: 3,
      estado: "borrador",
    },
  ],

  servicios: [
    {
      tipo: "servicio",
      slug: "pasos-de-ia-en-flujos",
      nombre: "Pasos de IA en tus flujos",
      resumen:
        "Agrego un paso de IA dentro de una automatización que ya tienes, solo donde hace falta criterio.",
      descripcion:
        "Muchas tareas se resuelven con un flujo fijo: si llega esto, haz aquello. La IA entra solo en el paso que necesita leer o decidir, como entender un correo, clasificar una solicitud o extraer datos de un documento. Así pagas consumo de IA solo donde aporta.",
      incluye: [
        "Revisión del flujo actual y del paso a mejorar",
        "Un paso de IA con tope de gasto y registro",
        "Pruebas con casos reales de tu negocio",
      ],
      paraQuien:
        "Para negocios que ya automatizan tareas y quieren resolver el paso que hoy hace una persona a mano.",
      plazo: "Entre 1 y 2 semanas",
      // Precio: Unas 12 horas de análisis, desarrollo y pruebas a la tarifa media de LatAm (Lemon.io 2026).
      precio: { tipo: "desde", monto: 500, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "memoria-persistente",
      nombre: "Memoria persistente",
      resumen:
        "Tu agente recuerda lo aprendido entre una tarea y otra: preferencias, decisiones y contexto.",
      descripcion:
        "Sin memoria, cada tarea empieza de cero. Con memoria persistente el agente guarda lo que le enseñas, como tus preferencias, las decisiones que ya tomaste o el historial con un cliente, y lo usa en las siguientes tareas. Tú puedes ver y borrar lo que recuerda.",
      incluye: [
        "Memoria del agente guardada en tu infraestructura",
        "Vista para revisar y borrar lo que el agente recuerda",
      ],
      paraQuien:
        "Para clientes de cualquier plan de Nixen cuyo agente repite contexto en cada tarea.",
      plazo: "Entre 1 y 2 semanas",
      // Precio: Unas 15 horas de desarrollo, almacenamiento y pruebas a la tarifa media de LatAm (Lemon.io 2026).
      precio: { tipo: "desde", monto: 600, moneda: "USD" },
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "agente-a-la-medida",
      nombre: "Agente a la medida",
      resumen:
        "Diseño un agente para un proceso particular de tu negocio que no encaja en ningún plan.",
      descripcion:
        "Para procesos con reglas propias, varias herramientas o sistemas poco comunes. Empezamos con un diagnóstico del proceso, definimos qué hará el agente, qué no y cuándo debe pedir confirmación, y lo construimos por etapas con pruebas en cada una.",
      incluye: [
        "Diagnóstico del proceso y diseño del agente",
        "Construcción por etapas con pruebas",
        "Tope de gasto, registro y confirmaciones definidos contigo",
      ],
      paraQuien:
        "Para empresas con un proceso valioso y poco común que quieren delegar con reglas claras.",
      plazo: "Según el alcance acordado",
      // Precio: Depende de las herramientas, los sistemas y las reglas del proceso; se cotiza tras el diagnóstico.
      precio: { tipo: "cotizar" },
      destacado: true,
      orden: 3,
      estado: "borrador",
    },
  ],

  proceso: [
    {
      titulo: "Conversamos",
      descripcion: "Me cuentas qué tarea o qué área quieres delegar y cómo la hacen hoy.",
    },
    {
      titulo: "Revisamos si hace falta IA",
      descripcion:
        "Si un flujo fijo lo resuelve más barato, te lo propongo. Si hace falta criterio, diseño el agente.",
    },
    {
      titulo: "Propuesta y pago seguro",
      descripcion:
        "Te envío una propuesta con el objetivo del agente, sus herramientas, tope de gasto, plazo y precio. Si la apruebas, te envío un enlace de pago seguro.",
    },
    {
      titulo: "Construcción y pruebas",
      descripcion:
        "Construyo el agente y lo pruebo con casos reales de tu negocio antes de darle acceso real.",
    },
    {
      titulo: "Puesta en marcha",
      descripcion:
        "El agente empieza a trabajar con un tope bajo y lo subimos cuando confíes en sus resultados.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato y cómo pago?",
      respuesta:
        "Me escribes por el formulario, por WhatsApp o por correo, conversamos y te envío una propuesta con alcance, plazo y precio. Si la apruebas, te envío un enlace de pago seguro y empezamos. En esta web no se paga nada: todo se acuerda primero por escrito.",
    },
    {
      pregunta: "¿Cómo controlo lo que hace un agente?",
      respuesta:
        "Cada agente tiene un objetivo, un horario, solo las herramientas que tú apruebas y un tope de gasto diario. Todo lo que hace queda en un registro. Las acciones delicadas, como enviar dinero o borrar información, esperan tu confirmación.",
    },
    {
      pregunta: "¿Cuánto cuesta el consumo de IA?",
      respuesta:
        "Se paga aparte, según el uso, directamente al proveedor del modelo o a través de mí. Tú fijas el tope diario y el agente se detiene al llegar a él. En la propuesta te doy una estimación según la tarea.",
    },
    {
      pregunta: "¿Un agente reemplaza a mi equipo?",
      respuesta:
        "No es la idea. Un agente se encarga de tareas repetitivas y bien definidas para que tu equipo dedique su tiempo a lo que necesita criterio humano.",
    },
    {
      pregunta: "¿Puedo deshacer lo que hizo un agente?",
      respuesta:
        "Las acciones que cambian datos quedan registradas y, cuando la acción lo permite, se pueden deshacer desde el registro.",
    },
    {
      pregunta: "¿Necesito tener Ixera para usar Nixen?",
      respuesta:
        "No. Los agentes se pueden conectar a tus herramientas actuales. Si ya usas Ixera, se integran con sus departamentos.",
    },
  ],

  seo: {
    titulo: "Nixen | Agentes de IA por departamento con tope de gasto",
    descripcion:
      "Agentes de IA que trabajan por área con objetivo, horario, tope de gasto diario y registro de cada acción. Desde una tarea hasta un equipo coordinado.",
  },
} satisfies ContenidoMarcaEntrada;
