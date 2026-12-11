import { cx } from "./utilidades";

/**
 * Símbolo de Kyrexis: lo comparten las 7 marcas (marca respaldada).
 * Toma el color del texto (`currentColor`).
 */
export function SimboloKyrexis({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cx("size-8 shrink-0", className)}
    >
      <path d="M10 8L18.5 8L24.25 20L15.75 20Z" fill="currentColor" />
      <path d="M15.75 20L24.25 20L30 32L21.5 32Z" fill="currentColor" opacity="0.55" />
      <path d="M30 8L21.5 8L15.75 20L24.25 20Z" fill="currentColor" opacity="0.78" />
      <path d="M24.25 20L15.75 20L10 32L18.5 32Z" fill="currentColor" opacity="0.4" />
    </svg>
  );
}

/** Símbolo + nombre de la marca, con la tipografía de títulos de la marca. */
export function Logotipo({
  nombre,
  className,
  claseNombre,
}: {
  nombre: string;
  className?: string;
  claseNombre?: string;
}) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <SimboloKyrexis className="size-7 text-acento" />
      <span className={cx("font-titulos text-lg leading-none tracking-wide", claseNombre)}>
        {nombre}
      </span>
    </span>
  );
}
