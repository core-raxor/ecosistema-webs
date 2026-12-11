import { porDefinir, type ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Dextor.
 *
 * BORRADOR: portada, secciones, proceso, preguntas y SEO son una propuesta basada en la
 * definición de la marca. Fernando los ajusta. Productos y servicios: POR DEFINIR.
 *
 * Para publicar una oferta: rellena sus textos, pon un precio ("cotizar" o "desde") y
 * cambia `estado` a "publicado". El build valida todo.
 */
export const contenido = {
  marca: "dextor",
  lema: "Los datos de tu negocio, en tiempo real.",

  hero: {
    titulo: "Tu negocio en una pantalla. En tiempo real.",
    subtitulo:
      "Paneles de datos que van de lo general a lo particular: indicadores, visual principal, lista y detalle. Ves lo importante de un vistazo y llegas al detalle en un clic.",
  },

  secciones: {
    productos: {
      titulo: "Paneles listos para tu negocio",
      descripcion: "Ofertas definidas para tener tus datos en un panel.",
    },
    servicios: {
      titulo: "Un panel a la medida de tus decisiones",
      descripcion: "Cuando necesitas indicadores que no están en un paquete.",
    },
    proceso: { titulo: "De tus datos a tu panel" },
    preguntas: { titulo: "Lo que suelen preguntarme" },
    cierre: { titulo: "¿Qué cifra quieres ver cada mañana?" },
  },

  productos: [
    {
      tipo: "producto",
      slug: "producto-1",
      nombre: porDefinir("nombre del producto principal"),
      resumen: porDefinir("una frase que diga qué resuelve"),
      descripcion: porDefinir("descripción completa"),
      incluye: [
        porDefinir("qué incluye 1"),
        porDefinir("qué incluye 2"),
        porDefinir("qué incluye 3"),
      ],
      precio: { tipo: "por-definir" },
      destacado: true,
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "producto-2",
      nombre: porDefinir("nombre del producto 2"),
      resumen: porDefinir("una frase que diga qué resuelve"),
      descripcion: porDefinir("descripción completa"),
      incluye: [
        porDefinir("qué incluye 1"),
        porDefinir("qué incluye 2"),
        porDefinir("qué incluye 3"),
      ],
      precio: { tipo: "por-definir" },
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "producto-3",
      nombre: porDefinir("nombre del producto 3"),
      resumen: porDefinir("una frase que diga qué resuelve"),
      descripcion: porDefinir("descripción completa"),
      incluye: [
        porDefinir("qué incluye 1"),
        porDefinir("qué incluye 2"),
        porDefinir("qué incluye 3"),
      ],
      precio: { tipo: "por-definir" },
      orden: 3,
      estado: "borrador",
    },
  ],

  servicios: [
    {
      tipo: "servicio",
      slug: "servicio-1",
      nombre: porDefinir("nombre del servicio personalizado 1"),
      resumen: porDefinir("una frase que diga qué resuelve"),
      descripcion: porDefinir("descripción completa"),
      incluye: [
        porDefinir("qué incluye 1"),
        porDefinir("qué incluye 2"),
        porDefinir("qué incluye 3"),
      ],
      precio: { tipo: "por-definir" },
      destacado: true,
      orden: 1,
      estado: "borrador",
    },
    {
      tipo: "servicio",
      slug: "servicio-2",
      nombre: porDefinir("nombre del servicio personalizado 2"),
      resumen: porDefinir("una frase que diga qué resuelve"),
      descripcion: porDefinir("descripción completa"),
      incluye: [
        porDefinir("qué incluye 1"),
        porDefinir("qué incluye 2"),
        porDefinir("qué incluye 3"),
      ],
      precio: { tipo: "por-definir" },
      orden: 2,
      estado: "borrador",
    },
  ],

  proceso: [
    {
      titulo: "Conversamos",
      descripcion: "Me cuentas qué decisiones tomas y qué indicadores necesitas para tomarlas.",
    },
    {
      titulo: "Conectamos tus datos",
      descripcion: "Unimos la información que ya tienes en tus sistemas.",
    },
    {
      titulo: "Entregamos tu panel",
      descripcion: "Indicadores, visual principal, lista y detalle, actualizados en tiempo real.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato Dextor?",
      respuesta:
        "Me escribes por el formulario, WhatsApp o correo. Conversamos sobre tu negocio y te envío una propuesta. Si avanzamos, recibes un enlace de pago seguro: en esta web no pagas nada.",
    },
    {
      pregunta: "¿De dónde salen los datos?",
      respuesta: "De los sistemas que ya usas y que conectemos juntos.",
    },
    {
      pregunta: "¿Se actualiza solo?",
      respuesta: "Sí. Los paneles muestran los datos en tiempo real.",
    },
    {
      pregunta: "¿Cómo está organizado un panel?",
      respuesta:
        "De lo general a lo particular: primero los indicadores, luego el visual principal, después la lista y al final el detalle.",
    },
  ],

  seo: {
    titulo: "Dextor · Dashboards de negocio en tiempo real",
    descripcion:
      "Dextor crea paneles de datos de negocio en tiempo real: indicadores, visual principal, lista y detalle para decidir con claridad.",
  },
} satisfies ContenidoMarcaEntrada;
