import { z } from "zod";
import { EsquemaMarcaDeVenta, Slug, Texto } from "./esquemas-base";
import { Hero, Pregunta, Seo } from "./comun";
import { EstadoOferta, Mentoria, Servicio, listaDe } from "./oferta";
import { contienePorDefinir } from "./texto";

export const Caso = z
  .object({
    slug: Slug,
    titulo: Texto.max(100),
    /** Marca del ecosistema con la que se resolvió, si aplica. */
    marca: EsquemaMarcaDeVenta.optional(),
    problema: Texto.max(600),
    solucion: Texto.max(1200),
    resultado: Texto.max(600),
    estado: EstadoOferta,
  })
  .refine((c) => c.estado !== "publicado" || !contienePorDefinir(c), {
    message: 'Un caso "publicado" no puede tener textos POR DEFINIR.',
  });
export type Caso = z.infer<typeof Caso>;

/** Cursos: ocultos hasta que exista al menos uno y su plataforma. */
export const Cursos = z.discriminatedUnion("estado", [
  z.object({ estado: z.literal("oculto") }),
  z.object({
    estado: z.literal("activo"),
    descripcion: Texto.max(600),
    plataforma: Texto.max(60),
    enlace: z.url(),
  }),
]);
export type Cursos = z.infer<typeof Cursos>;

/** Grupo privado de cobro mensual: oculto hasta lanzarlo. El enlace de acceso nunca va en la web. */
export const Comunidad = z.discriminatedUnion("estado", [
  z.object({ estado: z.literal("oculto") }),
  z.object({
    estado: z.literal("activo"),
    descripcion: Texto.max(600),
    plataforma: Texto.max(60),
    precioMensual: z.object({ monto: z.number().positive(), moneda: z.literal("USD") }),
    /** Página pública de suscripción o de pago, nunca la invitación directa al grupo. */
    enlaceSuscripcion: z.url(),
  }),
]);
export type Comunidad = z.infer<typeof Comunidad>;

/** Contenido de la web personal. */
export const ContenidoKyrexis = z.object({
  marca: z.literal("kyrexis"),
  lema: Texto.max(120),
  hero: Hero,
  sobreMi: z.object({
    titular: Texto.max(120),
    parrafos: z.array(Texto.max(1200)).min(1),
  }),
  /** Vacío = la sección no se muestra. */
  casos: listaDe(Caso),
  mentorias: listaDe(Mentoria),
  serviciosEspecializados: listaDe(Servicio),
  cursos: Cursos,
  comunidad: Comunidad,
  preguntas: z.array(Pregunta).max(12),
  seo: Seo,
});
export type ContenidoKyrexis = z.infer<typeof ContenidoKyrexis>;
export type ContenidoKyrexisEntrada = z.input<typeof ContenidoKyrexis>;
