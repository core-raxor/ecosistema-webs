import { ECOSISTEMA, type Marca } from "./marcas";

/**
 * Datos de contacto compartidos por las 7 webs (un correo y un WhatsApp para todas).
 * Cambiar aquí cambia las 7 webs.
 */
export const CONTACTO = {
  /** Solo dígitos, con código de país (formato de wa.me). */
  whatsapp: "593958848452",
  whatsappVisible: "+593 95 884 8452",
  correoUsuario: "fernandoparedestorres",
  correoDominio: "kyrexis.com",
  /**
   * Tiempo de respuesta que se promete. Debe ser verdad.
   * Cambiar a "Te respondo en menos de 3 minutos." cuando el chatbot esté activo.
   */
  tiempoRespuesta: "Te respondo personalmente lo antes posible.",
  fraseConfianza: "No pagas nada en esta web. Si avanzamos, recibes un enlace de pago seguro.",
} as const;

/** Correo principal, sin marca. */
export function correoPrincipal(): string {
  return `${CONTACTO.correoUsuario}@${CONTACTO.correoDominio}`;
}

/** Correo de una marca con dirección `+` (Zoho lo entrega al buzón principal y un filtro lo ordena). */
export function correoDeMarca(marca: Marca): string {
  return `${CONTACTO.correoUsuario}+${marca}@${CONTACTO.correoDominio}`;
}

/** Mensaje de WhatsApp prellenado. Empieza con la marca para etiquetarlo en WhatsApp Business. */
export function mensajeWhatsApp(marca: Marca, detalle?: string): string {
  const base = `Hola, vengo de ${ECOSISTEMA[marca].nombre}.`;
  return detalle ? `${base} ${detalle}` : base;
}

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export function enlaceCorreo(marca: Marca, asunto?: string): string {
  const destino = correoDeMarca(marca);
  const asuntoFinal = asunto ?? `Consulta desde ${ECOSISTEMA[marca].nombre}`;
  return `mailto:${destino}?subject=${encodeURIComponent(asuntoFinal)}`;
}
