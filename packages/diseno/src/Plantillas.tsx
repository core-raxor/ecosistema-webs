import {
  CONTACTO,
  type DefinicionFormulario,
  type Marca,
  type Opcion,
  type OrigenOferta,
} from "@ecosistema/contenido/cliente";
import type { Oferta } from "@ecosistema/contenido";
import Link from "next/link";
import type { ReactNode } from "react";
import { BotonesContacto } from "./Contacto";
import { Contenedor, EnlaceBoton, Rotulo } from "./Diseno";
import { Formulario } from "./Formulario";
import { IconoFlecha } from "./Iconos";
import { BentoOfertas, DetalleOferta } from "./Ofertas";

/**
 * Portada de las webs de venta. La marca aporta su motivo visual (`motivo`): en móvil va
 * debajo del texto; en pantallas grandes, de fondo.
 */
export function HeroVenta({
  rotulo,
  referencia,
  titulo,
  subtitulo,
  accion,
  motivo,
}: {
  rotulo: string;
  referencia?: string | undefined;
  titulo: string;
  subtitulo: string;
  accion: { href: string; etiqueta: string };
  motivo: ReactNode;
}) {
  return (
    <section aria-labelledby="hero-titulo" className="relative isolate overflow-hidden">
      <Contenedor className="relative pt-32 pb-4 sm:pt-40 lg:min-h-[100svh] lg:pb-[44svh]">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <Rotulo>{rotulo}</Rotulo>
            {referencia ? (
              <span className="rounded-full border border-borde-fuerte px-2.5 py-0.5 font-mono text-[11px] text-texto-tenue">
                {referencia}
              </span>
            ) : null}
          </div>
          <h1
            id="hero-titulo"
            className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl"
          >
            {titulo}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-texto-suave sm:text-xl">
            {subtitulo}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <EnlaceBoton href={accion.href}>
              {accion.etiqueta}
              <IconoFlecha />
            </EnlaceBoton>
            <EnlaceBoton href="/contacto" variante="secundario">
              Cuéntame tu caso
            </EnlaceBoton>
          </div>
          <p className="mt-5 text-sm text-texto-tenue">{CONTACTO.fraseConfianza}</p>
        </div>
      </Contenedor>
      <div className="relative h-80 sm:h-96 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        {motivo}
      </div>
    </section>
  );
}

/** Cabecera de las páginas internas (deja sitio a la navegación fija). */
export function CabeceraPagina({
  rotulo,
  titulo,
  descripcion,
}: {
  rotulo: string;
  titulo: string;
  descripcion?: string;
}) {
  return (
    <header className="pt-36 pb-12 sm:pt-44">
      <Contenedor>
        <Rotulo>{rotulo}</Rotulo>
        <h1 className="mt-5 max-w-3xl text-4xl leading-tight font-semibold sm:text-5xl">
          {titulo}
        </h1>
        {descripcion ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-texto-suave">{descripcion}</p>
        ) : null}
      </Contenedor>
    </header>
  );
}

/** Listado de ofertas en bento, con estado vacío. */
export function ListadoOfertas({
  ofertas,
  rutaBase,
  marca,
  mostrarPendientes,
  decoracion,
}: {
  ofertas: readonly Oferta[];
  rutaBase: string;
  marca: Marca;
  mostrarPendientes: boolean;
  decoracion?: ReactNode;
}) {
  return (
    <Contenedor className="pb-24">
      {ofertas.length > 0 ? (
        <BentoOfertas
          ofertas={ofertas}
          rutaBase={rutaBase}
          mostrarPendientes={mostrarPendientes}
          nivelTitulo={2}
          decoracion={decoracion}
        />
      ) : (
        <div className="rounded-3xl border border-dashed border-borde-fuerte p-10 text-center">
          <p className="text-lg">Muy pronto publicaré esta sección.</p>
          <p className="mt-2 text-texto-suave">Mientras tanto, cuéntame qué necesitas.</p>
          <BotonesContacto marca={marca} className="mt-6 justify-center" />
        </div>
      )}
    </Contenedor>
  );
}

/** Página de detalle: la oferta a la izquierda y su formulario a la derecha. */
export function PaginaDetalle({
  oferta,
  seccion,
  definicion,
  marca,
  opcionesOferta,
  mostrarPendientes,
  children,
}: {
  oferta: Oferta;
  seccion: { nombre: string; ruta: string };
  definicion: DefinicionFormulario;
  marca: Marca;
  opcionesOferta: Partial<Record<OrigenOferta, readonly Opcion[]>>;
  mostrarPendientes: boolean;
  /** Extra al final (p. ej. JSON-LD). */
  children?: ReactNode;
}) {
  const campoOferta = definicion.campos.find((c) => c.tipo === "oferta");
  return (
    <>
      <Contenedor className="pt-32 pb-24 sm:pt-40">
        <nav aria-label="Migas de pan" className="mb-10 text-sm text-texto-tenue">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-texto">
                Inicio
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={seccion.ruta} className="hover:text-texto">
                {seccion.nombre}
              </Link>
            </li>
          </ol>
        </nav>

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <DetalleOferta oferta={oferta} mostrarPendientes={mostrarPendientes} />
          </div>
          <aside aria-labelledby="solicitar" className="lg:col-span-5">
            <div className="rounded-3xl border border-borde bg-superficie p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 id="solicitar" className="text-2xl font-semibold">
                {definicion.titulo}
              </h2>
              <p className="mt-2 mb-6 text-sm text-texto-suave">{CONTACTO.tiempoRespuesta}</p>
              <Formulario
                definicion={definicion}
                marca={marca}
                opcionesOferta={opcionesOferta}
                valoresIniciales={campoOferta ? { [campoOferta.nombre]: oferta.slug } : {}}
              />
            </div>
          </aside>
        </div>
      </Contenedor>
      {children}
    </>
  );
}
