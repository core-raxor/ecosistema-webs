import { porDefinir, type ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Raxor.
 *
 * BORRADOR: portada, secciones, proceso, preguntas y SEO son una propuesta basada en la
 * definición de la marca. Fernando los ajusta. Productos y servicios: POR DEFINIR.
 *
 * Para publicar una oferta: rellena sus textos, pon un precio ("cotizar" o "desde") y
 * cambia `estado` a "publicado". El build valida todo.
 */
export const contenido = {
  marca: "raxor",
  lema: "Webs premium que venden.",

  hero: {
    titulo: "Webs que se ven premium y están hechas para vender.",
    subtitulo:
      "Diseño y desarrollo a medida: rápidas, accesibles y pensadas para que tus visitantes se conviertan en clientes.",
  },

  secciones: {
    productos: {
      titulo: "Webs listas para lanzar",
      descripcion: "Ofertas definidas para tener tu web premium.",
    },
    servicios: {
      titulo: "Diseño y desarrollo a medida",
      descripcion: "Cuando tu proyecto necesita algo que no está en un paquete.",
    },
    proceso: { titulo: "De la idea a tu web publicada" },
    preguntas: { titulo: "Lo que suelen preguntarme" },
    cierre: { titulo: "¿Tu web de hoy te consigue clientes?" },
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
      descripcion: "Me cuentas qué vendes, a quién y qué tiene que lograr tu web.",
    },
    {
      titulo: "Diseñamos",
      descripcion: "Proponemos la estructura y el diseño, pensados primero para el celular.",
    },
    {
      titulo: "Desarrollamos y publicamos",
      descripcion: "La construimos rápida y accesible, y la dejamos en línea.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato Raxor?",
      respuesta:
        "Me escribes por el formulario, WhatsApp o correo. Conversamos sobre tu proyecto y te envío una propuesta. Si avanzamos, recibes un enlace de pago seguro: en esta web no pagas nada.",
    },
    {
      pregunta: "¿Cuánto tarda una web?",
      respuesta: "Depende del alcance. Te doy un plazo concreto en la propuesta.",
    },
    { pregunta: "¿Se verá bien en celular?", respuesta: "Sí. Se diseña primero para el celular." },
  ],

  seo: {
    titulo: "Raxor · Diseño y desarrollo de webs premium que venden",
    descripcion:
      "Raxor diseña y desarrolla webs premium a medida: rápidas, accesibles y pensadas para convertir visitantes en clientes.",
  },
} satisfies ContenidoMarcaEntrada;
