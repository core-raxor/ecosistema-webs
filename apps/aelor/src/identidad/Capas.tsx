/**
 * Adornos por capa de Aelor (decorativos). Se animan desde globals.css, sección "CAPAS".
 */

/** Pequeño módulo de interfaz que encaja en la tarjeta al aparecer. */
export function DecoTarjeta() {
  return (
    <span className="aelor-deco-modulo flex h-7 w-11 flex-col justify-center gap-1 rounded-md border border-acento/40 bg-acento/10 px-1.5">
      <span className="block h-0.5 w-5 rounded-full bg-acento/70" />
      <span className="block h-0.5 w-7 rounded-full bg-texto-tenue/50" />
    </span>
  );
}

/** El módulo que falta: el de tu idea, que encaja al llegar a la llamada final. */
export function DecoCierre() {
  return (
    <span className="aelor-cierre-modulo inline-flex items-center gap-1.5 rounded-lg border border-dashed border-acento px-3 py-1.5 font-mono text-xs text-acento">
      + Tu idea
    </span>
  );
}
