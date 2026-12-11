import { porDefinir, type ContenidoMarcaEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Ixera.
 *
 * BORRADOR: los textos de portada, proceso, preguntas y SEO son una propuesta basada en la
 * definición de la marca ("sistema operativo de negocio: asistente por voz, HUD 3D en tiempo
 * real, informes con cifras y fuente, y automatizaciones; se instala para el cliente").
 * Fernando los ajusta. Productos y servicios: POR DEFINIR (no se inventan).
 *
 * Para publicar un producto: rellena sus textos, pon un precio ("cotizar" o "desde") y
 * cambia `estado` a "publicado". El build valida todo.
 */
export const contenido = {
  marca: "ixera",
  referencia: "estilo Jarvis",
  lema: "El sistema operativo de tu negocio.",

  hero: {
    titulo: "Pregúntale a tu negocio. Ixera responde con cifras y fuente.",
    subtitulo:
      "Asistente por voz, panel 3D en tiempo real, informes verificables y automatizaciones. Un sistema operativo de negocio que instalamos para ti.",
  },

  secciones: {
    productos: {
      titulo: "Ixera, listo para instalar",
      descripcion: "Ofertas definidas para empezar a usar Ixera en tu negocio.",
    },
    servicios: {
      titulo: "Hecho a la medida de tu operación",
      descripcion: "Cuando tu negocio necesita algo que no está en un paquete.",
    },
    proceso: { titulo: "De la conversación a la instalación" },
    preguntas: { titulo: "Lo que suelen preguntarme" },
    cierre: { titulo: "¿Qué te gustaría preguntarle a tu negocio?" },
  },

  productos: [
    {
      tipo: "producto",
      slug: "producto-1",
      nombre: porDefinir("nombre del producto principal"),
      resumen: porDefinir("una frase que diga qué resuelve"),
      descripcion: porDefinir("descripción completa del producto"),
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
      descripcion: porDefinir("descripción completa del producto"),
      incluye: [porDefinir("qué incluye 1"), porDefinir("qué incluye 2")],
      precio: { tipo: "por-definir" },
      orden: 2,
      estado: "borrador",
    },
    {
      tipo: "producto",
      slug: "producto-3",
      nombre: porDefinir("nombre del producto 3"),
      resumen: porDefinir("una frase que diga qué resuelve"),
      descripcion: porDefinir("descripción completa del producto"),
      incluye: [porDefinir("qué incluye 1"), porDefinir("qué incluye 2")],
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
      descripcion: porDefinir("descripción completa del servicio"),
      incluye: [porDefinir("qué incluye 1"), porDefinir("qué incluye 2")],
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
      descripcion: porDefinir("descripción completa del servicio"),
      incluye: [porDefinir("qué incluye 1"), porDefinir("qué incluye 2")],
      precio: { tipo: "por-definir" },
      orden: 2,
      estado: "borrador",
    },
  ],

  proceso: [
    {
      titulo: "Conversamos",
      descripcion:
        "Me cuentas cómo funciona tu negocio y qué decisiones quieres tomar con datos en la mano.",
    },
    {
      titulo: "Diseñamos tu instalación",
      descripcion:
        "Definimos juntos qué fuentes de información se conectan, qué informes necesitas y qué tareas se automatizan.",
    },
    {
      titulo: "Instalamos Ixera",
      descripcion:
        "Lo dejamos funcionando para ti y tu equipo. Tú solo preguntas; Ixera responde con la cifra y de dónde sale.",
    },
  ],

  preguntas: [
    {
      pregunta: "¿Cómo contrato Ixera?",
      respuesta:
        "Me escribes por el formulario, WhatsApp o correo. Conversamos sobre tu negocio y te envío una propuesta. Si avanzamos, recibes un enlace de pago seguro: en esta web no pagas nada.",
    },
    {
      pregunta: "¿De dónde salen las cifras de los informes?",
      respuesta:
        "De las fuentes de información de tu negocio que conectemos. Cada cifra indica su fuente, para que siempre puedas verificarla.",
    },
    {
      pregunta: "¿Necesito saber de tecnología?",
      respuesta:
        "No. Ixera se instala para ti y está pensado para usarse hablando, como con una persona.",
    },
    {
      pregunta: "¿Qué significa «estilo Jarvis»?",
      respuesta:
        "Es solo una referencia para explicar rápido cómo se usa: un asistente al que le hablas y que te muestra la información de tu negocio. El producto se llama Ixera.",
    },
  ],

  seo: {
    titulo: "Ixera · Sistema operativo de negocio con asistente por voz",
    descripcion:
      "Ixera es un sistema operativo de negocio estilo Jarvis: asistente por voz, panel en tiempo real, informes con cifras y fuente, y automatizaciones.",
  },
} satisfies ContenidoMarcaEntrada;
