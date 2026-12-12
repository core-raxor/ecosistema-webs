import type { Paso, Pregunta } from "@ecosistema/contenido";
import type { ReactNode } from "react";
import { Contenedor, Rotulo } from "./Diseno";
import { TextoContenido } from "./Texto";
import { orden } from "./utilidades";

/** Pasos del proceso, numerados en monoespaciada. */
export function ListaProceso({ pasos }: { pasos: readonly Paso[] }) {
  return (
    <ol className="proceso grid gap-px overflow-hidden rounded-3xl border border-borde bg-borde md:grid-cols-3">
      {pasos.map((p, i) => (
        <li
          key={i}
          data-revelar=""
          style={orden(i)}
          className="paso-proceso bg-superficie p-7 sm:p-8"
        >
          <span className="paso-numero inline-block font-mono text-sm text-acento">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-6 text-xl font-semibold">
            <TextoContenido texto={p.titulo} />
          </h3>
          <p className="mt-3 leading-relaxed text-texto-suave">
            <TextoContenido texto={p.descripcion} />
          </p>
        </li>
      ))}
    </ol>
  );
}

/** Preguntas frecuentes con <details>: accesible y sin JavaScript. */
export function PreguntasFrecuentes({ preguntas }: { preguntas: readonly Pregunta[] }) {
  return (
    <div data-revelar="" className="preguntas divide-y divide-borde border-y border-borde">
      {preguntas.map((p, i) => (
        <details key={i} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 text-left text-lg font-medium [&::-webkit-details-marker]:hidden">
            <TextoContenido texto={p.pregunta} />
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-borde-fuerte text-acento transition-transform duration-300 ease-premium group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="respuesta max-w-3xl pb-6 leading-relaxed text-texto-suave">
            <TextoContenido texto={p.respuesta} />
          </p>
        </details>
      ))}
    </div>
  );
}

/** Cierre de página con llamada a la acción. */
export function LlamadaFinal({
  rotulo,
  titulo,
  texto,
  decoracion,
  children,
}: {
  rotulo?: string;
  titulo: string;
  texto?: string;
  /** Adorno animado propio de la marca (decorativo). */
  decoracion?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby="llamada-final" className="py-20 sm:py-28">
      <Contenedor>
        <div className="llamada relative overflow-hidden rounded-[2rem] border border-borde bg-[radial-gradient(80%_120%_at_50%_0%,var(--acento-suave),transparent_70%),var(--superficie)] px-6 py-16 text-center sm:px-12 sm:py-20">
          {rotulo ? <Rotulo className="mb-4">{rotulo}</Rotulo> : null}
          <h2
            id="llamada-final"
            className="mx-auto max-w-2xl text-3xl leading-tight font-semibold sm:text-4xl"
          >
            {titulo}
          </h2>
          {texto ? <p className="mx-auto mt-4 max-w-xl text-texto-suave">{texto}</p> : null}
          {decoracion ? (
            <div aria-hidden="true" data-revelar="" className="llamada-deco pointer-events-none">
              {decoracion}
            </div>
          ) : null}
          <div data-revelar="" className="llamada-acciones mt-8 flex justify-center">
            {children}
          </div>
        </div>
      </Contenedor>
    </section>
  );
}

/**
 * Lugar reservado para el chatbot de cada web. Hoy no carga ni dibuja nada.
 * Cuando se defina el modelo de chatbot, se implementa aquí (esquina inferior derecha).
 */
export function RanuraChat() {
  return null;
}
