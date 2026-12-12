/**
 * Firma de los envíos al núcleo, idéntica a `firmarWebhook` de jarvis-os
 * (engines/automation-engine/src/firma.ts):
 *
 *   X-Jarvis-Hora    segundos Unix del envío (el núcleo acepta ±5 min)
 *   X-Jarvis-Entrega id único del envío; un reintento reutiliza el mismo
 *   X-Jarvis-Firma   "sha256=<hex>" = HMAC-SHA256(secreto, "<hora>.<entrega>.<cuerpo>")
 *
 * Usa Web Crypto para funcionar igual en Vercel, Cloudflare y Node.
 * Se ejecuta SOLO en el servidor: el secreto nunca llega al navegador.
 */

/** Formato de id de entrega que acepta el núcleo. */
export const FORMATO_ENTREGA = /^[A-Za-z0-9._:-]{1,100}$/;

const codificador = new TextEncoder();

function aHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function horaUnix(ahoraMs: number): string {
  return String(Math.floor(ahoraMs / 1000));
}

export async function firmar(
  secreto: string,
  hora: string,
  entrega: string,
  cuerpo: string,
): Promise<string> {
  if (!secreto) throw new Error("falta el secreto de firma");
  if (!FORMATO_ENTREGA.test(entrega)) throw new Error(`id de entrega inválido: ${entrega}`);
  const clave = await crypto.subtle.importKey(
    "raw",
    codificador.encode(secreto),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const firma = await crypto.subtle.sign(
    "HMAC",
    clave,
    codificador.encode(`${hora}.${entrega}.${cuerpo}`),
  );
  return `sha256=${aHex(firma)}`;
}

/**
 * Id de entrega legible, que también se muestra a la persona como número de solicitud:
 * `<web>-<aaaammdd>-<8 caracteres aleatorios>`, p. ej. `vaxen-20261211-k3f9x2qa`.
 */
export function nuevaEntrega(web: string, ahoraMs: number): string {
  const fecha = new Date(ahoraMs).toISOString().slice(0, 10).replaceAll("-", "");
  const alfabeto = "abcdefghijkmnpqrstuvwxyz23456789";
  const aleatorio = Array.from(
    crypto.getRandomValues(new Uint8Array(8)),
    (b) => alfabeto[b % alfabeto.length],
  ).join("");
  return `${web}-${fecha}-${aleatorio}`;
}
