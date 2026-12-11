import { porDefinir, type ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Vaxen.
 *
 * BORRADOR: portada, secciones, proceso, preguntas y SEO son una propuesta basada en la
 * definición de la marca. Fernando los ajusta. Productos y servicios: POR DEFINIR.
 *
 * Para publicar una oferta: rellena sus textos, pon un precio ("cotizar" o "desde") y
 * cambia `estado` a "publicado". El build valida todo.
 */
export const contenido = {
  marca: "vaxen",
  lema: "Chatbots que convierten conversaciones en prospectos.",

  hero: {
    titulo: "Cada conversación, un prospecto.",
    subtitulo:
      "Chatbots para tu web y WhatsApp que responden con la información de tu negocio, cuidan un tope de gasto y te entregan los datos de quien quiere comprar.",
  },

  secciones: {
    productos: {
      titulo: "Chatbots listos para conversar",
      descripcion: "Ofertas definidas para tener tu chatbot en la web o en WhatsApp.",
    },
    servicios: {
      titulo: "Un chatbot a la medida de tu negocio",
      descripcion: "Cuando tu caso necesita algo que no está en un paquete.",
    },
    proceso: { titulo: "De tu información a tu chatbot" },
    preguntas: { titulo: "Lo que suelen preguntarme" },
    cierre: { titulo: "¿Cuántas conversaciones se te escapan hoy?" },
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
      descripcion:
        "Me cuentas qué preguntan tus clientes y qué datos necesitas de quien quiere comprar.",
    },
    {
      titulo: "Armamos su base de conocimiento",
      descripcion: "Reunimos la información de tu negocio con la que el chatbot va a responder.",
    },
    {
      titulo: "Lo conectamos",
      descripcion:
        "Lo instalamos en tu web o en WhatsApp, con su tope de gasto, y empiezas a recibir prospectos.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato Vaxen?",
      respuesta:
        "Me escribes por el formulario, WhatsApp o correo. Conversamos sobre tu negocio y te envío una propuesta. Si avanzamos, recibes un enlace de pago seguro: en esta web no pagas nada.",
    },
    {
      pregunta: "¿Qué sabe el chatbot?",
      respuesta:
        "Lo que le enseñamos: una base de conocimiento propia con la información de tu negocio.",
    },
    {
      pregunta: "¿Puede gastar de más?",
      respuesta: "No. Cada chatbot tiene un tope de gasto que no puede superar.",
    },
    { pregunta: "¿Dónde funciona?", respuesta: "En tu web y en WhatsApp." },
  ],

  seo: {
    titulo: "Vaxen · Chatbots para web y WhatsApp que generan prospectos",
    descripcion:
      "Vaxen crea chatbots para tu web y WhatsApp con base de conocimiento propia y tope de gasto, que convierten conversaciones en prospectos.",
  },
} satisfies ContenidoMarcaEntrada;
