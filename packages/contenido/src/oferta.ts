import { z } from "zod";
import { Slug, Texto } from "./esquemas-base";
import { contienePorDefinir, sinSlugsRepetidos } from "./texto";

/** Cómo se presenta el precio. No hay pagos dentro de las webs: todo se cierra por contacto. */
export const Precio = z.discriminatedUnion("tipo", [
  /** Fernando aún no lo define. No se puede publicar así. */
  z.object({ tipo: z.literal("por-definir") }),
  /** Se cotiza según el caso. */
  z.object({ tipo: z.literal("cotizar") }),
  /** Precio de referencia: "desde 500 USD". */
  z.object({ tipo: z.literal("desde"), monto: z.number().positive(), moneda: z.literal("USD") }),
]);
export type Precio = z.infer<typeof Precio>;

export const EstadoOferta = z.enum(["borrador", "publicado"]);
export type EstadoOferta = z.infer<typeof EstadoOferta>;

const camposDeOferta = {
  slug: Slug,
  nombre: Texto.max(80),
  /** Una frase para la tarjeta. */
  resumen: Texto.max(200),
  descripcion: Texto.max(2000),
  incluye: z.array(Texto.max(160)).min(1, "indica al menos una cosa que incluye"),
  paraQuien: Texto.max(300).optional(),
  plazo: Texto.max(80).optional(),
  precio: Precio,
  /** Ocupa la celda grande del bento. */
  destacado: z.boolean().default(false),
  /** Posición en la lista (menor primero). */
  orden: z.number().int().nonnegative(),
  estado: EstadoOferta,
};

/** Una oferta "publicado" no puede tener marcadores ni precio por definir. */
function publicableSiPublicada(o: { estado: EstadoOferta; precio: Precio }): boolean {
  if (o.estado !== "publicado") return true;
  return o.precio.tipo !== "por-definir" && !contienePorDefinir(o);
}
const mensajePublicable = {
  message:
    'Una oferta "publicado" no puede tener textos POR DEFINIR ni precio "por-definir". Déjala en "borrador".',
};

export const Producto = z
  .object({ ...camposDeOferta, tipo: z.literal("producto") })
  .refine(publicableSiPublicada, mensajePublicable);
export type Producto = z.infer<typeof Producto>;

export const Servicio = z
  .object({ ...camposDeOferta, tipo: z.literal("servicio") })
  .refine(publicableSiPublicada, mensajePublicable);
export type Servicio = z.infer<typeof Servicio>;

/** Mentorías y asesorías de Kyrexis. */
export const Mentoria = z
  .object({ ...camposDeOferta, tipo: z.literal("mentoria") })
  .refine(publicableSiPublicada, mensajePublicable);
export type Mentoria = z.infer<typeof Mentoria>;

export type Oferta = Producto | Servicio | Mentoria;

/** Lista de ofertas con `slug` únicos. */
export function listaDe<T extends z.ZodType<{ slug: string }>>(esquema: T) {
  return z
    .array(esquema)
    .refine(sinSlugsRepetidos, { message: "hay dos ofertas con el mismo slug" });
}
