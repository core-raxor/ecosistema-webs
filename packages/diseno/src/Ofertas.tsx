import type { Oferta, Precio } from "@ecosistema/contenido";
import { llevaEtiquetaPorDefinir } from "@ecosistema/contenido/cliente";
import Link from "next/link";
import type { ReactNode } from "react";
import { EtiquetaPorDefinir } from "./Diseno";
import { IconoCheck, IconoFlecha } from "./Iconos";
import { TextoContenido } from "./Texto";
import { cx, orden } from "./utilidades";

export function textoPrecio(precio: Precio): string {
  switch (precio.tipo) {
    case "por-definir":
      return "Precio por definir";
    case "cotizar":
      return "Se cotiza según tu caso";
    case "desde":
      return `Desde ${new Intl.NumberFormat("es-EC").format(precio.monto)} ${precio.moneda}`;
  }
}

export function PrecioOferta({ precio, className }: { precio: Precio; className?: string }) {
  return (
    <p className={cx("font-mono text-sm text-texto", className)}>
      {precio.tipo === "por-definir" ? (
        <span className="text-por-definir/90 italic">[precio]</span>
      ) : (
        textoPrecio(precio)
      )}
    </p>
  );
}

/**
 * Tarjeta de una oferta dentro del bento. Toda la tarjeta es clicable (el enlace del
 * título se extiende), pero solo hay un enlace para el lector de pantalla.
 */
