/**
 * Motivo visual de Nixen: una oficina isométrica con un agente por departamento.
 * Cada agente se mueve dentro de su sala, su luz de estado late y entre salas viajan
 * tareas. Al lado, el registro de acciones y el tope de gasto de cada uno: lo que vende Nixen.
 *
 * SVG plano + CSS (solo transform y opacity). Decorativo: aria-hidden.
 * Las cifras y acciones son ilustrativas y lo dicen ("Datos de ejemplo").
 */

import { ContenedorMotivo } from "@ecosistema/diseno";

/** Proyección isométrica: (x, y) en unidades de suelo → punto en pantalla. */
const ESCALA = 34;
const COS = 0.866;
function iso(x: number, y: number): [number, number] {
  return [400 + (x - y) * COS * ESCALA, 30 + (x + y) * 0.5 * ESCALA];
}
function puntos(...p: [number, number][]) {
  return p
    .map(([x, y]) =>
      iso(x, y)
        .map((n) => n.toFixed(1))
        .join(","),
    )
    .join(" ");
}

const LADO = 4;
const PASO = 4.8;
const MURO = 26;

const SALAS = [
  { nombre: "Ventas", x: 0, y: 0, ruta: "nixen-ruta-x", d: "0s" },
  { nombre: "Finanzas", x: PASO, y: 0, ruta: "nixen-ruta-y", d: "-1.6s" },
  { nombre: "Clientes", x: 0, y: PASO, ruta: "nixen-ruta-y", d: "-3.1s" },
  { nombre: "Operaciones", x: PASO, y: PASO, ruta: "nixen-ruta-x", d: "-4.4s" },
] as const;

const REGISTRO = [
  { hora: "09:12", sala: "Ventas", accion: "respondió 3 cotizaciones" },
  { hora: "09:20", sala: "Finanzas", accion: "concilió 41 movimientos" },
  { hora: "09:31", sala: "Clientes", accion: "resolvió 2 reclamos" },
  { hora: "09:40", sala: "Operaciones", accion: "reprogramó 1 envío" },
];

const GASTO = [
  { sala: "Ventas", uso: 0.62 },
  { sala: "Finanzas", uso: 0.38 },
  { sala: "Clientes", uso: 0.71 },
  { sala: "Operaciones", uso: 0.24 },
];

function Sala({ nombre, x, y, ruta, d }: (typeof SALAS)[number]) {
  const [fx, fy] = iso(x, y);
  const [ax, ay] = iso(x + 1.2, y + 1.2);
  const [mx, my] = iso(x + LADO, y);
  const [lx, ly] = iso(x, y + LADO);
  return (
    <g>
      {/* Suelo */}
      <polygon
        points={puntos([x, y], [x + LADO, y], [x + LADO, y + LADO], [x, y + LADO])}
        className="fill-superficie stroke-borde-fuerte"
        strokeWidth="1"
      />
      {/* Muros del fondo (solo contorno) */}
      <polyline
        points={`${lx.toFixed(1)},${ly.toFixed(1)} ${lx.toFixed(1)},${(ly - MURO).toFixed(1)} ${fx.toFixed(1)},${(fy - MURO).toFixed(1)} ${mx.toFixed(1)},${(my - MURO).toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`}
        fill="none"
        className="stroke-borde-fuerte"
        strokeWidth="1"
      />
      <line
        x1={fx}
        y1={fy}
        x2={fx}
        y2={fy - MURO}
        className="stroke-borde-fuerte"
        strokeWidth="1"
      />
      {/* Escritorio */}
      <polygon
        points={puntos(
          [x + 2.3, y + 0.5],
          [x + 3.5, y + 0.5],
          [x + 3.5, y + 1.3],
          [x + 2.3, y + 1.3],
        )}
        className="fill-superficie-alta stroke-borde-fuerte"
        strokeWidth="1"
      />
      {/* Luz de estado sobre el muro */}
      <circle
        cx={fx}
        cy={fy - MURO - 6}
        r="3"
        className="nixen-luz fill-acento"
        style={{ animationDelay: d }}
      />
      <text
        x={fx}
        y={fy - MURO - 16}
        textAnchor="middle"
        className="fill-texto-tenue font-mono text-[11px] tracking-[0.12em] uppercase"
      >
        {nombre}
      </text>
      {/* Agente */}
      <g className={`nixen-agente ${ruta}`} style={{ animationDelay: d }}>
        <circle
          cx={ax}
          cy={ay - 8}
          r="11"
          className="nixen-aura fill-none stroke-acento"
          strokeWidth="1"
          style={{ animationDelay: d }}
        />
        <ellipse cx={ax} cy={ay} rx="7" ry="3.5" className="fill-acento/25" />
        <circle cx={ax} cy={ay - 8} r="5.5" className="fill-acento" />
      </g>
    </g>
  );
}

export function Motivo() {
  const [p1x, p1y] = iso(2, 2);
  const [p2x, p2y] = iso(2 + PASO, 2);
  const [p3x, p3y] = iso(2, 2 + PASO);
  return (
    <ContenedorMotivo className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_75%,rgb(167_139_250/0.12),transparent_70%)]" />

      {/* Oficina */}
      <div className="absolute inset-x-2 inset-y-4 lg:inset-x-auto lg:top-auto lg:right-[4%] lg:bottom-[4%] lg:h-[38svh] lg:w-[min(46rem,50%)]">
        <svg viewBox="0 -40 800 380" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
          {/* Tareas que viajan entre salas */}
          <g className="stroke-acento/30" strokeWidth="1" strokeDasharray="3 5">
            <line x1={p1x} y1={p1y} x2={p2x} y2={p2y} />
            <line x1={p1x} y1={p1y} x2={p3x} y2={p3y} />
          </g>
          {SALAS.map((s) => (
            <Sala key={s.nombre} {...s} />
          ))}
          <circle cx={p1x} cy={p1y} r="3" className="nixen-tarea-x fill-acento" />
          <circle cx={p1x} cy={p1y} r="3" className="nixen-tarea-y fill-acento" />
        </svg>
      </div>

      {/* Registro y tope de gasto (solo pantallas grandes, en la franja libre bajo el texto) */}
      <div className="absolute bottom-[5%] left-[max(1.5rem,calc((100vw-72rem)/2))] hidden w-[21rem] rounded-lg border border-borde-fuerte bg-superficie/95 p-4 lg:block">
        <p className="font-mono text-[10px] tracking-[0.18em] text-texto-tenue uppercase">
          Registro · hoy
        </p>
        <ul className="mt-2 space-y-1.5 font-mono text-[11px]">
          {REGISTRO.map((r, i) => (
            <li
              key={r.hora}
              className="nixen-linea flex gap-2"
              style={{ animationDelay: `${i * 1.5}s` }}
            >
              <span className="text-texto-tenue">{r.hora}</span>
              <span className="text-acento">{r.sala}</span>
              <span className="text-texto-suave">{r.accion}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-texto-tenue uppercase">
          Tope de gasto
        </p>
        <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2">
          {GASTO.map((g, i) => (
            <li key={g.sala}>
              <p className="font-mono text-[10px] text-texto-suave">{g.sala}</p>
              <div className="mt-1 h-1 overflow-hidden rounded-full bg-superficie-alta">
                <div
                  className="nixen-gasto h-full origin-left rounded-full bg-acento"
                  style={{ transform: `scaleX(${g.uso})`, animationDelay: `${-i * 1.3}s` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-texto-tenue uppercase">
          Datos de ejemplo
        </p>
      </div>
    </ContenedorMotivo>
  );
}
