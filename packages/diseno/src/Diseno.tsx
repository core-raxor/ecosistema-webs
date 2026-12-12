import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "./utilidades";

export function Contenedor({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

/** Etiqueta pequeña en monoespaciada (rótulo de sección, estilo HUD sobrio). */
export function Rotulo({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cx(
        "font-mono text-xs font-medium tracking-[0.18em] text-acento uppercase",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Sección con encabezado accesible (aria-labelledby). */
export function Seccion({
  id,
  rotulo,
  titulo,
  descripcion,
  children,
  className,
}: {
  id: string;
  rotulo?: string;
  titulo: string;
  descripcion?: string;
  children: ReactNode;
  className?: string;
}) {
  const idTitulo = `${id}-titulo`;
  return (
    <section
      id={id}
      aria-labelledby={idTitulo}
      className={cx("scroll-mt-24 py-20 sm:py-28", className)}
    >
      <Contenedor>
        <header className="mb-10 max-w-2xl sm:mb-14">
          {rotulo ? <Rotulo className="mb-4">{rotulo}</Rotulo> : null}
          <h2 id={idTitulo} className="text-3xl leading-tight font-semibold sm:text-4xl">
            {titulo}
          </h2>
          {descripcion ? (
            <p className="mt-4 text-base leading-relaxed text-texto-suave sm:text-lg">
              {descripcion}
            </p>
          ) : null}
        </header>
        {children}
      </Contenedor>
    </section>
  );
}

type Variante = "primario" | "secundario" | "fantasma";

const estilosBoton: Record<Variante, string> = {
  primario:
    "bg-acento text-sobre-acento hover:brightness-110 active:brightness-95 shadow-[0_0_0_1px_var(--acento),0_8px_30px_-10px_var(--acento)]",
  secundario: "border border-borde-fuerte text-texto hover:border-acento hover:text-acento",
  fantasma: "text-texto-suave hover:text-texto",
};

const baseBoton =
  "boton group/boton inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-[filter,color,border-color,translate,scale] duration-150 ease-premium hover:-translate-y-px active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";

export function claseBoton(variante: Variante = "primario", extra?: string): string {
  return cx(baseBoton, estilosBoton[variante], extra);
}

/** Enlace con aspecto de botón. Si es externo (http), abre en otra pestaña. */
export function EnlaceBoton({
  href,
  variante = "primario",
  className,
  children,
}: {
  href: string;
  variante?: Variante;
  className?: string;
  children: ReactNode;
}) {
  const clase = claseBoton(variante, className);
  if (/^https?:/.test(href)) {
    return (
      <a href={href} className={clase} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  if (/^(mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={clase}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={clase}>
      {children}
    </Link>
  );
}

/**
 * Etiqueta visible solo en desarrollo y vista previa para contenido pendiente:
 * "Por definir" si falta texto; "Borrador" si está completo pero sin aprobar.
 */
export function EtiquetaPorDefinir({
  className,
  texto = "Por definir",
}: {
  className?: string;
  texto?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border border-por-definir/40 bg-por-definir/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-por-definir uppercase",
        className,
      )}
    >
      {texto}
    </span>
  );
}
