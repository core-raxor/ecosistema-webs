import { contienePorDefinir, esPorDefinir } from "./texto";

/**
 * Cuándo se ven los borradores y los marcadores POR DEFINIR.
 *
 * Por seguridad, la regla es al revés: se muestran SOLO cuando el entorno dice
 * explícitamente que es desarrollo o vista previa. Cualquier otro caso (incluida una
 * variable olvidada en un hosting nuevo) se trata como producción y los oculta.
 */
export function mostrarBorradores(entorno: Readonly<Record<string, string | undefined>>): boolean {
  if (entorno.ENTORNO)
    return entorno.ENTORNO === "desarrollo" || entorno.ENTORNO === "vista-previa";
  if (entorno.VERCEL_ENV)
    return entorno.VERCEL_ENV === "preview" || entorno.VERCEL_ENV === "development";
  return entorno.NODE_ENV === "development";
}

type ConEstado = { estado: string; orden?: number };

/** Ofertas o casos que se muestran, ordenados. En producción, solo los "publicado". */
export function visibles<T extends ConEstado>(
  lista: readonly T[],
  opciones: { mostrarBorradores: boolean },
): T[] {
  return lista
    .filter((x) => opciones.mostrarBorradores || x.estado === "publicado")
    .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
}

/** ¿Debe llevar la etiqueta "POR DEFINIR"? */
export function llevaEtiquetaPorDefinir(valor: unknown): boolean {
  return contienePorDefinir(valor);
}

/**
 * Rutas de los textos POR DEFINIR que se verían en producción. Se saltan los objetos en
 * "borrador" u "oculto", porque en producción no se muestran.
 * Las apps lo llaman al compilar en producción: si la lista no está vacía, el build falla.
 */
export function textosPorDefinirVisibles(valor: unknown, ruta = ""): string[] {
  if (typeof valor === "string") return esPorDefinir(valor) ? [ruta || "(raíz)"] : [];
  if (Array.isArray(valor)) {
    return valor.flatMap((v, i) => textosPorDefinirVisibles(v, `${ruta}[${i}]`));
  }
  if (valor !== null && typeof valor === "object") {
    const estado = (valor as { estado?: unknown }).estado;
    if (estado === "borrador" || estado === "oculto") return [];
    return Object.entries(valor).flatMap(([clave, v]) =>
      textosPorDefinirVisibles(v, ruta ? `${ruta}.${clave}` : clave),
    );
  }
  return [];
}

/** Lanza un error claro si hay textos POR DEFINIR que llegarían a producción. */
export function asegurarPublicable(nombre: string, contenido: unknown): void {
  const pendientes = textosPorDefinirVisibles(contenido);
  if (pendientes.length > 0) {
    throw new Error(
      `[contenido] ${nombre} tiene textos POR DEFINIR que se verían en producción:\n` +
        pendientes.map((r) => `  - ${r}`).join("\n"),
    );
  }
}
