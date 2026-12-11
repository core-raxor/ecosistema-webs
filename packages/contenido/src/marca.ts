import { z } from "zod";
import { EsquemaMarcaDeVenta, Texto } from "./esquemas-base";
import { Hero, Paso, Pregunta, Seo } from "./comun";
import { Producto, Servicio, listaDe } from "./oferta";

/**
 * Referencia descriptiva opcional ("estilo Jarvis", "tipo Ultron").
 * Siempre secundaria: nunca es el nombre del producto ni aparece sola.
 * Debe empezar con "estilo" o "tipo", y no puede mencionar a Marvel.
 */
export const Referencia = Texto.max(40)
  .regex(/^(estilo|tipo) /i, 'debe empezar con "estilo" o "tipo" (p. ej. "estilo Jarvis")')
  .refine((t) => !/marvel/i.test(t), "no se puede mencionar a Marvel");

/** Títulos de las secciones de la portada (cada marca les da su voz). */
export const TextosSecciones = z.object({
  productos: z.object({ titulo: Texto.max(80), descripcion: Texto.max(200) }),
  servicios: z.object({ titulo: Texto.max(80), descripcion: Texto.max(200) }),
  proceso: z.object({ titulo: Texto.max(80) }),
  preguntas: z.object({ titulo: Texto.max(80) }),
  cierre: z.object({ titulo: Texto.max(100) }),
});
export type TextosSecciones = z.infer<typeof TextosSecciones>;

/** Contenido de una de las 6 webs de venta. */
export const ContenidoMarca = z.object({
  marca: EsquemaMarcaDeVenta,
  referencia: Referencia.optional(),
  /** Frase corta bajo el nombre. */
  lema: Texto.max(120),
  hero: Hero,
  secciones: TextosSecciones,
  productos: listaDe(Producto),
  servicios: listaDe(Servicio),
  proceso: z.array(Paso).max(6),
  preguntas: z.array(Pregunta).max(12),
  seo: Seo,
});
export type ContenidoMarca = z.infer<typeof ContenidoMarca>;
export type ContenidoMarcaEntrada = z.input<typeof ContenidoMarca>;
