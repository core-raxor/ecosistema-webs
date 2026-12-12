import { firmar, horaUnix } from "./firma";
import type { EnvioGuardado } from "./tipos";

const TIEMPO_MAXIMO_MS = 8000;

/**
 * Envía un envío al núcleo: `POST <urlNucleo>/webhooks/formulario-<web>`.
 * Firma en cada intento con la hora actual (el núcleo rechaza firmas de más de 5 min)
 * y reutiliza siempre la misma entrega, para que un reintento no duplique.
 */
export async function entregarAlNucleo(opciones: {
  urlNucleo: string;
  secreto: string;
  envio: Pick<EnvioGuardado, "web" | "entrega" | "cuerpo">;
  ahora: () => number;
  fetch: typeof fetch;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const { envio } = opciones;
  const hora = horaUnix(opciones.ahora());
  const firma = await firmar(opciones.secreto, hora, envio.entrega, envio.cuerpo);
  const url = `${opciones.urlNucleo.replace(/\/+$/, "")}/webhooks/formulario-${envio.web}`;
  try {
    const respuesta = await opciones.fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Jarvis-Hora": hora,
        "X-Jarvis-Entrega": envio.entrega,
        "X-Jarvis-Firma": firma,
      },
      body: envio.cuerpo,
      signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
    });
    return respuesta.ok ? { ok: true } : { ok: false, error: `HTTP ${respuesta.status}` };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
