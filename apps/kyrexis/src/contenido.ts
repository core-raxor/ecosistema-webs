import { porDefinir, type ContenidoKyrexisEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Kyrexis.
 *
 * BORRADOR preparado con la información de Fernando y fuentes externas (2026-12-11).
 * Precios, plazos, mensualidades y cantidades dentro de "incluye" son SUPUESTOS por confirmar:
 * por eso todas las ofertas siguen en estado "borrador" (se ven en desarrollo y vista previa,
 * nunca en producción). Para publicar una: confírmala y cambia `estado` a "publicado".
 *
 * Fuentes de precios (orientativas, de proveedores con interés comercial):
 * - Lemon.io, informe de tarifas 2026 (LatAm: 41 USD/h de media): https://lemon.io/salary-report/ (Base de la tarifa por hora de mentorías y servicios)
 */
export const contenido = {
  marca: "kyrexis",
  lema: "Tecnología con criterio, explicada en simple.",

  hero: {
    titulo: "Hola, soy Fernando. Construyo tecnología útil para negocios.",
    subtitulo:
      "Detrás de seis marcas: sistemas operativos de negocio, agentes de IA, chatbots, dashboards, webs y apps. Aquí te acompaño en persona, con mentorías y servicios para decidir y construir mejor.",
  },

  // La historia la escribe Fernando más adelante (párrafo POR DEFINIR).
  sobreMi: {
    titular:
      "Soy Fernando Paredes Torres. Desde Guayaquil construyo tecnología para negocios de habla hispana.",
    parrafos: [
      "Construyo las seis marcas de este ecosistema: un sistema operativo de negocio, agentes de IA, chatbots, dashboards, webs y apps. Todo el trabajo es en línea, para negocios de cualquier país de habla hispana.",
      porDefinir("tu historia: cómo empezaste y qué te llevó a construir este ecosistema"),
      "Cuando trabajamos juntos no hablas con un equipo de ventas: hablas conmigo. Te escucho, te digo qué creo que te conviene y, si avanzamos, te acompaño en el proceso.",
    ],
  },

  // Vacío: la sección no se muestra. Nunca se inventan casos.
  casos: [],

  mentorias: [
    {
      tipo: "mentoria",
      slug: "sesion-1-a-1",
      nombre: "Sesión 1:1",
      resumen:
        "Una hora conmigo para destrabar una decisión técnica, revisar una idea o planear tu siguiente paso.",
      descripcion:
        "Una videollamada de 60 minutos enfocada en un solo tema. Antes de la sesión me cuentas qué quieres resolver, para llegar con contexto y aprovechar el tiempo. Podemos revisar la arquitectura de un proyecto, elegir herramientas, ordenar un plan para lanzar un producto digital o entender cómo usar IA en tu negocio sin gastar de más. Al terminar te envío un resumen con lo que acordamos y los próximos pasos.",
      incluye: [
        "Videollamada de 60 minutos",
        "Breve cuestionario previo para preparar la sesión",
        "Resumen escrito con acuerdos y próximos pasos",
      ],
      paraQuien:
        "Para emprendedores, independientes y equipos pequeños que necesitan una segunda opinión técnica concreta, sin comprometerse a un programa largo.",
      plazo: "Agenda en la misma semana, según disponibilidad",
      // Precio: Por encima de la tarifa media de un desarrollador en LatAm (unos 41 USD/h, Lemon.io 2026) porque suma preparación y resumen escrito.
      precio: { tipo: "desde", monto: 60, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "mentoria",
      slug: "mentoria-mensual",
      nombre: "Mentoría mensual",
      resumen:
        "Cuatro sesiones al mes y acompañamiento por mensaje para avanzar con un proyecto de principio a fin.",
      descripcion:
        "Un mes de trabajo conjunto sobre un objetivo que definimos en la primera sesión: lanzar tu web, ordenar tu primer producto digital, aprender a trabajar con IA en tu día a día o profesionalizar cómo vendes tus servicios tecnológicos. Nos vemos una vez por semana y entre sesiones puedes escribirme dudas puntuales. Cada semana dejamos tareas claras y revisamos avances, para que el mes termine con algo hecho y no solo con ideas.",
      incluye: [
        "Cuatro videollamadas de 60 minutos, una por semana",
        "Mensajes para dudas puntuales entre sesiones, en días hábiles",
        "Plan del mes con objetivo, tareas y revisión semanal",
        "Revisión de entregables: código, textos, propuestas o tableros",
      ],
      paraQuien:
        "Para quien está construyendo algo concreto y quiere avanzar con alguien que ya construye productos digitales a diario.",
      plazo: "Un mes, renovable si te sirve",
      // Precio: Cuatro sesiones a 55 USD cada una, con mensajes incluidos: menos que cuatro sesiones sueltas para premiar la continuidad.
      precio: { tipo: "desde", monto: 220, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "mentoria",
      slug: "acompanamiento-trimestral",
      nombre: "Acompañamiento de 3 meses",
      resumen:
        "Tres meses para llevar una idea o un negocio digital desde el plan hasta algo funcionando.",
      descripcion:
        "Pensado para proyectos que necesitan tiempo: un producto digital, la digitalización de un negocio o el paso de independiente a pequeño estudio. Empezamos con un diagnóstico y un plan de 12 semanas con metas por mes. Nos reunimos cada semana, revisamos números y entregables y ajustamos el rumbo cuando haga falta. No hago el trabajo por ti: te acompaño para que tú y tu equipo lo hagan con criterio.",
      incluye: [
        "Diagnóstico inicial y plan de 12 semanas con metas por mes",
        "Doce videollamadas de 60 minutos, una por semana",
        "Mensajes para dudas puntuales durante los tres meses",
        "Revisión mensual de avances contra el plan",
      ],
      paraQuien:
        "Para fundadores y equipos pequeños con un proyecto en marcha que quieren constancia y alguien que les pida cuentas cada semana.",
      plazo: "Tres meses",
      // Precio: Doce sesiones a 50 USD cada una más diagnóstico y plan: el precio por sesión baja a cambio del compromiso de tres meses.
      precio: { tipo: "desde", monto: 600, moneda: "USD" },
      orden: 3,
      estado: "borrador",
    },
  ],

  serviciosEspecializados: [
    {
      tipo: "servicio",
      slug: "diagnostico-tecnologico",
      nombre: "Diagnóstico y hoja de ruta tecnológica",
      resumen:
        "Reviso cómo trabaja tu negocio y te entrego un plan priorizado de qué digitalizar, en qué orden y con qué costo aproximado.",
      descripcion:
        "Conversamos sobre tus procesos, tus herramientas actuales y tus metas. Reviso dónde se pierde tiempo o dinero y qué se puede resolver con lo que ya tienes antes de construir algo nuevo. Te entrego un documento con los hallazgos, una hoja de ruta por etapas y una estimación de costo de cada etapa, sin obligación de contratar nada conmigo. Si alguna etapa encaja con una de mis marcas te lo digo con claridad, y si no, también.",
      incluye: [
        "Dos reuniones de levantamiento de información",
        "Documento con hallazgos y hoja de ruta por etapas",
        "Estimación de costo y plazo por etapa",
        "Reunión final para explicarte el plan y resolver dudas",
      ],
      paraQuien:
        "Para dueños de negocio que saben que necesitan ordenar su tecnología pero no saben por dónde empezar ni cuánto invertir.",
      plazo: "Entre 1 y 2 semanas",
      // Precio: Unas 8 horas de trabajo entre reuniones, análisis y documento, a una tarifa cercana a la media senior de LatAm (Lemon.io 2026).
      precio: { tipo: "desde", monto: 350, moneda: "USD" },
      destacado: true,
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "taller-para-equipos",
      nombre: "Taller de IA práctica para equipos",
      resumen:
        "Una sesión en vivo para que tu equipo use IA en su trabajo diario con criterio, cuidando datos y costos.",
      descripcion:
        "Un taller de dos horas, en línea, adaptado a lo que hace tu equipo. Vemos casos reales de su trabajo: redactar, resumir, analizar datos, preparar propuestas o atender clientes. Hablamos de qué datos no compartir con herramientas externas, cómo revisar lo que la IA produce y cómo medir si de verdad ahorra tiempo. Terminamos con una guía corta de buenas prácticas para tu empresa.",
      incluye: [
        "Reunión previa para conocer al equipo y sus tareas",
        "Taller en vivo de 2 horas con ejercicios sobre casos del equipo",
        "Guía corta de buenas prácticas para la empresa",
      ],
      paraQuien:
        "Para equipos de 5 a 25 personas que ya usan o quieren usar herramientas de IA y necesitan reglas claras.",
      plazo: "Se agenda en 1 a 2 semanas",
      // Precio: Preparación a medida, dos horas en vivo y guía escrita; equivale a unas 9 horas de trabajo senior.
      precio: { tipo: "desde", monto: 400, moneda: "USD" },
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "revision-tecnica",
      nombre: "Revisión técnica de software",
      resumen:
        "Reviso el código y la arquitectura de tu proyecto y te entrego un informe con riesgos, prioridades y recomendaciones.",
      descripcion:
        "Útil antes de invertir más en un software, al cambiar de proveedor o cuando algo no termina de funcionar. Reviso la estructura del proyecto, las dependencias y sus licencias, la seguridad básica, las pruebas y la forma de desplegar. Te entrego un informe en lenguaje claro, con cada hallazgo explicado, su riesgo y una recomendación, ordenados por prioridad. Si tienes un equipo técnico, también lo reviso con ellos.",
      incluye: [
        "Revisión de código, dependencias, licencias, pruebas y despliegue",
        "Informe con hallazgos priorizados por riesgo",
        "Reunión para explicar el informe a ti o a tu equipo",
      ],
      paraQuien:
        "Para negocios que tienen un software hecho por terceros y quieren saber en qué estado está antes de decidir.",
      plazo: "Entre 1 y 3 semanas, según el tamaño del proyecto",
      // Precio: Unas 14 horas para un proyecto pequeño a tarifa media senior de LatAm (Lemon.io 2026); proyectos grandes se cotizan.
      precio: { tipo: "desde", monto: 600, moneda: "USD" },
      orden: 3,
      estado: "borrador",
    },
  ],

  cursos: { estado: "oculto" },
  comunidad: { estado: "oculto" },

  preguntas: [
    {
      pregunta: "¿Cómo contrato y cómo pago?",
      respuesta:
        "Me escribes por el formulario, por WhatsApp o por correo, conversamos y te envío una propuesta con alcance, plazo y precio. Si la apruebas, te envío un enlace de pago seguro y empezamos. En esta web no se paga nada: todo se acuerda primero por escrito.",
    },
    {
      pregunta: "¿Las sesiones son en línea?",
      respuesta:
        "Sí. Todas las mentorías y servicios son por videollamada, así que puedo acompañarte desde cualquier país de habla hispana. Coordinamos el horario según tu zona.",
    },
    {
      pregunta: "¿Qué pasa si necesito que construyas algo?",
      respuesta:
        "Si de una mentoría o un diagnóstico sale que necesitas una web, una app, un chatbot, un dashboard o agentes de IA, te lo digo y te muestro la marca que lo hace. La decisión es tuya y no hay obligación de contratar.",
    },
    {
      pregunta: "¿Puedo reprogramar una sesión?",
      respuesta:
        "Sí. Avísame con al menos 24 horas de anticipación y buscamos otro horario sin costo.",
    },
    {
      pregunta: "¿Firmas un acuerdo de confidencialidad?",
      respuesta:
        "Sí, si lo necesitas. Lo que me cuentas sobre tu negocio se queda entre nosotros, con o sin acuerdo firmado.",
    },
  ],

  seo: {
    titulo: "Fernando Paredes Torres | Mentorías y servicios en tecnología",
    descripcion:
      "Mentorías 1:1, diagnóstico tecnológico, talleres de IA y revisión técnica de software para negocios de habla hispana. En línea, desde Guayaquil.",
  },
} satisfies ContenidoKyrexisEntrada;
