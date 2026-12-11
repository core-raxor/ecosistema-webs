import { porDefinir, type ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Nixen.
 *
 * BORRADOR: portada, secciones, proceso, preguntas y SEO son una propuesta basada en la
 * definición de la marca. Fernando los ajusta. Productos y servicios: POR DEFINIR.
 *
 * Para publicar una oferta: rellena sus textos, pon un precio ("cotizar" o "desde") y
 * cambia `estado` a "publicado". El build valida todo.
 */
export const contenido = {
  marca: "nixen",
  referencia: "tipo Ultron",
  lema: "Agentes de IA que trabajan por departamento.",

  hero: {
    titulo: "Un agente de IA por departamento. Tú ves todo lo que hace.",
    subtitulo:
      "Ventas, finanzas, atención al cliente: cada agente tiene su objetivo, sus herramientas, un tope de gasto y un registro de cada acción. Todos visibles en una oficina.",
  },

  secciones: {
    productos: {
      titulo: "Agentes listos para trabajar",
      descripcion: "Ofertas definidas para poner agentes a trabajar en tu negocio.",
    },
    servicios: {
      titulo: "Agentes a la medida de tu equipo",
      descripcion: "Cuando un departamento necesita un agente que no está en un paquete.",
    },
    proceso: { titulo: "De la conversación a la oficina" },
    preguntas: { titulo: "Lo que suelen preguntarme" },
    cierre: { titulo: "¿Qué departamento quieres que trabaje solo?" },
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
        "Me cuentas qué departamentos quieres apoyar y qué trabajo se repite en cada uno.",
    },
    {
      titulo: "Definimos a cada agente",
      descripcion:
        "Su objetivo, las herramientas que puede usar y el tope de gasto que no puede pasar.",
    },
    {
      titulo: "Los ponemos a trabajar",
      descripcion:
        "Cada agente empieza en su departamento y tú ves su actividad y su registro en la oficina.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato Nixen?",
      respuesta:
        "Me escribes por el formulario, WhatsApp o correo. Conversamos sobre tu negocio y te envío una propuesta. Si avanzamos, recibes un enlace de pago seguro: en esta web no pagas nada.",
    },
    {
      pregunta: "¿Puedo controlar cuánto gasta cada agente?",
      respuesta: "Sí. Cada agente tiene un tope de gasto definido que no puede superar.",
    },
    {
      pregunta: "¿Cómo sé qué hizo un agente?",
      respuesta:
        "Cada acción queda en su registro, y puedes ver a todos los agentes trabajando en la oficina.",
    },
    {
      pregunta: "¿Qué significa «tipo Ultron»?",
      respuesta:
        "Es solo una referencia para explicar rápido la idea: agentes de inteligencia artificial que trabajan por su cuenta. El producto se llama Nixen.",
    },
  ],

  seo: {
    titulo: "Nixen · Agentes de IA por departamento para tu negocio",
    descripcion:
      "Nixen: agentes de IA tipo Ultron, uno por departamento, con objetivo, herramientas, tope de gasto y registro de cada acción.",
  },
} satisfies ContenidoMarcaEntrada;
