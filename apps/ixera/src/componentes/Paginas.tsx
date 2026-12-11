import { CONTACTO, type DefinicionFormulario, type Oferta } from "@ecosistema/contenido";
import {
  BentoOfertas,
  BotonesContacto,
  Contenedor,
  DetalleOferta,
  Formulario,
  Rotulo,
} from "@ecosistema/diseno";
import { JsonLd, jsonLdMigas, jsonLdServicio } from "@ecosistema/seo";
import Link from "next/link";
import { MARCA, conBorradores, opcionesOferta, sitio } from "@/sitio";

/** Cabecera común de las páginas internas (deja sitio a la navegación fija). */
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
}: {
  ofertas: readonly Oferta[];
  rutaBase: string;
}) {
  return (
    <Contenedor className="pb-24">
      {ofertas.length > 0 ? (
        <BentoOfertas
          ofertas={ofertas}
          rutaBase={rutaBase}
          mostrarPendientes={conBorradores}
          nivelTitulo={2}
        />
      ) : (
        <div className="rounded-3xl border border-dashed border-borde-fuerte p-10 text-center">
          <p className="text-lg">Muy pronto publicaré esta sección.</p>
          <p className="mt-2 text-texto-suave">Mientras tanto, cuéntame qué necesitas.</p>
          <BotonesContacto marca={MARCA} className="mt-6 justify-center" />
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
}: {
  oferta: Oferta;
  seccion: { nombre: string; ruta: string };
  definicion: DefinicionFormulario;
}) {
  const campoOferta = definicion.campos.find((c) => c.tipo === "oferta");
  const ruta = `${seccion.ruta}/${oferta.slug}`;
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
            <DetalleOferta oferta={oferta} mostrarPendientes={conBorradores} />
          </div>
          <aside aria-labelledby="solicitar" className="lg:col-span-5">
            <div
              id="solicitar-caja"
              className="rounded-3xl border border-borde bg-superficie p-6 sm:p-8 lg:sticky lg:top-24"
            >
              <h2 id="solicitar" className="text-2xl font-semibold">
                {definicion.titulo}
              </h2>
              <p className="mt-2 mb-6 text-sm text-texto-suave">{CONTACTO.tiempoRespuesta}</p>
              <Formulario
                definicion={definicion}
                marca={MARCA}
                opcionesOferta={opcionesOferta}
                valoresIniciales={campoOferta ? { [campoOferta.nombre]: oferta.slug } : {}}
              />
            </div>
          </aside>
        </div>
      </Contenedor>
      <JsonLd
        datos={[
          jsonLdMigas(sitio, [
            { nombre: "Inicio", ruta: "/" },
            { nombre: seccion.nombre, ruta: seccion.ruta },
            { nombre: oferta.nombre, ruta },
          ]),
          jsonLdServicio(sitio, { nombre: oferta.nombre, descripcion: oferta.resumen, ruta }),
        ]}
      />
    </>
  );
}
