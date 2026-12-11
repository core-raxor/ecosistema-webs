import { z } from "zod";

/** Las 7 marcas del ecosistema. */
export const MARCAS = ["kyrexis", "ixera", "nixen", "vaxen", "dextor", "raxor", "aelor"] as const;
export const Marca = z.enum(MARCAS);
export type Marca = z.infer<typeof Marca>;

/** Las 6 marcas que venden un modelo de negocio (todas menos la marca personal). */
export const MARCAS_DE_VENTA = ["ixera", "nixen", "vaxen", "dextor", "raxor", "aelor"] as const;
export const MarcaDeVenta = z.enum(MARCAS_DE_VENTA);
export type MarcaDeVenta = z.infer<typeof MarcaDeVenta>;

export type FichaDeMarca = {
  marca: Marca;
  /** Nombre tal como se escribe (el estilo visual puede ponerlo en mayúsculas). */
  nombre: string;
  dominio: string;
  /** Lo que vende, en dos o tres palabras. */
  vende: string;
  /** Una frase que explica qué es. */
  resumen: string;
};

/**
 * Catálogo del ecosistema: lo usan Kyrexis ("qué construyo") y el pie de las 7 webs.
 * Los textos salen de la definición de cada marca dada por Fernando; no son textos de venta.
 */
export const ECOSISTEMA: Record<Marca, FichaDeMarca> = {
  kyrexis: {
    marca: "kyrexis",
    nombre: "Kyrexis",
    dominio: "kyrexis.co",
    vende: "Marca personal",
    resumen: "La marca personal de Fernando Paredes Torres, creador del ecosistema.",
  },
  ixera: {
    marca: "ixera",
    nombre: "Ixera",
    dominio: "ixera.co",
    vende: "Sistema operativo de negocio",
    resumen:
      "Un sistema operativo de negocio con asistente por voz, panel en tiempo real, informes con cifras y fuente, y automatizaciones.",
  },
  nixen: {
    marca: "nixen",
    nombre: "Nixen",
    dominio: "nixen.co",
    vende: "Capa de agentes",
    resumen:
      "Agentes de IA por departamento, cada uno con objetivo, herramientas, tope de gasto y registro.",
  },
  vaxen: {
    marca: "vaxen",
    nombre: "Vaxen",
    dominio: "vaxen.co",
    vende: "Chatbots",
    resumen:
      "Chatbots para webs y WhatsApp con base de conocimiento propia y tope de gasto, que convierten conversaciones en prospectos.",
  },
  dextor: {
    marca: "dextor",
    nombre: "Dextor",
    dominio: "dextor.co",
    vende: "Dashboards",
    resumen: "Paneles de datos de negocio en tiempo real.",
  },
  raxor: {
    marca: "raxor",
    nombre: "Raxor",
    dominio: "raxor.co",
    vende: "Webs",
    resumen: "Diseño y desarrollo de webs premium que venden.",
  },
  aelor: {
    marca: "aelor",
    nombre: "Aelor",
    dominio: "aelor.co",
    vende: "Apps",
    resumen: "Desarrollo de aplicaciones a medida.",
  },
};
