/**
 * Motivo visual de Raxor: la mesa de diseño. Guías de columnas y renglones de fondo,
 * y una mesa de trabajo con marcas de corte, regla, una caja de selección sobre un titular
 * y anotaciones de especificación: el oficio detrás de una web premium. Cada ciclo, el boceto
 * (guías, marcas, selección y notas) se retira para mostrar el resultado limpio y vuelve.
 *
 * Solo HTML, SVG y CSS (solo transform y opacity). Decorativo: aria-hidden.
 */

import { ContenedorMotivo } from "@ecosistema/diseno";

const COLUMNAS = 12;
const MARCAS_REGLA = Array.from({ length: 41 }, (_, i) => i);

function MarcasDeCorte() {
  const c = "absolute size-4 border-texto-tenue/70";
  return (
    <>
      <span className={`${c} -top-5 -left-5 border-r border-b`} />
      <span className={`${c} -top-5 -right-5 border-b border-l`} />
      <span className={`${c} -bottom-5 -left-5 border-t border-r`} />
      <span className={`${c} -right-5 -bottom-5 border-t border-l`} />
    </>
  );
}

function Tirador({ className }: { className: string }) {
  return (
    <span className={`raxor-tirador absolute size-2 border border-acento bg-fondo ${className}`} />
  );
}

export function Motivo() {
  return (
    <ContenedorMotivo className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Guías de columnas y renglón base, muy tenues (detrás del texto no restan contraste) */}
      <div className="raxor-boceto absolute inset-0">
        <div className="absolute inset-y-0 left-1/2 hidden w-[min(72rem,92vw)] -translate-x-1/2 grid-cols-12 gap-6 opacity-60 lg:grid">
          {Array.from({ length: COLUMNAS }, (_, i) => (
            <div key={i} className="border-x border-acento/[0.06]" />
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_23px,rgb(255_255_255/0.025)_23px,rgb(255_255_255/0.025)_24px)]" />

      {/* Mesa de trabajo */}
      <div className="absolute inset-x-8 inset-y-8 flex items-center justify-center lg:inset-x-auto lg:top-auto lg:right-[6%] lg:bottom-[7%] lg:h-[32svh] lg:w-[min(40rem,46%)]">
        <div className="relative h-full max-h-64 w-full max-w-[34rem] border border-borde-fuerte bg-superficie/80">
          <div className="raxor-boceto absolute inset-0">
            <MarcasDeCorte />
          </div>
          <p className="raxor-final absolute top-6 right-3 font-mono text-[10px] text-acento">
            Vista final
          </p>

          {/* Regla con marcador que la recorre */}
          <div className="absolute inset-x-0 -top-px h-4 overflow-hidden border-b border-borde-fuerte">
            <svg viewBox="0 0 400 16" preserveAspectRatio="none" className="h-full w-full">
              {MARCAS_REGLA.map((i) => (
                <line
                  key={i}
                  x1={i * 10}
                  x2={i * 10}
                  y1={i % 5 === 0 ? 4 : 10}
                  y2="16"
                  className="stroke-texto-tenue"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            <span className="raxor-marcador absolute inset-y-0 left-0 w-full">
              <span className="absolute inset-y-0 left-0 w-px bg-acento" />
            </span>
          </div>

          {/* Titular con caja de selección */}
          <div className="absolute top-[30%] left-[8%]">
            <div className="relative px-2">
              <p className="font-titulos text-5xl leading-none text-texto italic sm:text-6xl">
                Tu web<span className="text-acento">.</span>
                <span className="raxor-cursor ml-1 inline-block h-[0.8em] w-px translate-y-[0.05em] bg-acento" />
              </p>
              <div className="raxor-boceto absolute inset-0">
                <span className="absolute -inset-2 border border-acento/80" />
                <Tirador className="-top-3 -left-3" />
                <Tirador className="-top-3 -right-3" />
                <Tirador className="-bottom-3 -left-3" />
                <Tirador className="-right-3 -bottom-3" />
                <p className="absolute -top-9 left-0 rounded-sm bg-acento px-1.5 py-0.5 font-mono text-[10px] whitespace-nowrap text-sobre-acento">
                  H1 · Serif 96 / 0,98
                </p>
              </div>
            </div>
          </div>

          {/* Botón de muestra con su anotación */}
          <div className="absolute bottom-[14%] left-[10%] flex items-center gap-3">
            <span className="rounded-full bg-acento px-4 py-1.5 text-xs font-medium text-sobre-acento">
              Hablemos
            </span>
            <span className="raxor-boceto">
              <span className="raxor-nota inline-block font-mono text-[10px] whitespace-nowrap text-texto-tenue">
                ← contraste 6,4 : 1
              </span>
            </span>
          </div>

          <div className="raxor-boceto absolute right-3 bottom-3 hidden sm:block">
            <p className="raxor-nota font-mono text-[10px] text-texto-tenue">
              12 columnas · medianil 24
            </p>
          </div>
        </div>
      </div>
    </ContenedorMotivo>
  );
}
