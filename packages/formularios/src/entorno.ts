import { nuevaEntrega } from "./firma";
import type { Cola, Dependencias } from "./tipos";
import { avisoResend } from "./resend";
import { colaUpstash, crearRedis, limitadorUpstash } from "./upstash";

type Entorno = Readonly<Record<string, string | undefined>>;

/**
 * Arma las dependencias reales a partir de las variables de entorno de la web.
 * Lo que no esté configurado queda apagado (y se avisa en el registro del servidor).
 *
 *   UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN   cola de respaldo y antispam
 *   RESEND_API_KEY, CORREO_REMITENTE, CORREO_AVISOS     aviso por correo
 */
export function dependenciasDesdeEntorno(entorno: Entorno): Dependencias {
  const registrar: Dependencias["registrar"] = (nivel, mensaje, datos) => {
    const linea = `[formularios] ${mensaje}`;
    if (nivel === "error") console.error(linea, datos ?? "");
    else if (nivel === "warn") console.warn(linea, datos ?? "");
    else console.info(linea, datos ?? "");
  };

  const redis =
    entorno.UPSTASH_REDIS_REST_URL && entorno.UPSTASH_REDIS_REST_TOKEN
      ? crearRedis(entorno.UPSTASH_REDIS_REST_URL, entorno.UPSTASH_REDIS_REST_TOKEN)
      : undefined;

  const aviso =
    entorno.RESEND_API_KEY && entorno.CORREO_REMITENTE && entorno.CORREO_AVISOS
      ? avisoResend({
          apiKey: entorno.RESEND_API_KEY,
          de: entorno.CORREO_REMITENTE,
          para: entorno.CORREO_AVISOS,
          fetch: globalThis.fetch.bind(globalThis),
        })
      : undefined;

  // En desarrollo local, sin Upstash, los envíos se muestran en la consola para poder probar.
  const desarrollo = entorno.NODE_ENV === "development";
  if (!redis && !desarrollo) {
    registrar("warn", "sin Upstash configurado: los envíos no tienen cola de respaldo");
  }
  if (!aviso && !desarrollo) {
    registrar("warn", "sin Resend configurado: no se envían avisos por correo");
  }

  return {
    cola: redis ? colaUpstash(redis) : desarrollo ? colaDeConsola(registrar) : undefined,
    limitador: redis ? limitadorUpstash(redis) : undefined,
    aviso,
    fetch: globalThis.fetch.bind(globalThis),
    ahora: Date.now,
    nuevaEntrega,
    registrar,
  };
}

/** Solo para desarrollo local: "guarda" mostrando el envío en la consola. */
function colaDeConsola(registrar: Dependencias["registrar"]): Cola {
  return {
    async guardar(envio) {
      registrar("info", "[desarrollo] envío recibido", JSON.parse(envio.cuerpo));
    },
    async marcarEntregado() {},
    async registrarFallo() {},
    async pendientes() {
      return [];
    },
  };
}
