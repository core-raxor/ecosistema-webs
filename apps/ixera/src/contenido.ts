import type { ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Ixera.
 *
 * BORRADOR preparado con la información de Fernando y fuentes externas (2026-12-11).
 * Precios, plazos, mensualidades y cantidades dentro de "incluye" son SUPUESTOS por confirmar:
 * por eso todas las ofertas siguen en estado "borrador" (se ven en desarrollo y vista previa,
 * nunca en producción). Para publicar una: confírmala y cambia `estado` a "publicado".
 *
 * Fuentes de precios (orientativas, de proveedores con interés comercial):
 * - Neolo, Precio de una página web (2026): https://www.neolo.com/blog/precio-de-una-pagina-web.php (Desarrollo a medida desde 3 000 USD; proyectos medianos de 8 000 a 30 000 USD)
 * - Lemon.io, informe de tarifas 2026: https://lemon.io/salary-report/ (Tarifa media de desarrollo en LatAm: 41 USD/h)
 */
export const contenido = {
  marca: "ixera",
  referencia: "estilo Jarvis",
  lema: "Tu negocio, en una sola voz y una sola pantalla.",

  hero: {
    titulo: "Pregúntale a tu negocio cómo va. Te responde con cifras y fuente.",
    subtitulo:
      "Ixera une tus finanzas, ventas, clientes y operaciones en un sistema que escuchas y ves: un asistente por voz, paneles en tiempo real e informes donde cada cifra dice de dónde sale.",
  },

  secciones: {
    productos: {
      titulo: "Elige cuánto de tu negocio quieres en Ixera",
      descripcion:
        "Empieza con un departamento y suma los demás cuando estés listo. Todo se instala para ti, con tus datos.",
    },
    servicios: {
      titulo: "Servicios para adaptar Ixera a tu forma de trabajar",
      descripcion:
        "Migración de datos, departamentos adicionales e integraciones con las herramientas que ya usas.",
    },
    proceso: { titulo: "Cómo instalamos Ixera en tu negocio" },
    preguntas: { titulo: "Preguntas frecuentes sobre Ixera" },
    cierre: { titulo: "Cuéntame cómo trabaja tu negocio y te muestro cómo se vería en Ixera" },
  },

  productos: [
    {
      tipo: "producto",
      slug: "ixera-esencial",
      nombre: "Ixera Esencial",
      resumen:
        "El núcleo de Ixera con un departamento: asistente por voz, panel en tiempo real e informes con cifra y fuente.",
      descripcion:
        "Ixera Esencial instala el núcleo del sistema y un departamento a tu elección, por ejemplo Finanzas o Ventas. Le preguntas en voz alta cómo va el mes y te responde con las cifras de tus propios registros, indicando de qué informe sale cada dato. Si un dato no existe, te lo dice en vez de inventarlo. El panel del departamento muestra primero los indicadores clave, luego el gráfico principal, la lista y el detalle. Cada acción que cambia datos queda registrada y las que lo permiten se pueden deshacer.",
      incluye: [
        "Núcleo de Ixera instalado en tu equipo o servidor",
        "Un departamento a elegir: Finanzas, Ventas, Clientes u Operaciones",
        "Asistente por voz en español o inglés",
        "Panel del departamento e informes con cifra y fuente",
        "Registro de cada acción, con deshacer en las que lo permiten",
        "Capacitación de 2 horas para tu equipo",
      ],
      paraQuien:
        "Para negocios pequeños que quieren dejar de juntar hojas de cálculo y empezar por el área que más les duele.",
      plazo: "Entre 3 y 5 semanas. + 99 USD/mes de soporte y actualizaciones",
      // Precio: Neolo sitúa el desarrollo a medida desde 3 000 USD; Ixera parte de una base ya construida, por eso entrega más por un precio cercano.
      precio: { tipo: "desde", monto: 3500, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "ixera-negocio",
      nombre: "Ixera Negocio",
      resumen:
        "Tres departamentos conectados, automatizaciones y vista general en un panel HUD en tiempo real.",
      descripcion:
        "Ixera Negocio conecta tres departamentos, por ejemplo Finanzas, Ventas y Clientes, para que el sistema entienda cómo se relacionan: un trato ganado aparece como cliente y su pago en tus finanzas. Suma la vista general en un panel HUD en tiempo real y automatizaciones para tareas repetitivas, como recordatorios de cobro o informes que llegan solos cada semana. El asistente por voz responde sobre todo el negocio, siempre con la fuente de cada cifra.",
      incluye: [
        "Todo lo de Ixera Esencial",
        "Tres departamentos conectados entre sí",
        "Vista general en un panel HUD en tiempo real",
        "Hasta 5 automatizaciones a la medida de tus procesos",
        "Capacitación de 4 horas y acompañamiento el primer mes",
      ],
      paraQuien:
        "Para negocios en crecimiento que ya tienen varias áreas y necesitan verlas juntas para decidir rápido.",
      plazo: "Entre 6 y 10 semanas. + 149 USD/mes de soporte y actualizaciones",
      // Precio: Proyectos a medida medianos cuestan de 8 000 a 30 000 USD según Neolo; Ixera Negocio queda en la parte baja por reutilizar su núcleo.
      precio: { tipo: "desde", monto: 7500, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "ixera-completo",
      nombre: "Ixera Completo",
      resumen:
        "Todos los departamentos, agentes de IA que trabajan por área e integraciones con tus sistemas.",
      descripcion:
        "Ixera Completo instala todos los departamentos que necesite tu negocio y suma agentes de IA de Nixen que trabajan por área con un objetivo, un horario y un tope de gasto diario. Lo conectamos con tus sistemas actuales, como facturación, correo o tu CRM, según lo que cada uno permita. Lo diseñamos contigo, área por área, y lo entregamos por etapas para que tu equipo lo adopte sin frenar la operación.",
      incluye: [
        "Todos los departamentos que necesite tu negocio",
        "Agentes de IA por área, con tope de gasto y registro de acciones",
        "Integraciones con tus sistemas actuales",
        "Plan de adopción por etapas y capacitación por área",
      ],
      paraQuien:
        "Para empresas con varias áreas y sistemas que quieren un solo centro de mando para todo el negocio.",
      plazo: "Por etapas, según el alcance acordado",
      // Precio: El alcance cambia mucho según cuántas áreas e integraciones haya; se cotiza tras el diagnóstico.
      precio: { tipo: "cotizar" },
      orden: 3,
      estado: "borrador",
    },
  ],

  servicios: [
    {
      tipo: "servicio",
      slug: "migracion-de-datos",
      nombre: "Migración de datos",
      resumen:
        "Paso tus registros desde hojas de cálculo u otros sistemas a Ixera, revisados y ordenados.",
      descripcion:
        "Antes de empezar a usar Ixera conviene traer tu historial. Reviso tus hojas de cálculo o las exportaciones de tus sistemas, limpio duplicados y errores evidentes, y cargo los datos con un informe de lo que entró y lo que no, con el motivo. Así el asistente responde desde el primer día con tu historia real.",
      incluye: [
        "Revisión y limpieza de tus datos de origen",
        "Carga en Ixera con informe de lo importado y lo descartado",
        "Hasta 2 años de historial por departamento",
      ],
      paraQuien: "Para negocios que ya llevan registros y no quieren empezar de cero.",
      plazo: "Entre 1 y 2 semanas",
      // Precio: Unas 20 horas de revisión y carga a la tarifa media de LatAm (41 USD/h, Lemon.io 2026).
      precio: { tipo: "desde", monto: 800, moneda: "USD" },
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "departamento-adicional",
      nombre: "Departamento adicional",
      resumen:
        "Suma a tu Ixera otro departamento, con su panel, sus informes y su conexión con el resto.",
      descripcion:
        "Cuando una nueva área ya pide espacio, la sumamos: Marketing, Operaciones, Técnico u otra que necesites. Incluye su panel con el mismo esqueleto que los demás, sus informes con cifra y fuente, sus herramientas para el asistente y la conexión con los departamentos que ya tienes.",
      incluye: [
        "Panel e informes del nuevo departamento",
        "Herramientas del asistente por voz para esa área",
        "Conexión con los departamentos existentes",
      ],
      paraQuien: "Para clientes de Ixera que quieren crecer el sistema al ritmo de su negocio.",
      plazo: "Entre 2 y 4 semanas",
      // Precio: Alrededor de 45 horas de diseño, desarrollo y pruebas a la tarifa media de LatAm (Lemon.io 2026).
      precio: { tipo: "desde", monto: 1800, moneda: "USD" },
      destacado: true,
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "integracion-a-medida",
      nombre: "Integración a la medida",
      resumen: "Conecto Ixera con el sistema que ya usas para que los datos lleguen solos.",
      descripcion:
        "Si tu facturación, tu tienda, tu CRM o tu banco ofrecen una forma de conexión, la usamos para que los datos entren a Ixera sin copiarlos a mano. Primero reviso qué permite cada sistema y su costo, y te lo explico antes de empezar.",
      incluye: [
        "Revisión técnica de lo que permite tu sistema",
        "Conexión, pruebas y monitoreo de la integración",
      ],
      paraQuien:
        "Para negocios que ya trabajan con otros sistemas y no quieren duplicar el trabajo.",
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
        "Me cuentas cómo trabaja tu negocio, qué áreas quieres ver primero y qué decisiones te cuesta tomar hoy.",
    },
    {
      titulo: "Propuesta y pago seguro",
      descripcion:
        "Te envío una propuesta con departamentos, plazo y precio. Si la apruebas, te envío un enlace de pago seguro.",
    },
    {
      titulo: "Instalación y datos",
      descripcion:
        "Instalo Ixera en tu equipo o servidor, cargo tus datos y configuro los paneles e informes.",
    },
    {
      titulo: "Capacitación",
      descripcion:
        "Enseño a tu equipo a preguntarle al sistema, leer los paneles y deshacer una acción si hace falta.",
    },
    {
      titulo: "Acompañamiento",
      descripcion: "Reviso contigo las primeras semanas de uso y ajusto lo que haga falta.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato y cómo pago?",
      respuesta:
        "Me escribes por el formulario, por WhatsApp o por correo, conversamos y te envío una propuesta con alcance, plazo y precio. Si la apruebas, te envío un enlace de pago seguro y empezamos. En esta web no se paga nada: todo se acuerda primero por escrito.",
    },
    {
      pregunta: "¿Dónde quedan mis datos?",
      respuesta:
        "Ixera se instala en tu equipo o en tu servidor, y tus registros viven ahí. Para entender lo que preguntas y redactar respuestas usa un modelo de IA de un proveedor externo; te explico cuál es, qué información le llega y cuánto cuesta antes de instalar.",
    },
    {
      pregunta: "¿Hay costos aparte del precio y la mensualidad?",
      respuesta:
        "Sí, el consumo del modelo de IA, que se paga según el uso. Tú fijas un tope de gasto diario y el sistema no lo supera. En la propuesta te doy una estimación según el tamaño de tu negocio.",
    },
    {
      pregunta: "¿Qué pasa si el asistente no tiene un dato?",
      respuesta:
        "Te dice que no lo tiene. Está hecho para responder solo con cifras de tus registros e indicar de qué informe sale cada una.",
    },
    {
      pregunta: "¿Puedo deshacer algo que hizo el sistema?",
      respuesta:
        "Cada acción que cambia datos queda registrada. Las que lo permiten se pueden deshacer, y las más delicadas piden tu confirmación antes de ejecutarse.",
    },
    {
      pregunta: "¿En qué idioma habla?",
      respuesta:
        "El asistente por voz habla en español o en inglés, según prefieras. Los paneles e informes están en español.",
    },
  ],

  seo: {
    titulo: "Ixera | Sistema operativo de negocio con voz y paneles",
    descripcion:
      "Une finanzas, ventas, clientes y operaciones en un sistema con asistente por voz, paneles en tiempo real e informes con cifra y fuente.",
  },
} satisfies ContenidoMarcaEntrada;
