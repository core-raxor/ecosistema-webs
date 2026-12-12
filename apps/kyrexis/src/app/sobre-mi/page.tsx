import { textoParaMostrar } from "@ecosistema/contenido";
import { BotonesContacto, CabeceraPagina, Contenedor, Seccion } from "@ecosistema/diseno";
import { metadatosDePagina } from "@ecosistema/seo";
import { Ecosistema } from "@/componentes/Ecosistema";
import { Parrafos } from "@/componentes/SobreMi";
import { MARCA, casos, contenido, marcasDelEcosistema } from "@/sitio";

export const metadata = metadatosDePagina({
  titulo: "Sobre mí",
  descripcion: textoParaMostrar(contenido.sobreMi.parrafos[0] ?? contenido.seo.descripcion),
  ruta: "/sobre-mi",
});

export default function SobreMi() {
  return (
    <>
      <CabeceraPagina rotulo="Sobre mí" titulo={contenido.sobreMi.titular} />
      <Contenedor className="pb-8">
        <div className="max-w-3xl">
          <Parrafos parrafos={contenido.sobreMi.parrafos} />
          <BotonesContacto marca={MARCA} className="mt-10" />
        </div>
      </Contenedor>

      <Seccion id="lo-que-construyo" rotulo="Lo que construyo" titulo="Las marcas del ecosistema">
        <Ecosistema marcas={marcasDelEcosistema} />
      </Seccion>

      {/* Casos: la sección aparece cuando haya al menos uno (nunca se inventan). */}
      {casos.length > 0 ? (
        <Seccion id="casos" rotulo="Casos" titulo="Trabajos reales">
          <ul className="grid gap-4 md:grid-cols-2">
            {casos.map((c) => (
              <li key={c.slug} className="rounded-3xl border border-borde bg-superficie p-6">
                <h3 className="text-2xl">{textoParaMostrar(c.titulo)}</h3>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <dt className="font-mono text-xs tracking-[0.16em] text-texto-tenue uppercase">
                    Problema
                  </dt>
                  <dd className="text-texto-suave">{textoParaMostrar(c.problema)}</dd>
                  <dt className="font-mono text-xs tracking-[0.16em] text-texto-tenue uppercase">
                    Solución
                  </dt>
                  <dd className="text-texto-suave">{textoParaMostrar(c.solucion)}</dd>
                  <dt className="font-mono text-xs tracking-[0.16em] text-texto-tenue uppercase">
                    Resultado
                  </dt>
                  <dd className="text-texto-suave">{textoParaMostrar(c.resultado)}</dd>
                </dl>
              </li>
            ))}
          </ul>
        </Seccion>
      ) : null}
    </>
  );
}
