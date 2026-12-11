import { z } from "zod";
import { Texto } from "./esquemas-base";

export const Hero = z.object({
  titulo: Texto.max(90),
  subtitulo: Texto.max(240),
});
export type Hero = z.infer<typeof Hero>;

export const Paso = z.object({
  titulo: Texto.max(60),
  descripcion: Texto.max(300),
});
export type Paso = z.infer<typeof Paso>;

export const Pregunta = z.object({
  pregunta: Texto.max(160),
  respuesta: Texto.max(1200),
});
export type Pregunta = z.infer<typeof Pregunta>;

/** Lo que leen Google y los asistentes de IA. Límites para que no se corte en los resultados. */
export const Seo = z.object({
  titulo: Texto.max(70),
  descripcion: Texto.max(170),
});
export type Seo = z.infer<typeof Seo>;
