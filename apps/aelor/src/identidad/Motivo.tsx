/**
 * Motivo visual de Aelor: un plano técnico donde una app se arma por módulos.
 * Retícula de plano de fondo, un teléfono con cotas y módulos que encajan en su lugar,
 * y la lista de módulos de la app, que se marca al mismo tiempo que cada módulo encaja. Con
 * los tres módulos listos aparece la etiqueta "v1": algo hecho a la medida, pieza por pieza.
 *
 * Solo HTML y CSS (solo transform y opacity). Decorativo: aria-hidden.
 * La interfaz es ilustrativa y lo dice ("Interfaz de ejemplo").
 */

import { ContenedorMotivo } from "@ecosistema/diseno";

const MODULOS = [
  { titulo: "Pedidos de hoy", dato: "18" },
  { titulo: "Agenda", dato: "3 citas" },
  { titulo: "Inventario bajo", dato: "5 productos" },
];

/** Estado de cada pieza: lista, sincronizada con un módulo del teléfono, o pendiente. */
const PIEZAS: { nombre: string; modulo?: number; pendiente?: boolean }[] = [
  { nombre: "Inicio" },
  { nombre: "Pedidos", modulo: 1 },
  { nombre: "Agenda", modulo: 2 },
  { nombre: "Inventario", modulo: 3 },
  { nombre: "Reportes", pendiente: true },
];

export function Motivo() {
  return (
    <ContenedorMotivo className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Retícula de plano (estática) */}
      <div className="absolute inset-0 [mask-image:radial-gradient(70%_60%_at_70%_70%,black,transparent)] bg-[linear-gradient(rgb(107_143_255/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(107_143_255/0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="absolute inset-x-4 inset-y-6 flex items-center justify-center gap-10 lg:inset-x-auto lg:top-auto lg:right-[6%] lg:bottom-[5%] lg:h-[36svh] lg:w-[min(40rem,48%)] lg:justify-end">
        {/* Lista de módulos (pantallas medianas en adelante) */}
        <ul className="hidden space-y-2 font-mono text-[11px] sm:block">
          <li className="mb-3 text-[10px] tracking-[0.16em] text-texto-tenue uppercase">Módulos</li>
          {PIEZAS.map((p) => (
            <li key={p.nombre} className="flex items-center gap-2 text-texto-suave">
              {p.pendiente ? (
                <span className="aelor-pendiente size-2 rounded-sm border border-acento" />
              ) : (
                <span className="relative size-2 rounded-sm border border-acento">
                  <span
                    className={`absolute -inset-px rounded-sm bg-acento ${p.modulo ? `aelor-pieza-${p.modulo}` : ""}`}
                  />
                </span>
              )}
              {p.nombre}
            </li>
          ))}
        </ul>

        {/* Teléfono con cotas */}
        <div className="relative h-full max-h-72 py-1 pr-8">
          <div className="relative aspect-[9/18.5] h-full rounded-[1.6rem] border border-borde-fuerte bg-superficie p-2.5">
            <div className="mx-auto h-1 w-10 rounded-full bg-superficie-alta" />
            <div className="mt-3 flex items-center justify-between px-1">
              <p className="font-titulos text-sm text-texto">Inicio</p>
              <span className="aelor-version rounded-full bg-acento px-1.5 font-mono text-[9px] leading-4 font-semibold text-sobre-acento">
                v1
              </span>
            </div>
            <ul className="mt-2 space-y-1.5">
              {MODULOS.map((m, i) => (
                <li
                  key={m.titulo}
                  className={`aelor-modulo-${i + 1} rounded-lg border border-acento/30 bg-acento/10 px-2 py-1.5`}
                >
                  <p className="text-[9px] text-texto-suave">{m.titulo}</p>
                  <p className="font-mono text-[11px] text-texto">{m.dato}</p>
                </li>
              ))}
            </ul>
            <div className="absolute inset-x-2.5 bottom-2.5 flex justify-around border-t border-borde pt-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`size-1.5 rounded-full ${i === 0 ? "bg-acento" : "bg-texto-tenue/50"}`}
                />
              ))}
            </div>
          </div>

          {/* Cota vertical */}
          <div className="absolute inset-y-1 right-0 flex w-6 flex-col items-center">
            <span className="h-px w-3 bg-acento/70" />
            <span className="w-px flex-1 bg-acento/40" />
            <span className="absolute top-1/2 -translate-y-1/2 rotate-90 bg-fondo px-1 font-mono text-[9px] text-acento">
              844
            </span>
            <span className="h-px w-3 bg-acento/70" />
          </div>
        </div>
      </div>

      <p className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.16em] text-texto-tenue uppercase lg:right-[6%] lg:bottom-[2%] lg:left-auto">
        Interfaz de ejemplo
      </p>
    </ContenedorMotivo>
  );
}
