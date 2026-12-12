import type { Aviso } from "./tipos";

/**
 * Aviso por correo con la API de Resend (sin SDK: un fetch funciona en cualquier hosting).
 * `para` es la dirección `+marca` de Fernando, para que Zoho la ordene en su carpeta.
 */
export function avisoResend(opciones: {
  apiKey: string;
  de: string;
  para: string;
  fetch: typeof fetch;
}): Aviso {
  return {
    async enviar(mensaje) {
      const respuesta = await opciones.fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${opciones.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: opciones.de,
          to: [opciones.para],
          subject: mensaje.asunto,
          text: mensaje.texto,
          ...(mensaje.responderA ? { reply_to: mensaje.responderA } : {}),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!respuesta.ok) throw new Error(`Resend respondió HTTP ${respuesta.status}`);
    },
  };
}
