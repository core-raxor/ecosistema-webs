import { POR_DEFINIR, esPorDefinir } from "@ecosistema/contenido";
import { cx } from "./utilidades";

/** Quita el prefijo "POR DEFINIR:" y deja la pista ("nombre del producto"). */
export function pistaPorDefinir(texto: string): string {
  return texto.replace(new RegExp(`^\\s*${POR_DEFINIR}:?\\s*`), "");
}

/**
 * Muestra un texto del contenido. Si es un marcador POR DEFINIR, lo muestra como
 * hueco señalado ([pista]) para que se vea claramente qué falta.
 */
export function TextoContenido({ texto, className }: { texto: string; className?: string }) {
  if (!esPorDefinir(texto)) return <span className={className}>{texto}</span>;
  return (
    <span className={cx("text-por-definir/90 italic", className)}>[{pistaPorDefinir(texto)}]</span>
  );
}
