/**
 * Adornos por capa de Vaxen (decorativos). Se animan desde globals.css, sección "CAPAS".
 */

/** Mini burbuja de chat "escribiendo" en la esquina de cada tarjeta. */
export function DecoTarjeta() {
  return (
    <span className="vaxen-deco-burbuja flex items-center gap-1 rounded-2xl rounded-br-sm border border-acento/40 bg-acento/10 px-2.5 py-2">
      <span className="vaxen-punto size-1.5 rounded-full bg-acento" />
      <span className="vaxen-punto size-1.5 rounded-full bg-acento" />
      <span className="vaxen-punto size-1.5 rounded-full bg-acento" />
    </span>
  );
}

/** Burbuja que invita a escribir, en el mismo tono del chatbot. */
export function DecoCierre() {
  return (
    <span className="vaxen-cierre-burbuja inline-block rounded-2xl rounded-bl-sm border border-acento/40 bg-acento/10 px-4 py-2 text-sm text-texto">
      ¿Conversamos?
    </span>
  );
}
