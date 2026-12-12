import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import type { Cola, EnvioGuardado, Limitador } from "./tipos";

const PREFIJO = "formularios";
const PENDIENTES = `${PREFIJO}:pendientes`;
const DIA_S = 24 * 60 * 60;
/** Igual que el aviso de privacidad: lo no entregado se borra a los 24 meses. */
const RETENCION_PENDIENTE_S = 730 * DIA_S;
/** Lo ya entregado vive en el núcleo; aquí se guarda 30 días más por si acaso. */
const RETENCION_ENTREGADO_S = 30 * DIA_S;

const claveEnvio = (entrega: string) => `${PREFIJO}:envio:${entrega}`;

export function crearRedis(url: string, token: string): Redis {
  return new Redis({ url, token });
}

/** Cola de respaldo en Upstash Redis. */
export function colaUpstash(redis: Redis): Cola {
  return {
    async guardar(envio) {
      await redis
        .multi()
        .set(claveEnvio(envio.entrega), envio, { ex: RETENCION_PENDIENTE_S })
        .zadd(PENDIENTES, { score: Date.parse(envio.recibido), member: envio.entrega })
        .exec();
    },

    async marcarEntregado(entrega) {
      const envio = await redis.get<EnvioGuardado>(claveEnvio(entrega));
      const multi = redis.multi().zrem(PENDIENTES, entrega);
      if (envio) {
        multi.set(
          claveEnvio(entrega),
          { ...envio, estado: "entregado", intentos: envio.intentos + 1 },
          { ex: RETENCION_ENTREGADO_S },
        );
      }
      await multi.exec();
    },

    async registrarFallo(entrega, error) {
      const envio = await redis.get<EnvioGuardado>(claveEnvio(entrega));
      if (!envio) return;
      await redis.set(
        claveEnvio(entrega),
        { ...envio, intentos: envio.intentos + 1, ultimoError: error.slice(0, 300) },
        { keepTtl: true },
      );
    },

    async pendientes(limite) {
      const entregas = await redis.zrange<string[]>(PENDIENTES, 0, Math.max(0, limite - 1));
      if (entregas.length === 0) return [];
      const envios = await redis.mget<(EnvioGuardado | null)[]>(...entregas.map(claveEnvio));
      return envios.filter((e): e is EnvioGuardado => e !== null && e.estado === "pendiente");
    },
  };
}

/** Antispam: como máximo 5 envíos por persona cada 10 minutos. */
export function limitadorUpstash(redis: Redis): Limitador {
  const limite = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "10 m"),
    prefix: `${PREFIJO}:limite`,
  });
  return {
    async permitir(clave) {
      const { success } = await limite.limit(clave);
      return success;
    },
  };
}
