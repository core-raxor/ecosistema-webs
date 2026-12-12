import type { FichaDeMarca } from "@ecosistema/contenido";
import { IconoFlecha, orden } from "@ecosistema/diseno";

/** "Lo que construyo": las seis marcas del ecosistema, cada una enlazada a su web. */
export function Ecosistema({ marcas }: { marcas: readonly FichaDeMarca[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {marcas.map((m, i) => (
        <li key={m.marca} data-revelar="" style={orden(i)}>
          <a
            href={`https://${m.dominio}`}
            className="group flex h-full flex-col rounded-3xl border border-borde bg-superficie p-6 transition-[background-color,border-color,translate] duration-300 hover:-translate-y-[3px] hover:border-borde-fuerte hover:bg-superficie-alta"
          >
            <p className="font-mono text-xs tracking-[0.16em] text-acento uppercase">{m.vende}</p>
            <h3 className="mt-3 text-2xl">{m.nombre}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-texto-suave">{m.resumen}</p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-texto">
              {m.dominio}
              <IconoFlecha />
            </p>
          </a>
        </li>
      ))}
    </ul>
  );
}
