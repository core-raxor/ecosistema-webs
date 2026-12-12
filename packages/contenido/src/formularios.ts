import { type Marca } from "./marcas";

/**
 * Definición de los formularios de las 7 webs. La usan la interfaz (para dibujar los campos)
 * y el servidor (para validar). Los nombres de campo van en snake_case, como exige el contrato
 * del núcleo: `campos: { snake_case: string|number|boolean }`, ≤ 50 campos, textos ≤ 5000.
 */

export const FORMULARIOS = [
  "producto",
  "cotizacion",
  "mentoria",
  "servicio-especializado",
  "contacto",
] as const;
export type IdFormulario = (typeof FORMULARIOS)[number];

export type Opcion = { valor: string; etiqueta: string };

/** De qué lista del contenido salen las opciones de un campo `oferta`. */
export type OrigenOferta = "productos" | "servicios" | "mentorias" | "serviciosEspecializados";

type CampoBase = {
  /** snake_case: es la clave que recibe el núcleo. */
  nombre: string;
  etiqueta: string;
  requerido: boolean;
  ayuda?: string;
  /** Valor de `autocomplete` del navegador. */
  autocompletar?: string;
};

export type Campo =
  | (CampoBase & { tipo: "texto" | "correo" | "telefono"; max: number })
  | (CampoBase & { tipo: "area"; max: number })
  | (CampoBase & { tipo: "seleccion"; opciones: readonly Opcion[] })
  /** Se llena con las ofertas visibles de la marca; puede venir ya marcada desde una tarjeta. */
  | (CampoBase & { tipo: "oferta"; origen: OrigenOferta });

export type DefinicionFormulario = {
  id: IdFormulario;
  titulo: string;
  boton: string;
  campos: readonly Campo[];
};

/** Nombre del campo trampa antispam. Va oculto; nunca se envía al núcleo. */
export const CAMPO_TRAMPA = "sitio_web";

const PLAZOS: readonly Opcion[] = [
  { valor: "lo-antes-posible", etiqueta: "Lo antes posible" },
  { valor: "este-mes", etiqueta: "Este mes" },
  { valor: "proximos-3-meses", etiqueta: "En los próximos 3 meses" },
  { valor: "solo-explorando", etiqueta: "Solo estoy explorando" },
];

/** Campos que llevan todos los formularios. */
export const CAMPOS_BASE: readonly Campo[] = [
  {
    nombre: "nombre",
    etiqueta: "Nombre",
    tipo: "texto",
    max: 120,
    requerido: true,
    autocompletar: "name",
  },
  {
    nombre: "whatsapp",
    etiqueta: "WhatsApp",
    tipo: "telefono",
    max: 30,
    requerido: true,
    ayuda: "Con código de país, por ejemplo +593 99 123 4567.",
    autocompletar: "tel",
  },
  {
    nombre: "correo",
    etiqueta: "Correo",
    tipo: "correo",
    max: 200,
    requerido: true,
    autocompletar: "email",
  },
  {
    nombre: "pais",
    etiqueta: "País",
    tipo: "texto",
    max: 80,
    requerido: true,
    autocompletar: "country-name",
  },
  {
    nombre: "contacto_preferido",
    etiqueta: "¿Cómo prefieres que te contacte?",
    tipo: "seleccion",
    requerido: true,
    opciones: [
      { valor: "whatsapp", etiqueta: "WhatsApp" },
      { valor: "correo", etiqueta: "Correo" },
    ],
  },
];

const empresa: Campo = {
  nombre: "empresa",
  etiqueta: "Empresa o negocio",
  tipo: "texto",
  max: 120,
  requerido: false,
  autocompletar: "organization",
};

/** Mientras Fernando no defina rangos de presupuesto, es texto libre y opcional. */
const presupuesto: Campo = {
  nombre: "presupuesto",
  etiqueta: "¿Tienes un presupuesto en mente?",
  tipo: "texto",
  max: 120,
  requerido: false,
  ayuda: "Opcional.",
};

