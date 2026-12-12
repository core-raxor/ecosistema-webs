/**
 * Motivo visual de Kyrexis: una constelación. En el centro, la persona (el criterio);
 * alrededor, las seis marcas que construye, unidas a ella. Pulsos suaves salen del centro
 * hacia cada marca, que flota a su propio ritmo y se ilumina por turnos: el ecosistema nace
 * de una sola persona.
 *
 * SVG plano + CSS (solo transform y opacity). Decorativo: aria-hidden.
 * Sin rostros ni fotos: Fernando aún no tiene foto profesional y no se usan caras generadas.
 */

import { ContenedorMotivo } from "@ecosistema/diseno";
import { marcasDelEcosistema } from "@/sitio";

const CX = 400;
const CY = 180;
const RX = 300;
const RY = 130;

/** Ángulos fijos (en grados) para que el reparto sea igual en servidor y navegador. */
const ANGULOS = [-150, -90, -30, 30, 90, 150];

const NODOS = marcasDelEcosistema.map((f, i) => {
  const a = ((ANGULOS[i] ?? 0) * Math.PI) / 180;
  return {
    nombre: f.nombre,
    x: CX + RX * Math.cos(a),
    y: CY + RY * Math.sin(a),
    clase: `kyrexis-pulso-${i + 1}`,
    nodo: `kyrexis-nodo-${i + 1}`,
    d: `${-i * 0.7}s`,
  };
});

/** Estrellas de fondo deterministas. */
const ESTRELLAS = Array.from({ length: 40 }, (_, i) => ({
  x: (i * 197) % 800,
  y: (i * 89 + 23) % 360,
  r: i % 7 === 0 ? 1.4 : 0.8,
}));

export function Motivo() {
  return (
    <ContenedorMotivo className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(55%_50%_at_70%_78%,rgb(232_195_142/0.1),transparent_70%)]" />

      <div className="absolute inset-x-2 inset-y-4 lg:inset-x-auto lg:top-auto lg:right-[4%] lg:bottom-[4%] lg:h-[38svh] lg:w-[min(46rem,50%)]">
        <svg viewBox="0 0 800 360" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
          <g className="fill-texto-tenue">
            {ESTRELLAS.map((e, i) => (
              <circle key={i} cx={e.x} cy={e.y} r={e.r} opacity={0.35} />
            ))}
          </g>

          {/* Órbitas */}
          <ellipse
            cx={CX}
            cy={CY}
            rx={RX}
            ry={RY}
            fill="none"
            className="stroke-borde-fuerte"
            strokeWidth="1"
          />
          <ellipse
            cx={CX}
            cy={CY}
            rx={RX * 0.55}
            ry={RY * 0.55}
            fill="none"
            className="kyrexis-orbita stroke-acento/40"
            strokeWidth="1"
            strokeDasharray="2 8"
          />

          {/* Uniones */}
          <g className="stroke-acento/25" strokeWidth="1">
            {NODOS.map((n) => (
              <line key={n.nombre} x1={CX} y1={CY} x2={n.x} y2={n.y} />
            ))}
          </g>

          {/* Pulsos del centro a cada marca */}
          {NODOS.map((n) => (
            <circle
              key={`p-${n.nombre}`}
              cx={CX}
              cy={CY}
              r="2.5"
              className={`${n.clase} fill-acento`}
              opacity="0"
            />
          ))}

          {/* Marcas */}
          {NODOS.map((n) => (
            <g key={`n-${n.nombre}`} className={n.nodo}>
              <circle
                cx={n.x}
                cy={n.y}
                r="10"
                fill="none"
                className="kyrexis-turno stroke-acento"
                strokeWidth="1"
              />
              <circle
                cx={n.x}
                cy={n.y}
                r="14"
                className="kyrexis-halo fill-acento/10"
                style={{ animationDelay: n.d }}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r="5"
                className="fill-superficie-alta stroke-acento"
                strokeWidth="1.5"
              />
              <text
                x={n.x}
                y={n.y + (n.y > CY ? 30 : -22)}
                textAnchor="middle"
                className="fill-texto-suave font-mono text-[13px] tracking-[0.14em] uppercase"
              >
                {n.nombre}
              </text>
            </g>
          ))}

          {/* Centro: la persona */}
          <circle cx={CX} cy={CY} r="34" className="kyrexis-halo fill-acento/10" />
          <circle
            cx={CX}
            cy={CY}
            r="22"
            className="fill-superficie stroke-acento"
            strokeWidth="1.5"
          />
          <text
            x={CX}
            y={CY + 6}
            textAnchor="middle"
            className="fill-acento font-titulos text-[18px] italic"
          >
            FP
          </text>
        </svg>
      </div>
    </ContenedorMotivo>
  );
}
