import { Fragment } from "react";
import { AVISO, ULTIMA_ACTUALIZACION } from "./aviso";

/** Resalta los marcadores [DEFINIR …] y [VERIFICAR …] para que se vean al revisar. */
function ConMarcadores({ texto }: { texto: string }) {
  const partes = texto.split(/(\[(?:DEFINIR|VERIFICAR)[^\]]*\])/);
  return (
    <>
      {partes.map((parte, i) =>
        /^\[(?:DEFINIR|VERIFICAR)/.test(parte) ? (
          <mark key={i} className="rounded bg-por-definir/15 px-1 text-por-definir">
            {parte}
          </mark>
        ) : (
          <Fragment key={i}>{parte}</Fragment>
        ),
      )}
    </>
  );
}

/** Página del aviso de privacidad (compartida por las 7 webs). */
export function AvisoDePrivacidad() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-4xl leading-tight font-semibold sm:text-5xl">Aviso de privacidad</h1>
      <p className="mt-4 text-sm text-texto-tenue">
        Última actualización: <ConMarcadores texto={ULTIMA_ACTUALIZACION} />
      </p>

      {AVISO.map((seccion, i) => (
        <section key={seccion.titulo} aria-labelledby={`aviso-${i}`} className="mt-12">
          <h2 id={`aviso-${i}`} className="text-2xl font-semibold">
            {i + 1}. {seccion.titulo}
          </h2>
          <div className="mt-4 space-y-4 leading-relaxed text-texto-suave">
            {seccion.bloques.map((b, j) => {
              if (b.tipo === "parrafo") {
                return (
                  <p key={j}>
                    <ConMarcadores texto={b.texto} />
                  </p>
                );
              }
              if (b.tipo === "lista") {
                return (
                  <ul key={j} className="list-disc space-y-2 pl-5 marker:text-acento">
                    {b.elementos.map((e, k) => (
                      <li key={k}>
                        <ConMarcadores texto={e} />
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <div key={j} className="overflow-x-auto rounded-2xl border border-borde">
                  <table className="w-full min-w-[36rem] text-left text-sm">
                    <thead className="bg-superficie text-texto">
                      <tr>
                        {b.columnas.map((c) => (
                          <th key={c} scope="col" className="px-4 py-3 font-semibold">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-borde">
                      {b.filas.map((fila, k) => (
                        <tr key={k}>
                          {fila.map((celda, l) => (
                            <td key={l} className="px-4 py-3 align-top">
                              <ConMarcadores texto={celda} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </article>
  );
}