const plazo: Campo = {
  nombre: "plazo",
  etiqueta: "¿Para cuándo lo necesitas?",
  tipo: "seleccion",
  requerido: false,
  opciones: PLAZOS,
};

export const DEFINICIONES: Record<IdFormulario, DefinicionFormulario> = {
  producto: {
    id: "producto",
    titulo: "Lo quiero",
    boton: "Enviar solicitud",
    campos: [
      {
        nombre: "producto",
        etiqueta: "Producto",
        tipo: "oferta",
        origen: "productos",
        requerido: true,
      },
      ...CAMPOS_BASE,
      empresa,
      {
        nombre: "objetivo",
        etiqueta: "¿Qué quieres lograr?",
        tipo: "area",
        max: 2000,
        requerido: true,
      },
      { ...plazo, nombre: "para_cuando" },
    ],
  },
  cotizacion: {
    id: "cotizacion",
    titulo: "Cotizar",
    boton: "Pedir cotización",
    campos: [
      {
        nombre: "servicio",
        etiqueta: "Servicio",
        tipo: "oferta",
        origen: "servicios",
        requerido: true,
      },
      ...CAMPOS_BASE,
      empresa,
      {
        nombre: "descripcion",
        etiqueta: "Cuéntame tu proyecto",
        tipo: "area",
        max: 5000,
        requerido: true,
      },
      presupuesto,
      plazo,
    ],
  },
  mentoria: {
    id: "mentoria",
    titulo: "Mentorías",
    boton: "Enviar solicitud",
    campos: [
      {
        nombre: "modalidad",
        etiqueta: "¿Qué buscas?",
        tipo: "seleccion",
        requerido: true,
        opciones: [
          { valor: "uno-a-uno", etiqueta: "Mentoría uno a uno" },
          { valor: "equipo", etiqueta: "Capacitación para mi equipo" },
          { valor: "asesoria", etiqueta: "Asesoría puntual" },
        ],
      },
      ...CAMPOS_BASE,
      {
        nombre: "tema",
        etiqueta: "¿Sobre qué tema?",
        tipo: "area",
        max: 2000,
        requerido: true,
      },
      {
        nombre: "nivel",
        etiqueta: "Tu nivel actual en el tema",
        tipo: "seleccion",
        requerido: false,
        opciones: [
          { valor: "empezando", etiqueta: "Estoy empezando" },
          { valor: "intermedio", etiqueta: "Intermedio" },
          { valor: "avanzado", etiqueta: "Avanzado" },
        ],
      },
      {
        nombre: "tamano_equipo",
        etiqueta: "Si es para un equipo, ¿cuántas personas?",
        tipo: "texto",
        max: 40,
        requerido: false,
      },
    ],
  },
  "servicio-especializado": {
    id: "servicio-especializado",
    titulo: "Cotizar",
    boton: "Pedir cotización",
    campos: [
      {
        nombre: "servicio",
        etiqueta: "Servicio",
        tipo: "oferta",
        origen: "serviciosEspecializados",
        requerido: true,
      },
      ...CAMPOS_BASE,
      empresa,
      {
        nombre: "descripcion",
        etiqueta: "Cuéntame tu proyecto",
        tipo: "area",
        max: 5000,
        requerido: true,
      },
      presupuesto,
      plazo,
    ],
  },
  contacto: {
    id: "contacto",
    titulo: "Contacto",
    boton: "Enviar mensaje",
    campos: [
      ...CAMPOS_BASE,
      { nombre: "mensaje", etiqueta: "Mensaje", tipo: "area", max: 5000, requerido: true },
    ],
  },
};

/** Qué formularios tiene cada web. */
export function formulariosDeMarca(marca: Marca): readonly IdFormulario[] {
  return marca === "kyrexis"
    ? ["mentoria", "servicio-especializado", "contacto"]
    : ["producto", "cotizacion", "contacto"];
}