export function TarjetaOferta({
  oferta,
  href,
  grande = false,
  mostrarPendientes,
  nivelTitulo = 3,
  decoracion,
}: {
  oferta: Oferta;
  href: string;
  grande?: boolean;
  mostrarPendientes: boolean;
  /** h2 si la tarjeta va directo bajo el h1 de la página; h3 si va dentro de una sección. */
  nivelTitulo?: 2 | 3;
  /** Adorno animado propio de la marca (decorativo, esquina inferior derecha). */
  decoracion?: ReactNode;
}) {
  const Titulo = nivelTitulo === 2 ? "h2" : "h3";
  const pendiente =
    mostrarPendientes && (oferta.estado === "borrador" || llevaEtiquetaPorDefinir(oferta));
  const incluye = grande ? oferta.incluye : oferta.incluye.slice(0, 3);
  return (
    <article
      className={cx(
        "tarjeta-oferta group relative flex h-full flex-col rounded-3xl border border-borde bg-superficie p-6 transition-[border-color,translate] duration-300 ease-premium hover:-translate-y-[3px] hover:border-acento/60 sm:p-8",
        grande &&
          "bg-[radial-gradient(120%_80%_at_0%_0%,var(--acento-suave),transparent_60%),var(--superficie)]",
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {oferta.destacado ? (
            <span className="etiqueta-recomendado inline-flex items-center rounded-full bg-acento px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-sobre-acento uppercase">
              Recomendado
            </span>
          ) : null}
          {pendiente ? (
            <EtiquetaPorDefinir
              texto={llevaEtiquetaPorDefinir(oferta) ? "Por definir" : "Borrador"}
            />
          ) : null}
        </div>
        <PrecioOferta precio={oferta.precio} />
      </div>

      <Titulo
        className={cx("leading-tight font-semibold", grande ? "text-2xl sm:text-3xl" : "text-xl")}
      >
        <Link
          href={href}
          className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none"
        >
          <TextoContenido texto={oferta.nombre} />
        </Link>
      </Titulo>
      <p className="mt-3 leading-relaxed text-texto-suave">
        <TextoContenido texto={oferta.resumen} />
      </p>

      <ul className="mt-6 space-y-2 text-sm text-texto-suave">
        {incluye.map((item, i) => (
          <li key={i} className="flex gap-2.5">
            <IconoCheck className="mt-0.5 text-acento" />
            <TextoContenido texto={item} />
          </li>
        ))}
      </ul>

      <p className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-acento">
        Ver detalle
        <IconoFlecha className="transition-transform duration-300 ease-premium group-hover:translate-x-1" />
      </p>
      {decoracion ? (
        <span
          aria-hidden="true"
          className="tarjeta-deco pointer-events-none absolute right-6 bottom-6 sm:right-8 sm:bottom-8"
        >
          {decoracion}
        </span>
      ) : null}
      {/* El foco del enlace se marca en toda la tarjeta. */}
      <span className="pointer-events-none absolute inset-0 rounded-3xl ring-acento group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}

/**
 * Bento con jerarquía: la oferta destacada ocupa la celda grande.
 * Si no hay ninguna destacada, la primera ocupa ese lugar.
 */
export function BentoOfertas({
  ofertas,
  rutaBase,
  mostrarPendientes,
  nivelTitulo = 3,
  decoracion,
}: {
  ofertas: readonly Oferta[];
  rutaBase: string;
  mostrarPendientes: boolean;
  nivelTitulo?: 2 | 3;
  decoracion?: ReactNode;
}) {
  if (ofertas.length === 0) return null;
  const indiceGrande = Math.max(
    0,
    ofertas.findIndex((o) => o.destacado),
  );
  const ordenadas = [ofertas[indiceGrande]!, ...ofertas.filter((_, i) => i !== indiceGrande)];
  const unica = ordenadas.length === 1;
  return (
    <ul className="grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
      {ordenadas.map((o, i) => (
        <li
          key={o.slug}
          data-revelar=""
          style={orden(i)}
          className={cx(
            i === 0 && !unica && "md:col-span-4 md:row-span-2",
            i === 0 && unica && "md:col-span-6",
            i > 0 && "md:col-span-2",
          )}
        >
          <TarjetaOferta
            oferta={o}
            href={`${rutaBase}/${o.slug}`}
            grande={i === 0}
            mostrarPendientes={mostrarPendientes}
            nivelTitulo={nivelTitulo}
            decoracion={decoracion}
          />
        </li>
      ))}
    </ul>
  );
}

/** Bloque de detalle de una oferta (página /productos/[slug] o /servicios/[slug]). */
export function DetalleOferta({
  oferta,
  mostrarPendientes,
}: {
  oferta: Oferta;
  mostrarPendientes: boolean;
}) {
  const pendiente =
    mostrarPendientes && (oferta.estado === "borrador" || llevaEtiquetaPorDefinir(oferta));
  return (
    <div>
      {pendiente ? (
        <EtiquetaPorDefinir
          className="mb-5"
          texto={llevaEtiquetaPorDefinir(oferta) ? "Por definir" : "Borrador"}
        />
      ) : null}
      <h1 className="text-4xl leading-tight font-semibold sm:text-5xl">
        <TextoContenido texto={oferta.nombre} />
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-texto-suave">
        <TextoContenido texto={oferta.resumen} />
      </p>

      <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-borde bg-borde sm:grid-cols-2">
        <div className="bg-superficie p-5">
          <dt className="font-mono text-xs tracking-[0.16em] text-texto-tenue uppercase">Precio</dt>
          <dd className="mt-2">
            <PrecioOferta precio={oferta.precio} className="text-base" />
          </dd>
        </div>
        <div className="bg-superficie p-5">
          <dt className="font-mono text-xs tracking-[0.16em] text-texto-tenue uppercase">Plazo</dt>
          <dd className="mt-2 font-mono text-base">
            {oferta.plazo ? <TextoContenido texto={oferta.plazo} /> : "Lo definimos juntos"}
          </dd>
        </div>
      </dl>

      <div className="mt-10 space-y-4 leading-relaxed text-texto-suave">
        <TextoContenido texto={oferta.descripcion} />
      </div>

      <h2 className="mt-10 text-xl font-semibold">Qué incluye</h2>
      <ul className="mt-4 space-y-3 text-texto-suave">
        {oferta.incluye.map((item, i) => (
          <li key={i} className="flex gap-3">
            <IconoCheck className="mt-1 text-acento" />
            <TextoContenido texto={item} />
          </li>
        ))}
      </ul>

      {oferta.paraQuien ? (
        <>
          <h2 className="mt-10 text-xl font-semibold">Para quién es</h2>
          <p className="mt-4 leading-relaxed text-texto-suave">
            <TextoContenido texto={oferta.paraQuien} />
          </p>
        </>
      ) : null}
    </div>
  );
}
