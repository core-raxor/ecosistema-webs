import { esPorDefinir, pistaPorDefinir } from "@ecosistema/contenido/cliente";
import { cx } from "./utilidades";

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
