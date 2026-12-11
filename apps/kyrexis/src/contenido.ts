import { porDefinir, type ContenidoKyrexisEntrada } from "@ecosistema/contenido";

/**
 * Contenido de Kyrexis, la marca personal de Fernando.
 *
 * BORRADOR: portada, "sobre mí", preguntas y SEO son una propuesta. No se inventan logros,
 * cifras ni casos: lo que falta va como POR DEFINIR y lo escribe Fernando.
 *
 * - Casos: la sección no se muestra mientras la lista esté vacía.
 * - Cursos y comunidad: ocultos (fuera del menú y del mapa del sitio) hasta que existan.
 * - Para publicar una mentoría o servicio: rellena sus textos, pon un precio ("cotizar" o
 *   "desde") y cambia `estado` a "publicado". El build valida todo.
 */
export const contenido = {
  marca: "kyrexis",
  lema: "Tecnología con criterio, para negocios reales.",

  hero: {
    titulo: "Tecnología con criterio, para negocios reales.",
    subtitulo:
      "Soy Fernando Paredes Torres. Creo sistemas de IA, webs y apps para negocios, y acompaño a quienes quieren aprender a usarlos bien.",
  },

  sobreMi: {
    titular: "Hablas directamente conmigo.",
    parrafos: [
      "Soy Fernando Paredes Torres. Trabajo desde Guayaquil, Ecuador, y construyo las seis marcas de este ecosistema: un sistema operativo de negocio, agentes de IA, chatbots, dashboards, webs y apps.",
      porDefinir("tu historia: cómo empezaste y qué te llevó a construir este ecosistema"),
      "Cuando trabajamos juntos no hablas con un equipo de ventas: hablas conmigo. Te escucho, te digo qué creo que te conviene y, si avanzamos, te acompaño en el proceso.",
    ],
  },

  casos: [],

  mentorias: [
    {
      tipo: "mentoria",
      slug: "mentoria-1",
      nombre: porDefinir("nombre de la mentoría principal"),
      resumen: porDefinir("una frase que diga para quién es y qué logra"),
      descripcion: porDefinir("descripción completa de la mentoría"),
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
      tipo: "mentoria",
      slug: "mentoria-2",
      nombre: porDefinir("nombre de la capacitación para equipos"),
      resumen: porDefinir("una frase que diga para quién es y qué logra"),
      descripcion: porDefinir("descripción completa"),
      incluye: [porDefinir("qué incluye 1"), porDefinir("qué incluye 2")],
      precio: { tipo: "por-definir" },
      orden: 2,
      estado: "borrador",
    },
  ],

  serviciosEspecializados: [
    {
      tipo: "servicio",
      slug: "servicio-1",
      nombre: porDefinir("nombre del servicio especializado 1"),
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
      nombre: porDefinir("nombre del servicio especializado 2"),
      resumen: porDefinir("una frase que diga qué resuelve"),
      descripcion: porDefinir("descripción completa del servicio"),
      incluye: [porDefinir("qué incluye 1"), porDefinir("qué incluye 2")],
      precio: { tipo: "por-definir" },
      orden: 2,
      estado: "borrador",
    },
  ],

  cursos: { estado: "oculto" },
  comunidad: { estado: "oculto" },

  preguntas: [
    {
      pregunta: "¿Cómo empezamos?",
      respuesta:
        "Me escribes por el formulario, WhatsApp o correo, conversamos sobre lo que necesitas y te envío una propuesta. Si avanzamos, recibes un enlace de pago seguro: en esta web no pagas nada.",
    },
    {
      pregunta: "¿Las mentorías son individuales o para equipos?",
      respuesta:
        "Puedes pedir una mentoría uno a uno, una capacitación para tu equipo o una asesoría puntual.",
    },
    {
      pregunta: "¿Qué relación hay entre Kyrexis y las otras marcas?",
      respuesta:
        "Kyrexis es mi marca personal. Desde aquí construyo las seis marcas del ecosistema, cada una enfocada en un tipo de solución.",
    },
  ],

  seo: {
    titulo: "Fernando Paredes Torres · Mentorías y servicios de IA",
    descripcion:
      "Fernando Paredes Torres, creador del ecosistema Kyrexis: mentorías, capacitación y servicios especializados en IA, webs y apps para negocios.",
  },
} satisfies ContenidoKyrexisEntrada;
