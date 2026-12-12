/**
 * Motivo visual de Nixen: una oficina en pixel art vista desde arriba. Cuatro agentes,
 * uno por departamento, van a saltos de su escritorio al archivo y vuelven; cada vez que
 * terminan, el registro suma una línea, y el tope de gasto diario avanza y se detiene.
 *
 * SVG plano (crispEdges) + CSS: solo transform y opacity, con steps() para el aire pixel.
 * Decorativo: aria-hidden. Todo lo que muestra es de ejemplo y lo dice.
 * Sin robots con ojos rojos ni rostros metálicos: figuras abstractas.
 */

import { ContenedorMotivo } from "@ecosistema/diseno";
import { AgentePixel } from "./AgentePixel";

const ESCRITORIOS = [
  { sala: "Ventas", x: 25, y: 26, casa: [46, 47], etiqueta: "arriba" },
  { sala: "Finanzas", x: 245, y: 26, casa: [266, 47], etiqueta: "arriba" },
  { sala: "Clientes", x: 25, y: 138, casa: [46, 115], etiqueta: "abajo" },
  { sala: "Operaciones", x: 245, y: 138, casa: [266, 115], etiqueta: "abajo" },
] as const;

const REGISTRO = [
  { hora: "09:12", sala: "Ventas", accion: "respondió 3 cotizaciones" },
  { hora: "09:20", sala: "Finanzas", accion: "concilió 41 movimientos" },
  { hora: "09:31", sala: "Clientes", accion: "resolvió 2 reclamos" },
  { hora: "09:40", sala: "Operaciones", accion: "reprogramó 1 envío" },
];

export function Motivo() {
  return (
    <ContenedorMotivo className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_75%,rgb(167_139_250/0.12),transparent_70%)]" />

      {/* Oficina vista desde arriba */}
      <div className="absolute inset-x-3 inset-y-6 flex items-center lg:inset-x-auto lg:top-auto lg:right-[4%] lg:bottom-[5%] lg:h-[36svh] lg:w-[min(44rem,50%)]">
        <svg
          viewBox="0 0 320 180"
          shapeRendering="crispEdges"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
        >
          <defs>
            <pattern id="nixen-baldosa" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M10 0H0V10" fill="none" className="stroke-borde" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="4" y="4" width="312" height="172" className="fill-superficie" />
          <rect x="4" y="4" width="312" height="172" fill="url(#nixen-baldosa)" />
          <rect
            x="4"
            y="4"
            width="312"
            height="172"
            fill="none"
            className="stroke-borde-fuerte"
            strokeWidth="2"
          />

          {/* Archivo al centro: a donde van los agentes */}
          <g>
            <rect x="148" y="66" width="24" height="44" className="fill-superficie-alta" />
            {[74, 86, 98].map((y) => (
              <rect key={y} x="152" y={y} width="16" height="2" className="fill-borde-fuerte" />
            ))}
            <rect x="158" y="70" width="4" height="2" className="nixen-luz fill-acento" />
            <text
              x="160"
              y="122"
              textAnchor="middle"
              className="fill-texto-tenue font-mono text-[7px] tracking-[0.1em] uppercase"
            >
              Archivo
            </text>
          </g>

          {/* Escritorios */}
          {ESCRITORIOS.map((e) => (
            <g key={e.sala}>
              <rect x={e.x} y={e.y} width="50" height="14" className="fill-superficie-alta" />
              <rect x={e.x + 4} y={e.y + 3} width="12" height="8" className="fill-borde-fuerte" />
              <rect
                x={e.x + 6}
                y={e.y + 5}
                width="8"
                height="4"
                className="nixen-pantalla fill-acento"
              />
              <text
                x={e.x + 25}
                y={e.etiqueta === "arriba" ? e.y - 6 : e.y + 26}
                textAnchor="middle"
                className="fill-texto-suave font-mono text-[7px] tracking-[0.1em] uppercase"
              >
                {e.sala}
              </text>
            </g>
          ))}

          {/* Agentes: cada uno con su recorrido escritorio ↔ archivo */}
          {ESCRITORIOS.map((e, i) => (
            <g key={`a-${e.sala}`} className={`nixen-agente nixen-agente-${i + 1}`}>
              <AgentePixel x={e.casa[0] - 4} y={e.casa[1] - 5} />
            </g>
          ))}
        </svg>
      </div>

      {/* Registro y tope diario (pantallas grandes, en la franja libre bajo el texto) */}
      <div className="absolute bottom-[5%] left-[max(1.5rem,calc((100vw-72rem)/2))] hidden w-[21rem] rounded-lg border border-borde-fuerte bg-superficie/95 p-4 font-mono lg:block">
        <p className="text-[10px] tracking-[0.18em] text-texto-tenue uppercase">Registro · hoy</p>
        <ul className="mt-2 space-y-1.5 text-[11px]">
          {REGISTRO.map((r, i) => (
            <li key={r.hora} className={`nixen-linea nixen-linea-${i + 1} flex gap-2`}>
              <span className="text-texto-tenue">{r.hora}</span>
              <span className="text-acento">{r.sala}</span>
              <span className="text-texto-suave">{r.accion}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-baseline justify-between">
          <p className="text-[10px] tracking-[0.18em] text-texto-tenue uppercase">Tope diario</p>
          <p className="text-[10px] text-texto-suave">40 % usado</p>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden bg-superficie-alta">
          <div
            className="nixen-tope h-full origin-left bg-acento"
            style={{ transform: "scaleX(0.4)" }}
          />
        </div>
        <p className="mt-4 text-[10px] tracking-[0.18em] text-texto-tenue uppercase">
          Datos de ejemplo
        </p>
      </div>
    </ContenedorMotivo>
  );
}
