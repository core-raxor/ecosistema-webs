/**
 * Motivo visual de Dextor: un panel que se lee de lo general a lo particular
 * (indicadores → visual principal → lista → detalle). La línea del gráfico se revela, cada
 * zona se resalta en su turno con su etiqueta, una mira recorre el gráfico y llegan pedidos.
 *
 * SVG plano + CSS (solo transform y opacity). Decorativo: aria-hidden.
 * Las cifras son ilustrativas y lo dicen ("Datos de ejemplo").
 */

import { ContenedorMotivo } from "@ecosistema/diseno";

const INDICADORES = [
  { rotulo: "Ventas hoy", cifra: "$3.480", cambio: "+8 %" },
  { rotulo: "Pedidos", cifra: "126", cambio: "+5 %" },
  { rotulo: "Ticket medio", cifra: "$27,60", cambio: "+2 %" },
  { rotulo: "Clientes nuevos", cifra: "14", cambio: "+3" },
];

const PEDIDOS = [
  { id: "#1043", monto: "$42,00", estado: "Pagado" },
  { id: "#1042", monto: "$18,50", estado: "Pagado" },
  { id: "#1041", monto: "$63,20", estado: "En envío" },
  { id: "#1040", monto: "$27,90", estado: "Pagado" },
];

/** Serie determinista (igual en servidor y navegador). */
const N = 24;
const SERIE = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  return 0.25 + 0.5 * t + 0.12 * Math.sin(i * 0.9) + 0.06 * Math.cos(i * 2.1);
});
const ANCHO = 400;
const ALTO = 120;
const PUNTOS = SERIE.map((v, i) => [(i / (N - 1)) * ANCHO, ALTO - v * ALTO] as const);
const LINEA = PUNTOS.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(
  " ",
);
const AREA = `${LINEA} L${ANCHO} ${ALTO} L0 ${ALTO} Z`;

/** Contorno y etiqueta que resaltan una zona del panel en su turno (orden de lectura). */
function Zona({ n, nombre }: { n: number; nombre: string }) {
  return (
    <span
      className={`dextor-zona dextor-zona-${n} pointer-events-none absolute inset-0 rounded-lg`}
    >
      {/* El texto va en CSS (::after): es decorativo y su fundido no debe medirse como contraste. */}
      <span
        data-texto={`${n} · ${nombre}`}
        className="dextor-zona-etiqueta absolute top-1 right-1 rounded bg-acento px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sobre-acento"
      />
    </span>
  );
}

export function Motivo() {
  return (
    <ContenedorMotivo className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(50%_45%_at_70%_80%,rgb(198_244_50/0.08),transparent_70%)]" />

      <div className="absolute inset-x-4 inset-y-4 flex items-center lg:inset-x-auto lg:top-auto lg:right-[4%] lg:bottom-[5%] lg:h-[36svh] lg:w-[min(56rem,60%)]">
        <div className="w-full rounded-xl border border-borde-fuerte bg-superficie p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] tracking-[0.16em] text-texto-tenue uppercase">
              Panel · hoy
            </p>
            <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-acento uppercase">
              <span className="dextor-vivo size-1.5 rounded-full bg-acento" />
              En vivo
            </p>
          </div>

          {/* 1. Indicadores */}
          <div className="relative mt-3">
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {INDICADORES.map((k) => (
                <li
                  key={k.rotulo}
                  className="rounded-lg border border-borde bg-superficie-alta px-3 py-2"
                >
                  <p className="font-mono text-[10px] text-texto-tenue">{k.rotulo}</p>
                  <p className="mt-0.5 font-mono text-lg text-texto tabular-nums">{k.cifra}</p>
                  <p className="font-mono text-[10px] text-acento">{k.cambio}</p>
                </li>
              ))}
            </ul>
            <Zona n={1} nombre="Indicadores" />
          </div>

          <div className="mt-2 grid gap-2 lg:grid-cols-[1.6fr_1fr_1fr]">
            {/* 2. Visual principal */}
            <div className="relative overflow-hidden rounded-lg border border-borde bg-superficie-alta p-2">
              <svg
                viewBox={`0 0 ${ANCHO} ${ALTO}`}
                preserveAspectRatio="none"
                className="h-20 w-full sm:h-24 lg:h-28"
              >
                <g
                  className="stroke-borde-fuerte"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                >
                  {[0.25, 0.5, 0.75].map((f) => (
                    <line
                      key={f}
                      x1="0"
                      x2={ANCHO}
                      y1={ALTO * f}
                      y2={ALTO * f}
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </g>
                <defs>
                  <mask id="dextor-revelado">
                    <rect
                      className="dextor-revelar-linea"
                      x="0"
                      y="0"
                      width={ANCHO}
                      height={ALTO}
                      fill="white"
                    />
                  </mask>
                </defs>
                <g mask="url(#dextor-revelado)">
                  <path d={AREA} className="fill-acento/10" />
                  <path
                    d={LINEA}
                    fill="none"
                    className="stroke-acento"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              </svg>
              {/* Mira: el envoltorio se desplaza de -100 % a 0 y lleva la línea en su borde derecho */}
              <div
                className="dextor-mira absolute inset-y-2 right-2 left-2"
                style={{ transform: "translateX(-35%)" }}
              >
                <div className="absolute inset-y-0 right-0 w-px bg-texto/40" />
                <div className="absolute top-[45%] -right-[3px] size-[7px] rounded-full border border-acento bg-fondo" />
              </div>
              <Zona n={2} nombre="Visual principal" />
            </div>

            {/* 3. Lista */}
            <div className="relative hidden lg:block">
              <ul className="h-full rounded-lg border border-borde bg-superficie-alta p-2 font-mono text-[11px]">
                {PEDIDOS.map((p, i) => (
                  <li
                    key={p.id}
                    className={`flex justify-between rounded px-1.5 py-1 ${i === 0 ? "dextor-nuevo bg-acento/10 text-texto" : "text-texto-suave"}`}
                  >
                    <span>{p.id}</span>
                    <span className="tabular-nums">{p.monto}</span>
                  </li>
                ))}
              </ul>
              <Zona n={3} nombre="Lista" />
            </div>

            {/* 4. Detalle */}
            <div className="relative hidden lg:block">
              <dl className="h-full rounded-lg border border-borde bg-superficie-alta p-2.5 font-mono text-[11px]">
                <dt className="text-texto-tenue">Pedido</dt>
                <dd className="text-texto">#1043 · $42,00</dd>
                <dt className="mt-1.5 text-texto-tenue">Estado</dt>
                <dd className="text-acento">Pagado</dd>
                <dt className="mt-1.5 text-texto-tenue">Fuente</dt>
                <dd className="text-texto-suave">Tienda en línea</dd>
              </dl>
              <Zona n={4} nombre="Detalle" />
            </div>
          </div>

          <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-texto-tenue uppercase">
            Datos de ejemplo
          </p>
        </div>
      </div>
    </ContenedorMotivo>
  );
}
