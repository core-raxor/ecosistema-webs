/**
 * Adornos por capa de Ixera (decorativos; el texto nunca depende de ellos).
 * Se animan desde globals.css, sección "CAPAS".
 */

/** Corchetes de interfaz en las cuatro esquinas de cada tarjeta. */
export function DecoTarjeta() {
  return (
    <>
      <span className="ixera-esq ixera-esq-si" />
      <span className="ixera-esq ixera-esq-sd" />
      <span className="ixera-esq ixera-esq-ii" />
      <span className="ixera-esq ixera-esq-id" />
    </>
  );
}

/** Retícula fija de fondo en la llamada final (el destello del botón va en CSS). */
export function DecoCierre() {
  return <span className="ixera-reticula" />;
}
