/**
 * Adornos por capa de Nixen (decorativos). Se animan desde globals.css, sección "CAPAS".
 */
import { AgentePixel } from "./AgentePixel";

/** Un agente pixel en la esquina de cada tarjeta: entra a saltos y avanza un paso al pasar. */
export function DecoTarjeta() {
  return (
    <svg viewBox="0 0 8 10" className="nixen-deco-agente h-7 w-6">
      <AgentePixel />
    </svg>
  );
}

/** Un agente que camina hasta los botones de contacto. */
export function DecoCierre() {
  return (
    <svg viewBox="0 0 8 10" className="nixen-cierre-agente h-9 w-7">
      <AgentePixel />
    </svg>
  );
}
