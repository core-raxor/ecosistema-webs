/**
 * Motivo visual de Ixera: una onda de voz recorre un horizonte de retícula y "suelta"
 * lecturas (cifra + fuente). Es el producto mismo: preguntas por voz → dato con fuente.
 *
 * Solo HTML y CSS (sin JavaScript ni librerías 3D). Decorativo: aria-hidden.
 * Las cifras son ilustrativas y lo dicen ("Datos de ejemplo").
 */

import { ContenedorMotivo } from "@ecosistema/diseno";

const BARRAS = 64;

/** Alturas deterministas (sin aleatorio: igual en servidor y navegador). */
const alturas = Array.from({ length: BARRAS }, (_, i) => {
  const x = i / (BARRAS - 1);
  const envolvente = Math.sin(Math.PI * x) ** 1.4;
  const voz = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.43));
  return Math.max(0.06, envolvente * voz);
});

/** Líneas que fugan hacia el centro del horizonte, y horizontales cada vez más separadas. */
const VERTICALES = Array.from({ length: 31 }, (_, i) => (i - 15) * 140);
const HORIZONTALES = Array.from({ length: 9 }, (_, i) => Math.round(400 * ((i + 1) / 9) ** 2));

/** Tres pares pregunta → lectura que se turnan en un ciclo de 12 s. */
const LECTURAS = [
  {
    pregunta: "¿Cómo van las ventas esta semana?",
    rotulo: "Ventas · semana",
    cifra: "+12,4 %",
    fuente: "CRM",
    clase: "left-[4%] top-[8%]",
  },
  {
    pregunta: "¿Cuánta caja tenemos hoy?",
    rotulo: "Caja disponible",
    cifra: "$48.200",
    fuente: "Banco",
    clase: "right-[5%] top-[2%]",
  },
  {
    pregunta: "¿Cuántos pedidos faltan por enviar?",
    rotulo: "Pedidos pendientes",
    cifra: "17",
    fuente: "Tienda",
    clase: "right-[14%] bottom-[30%]",
  },
];

function Esquinas() {
  const c = "absolute size-2.5 border-acento/70";
  return (
    <>
      <span className={`${c} top-0 left-0 border-t border-l`} />
      <span className={`${c} top-0 right-0 border-t border-r`} />
      <span className={`${c} bottom-0 left-0 border-b border-l`} />
      <span className={`${c} right-0 bottom-0 border-r border-b`} />
    </>
  );
}

export function Motivo() {
  return (
    <ContenedorMotivo className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Resplandor del horizonte */}
      <div className="absolute inset-x-0 top-[58%] h-px bg-[linear-gradient(90deg,transparent,var(--acento)_30%,var(--acento)_70%,transparent)] opacity-60" />
      <div className="absolute inset-x-0 top-[40%] h-[40%] bg-[radial-gradient(50%_60%_at_50%_45%,rgb(110_231_249/0.16),transparent_70%)]" />

      {/* Suelo de retícula, ya dibujado en perspectiva (SVG plano: barato de pintar) */}
      <div className="absolute inset-x-0 top-[58%] bottom-0 overflow-hidden">
        <svg
          viewBox="0 0 1200 400"
          preserveAspectRatio="xMidYMin slice"
          className="absolute inset-0 h-full w-full"
        >
          <g stroke="rgb(110 231 249 / 0.2)" strokeWidth="1" vectorEffect="non-scaling-stroke">
            {VERTICALES.map((x, i) => (
              <line key={`v${i}`} x1={600 + x * 0.12} y1={0} x2={600 + x} y2={400} />
            ))}
            {HORIZONTALES.map((y, i) => (
              <line key={`h${i}`} x1={0} y1={y} x2={1200} y2={y} />
            ))}
          </g>
        </svg>
        {/* Línea de escaneo: el único elemento animado del suelo */}
        <div className="ixera-escaneo absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--acento),transparent)] opacity-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_45%,var(--fondo)_100%)]" />
      </div>

      {/* Onda de voz sobre el horizonte */}
      <div className="absolute inset-x-[6%] top-[58%] flex h-36 -translate-y-1/2 items-center justify-between sm:inset-x-[12%] sm:h-44">
        {alturas.map((s, i) => (
          <span
            key={i}
            className="ixera-barra block w-[0.28%] min-w-[2px] rounded-full bg-acento"
            style={{
              height: `${(s * 100).toFixed(1)}%`,
              animationDelay: `${(-(i % 9) * 0.16).toFixed(2)}s`,
              opacity: 0.35 + s * 0.65,
            }}
          />
        ))}
      </div>

      {/* Lecturas HUD (solo pantallas grandes, para no tapar el texto en móvil) */}
      <div className="absolute inset-x-0 top-[38%] bottom-[8%] hidden lg:block">
        {LECTURAS.map((l, i) => (
          <div
            key={l.rotulo}
            className={`ixera-lectura ixera-lectura-${i + 1} absolute rounded-md border border-borde-fuerte bg-superficie/90 px-4 py-3 ${l.clase}`}
          >
            <Esquinas />
            <p className="font-mono text-[10px] tracking-[0.18em] text-texto-tenue uppercase">
              {l.rotulo}
            </p>
            <p className="mt-1 font-mono text-2xl text-texto tabular-nums">{l.cifra}</p>
            <p className="mt-1 font-mono text-[10px] text-acento">fuente: {l.fuente}</p>
          </div>
        ))}
        <p className="absolute bottom-0 left-[4%] font-mono text-[10px] tracking-[0.18em] text-texto-tenue uppercase">
          Datos de ejemplo
        </p>
      </div>

      {/* Preguntas por voz: se turnan; cada una "suelta" su lectura */}
      <div className="absolute inset-x-0 top-[calc(58%+6.5rem)] h-6 font-mono text-xs text-texto-suave sm:top-[calc(58%+7.5rem)] sm:text-sm">
        {LECTURAS.map((l, i) => (
          <p
            key={l.pregunta}
            className={`ixera-pregunta ixera-pregunta-${i + 1} absolute inset-x-0 text-center`}
          >
            <span className="text-acento">›</span> {l.pregunta}
            <span className="ixera-cursor ml-1 inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] bg-acento" />
          </p>
        ))}
      </div>
    </ContenedorMotivo>
  );
}
