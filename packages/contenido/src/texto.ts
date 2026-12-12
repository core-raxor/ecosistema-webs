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

/** Exige que los `slug` de una lista no se repitan. */
export function sinSlugsRepetidos<T extends { slug: string }>(lista: readonly T[]): boolean {
  return new Set(lista.map((x) => x.slug)).size === lista.length;
}

/** Quita el prefijo "POR DEFINIR:" y deja la pista ("nombre del producto"). */
export function pistaPorDefinir(texto: string): string {
  return texto.replace(new RegExp(`^\\s*${POR_DEFINIR}:?\\s*`), "");
}

/** Texto plano para mostrar (p. ej. en un <option>): los marcadores se ven como "[pista]". */
export function textoParaMostrar(texto: string): string {
  return esPorDefinir(texto) ? `[${pistaPorDefinir(texto)}]` : texto;
}
