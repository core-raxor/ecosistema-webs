/**
 * Adornos por capa de Raxor (decorativos). Se animan desde globals.css, sección "CAPAS".
 */

/** Marcas de corte y cota de medida que aparecen sobre la tarjeta al pasar el cursor. */
export function DecoTarjeta() {
  return (
    <>
      <span className="raxor-corte raxor-corte-si" />
      <span className="raxor-corte raxor-corte-sd" />
      <span className="raxor-corte raxor-corte-ii" />
      <span className="raxor-corte raxor-corte-id" />
      <span className="raxor-cota" />
    </>
  );
}

/** Raxor no usa adorno en la llamada final: el marco de selección va sobre el botón (CSS). */
export function DecoCierre() {
  return null;
}
