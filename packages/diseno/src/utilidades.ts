import type { CSSProperties } from "react";

/** Posición en una entrada escalonada (la usa el CSS de `[data-revelar]`). */
export function orden(i: number): CSSProperties {
  return { "--orden": i } as CSSProperties;
}

/** Une clases condicionales sin dependencias. */
export function cx(...clases: (string | false | null | undefined)[]): string {
  return clases.filter(Boolean).join(" ");
}
