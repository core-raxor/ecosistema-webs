import { z } from "zod";

/**
 * Marcador para contenido que Fernando todavía no ha dado.
 * Todo texto que empiece así se muestra con la etiqueta "POR DEFINIR" en desarrollo
 * y vista previa, e impide publicar la oferta que lo contiene.
 */
export const POR_DEFINIR = "POR DEFINIR";

/** Escribe un marcador con una pista de lo que falta: `porDefinir("nombre del producto")`. */
export function porDefinir(pista: string): string {
  return `${POR_DEFINIR}: ${pista}`;
}

export function esPorDefinir(texto: string): boolean {
  return texto.trimStart().startsWith(POR_DEFINIR);
}

/** ¿Hay algún marcador en cualquier texto dentro de este valor? */
export function contienePorDefinir(valor: unknown): boolean {
  if (typeof valor === "string") return esPorDefinir(valor);
  if (Array.isArray(valor)) return valor.some(contienePorDefinir);
  if (valor !== null && typeof valor === "object") {
    return Object.values(valor).some(contienePorDefinir);
  }
  return false;
}

/** Texto no vacío, sin espacios sobrantes. */
export const Texto = z.string().trim().min(1, "no puede estar vacío");

/** Identificador para URLs: minúsculas, números y guiones. */
export const Slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "solo minúsculas, números y guiones (kebab-case)");

/** Exige que los `slug` de una lista no se repitan. */
export function sinSlugsRepetidos<T extends { slug: string }>(lista: readonly T[]): boolean {
  return new Set(lista.map((x) => x.slug)).size === lista.length;
}
