/**
 * Adornos por capa de Dextor (decorativos). Se animan desde globals.css, sección "CAPAS".
 */

const BARRAS = [0.45, 0.7, 0.55, 0.85, 1];

/** Mini gráfica de barras en la esquina de cada tarjeta: crecen al aparecer. */
export function DecoTarjeta() {
  return (
    <span className="flex h-8 items-end gap-1">
      {BARRAS.map((h, i) => (
        <span
          key={i}
          className="dextor-barra block w-1.5 rounded-sm bg-acento/70"
          style={{ height: `${h * 100}%`, transitionDelay: `${250 + i * 40}ms` }}
        />
      ))}
    </span>
  );
}

/** Indicador grande de fondo (decorativo, sin cifras) detrás de la llamada final. */
export function DecoCierre() {
  return (
    <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="dextor-cierre-grafica">
      <path
        d="M0 100 L40 92 L80 96 L120 78 L160 82 L200 60 L240 66 L280 44 L320 50 L360 28 L400 20"
        fill="none"
        className="stroke-acento"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
