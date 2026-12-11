import { porDefinir, type ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Aelor.
 *
 * BORRADOR: portada, secciones, proceso, preguntas y SEO son una propuesta basada en la
 * definición de la marca. Fernando los ajusta. Productos y servicios: POR DEFINIR.
 *
 * Para publicar una oferta: rellena sus textos, pon un precio ("cotizar" o "desde") y
 * cambia `estado` a "publicado". El build valida todo.
 */
export const contenido = {
  marca: "aelor",
  lema: "Aplicaciones a la medida de tu negocio.",

  hero: {
    titulo: "La app que tu negocio necesita, hecha a medida.",
    subtitulo:
      "Diseñamos y desarrollamos aplicaciones a la medida de cómo trabaja tu equipo y de lo que necesitan tus clientes.",
  },

  secciones: {
    productos: {
      titulo: "Apps listas para tu negocio",
      descripcion: "Ofertas definidas para tener tu aplicación.",
    },
    servicios: {
      titulo: "Desarrollo de apps a medida",
      descripcion: "Cuando tu idea necesita algo que no está en un paquete.",
    },
    proceso: { titulo: "De la idea a tu app" },
    preguntas: { titulo: "Lo que suelen preguntarme" },
    cierre: { titulo: "¿Qué app te está haciendo falta?" },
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
      descripcion: "Me cuentas qué problema quieres resolver y quién va a usar la app.",
    },
    {
      titulo: "Diseñamos la app",
      descripcion: "Definimos las pantallas y cómo se usa, antes de escribir código.",
    },
    {
      titulo: "La desarrollamos y entregamos",
      descripcion: "Construimos la app y te la entregamos funcionando.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato Aelor?",
      respuesta:
        "Me escribes por el formulario, WhatsApp o correo. Conversamos sobre tu idea y te envío una propuesta. Si avanzamos, recibes un enlace de pago seguro: en esta web no pagas nada.",
    },
    {
      pregunta: "¿Para celular, web o ambas?",
      respuesta: "Lo definimos juntos según quién la va a usar y para qué.",
    },
    {
      pregunta: "¿Cuánto tarda?",
      respuesta: "Depende del alcance. Te doy un plazo concreto en la propuesta.",
    },
  ],

  seo: {
    titulo: "Aelor · Desarrollo de aplicaciones a medida",
    descripcion:
      "Aelor diseña y desarrolla aplicaciones a medida, pensadas para cómo trabaja tu equipo y lo que necesitan tus clientes.",
  },
} satisfies ContenidoMarcaEntrada;
